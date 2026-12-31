/**
 * zQC International Welding & NDT Certificate Design System
 * Asymmetric Luxury Architectural Pillar + Archival Cotton Canvas layout
 * modeled after flagship ISO/IEC 17024, AWS QC1, TWI CSWIP, API ICP, IIW & ASME credentials.
 * All SVG builders emit explicit xmlns="http://www.w3.org/2000/svg" for browser DOMParser & PDF parity.
 */

export const CERT_BRAND_THEMES = {
  AWS_CWI: {
    accent: '#0A1E3D',
    accentSecondary: '#173A69',
    pillarFrom: '#081833',
    pillarTo: '#13315C',
    gold: '#C49A3E',
    goldLight: '#F0D58C',
    goldDark: '#7C5819',
    paperBg: '#FDFBF6',
    bandBg: '#F4F6FA',
    checkBg: '#0A1E3D',
    rings: ['#0A1E3D', '#1D4E89', '#C49A3E'],
    shape: 'pillar-federal',
    sealCode: 'CWI',
    sealTone: 'gold',
    accreditationOrg: 'ANSI / AWS QC1',
    accreditationCode: 'ISO/IEC 17024',
    mastheadEn: 'zQC · AMERICAN WELDING STANDARDS BOARD',
    mastheadVi: 'zQC · HỘI ĐỒNG KHẢO THÍ CHUẨN AWS QC1',
    kicker: 'CERTIFICATE OF QUALIFICATION · AWS QC1',
    kickerVi: 'CHỨNG CHỈ NĂNG LỰC THANH TRA HÀN · AWS QC1',
    designationEn: 'CERTIFIED WELDING INSPECTOR (AWS CWI)',
    designationVi: 'THANH TRA HÀN ĐƯỢC CHỨNG NHẬN (AWS CWI)',
    scopeEn: 'AWS QC1 · API 1104 (22nd Ed.) · BOS 2017 Metric Specifications',
    scopeVi: 'AWS QC1 · API 1104 (Ấn bản 22) · Sổ tay BOS 2017 Hệ Mét',
    proclamationEn:
      'has fulfilled the prescribed technical fundamentals, practical gauge inspection, and code examination requirements established under AWS QC1 and is hereby awarded the designation of',
    proclamationVi:
      'Đã hoàn thành chương trình khảo thí lý thuyết nền tảng, thực hành đo kiểm mối hàn và tra cứu quy chuẩn theo quy chế AWS QC1, được công nhận và trao danh hiệu',
    signer1Name: 'Dr. Marcus H. Vance',
    signer1RoleEn: 'Chair, Certification Committee',
    signer1RoleVi: 'Chủ tịch Hội đồng Khảo thí',
    signer2Name: 'Le Hoang Minh, CWI',
    signer2RoleEn: 'Director of Quality & Standards',
    signer2RoleVi: 'Giám đốc Tiêu chuẩn & Cấp bằng'
  },
  CSWIP_3_1: {
    accent: '#003B73',
    accentSecondary: '#0A649E',
    pillarFrom: '#002C59',
    pillarTo: '#054E8A',
    gold: '#C69D40',
    goldLight: '#F1D890',
    goldDark: '#775614',
    paperBg: '#FAFBFD',
    bandBg: '#EFF5FA',
    checkBg: '#003B73',
    rings: ['#003B73', '#0D7C8C', '#C69D40'],
    shape: 'pillar-cambridge',
    sealCode: '3.1',
    sealTone: 'gold',
    accreditationOrg: 'UKAS · TWI SCHEME',
    accreditationCode: 'ISO/IEC 17024 · 0025',
    mastheadEn: 'zQC · TWI CSWIP 3.1 QUALIFICATION BOARD',
    mastheadVi: 'zQC · HỘI ĐỒNG CHỨNG NHẬN CSWIP 3.1',
    kicker: 'PERSONNEL CERTIFICATION · CSWIP-WI-6-92',
    kickerVi: 'CHỨNG CHỈ THANH TRA HÀN QUỐC TẾ · CSWIP 3.1',
    designationEn: 'CSWIP 3.1 WELDING INSPECTOR — LEVEL 2',
    designationVi: 'THANH TRA HÀN CSWIP 3.1 — CẤP ĐỘ 2',
    scopeEn: 'BS EN ISO 17637 · EN ISO 5817 Quality Levels B/C/D · ISO 3834',
    scopeVi: 'BS EN ISO 17637 · EN ISO 5817 Cấp B/C/D · ISO 3834',
    proclamationEn:
      'has demonstrated verified theoretical and practical welding inspection competence in accordance with TWI CSWIP-WI-6-92 and ISO/IEC 17024 requirements for',
    proclamationVi:
      'Đã vượt qua kỳ sát hạch lý thuyết và thực hành đánh giá khuyết tật mối hàn phù hợp quy chuẩn TWI CSWIP-WI-6-92 và ISO/IEC 17024 cho chức danh',
    signer1Name: 'Dr. Alistair P. Reid',
    signer1RoleEn: 'Chief Examiner, CSWIP Board',
    signer1RoleVi: 'Chánh Chủ khảo Hội đồng CSWIP',
    signer2Name: 'Tran Quang Huy, 3.2',
    signer2RoleEn: 'Scheme Certification Registrar',
    signer2RoleVi: 'Trưởng ban Đăng kiểm Chứng chỉ'
  },
  CSWIP_3_2: {
    accent: '#142654',
    accentSecondary: '#27468C',
    pillarFrom: '#0E1B3E',
    pillarTo: '#1E3875',
    gold: '#CCA144',
    goldLight: '#F3D98C',
    goldDark: '#6B4C0E',
    paperBg: '#FCFBF8',
    bandBg: '#F1F3FA',
    checkBg: '#142654',
    rings: ['#142654', '#C49A3E', '#1D5E96'],
    shape: 'pillar-sovereign',
    sealCode: '3.2',
    sealTone: 'sovereign',
    accreditationOrg: 'UKAS LEVEL 3 SENIOR',
    accreditationCode: 'ISO/IEC 17024',
    mastheadEn: 'zQC · SENIOR WELDING INSPECTORATE (L3)',
    mastheadVi: 'zQC · HỘI ĐỒNG THANH TRA HÀN TRƯỞNG 3.2',
    kicker: 'SENIOR QUALIFICATION · CSWIP LEVEL 3',
    kickerVi: 'CHỨNG CHỈ THANH TRA HÀN TRƯỞNG · CSWIP 3.2',
    designationEn: 'CSWIP 3.2 SENIOR WELDING INSPECTOR',
    designationVi: 'THANH TRA HÀN TRƯỞNG CSWIP 3.2 — CẤP ĐỘ 3',
    scopeEn: 'ISO 3834-2 · ISO 15614-1 WPQR Audit · RT / UT / PAUT Interpretation',
    scopeVi: 'ISO 3834-2 · Thẩm định WPQR ISO 15614-1 · Giải đoán RT / UT / PAUT',
    proclamationEn:
      'has achieved senior supervisory, radiographic interpretation, and welding QA/QC governance qualification conforming to TWI CSWIP Level 3 standards as',
    proclamationVi:
      'Đã đạt chuẩn năng lực giám sát trưởng, thẩm định quy trình hàn và giải đoán kết quả NDT phức tạp theo hệ thống TWI CSWIP Cấp độ 3 với danh hiệu',
    signer1Name: 'Prof. Graham E. Thornton',
    signer1RoleEn: 'Principal Examiner, Level 3',
    signer1RoleVi: 'Chủ tịch Hội đồng Cấp độ 3',
    signer2Name: 'Tran Quang Huy, 3.2',
    signer2RoleEn: 'Director of Certification',
    signer2RoleVi: 'Giám đốc Cấp phát Chứng chỉ'
  },
  API: {
    accent: '#6B1520',
    accentSecondary: '#942432',
    pillarFrom: '#4E0E17',
    pillarTo: '#7A1926',
    gold: '#C59A43',
    goldLight: '#F0D48A',
    goldDark: '#694B16',
    paperBg: '#FDFCFB',
    bandBg: '#FBF2F2',
    checkBg: '#6B1520',
    rings: ['#6B1520', '#C59A43', '#1E3A5F'],
    shape: 'pillar-petroleum',
    sealCode: 'API',
    sealTone: 'brass',
    accreditationOrg: 'API ICP · ANSI',
    accreditationCode: 'ISO/IEC 17024',
    mastheadEn: 'zQC · PRESSURE & PIPELINE INTEGRITY BOARD',
    mastheadVi: 'zQC · HỘI ĐỒNG KIỂM ĐỊNH ÁP LỰC & ĐƯỜNG ỐNG',
    kicker: 'AUTHORIZED INSPECTOR CREDENTIAL · API ICP',
    kickerVi: 'CHỨNG CHỈ KIỂM ĐỊNH VIÊN ÁP LỰC & ĐƯỜNG ỐNG · API',
    designationEn: 'AUTHORIZED PRESSURE & PIPELINE INSPECTOR',
    designationVi: 'KIỂM ĐỊNH VIÊN THIẾT BỊ ÁP LỰC & ĐƯỜNG ỐNG API',
    scopeEn: 'API 510 · API 570 · API 653 · API 580 RBI · API 1104 (22nd Ed.)',
    scopeVi: 'API 510 · API 570 · API 653 · API 580 RBI · API 1104 (22nd)',
    proclamationEn:
      'has met the mechanical integrity, corrosion rate assessment, and open-book pipeline welding code examination requirements of API ICP to serve as',
    proclamationVi:
      'Đã đáp ứng đầy đủ yêu cầu về toàn vẹn cơ khí, đánh giá tốc độ ăn mòn và quy chuẩn hàn đường ống API ICP, chính thức được chứng nhận là',
    signer1Name: 'Robert K. Caldwell, PE',
    signer1RoleEn: 'Chair, ICP Standards Board',
    signer1RoleVi: 'Chủ tịch Hội đồng Quy chuẩn ICP',
    signer2Name: 'Nguyen Thanh Tung, API',
    signer2RoleEn: 'Lead Integrity Examiner',
    signer2RoleVi: 'Trưởng ban Thẩm định Áp lực'
  },
  IWI: {
    accent: '#084152',
    accentSecondary: '#146B82',
    pillarFrom: '#06303D',
    pillarTo: '#0D566B',
    gold: '#C2A052',
    goldLight: '#EEDB9C',
    goldDark: '#635022',
    paperBg: '#FAFDFD',
    bandBg: '#EEF7F7',
    checkBg: '#084152',
    rings: ['#084152', '#B53833', '#C2A052'],
    shape: 'pillar-maritime',
    sealCode: 'IWI',
    sealTone: 'silver-gold',
    accreditationOrg: 'IIW · IAB-041',
    accreditationCode: 'ISO 14731 · ANB',
    mastheadEn: 'zQC · INTERNATIONAL WELDING DIPLOMA BOARD',
    mastheadVi: 'zQC · HỘI ĐỒNG VĂN BẰNG HÀN QUỐC TẾ IIW',
    kicker: 'INTERNATIONAL DIPLOMA · IIW IAB-041',
    kickerVi: 'VĂN BẰNG THANH TRA HÀN QUỐC TẾ · IIW IWI',
    designationEn: 'INTERNATIONAL WELDING INSPECTOR (IIW IWI)',
    designationVi: 'THANH TRA HÀN QUỐC TẾ — IIW (IWI-B / S / C)',
    scopeEn: 'IIW IAB-041 · ISO 3834 · ISO 17635 · ITP & NORSOK M-501',
    scopeVi: 'IIW IAB-041 · ISO 3834 · ISO 17635 · Kế hoạch ITP & NORSOK M-501',
    proclamationEn:
      'has satisfied the harmonized international curriculum in welding metallurgy, quality coordination, and ITP inspection governance established by IIW for',
    proclamationVi:
      'Đã hoàn thành chương trình chuẩn hóa quốc tế về luyện kim hàn, quản lý chất lượng ISO 3834 và thực thi ITP theo khung đào tạo IIW cho văn bằng',
    signer1Name: 'Dr. Henrik Lindqvist',
    signer1RoleEn: 'Authorized National Body Chair',
    signer1RoleVi: 'Chủ tịch Tổ chức Quốc gia IIW',
    signer2Name: 'Pham Duc Anh, IWE/IWI-C',
    signer2RoleEn: 'Diploma Examination Registrar',
    signer2RoleVi: 'Thư ký Hội đồng Cấp bằng IIW'
  },
  ASME_NDT: {
    accent: '#152331',
    accentSecondary: '#0E6B53',
    pillarFrom: '#0F1A26',
    pillarTo: '#16353B',
    gold: '#C2A258',
    goldLight: '#EBD69C',
    goldDark: '#5E4B23',
    paperBg: '#FBFCFC',
    bandBg: '#EFF4F4',
    checkBg: '#152331',
    rings: ['#152331', '#0E6B53', '#C2A258'],
    shape: 'pillar-precision',
    sealCode: 'NDT',
    sealTone: 'platinum',
    accreditationOrg: 'ASME · ISO 9712',
    accreditationCode: 'BPVC IX / V · NDE',
    mastheadEn: 'zQC · ASME BPVC & ISO 9712 NDE BOARD',
    mastheadVi: 'zQC · HỘI ĐỒNG QUY TRÌNH ASME IX & NDT',
    kicker: 'CODES & NDE CERTIFICATION · ASME IX / V',
    kickerVi: 'CHỨNG CHỈ QUY TRÌNH HÀN ASME & NDT ISO 9712',
    designationEn: 'WELDING PROCEDURE & NDT SPECIALIST',
    designationVi: 'CHUYÊN VIÊN QUY TRÌNH HÀN ASME IX & NDT ISO 9712',
    scopeEn: 'ASME BPVC Section IX & V · ISO 9712:2021 · ASNT SNT-TC-1A (VT/PT/MT/UT/RT)',
    scopeVi: 'ASME BPVC Phần IX & V · ISO 9712:2021 · ASNT SNT-TC-1A (VT/PT/MT/UT/RT)',
    proclamationEn:
      'has successfully qualified in welding procedure essential variable auditing (ASME IX) and non-destructive examination methodology (ASME V / ISO 9712) as',
    proclamationVi:
      'Đã đạt chuẩn thẩm định biến thiết yếu WPS/PQR/WPQ theo ASME BPVC Phần IX và phương pháp kiểm tra không phá hủy ASME Phần V / ISO 9712 với chức danh',
    signer1Name: 'Dr. Kenneth R. Hollis',
    signer1RoleEn: 'Chair, Codes & NDE Board',
    signer1RoleVi: 'Chủ tịch Hội đồng Quy chuẩn NDE',
    signer2Name: 'Vo Hoang Son, L-III',
    signer2RoleEn: 'Principal Level III Examiner',
    signer2RoleVi: 'Chuyên gia Thẩm định NDT Bậc III'
  }
};

export function getCertBrandTheme(programId = 'AWS_CWI') {
  return CERT_BRAND_THEMES[programId] || CERT_BRAND_THEMES.AWS_CWI;
}

function escapeSvgText(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Full-bleed A4 Landscape (1122 x 794) Luxury Architectural Security Backdrop:
 * - Left 248px Deep Rich Track Pillar etched with fine gold guilloche security waves & triple gold inlay rail
 * - Right 874px Archival Cotton Ivory Canvas with classic double-hairline security frame, architectural corners,
 *   and an ultra-subtle 4% banknote rosette watermark centered behind the recipient name.
 */
export function buildDiplomaFrameSvg(programId = 'AWS_CWI') {
  const theme = getCertBrandTheme(programId);
  const W = 1122;
  const H = 794;
  const pillarW = 252;
  const uid = `df-${programId}`.replace(/[^A-Za-z0-9_-]/g, '');

  // Engraved vertical twin guilloche ribbons inside the dark left security pillar
  const pillarWaves = [];
  const freqMap = {
    AWS_CWI: 0.085,
    CSWIP_3_1: 0.105,
    CSWIP_3_2: 0.095,
    API: 0.078,
    IWI: 0.115,
    ASME_NDT: 0.072
  };
  const f = freqMap[programId] || 0.09;
  for (const xBase of [26, pillarW - 26]) {
    const p1 = [];
    const p2 = [];
    for (let y = 24; y <= H - 24; y += 6) {
      const dx = 7 * Math.sin(y * f);
      p1.push(`${y === 24 ? 'M' : 'L'}${(xBase + dx).toFixed(1)},${y}`);
      p2.push(`${y === 24 ? 'M' : 'L'}${(xBase - dx).toFixed(1)},${y}`);
    }
    pillarWaves.push(
      `<path d="${p1.join(' ')}" fill="none" stroke="${theme.goldLight}" stroke-width="0.65" stroke-opacity="0.16" />`,
      `<path d="${p2.join(' ')}" fill="none" stroke="${theme.gold}" stroke-width="0.65" stroke-opacity="0.14" />`
    );
  }

  // Subtle concentric gold geometric rings behind the seal zone on the left pillar
  const sealCy = 378;
  const sealCx = pillarW / 2;
  const pillarHalo = [
    `<circle cx="${sealCx}" cy="${sealCy}" r="96" fill="none" stroke="${theme.goldLight}" stroke-width="0.6" stroke-opacity="0.16" stroke-dasharray="3 4" />`,
    `<circle cx="${sealCx}" cy="${sealCy}" r="82" fill="none" stroke="${theme.gold}" stroke-width="0.7" stroke-opacity="0.2" />`
  ].join('');

  // Right Archival Ivory Canvas subtle center banknote rosette watermark (centered at x=687, y=388)
  const rCx = pillarW + (W - pillarW) / 2;
  const rCy = H / 2 + 6;
  const petals = programId === 'API' ? 12 : programId === 'IWI' ? 18 : programId === 'ASME_NDT' ? 16 : 14;
  const rosetteRings = [];
  for (let layer = 0; layer < 4; layer += 1) {
    const baseR = 122 + layer * 22;
    const modA = 13 - layer * 1.5;
    const pts = [];
    const steps = 220;
    for (let i = 0; i <= steps; i += 1) {
      const th = (i / steps) * Math.PI * 2;
      const r = baseR + modA * Math.cos(petals * th + layer * 0.4);
      pts.push(`${i === 0 ? 'M' : 'L'}${(rCx + r * Math.cos(th)).toFixed(1)},${(rCy + r * Math.sin(th)).toFixed(1)}`);
    }
    rosetteRings.push(
      `<path d="${pts.join(' ')} Z" fill="none" stroke="${layer % 2 === 0 ? theme.accent : theme.gold}" stroke-width="0.65" stroke-opacity="${layer % 2 === 0 ? '0.042' : '0.055'}" />`
    );
  }

  // Right-canvas outer & inner frame coordinates
  const rx0 = pillarW + 18;
  const ry0 = 22;
  const rx1 = W - 22;
  const ry1 = H - 22;

  // Two refined architectural right-side corner accents (top-right & bottom-right)
  const rightCorners = [
    [rx1 - 8, ry0 + 8],
    [rx1 - 8, ry1 - 8]
  ]
    .map(([cx, cy]) => {
      if (programId === 'API') {
        return `<g transform="translate(${cx},${cy})"><polygon points="0,-9 9,0 0,9 -9,0" fill="${theme.paperBg}" stroke="${theme.gold}" stroke-width="1" /><polygon points="0,-4 4,0 0,4 -4,0" fill="${theme.accent}" /></g>`;
      }
      if (programId === 'IWI') {
        return `<g transform="translate(${cx},${cy})"><circle cx="0" cy="0" r="8.5" fill="${theme.paperBg}" stroke="${theme.gold}" stroke-width="1" /><circle cx="0" cy="0" r="3.4" fill="${theme.accent}" /></g>`;
      }
      return `<g transform="translate(${cx},${cy})"><rect x="-8" y="-8" width="16" height="16" fill="${theme.paperBg}" stroke="${theme.gold}" stroke-width="1" /><rect x="-3.5" y="-3.5" width="7" height="7" fill="${theme.accent}" /></g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" class="diploma-frame-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-pillar" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${theme.pillarFrom}" />
        <stop offset="100%" stop-color="${theme.pillarTo}" />
      </linearGradient>
      <linearGradient id="${uid}-rail" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${theme.goldDark}" />
        <stop offset="30%" stop-color="${theme.goldLight}" />
        <stop offset="55%" stop-color="${theme.gold}" />
        <stop offset="85%" stop-color="${theme.goldLight}" />
        <stop offset="100%" stop-color="${theme.goldDark}" />
      </linearGradient>
    </defs>

    <!-- Archival cotton ivory paper -->
    <rect x="0" y="0" width="${W}" height="${H}" fill="${theme.paperBg}" />

    <!-- Left Luxury Architectural Security Pillar -->
    <rect x="0" y="0" width="${pillarW}" height="${H}" fill="url(#${uid}-pillar)" />
    <rect x="12" y="12" width="${pillarW - 24}" height="${H - 24}" fill="none" stroke="${theme.goldLight}" stroke-opacity="0.28" stroke-width="0.9" />
    ${pillarWaves.join('')}
    ${pillarHalo}

    <!-- Triple Metallic Gold Architectural Inlay Rail -->
    <rect x="${pillarW}" y="0" width="4.5" height="${H}" fill="url(#${uid}-rail)" />
    <rect x="${pillarW + 8}" y="0" width="1.2" height="${H}" fill="${theme.gold}" fill-opacity="0.55" />

    <!-- Right Canvas Double-Hairline Security Border -->
    <rect x="${rx0}" y="${ry0}" width="${rx1 - rx0}" height="${ry1 - ry0}" fill="none" stroke="${theme.accent}" stroke-width="1.4" stroke-opacity="0.72" />
    <rect x="${rx0 + 6}" y="${ry0 + 6}" width="${rx1 - rx0 - 12}" height="${ry1 - ry0 - 12}" fill="none" stroke="${theme.gold}" stroke-width="0.85" stroke-opacity="0.82" />

    <!-- Whisper Banknote Rosette Watermark -->
    ${rosetteRings.join('')}
    <circle cx="${rCx}" cy="${rCy}" r="106" fill="none" stroke="${theme.accent}" stroke-width="0.55" stroke-opacity="0.048" stroke-dasharray="3 4" />

    <!-- Architectural Corner Accents -->
    ${rightCorners}
  </svg>`;
}

/**
 * Gleaming Coin-Milled Intaglio Metallic Foil Seal with upright circular micro-inscription.
 */
export function buildIntaglioSealSvg({
  programId = 'AWS_CWI',
  year = '2026',
  shortCode = '',
  tierLabel = '',
  uniqueSuffix = 'web'
} = {}) {
  const theme = getCertBrandTheme(programId);
  const uid = `${programId}-${uniqueSuffix}`.replace(/[^A-Za-z0-9_-]/g, '');
  const cx = 80;
  const cy = 80;

  // Smooth 44-tooth scalloped coin-milled embossed edge
  const edgePts = [];
  const teeth = 44;
  const samples = 264;
  for (let i = 0; i <= samples; i += 1) {
    const a = (i / samples) * Math.PI * 2;
    const r = 73.5 + 2.3 * Math.cos(teeth * a);
    edgePts.push(`${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }

  const gradStops =
    theme.sealTone === 'platinum'
      ? { s0: '#F5EFE0', s1: '#C8B07B', s2: '#7F683A', s3: '#E8D3A1', ink: '#15202E' }
      : theme.sealTone === 'silver-gold'
        ? { s0: '#F6EBD0', s1: '#CCA963', s2: '#7E642C', s3: '#EAD59C', ink: '#083745' }
        : theme.sealTone === 'brass'
          ? { s0: '#F7E1A6', s1: '#CE9B40', s2: '#7E5417', s3: '#EBC574', ink: '#4C1118' }
          : { s0: '#FAF0BA', s1: '#D4A848', s2: '#896218', s3: '#EED07A', ink: '#0A1C38' };

  const codeDisplay = escapeSvgText(theme.sealCode || shortCode || 'CWI');
  const yrDisplay = escapeSvgText(String(year || '2026').slice(0, 4));

  return `<svg xmlns="http://www.w3.org/2000/svg" class="diploma-seal-svg" viewBox="0 0 160 160" width="118" height="118" role="img" aria-label="zQC Official ${codeDisplay} Accredited Foil Seal ${yrDisplay}">
    <defs>
      <linearGradient id="foil-${uid}" x1="12%" y1="8%" x2="88%" y2="92%">
        <stop offset="0%" stop-color="${gradStops.s0}" />
        <stop offset="36%" stop-color="${gradStops.s1}" />
        <stop offset="68%" stop-color="${gradStops.s2}" />
        <stop offset="100%" stop-color="${gradStops.s3}" />
      </linearGradient>
      <radialGradient id="core-${uid}" cx="36%" cy="30%" r="70%">
        <stop offset="0%" stop-color="${gradStops.s0}" />
        <stop offset="56%" stop-color="${gradStops.s1}" />
        <stop offset="100%" stop-color="${gradStops.s2}" />
      </radialGradient>
      <path id="topArc-${uid}" d="M 27,80 A 53,53 0 1,1 133,80" />
      <path id="botArc-${uid}" d="M 22,80 A 58,58 0 0,0 138,80" />
    </defs>
    <path d="${edgePts.join(' ')} Z" fill="url(#foil-${uid})" stroke="${gradStops.s2}" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="#FFFFFF" stroke-opacity="0.52" stroke-width="0.85" />
    <circle cx="${cx}" cy="${cy}" r="63.5" fill="none" stroke="${gradStops.ink}" stroke-opacity="0.58" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="43.5" fill="url(#core-${uid})" stroke="${gradStops.ink}" stroke-opacity="0.68" stroke-width="1.15" />
    <circle cx="${cx}" cy="${cy}" r="39.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.44" stroke-width="0.7" stroke-dasharray="2 2" />
    <text fill="${gradStops.ink}" font-family="'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif" font-size="6.6" font-weight="700" letter-spacing="1.5">
      <textPath href="#topArc-${uid}" startOffset="50%" text-anchor="middle">ISO/IEC 17024 ACCREDITED</textPath>
    </text>
    <text fill="${gradStops.ink}" font-family="'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif" font-size="6.4" font-weight="700" letter-spacing="1.45">
      <textPath href="#botArc-${uid}" startOffset="50%" text-anchor="middle">zQC VERIFIED CREDENTIAL</textPath>
    </text>
    <circle cx="31" cy="80" r="1.5" fill="${gradStops.ink}" />
    <circle cx="129" cy="80" r="1.5" fill="${gradStops.ink}" />
    <text x="${cx}" y="66" text-anchor="middle" fill="${gradStops.ink}" font-family="'Be Vietnam Pro', Arial, sans-serif" font-size="6.4" font-weight="700" letter-spacing="1.4">zQC OFFICIAL</text>
    <line x1="56" y1="70.5" x2="104" y2="70.5" stroke="${gradStops.ink}" stroke-opacity="0.45" stroke-width="0.7" />
    <text x="${cx}" y="91" text-anchor="middle" fill="${gradStops.ink}" font-family="'Playfair Display', 'Times New Roman', serif" font-size="22" font-weight="700" letter-spacing="1.2">${codeDisplay}</text>
    <line x1="60" y1="96" x2="100" y2="96" stroke="${gradStops.ink}" stroke-opacity="0.45" stroke-width="0.7" />
    <text x="${cx}" y="106.5" text-anchor="middle" fill="${gradStops.ink}" font-family="'JetBrains Mono', Consolas, monospace" font-size="8.2" font-weight="700" letter-spacing="1.2">${yrDisplay}</text>
  </svg>`;
}

/**
 * Legacy-compatible export alias so existing imports and unit tests continue working seamlessly.
 */
export function buildEfGeometricCrestSvg({
  programId = 'AWS_CWI',
  shortCode = 'AWS CWI',
  tierLabel = 'Qualified'
} = {}) {
  return buildIntaglioSealSvg({ programId, shortCode, tierLabel, uniqueSuffix: 'crest' });
}

/**
 * Bespoke architectural institutional emblem SVG for API & ASME_NDT.
 */
export function buildPartnerCrestSvg(programId = 'API', size = 44) {
  const theme = getCertBrandTheme(programId);
  if (programId === 'API') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="API Individual Certification Programs Emblem">
      <polygon points="32,4 60,32 32,60 4,32" fill="${theme.accent}" stroke="${theme.gold}" stroke-width="2" />
      <polygon points="32,10 54,32 32,54 10,32" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1" />
      <text x="32" y="34" text-anchor="middle" fill="#FFFFFF" font-family="'Playfair Display', 'Times New Roman', serif" font-size="16" font-weight="700" letter-spacing="1.2">API</text>
      <text x="32" y="44" text-anchor="middle" fill="${theme.goldLight}" font-family="'Be Vietnam Pro', Arial, sans-serif" font-size="6.8" font-weight="700" letter-spacing="1.4">ICP</text>
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" role="img" aria-label="ASME BPVC and ISO 9712 Emblem">
    <polygon points="20,5 44,5 59,20 59,44 44,59 20,59 5,44 5,20" fill="${theme.accent}" stroke="${theme.gold}" stroke-width="2" />
    <polygon points="22,10 42,10 54,22 54,42 42,54 22,54 10,42 10,22" fill="none" stroke="${theme.accentSecondary}" stroke-width="1.4" />
    <text x="32" y="32" text-anchor="middle" fill="#FFFFFF" font-family="'Playfair Display', 'Times New Roman', serif" font-size="12.5" font-weight="700" letter-spacing="0.8">ASME</text>
    <line x1="16" y1="36.5" x2="48" y2="36.5" stroke="${theme.goldLight}" stroke-width="0.9" />
    <text x="32" y="45.5" text-anchor="middle" fill="${theme.goldLight}" font-family="'JetBrains Mono', Consolas, monospace" font-size="7.2" font-weight="700" letter-spacing="0.8">IX·V / NDT</text>
  </svg>`;
}

/**
 * Refined Gold-on-Dark UKAS/ANSI-style ISO/IEC 17024 Accreditation Crest for the Left Pillar.
 */
export function buildAccreditationMarkSvg(programId = 'AWS_CWI') {
  const theme = getCertBrandTheme(programId);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="accred-mark-svg" viewBox="0 0 84 74" width="66" height="58" aria-hidden="true">
    <rect x="1.5" y="1.5" width="81" height="71" rx="3" fill="rgba(255,255,255,0.04)" stroke="${theme.goldLight}" stroke-opacity="0.72" stroke-width="1.2" />
    <rect x="5" y="5" width="74" height="34" rx="1.5" fill="rgba(255,255,255,0.07)" stroke="${theme.gold}" stroke-opacity="0.45" stroke-width="0.8" />
    <path d="M27 29 L31.5 16 L42 23.5 L52.5 16 L57 29 Z" fill="none" stroke="${theme.goldLight}" stroke-width="1.8" stroke-linejoin="round" />
    <line x1="27" y1="32.5" x2="57" y2="32.5" stroke="${theme.goldLight}" stroke-width="1.4" />
    <text x="42" y="52.5" text-anchor="middle" fill="${theme.goldLight}" font-family="'Be Vietnam Pro', Arial, sans-serif" font-size="8.2" font-weight="800" letter-spacing="0.8">ISO/IEC 17024</text>
    <text x="42" y="63.5" text-anchor="middle" fill="#E2E8F0" font-family="'JetBrains Mono', Consolas, monospace" font-size="6.4" font-weight="600" letter-spacing="0.9">ACCREDITED</text>
  </svg>`;
}

/**
 * Realistic executive fountain-pen calligraphic SVG signature strokes.
 */
export function buildSignatureSvg(variant = 1, inkColor = '#1E293B') {
  if (variant === 2) {
    return `<svg xmlns="http://www.w3.org/2000/svg" class="diploma-sig-svg" viewBox="0 0 190 46" width="142" height="34" aria-hidden="true">
      <path d="M 26 35 C 32 18, 43 7, 46 8 C 49 9, 34 29, 28 34 C 36 33, 52 29, 62 23 C 68 19, 71 13, 73 14 C 75 15, 67 27, 73 27 C 79 27, 87 17, 90 19 C 93 21, 88 28, 96 25 C 104 22, 113 11, 116 12 C 118 13, 108 32, 114 31 C 121 30, 129 19, 136 22 C 142 24, 146 25, 166 20"
        fill="none" stroke="${inkColor}" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 20 15 C 34 11, 52 10, 64 11" fill="none" stroke="${inkColor}" stroke-width="1.25" stroke-linecap="round" />
      <path d="M 60 36 C 92 31, 132 28, 172 26" fill="none" stroke="${inkColor}" stroke-width="0.95" stroke-opacity="0.72" stroke-linecap="round" />
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="diploma-sig-svg" viewBox="0 0 190 46" width="142" height="34" aria-hidden="true">
    <path d="M 18 35 C 24 19, 33 7, 36 8 C 39 9, 35 28, 39 27 C 43 26, 51 11, 55 11 C 58 11, 54 27, 61 25 C 68 23, 74 17, 79 21 C 83 24, 80 28, 89 24 C 96 20, 103 18, 107 22 C 111 26, 116 14, 124 10 C 128 8, 122 33, 128 31 C 135 28, 143 21, 152 22 C 159 23, 166 20, 174 17"
      fill="none" stroke="${inkColor}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 98 36 C 124 31, 152 28, 178 24" fill="none" stroke="${inkColor}" stroke-width="1" stroke-opacity="0.74" stroke-linecap="round" />
    <circle cx="145" cy="14" r="1.15" fill="${inkColor}" />
  </svg>`;
}

export function buildEfDonutGaugeSvg(scorePct = 0, ringColor = '#0A1E3D') {
  const safe = Math.max(0, Math.min(100, Number(scorePct) || 0));
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - safe / 100);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="transcript-donut-svg" viewBox="0 0 80 80" width="66" height="66" role="img" aria-label="${safe}%">
    <circle cx="40" cy="40" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="5" />
    <circle cx="40" cy="40" r="${r}" fill="none" stroke="${ringColor}" stroke-width="5" stroke-linecap="round"
      stroke-dasharray="${circ.toFixed(3)}" stroke-dashoffset="${offset.toFixed(3)}"
      transform="rotate(-90 40 40)" />
    <text x="40" y="45" text-anchor="middle" fill="${ringColor}" font-family="'Be Vietnam Pro', Arial, sans-serif" font-size="18.5" font-weight="800">${Math.round(safe)}%</text>
  </svg>`;
}

export function getScaleTiersForCert(prog, compositeScore, lang = 'vi') {
  const passMin = prog?.passingPct || 72;
  const assocMin = prog?.associatePct || 60;
  const en = lang === 'en';
  const bi = lang === 'bi';
  const pid = prog?.id || 'AWS_CWI';

  const passCodeByProg = {
    AWS_CWI: 'CWI',
    CSWIP_3_1: '3.1',
    CSWIP_3_2: '3.2',
    API: 'API',
    IWI: 'IWI',
    ASME_NDT: 'NDT'
  };
  const assocCodeByProg = {
    AWS_CWI: 'CAWI',
    CSWIP_3_1: '3.0',
    CSWIP_3_2: '3.1',
    API: 'BASE',
    IWI: 'IWI-B',
    ASME_NDT: 'L1'
  };

  const defs = [
    { min: 0, max: 49, range: '0–49', code: 'T1', nameVi: 'Sơ cấp', nameEn: 'Novice' },
    { min: 50, max: assocMin - 1, range: `50–${assocMin - 1}`, code: 'T2', nameVi: 'Cơ sở', nameEn: 'Developing' },
    {
      min: assocMin,
      max: passMin - 1,
      range: `${assocMin}–${passMin - 1}`,
      code: assocCodeByProg[pid] || 'L3',
      nameVi: 'Cơ bản',
      nameEn: pid === 'AWS_CWI' ? 'CAWI Tier' : 'Foundation'
    },
    { min: passMin, max: 84, range: `${passMin}–84`, code: passCodeByProg[pid] || 'PASS', nameVi: 'Đạt chuẩn', nameEn: 'Qualified' },
    { min: 85, max: 94, range: '85–94', code: 'ADV', nameVi: 'Thành thạo', nameEn: 'Proficient' },
    { min: 95, max: 100, range: '95–100', code: 'TOP', nameVi: 'Xuất sắc', nameEn: 'Distinction' }
  ];

  const sc = Math.max(0, Math.min(100, Math.round(Number(compositeScore) || 0)));
  return defs.map((d) => ({
    ...d,
    label: en ? d.nameEn : bi ? d.nameEn : d.nameVi,
    active: sc >= d.min && sc <= d.max
  }));
}

export function getOverallTierText(prog, compositeScore, lang = 'vi') {
  const tiers = getScaleTiersForCert(prog, compositeScore, lang);
  const hit = tiers.find((t) => t.active) || tiers[3];
  return `${hit.code} · ${hit.label}`;
}

const DOMAIN_BULLETS = {
  'AWS_CWI:A': {
    vi: [
      'Nắm vững luyện kim hàn, vùng HAZ, biến dạng nhiệt và 11 nhóm khuyết tật chuẩn AWS A3.0 / ISO 6520-1.',
      'Đọc thành thạo ký hiệu mối hàn AWS A2.4, kiểm soát WPS/PQR/WPQR và thiết bị hàn hồ quang.',
      'Áp dụng chuẩn an toàn ANSI Z49.1, kiểm tra không phá hủy (VT, PT, MT, RT, UT) và đạo đức nghề nghiệp QC1.'
    ],
    en: [
      'Command of welding metallurgy, HAZ transformation, and discontinuity mechanisms under AWS A3.0 / ISO 6520-1.',
      'Interprets complex AWS A2.4 weld symbols, verifies WPS/PQR essential variables, and destructive test criteria.',
      'Applies ANSI Z49.1 shop safety, NDE method limitations (VT, PT, MT, RT, UT), and AWS QC1 inspector ethics.'
    ]
  },
  'AWS_CWI:B': {
    vi: [
      'Đo kiểm thực tế cháy cạnh (undercut), chân mối hàn góc, độ lồi và mẫu thử uốn theo BOS 2017 Metric.',
      'Phân biệt chính xác tiêu chí nghiệm thu Kết cấu thép (Table 1–3), Đường ống (Table 5) và WPS/WPQ (Table 6–15).',
      'Sử dụng thành thạo bộ thước đo mối hàn (Undercut, Fillet Weld, Cambridge Gauge) theo sai số mm.'
    ],
    en: [
      'Measures undercut depth, fillet weld leg/throat geometry, convexity, and bend specimens under Metric BOS 2017.',
      'Applies distinct acceptance tables across Structural Steel (Table 1–3), Pressure Piping (Table 5), and WPS/WPQ (Table 6–15).',
      'Executes gauge-verified visual disposition decisions cleanly without ambiguity.'
    ]
  },
  'AWS_CWI:C': {
    vi: [
      'Tra cứu nhanh giới hạn chấp nhận khuyết tật đường ống theo API 1104 (22nd Ed., July 2021) — Section 9 NDT.',
      'Đánh giá đúng phê duyệt quy trình hàn (Section 5 Cat I/II), sát hạch thợ hàn (Section 6) và sửa chữa (Section 10).',
      'Áp dụng chuẩn xác quy định NDT chụp phim RT, siêu âm UT và quy tắc ngoại lệ cắt chân/rỗ khí đường ống áp lực.'
    ],
    en: [
      'Navigates API 1104 (22nd Ed., July 2021) rapidly under open-book pacing with Section 9 NDT mastery.',
      'Evaluates procedure qualification (Section 5 Cat I/II), welder qualification (Section 6), and weld repair rules (Section 10).',
      'Resolves radiographic, ultrasonic, and linear/rounded discontinuity acceptance limits for transmission pipelines.'
    ]
  },
  'CSWIP_3_1:A': {
    vi: [
      'Nắm vững nhiệm vụ thanh tra hàn TWI trước, trong và sau hàn theo ISO 3834 & BS EN ISO 17637.',
      'Đọc chuẩn ký hiệu mối hàn ISO 2553, phân biệt góc chiếu System A/B và tính nhiệt lượng (Heat Input kJ/mm).',
      'Kiểm soát nứt hydro (HICC), tiền gia nhiệt (EN 1011-2) và xử lý nhiệt sau hàn (PWHT).'
    ],
    en: [
      'Mastery of TWI inspector duties before, during, and after welding under ISO 3834 and BS EN ISO 17637.',
      'Applies ISO 2553 symbolic representation, arc energy / heat input calculations (kJ/mm), and consumable control.',
      'Controls hydrogen cracking risk via preheat (EN 1011-2), interpass limits, and PWHT compliance.'
    ]
  },
  'CSWIP_3_1:B': {
    vi: [
      'Đánh giá cấp chất lượng B, C, D theo EN ISO 5817 & chuẩn giàn khoan ngoài khơi NORSOK M-501.',
      'Giải đoán mẫu Macro Etch (EN ISO 17639), kiểm tra uốn, kéo ngang và va đập Charpy V-notch.',
      'Phối hợp phương pháp NDT bề mặt & thể tích (PT, MT, RT, UT) xác nhận toàn vẹn mối hàn.'
    ],
    en: [
      'Evaluates weld quality levels B, C, and D strictly to EN ISO 5817 and offshore NORSOK M-501 tolerances.',
      'Interprets macroscopic examinations (EN ISO 17639), transverse tensile, bend, and Charpy impact criteria.',
      'Integrates surface and volumetric NDE techniques (PT, MT, RT, UT) per TWI CSWIP Level 2 scope.'
    ]
  },
  'CSWIP_3_2:A': {
    vi: [
      'Lập kế hoạch giám sát QA/QC tổng thể, hiệu chuẩn thiết bị và quản trị sai lệch hệ thống ISO 3834-2.',
      'Phân tích sâu phim chụp RT (độ đen H&D, IQI), siêu âm UT (DAC/DGS) và PAUT/TOFD mối hàn dày.',
      'Thẩm định hồ sơ WPS/WPQR đa lớp theo ISO 15614-1 và quản lý gia hạn chứng chỉ thợ hàn ISO 9606-1.'
    ],
    en: [
      'Leads overall QA/QC welding surveillance, calibration governance, and ISO 3834-2 non-conformance engineering.',
      'Critically interprets RT film density/IQI sensitivity, UT beam geometry, and PAUT/TOFD findings.',
      'Audits multi-pass WPQR/WPS qualification ranges (ISO 15614-1) and welder renewals (ISO 9606-1).'
    ]
  },
  'CSWIP_3_2:B': {
    vi: [
      'Xử lý sự cố luyện kim thép duplex, thép hợp kim cao và nứt ăn mòn ứng suất (SCC/HIC) công nghiệp nặng.',
      'Phê duyệt quy trình sửa chữa mối hàn phức tạp, thiết lập giới hạn nghiệm thu và đánh giá toàn vẹn FFS.',
      'Điều phối đội ngũ thanh tra Level 2 và nghiệm thu bàn giao thiết bị áp lực / kết cấu trọng điểm.'
    ],
    en: [
      'Resolves high-alloy, duplex stainless, and SCC/HIC metallurgical challenges in heavy fabrication.',
      'Approves specialized repair welding procedures and fitness-for-service disposition limits.',
      'Directs Level 2 inspection teams on critical offshore, power, and pressure-retaining structures.'
    ]
  },
  'API:A': {
    vi: [
      'Áp dụng quy chuẩn kiểm định thiết bị đang vận hành API 510 (Bình áp lực), API 570 (Đường ống) & API 653 (Bồn bể).',
      'Tính toán tốc độ ăn mòn, tuổi thọ còn lại (Remaining Life) và áp suất làm việc tối đa cho phép (MAWP).',
      'Thiết lập chương trình kiểm tra theo rủi ro (API 580 RBI) và giải pháp sửa chữa ASME PCC-2.'
    ],
    en: [
      'Applies in-service mechanical integrity rules under API 510, API 570, and API 653.',
      'Computes corrosion rates, remaining life intervals, minimum required thickness, and MAWP thresholds.',
      'Designs API 580 Risk-Based Inspection (RBI) programs and engineered repairs per ASME PCC-2.'
    ]
  },
  'API:C': {
    vi: [
      'Làm chủ bộ tiêu chuẩn hàn đường ống API 1104 (22nd Edition) với độ chính xác cao khi mở sách tra cứu.',
      'Kiểm soát phê duyệt quy trình hàn (Cat I/II), thợ hàn ống và tiêu chuẩn chất lượng NDT Section 9.',
      'Phân tích hình ảnh phim chụp RT và xử lý sửa chữa khuyết tật ống dẫn dầu khí theo Section 10.'
    ],
    en: [
      'Commands pipeline welding acceptance criteria under API 1104 (22nd Edition) in open-book assessment.',
      'Verifies Cat I/II procedure qualifications, pipeline welder tests, and Section 9 NDE acceptance standards.',
      'Evaluates radiographic film discontinuities and Section 10 pipeline weld repair authorizations.'
    ]
  },
  'IWI:A': {
    vi: [
      'Nắm vững khung năng lực thanh tra hàn quốc tế IIW từ vật liệu kim loại, giản đồ pha đến công nghệ hàn.',
      'Kiểm soát biến số cốt lõi WPS và đánh giá năng lực xưởng chế tạo theo ISO 3834 & ISO 14731.',
      'Quản lý tài liệu kỹ thuật, xử lý nhiệt và ngăn ngừa sai lỗi hình học từ khâu chuẩn bị mép hàn.'
    ],
    en: [
      'Comprehensive IIW command across structural metallurgy, arc processes, and fabrication tolerances.',
      'Manages inspection governance and welding coordination compliance under ISO 3834 and ISO 14731.',
      'Oversees bevel preparation, preheating controls, and residual distortion mitigation.'
    ]
  },
  'IWI:B': {
    vi: [
      'Thiết lập và thực thi Kế hoạch Kiểm tra & Thử nghiệm (ITP) cùng các điểm dừng Hold/Witness xuyên suốt dự án.',
      'Kiểm soát chuẩn bị bề mặt, sơn phủ chống ăn mòn (ISO 8501 / NORSOK) và thử thủy lực (Hydrotest).',
      'Thẩm định hồ sơ kiểm tra không phá hủy (VT, PT, MT, RT, UT) và đóng báo cáo không phù hợp (NCR).'
    ],
    en: [
      'Develops and enforces project-wide Inspection and Test Plans (ITPs) and hold/witness points.',
      'Inspects surface blast cleaning, industrial coating integrity, and hydrostatic pressure test verification.',
      'Audits NDE technique reports and manages Non-Conformance Report (NCR) corrective closures.'
    ]
  },
  'ASME_NDT:A': {
    vi: [
      'Thẩm định PQR/WPS và năng lực thợ hàn WPQ theo Biến thiết yếu (Essential Variables) của ASME BPVC Section IX.',
      'Tra cứu chính xác P-Numbers, F-Numbers, A-Numbers và phạm vi bề dày/đường kính được phê duyệt.',
      'Kiểm tra thử nghiệm phá hủy (uốn dẫn hướng, kéo, va đập CVN) phục vụ phê duyệt quy trình nồi hơi & bình áp lực.'
    ],
    en: [
      'Qualifies WPS, PQR, and WPQ records under ASME BPVC Section IX Essential & Supplementary Variables.',
      'Navigates P-Numbers, F-Numbers, A-Numbers, and qualified thickness/diameter range tables accurately.',
      'Audits ASME mechanical testing compliance (guided bend, tensile, and Charpy impact validation).'
    ]
  },
  'ASME_NDT:B': {
    vi: [
      'Áp dụng quy chuẩn kiểm tra không phá hủy ASME BPVC Section V & chứng chỉ nhân sự ISO 9712:2021.',
      'Nắm vững nguyên lý vật lý và giới hạn áp dụng của Thẩm thấu (PT), Từ tính (MT), Siêu âm (UT) & Chụp phim (RT).',
      'Đánh giá chất lượng phim (IQI, độ đen H&D), hiệu chuẩn khối chuẩn V1/IIW và an toàn bức xạ công nghiệp.'
    ],
    en: [
      'Applies NDE examination procedures under ASME BPVC Section V and ISO 9712:2021 personnel qualification.',
      'Balances physical inspection sensitivity across Liquid Penetrant (PT), Magnetic Particle (MT), UT, and RT.',
      'Verifies radiographic IQI sensitivity, H&D film density, ultrasonic calibration blocks, and radiation safety.'
    ]
  }
};

export function getPartSkillCardMeta(prog, partDef, scorePct, index = 0, lang = 'vi') {
  const en = lang === 'en';
  const bi = lang === 'bi';
  const theme = getCertBrandTheme(prog?.id);
  const ringColor = theme.rings[index % theme.rings.length];
  const passRule = partDef?.passingPct || prog?.passingPct || 72;

  const tier =
    scorePct >= 85
      ? en
        ? 'Distinction · High Proficiency'
        : bi
          ? 'Thành thạo / Distinction'
          : 'Thành thạo chuyên sâu'
      : scorePct >= passRule
        ? en
          ? `Qualified (≥${passRule}%)`
          : bi
            ? `Đạt chuẩn / Qualified (≥${passRule}%)`
            : `Đạt chuẩn (≥${passRule}%)`
        : en
          ? 'Foundation Review'
          : 'Cần củng cố thêm';

  const domainKey = `${prog?.id || 'AWS_CWI'}:${partDef?.part || 'A'}`;
  const bullets = DOMAIN_BULLETS[domainKey] || {
    vi: [
      `Đạt ${Math.round(scorePct)}% trên ngưỡng chuẩn ≥${passRule}% của phần thi ${partDef?.code || ''}.`,
      `Áp dụng quy chuẩn ${prog?.codebookLabel || 'quốc tế'} trong kiểm soát chất lượng mối hàn.`,
      `Phân tích khuyết tật và lập báo cáo nghiệm thu kỹ thuật chuẩn hóa.`
    ],
    en: [
      `Scored ${Math.round(scorePct)}% against the ≥${passRule}% qualification benchmark for ${partDef?.code || ''}.`,
      `Applies governing ${prog?.codebookLabel || 'international'} inspection rules effectively.`,
      `Executes discontinuity evaluation and standardized QA/QC disposition reporting.`
    ]
  };

  return {
    title: en ? partDef?.titleEn || partDef?.title : partDef?.title,
    titleSub: bi && partDef?.titleEn ? partDef.titleEn : null,
    badge: en ? partDef?.badgeEn || partDef?.badge : partDef?.badge,
    tier,
    ringColor,
    summaryVi: partDef?.description || `Đánh giá năng lực chuyên môn ${partDef?.code || 'Part'} theo ${prog?.codebookLabel || 'tiêu chuẩn'}.`,
    summaryEn: partDef?.descriptionEn || `Technical competency assessment for ${partDef?.code || 'Part'} per ${prog?.codebookLabel || 'standards'}.`,
    bulletsVi: bullets.vi,
    bulletsEn: bullets.en
  };
}
