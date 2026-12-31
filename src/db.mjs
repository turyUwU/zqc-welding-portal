import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { EXAM_RULES } from '../data/cwi-data.mjs';
import { PROGRAMS_EN, enrichQuestionBi } from '../data/cwi-en-bank.mjs';
import { CERT_PROGRAMS, PROGRAMS_BY_ID, findQuestion } from '../data/cwi-programs.mjs';

export function loadOrCreateHmacSecret(dataDir) {
  if (!dataDir || dataDir === ':memory:') {
    return 'cwi-portal-ephemeral-test-secret';
  }
  const secretPath = path.join(dataDir, '.hmac_secret');
  if (fs.existsSync(secretPath)) {
    return fs.readFileSync(secretPath, 'utf8').trim();
  }
  fs.mkdirSync(dataDir, { recursive: true });
  const secret = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(secretPath, secret, 'utf8');
  return secret;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 32).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, expectedHex] = String(storedHash || '').split(':');
  if (!salt || !expectedHex) return false;
  const actualBuf = crypto.scryptSync(String(password), salt, 32);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function hashSessionToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken || '')).digest('hex');
}

export function signCertificate(secret, payload) {
  const canonical = [
    payload.certNumber,
    payload.candidateId,
    payload.credentialLevel,
    payload.effectiveDate,
    payload.partAScore,
    payload.partBScore,
    payload.partCScore
  ].join('|');
  return crypto.createHmac('sha256', secret).update(canonical).digest('hex').slice(0, 24).toUpperCase();
}

export function computeEffectiveDates(issuedIso) {
  const d = new Date(issuedIso);
  const eff = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1));
  const ren3 = new Date(Date.UTC(eff.getUTCFullYear() + 3, eff.getUTCMonth(), 1));
  const rec9 = new Date(Date.UTC(eff.getUTCFullYear() + 9, eff.getUTCMonth(), 1));
  const fmt = (x) => x.toISOString().slice(0, 10);
  return {
    effectiveDate: fmt(eff),
    renewal3yrDate: fmt(ren3),
    recert9yrDate: fmt(rec9)
  };
}

function ensureColumn(db, tableName, colName, colDef) {
  const cols = db.prepare(`PRAGMA table_info('${tableName}')`).all();
  if (!cols.some((c) => c.name === colName)) {
    db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${colName} ${colDef}`);
  }
}

export function initDb(dbPath) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      full_name TEXT NOT NULL,
      department TEXT NOT NULL DEFAULT 'QA/QC',
      role TEXT NOT NULL DEFAULT 'CANDIDATE',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      national_id TEXT NOT NULL,
      education_level TEXT NOT NULL,
      experience_years REAL NOT NULL,
      eligibility_tier TEXT NOT NULL,
      vision_jaeger TEXT NOT NULL,
      vision_color_tested INTEGER NOT NULL DEFAULT 1,
      vision_exam_date TEXT NOT NULL,
      codebook TEXT NOT NULL DEFAULT 'API 1104 (22nd Ed., July 2021)',
      unit_system TEXT NOT NULL DEFAULT 'Metric (BOS 2017)',
      part_b_completed_at TEXT,
      window_expires_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS exam_attempts (
      id TEXT PRIMARY KEY,
      candidate_id TEXT NOT NULL,
      part TEXT NOT NULL CHECK (part IN ('A', 'B', 'C', 'MIXED')),
      mode TEXT NOT NULL CHECK (mode IN ('OFFICIAL', 'PRACTICE')),
      attempt_number INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL CHECK (status IN ('IN_PROGRESS', 'PASSED', 'FAILED')),
      question_ids_json TEXT NOT NULL,
      answers_json TEXT,
      score_correct INTEGER DEFAULT 0,
      score_total INTEGER DEFAULT 0,
      score_pct INTEGER DEFAULT 0,
      started_at TEXT NOT NULL,
      submitted_at TEXT,
      duration_seconds INTEGER DEFAULT 0,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      cert_number TEXT NOT NULL UNIQUE,
      candidate_id TEXT NOT NULL,
      credential_level TEXT NOT NULL CHECK (credential_level IN ('CWI', 'CAWI')),
      codebook TEXT NOT NULL,
      unit_system TEXT NOT NULL,
      part_a_score INTEGER NOT NULL,
      part_b_score INTEGER NOT NULL,
      part_c_score INTEGER NOT NULL,
      composite_score INTEGER NOT NULL,
      issued_at TEXT NOT NULL,
      effective_date TEXT NOT NULL,
      renewal_3yr_date TEXT NOT NULL,
      recert_9yr_date TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('ACTIVE', 'EXPIRED', 'REVOKED')),
      status_note TEXT,
      signature_hash TEXT NOT NULL,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_attempts_candidate_part ON exam_attempts(candidate_id, part, mode);
    CREATE INDEX IF NOT EXISTS idx_certs_number ON certificates(cert_number);
    CREATE INDEX IF NOT EXISTS idx_certs_candidate ON certificates(candidate_id);
  `);

  ensureColumn(db, 'candidates', 'department', "TEXT NOT NULL DEFAULT 'Nội bộ'");
  ensureColumn(db, 'candidates', 'user_id', 'TEXT');
  ensureColumn(db, 'exam_attempts', 'program_id', "TEXT NOT NULL DEFAULT 'AWS_CWI'");
  ensureColumn(db, 'exam_attempts', 'option_orders_json', "TEXT NOT NULL DEFAULT '{}'");
  ensureColumn(db, 'certificates', 'program_id', "TEXT NOT NULL DEFAULT 'AWS_CWI'");
  ensureColumn(db, 'certificates', 'credential_title', "TEXT NOT NULL DEFAULT 'AWS CWI — Certified Welding Inspector'");

  const attSchema = db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'exam_attempts'").get();
  if (attSchema?.sql && !attSchema.sql.includes("'MIXED'")) {
    db.exec(`
      PRAGMA foreign_keys = OFF;
      BEGIN IMMEDIATE;
      CREATE TABLE exam_attempts_v2 (
        id TEXT PRIMARY KEY,
        candidate_id TEXT NOT NULL,
        program_id TEXT NOT NULL DEFAULT 'AWS_CWI',
        part TEXT NOT NULL CHECK (part IN ('A', 'B', 'C', 'MIXED')),
        mode TEXT NOT NULL CHECK (mode IN ('OFFICIAL', 'PRACTICE')),
        attempt_number INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL CHECK (status IN ('IN_PROGRESS', 'PASSED', 'FAILED')),
        question_ids_json TEXT NOT NULL,
        option_orders_json TEXT NOT NULL DEFAULT '{}',
        answers_json TEXT,
        score_correct INTEGER DEFAULT 0,
        score_total INTEGER DEFAULT 0,
        score_pct INTEGER DEFAULT 0,
        started_at TEXT NOT NULL,
        submitted_at TEXT,
        duration_seconds INTEGER DEFAULT 0,
        FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
      );
      INSERT INTO exam_attempts_v2 (
        id, candidate_id, program_id, part, mode, attempt_number, status,
        question_ids_json, option_orders_json, answers_json,
        score_correct, score_total, score_pct, started_at, submitted_at, duration_seconds
      )
      SELECT
        id, candidate_id, program_id, part, mode, attempt_number, status,
        question_ids_json, option_orders_json, answers_json,
        score_correct, score_total, score_pct, started_at, submitted_at, duration_seconds
      FROM exam_attempts;
      DROP TABLE exam_attempts;
      ALTER TABLE exam_attempts_v2 RENAME TO exam_attempts;
      COMMIT;
      PRAGMA foreign_keys = ON;
    `);
  }

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_candidates_user ON candidates(user_id);
    CREATE INDEX IF NOT EXISTS idx_attempts_candidate_part ON exam_attempts(candidate_id, part, mode);
    CREATE INDEX IF NOT EXISTS idx_attempts_prog ON exam_attempts(candidate_id, program_id, part);
    CREATE INDEX IF NOT EXISTS idx_certs_prog ON certificates(candidate_id, program_id);
  `);

  return db;
}

export function seedDemoRegistry(db, hmacSecret) {
  const userCnt = db.prepare('SELECT COUNT(*) AS cnt FROM users').get();
  if (userCnt.cnt === 0) {
    const now = new Date().toISOString();
    const demoUsers = [
      {
        id: 'user-qa-demo',
        username: 'qa.engineer',
        passwordHash: hashPassword('cwi2026'),
        fullName: 'NGUYEN MINH DUC',
        department: 'Phòng QA/QC Hàn & NDT',
        role: 'CANDIDATE'
      },
      {
        id: 'user-admin-demo',
        username: 'lead.inspector',
        passwordHash: hashPassword('admin2026'),
        fullName: 'TRAN HOANG ANH',
        department: 'Ban Giám Sát Kiểm Định',
        role: 'ADMIN'
      }
    ];
    const insUser = db.prepare(`
      INSERT INTO users (id, username, password_hash, full_name, department, role, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const u of demoUsers) {
      insUser.run(u.id, u.username, u.passwordHash, u.fullName, u.department, u.role, now);
    }
  }

  const certCnt = db.prepare('SELECT COUNT(*) AS cnt FROM certificates').get();
  if (certCnt.cnt === 0) {
    const now = new Date().toISOString();
    const demoCandidates = [
      {
        id: 'cand-demo-01',
        userId: 'user-qa-demo',
        fullName: 'NGUYEN MINH DUC',
        department: 'Phòng QA/QC Hàn & NDT',
        email: 'minhduc.qc@internal.local',
        programId: 'AWS_CWI',
        certNumber: 'CWI-2026-841104',
        credentialLevel: 'CWI',
        credentialTitle: 'AWS CWI — Certified Welding Inspector (Internal)',
        partA: 85,
        partB: 82,
        partC: 88,
        issuedAt: '2026-11-18T08:00:00.000Z',
        status: 'ACTIVE',
        statusNote: 'Đạt chuẩn kiểm tra nội bộ AWS CWI (API 1104 22nd Ed. / BOS Metric)'
      },
      {
        id: 'cand-demo-02',
        userId: 'user-admin-demo',
        fullName: 'TRAN HOANG ANH',
        department: 'Ban Giám Sát Kiểm Định',
        email: 'hoanganh.ndt@internal.local',
        programId: 'CSWIP_3_1',
        certNumber: 'CSWIP31-2026-592017',
        credentialLevel: 'CWI',
        credentialTitle: 'CSWIP 3.1 — Welding Inspector Level 2 (Internal)',
        partA: 80,
        partB: 84,
        partC: -1,
        issuedAt: '2026-10-05T08:00:00.000Z',
        status: 'ACTIVE',
        statusNote: 'Đạt chuẩn TWI CSWIP 3.1 nội bộ (ISO 5817 & ISO 17637)'
      }
    ];

    const insCand = db.prepare(`
      INSERT INTO candidates (
        id, user_id, full_name, department, email, national_id, education_level, experience_years,
        eligibility_tier, vision_jaeger, vision_color_tested, vision_exam_date,
        codebook, unit_system, part_b_completed_at, window_expires_at, created_at
      ) VALUES (?, ?, ?, ?, ?, 'INTERNAL', 'internal', 5, 'CWI', 'N/A', 1, 'N/A', 'API 1104 (22nd Ed., July 2021)', 'Metric (BOS 2017)', ?, ?, ?)
    `);

    const insCert = db.prepare(`
      INSERT INTO certificates (
        id, cert_number, candidate_id, program_id, credential_level, credential_title, codebook, unit_system,
        part_a_score, part_b_score, part_c_score, composite_score,
        issued_at, effective_date, renewal_3yr_date, recert_9yr_date,
        status, status_note, signature_hash
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const c of demoCandidates) {
      const prog = PROGRAMS_BY_ID.get(c.programId) || PROGRAMS_BY_ID.get('AWS_CWI');
      const winExp = new Date(new Date(c.issuedAt).getTime() + 120 * 86400 * 1000).toISOString();
      insCand.run(c.id, c.userId, c.fullName, c.department, c.email, c.issuedAt, winExp, now);
      const dates = computeEffectiveDates(c.issuedAt);
      const validScores = [c.partA, c.partB, c.partC].filter((s) => s >= 0);
      const composite = Math.floor(validScores.reduce((a, b) => a + b, 0) / validScores.length);
      const sig = signCertificate(hmacSecret, {
        certNumber: c.certNumber,
        candidateId: c.id,
        credentialLevel: c.credentialLevel,
        effectiveDate: dates.effectiveDate,
        partAScore: c.partA,
        partBScore: c.partB,
        partCScore: c.partC
      });
      insCert.run(
        `cert-${c.id}`,
        c.certNumber,
        c.id,
        c.programId,
        c.credentialLevel,
        c.credentialTitle,
        prog.codebookLabel,
        prog.unitLabel,
        c.partA,
        c.partB,
        c.partC,
        composite,
        c.issuedAt,
        dates.effectiveDate,
        dates.renewal3yrDate,
        dates.recert9yrDate,
        c.status,
        c.statusNote,
        sig
      );
    }
  } else {
    // Link legacy seeded demo candidates to demo accounts when upgrading existing SQLite DBs
    const hasQaCand = db.prepare("SELECT id FROM candidates WHERE user_id = 'user-qa-demo'").get();
    if (!hasQaCand) {
      db.prepare("UPDATE candidates SET user_id = 'user-qa-demo' WHERE id = 'cand-demo-01' AND user_id IS NULL").run();
    }
    const hasAdminCand = db.prepare("SELECT id FROM candidates WHERE user_id = 'user-admin-demo'").get();
    if (!hasAdminCand) {
      db.prepare("UPDATE candidates SET user_id = 'user-admin-demo' WHERE id = 'cand-demo-02' AND user_id IS NULL").run();
    }
  }
}

/* ==================== AUTH & SESSION MANAGEMENT ==================== */

function ensureUserCandidate(db, user) {
  const existing = db.prepare('SELECT id FROM candidates WHERE user_id = ?').get(user.id);
  if (existing) {
    db.prepare('UPDATE candidates SET full_name = ?, department = ? WHERE id = ?').run(user.full_name, user.department, existing.id);
    return existing.id;
  }
  const candId = `int-${user.id}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO candidates (
      id, user_id, full_name, department, email, national_id, education_level, experience_years,
      eligibility_tier, vision_jaeger, vision_color_tested, vision_exam_date, created_at
    ) VALUES (?, ?, ?, ?, ?, 'INTERNAL', 'internal', 5, 'CWI', 'N/A', 1, 'N/A', ?)
  `).run(candId, user.id, user.full_name, user.department || 'Nội bộ', `${candId}@internal.local`, now);
  return candId;
}

function createSessionForUser(db, userRow) {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(rawToken);
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 86400 * 1000);
  db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run(tokenHash, userRow.id, now.toISOString(), expires.toISOString());

  const candidateId = ensureUserCandidate(db, userRow);
  return {
    rawToken,
    user: {
      id: userRow.id,
      username: userRow.username,
      fullName: userRow.full_name,
      department: userRow.department,
      role: userRow.role,
      candidateId
    }
  };
}

export function registerAccount(db, { username, password, fullName, department }) {
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existing) {
    return { status: 409, error: `Tài khoản "${username}" đã tồn tại. Vui lòng chọn tên khác hoặc đăng nhập.` };
  }
  const id = `usr-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  const passwordHash = hashPassword(password);
  db.prepare(`
    INSERT INTO users (id, username, password_hash, full_name, department, role, created_at)
    VALUES (?, ?, ?, ?, ?, 'CANDIDATE', ?)
  `).run(id, username, passwordHash, fullName, department, now);

  const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  const sess = createSessionForUser(db, userRow);
  return { status: 201, data: sess };
}

export function loginAccount(db, { username, password }) {
  const userRow = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!userRow || !verifyPassword(password, userRow.password_hash)) {
    return { status: 401, error: 'Sai tên đăng nhập hoặc mật khẩu.' };
  }
  const sess = createSessionForUser(db, userRow);
  return { status: 200, data: sess };
}

export function loginQuickDemo(db) {
  let userRow = db.prepare("SELECT * FROM users WHERE username = 'qa.engineer'").get();
  if (!userRow) {
    const res = registerAccount(db, {
      username: 'qa.engineer',
      password: crypto.randomBytes(12).toString('hex'),
      fullName: 'Kỹ Sư QA/QC Nội Bộ',
      department: 'Phòng Kiểm Tra Hàn & NDT'
    });
    return res;
  }
  return { status: 200, data: createSessionForUser(db, userRow) };
}

export function getSessionUser(db, rawToken) {
  if (!rawToken) return null;
  const tokenHash = hashSessionToken(rawToken);
  const row = db.prepare(`
    SELECT u.*, s.expires_at
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ?
  `).get(tokenHash);
  if (!row) return null;
  if (new Date() > new Date(row.expires_at)) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
    return null;
  }
  const candidateId = ensureUserCandidate(db, row);
  return {
    id: row.id,
    username: row.username,
    fullName: row.full_name,
    department: row.department,
    role: row.role,
    candidateId
  };
}

export function logoutSession(db, rawToken) {
  if (!rawToken) return;
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(rawToken));
}

/* ==================== CANDIDATE & MULTI-PROGRAM PROFILE ==================== */

export function upsertCandidate(db, data) {
  const now = new Date().toISOString();
  const dept = data.department || 'Nội bộ';
  const name = data.fullName || 'Thí sinh Nội bộ';

  if (data.candidateId) {
    const existing = db.prepare('SELECT id, user_id FROM candidates WHERE id = ?').get(data.candidateId);
    if (existing) {
      db.prepare('UPDATE candidates SET full_name = ?, department = ? WHERE id = ?').run(name, dept, existing.id);
      if (existing.user_id) {
        db.prepare('UPDATE users SET full_name = ?, department = ? WHERE id = ?').run(name, dept, existing.user_id);
      }
      return getCandidateProfile(db, existing.id);
    }
  }

  const id = `int-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(`
    INSERT INTO candidates (
      id, full_name, department, email, national_id, education_level, experience_years,
      eligibility_tier, vision_jaeger, vision_color_tested, vision_exam_date, created_at
    ) VALUES (?, ?, ?, ?, 'INTERNAL', 'internal', 5, 'CWI', 'N/A', 1, 'N/A', ?)
  `).run(id, name, dept, `${id}@internal.local`, now);
  return getCandidateProfile(db, id);
}

export function getCandidateProfile(db, candidateId, programId = 'AWS_CWI') {
  const candidate = db.prepare('SELECT * FROM candidates WHERE id = ?').get(candidateId);
  if (!candidate) return null;

  const prog = PROGRAMS_BY_ID.get(programId) || PROGRAMS_BY_ID.get('AWS_CWI');

  const attempts = db.prepare(`
    SELECT id, program_id, part, mode, attempt_number, status, score_correct, score_total, score_pct, started_at, submitted_at, duration_seconds
    FROM exam_attempts
    WHERE candidate_id = ?
    ORDER BY started_at DESC
  `).all(candidateId);

  const certs = db.prepare(`
    SELECT * FROM certificates WHERE candidate_id = ? ORDER BY issued_at DESC
  `).all(candidateId);

  // Build programProgress across all 6 tracks
  const programProgress = {};
  for (const pDef of CERT_PROGRAMS) {
    const reqParts = pDef.parts.map((x) => x.part);
    const progAttempts = attempts.filter((a) => (a.program_id || 'AWS_CWI') === pDef.id && a.mode === 'OFFICIAL' && a.status !== 'IN_PROGRESS');
    const progCert = certs.find((c) => (c.program_id || 'AWS_CWI') === pDef.id) || null;
    const partBest = {};
    let passedCount = 0;
    let assocCount = 0;

    for (const partCode of reqParts) {
      const partRows = progAttempts.filter((a) => a.part === partCode);
      const best = partRows.reduce((m, a) => (a.score_pct > m ? a.score_pct : m), -1);
      partBest[partCode] = best >= 0 ? best : null;
      if (best >= pDef.passingPct) passedCount += 1;
      if (best >= pDef.associatePct) assocCount += 1;
    }

    const doneCount = reqParts.filter((pc) => partBest[pc] !== null).length;
    const avgScore =
      doneCount === reqParts.length
        ? Math.floor(reqParts.reduce((s, pc) => s + (partBest[pc] || 0), 0) / reqParts.length)
        : 0;

    programProgress[pDef.id] = {
      programId: pDef.id,
      donePartsCount: doneCount,
      passedPartsCount: passedCount,
      requiredPartsCount: reqParts.length,
      partBest,
      canIssueFull: passedCount === reqParts.length && avgScore >= pDef.passingPct && !progCert,
      canIssueAssoc: assocCount === reqParts.length && passedCount < reqParts.length && !progCert,
      certificateNumber: progCert?.cert_number || null
    };
  }

  // Build partSummary strictly for requested program
  const partSummary = {};
  for (const partMeta of prog.parts) {
    const p = partMeta.part;
    const scored = attempts.filter(
      (a) => (a.program_id || 'AWS_CWI') === prog.id && a.part === p && a.mode === 'OFFICIAL' && a.status !== 'IN_PROGRESS'
    );
    const bestPct = scored.reduce((m, a) => Math.max(m, a.score_pct || 0), 0);
    const passed = scored.some((a) => (a.score_pct || 0) >= (partMeta.passingPct || prog.passingPct));
    partSummary[p] = {
      attemptsCount: scored.length,
      passed,
      bestScorePct: scored.length > 0 ? bestPct : null
    };
  }

  const activeCertRow = certs.find((c) => (c.program_id || 'AWS_CWI') === prog.id) || null;
  const activeProgStat = programProgress[prog.id];

  return {
    candidate: {
      id: candidate.id,
      userId: candidate.user_id || null,
      fullName: candidate.full_name,
      department: candidate.department || 'Nội bộ',
      eligibilityTier: 'CWI',
      codebook: prog.codebookLabel,
      unitSystem: prog.unitLabel
    },
    activeProgramId: prog.id,
    partSummary,
    programProgress,
    gates: {
      canStartOfficialB: true,
      canStartOfficialA: true,
      canStartOfficialC: true,
      canIssueCwi: Boolean(activeProgStat?.canIssueFull),
      canIssueCawi: Boolean(activeProgStat?.canIssueAssoc)
    },
    attempts,
    certificate: activeCertRow ? formatCertRow(activeCertRow, candidate.full_name, candidate.department || 'Nội bộ') : null
  };
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function safeJsonParse(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function sanitizeQuestionsForExam(questions, optionOrders = {}) {
  return questions.map((raw) => {
    const { id, part, topic, weightPct, q, qVi, qEn, opts, optsVi, optsEn, svgDiagram } = enrichQuestionBi(raw);
    const perm = optionOrders[id];
    const reorder = (arr) => (Array.isArray(perm) && perm.length === arr.length ? perm.map((idx) => arr[idx]) : arr);
    return {
      id,
      part,
      topic,
      weightPct,
      q,
      qVi,
      qEn,
      opts: reorder(opts),
      optsVi: reorder(optsVi),
      optsEn: reorder(optsEn),
      svgDiagram: svgDiagram || null
    };
  });
}

export function startExamSession(
  db,
  {
    candidateId,
    programId = 'AWS_CWI',
    part,
    mode = 'INTERNAL',
    questionCount = null,
    focusMode = 'RANDOM'
  }
) {
  const prog = PROGRAMS_BY_ID.get(programId);
  if (!prog) {
    return { status: 400, error: 'Chương trình thi không hợp lệ.' };
  }
  const isMixed = part === 'MIXED';
  const partDef = isMixed ? null : prog.parts.find((p) => p.part === part);
  if (!isMixed && !partDef) {
    return { status: 400, error: `Phần thi "${part}" không tồn tại trong chương trình ${prog.shortCode}.` };
  }
  const normalizedMode = mode === 'INTERNAL' || mode === 'OFFICIAL' ? 'OFFICIAL' : mode === 'PRACTICE' ? 'PRACTICE' : null;
  if (!normalizedMode) {
    return { status: 400, error: 'Chế độ thi không hợp lệ (INTERNAL hoặc PRACTICE).' };
  }

  let profile = candidateId ? getCandidateProfile(db, candidateId, prog.id) : null;
  if (!profile) {
    profile = upsertCandidate(db, { fullName: 'Thí sinh Ẩn danh', department: 'Thi thử trực tuyến' });
  }

  const resolvedCandidateId = profile.candidate.id;
  const partPool = isMixed ? [...prog.questions] : prog.questions.filter((q) => q.part === part);
  const reqCountRaw = typeof questionCount === 'string' ? questionCount.trim().toUpperCase() : questionCount;
  const defaultMixedCount = Math.min(partPool.length, 20);
  const baseRefCount = isMixed
    ? Math.max(1, prog.parts.reduce((s, p) => s + (p.drawCount || 10), 0))
    : Math.max(1, partDef.drawCount || partPool.length);
  const baseRefMinutes = isMixed
    ? Math.max(15, prog.parts.reduce((s, p) => s + (p.durationMinutes || 15), 0))
    : partDef.durationMinutes;

  let drawLimit;
  if (reqCountRaw === 'FULL' || reqCountRaw === 'ALL') {
    drawLimit = partPool.length;
  } else if (reqCountRaw !== null && reqCountRaw !== '' && Number.isFinite(Number(reqCountRaw)) && Number(reqCountRaw) > 0) {
    drawLimit = Math.max(1, Math.min(partPool.length, Math.round(Number(reqCountRaw))));
  } else {
    drawLimit = isMixed ? defaultMixedCount : Math.min(partPool.length, partDef.drawCount || partPool.length);
  }

  const normalizedFocus = String(focusMode || 'RANDOM').toUpperCase() === 'WEAKEST' ? 'WEAKEST' : 'RANDOM';
  let orderedPool;
  if (normalizedFocus === 'WEAKEST') {
    const prevRows = (profile.attempts || []).filter(
      (a) => (a.program_id || 'AWS_CWI') === prog.id && a.status !== 'IN_PROGRESS'
    );
    const topicPerf = {};
    for (const r of prevRows) {
      const qIds = safeJsonParse(r.question_ids_json, []);
      const ansMap = safeJsonParse(r.answers_json, {});
      for (const qid of qIds) {
        const qObj = findQuestion(prog.id, qid);
        if (!qObj) continue;
        if (!topicPerf[qObj.topic]) topicPerf[qObj.topic] = { ok: 0, n: 0 };
        topicPerf[qObj.topic].n += 1;
        if (ansMap[qid] === qObj.ans) topicPerf[qObj.topic].ok += 1;
      }
    }
    const weakTopics = new Set(
      Object.entries(topicPerf)
        .filter(([, st]) => st.n > 0 && (st.ok / st.n) * 100 < prog.passingPct)
        .map(([topic]) => topic)
    );
    if (weakTopics.size > 0) {
      const priorityBucket = shuffleArray(partPool.filter((q) => weakTopics.has(q.topic)));
      const restBucket = shuffleArray(partPool.filter((q) => !weakTopics.has(q.topic)));
      orderedPool = [...priorityBucket, ...restBucket];
    } else {
      orderedPool = shuffleArray(partPool);
    }
  } else {
    orderedPool = shuffleArray(partPool);
  }

  const selectedQuestions = orderedPool.slice(0, drawLimit);
  const questionIds = selectedQuestions.map((q) => q.id);
  const optionOrders = {};
  for (const q of selectedQuestions) {
    optionOrders[q.id] = shuffleArray(q.opts.map((_, idx) => idx));
  }

  const scaledDurationMinutes =
    !isMixed && drawLimit === baseRefCount
      ? baseRefMinutes
      : Math.max(5, Math.round((drawLimit / baseRefCount) * baseRefMinutes));

  const attemptId = `att-${crypto.randomUUID().slice(0, 10)}`;
  const now = new Date().toISOString();
  const attemptNumber =
    normalizedMode === 'OFFICIAL' && !isMixed ? (profile.partSummary[part]?.attemptsCount || 0) + 1 : 1;

  db.prepare(`
    INSERT INTO exam_attempts (
      id, candidate_id, program_id, part, mode, attempt_number, status, question_ids_json, option_orders_json, started_at
    ) VALUES (?, ?, ?, ?, ?, ?, 'IN_PROGRESS', ?, ?, ?)
  `).run(
    attemptId,
    resolvedCandidateId,
    prog.id,
    part,
    normalizedMode,
    attemptNumber,
    JSON.stringify(questionIds),
    JSON.stringify(optionOrders),
    now
  );

  const awsLegacyRule = isMixed ? {} : EXAM_RULES.parts[part] || {};
  const partEnMeta = isMixed ? {} : PROGRAMS_EN[prog.id]?.parts?.[part] || {};
  const combinedTools = Array.from(new Set(prog.parts.flatMap((p) => p.tools || ['calc'])));

  const practiceKeys =
    normalizedMode === 'PRACTICE'
      ? Object.fromEntries(
          selectedQuestions.map((raw) => {
            const bi = enrichQuestionBi(raw);
            const perm = optionOrders[raw.id];
            const dispAns = Array.isArray(perm) ? perm.indexOf(raw.ans) : raw.ans;
            return [
              raw.id,
              {
                ans: dispAns,
                explain: bi.explain,
                explainEn: bi.explainEn,
                ref: bi.ref
              }
            ];
          })
        )
      : null;

  return {
    status: 201,
    data: {
      attemptId,
      candidateId: resolvedCandidateId,
      programId: prog.id,
      programTitle: prog.shortCode,
      part,
      mode: normalizedMode === 'OFFICIAL' ? 'INTERNAL' : 'PRACTICE',
      focusMode: normalizedFocus,
      attemptNumber,
      startedAt: now,
      poolCount: partPool.length,
      drawCount: selectedQuestions.length,
      shuffled: true,
      ...(practiceKeys ? { practiceKeys } : {}),
      rule: {
        ...awsLegacyRule,
        title: isMixed ? `${prog.shortCode} — Thi thử Tổng hợp` : `${prog.shortCode} — ${partDef.title}`,
        titleEn: isMixed ? `${prog.shortCode} — Combined Full-Track Mock` : `${prog.shortCode} — ${partEnMeta.titleEn || partDef.title}`,
        durationMinutes: scaledDurationMinutes,
        passingPct: isMixed ? prog.passingPct : partDef.passingPct || prog.passingPct,
        tools: isMixed ? combinedTools : partDef.tools || ['calc']
      },
      questions: sanitizeQuestionsForExam(selectedQuestions, optionOrders)
    }
  };
}

function evaluateAnswerSnapshot(qIds, canonicalAnswers = {}, programId = 'AWS_CWI', optionOrders = {}) {
  let correct = 0;
  const topicStats = {};
  const review = [];

  for (const qid of qIds) {
    const q = findQuestion(programId, qid);
    if (!q) continue;
    const rawChosen = canonicalAnswers[qid];
    const origChosen = Number.isInteger(rawChosen) ? rawChosen : null;
    const isCorrect = origChosen === q.ans;
    if (isCorrect) correct += 1;

    if (!topicStats[q.topic]) {
      topicStats[q.topic] = { part: q.part, topic: q.topic, weightPct: q.weightPct, correct: 0, total: 0 };
    }
    topicStats[q.topic].total += 1;
    if (isCorrect) topicStats[q.topic].correct += 1;

    const perm = optionOrders[qid];
    const hasPerm = Array.isArray(perm) && perm.length === q.opts.length;
    const reorder = (arr) => (hasPerm ? perm.map((idx) => arr[idx]) : arr);
    const dispChosen = hasPerm && origChosen !== null ? perm.indexOf(origChosen) : origChosen;
    const dispCorrect = hasPerm ? perm.indexOf(q.ans) : q.ans;

    review.push({
      id: q.id,
      topic: q.topic,
      q: q.q,
      qVi: q.qVi,
      qEn: q.qEn,
      opts: reorder(q.opts),
      optsVi: reorder(q.optsVi),
      optsEn: reorder(q.optsEn),
      chosen: dispChosen,
      correctAns: dispCorrect,
      isCorrect,
      exp: q.exp,
      expVi: q.expVi,
      expEn: q.expEn,
      ref: q.ref
    });
  }

  const total = review.length;
  const pct = total > 0 ? Math.floor((correct / total) * 100) : 0;
  const topicBreakdown = Object.values(topicStats).map((t) => ({
    ...t,
    pct: t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0
  }));

  return { correct, total, pct, topicBreakdown, review };
}

function buildAttemptEvaluation(pct, part, topicBreakdown, passingPct = 72) {
  const weakTopics = topicBreakdown.filter((t) => t.pct < passingPct).map((t) => ({ topic: t.topic, pct: t.pct }));
  const strongTopics = topicBreakdown.filter((t) => t.pct >= 85).map((t) => ({ topic: t.topic, pct: t.pct }));

  let gradeLabel = 'Cần ôn tập thêm (< 60%)';
  let gradeLabelEn = 'Needs Review (< 60%)';
  let tone = 'danger';
  if (pct >= 85) {
    gradeLabel = 'Thành thạo xuất sắc (≥ 85%)';
    gradeLabelEn = 'Distinction (≥ 85%)';
    tone = 'success';
  } else if (pct >= passingPct) {
    gradeLabel = `Đạt chuẩn (≥ ${passingPct}%)`;
    gradeLabelEn = `Passed (≥ ${passingPct}%)`;
    tone = 'success';
  } else if (pct >= 60) {
    gradeLabel = `Mức cơ bản (60–${passingPct - 1}%)`;
    gradeLabelEn = `Foundation Tier (60–${passingPct - 1}%)`;
    tone = 'accent';
  }

  const weakNames = weakTopics.slice(0, 2).map((w) => `${w.topic} (${w.pct}%)`).join(', ');
  const partLabelVi = part === 'MIXED' ? 'đề tổng hợp' : `Part ${part}`;
  const partLabelEn = part === 'MIXED' ? 'the Combined Mock' : `Part ${part}`;
  const summary =
    weakTopics.length === 0
      ? `Nắm vững toàn bộ các chuyên đề trọng tâm trong ${partLabelVi}. Duy trì phong độ tốt để sẵn sàng chứng nhận.`
      : `Cần củng cố thêm ${weakNames} trong Thư viện Tài liệu để cải thiện điểm số lên trên ${passingPct}%.`;
  const summaryEn =
    weakTopics.length === 0
      ? `Strong mastery across all core topics in ${partLabelEn}. Maintain consistency toward certification readiness.`
      : `Focus revision on ${weakNames} in the Document Library to raise scores above ${passingPct}%.`;

  return { gradeLabel, gradeLabelEn, tone, summary, summaryEn, weakTopics, strongTopics };
}

export function submitExamSession(db, { attemptId, answers, durationSeconds = 0 }) {
  const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ?').get(attemptId);
  if (!attempt) {
    return { status: 404, error: 'Không tìm thấy phiên thi.' };
  }
  if (attempt.status !== 'IN_PROGRESS') {
    return { status: 409, error: 'Bài thi này đã được nộp trước đó.' };
  }
  if (!answers || typeof answers !== 'object') {
    return { status: 400, error: 'Dữ liệu câu trả lời không hợp lệ.' };
  }

  const progId = attempt.program_id || 'AWS_CWI';
  const prog = PROGRAMS_BY_ID.get(progId) || PROGRAMS_BY_ID.get('AWS_CWI');
  const partMeta = prog.parts.find((p) => p.part === attempt.part);
  const passingPct = partMeta?.passingPct || prog.passingPct;

  const qIds = safeJsonParse(attempt.question_ids_json, []);
  const optionOrders = safeJsonParse(attempt.option_orders_json, {});
  const canonicalAnswers = {};
  for (const qid of qIds) {
    const rawDisp = answers[qid];
    if (!Number.isInteger(rawDisp)) continue;
    const perm = optionOrders[qid];
    canonicalAnswers[qid] = Array.isArray(perm) && rawDisp >= 0 && rawDisp < perm.length ? perm[rawDisp] : rawDisp;
  }

  const { correct, total, pct, topicBreakdown, review } = evaluateAnswerSnapshot(
    qIds,
    canonicalAnswers,
    progId,
    optionOrders
  );
  const status = pct >= passingPct ? 'PASSED' : 'FAILED';
  const submittedAt = new Date().toISOString();
  const safeDuration = Math.max(0, Math.min(36000, Math.round(Number(durationSeconds) || 0)));

  db.prepare(`
    UPDATE exam_attempts
    SET status = ?, answers_json = ?, score_correct = ?, score_total = ?, score_pct = ?, submitted_at = ?, duration_seconds = ?
    WHERE id = ?
  `).run(status, JSON.stringify(canonicalAnswers), correct, total, pct, submittedAt, safeDuration, attemptId);

  const updatedProfile = getCandidateProfile(db, attempt.candidate_id, progId);

  return {
    status: 200,
    data: {
      attemptId,
      programId: progId,
      programTitle: prog.shortCode,
      part: attempt.part,
      mode: attempt.mode === 'OFFICIAL' ? 'INTERNAL' : 'PRACTICE',
      attemptNumber: attempt.attempt_number,
      passingPct,
      status,
      scoreCorrect: correct,
      scoreTotal: total,
      scorePct: pct,
      cawiQualifiedPart: pct >= prog.associatePct,
      submittedAt,
      durationSeconds: safeDuration,
      topicBreakdown,
      evaluation: buildAttemptEvaluation(pct, attempt.part, topicBreakdown, passingPct),
      review,
      profile: updatedProfile
    }
  };
}

export function issueCertificateForCandidate(db, hmacSecret, candidateId, requestedLevel = 'AUTO', programId = 'AWS_CWI') {
  const prog = PROGRAMS_BY_ID.get(programId) || PROGRAMS_BY_ID.get('AWS_CWI');
  const profile = getCandidateProfile(db, candidateId, prog.id);
  if (!profile) {
    return { status: 404, error: 'Không tìm thấy hồ sơ thí sinh.' };
  }
  if (profile.certificate) {
    return { status: 200, data: profile.certificate, alreadyIssued: true };
  }

  const reqParts = prog.parts.map((p) => p.part);
  const partScores = { A: -1, B: -1, C: -1 };
  const activeVals = [];

  for (const partCode of reqParts) {
    const score = profile.partSummary[partCode]?.bestScorePct ?? null;
    if (score === null) {
      return {
        status: 409,
        error: `Cần hoàn thành đủ ${reqParts.length} phần thi của chương trình ${prog.shortCode} trước khi cấp phát chứng nhận.`
      };
    }
    partScores[partCode] = score;
    activeVals.push(score);
  }

  const composite = Math.floor(activeVals.reduce((s, v) => s + v, 0) / activeVals.length);
  const passesFull = activeVals.every((v) => v >= prog.passingPct) && composite >= prog.passingPct;
  const passesAssoc = activeVals.every((v) => v >= prog.associatePct);

  let credentialLevel = null;
  let credentialTitle = prog.fullTitle;
  if (requestedLevel === 'CAWI') {
    if (!passesAssoc) {
      return { status: 409, error: `Chưa đạt tối thiểu ${prog.associatePct}% ở mọi phần thi của ${prog.shortCode}.` };
    }
    credentialLevel = 'CAWI';
    credentialTitle = prog.associateTitle;
  } else if (passesFull) {
    credentialLevel = 'CWI';
    credentialTitle = prog.fullTitle;
  } else if (passesAssoc) {
    credentialLevel = 'CAWI';
    credentialTitle = prog.associateTitle;
  } else {
    return {
      status: 409,
      error: `Điểm trung bình ${composite}% chưa đạt điều kiện cấp chứng nhận cho ${prog.shortCode} (cần ≥ ${prog.passingPct}% hoặc mức cơ bản ≥ ${prog.associatePct}%).`
    };
  }

  const issuedAt = new Date().toISOString();
  const dates = computeEffectiveDates(issuedAt);
  const year = new Date().getUTCFullYear();
  const randomDigits = String(crypto.randomInt(100000, 999999));
  const prefix = credentialLevel === 'CAWI' && prog.id === 'AWS_CWI' ? 'CAWI' : prog.certPrefix;
  const certNumber = `${prefix}-${year}-${randomDigits}`;
  const sig = signCertificate(hmacSecret, {
    certNumber,
    candidateId,
    credentialLevel,
    effectiveDate: dates.effectiveDate,
    partAScore: partScores.A,
    partBScore: partScores.B,
    partCScore: partScores.C
  });

  const certId = `cert-${crypto.randomUUID().slice(0, 8)}`;
  const note =
    credentialLevel === 'CWI'
      ? `Đạt chuẩn kiểm tra nội bộ ${prog.shortCode} (≥ ${prog.passingPct}%; ${prog.codebookLabel})`
      : `Đạt mức cơ bản nội bộ ${prog.shortCode} (≥ ${prog.associatePct}%; khuyến nghị ôn đạt ≥ ${prog.passingPct}%)`;

  db.prepare(`
    INSERT INTO certificates (
      id, cert_number, candidate_id, program_id, credential_level, credential_title, codebook, unit_system,
      part_a_score, part_b_score, part_c_score, composite_score,
      issued_at, effective_date, renewal_3yr_date, recert_9yr_date,
      status, status_note, signature_hash
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', ?, ?)
  `).run(
    certId,
    certNumber,
    candidateId,
    prog.id,
    credentialLevel,
    credentialTitle,
    prog.codebookLabel,
    prog.unitLabel,
    partScores.A,
    partScores.B,
    partScores.C,
    composite,
    issuedAt,
    dates.effectiveDate,
    dates.renewal3yrDate,
    dates.recert9yrDate,
    note,
    sig
  );

  const row = db.prepare('SELECT * FROM certificates WHERE id = ?').get(certId);
  return { status: 201, data: formatCertRow(row, profile.candidate.fullName, profile.candidate.department) };
}

export function listCertificates(db, query = '', programId = '') {
  const q = String(query || '').trim();
  const pClean = PROGRAMS_BY_ID.has(programId) ? programId : '';

  let sql = `
    SELECT cert.*, cand.full_name, cand.department
    FROM certificates cert
    JOIN candidates cand ON cand.id = cert.candidate_id
    WHERE 1=1
  `;
  const params = [];
  if (pClean) {
    sql += ` AND COALESCE(cert.program_id, 'AWS_CWI') = ?`;
    params.push(pClean);
  }
  if (q) {
    const like = `%${q}%`;
    sql += ` AND (cert.cert_number LIKE ? OR cand.full_name LIKE ? OR cand.department LIKE ? OR cert.credential_title LIKE ?)`;
    params.push(like, like, like, like);
  }
  sql += ' ORDER BY cert.issued_at DESC LIMIT 60';

  const rows = db.prepare(sql).all(...params);
  return rows.map((r) => formatCertRow(r, r.full_name, r.department));
}

export function verifyCertificateByNumber(db, hmacSecret, certNumber) {
  const clean = String(certNumber || '').trim().toUpperCase();
  const row = db.prepare(`
    SELECT cert.*, cand.full_name, cand.department
    FROM certificates cert
    JOIN candidates cand ON cand.id = cert.candidate_id
    WHERE UPPER(cert.cert_number) = ?
  `).get(clean);
  if (!row) return null;

  const expectedSig = signCertificate(hmacSecret, {
    certNumber: row.cert_number,
    candidateId: row.candidate_id,
    credentialLevel: row.credential_level,
    effectiveDate: row.effective_date,
    partAScore: row.part_a_score,
    partBScore: row.part_b_score,
    partCScore: row.part_c_score
  });

  return {
    ...formatCertRow(row, row.full_name, row.department),
    signatureValid: expectedSig === row.signature_hash
  };
}

export function updateCertificateStatus(db, certNumber, status, note) {
  if (!['ACTIVE', 'EXPIRED', 'REVOKED'].includes(status)) {
    return { status: 400, error: 'Trạng thái chứng chỉ chỉ nhận ACTIVE, EXPIRED hoặc REVOKED.' };
  }
  const clean = String(certNumber || '').trim().toUpperCase();
  const res = db.prepare(`
    UPDATE certificates SET status = ?, status_note = ? WHERE UPPER(cert_number) = ?
  `).run(status, String(note || '').slice(0, 240), clean);
  if (res.changes === 0) {
    return { status: 404, error: 'Không tìm thấy mã chứng chỉ.' };
  }
  return { status: 200, ok: true };
}

function formatCertRow(row, fullName, department = 'Nội bộ') {
  const progId = row.program_id || 'AWS_CWI';
  const prog = PROGRAMS_BY_ID.get(progId);
  return {
    id: row.id,
    certNumber: row.cert_number,
    candidateId: row.candidate_id,
    programId: progId,
    programTitle: prog?.shortCode || 'AWS CWI',
    holderName: fullName,
    department: department || 'Nội bộ',
    credentialLevel: row.credential_level,
    credentialTitle: row.credential_title || prog?.fullTitle || 'AWS CWI — Certified Welding Inspector',
    codebook: row.codebook,
    unitSystem: row.unit_system,
    partAScore: row.part_a_score >= 0 ? row.part_a_score : null,
    partBScore: row.part_b_score >= 0 ? row.part_b_score : null,
    partCScore: row.part_c_score >= 0 ? row.part_c_score : null,
    compositeScore: row.composite_score,
    issuedAt: row.issued_at,
    effectiveDate: row.effective_date,
    renewal3yrDate: row.renewal_3yr_date,
    recert9yrDate: row.recert_9yr_date,
    status: row.status,
    statusNote: row.status_note,
    signatureHash: row.signature_hash
  };
}

export function getAttemptDetail(db, attemptId) {
  const row = db.prepare(`
    SELECT att.*, cand.full_name, cand.department
    FROM exam_attempts att
    JOIN candidates cand ON cand.id = att.candidate_id
    WHERE att.id = ?
  `).get(attemptId);
  if (!row || row.status === 'IN_PROGRESS') return null;

  const progId = row.program_id || 'AWS_CWI';
  const prog = PROGRAMS_BY_ID.get(progId) || PROGRAMS_BY_ID.get('AWS_CWI');
  const qIds = safeJsonParse(row.question_ids_json, []);
  const canonicalAnswers = safeJsonParse(row.answers_json, {});
  const optionOrders = safeJsonParse(row.option_orders_json, {});
  const { topicBreakdown, review } = evaluateAnswerSnapshot(qIds, canonicalAnswers, progId, optionOrders);

  return {
    attemptId: row.id,
    candidateId: row.candidate_id,
    programId: progId,
    programTitle: prog.shortCode,
    fullName: row.full_name,
    department: row.department || 'Nội bộ',
    part: row.part,
    mode: row.mode === 'OFFICIAL' ? 'INTERNAL' : 'PRACTICE',
    attemptNumber: row.attempt_number,
    status: row.status,
    scoreCorrect: row.score_correct,
    scoreTotal: row.score_total,
    scorePct: row.score_pct,
    durationSeconds: row.duration_seconds || 0,
    submittedAt: row.submitted_at,
    topicBreakdown,
    evaluation: buildAttemptEvaluation(row.score_pct, row.part, topicBreakdown, prog.passingPct),
    review
  };
}

export function getDashboardAnalytics(db, { candidateId = '', programId = '', part = '', mode = '' } = {}) {
  const rows = db.prepare(`
    SELECT att.*, cand.full_name, cand.department
    FROM exam_attempts att
    JOIN candidates cand ON cand.id = att.candidate_id
    WHERE att.status != 'IN_PROGRESS'
    ORDER BY att.submitted_at DESC
    LIMIT 250
  `).all();

  const partClean = ['A', 'B', 'C'].includes(part) ? part : '';
  const modeClean = mode === 'INTERNAL' ? 'OFFICIAL' : mode === 'PRACTICE' ? 'PRACTICE' : '';
  const candClean = String(candidateId || '').trim();
  const progClean = PROGRAMS_BY_ID.has(programId) ? programId : '';

  const baseRows = rows.filter((r) => {
    if (candClean && r.candidate_id !== candClean) return false;
    if (progClean && (r.program_id || 'AWS_CWI') !== progClean) return false;
    return true;
  });

  const scopedRows = baseRows.filter((r) => {
    if (partClean && r.part !== partClean) return false;
    if (modeClean && r.mode !== modeClean) return false;
    return true;
  });

  let certSql = `
    SELECT COUNT(*) AS total,
           SUM(CASE WHEN credential_level = 'CWI' THEN 1 ELSE 0 END) AS cwi_count,
           SUM(CASE WHEN credential_level = 'CAWI' THEN 1 ELSE 0 END) AS cawi_count
    FROM certificates WHERE 1=1
  `;
  const certParams = [];
  if (candClean) {
    certSql += ' AND candidate_id = ?';
    certParams.push(candClean);
  }
  if (progClean) {
    certSql += " AND COALESCE(program_id, 'AWS_CWI') = ?";
    certParams.push(progClean);
  }
  const certStats = db.prepare(certSql).get(...certParams);

  const distinctParticipants = new Set(baseRows.map((r) => r.candidate_id)).size;

  const totalAttempts = baseRows.length;
  const internalAttempts = baseRows.filter((r) => r.mode === 'OFFICIAL').length;
  const practiceAttempts = baseRows.filter((r) => r.mode === 'PRACTICE').length;
  const passedAttempts = baseRows.filter((r) => r.status === 'PASSED').length;
  const passRatePct = totalAttempts > 0 ? Math.round((passedAttempts / totalAttempts) * 100) : 0;
  const avgScorePct =
    totalAttempts > 0 ? Math.round(baseRows.reduce((sum, r) => sum + (r.score_pct || 0), 0) / totalAttempts) : 0;
  const avgDurationSeconds =
    totalAttempts > 0 ? Math.round(baseRows.reduce((sum, r) => sum + (r.duration_seconds || 0), 0) / totalAttempts) : 0;

  const partLabels = {
    A: 'Part A / Module 1',
    B: 'Part B / Module 2',
    C: 'Part C / API 1104',
    MIXED: 'Tổng hợp (Mixed)'
  };
  const partPerformance = ['A', 'B', 'C', 'MIXED']
    .map((p) => {
      const group = baseRows.filter((r) => r.part === p);
      if (p === 'MIXED' && group.length === 0) return null;
      const passed = group.filter((r) => r.status === 'PASSED').length;
      return {
        part: p,
        label: partLabels[p],
        attemptsCount: group.length,
        passedCount: passed,
        passRatePct: group.length > 0 ? Math.round((passed / group.length) * 100) : 0,
        avgScorePct: group.length > 0 ? Math.round(group.reduce((s, r) => s + (r.score_pct || 0), 0) / group.length) : 0,
        bestScorePct: group.length > 0 ? group.reduce((m, r) => Math.max(m, r.score_pct || 0), 0) : 0,
        avgDurationSeconds:
          group.length > 0 ? Math.round(group.reduce((s, r) => s + (r.duration_seconds || 0), 0) / group.length) : 0
      };
    })
    .filter(Boolean);

  const programBreakdown = CERT_PROGRAMS.map((pDef) => {
    const g = baseRows.filter((r) => (r.program_id || 'AWS_CWI') === pDef.id);
    const passed = g.filter((r) => r.status === 'PASSED').length;
    return {
      programId: pDef.id,
      shortCode: pDef.shortCode,
      attemptsCount: g.length,
      passRatePct: g.length > 0 ? Math.round((passed / g.length) * 100) : 0,
      avgScorePct: g.length > 0 ? Math.round(g.reduce((s, r) => s + (r.score_pct || 0), 0) / g.length) : 0
    };
  });

  const topicMap = new Map();
  const deptMap = new Map();

  for (const r of baseRows) {
    const dept = r.department || 'Nội bộ';
    if (!deptMap.has(dept)) {
      deptMap.set(dept, { department: dept, attemptsCount: 0, passedCount: 0, scoreSum: 0 });
    }
    const dEntry = deptMap.get(dept);
    dEntry.attemptsCount += 1;
    if (r.status === 'PASSED') dEntry.passedCount += 1;
    dEntry.scoreSum += r.score_pct || 0;

    let qIds = [];
    let answers = {};
    try {
      qIds = JSON.parse(r.question_ids_json || '[]');
      answers = JSON.parse(r.answers_json || '{}');
    } catch {
      continue;
    }

    const rProgId = r.program_id || 'AWS_CWI';
    for (const qid of qIds) {
      const q = findQuestion(rProgId, qid);
      if (!q) continue;
      const key = `${rProgId}:${q.part}:${q.topic}`;
      if (!topicMap.has(key)) {
        topicMap.set(key, {
          programId: rProgId,
          part: q.part,
          topic: q.topic,
          weightPct: q.weightPct,
          totalAnswered: 0,
          totalCorrect: 0
        });
      }
      const t = topicMap.get(key);
      t.totalAnswered += 1;
      if (answers[qid] === q.ans) t.totalCorrect += 1;
    }
  }

  const topicCompetency = Array.from(topicMap.values())
    .map((t) => {
      const accuracyPct = t.totalAnswered > 0 ? Math.round((t.totalCorrect / t.totalAnswered) * 100) : 0;
      const level = accuracyPct >= 85 ? 'Thành thạo' : accuracyPct >= 72 ? 'Đạt chuẩn' : 'Cần ôn thêm';
      const levelEn = accuracyPct >= 85 ? 'Proficient' : accuracyPct >= 72 ? 'Qualified' : 'Needs Review';
      return { ...t, accuracyPct, level, levelEn };
    })
    .sort((a, b) => a.accuracyPct - b.accuracyPct || a.part.localeCompare(b.part));

  const weaknesses = topicCompetency.filter((t) => t.accuracyPct < 72).slice(0, 4);
  const strengths = [...topicCompetency].reverse().filter((t) => t.accuracyPct >= 72).slice(0, 4);

  const departmentPerformance = Array.from(deptMap.values())
    .map((d) => ({
      department: d.department,
      attemptsCount: d.attemptsCount,
      passedCount: d.passedCount,
      avgScorePct: Math.round(d.scoreSum / d.attemptsCount),
      passRatePct: Math.round((d.passedCount / d.attemptsCount) * 100)
    }))
    .sort((a, b) => b.attemptsCount - a.attemptsCount);

  const partAvgActive = partPerformance.filter((p) => p.attemptsCount > 0);
  const readinessPct =
    partAvgActive.length > 0
      ? Math.round(partAvgActive.reduce((s, p) => s + p.avgScorePct, 0) / partAvgActive.length)
      : 0;

  let readinessGrade = 'Chưa có lượt nộp bài hoàn chỉnh';
  let readinessGradeEn = 'No completed submissions yet';
  let recommendation = 'Đăng nhập và chọn bất kỳ chương trình nào (AWS CWI, CSWIP 3.1/3.2, API, IWI, ASME) để ghi nhận điểm năng lực.';
  let recommendationEn = 'Sign in and select any certification track (AWS CWI, CSWIP 3.1/3.2, API, IWI, ASME) to record competency analytics.';
  if (totalAttempts > 0) {
    if (readinessPct >= 85) {
      readinessGrade = 'Sẵn sàng cao (Thành thạo ≥ 85%)';
      readinessGradeEn = 'Exam Ready — Distinction (≥ 85%)';
    } else if (readinessPct >= 72) {
      readinessGrade = 'Đạt chuẩn quốc tế (≥ 72%)';
      readinessGradeEn = 'Qualified Standard (≥ 72%)';
    } else if (readinessPct >= 60) {
      readinessGrade = 'Mức cơ bản (60–71%)';
      readinessGradeEn = 'Foundation Tier (60–71%)';
    } else {
      readinessGrade = 'Cần củng cố nền tảng (< 60%)';
      readinessGradeEn = 'Needs Foundation Review (< 60%)';
    }

    const lowestPart = [...partAvgActive].sort((a, b) => a.avgScorePct - b.avgScorePct)[0];
    recommendation =
      weaknesses.length > 0
        ? `Ưu tiên ôn lại chuyên đề "${weaknesses[0].topic}" (${weaknesses[0].accuracyPct}%) trong Thư viện Tài liệu và luyện thêm ${lowestPart?.label || 'phần điểm thấp nhất'}.`
        : `Phong độ đồng đều trên cả ${partAvgActive.length} phần thi. Có thể mở rộng thử sức thêm các chứng chỉ CSWIP 3.1/3.2 hoặc API 510/1104.`;
    recommendationEn =
      weaknesses.length > 0
        ? `Prioritize reviewing "${weaknesses[0].topic}" (${weaknesses[0].accuracyPct}%) in the Document Library and practice ${lowestPart?.label || 'your lowest part'}.`
        : `Consistent performance across ${partAvgActive.length} tested parts. Consider extending qualification across CSWIP 3.1/3.2 or API 510/1104.`;
  }

  const recentAttempts = scopedRows.slice(0, 35).map((r) => {
    const rProgId = r.program_id || 'AWS_CWI';
    const rProg = PROGRAMS_BY_ID.get(rProgId) || PROGRAMS_BY_ID.get('AWS_CWI');
    let qIds = [];
    let answers = {};
    try {
      qIds = JSON.parse(r.question_ids_json || '[]');
      answers = JSON.parse(r.answers_json || '{}');
    } catch {
      // Ignore legacy malformed JSON safely
    }
    const snap = evaluateAnswerSnapshot(qIds, answers, rProgId);
    return {
      attemptId: r.id,
      candidateId: r.candidate_id,
      programId: rProgId,
      programTitle: rProg.shortCode,
      fullName: r.full_name,
      department: r.department || 'Nội bộ',
      part: r.part,
      mode: r.mode === 'OFFICIAL' ? 'INTERNAL' : 'PRACTICE',
      attemptNumber: r.attempt_number,
      status: r.status,
      scoreCorrect: r.score_correct,
      scoreTotal: r.score_total,
      scorePct: r.score_pct,
      durationSeconds: r.duration_seconds || 0,
      submittedAt: r.submitted_at,
      evaluation: buildAttemptEvaluation(r.score_pct, r.part, snap.topicBreakdown, rProg.passingPct)
    };
  });

  return {
    summary: {
      totalAttempts,
      internalAttempts,
      practiceAttempts,
      passedAttempts,
      passRatePct,
      avgScorePct,
      avgDurationSeconds,
      totalCertificates: Number(certStats?.total || 0),
      cwiCertificates: Number(certStats?.cwi_count || 0),
      cawiCertificates: Number(certStats?.cawi_count || 0),
      activeParticipants: distinctParticipants
    },
    programBreakdown,
    partPerformance,
    topicCompetency,
    strengths,
    weaknesses,
    departmentPerformance,
    overallEvaluation: {
      readinessPct,
      readinessGrade,
      readinessGradeEn,
      recommendation,
      recommendationEn
    },
    recentAttempts
  };
}
