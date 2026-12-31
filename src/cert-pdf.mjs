import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { PROGRAMS_BY_ID } from '../data/cwi-programs.mjs';
import {
  buildAccreditationMarkSvg,
  buildDiplomaFrameSvg,
  buildEfDonutGaugeSvg,
  buildIntaglioSealSvg,
  buildSignatureSvg,
  getCertBrandTheme,
  getOverallTierText,
  getPartSkillCardMeta,
  getScaleTiersForCert
} from '../public/cert-meta.mjs';
import { buildQrSvg } from '../public/qr.mjs';

const execFileAsync = promisify(execFile);

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);

const WALLET_GRADIENTS = {
  AWS_CWI: 'linear-gradient(135deg, #081833 0%, #13315C 54%, #071326 100%)',
  CSWIP_3_1: 'linear-gradient(135deg, #002C59 0%, #054E8A 54%, #002145 100%)',
  CSWIP_3_2: 'linear-gradient(135deg, #0E1B3E 0%, #1E3875 54%, #0A1430 100%)',
  API: 'linear-gradient(135deg, #4E0E17 0%, #7A1926 55%, #380910 100%)',
  IWI: 'linear-gradient(135deg, #06303D 0%, #0D566B 55%, #04222B 100%)',
  ASME_NDT: 'linear-gradient(135deg, #0F1A26 0%, #16353B 55%, #0B121B 100%)'
};

function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDateVi(iso) {
  if (!iso) return '—';
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return String(iso);
  return `${m[3]}/${m[2]}/${m[1]}`;
}

function readLogoDataUri(publicDir, fileName) {
  try {
    const abs = path.join(publicDir, 'images', fileName);
    if (!fs.existsSync(abs)) return null;
    const b64 = fs.readFileSync(abs).toString('base64');
    return `data:image/png;base64,${b64}`;
  } catch {
    return null;
  }
}

function buildBarcodeSvg(certNumber, sigHash) {
  const seedStr = `${certNumber || ''}:${sigHash || ''}`;
  let x = 10;
  const bars = [
    '<rect x="10" y="4" width="2" height="28" fill="#0F172A" />',
    '<rect x="14" y="4" width="2" height="28" fill="#0F172A" />'
  ];
  x = 19;
  for (let i = 0; i < seedStr.length && x < 204; i += 1) {
    const code = seedStr.charCodeAt(i);
    const barW = (code % 3) + 1;
    const gapW = ((code >> 2) % 3) + 1;
    bars.push(`<rect x="${x}" y="4" width="${barW}" height="24" fill="#0F172A" />`);
    x += barW + gapW;
  }
  bars.push('<rect x="206" y="4" width="2" height="28" fill="#0F172A" />');
  bars.push('<rect x="210" y="4" width="2" height="28" fill="#0F172A" />');
  bars.push(`<text x="110" y="42" text-anchor="middle" fill="#475569" font-size="8.5" font-family="'JetBrains Mono', Consolas, monospace">${escapeHtml(certNumber)}</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 46" width="176" height="37" style="display:block;background:#ffffff">${bars.join('')}</svg>`;
}

export function buildCertificatePrintHtml(cert, { lang = 'vi', publicDir, originUrl = 'http://127.0.0.1:4175' } = {}) {
  const progId = cert.programId || 'AWS_CWI';
  const prog = PROGRAMS_BY_ID.get(progId) || PROGRAMS_BY_ID.get('AWS_CWI');
  const theme = getCertBrandTheme(progId);
  const normalizedLang = lang === 'en' || lang === 'bi' ? lang : 'vi';
  const en = normalizedLang === 'en';
  const bi = normalizedLang === 'bi';

  const mastheadTxt = en || bi ? theme.mastheadEn : theme.mastheadVi;
  const kickerTxt = normalizedLang === 'vi' ? theme.kickerVi : theme.kicker;
  const certNoLbl = en ? 'CERTIFICATE NO.' : bi ? 'SỐ CHỨNG CHỈ / CERT NO.' : 'SỐ CHỨNG CHỈ';
  const titleBanner = en
    ? 'CERTIFICATE OF QUALIFICATION'
    : bi
      ? 'CERTIFICATE OF QUALIFICATION · CHỨNG CHỈ NĂNG LỰC'
      : 'CHỨNG CHỈ NĂNG LỰC CHUYÊN MÔN QUỐC TẾ';
  const proclaimTop = en
    ? 'This is to certify that'
    : bi
      ? 'Chứng nhận rằng  ·  This is to certify that'
      : 'Trân trọng chứng nhận';
  const statementTxt = en || bi ? theme.proclamationEn : theme.proclamationVi;
  const designationTxt = en || bi ? theme.designationEn : theme.designationVi;
  const scopeTxt = en || bi ? theme.scopeEn : theme.scopeVi;
  const rawDept = cert.department || (en ? 'Quality Assurance & Welding Inspection' : 'Phòng QA/QC Hàn & NDT');

  const frameSvg = buildDiplomaFrameSvg(progId);
  const accredMarkSvg = buildAccreditationMarkSvg(progId);
  const sig1Svg = buildSignatureSvg(1, theme.accent);
  const sig2Svg = buildSignatureSvg(2, '#1E293B');
  const yearMatch = String(cert.effectiveDate || '').match(/^(\d{4})/);
  const issueYear = yearMatch ? yearMatch[1] : '2026';
  const tierText = getOverallTierText(prog, cert.compositeScore, normalizedLang);
  const sealSvg = buildIntaglioSealSvg({
    programId: progId,
    year: issueYear,
    shortCode: cert.programTitle || prog?.shortCode || 'CWI',
    tierLabel: tierText,
    uniqueSuffix: 'pdf'
  });

  const activeScorePairs = [
    { key: 'A', val: cert.partAScore },
    { key: 'B', val: cert.partBScore },
    { key: 'C', val: cert.partCScore }
  ].filter((p) => p.val !== null && p.val !== undefined);

  const ledgerCellsHtml = [
    ...activeScorePairs.map(
      (p) =>
        `<div class="l-cell"><span class="l-lbl">PART ${escapeHtml(p.key)}</span><strong class="l-val">${Math.round(p.val)}%</strong></div>`
    ),
    `<div class="l-cell is-comp"><span class="l-lbl">${en ? 'COMPOSITE' : 'TỔNG HỢP'}</span><strong class="l-val">${Math.round(cert.compositeScore)}/100</strong><span class="l-tier">${escapeHtml(tierText)}</span></div>`
  ].join('');

  const zqcUri = readLogoDataUri(publicDir, 'zqc-logo.png');
  const zqcHeroHtml = zqcUri
    ? `<img src="${zqcUri}" alt="zQC" style="height:14.5mm;width:auto;object-fit:contain;display:block" />`
    : `<strong style="font-size:18pt;color:${theme.accent}">zQC</strong>`;
  const zqcTranscriptHtml = zqcUri
    ? `<img src="${zqcUri}" alt="zQC" style="height:8.5mm;width:auto;object-fit:contain;display:block" />`
    : '';
  const zqcWalletHtml = zqcUri
    ? `<span class="w-zqc"><img src="${zqcUri}" alt="zQC" style="height:5.2mm;width:auto;display:block" /></span>`
    : '';

  const effDate = formatDateVi(cert.effectiveDate);
  const renDate = formatDateVi(cert.renewal3yrDate);
  const recDate =
    cert.credentialLevel === 'CWI' ? formatDateVi(cert.recert9yrDate) : en ? '3-Year Cycle' : 'Chu kỳ 3 năm';

  const verifyUrl = `${originUrl.replace(/\/$/, '')}/#verify=${encodeURIComponent(cert.certNumber)}`;
  const qrSvg = buildQrSvg(verifyUrl, { sizePx: 78, fg: '#0F172A', bg: '#FFFFFF' });
  const qrLbl = en ? 'SCAN TO VERIFY' : bi ? 'SCAN QR · XÁC THỰC' : 'QUÉT QR XÁC THỰC';

  const tiers = getScaleTiersForCert(prog, cert.compositeScore, normalizedLang);
  const tiersTopHtml = tiers
    .map((t) => `<div class="cell${t.active ? ' active' : ''}"><strong>${escapeHtml(t.range)}</strong></div>`)
    .join('');
  const tiersBotHtml = tiers
    .map((t) => `<div class="cell${t.active ? ' active' : ''}"><strong>${escapeHtml(t.code)}</strong><span>${escapeHtml(t.label)}</span></div>`)
    .join('');

  const passPct = prog?.passingPct || 72;
  const formula = en
    ? `Composite score ${cert.compositeScore}/100 (${tierText}) evaluated under ${cert.codebook} · ${cert.unitSystem} (Qualifying threshold ≥ ${passPct}%).`
    : `Điểm tổng hợp ${cert.compositeScore}/100 (${tierText}) đánh giá theo quy chuẩn ${cert.codebook} · ${cert.unitSystem} (Ngưỡng đạt chuẩn ≥ ${passPct}%).`;

  const skillCardsHtml = activeScorePairs
    .map((p, idx) => {
      const partMeta = prog?.parts?.find((x) => x.part === p.key);
      const meta = getPartSkillCardMeta(prog, partMeta, p.val, idx, normalizedLang);
      const donut = buildEfDonutGaugeSvg(p.val, meta.ringColor);
      const bullets = en ? meta.bulletsEn : meta.bulletsVi;
      return `
        <section class="p-card">
          <div class="p-top">
            ${donut}
            <div>
              <div class="p-track">${escapeHtml(cert.programTitle)} · ${escapeHtml(meta.badge)}</div>
              <h4 class="p-title">${escapeHtml(meta.title)}</h4>
              <div class="p-tier">${escapeHtml(meta.tier)}</div>
            </div>
          </div>
          <ul class="p-bullets">${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
        </section>`;
    })
    .join('');

  const aboutCopy = en
    ? `Issued by zQC to ${cert.holderName} (${rawDept}). This credential certifies verified inspection competency under ${cert.codebook}. Authenticity is cryptographically signed via HMAC-SHA256 and verifiable online via QR scan.`
    : `Chứng chỉ do zQC cấp cho ${cert.holderName} (${rawDept}), xác nhận năng lực kiểm tra hàn đạt chuẩn ${cert.codebook}. Dữ liệu được ký số chống giả mạo HMAC-SHA256 và tra cứu tức thời qua mã QR ở Trang 1.`;

  const walletBg = WALLET_GRADIENTS[progId] || WALLET_GRADIENTS.AWS_CWI;
  const partCols = activeScorePairs.length >= 3 ? 3 : 2;

  return `<!doctype html>
<html lang="${en ? 'en' : 'vi'}">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(cert.certNumber)} — zQC International Certificate PDF</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,500;1,600&display=swap" rel="stylesheet" />
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    font-family: 'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif;
    color: #0F172A;
    background: #FFFFFF;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* ==================== PAGE 1: zQC LUXURY ARCHITECTURAL LANDSCAPE DIPLOMA ==================== */
  .diploma-page {
    position: relative;
    width: 297mm;
    height: 210mm;
    overflow: hidden;
    background: ${theme.paperBg};
  }
  .frame-layer {
    position: absolute;
    inset: 0;
    z-index: 1;
  }
  .frame-layer svg {
    display: block;
    width: 297mm;
    height: 210mm;
  }
  .diploma-layout {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: 66.7mm 1fr;
  }

  /* Left Deep Architectural Security Pillar */
  .pillar {
    padding: 12.5mm 6mm 12mm;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    text-align: center;
    color: #F8FAFC;
  }
  .pillar-top {
    display: grid;
    justify-items: center;
    gap: 2.2mm;
  }
  .pillar-org {
    font-size: 7.2pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${theme.goldLight};
  }
  .pillar-prog {
    display: inline-block;
    padding: 0.9mm 3.4mm;
    border-radius: 0.8mm;
    border: 0.3mm solid rgba(240, 213, 140, 0.48);
    background: rgba(255, 255, 255, 0.08);
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #FFFFFF;
  }
  .seal-wrap svg {
    width: 33mm;
    height: 33mm;
    display: block;
    filter: drop-shadow(0 2mm 4mm rgba(0, 0, 0, 0.42));
  }
  .qr-col {
    display: grid;
    justify-items: center;
    gap: 1.5mm;
    text-align: center;
  }
  .qr-frame {
    padding: 1.8mm;
    background: #FFFFFF;
    border: 0.45mm solid ${theme.goldLight};
    border-radius: 1.4mm;
  }
  .qr-frame svg { display: block; }
  .qr-lbl {
    font-size: 6.4pt;
    font-weight: 700;
    letter-spacing: 0.13em;
    color: ${theme.goldLight};
    text-transform: uppercase;
  }
  .hmac-mini {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 6.2pt;
    color: rgba(226, 232, 240, 0.8);
  }

  /* Right Archival Ivory Canvas */
  .canvas {
    padding: 13.5mm 16.5mm 13mm 17.5mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .canvas-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8mm;
    padding-bottom: 4.2mm;
    border-bottom: 0.35mm solid rgba(196, 154, 62, 0.55);
  }
  .zqc-hero {
    display: grid;
    justify-items: start;
    gap: 1.4mm;
  }
  .issuer-name {
    font-size: 7.4pt;
    font-weight: 700;
    letter-spacing: 0.11em;
    color: #475569;
    text-transform: uppercase;
  }
  .reg-meta {
    text-align: right;
    display: grid;
    gap: 0.8mm;
  }
  .reg-lbl {
    font-size: 6.8pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #475569;
    text-transform: uppercase;
  }
  .reg-no {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 10.2pt;
    font-weight: 700;
    color: ${theme.accent};
  }
  .kicker {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 7pt;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: ${theme.gold};
    text-transform: uppercase;
  }

  .body-stage {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    justify-content: center;
    flex: 1;
    gap: 2.4mm;
    padding: 1.5mm 0;
  }
  .title-banner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4mm;
    width: 142mm;
    margin-bottom: 0.5mm;
  }
  .title-banner span {
    flex: 1;
    height: 0.3mm;
    background: linear-gradient(90deg, transparent, ${theme.gold}, transparent);
  }
  .title-banner strong {
    font-size: 7.8pt;
    font-weight: 800;
    letter-spacing: 0.17em;
    text-transform: uppercase;
    color: ${theme.gold};
    white-space: nowrap;
  }
  .proclaim-top {
    margin: 0;
    font-family: 'Playfair Display', 'Times New Roman', serif;
    font-style: italic;
    font-size: 12pt;
    color: #475569;
  }
  .holder-name {
    margin: 0;
    font-family: 'Playfair Display', 'Times New Roman', serif;
    font-size: 30pt;
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: 0.025em;
    color: #0F172A;
  }
  .holder-rule {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3mm;
    width: 96mm;
    margin: 0.4mm 0;
  }
  .holder-rule span {
    flex: 1;
    height: 0.35mm;
    background: linear-gradient(90deg, transparent, ${theme.gold}, transparent);
  }
  .holder-rule i {
    display: block;
    width: 2mm;
    height: 2mm;
    background: ${theme.gold};
    transform: rotate(45deg);
  }
  .holder-dept {
    margin: 0;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: ${theme.accentSecondary};
  }
  .statement {
    margin: 1.2mm 0 0.8mm;
    max-width: 162mm;
    font-size: 9.2pt;
    line-height: 1.54;
    color: #334155;
  }
  .designation-title {
    margin: 0.5mm 0 0;
    font-family: 'Playfair Display', 'Times New Roman', serif;
    font-size: 17pt;
    font-weight: 800;
    letter-spacing: 0.045em;
    text-transform: uppercase;
    color: ${theme.accent};
  }
  .scope-line {
    margin: 0.4mm 0 0;
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 7.8pt;
    font-weight: 600;
    color: #475569;
  }

  /* Hairline Museum Score Ledger */
  .ledger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 2mm;
    border-top: 0.3mm solid rgba(196, 154, 62, 0.52);
    border-bottom: 0.3mm solid rgba(196, 154, 62, 0.52);
    background: rgba(244, 246, 250, 0.65);
  }
  .l-cell {
    display: grid;
    justify-items: center;
    gap: 0.4mm;
    padding: 1.6mm 5.2mm;
  }
  .l-cell + .l-cell {
    border-left: 0.25mm solid rgba(196, 154, 62, 0.42);
  }
  .l-cell.is-comp {
    padding: 1.6mm 6.2mm;
    background: rgba(15, 23, 42, 0.04);
  }
  .l-lbl { font-size: 6.2pt; font-weight: 700; letter-spacing: 0.11em; color: #475569; text-transform: uppercase; }
  .l-val { font-family: 'JetBrains Mono', Consolas, monospace; font-size: 9.2pt; font-weight: 700; color: ${theme.accent}; }
  .l-tier { font-size: 6.6pt; font-weight: 700; color: ${theme.accentSecondary}; }

  .canvas-footer {
    display: grid;
    grid-template-columns: 1.55fr auto;
    align-items: end;
    gap: 6mm;
    padding-top: 3.8mm;
    border-top: 0.35mm solid rgba(196, 154, 62, 0.52);
  }
  .sigs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6mm;
    align-items: end;
  }
  .sig-col {
    display: grid;
    justify-items: center;
    text-align: center;
    gap: 0.7mm;
  }
  .sig-line {
    width: 44mm;
    height: 0.3mm;
    background: rgba(15, 23, 42, 0.42);
    margin-bottom: 0.6mm;
  }
  .sig-name { font-size: 8.2pt; font-weight: 700; color: #0F172A; }
  .sig-role { font-size: 6.9pt; color: #475569; }
  .dates-list {
    margin: 0;
    padding-left: 5.5mm;
    border-left: 0.25mm solid rgba(15, 23, 42, 0.14);
    display: grid;
    gap: 1.8mm;
  }
  .dates-list dt {
    font-size: 6.2pt;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #475569;
  }
  .dates-list dd {
    margin: 0;
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 8pt;
    font-weight: 700;
    color: #0F172A;
  }

  /* ==================== PAGE 2: EXECUTIVE TRANSCRIPT & ISO CR80 WALLET CARD ==================== */
  .transcript-page {
    page-break-before: always;
    width: 297mm;
    height: 210mm;
    overflow: hidden;
    background: #FFFFFF;
    border-top: 2.2mm solid ${theme.accent};
    padding: 10mm 14mm 10mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5mm;
  }
  .t-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8mm;
    padding-bottom: 4mm;
    border-bottom: 0.35mm solid #E2E8F0;
  }
  .t-brand-row {
    display: flex;
    align-items: center;
    gap: 4mm;
    margin-bottom: 1.2mm;
  }
  .t-eyebrow {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 7.4pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: ${theme.gold};
    text-transform: uppercase;
  }
  .t-title {
    margin: 1mm 0 1mm;
    font-family: 'Playfair Display', 'Times New Roman', serif;
    font-size: 16pt;
    font-weight: 700;
    color: #0F172A;
  }
  .t-formula {
    margin: 0;
    font-size: 8.6pt;
    color: #475569;
  }
  .t-comp {
    background: ${theme.bandBg};
    border: 0.3mm solid rgba(15, 23, 42, 0.14);
    border-radius: 2mm;
    padding: 2.5mm 5mm;
    text-align: center;
    min-width: 38mm;
  }
  .t-comp-lbl { display: block; font-size: 6.3pt; font-weight: 700; letter-spacing: 0.1em; color: #475569; }
  .t-comp-val { display: block; font-family: 'JetBrains Mono', Consolas, monospace; font-size: 15pt; font-weight: 800; color: ${theme.accent}; }
  .t-comp-tier { display: block; font-size: 7.4pt; font-weight: 700; color: ${theme.accentSecondary}; }

  .matrix {
    display: grid;
    grid-template-columns: 32mm repeat(6, 1fr);
    gap: 1.8mm;
  }
  .rowh { display: flex; align-items: center; font-size: 8pt; font-weight: 700; color: #0F172A; }
  .cell {
    background: #F8FAFC;
    border: 0.25mm solid #E2E8F0;
    color: #64748B;
    padding: 2mm 1.5mm;
    border-radius: 1.2mm;
    text-align: center;
    display: grid;
    justify-items: center;
    gap: 0.4mm;
  }
  .cell strong { font-size: 8.3pt; color: inherit; }
  .cell span { font-size: 7pt; }
  .cell.active { background: ${theme.accent}; border-color: ${theme.accent}; color: #FFFFFF; }

  .parts-grid {
    display: grid;
    grid-template-columns: repeat(${partCols}, 1fr);
    gap: 4.5mm;
    flex: 1;
    align-content: start;
  }
  .p-card {
    background: #FAFBFC;
    border: 0.3mm solid #E2E8F0;
    border-radius: 2mm;
    padding: 4mm 4.5mm;
    display: grid;
    gap: 2.5mm;
    align-content: start;
  }
  .p-top { display: flex; align-items: center; gap: 3.5mm; }
  .p-top svg { width: 16mm; height: 16mm; flex-shrink: 0; }
  .p-track { font-family: 'JetBrains Mono', Consolas, monospace; font-size: 6.8pt; font-weight: 700; color: #64748B; text-transform: uppercase; }
  .p-title { margin: 0.6mm 0; font-size: 9.5pt; font-weight: 700; color: #0F172A; line-height: 1.28; }
  .p-tier { font-size: 7.6pt; font-weight: 700; color: ${theme.accent}; }
  .p-bullets { margin: 0; padding-left: 4.2mm; display: grid; gap: 1.4mm; font-size: 7.9pt; line-height: 1.44; color: #334155; }

  .bottom-row {
    display: grid;
    grid-template-columns: 92mm 1fr;
    gap: 6mm;
    align-items: stretch;
    padding-top: 4mm;
    border-top: 0.35mm solid #E2E8F0;
  }

  /* Physical ISO CR80 Wallet ID Card */
  .wallet {
    width: 92mm;
    height: 56mm;
    border-radius: 3mm;
    background: ${walletBg};
    color: #F8FAFC;
    border: 0.35mm solid rgba(212, 175, 55, 0.52);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .w-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2.2mm 3.6mm;
    background: rgba(255, 255, 255, 0.06);
    border-bottom: 0.25mm solid rgba(212, 175, 55, 0.32);
    font-size: 7.2pt;
    font-weight: 700;
    letter-spacing: 0.06em;
  }
  .w-brand { display: inline-flex; align-items: center; gap: 2mm; }
  .w-zqc { display: inline-flex; align-items: center; background: #FFFFFF; border-radius: 1mm; padding: 0.6mm 1.6mm; }
  .w-tier {
    padding: 0.6mm 2mm;
    border-radius: 1mm;
    background: linear-gradient(135deg, #F3D986, #C69128);
    color: #0B1628;
    font-size: 7.2pt;
    font-weight: 800;
  }
  .w-body {
    padding: 2.5mm 3.6mm;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 3mm;
    flex: 1;
  }
  .w-info { display: grid; gap: 0.9mm; }
  .w-name { font-family: 'Playfair Display', 'Times New Roman', serif; font-size: 11.5pt; font-weight: 700; color: #FFFFFF; }
  .w-meta { font-size: 7pt; color: #CBD5E1; }
  .w-mono { font-family: 'JetBrains Mono', Consolas, monospace; }
  .w-strip {
    padding: 1.4mm 3mm;
    background: rgba(212, 175, 55, 0.14);
    border-top: 0.25mm solid rgba(212, 175, 55, 0.28);
    font-size: 5.6pt;
    font-weight: 700;
    letter-spacing: 0.11em;
    color: #E7C86E;
    text-align: center;
  }

  .verify-box {
    background: ${theme.bandBg};
    border: 0.3mm solid #E2E8F0;
    border-radius: 2mm;
    padding: 4mm 5mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2.5mm;
  }
  .v-title { margin: 0; font-size: 9.2pt; font-weight: 700; color: ${theme.accent}; }
  .v-copy { margin: 0; font-size: 8pt; line-height: 1.48; color: #334155; }
  .v-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4mm;
    padding-top: 2.5mm;
    border-top: 0.25mm solid rgba(15, 23, 42, 0.1);
  }
  .v-bc { background: #FFFFFF; padding: 1.2mm 2mm; border-radius: 1.2mm; border: 0.25mm solid #E2E8F0; }
  .v-meta { display: grid; gap: 1mm; font-size: 7.3pt; color: #475569; }
</style>
</head>
<body>
  <!-- PAGE 1: zQC LUXURY ARCHITECTURAL LANDSCAPE DIPLOMA -->
  <article class="diploma-page">
    <div class="frame-layer">${frameSvg}</div>
    <div class="diploma-layout">
      <aside class="pillar">
        <div class="pillar-top">
          <div>${accredMarkSvg}</div>
          <span class="pillar-org">${escapeHtml(theme.accreditationOrg)}</span>
          <span class="pillar-prog">${escapeHtml(cert.programTitle || prog?.shortCode || 'AWS CWI')}</span>
        </div>
        <div class="seal-wrap">${sealSvg}</div>
        <div class="qr-col">
          <div class="qr-frame">${qrSvg}</div>
          <span class="qr-lbl">${escapeHtml(qrLbl)}</span>
          <span class="hmac-mini">HMAC · ${escapeHtml(String(cert.signatureHash || '').slice(0, 14))}…</span>
        </div>
      </aside>

      <div class="canvas">
        <header class="canvas-head">
          <div class="zqc-hero">
            ${zqcHeroHtml}
            <span class="issuer-name">${escapeHtml(mastheadTxt)}</span>
          </div>
          <div class="reg-meta">
            <span class="reg-lbl">${escapeHtml(certNoLbl)}</span>
            <strong class="reg-no">${escapeHtml(cert.certNumber)}</strong>
            <span class="kicker">${escapeHtml(kickerTxt)}</span>
          </div>
        </header>

        <main class="body-stage">
          <div class="title-banner"><span></span><strong>${escapeHtml(titleBanner)}</strong><span></span></div>
          <p class="proclaim-top">${escapeHtml(proclaimTop)}</p>
          <h1 class="holder-name">${escapeHtml(cert.holderName)}</h1>
          <div class="holder-rule"><span></span><i></i><span></span></div>
          <p class="holder-dept">${escapeHtml(rawDept)}</p>
          <p class="statement">${escapeHtml(statementTxt)}</p>
          <h2 class="designation-title">${escapeHtml(designationTxt)}</h2>
          <p class="scope-line">${escapeHtml(scopeTxt)}</p>
          <div class="ledger">${ledgerCellsHtml}</div>
        </main>

        <footer class="canvas-footer">
          <div class="sigs">
            <div class="sig-col">
              ${sig1Svg}
              <div class="sig-line"></div>
              <strong class="sig-name">${escapeHtml(theme.signer1Name)}</strong>
              <span class="sig-role">${escapeHtml(en || bi ? theme.signer1RoleEn : theme.signer1RoleVi)}</span>
            </div>
            <div class="sig-col">
              ${sig2Svg}
              <div class="sig-line"></div>
              <strong class="sig-name">${escapeHtml(theme.signer2Name)}</strong>
              <span class="sig-role">${escapeHtml(en || bi ? theme.signer2RoleEn : theme.signer2RoleVi)}</span>
            </div>
          </div>

          <dl class="dates-list">
            <div><dt>${en ? 'Issue Date' : bi ? 'Issue / Ngày cấp' : 'Ngày cấp'}</dt><dd>${escapeHtml(effDate)}</dd></div>
            <div><dt>${en ? '3-Year Renewal' : bi ? 'Renewal / Gia hạn' : 'Đánh giá lại (3 năm)'}</dt><dd>${escapeHtml(renDate)}</dd></div>
            <div><dt>${en ? 'Recertification' : bi ? 'Recert / Chu kỳ' : 'Chu kỳ tái cấp'}</dt><dd>${escapeHtml(recDate)}</dd></div>
          </dl>
        </footer>
      </div>
    </div>
  </article>

  <!-- PAGE 2: OFFICIAL COMPETENCY TRANSCRIPT & ISO CR80 WALLET CARD -->
  <article class="transcript-page">
    <header class="t-head">
      <div>
        <div class="t-brand-row">
          ${zqcTranscriptHtml}
          <span class="t-eyebrow">${escapeHtml(theme.accreditationOrg)} · ${escapeHtml(theme.accreditationCode)} · ${escapeHtml(cert.certNumber)}</span>
        </div>
        <h2 class="t-title">${en ? 'Official Examination Transcript & Competency Statement' : 'Bảng Điểm Kiểm Tra & Hồ Sơ Năng Lực Chuyên Môn'}</h2>
        <p class="t-formula">${escapeHtml(formula)}</p>
      </div>
      <div class="t-comp">
        <span class="t-comp-lbl">${en ? 'COMPOSITE' : 'ĐIỂM TỔNG HỢP'}</span>
        <strong class="t-comp-val">${Math.round(cert.compositeScore)}/100</strong>
        <span class="t-comp-tier">${escapeHtml(tierText)}</span>
      </div>
    </header>

    <div class="matrix">
      <div class="rowh">${escapeHtml(cert.programTitle || 'Scale')}</div>
      ${tiersTopHtml}
      <div class="rowh">${en ? 'Qualification' : 'Cấp độ chuẩn'}</div>
      ${tiersBotHtml}
    </div>

    <div class="parts-grid">
      ${skillCardsHtml}
    </div>

    <footer class="bottom-row">
      <div class="wallet">
        <div class="w-head">
          <span class="w-brand">${zqcWalletHtml}<span>${escapeHtml(cert.programTitle || 'zQC')}</span></span>
          <span class="w-tier">${escapeHtml(cert.credentialLevel)}</span>
        </div>
        <div class="w-body">
          <div class="w-info">
            <div class="w-name">${escapeHtml(cert.holderName)}</div>
            <div class="w-meta w-mono">Cert #: ${escapeHtml(cert.certNumber)}</div>
            <div class="w-meta">Code: ${escapeHtml(cert.codebook)}</div>
            <div class="w-meta">${en ? 'Valid' : 'Hiệu lực'}: ${escapeHtml(effDate)} → ${escapeHtml(renDate)}</div>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <circle cx="32" cy="32" r="28" fill="none" stroke="#D4AF37" stroke-width="1.4" stroke-dasharray="3 2" />
            <circle cx="32" cy="32" r="22" fill="rgba(212,175,55,0.14)" stroke="#F3D986" stroke-width="1" />
            <text x="32" y="33" text-anchor="middle" font-family="'Playfair Display', 'Times New Roman', serif" font-size="13.5" font-weight="700" fill="#F3D986">zQC</text>
            <text x="32" y="45" text-anchor="middle" font-family="'Be Vietnam Pro', Arial, sans-serif" font-size="5.2" font-weight="700" fill="#F3D986" letter-spacing="0.5">ISO 17024</text>
          </svg>
        </div>
        <div class="w-strip">zQC WELDING &amp; NDT QUALIFICATION BOARD · DIGITALLY SIGNED CREDENTIAL</div>
      </div>

      <div class="verify-box">
        <div>
          <h3 class="v-title">${en ? 'Cryptographic Authenticity & Anti-Fraud Registry' : 'Xác Thực Chứng Chỉ & Bảo Mật Ký Số HMAC-SHA256'}</h3>
          <p class="v-copy">${escapeHtml(aboutCopy)}</p>
        </div>
        <div class="v-foot">
          <div class="v-bc">${buildBarcodeSvg(cert.certNumber, cert.signatureHash)}</div>
          <div class="v-meta">
            <span><b>HMAC-SHA256:</b> <span class="w-mono">${escapeHtml(String(cert.signatureHash || '').slice(0, 26))}…</span></span>
            <span><b>Registry:</b> <span class="w-mono">${escapeHtml(verifyUrl)}</span></span>
          </div>
        </div>
      </div>
    </footer>
  </article>
</body>
</html>`;
}

export function findHeadlessPdfBrowser() {
  for (const candidate of BROWSER_CANDIDATES) {
    try {
      if (fs.existsSync(candidate)) return candidate;
    } catch {
      // Ignore inaccessible path
    }
  }
  return null;
}

export async function generateCertificatePdfBuffer(cert, { lang = 'vi', publicDir, originUrl } = {}) {
  const browserBin = findHeadlessPdfBrowser();
  if (!browserBin) {
    throw new Error('Không tìm thấy trình duyệt Chrome/Edge headless để kết xuất PDF.');
  }

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zqc-pdf-'));
  const profDir = path.join(workDir, 'profile');
  const htmlPath = path.join(workDir, 'certificate.html');
  const pdfPath = path.join(workDir, 'certificate.pdf');
  fs.mkdirSync(profDir, { recursive: true });

  const html = buildCertificatePrintHtml(cert, { lang, publicDir, originUrl });
  fs.writeFileSync(htmlPath, html, 'utf8');

  try {
    const fileUrl = `file:///${htmlPath.replace(/\\/g, '/')}`;
    await execFileAsync(
      browserBin,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-pdf-header-footer',
        '--run-all-compositor-stages-before-draw',
        `--user-data-dir=${profDir}`,
        `--print-to-pdf=${pdfPath}`,
        fileUrl
      ],
      { timeout: 18000, windowsHide: true }
    );

    if (!fs.existsSync(pdfPath)) {
      throw new Error('Trình kết xuất PDF không tạo được tệp đầu ra.');
    }
    const buf = fs.readFileSync(pdfPath);
    if (buf.length < 100 || buf.subarray(0, 5).toString('ascii') !== '%PDF-') {
      throw new Error('Tệp PDF tạo ra không đúng định dạng chuẩn.');
    }
    return buf;
  } finally {
    try {
      fs.rmSync(workDir, { recursive: true, force: true });
    } catch {
      // Ignore transient Windows file locks during temp cleanup
    }
  }
}
