/**
 * Zero-dependency ISO/IEC 18004 QR Code Generator (Byte mode, ECC Level M, Versions 1..6)
 * Outputs crisp scannable <svg> path markup for browser and Node PDF rendering.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(ecCount) {
  let poly = [1];
  for (let i = 0; i < ecCount; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(dataBytes, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(ecCount);
  for (let i = 0; i < dataBytes.length; i += 1) {
    const factor = dataBytes[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecCount - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecCount; j += 1) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return res;
}

// Level M (15% recovery) Version 1..6 capacities & block structure
const QR_M_SPECS = [
  { version: 1, size: 21, maxBytes: 14, dataTotal: 16, blocks: 1, ecPerBlock: 10, align: [] },
  { version: 2, size: 25, maxBytes: 26, dataTotal: 28, blocks: 1, ecPerBlock: 16, align: [6, 18] },
  { version: 3, size: 29, maxBytes: 42, dataTotal: 44, blocks: 1, ecPerBlock: 26, align: [6, 22] },
  { version: 4, size: 33, maxBytes: 62, dataTotal: 64, blocks: 2, ecPerBlock: 18, align: [6, 26] },
  { version: 5, size: 37, maxBytes: 84, dataTotal: 86, blocks: 2, ecPerBlock: 24, align: [6, 30] },
  { version: 6, size: 41, maxBytes: 106, dataTotal: 108, blocks: 4, ecPerBlock: 16, align: [6, 34] }
];

// ECC Level M (indicator bits = 00) + mask (0..7) BCH(15,5) format bits masked with 0x5412
const FORMAT_BITS_M = [
  0x5412, // mask 0
  0x5125, // mask 1
  0x5e7c, // mask 2
  0x5b4b, // mask 3
  0x45f9, // mask 4
  0x40ce, // mask 5
  0x4f97, // mask 6
  0x4aa0  // mask 7
];

function pushBits(buf, value, length) {
  for (let i = length - 1; i >= 0; i -= 1) {
    buf.push((value >>> i) & 1);
  }
}

function encodeDataAndEc(textBytes) {
  const spec = QR_M_SPECS.find((s) => textBytes.length <= s.maxBytes) || QR_M_SPECS[QR_M_SPECS.length - 1];
  const capped = textBytes.subarray(0, spec.maxBytes);

  const bits = [];
  pushBits(bits, 0b0100, 4); // Byte mode
  pushBits(bits, capped.length, 8); // Character count (V1..V9 uses 8 bits)
  for (const b of capped) pushBits(bits, b, 8);

  const maxBits = spec.dataTotal * 8;
  const rem = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < rem; i += 1) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j += 1) v = (v << 1) | bits[i + j];
    dataBytes.push(v);
  }
  const pads = [0xec, 0x11];
  let pIdx = 0;
  while (dataBytes.length < spec.dataTotal) {
    dataBytes.push(pads[pIdx % 2]);
    pIdx += 1;
  }

  // Split into blocks & compute Reed-Solomon EC codewords
  const dataPerBlock = Math.floor(spec.dataTotal / spec.blocks);
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < spec.blocks; b += 1) {
    const slice = dataBytes.slice(offset, offset + dataPerBlock);
    offset += dataPerBlock;
    dataBlocks.push(slice);
    ecBlocks.push(rsComputeEc(slice, spec.ecPerBlock));
  }

  const interleaved = [];
  for (let i = 0; i < dataPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) interleaved.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ecPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) interleaved.push(ecBlocks[b][i]);
  }

  return { spec, codewords: interleaved };
}

function makeEmptyMatrix(size) {
  return {
    size,
    modules: Array.from({ length: size }, () => new Uint8Array(size)),
    isFunc: Array.from({ length: size }, () => new Uint8Array(size))
  };
}

function setFunc(mat, r, c, dark) {
  if (r < 0 || c < 0 || r >= mat.size || c >= mat.size) return;
  mat.modules[r][c] = dark ? 1 : 0;
  mat.isFunc[r][c] = 1;
}

function drawFinderWithSeparators(mat, topR, topC) {
  for (let dr = -1; dr <= 7; dr += 1) {
    for (let dc = -1; dc <= 7; dc += 1) {
      const r = topR + dr;
      const c = topC + dc;
      if (r < 0 || c < 0 || r >= mat.size || c >= mat.size) continue;
      const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const dark =
        inBox &&
        (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      setFunc(mat, r, c, dark);
    }
  }
}

function drawAlignment(mat, centerR, centerC) {
  for (let dr = -2; dr <= 2; dr += 1) {
    for (let dc = -2; dc <= 2; dc += 1) {
      const dist = Math.max(Math.abs(dr), Math.abs(dc));
      setFunc(mat, centerR + dr, centerC + dc, dist !== 1);
    }
  }
}

function drawFormatBits(mat, maskIndex) {
  const fmt = FORMAT_BITS_M[maskIndex];
  const n = mat.size;
  for (let i = 0; i <= 5; i += 1) setFunc(mat, 8, i, ((fmt >>> (14 - i)) & 1) === 1);
  setFunc(mat, 8, 7, ((fmt >>> 8) & 1) === 1);
  setFunc(mat, 8, 8, ((fmt >>> 7) & 1) === 1);
  setFunc(mat, 7, 8, ((fmt >>> 6) & 1) === 1);
  for (let i = 9; i <= 14; i += 1) setFunc(mat, 14 - i, 8, ((fmt >>> (14 - i)) & 1) === 1);

  for (let i = 0; i <= 6; i += 1) setFunc(mat, n - 1 - i, 8, ((fmt >>> (14 - i)) & 1) === 1);
  for (let i = 7; i <= 14; i += 1) setFunc(mat, 8, n - 15 + i, ((fmt >>> (14 - i)) & 1) === 1);
}

function isMaskDark(maskId, r, c) {
  switch (maskId) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function buildMaskedMatrix(spec, codewords, maskId) {
  const mat = makeEmptyMatrix(spec.size);
  const n = spec.size;

  drawFinderWithSeparators(mat, 0, 0);
  drawFinderWithSeparators(mat, 0, n - 7);
  drawFinderWithSeparators(mat, n - 7, 0);

  for (let i = 8; i < n - 8; i += 1) {
    const dark = i % 2 === 0;
    setFunc(mat, 6, i, dark);
    setFunc(mat, i, 6, dark);
  }

  setFunc(mat, 4 * spec.version + 9, 8, true);

  for (const ar of spec.align) {
    for (const ac of spec.align) {
      if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= n - 9) || (ar >= n - 9 && ac <= 8)) continue;
      drawAlignment(mat, ar, ac);
    }
  }

  drawFormatBits(mat, maskId);

  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < n; step += 1) {
      const r = upward ? n - 1 - step : step;
      for (let lr = 0; lr < 2; lr += 1) {
        const c = right - lr;
        if (mat.isFunc[r][c]) continue;
        let dark = false;
        if (bitIdx < totalBits) {
          const byte = codewords[bitIdx >> 3];
          dark = ((byte >>> (7 - (bitIdx & 7))) & 1) === 1;
          bitIdx += 1;
        }
        if (isMaskDark(maskId, r, c)) dark = !dark;
        mat.modules[r][c] = dark ? 1 : 0;
      }
    }
    upward = !upward;
  }
  return mat;
}

function scorePenalty(mat) {
  const n = mat.size;
  let p = 0;
  for (let r = 0; r < n; r += 1) {
    let runLen = 1;
    for (let c = 1; c < n; c += 1) {
      if (mat.modules[r][c] === mat.modules[r][c - 1]) runLen += 1;
      else {
        if (runLen >= 5) p += runLen - 2;
        runLen = 1;
      }
    }
    if (runLen >= 5) p += runLen - 2;
  }
  for (let c = 0; c < n; c += 1) {
    let runLen = 1;
    for (let r = 1; r < n; r += 1) {
      if (mat.modules[r][c] === mat.modules[r - 1][c]) runLen += 1;
      else {
        if (runLen >= 5) p += runLen - 2;
        runLen = 1;
      }
    }
    if (runLen >= 5) p += runLen - 2;
  }
  for (let r = 0; r < n - 1; r += 1) {
    for (let c = 0; c < n - 1; c += 1) {
      const sum = mat.modules[r][c] + mat.modules[r + 1][c] + mat.modules[r][c + 1] + mat.modules[r + 1][c + 1];
      if (sum === 0 || sum === 4) p += 3;
    }
  }
  return p;
}

export function generateQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text || 'https://weldqc.local'));
  const { spec, codewords } = encodeDataAndEc(bytes);
  let best = null;
  let bestScore = Infinity;
  for (let maskId = 0; maskId < 8; maskId += 1) {
    const candidate = buildMaskedMatrix(spec, codewords, maskId);
    const pen = scorePenalty(candidate);
    if (pen < bestScore) {
      bestScore = pen;
      best = candidate;
    }
  }
  return best;
}

export function buildQrSvg(text, { sizePx = 112, fg = '#0F172A', bg = '#FFFFFF', quietZone = 2 } = {}) {
  const mat = generateQrMatrix(text);
  const total = mat.size + quietZone * 2;
  const parts = [];
  for (let r = 0; r < mat.size; r += 1) {
    for (let c = 0; c < mat.size; c += 1) {
      if (mat.modules[r][c]) {
        parts.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${sizePx}" height="${sizePx}" role="img" aria-label="QR code verification" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${bg}" /><path d="${parts.join('')}" fill="${fg}" /></svg>`;
}
