import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCwiServer } from '../server.mjs';
import { CERT_PROGRAMS, findQuestion } from '../data/cwi-programs.mjs';
import { buildQrSvg, generateQrMatrix } from '../public/qr.mjs';
import { buildEfGeometricCrestSvg, getCertBrandTheme } from '../public/cert-meta.mjs';

async function startTestServer() {
  const app = createCwiServer({ dbPath: ':memory:', seed: true });
  await new Promise((resolve) => app.server.listen(0, '127.0.0.1', resolve));
  const addr = app.server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return { baseUrl, close: app.close };
}

function buildPerfectAnswers(programId, part, sessionQuestions) {
  const map = {};
  for (const qDisp of sessionQuestions) {
    const canonical = findQuestion(programId, qDisp.id);
    if (!canonical) continue;
    const correctText = canonical.optsVi?.[canonical.ans] || canonical.opts[canonical.ans];
    const dispOpts = qDisp.optsVi || qDisp.opts || [];
    const dispIdx = dispOpts.indexOf(correctText);
    map[qDisp.id] = dispIdx >= 0 ? dispIdx : canonical.ans;
  }
  return map;
}

function extractCookie(res) {
  const raw = res.headers.get('set-cookie') || '';
  const m = raw.match(/(cwi_session=[^;]+)/);
  return m ? m[1] : '';
}

test('Home programs catalog, auth enforcement, register -> multi-program CSWIP 3.1 & AWS CWI certs + analytics', async () => {
  const { baseUrl, close } = await startTestServer();
  try {
    // 1. Programs endpoint publicly lists all 6 tracks for Home view
    const progData = await (await fetch(`${baseUrl}/api/programs`)).json();
    assert.equal(progData.programs.length, 6);
    assert.deepEqual(
      progData.programs.map((p) => p.id),
      ['AWS_CWI', 'CSWIP_3_1', 'CSWIP_3_2', 'API', 'IWI', 'ASME_NDT']
    );

    // 2. Unauthenticated exam start is allowed for anonymous practice
    const unauthRes = await fetch(`${baseUrl}/api/exams/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programId: 'CSWIP_3_1', part: 'A' })
    });
    assert.equal(unauthRes.status, 201);

    // 3. Register new internal account (username + password + fullName + department, NO CCCD)
    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'inspector.nam',
        password: 'password123',
        fullName: 'HOANG VAN NAM',
        department: 'QA/QC Kết Cấu'
      })
    });
    assert.equal(regRes.status, 201);
    const cookie = extractCookie(regRes);
    assert.ok(cookie.startsWith('cwi_session='));
    const regBody = await regRes.json();
    assert.equal(regBody.user.fullName, 'HOANG VAN NAM');

    // 4. Complete CSWIP 3.1 (Part A & Part B) with randomized questions + shuffled A/B/C/D options -> 100% score & CSWIP31 cert
    for (const part of ['A', 'B']) {
      const sRes = await fetch(`${baseUrl}/api/exams/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ programId: 'CSWIP_3_1', part, mode: 'INTERNAL' })
      });
      assert.equal(sRes.status, 201);
      const sData = await sRes.json();
      assert.equal(sData.programId, 'CSWIP_3_1');
      assert.equal(sData.shuffled, true);
      assert.equal(sData.questions[0].ans, undefined);
      assert.ok(sData.questions.length === (part === 'A' ? 10 : 8));

      const subData = await (await fetch(`${baseUrl}/api/exams/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({
          attemptId: sData.attemptId,
          answers: buildPerfectAnswers('CSWIP_3_1', part, sData.questions),
          durationSeconds: 120
        })
      })).json();
      assert.equal(subData.status, 'PASSED');
      assert.equal(subData.scorePct, 100);
      assert.ok(subData.review.every((r) => r.isCorrect && r.chosen === r.correctAns));
    }

    const issueCswipRes = await fetch(`${baseUrl}/api/certificates/issue`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ programId: 'CSWIP_3_1' })
    });
    assert.equal(issueCswipRes.status, 201);
    const issuedCswip = await issueCswipRes.json();
    assert.match(issuedCswip.certificate.certNumber, /^CSWIP31-\d{4}-\d{6}$/);
    assert.equal(issuedCswip.certificate.programId, 'CSWIP_3_1');
    assert.equal(issuedCswip.certificate.partCScore, null);

    // 5. Same user also completes IWI and issues IWI certificate independently
    for (const part of ['A', 'B']) {
      const sData = await (await fetch(`${baseUrl}/api/exams/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ programId: 'IWI', part, mode: 'INTERNAL' })
      })).json();
      await fetch(`${baseUrl}/api/exams/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ attemptId: sData.attemptId, answers: buildPerfectAnswers('IWI', part, sData.questions), durationSeconds: 95 })
      });
    }
    const issueIwi = await (await fetch(`${baseUrl}/api/certificates/issue`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ programId: 'IWI' })
    })).json();
    assert.match(issueIwi.certificate.certNumber, /^IWI-\d{4}-\d{6}$/);

    // 6. Verify HMAC signature & Dashboard analytics program breakdown
    const verCswip = await (await fetch(`${baseUrl}/api/certificates/verify/${issuedCswip.certificate.certNumber}`)).json();
    assert.equal(verCswip.certificate.signatureValid, true);

    const analytics = await (await fetch(`${baseUrl}/api/analytics?programId=CSWIP_3_1`)).json();
    assert.equal(analytics.summary.totalAttempts, 2);
    assert.equal(analytics.summary.totalCertificates, 2); // 1 seeded + 1 newly issued CSWIP31
  } finally {
    await close();
  }
});

test('Quick demo login, wrong password rejection, logout, library PDF & static checks', async () => {
  const { baseUrl, close } = await startTestServer();
  try {
    // 1-click quick demo login works cleanly
    const demoRes = await fetch(`${baseUrl}/api/auth/quick-demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    assert.equal(demoRes.status, 200);
    const cookie = extractCookie(demoRes);
    assert.ok(cookie);

    const meRes = await (await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie } })).json();
    assert.equal(meRes.authenticated, true);
    assert.ok(meRes.user.username);

    // Wrong password rejected with 401
    const badLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'qa.engineer', password: 'wrongpassword' })
    });
    assert.equal(badLogin.status, 401);

    // Logout clears session cleanly
    const outRes = await fetch(`${baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { Cookie: cookie }
    });
    assert.equal(outRes.status, 200);
    const meAfter = await (await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: cookie } })).json();
    assert.equal(meAfter.authenticated, false);

    // PDF & static image assets
    const pdfHead = await fetch(`${baseUrl}/docs/bos-2017-metric.pdf`, { method: 'HEAD' });
    assert.equal(pdfHead.status, 200);
    assert.equal(pdfHead.headers.get('content-type'), 'application/pdf');

    for (const [assetPath, expectedType] of [
      ['/', 'text/html'],
      ['/styles.css', 'text/css'],
      ['/app.mjs', 'javascript'],
      ['/i18n.mjs', 'javascript'],
      ['/images/zqc-logo.png', 'image/png'],
      ['/images/aws-logo.png', 'image/png'],
      ['/images/cswip-logo.png', 'image/png'],
      ['/images/twi-logo.png', 'image/png'],
      ['/images/iiw-logo.png', 'image/png']
    ]) {
      const r = await fetch(`${baseUrl}${assetPath}`);
      assert.equal(r.status, 200);
      assert.match(r.headers.get('content-type') || '', new RegExp(expectedType));
    }

    // Bilingual dictionary completeness across all programs, questions, bookmarks & library
    const progsRes = await (await fetch(`${baseUrl}/api/programs`)).json();
    for (const p of progsRes.programs) {
      assert.ok(p.titleEn && p.taglineEn && p.organizationEn);
      for (const part of p.parts) {
        assert.ok(part.titleEn && part.badgeEn && part.descriptionEn);
        assert.ok(part.officialBenchmark && part.officialBenchmarkEn, `Missing benchmark on ${p.id}:${part.part}`);
        assert.ok(part.durationMinutes >= 10 && part.durationMinutes <= 60, `Expected calibrated timer (10-60m) on ${p.id}:${part.part}, got ${part.durationMinutes}`);
      }
    }
    for (const prog of CERT_PROGRAMS) {
      for (const q of prog.questions) {
        const enriched = findQuestion(prog.id, q.id);
        assert.ok(enriched.qVi && enriched.qEn, `Missing qVi/qEn on ${q.id}`);
        assert.ok(enriched.expVi && enriched.expEn, `Missing expVi/expEn on ${q.id}`);
        assert.equal(enriched.optsVi.length, enriched.optsEn.length, `Option length mismatch on ${q.id}`);
      }
    }
    const bosRes = await (await fetch(`${baseUrl}/api/reference/bos-2017`)).json();
    assert.ok(bosRes.sections[0].titleEn && bosRes.sections[0].contentEn.length > 0);
    const libRes = await (await fetch(`${baseUrl}/api/library`)).json();
    assert.equal(libRes.pdfs.length, 12);
    assert.equal(libRes.modules.length, 8);
    assert.equal(libRes.driveLibrary.folderUrl, 'https://drive.google.com/drive/folders/1_CxoSMEUn70ALa_Fkd_1YeI7EJvO7bXL');
    assert.ok(libRes.pdfs.every((p) => p.available === true && p.titleEn && p.badgeEn));
    assert.ok(libRes.modules.every((m) => m.titleEn && m.sections.length > 0));

    // Verify all 12 Drive & Core PDF endpoints return valid 200 application/pdf
    for (const p of libRes.pdfs) {
      const pdfResp = await fetch(`${baseUrl}${p.url}`, { method: 'HEAD' });
      assert.equal(pdfResp.status, 200, `Missing PDF ${p.slug}`);
      assert.equal(pdfResp.headers.get('content-type'), 'application/pdf');
    }

    // Verify AWS CWI Part A draws randomized 20/28 questions with shuffled A/B/C/D options
    const dRes = await fetch(`${baseUrl}/api/auth/quick-demo`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    const dCookie = extractCookie(dRes);
    const run1 = await (await fetch(`${baseUrl}/api/exams/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: dCookie },
      body: JSON.stringify({ programId: 'AWS_CWI', part: 'A', mode: 'PRACTICE' })
    })).json();
    const run2 = await (await fetch(`${baseUrl}/api/exams/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: dCookie },
      body: JSON.stringify({ programId: 'AWS_CWI', part: 'A', mode: 'PRACTICE' })
    })).json();
    assert.equal(run1.questions.length, 28);
    assert.equal(run1.poolCount, 28);
    const order1 = run1.questions.map((q) => q.id).join(',');
    const order2 = run2.questions.map((q) => q.id).join(',');
    assert.notEqual(order1, order2, 'Two randomized exam draws should differ in question order/selection');
    const anyOptionShuffled = run1.questions.some((qDisp) => {
      const orig = findQuestion('AWS_CWI', qDisp.id);
      return JSON.stringify(qDisp.optsVi || qDisp.opts) !== JSON.stringify(orig.optsVi || orig.opts);
    });
    assert.equal(anyOptionShuffled, true, 'At least some questions should display shuffled option orders');
    assert.ok(run1.practiceKeys && run1.practiceKeys[run1.questions[0].id], 'PRACTICE mode exposes instant practiceKeys');

    // Anonymous candidates can start and submit without a login session.
    const anonStartRes = await fetch(`${baseUrl}/api/exams/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programId: 'AWS_CWI', part: 'A', mode: 'PRACTICE', questionCount: 1 })
    });
    assert.equal(anonStartRes.status, 201);
    const anonRun = await anonStartRes.json();
    assert.ok(anonRun.attemptId);
    const anonSubmitRes = await fetch(`${baseUrl}/api/exams/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ attemptId: anonRun.attemptId, answers: {}, durationSeconds: 1 })
    });
    assert.equal(anonSubmitRes.status, 200);

    // Verify MIXED Combined Full-Track Mock + custom length + WEAKEST focus + no keys in INTERNAL mode
    const quickCswip = await (await fetch(`${baseUrl}/api/exams/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: dCookie },
      body: JSON.stringify({ programId: 'CSWIP_3_1', part: 'MIXED', mode: 'INTERNAL', questionCount: 5, focusMode: 'RANDOM' })
    })).json();
    assert.equal(quickCswip.part, 'MIXED');
    assert.equal(quickCswip.questions.length, 5);
    assert.equal(quickCswip.practiceKeys, undefined, 'INTERNAL mode must never return practiceKeys');

    // Submit all-wrong answers on quickCswip to seed weak topics, then verify WEAKEST prioritizes weak topics
    const wrongAnswers = {};
    for (const qDisp of quickCswip.questions) {
      const canonical = findQuestion('CSWIP_3_1', qDisp.id);
      const correctText = canonical.optsVi?.[canonical.ans] || canonical.opts[canonical.ans];
      const dispIdx = (qDisp.optsVi || qDisp.opts).indexOf(correctText);
      wrongAnswers[qDisp.id] = dispIdx === 0 ? 1 : 0;
    }
    const subMixed = await (await fetch(`${baseUrl}/api/exams/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: dCookie },
      body: JSON.stringify({ attemptId: quickCswip.attemptId, answers: wrongAnswers, durationSeconds: 45 })
    })).json();
    assert.equal(subMixed.part, 'MIXED');
    assert.equal(subMixed.scoreCorrect, 0);

    const fullMixed = await (await fetch(`${baseUrl}/api/exams/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: dCookie },
      body: JSON.stringify({ programId: 'CSWIP_3_1', part: 'MIXED', mode: 'PRACTICE', questionCount: 'FULL', focusMode: 'WEAKEST' })
    })).json();
    assert.equal(fullMixed.questions.length, 18);
    assert.ok(fullMixed.questions.some((q) => q.part === 'A') && fullMixed.questions.some((q) => q.part === 'B'));

    // Candidate UI removes hero logo/pill strip, Certificate & Verify navigation while keeping backend APIs intact.
    const html = await (await fetch(`${baseUrl}/`)).text();
    assert.doesNotMatch(html, /class="hero-brand-line"/);
    assert.doesNotMatch(html, /data-jump-panel="panel-certificate"/);
    assert.doesNotMatch(html, /id="tab-certificate"/);
    assert.doesNotMatch(html, /data-jump-panel="panel-verify"/);
    assert.doesNotMatch(html, /id="tab-verify"/);
    assert.doesNotMatch(html, /id="btn-home-verify"/);
    assert.doesNotMatch(html, /id="btn-header-login"/);
    assert.doesNotMatch(html, /id="btn-banner-login"/);
    assert.doesNotMatch(html, /id="auth-dialog"/);
    assert.doesNotMatch(html, /id="exam-camera-dialog"/);
    assert.doesNotMatch(html, /id="exam-camera-status"/);
    assert.doesNotMatch(html, /id="exam-live-cam"/);
    assert.doesNotMatch(html, /id="exam-proctor-card"/);
    assert.doesNotMatch(html, /id="exam-monitor-dialog"/);
    assert.doesNotMatch(html, /id="exam-attention-lock"/);
    assert.doesNotMatch(html, /id="btn-open-exam-monitor"/);
    assert.doesNotMatch(html, /id="btn-recover-camera"/);
    assert.doesNotMatch(html, /id="result-proctor-card"/);

    // Verify direct Certificate PDF export endpoints (issued CWI-2026-841104 + Specimen PDF)
    const certPdfRes = await fetch(`${baseUrl}/api/certificates/CWI-2026-841104/pdf?lang=bi`);
    assert.equal(certPdfRes.status, 200);
    assert.equal(certPdfRes.headers.get('content-type'), 'application/pdf');
    assert.match(certPdfRes.headers.get('content-disposition') || '', /attachment; filename="zQC-CWI-2026-841104\.pdf"/);
    const certPdfBuf = Buffer.from(await certPdfRes.arrayBuffer());
    assert.equal(certPdfBuf.subarray(0, 5).toString('ascii'), '%PDF-');

    const specPdfRes = await fetch(`${baseUrl}/api/certificates/specimen-pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programId: 'API', lang: 'en', holderName: 'TRAN TEST PDF' })
    });
    assert.equal(specPdfRes.status, 200);
    assert.equal(specPdfRes.headers.get('content-type'), 'application/pdf');
    const specPdfBuf = Buffer.from(await specPdfRes.arrayBuffer());
    assert.equal(specPdfBuf.subarray(0, 5).toString('ascii'), '%PDF-');
    assert.ok(specPdfBuf.length > 10000);

    // Verify all 6 certification programs have distinct crests/themes & export valid PDFs
    const seenShapes = new Set();
    const seenAccents = new Set();
    for (const pid of ['AWS_CWI', 'CSWIP_3_1', 'CSWIP_3_2', 'API', 'IWI', 'ASME_NDT']) {
      const theme = getCertBrandTheme(pid);
      seenShapes.add(theme.shape);
      seenAccents.add(theme.accent);
      const crest = buildEfGeometricCrestSvg({ programId: pid, scorePct: 86, shortCode: pid, tierLabel: 'Qualified' });
      assert.ok(crest.includes('xmlns="http://www.w3.org/2000/svg"'), `Missing xmlns on crest for ${pid}`);
    }
    assert.equal(seenShapes.size, 6, 'Every program should render a distinct geometric crest motif');
    assert.equal(seenAccents.size, 6, 'Every program should have a distinct brand accent color');

    const cswipPdf = await fetch(`${baseUrl}/api/certificates/specimen-pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programId: 'CSWIP_3_1', lang: 'vi', holderName: 'NGUYEN MINH DUC' })
    });
    assert.equal(cswipPdf.status, 200);
    assert.equal(Buffer.from(await cswipPdf.arrayBuffer()).subarray(0, 5).toString('ascii'), '%PDF-');

    // Verify ISO 18004 QR matrix structural integrity & SVG generation
    const qrMat = generateQrMatrix('http://127.0.0.1:4175/#verify=CWI-2026-841104');
    assert.ok(qrMat.size >= 29, `Expected >=29x29 QR matrix, got ${qrMat.size}`);
    assert.equal(qrMat.modules[0][0], 1); // Top-left finder corner
    assert.equal(qrMat.modules[1][1], 0); // Top-left finder inner ring
    assert.equal(qrMat.modules[3][3], 1); // Top-left finder center
    assert.equal(qrMat.modules[0][qrMat.size - 1], 1); // Top-right finder corner
    assert.equal(qrMat.modules[qrMat.size - 1][0], 1); // Bottom-left finder corner
    const qrSvgStr = buildQrSvg('http://127.0.0.1:4175/#verify=CWI-2026-841104', { sizePx: 100 });
    assert.ok(qrSvgStr.includes('<path d="M') && qrSvgStr.includes('xmlns="http://www.w3.org/2000/svg"'));

    // Verify Vercel serverless entrypoint handler responds cleanly on /api/health
    const { default: vercelHandler } = await import('../api/index.mjs');
    const mockRes = {
      statusCode: 0,
      headers: {},
      body: '',
      writeHead(code, hdrs) {
        this.statusCode = code;
        this.headers = hdrs || {};
      },
      end(chunk) {
        this.body = String(chunk || '');
      }
    };
    await vercelHandler({ url: '/api/health', method: 'GET', headers: { host: 'example.vercel.app' } }, mockRes);
    assert.equal(mockRes.statusCode, 200);
    assert.equal(JSON.parse(mockRes.body).ok, true);
  } finally {
    await close();
  }
});
