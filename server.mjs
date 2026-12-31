import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  API_1104_BOOKMARKS,
  BOS_2017_BOOKMARKS,
  EXAM_RULES
} from './data/cwi-data.mjs';
import { DOC_MODULES, DRIVE_LIBRARY_META, SOURCE_PDF_FILES } from './data/cwi-library.mjs';
import {
  API_1104_BOOKMARKS_EN,
  BOS_2017_BOOKMARKS_EN,
  DOC_MODULES_EN,
  SOURCE_PDF_EN
} from './data/cwi-en-bank.mjs';
import { CERT_PROGRAMS, PROGRAMS_BY_ID, getProgramPublicInfo } from './data/cwi-programs.mjs';
import { generateCertificatePdfBuffer } from './src/cert-pdf.mjs';
import {
  getAttemptDetail,
  getCandidateProfile,
  getDashboardAnalytics,
  getSessionUser,
  initDb,
  issueCertificateForCandidate,
  listCertificates,
  loadOrCreateHmacSecret,
  loginAccount,
  loginQuickDemo,
  logoutSession,
  registerAccount,
  seedDemoRegistry,
  startExamSession,
  submitExamSession,
  updateCertificateStatus,
  upsertCandidate,
  verifyCertificateByNumber
} from './src/db.mjs';
import {
  validateCandidatePayload,
  validateLoginPayload,
  validateRegisterAccountPayload
} from './src/validators.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(body);
}

function parseSessionCookie(req) {
  const raw = req.headers.cookie || '';
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === 'cwi_session') {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return '';
}

function sessionCookieHeader(token, maxAgeSeconds = 2592000, isSecure = false) {
  const secureFlag = isSecure ? '; Secure' : '';
  return `cwi_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAgeSeconds}${secureFlag}`;
}

async function readJsonBody(req, maxBytes = 1024 * 128) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return req.body ? JSON.parse(req.body) : {};
      } catch {
        throw Object.assign(new Error('JSON không hợp lệ.'), { statusCode: 400 });
      }
    }
    if (Buffer.isBuffer(req.body)) {
      try {
        const raw = req.body.toString('utf8');
        return raw ? JSON.parse(raw) : {};
      } catch {
        throw Object.assign(new Error('JSON không hợp lệ.'), { statusCode: 400 });
      }
    }
    return req.body && typeof req.body === 'object' ? req.body : {};
  }
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error('JSON không hợp lệ.'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  let target = pathname === '/' ? '/index.html' : pathname;
  try {
    target = decodeURIComponent(target);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const safePath = path.resolve(PUBLIC_DIR, `.${target}`);
  if (!safePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(safePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const cache = ext === '.jpg' || ext === '.png' || ext === '.webp' ? 'public, max-age=3600' : 'no-cache';
    res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': cache });
    fs.createReadStream(safePath).pipe(res);
  });
}

export function createCwiHandler({
  dbPath = process.env.VERCEL === '1'
    ? path.join('/tmp', 'cwi-portal', 'cwi.db')
    : path.join(__dirname, 'data', 'cwi.db'),
  dataDir = process.env.VERCEL === '1'
    ? path.join('/tmp', 'cwi-portal')
    : path.join(__dirname, 'data'),
  seed = true
} = {}) {
  const db = initDb(dbPath);
  const hmacSecret = process.env.HMAC_SECRET || loadOrCreateHmacSecret(dbPath === ':memory:' ? ':memory:' : dataDir);
  if (seed) {
    seedDemoRegistry(db, hmacSecret);
  }

  const handler = async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    const method = req.method || 'GET';
    const isSecureReq = process.env.VERCEL === '1' || req.headers['x-forwarded-proto'] === 'https';

    try {
      const rawToken = parseSessionCookie(req);
      const sessionUser = rawToken ? getSessionUser(db, rawToken) : null;

      // API Routes
      if (pathname === '/api/health' && method === 'GET') {
        return sendJson(res, 200, {
          ok: true,
          internalMode: true,
          authEnabled: true,
          rules: EXAM_RULES
        });
      }

      if (pathname === '/api/programs' && method === 'GET') {
        return sendJson(res, 200, {
          programs: CERT_PROGRAMS.map(getProgramPublicInfo)
        });
      }

      if (pathname === '/api/auth/me' && method === 'GET') {
        const progId = url.searchParams.get('programId') || 'AWS_CWI';
        const profile = sessionUser ? getCandidateProfile(db, sessionUser.candidateId, progId) : null;
        return sendJson(res, 200, {
          authenticated: Boolean(sessionUser),
          user: sessionUser,
          profile
        });
      }

      if (pathname === '/api/auth/login' && method === 'POST') {
        const body = await readJsonBody(req);
        const validation = validateLoginPayload(body);
        if (!validation.ok) {
          return sendJson(res, 422, { error: 'Thông tin đăng nhập chưa hợp lệ.', fieldErrors: validation.errors });
        }
        const resAuth = loginAccount(db, validation.data);
        if (resAuth.error) {
          return sendJson(res, resAuth.status, { error: resAuth.error });
        }
        const profile = getCandidateProfile(db, resAuth.data.user.candidateId, body.programId || 'AWS_CWI');
        return sendJson(
          res,
          200,
          { user: resAuth.data.user, profile },
          { 'Set-Cookie': sessionCookieHeader(resAuth.data.rawToken, 2592000, isSecureReq) }
        );
      }

      if (pathname === '/api/auth/register' && method === 'POST') {
        const body = await readJsonBody(req);
        const validation = validateRegisterAccountPayload(body);
        if (!validation.ok) {
          return sendJson(res, 422, { error: 'Thông tin tạo tài khoản chưa hợp lệ.', fieldErrors: validation.errors });
        }
        const resReg = registerAccount(db, validation.data);
        if (resReg.error) {
          return sendJson(res, resReg.status, { error: resReg.error });
        }
        const profile = getCandidateProfile(db, resReg.data.user.candidateId, body.programId || 'AWS_CWI');
        return sendJson(
          res,
          201,
          { user: resReg.data.user, profile },
          { 'Set-Cookie': sessionCookieHeader(resReg.data.rawToken, 2592000, isSecureReq) }
        );
      }

      if (pathname === '/api/auth/quick-demo' && method === 'POST') {
        const body = await readJsonBody(req);
        const resDemo = loginQuickDemo(db);
        const profile = getCandidateProfile(db, resDemo.data.user.candidateId, body.programId || 'AWS_CWI');
        return sendJson(
          res,
          200,
          { user: resDemo.data.user, profile },
          { 'Set-Cookie': sessionCookieHeader(resDemo.data.rawToken, 2592000, isSecureReq) }
        );
      }

      if (pathname === '/api/auth/logout' && method === 'POST') {
        if (rawToken) logoutSession(db, rawToken);
        return sendJson(res, 200, { ok: true }, { 'Set-Cookie': sessionCookieHeader('', 0, isSecureReq) });
      }

      if (pathname === '/api/reference/bos-2017' && method === 'GET') {
        return sendJson(res, 200, {
          title: '2017 AWS CWI Part B Book of Specifications (Metric)',
          titleEn: '2017 AWS CWI Part B Book of Specifications (Metric)',
          sections: BOS_2017_BOOKMARKS.map((sec) => {
            const en = BOS_2017_BOOKMARKS_EN[sec.id] || {};
            return {
              ...sec,
              titleEn: en.titleEn || sec.title,
              summaryEn: en.summaryEn || sec.summary || '',
              contentEn: en.contentEn || sec.content
            };
          })
        });
      }

      if (pathname === '/api/reference/api-1104' && method === 'GET') {
        return sendJson(res, 200, {
          title: 'API Standard 1104 — 22nd Edition (July 2021)',
          titleEn: 'API Standard 1104 — 22nd Edition (July 2021)',
          searchDisabledNotice: 'Theo quy chế Prometric CBT, tìm kiếm từ khóa (Ctrl+F) bị tắt — chỉ điều hướng bằng Bookmarks.',
          searchDisabledNoticeEn: 'Per Prometric CBT exam rules, keyword search (Ctrl+F) is disabled — use Bookmarks navigation only.',
          bookmarks: API_1104_BOOKMARKS.map((bm) => {
            const en = API_1104_BOOKMARKS_EN[bm.id] || {};
            return {
              ...bm,
              titleEn: en.titleEn || bm.title,
              contentEn: en.contentEn || bm.content
            };
          })
        });
      }

      if (pathname === '/api/library' && method === 'GET') {
        const pdfs = SOURCE_PDF_FILES.map(({ slug, fileName, group, part, badge, title, pages, sizeLabel, description }) => {
          const en = SOURCE_PDF_EN[slug] || {};
          return {
            slug,
            fileName,
            group: group || 'CORE_CWI',
            part,
            badge,
            badgeEn: en.badgeEn || badge,
            title,
            titleEn: en.titleEn || title,
            pages,
            pagesEn: en.pagesEn || pages,
            sizeLabel,
            description,
            descriptionEn: en.descriptionEn || description,
            available: fs.existsSync(SOURCE_PDF_FILES.find((x) => x.slug === slug).fullPath),
            url: `/docs/${encodeURIComponent(slug)}`,
            downloadUrl: `/docs/${encodeURIComponent(slug)}?download=1`
          };
        });
        const modules = DOC_MODULES.map((mod) => {
          const enMod = DOC_MODULES_EN[mod.id] || {};
          let sections = mod.sections;
          if (mod.id === 'part-b') {
            sections = BOS_2017_BOOKMARKS.map((sec) => {
              const bEn = BOS_2017_BOOKMARKS_EN[sec.id] || {};
              return {
                heading: sec.title,
                headingEn: bEn.titleEn || sec.title,
                items: sec.summary ? [sec.summary, ...sec.content] : sec.content,
                itemsEn: bEn.summaryEn ? [bEn.summaryEn, ...(bEn.contentEn || sec.content)] : bEn.contentEn || sec.content
              };
            });
          } else if (mod.id === 'part-c') {
            sections = API_1104_BOOKMARKS.map((bm) => {
              const aEn = API_1104_BOOKMARKS_EN[bm.id] || {};
              return {
                heading: bm.title,
                headingEn: aEn.titleEn || bm.title,
                items: bm.content,
                itemsEn: aEn.contentEn || bm.content
              };
            });
          } else {
            sections = mod.sections.map((sec, idx) => {
              const secEn = enMod.sections?.[idx] || {};
              return {
                heading: sec.heading,
                headingEn: secEn.headingEn || sec.heading,
                items: sec.items,
                itemsEn: secEn.itemsEn || sec.items
              };
            });
          }
          const categoryEn =
            mod.id === 'part-b'
              ? 'Part B · BOS 2017 Metric'
              : mod.id === 'part-c'
                ? 'Part C · API 1104 (22nd Ed.)'
                : enMod.categoryEn || mod.category;
          const titleEn =
            mod.id === 'part-b'
              ? 'Part B Practical Specifications & Gauges Handbook (Metric)'
              : mod.id === 'part-c'
                ? 'API 1104 22nd Edition (July 2021) Bookmarks Index'
                : enMod.titleEn || mod.title;
          const summaryEn =
            mod.id === 'part-b'
              ? 'Complete BOS 2017 Metric acceptance tolerances (pp. 1–60) & inspection kit guidance.'
              : mod.id === 'part-c'
                ? 'Quick lookup for key API 1104 tables and clauses without relying on Ctrl+F.'
                : enMod.summaryEn || mod.summary;
          return {
            id: mod.id,
            category: mod.category,
            categoryEn,
            title: mod.title,
            titleEn,
            summary: mod.summary,
            summaryEn,
            sections
          };
        });
        return sendJson(res, 200, { modules, pdfs, driveLibrary: DRIVE_LIBRARY_META });
      }

      if (pathname === '/api/analytics' && method === 'GET') {
        const mineFlag = url.searchParams.get('mine') === '1';
        const candidateId = mineFlag && sessionUser ? sessionUser.candidateId : url.searchParams.get('candidateId') || '';
        const analytics = getDashboardAnalytics(db, {
          candidateId,
          programId: url.searchParams.get('programId') || '',
          part: (url.searchParams.get('part') || '').toUpperCase(),
          mode: (url.searchParams.get('mode') || '').toUpperCase()
        });
        return sendJson(res, 200, analytics);
      }

      const attemptMatch = pathname.match(/^\/api\/attempts\/([^/]+)$/);
      if (attemptMatch && method === 'GET') {
        const detail = getAttemptDetail(db, decodeURIComponent(attemptMatch[1]));
        if (!detail) {
          return sendJson(res, 404, { error: 'Không tìm thấy chi tiết lượt làm bài.' });
        }
        return sendJson(res, 200, detail);
      }

      if (pathname === '/api/candidates' && method === 'POST') {
        const body = await readJsonBody(req);
        const validation = validateCandidatePayload({
          ...body,
          candidateId: sessionUser?.candidateId || body.candidateId
        });
        if (!validation.ok) {
          return sendJson(res, 422, { error: 'Dữ liệu hồ sơ chưa hợp lệ.', fieldErrors: validation.errors });
        }
        const profile = upsertCandidate(db, validation.data);
        return sendJson(res, 201, {
          ...profile,
          eligibilityReason: validation.data.eligibilityReason
        });
      }

      const candMatch = pathname.match(/^\/api\/candidates\/([^/]+)$/);
      if (candMatch && method === 'GET') {
        const progId = url.searchParams.get('programId') || 'AWS_CWI';
        const profile = getCandidateProfile(db, decodeURIComponent(candMatch[1]), progId);
        if (!profile) return sendJson(res, 404, { error: 'Không tìm thấy hồ sơ thí sinh.' });
        return sendJson(res, 200, profile);
      }

      if (pathname === '/api/exams/start' && method === 'POST') {
        if (!sessionUser) {
          return sendJson(res, 401, { error: 'Vui lòng đăng nhập trước khi bắt đầu bài thi.' });
        }
        const body = await readJsonBody(req);
        const result = startExamSession(db, {
          candidateId: sessionUser.candidateId,
          programId: String(body.programId || 'AWS_CWI'),
          part: String(body.part || '').toUpperCase(),
          mode: String(body.mode || 'INTERNAL').toUpperCase(),
          questionCount: body.questionCount ?? null,
          focusMode: String(body.focusMode || 'RANDOM').toUpperCase()
        });
        if (result.error) {
          return sendJson(res, result.status, { error: result.error, code: result.code || null });
        }
        return sendJson(res, result.status, result.data);
      }

      if (pathname === '/api/exams/submit' && method === 'POST') {
        if (!sessionUser) {
          return sendJson(res, 401, { error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' });
        }
        const body = await readJsonBody(req);
        const result = submitExamSession(db, {
          attemptId: String(body.attemptId || ''),
          answers: body.answers,
          durationSeconds: body.durationSeconds
        });
        if (result.error) {
          return sendJson(res, result.status, { error: result.error });
        }
        return sendJson(res, result.status, result.data);
      }

      if (pathname === '/api/certificates/issue' && method === 'POST') {
        if (!sessionUser) {
          return sendJson(res, 401, { error: 'Vui lòng đăng nhập để phát hành chứng nhận.' });
        }
        const body = await readJsonBody(req);
        const result = issueCertificateForCandidate(
          db,
          hmacSecret,
          sessionUser.candidateId,
          String(body.requestedLevel || 'AUTO').toUpperCase(),
          String(body.programId || 'AWS_CWI')
        );
        if (result.error) {
          return sendJson(res, result.status, { error: result.error });
        }
        return sendJson(res, result.status, { certificate: result.data, alreadyIssued: Boolean(result.alreadyIssued) });
      }

      if (pathname === '/api/certificates' && method === 'GET') {
        const q = url.searchParams.get('q') || '';
        const programId = url.searchParams.get('programId') || '';
        const items = listCertificates(db, q, programId);
        return sendJson(res, 200, { items });
      }

      const pdfMatch = pathname.match(/^\/api\/certificates\/([^/]+)\/pdf$/);
      if (pdfMatch && method === 'GET') {
        const cert = verifyCertificateByNumber(db, hmacSecret, decodeURIComponent(pdfMatch[1]));
        if (!cert) {
          return sendJson(res, 404, { error: 'Không tìm thấy chứng chỉ để xuất PDF.' });
        }
        const lang = url.searchParams.get('lang') || 'vi';
        const originUrl = req.headers.host ? `http://${req.headers.host}` : 'http://127.0.0.1:4175';
        const pdfBuf = await generateCertificatePdfBuffer(cert, { lang, publicDir: PUBLIC_DIR, originUrl });
        const safeName = cert.certNumber.replace(/[^A-Za-z0-9_-]/g, '');
        res.writeHead(200, {
          'Content-Type': 'application/pdf',
          'Content-Length': pdfBuf.length,
          'Content-Disposition': `attachment; filename="zQC-${safeName}.pdf"`,
          'Cache-Control': 'no-store'
        });
        res.end(pdfBuf);
        return;
      }

      if (pathname === '/api/certificates/specimen-pdf' && method === 'POST') {
        const body = await readJsonBody(req);
        const progId = String(body.programId || 'AWS_CWI');
        const prog = PROGRAMS_BY_ID.get(progId) || PROGRAMS_BY_ID.get('AWS_CWI');
        const lang = ['vi', 'en', 'bi'].includes(String(body.lang || '').toLowerCase()) ? String(body.lang).toLowerCase() : 'vi';
        const cleanHolder = String(body.holderName || sessionUser?.fullName || 'NGUYEN MINH DUC').trim().slice(0, 80);
        const cleanDept = String(body.department || sessionUser?.department || 'Phòng QA/QC Hàn & NDT').trim().slice(0, 80);
        const shortSan = prog.id.replace(/[^A-Z0-9]/g, '');
        const compositeScore = Math.round(
          prog.parts.reduce((s, x) => s + (x.part === 'A' ? 88 : x.part === 'B' ? 84 : 90), 0) / Math.max(1, prog.parts.length)
        );
        const specimenCert = {
          programId: prog.id,
          programTitle: prog.shortCode,
          certNumber: `${shortSan}-2026-SPECIMEN`,
          status: 'SPECIMEN',
          holderName: cleanHolder,
          department: cleanDept,
          unitSystem: prog.unitLabel,
          codebook: prog.codebookLabel,
          credentialLevel: prog.id === 'AWS_CWI' ? 'CWI' : prog.shortCode,
          credentialTitle: lang === 'en' ? prog.titleEn || prog.title : prog.title,
          partAScore: prog.parts.some((x) => x.part === 'A') ? 88 : null,
          partBScore: prog.parts.some((x) => x.part === 'B') ? 84 : null,
          partCScore: prog.parts.some((x) => x.part === 'C') ? 90 : null,
          compositeScore,
          effectiveDate: '2026-12-01',
          renewal3yrDate: '2029-12-01',
          recert9yrDate: '2035-12-01',
          signatureHash: 'SPECIMEN8F4A92C1E70B3D5A88F1'
        };
        const originUrl = req.headers.host ? `http://${req.headers.host}` : 'http://127.0.0.1:4175';
        const pdfBuf = await generateCertificatePdfBuffer(specimenCert, { lang, publicDir: PUBLIC_DIR, originUrl });
        res.writeHead(200, {
          'Content-Type': 'application/pdf',
          'Content-Length': pdfBuf.length,
          'Content-Disposition': `attachment; filename="zQC-${shortSan}-Specimen.pdf"`,
          'Cache-Control': 'no-store'
        });
        res.end(pdfBuf);
        return;
      }

      const verifyMatch = pathname.match(/^\/api\/certificates\/verify\/([^/]+)$/);
      if (verifyMatch && method === 'GET') {
        const cert = verifyCertificateByNumber(db, hmacSecret, decodeURIComponent(verifyMatch[1]));
        if (!cert) {
          return sendJson(res, 404, { error: 'Không tìm thấy chứng chỉ với mã số này trong hệ thống.' });
        }
        return sendJson(res, 200, { certificate: cert });
      }

      const statusMatch = pathname.match(/^\/api\/certificates\/([^/]+)\/status$/);
      if (statusMatch && method === 'PATCH') {
        const body = await readJsonBody(req);
        const resUpdate = updateCertificateStatus(
          db,
          decodeURIComponent(statusMatch[1]),
          String(body.status || '').toUpperCase(),
          body.note
        );
        if (resUpdate.error) return sendJson(res, resUpdate.status, { error: resUpdate.error });
        const updated = verifyCertificateByNumber(db, hmacSecret, decodeURIComponent(statusMatch[1]));
        return sendJson(res, 200, { certificate: updated });
      }

      const docMatch = pathname.match(/^\/docs\/([^/]+)$/);
      if (docMatch && (method === 'GET' || method === 'HEAD')) {
        const slug = decodeURIComponent(docMatch[1]);
        const entry = SOURCE_PDF_FILES.find((p) => p.slug === slug);
        if (!entry) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Document Not Found');
          return;
        }
        fs.stat(entry.fullPath, (err, stats) => {
          if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Document Not Found');
            return;
          }
          const isDownload = url.searchParams.get('download') === '1';
          const disp = isDownload ? 'attachment' : 'inline';
          res.writeHead(200, {
            'Content-Type': 'application/pdf',
            'Content-Length': String(stats.size),
            'Content-Disposition': `${disp}; filename="${entry.fileName.replace(/"/g, '')}"`,
            'Cache-Control': 'public, max-age=3600'
          });
          if (method === 'HEAD') {
            res.end();
          } else {
            fs.createReadStream(entry.fullPath).pipe(res);
          }
        });
        return;
      }

      if (pathname.startsWith('/api/')) {
        return sendJson(res, 404, { error: 'API endpoint không tồn tại.' });
      }

      // Static Assets
      if (method === 'GET' || method === 'HEAD') {
        return serveStatic(req, res, pathname);
      }

      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
    } catch (err) {
      const status = err?.statusCode || 500;
      const msg = status < 500 ? err.message : 'Lỗi xử lý máy chủ nội bộ.';
      sendJson(res, status, { error: msg });
    }
  };

  return { handler, db };
}

export function createCwiServer(options = {}) {
  const { handler, db } = createCwiHandler(options);
  const server = http.createServer(handler);

  return {
    server,
    db,
    close: () =>
      new Promise((resolve) => {
        server.closeAllConnections?.();
        server.close(() => {
          db.close();
          resolve();
        });
      })
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT || 4173);
  const { server } = createCwiServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`AWS CWI Portal running at http://127.0.0.1:${port}`);
  });
}
