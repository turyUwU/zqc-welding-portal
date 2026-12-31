import { SUPPORTED_LANGS, applyStaticI18n, pickText, uiText } from './i18n.mjs';
import {
  buildAccreditationMarkSvg,
  buildDiplomaFrameSvg,
  buildEfDonutGaugeSvg,
  buildIntaglioSealSvg,
  buildPartnerCrestSvg,
  buildSignatureSvg,
  getCertBrandTheme,
  getOverallTierText,
  getPartSkillCardMeta,
  getScaleTiersForCert
} from './cert-meta.mjs';
import { buildQrSvg } from './qr.mjs';

function parseSvgStringNode(svgMarkup) {
  const doc = new DOMParser().parseFromString(svgMarkup, 'image/svg+xml');
  return document.importNode(doc.documentElement, true);
}

let examCameraStream = null;
let examCameraDialogResolve = null;
let examMonitorEvents = [];
let proctorStats = { tabSwitches: 0, cameraDrops: 0, copyAttempts: 0 };
let lastBlurEventAt = 0;

function isCameraTrackLive() {
  return Boolean(examCameraStream?.getVideoTracks().some((track) => track.readyState === 'live'));
}

function attachCameraToPreviews(stream) {
  const modalVid = $('#exam-camera-preview');
  const liveVid = $('#exam-live-cam');
  const hint = $('#camera-preview-hint');
  const offline = $('#proctor-video-offline');
  if (modalVid) modalVid.srcObject = stream || null;
  if (liveVid) liveVid.srcObject = stream || null;
  if (hint) hint.hidden = Boolean(stream);
  if (offline) offline.hidden = Boolean(stream);
}

function syncProctorUi() {
  const totalWarnings = proctorStats.tabSwitches + proctorStats.cameraDrops + proctorStats.copyAttempts;
  const live = isCameraTrackLive();

  const statusPill = $('#exam-camera-status');
  if (statusPill) {
    statusPill.textContent = live ? 'Camera đang hoạt động' : 'Camera ngắt kết nối';
    statusPill.classList.toggle('is-live', live);
    statusPill.classList.toggle('is-alert', !live && Boolean(state.exam));
  }

  const warnPill = $('#exam-warning-pill');
  if (warnPill) {
    warnPill.textContent = `Cảnh báo: ${totalWarnings}`;
    warnPill.classList.toggle('has-warning', totalWarnings > 0);
  }

  const livePill = $('#proctor-live-pill');
  const liveLbl = $('#proctor-live-label');
  if (livePill) {
    livePill.classList.toggle('is-live', live && !state.exam?.attentionPaused);
    livePill.classList.toggle('is-alert', !live || Boolean(state.exam?.attentionPaused));
  }
  if (liveLbl) {
    liveLbl.textContent = !live ? 'MẤT CAMERA' : state.exam?.attentionPaused ? 'TẠM DỪNG' : 'ĐANG GIÁM SÁT';
  }

  const miniWarn = $('#proctor-warn-mini');
  if (miniWarn) miniWarn.textContent = `${totalWarnings} cảnh báo`;
  const tabEl = $('#proctor-tab-count');
  if (tabEl) tabEl.textContent = String(proctorStats.tabSwitches);
  const dropEl = $('#proctor-cam-drops');
  if (dropEl) dropEl.textContent = String(proctorStats.cameraDrops);
  const copyEl = $('#proctor-copy-count');
  if (copyEl) copyEl.textContent = String(proctorStats.copyAttempts);

  const monCam = $('#monitor-camera-state');
  if (monCam) monCam.textContent = live ? 'Đang hoạt động' : state.exam ? 'Mất kết nối' : 'Chưa bật';
  const monFocus = $('#monitor-focus-state');
  if (monFocus) monFocus.textContent = document.hidden ? 'Đã rời tab' : state.exam?.attentionPaused ? 'Đang khóa tạm dừng' : 'Đang tập trung';
  const monTotal = $('#monitor-warning-total');
  if (monTotal) monTotal.textContent = String(totalWarnings);

  const recoverBtn = $('#btn-recover-camera');
  if (recoverBtn) recoverBtn.hidden = live || !state.exam;
  const attCamBtn = $('#btn-attention-camera');
  if (attCamBtn) attCamBtn.hidden = live;
  const attResumeBtn = $('#btn-attention-resume');
  if (attResumeBtn) attResumeBtn.disabled = !live;
}

function resetProctorSession() {
  examMonitorEvents = [];
  proctorStats = { tabSwitches: 0, cameraDrops: 0, copyAttempts: 0 };
  const list = $('#monitor-event-list');
  if (list) list.replaceChildren();
  const lockBox = $('#exam-attention-lock');
  if (lockBox) lockBox.hidden = true;
  syncProctorUi();
}

function addMonitorEvent(label) {
  const stamp = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
  examMonitorEvents.unshift(`${stamp} · ${label}`);
  examMonitorEvents = examMonitorEvents.slice(0, 30);
  const list = $('#monitor-event-list');
  if (list) list.replaceChildren(...examMonitorEvents.map((text) => el('li', { textContent: text })));
  syncProctorUi();
}

function openCameraRecoveryDialog(onReady = null) {
  const dialog = $('#exam-camera-dialog');
  const feedback = $('#exam-camera-feedback');
  if (!dialog) return;
  if (feedback) feedback.hidden = true;
  examCameraDialogResolve = onReady;
  if (!dialog.open) dialog.showModal();
}

async function ensureExamCamera() {
  const dialog = $('#exam-camera-dialog');
  const feedback = $('#exam-camera-feedback');
  if (!dialog || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Trình duyệt không hỗ trợ camera. Vui lòng dùng Chrome, Edge hoặc Safari mới nhất.');
  }
  if (isCameraTrackLive()) {
    attachCameraToPreviews(examCameraStream);
    syncProctorUi();
    return true;
  }
  return new Promise((resolve) => {
    examCameraDialogResolve = resolve;
    if (feedback) feedback.hidden = true;
    dialog.showModal();
  });
}

async function startExamCamera() {
  const feedback = $('#exam-camera-feedback');
  const startBtn = $('#btn-camera-start');
  if (startBtn) startBtn.disabled = true;
  try {
    examCameraStream?.getTracks().forEach((track) => track.stop());
    examCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 360 } }, audio: false });
    for (const track of examCameraStream.getVideoTracks()) {
      track.addEventListener('ended', () => {
        if (!state.exam) return;
        proctorStats.cameraDrops += 1;
        attachCameraToPreviews(null);
        pauseExamForAttention('Camera đã bị ngắt kết nối. Hãy nhấn "Bật lại camera" để tiếp tục làm bài.');
      });
    }
    attachCameraToPreviews(examCameraStream);
    $('#exam-camera-dialog')?.close();
    addMonitorEvent('Camera giám sát đã kích hoạt');
    const resolver = examCameraDialogResolve;
    examCameraDialogResolve = null;
    resolver?.(true);
  } catch (err) {
    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = 'Không thể mở camera (chưa cấp quyền hoặc không tìm thấy webcam). Hãy cấp quyền camera rồi thử lại.';
    }
  } finally {
    if (startBtn) startBtn.disabled = false;
  }
}

function stopExamCamera() {
  examCameraStream?.getTracks().forEach((track) => track.stop());
  examCameraStream = null;
  attachCameraToPreviews(null);
  const lockBox = $('#exam-attention-lock');
  if (lockBox) lockBox.hidden = true;
  unlockExamControls();
  syncProctorUi();
}

function pauseExamForAttention(message) {
  if (!state.exam) return;
  const alreadyPaused = Boolean(state.exam.attentionPaused);
  state.exam.attentionPaused = true;
  clearExamTimer();
  const lockBox = $('#exam-attention-lock');
  const lockMsg = $('#exam-attention-message');
  if (lockBox) lockBox.hidden = false;
  if (lockMsg) lockMsg.textContent = message;
  $$('[data-exam-input], #btn-prev-q, #btn-next-q, #btn-flag-q, #btn-finish-exam, #q-palette-grid button').forEach((control) => { control.disabled = true; });
  if (!alreadyPaused || !isCameraTrackLive()) {
    addMonitorEvent(message);
  }
  syncProctorUi();
  announce(message, true);
}

function unlockExamControls() {
  $$('[data-exam-input], #btn-prev-q, #btn-next-q, #btn-flag-q, #btn-finish-exam, #q-palette-grid button').forEach((control) => { control.disabled = false; });
}

function resumeExamAfterAttention() {
  if (!state.exam || !isCameraTrackLive() || document.hidden) {
    syncProctorUi();
    return;
  }
  if (!state.exam.attentionPaused) return;
  state.exam.attentionPaused = false;
  const lockBox = $('#exam-attention-lock');
  if (lockBox) lockBox.hidden = true;
  unlockExamControls();
  addMonitorEvent('Thí sinh quay lại — Phiên thi tiếp tục');
  const timerNode = $('#exam-timer');
  clearExamTimer();
  state.exam.timerId = window.setInterval(() => {
    if (!state.exam || state.exam.attentionPaused) return;
    state.exam.remainingSeconds -= 1;
    if (timerNode) timerNode.textContent = formatTimerClock(state.exam.remainingSeconds);
    if (state.exam.remainingSeconds <= 0) submitActiveExam();
  }, 1000);
  syncProctorUi();
}


const ACTIVE_PROG_KEY = 'cwi_active_program';
const THEME_KEY = 'cwi_ui_theme';
const SIDEBAR_KEY = 'cwi_sidebar_collapsed';
const LANG_KEY = 'cwi_ui_lang';

const savedLang = window.localStorage.getItem(LANG_KEY);
const state = {
  lang: SUPPORTED_LANGS.includes(savedLang) ? savedLang : 'vi',
  rules: null,
  programs: [],
  programsById: new Map(),
  activeProgramId: window.localStorage.getItem(ACTIVE_PROG_KEY) || 'AWS_CWI',
  authUser: null,
  profile: null,
  pendingAction: null,
  activePanel: 'panel-home',
  exam: null,
  lastResult: null,
  lastStartOptions: null,
  instantFeedback: true,
  certPreviewMode: false,
  lastEvalDetail: null,
  refDocs: { bos: null, api: null },
  currentRefMode: null,
  library: null,
  docPdfGroup: 'ALL',
  docCategory: 'ALL',
  docQuery: '',
  analytics: null,
  dashTopicFilter: 'ALL',
  registryItems: [],
  lastVerifiedCert: null
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const SVG_NS = 'http://www.w3.org/2000/svg';
const baseDescribedBy = new WeakMap();
const defaultErrorText = new WeakMap();
let announceTimer = null;

function announce(message, assertive = false) {
  const target = $(assertive ? '#alert-announcer' : '#live-announcer');
  if (!target) return;
  window.clearTimeout(announceTimer);
  target.textContent = '';
  announceTimer = window.setTimeout(() => {
    window.requestAnimationFrame(() => {
      target.textContent = message;
    });
  }, 40);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'className') {
      node.className = String(v);
    } else if (k === 'dataset' && typeof v === 'object') {
      for (const [dk, dv] of Object.entries(v)) {
        if (dv !== undefined && dv !== null) node.dataset[dk] = String(dv);
      }
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (k === 'textContent') {
      node.textContent = String(v);
    } else if (v === true) {
      node.setAttribute(k, '');
    } else {
      node.setAttribute(k, String(v));
    }
  }
  const items = Array.isArray(children) ? children : [children];
  for (const child of items) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = String(text);
  return node;
}

function renderBiNodes(viText, enText, lang = state.lang, { stack = true } = {}) {
  const vi = viText || enText || '';
  const en = enText || viText || '';
  if (lang === 'en') {
    return [el('span', { lang: 'en', textContent: en })];
  }
  if (lang === 'vi' || vi === en) {
    return [el('span', { lang: 'vi', textContent: vi })];
  }
  const children = [
    el('span', { lang: 'en', className: 'bi-primary', textContent: en }),
    el('span', { lang: 'vi', className: 'bi-secondary', textContent: vi })
  ];
  return stack ? [el('span', { className: 'bi-stack' }, children)] : children;
}

async function api(path, options = {}) {
  const res = await fetch(path, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  let payload = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }
  if (!res.ok) {
    const err = new Error(payload?.error || `Request failed (${res.status}).`);
    err.status = res.status;
    err.code = payload?.code || null;
    err.fieldErrors = payload?.fieldErrors || null;
    throw err;
  }
  return payload;
}

function getActiveProgram() {
  return state.programsById.get(state.activeProgramId) || state.programs[0] || null;
}

function isEn() {
  return state.lang === 'en';
}

function formatDateVi(isoStr) {
  if (!isoStr) return '—';
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return String(isoStr);
  return new Intl.DateTimeFormat(isEn() ? 'en-US' : 'vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(dt);
}

function formatDurationCompact(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  const minUnit = isEn() ? 'm' : 'p';
  return rem > 0 ? `${m}${minUnit} ${rem}s` : `${m}${minUnit}`;
}

function computeInitials(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const PROGRAM_LOGO_DEFS = {
  AWS_CWI: [{ src: '/images/aws-logo.png', alt: 'American Welding Society (AWS)', ratio: 1, round: false }],
  CSWIP_3_1: [
    { src: '/images/twi-logo.png', alt: 'TWI Certification Ltd.', ratio: 1.28, round: false },
    { src: '/images/cswip-logo.png', alt: 'CSWIP Certification Scheme for Personnel', ratio: 1, round: true }
  ],
  CSWIP_3_2: [
    { src: '/images/twi-logo.png', alt: 'TWI Certification Ltd.', ratio: 1.28, round: false },
    { src: '/images/cswip-logo.png', alt: 'CSWIP Certification Scheme for Personnel', ratio: 1, round: true }
  ],
  IWI: [{ src: '/images/iiw-logo.png', alt: 'International Institute of Welding (IIW)', ratio: 1, round: true }]
};

const PROGRAM_MONOGRAM = {
  API: 'API ICP',
  ASME_NDT: 'ASME · IX/V'
};

const SIDEBAR_SHORT_BADGE = {
  AWS_CWI: 'CWI',
  CSWIP_3_1: 'CSWIP 3.1',
  CSWIP_3_2: 'CSWIP 3.2',
  API: 'API',
  IWI: 'IWI',
  ASME_NDT: 'ASME'
};

function renderProgramLogoNodes(programId, size = 'card') {
  const defs = PROGRAM_LOGO_DEFS[programId];
  const heightMap = { xs: 20, mini: 22, card: 32, header: 44, cert: 64, wallet: 22 };
  const h = heightMap[size] || 32;

  if (!defs) {
    if (size === 'cert') return [parseSvgStringNode(buildPartnerCrestSvg(programId, 46))];
    if (size === 'wallet') return [parseSvgStringNode(buildPartnerCrestSvg(programId, 24))];
    const mono = PROGRAM_MONOGRAM[programId] || programId;
    return [el('span', { className: 'prog-monogram-badge', textContent: mono })];
  }

  return defs.map((d) => {
    const w = Math.round(h * d.ratio);
    const img = el('img', { src: d.src, alt: d.alt, width: String(w), height: String(h) });
    if (size === 'cert' || size === 'wallet') return img;
    const sizeCls = size === 'xs' || size === 'mini' ? 'org-badge-xs' : size === 'card' ? 'org-badge-card' : '';
    const roundCls = d.round ? 'is-round' : '';
    return el('span', { className: ['org-logo-badge', sizeCls, roundCls].filter(Boolean).join(' ') }, [img]);
  });
}

/* ==================== LANGUAGE, THEME & SIDEBAR CHROME ==================== */

function applyLanguageUi(lang) {
  for (const btn of $$('[data-lang]')) {
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  }
  applyStaticI18n(lang);
}

function formatRunnerRuleNote(rule, poolCount, drawCount, lang) {
  const tools = rule?.tools || ['calc'];
  if (lang === 'en') {
    const base = tools.includes('api')
      ? 'Open-Book · API 1104 Bookmarks available (Ctrl+F disabled per Prometric rules).'
      : tools.includes('bos')
        ? 'Open-Book · Metric BOS 2017 Handbook & measurement diagrams enabled.'
        : `Closed-Book · Prometric Calculator only · Passing score ≥ ${rule?.passingPct || 72}%.`;
    const suffix =
      poolCount && poolCount > drawCount
        ? ` · Drawn ${drawCount}/${poolCount} random Qs & shuffled A/B/C/D.`
        : ' · Randomized question order & shuffled A/B/C/D.';
    return base + suffix;
  }
  const base = tools.includes('api')
    ? 'Open-Book · Có hỗ trợ tra cứu API 1104 Bookmarks (Ctrl+F đã tắt theo chuẩn CBT).'
    : tools.includes('bos')
      ? 'Open-Book · Mở Sổ tay BOS 2017 Metric & bản vẽ đo kiểm.'
      : `Closed-Book · Chỉ dùng Máy tính Prometric · Chuẩn đạt ≥ ${rule?.passingPct || 72}%.`;
  const suffix =
    poolCount && poolCount > drawCount
      ? ` · Rút ngẫu nhiên ${drawCount}/${poolCount} câu & xáo đáp án A/B/C/D.`
      : ' · Đảo thứ tự câu hỏi & xáo đáp án A/B/C/D.';
  return base + suffix;
}

function syncBreadcrumb(panelId = state.activePanel) {
  const map = {
    'panel-home': 'navHome',
    'panel-exam': 'navExam',
    'panel-dashboard': 'navDashboard',
    'panel-certificate': 'navCertSidebar',
    'panel-verify': 'navVerifySidebar',
    'panel-docs': 'navDocsSidebar'
  };
  const node = $('#header-page-name');
  if (node) {
    const key = map[panelId] || 'navHome';
    node.dataset.i18n = key;
    node.textContent = uiText(state.lang, key);
  }
}

function setLanguage(nextLang) {
  if (!SUPPORTED_LANGS.includes(nextLang) || nextLang === state.lang) return;
  state.lang = nextLang;
  window.localStorage.setItem(LANG_KEY, nextLang);

  applyLanguageUi(nextLang);
  syncBreadcrumb(state.activePanel);
  populateProgramFilterSelects();
  renderAuthChrome();
  renderHomeCatalog();

  if (state.exam) {
    const s = state.exam;
    $('#runner-title').textContent =
      nextLang === 'en' ? s.rule?.titleEn || s.rule?.title : s.rule?.title || `Part ${s.part}`;
    $('#runner-rule-note').textContent = formatRunnerRuleNote(s.rule, s.poolCount, s.drawCount, nextLang);
    renderExamQuestion();
  } else if (state.lastResult && !$('#exam-result')?.hidden) {
    renderExamResult(state.lastResult);
  } else {
    renderExamLobby();
  }

  if (state.analytics) renderDashboard(state.analytics);
  renderCertificatePanel();
  if (state.registryItems.length > 0 || state.activePanel === 'panel-verify') {
    loadRegistry($('#verify-query')?.value || '');
  }
  if (state.lastVerifiedCert) {
    renderVerifiedDetailCard(state.lastVerifiedCert);
  }
  if (state.library) loadLibrary();

  const refDialog = $('#ref-dialog');
  if (refDialog?.open && state.currentRefMode) {
    openReferenceDialog(state.currentRefMode);
  }
  const evalDialog = $('#attempt-eval-dialog');
  if (evalDialog?.open && state.lastEvalDetail) {
    renderAttemptEvalBody(state.lastEvalDetail);
  }

  const label =
    nextLang === 'en' ? 'Switched to English' : nextLang === 'bi' ? 'Đã bật Song ngữ (VI / EN)' : 'Đã chuyển sang Tiếng Việt';
  announce(label);
}

function applyTheme(theme) {
  const clean = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', clean);
  window.localStorage.setItem(THEME_KEY, clean);
  const toggleBtn = $('#btn-theme-toggle');
  if (toggleBtn) toggleBtn.setAttribute('aria-checked', clean === 'dark' ? 'true' : 'false');
}

function initSidebarAndTheme() {
  const savedTheme = window.localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);
  applyLanguageUi(state.lang);

  for (const btn of $$('[data-lang]')) {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  }

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };
  $('#btn-theme-toggle')?.addEventListener('click', toggleTheme);
  $('#btn-header-theme')?.addEventListener('click', toggleTheme);

  const collapsed = window.localStorage.getItem(SIDEBAR_KEY) === '1';
  if (collapsed) document.body.classList.add('sidebar-collapsed');
  const collapseBtn = $('#btn-toggle-sidebar');
  if (collapseBtn) collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');

  collapseBtn?.addEventListener('click', () => {
    const nowCollapsed = document.body.classList.toggle('sidebar-collapsed');
    window.localStorage.setItem(SIDEBAR_KEY, nowCollapsed ? '1' : '0');
    collapseBtn.setAttribute('aria-expanded', nowCollapsed ? 'false' : 'true');
  });

  for (const item of $$('.sidebar-item')) {
    item.addEventListener('click', () => switchTab(item.dataset.jumpPanel));
  }

  const openQuickDocs = () => {
    switchTab('panel-docs');
    window.requestAnimationFrame(() => $('#doc-search-input')?.focus());
  };
  $('#btn-quick-search')?.addEventListener('click', openQuickDocs);

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openQuickDocs();
    }
  });
}

/* ==================== TABS & ROUTING ==================== */

function switchTab(panelId, { focusTab = false, updateHash = true } = {}) {
  const tabs = $$('.nav-tab');
  const panels = $$('[role="tabpanel"]');

  for (const tab of tabs) {
    const selected = tab.dataset.panel === panelId;
    tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focusTab) tab.focus();
  }

  for (const sItem of $$('.sidebar-item')) {
    const active = sItem.dataset.jumpPanel === panelId;
    sItem.classList.toggle('active', active);
    if (active) sItem.setAttribute('aria-current', 'page');
    else sItem.removeAttribute('aria-current');
  }

  for (const panel of panels) {
    panel.hidden = panel.id !== panelId;
  }

  state.activePanel = panelId;
  syncBreadcrumb(panelId);

  if (updateHash) {
    const shortName = panelId.replace(/^panel-/, '');
    if (window.location.hash !== `#${shortName}`) {
      window.history.replaceState(null, '', `#${shortName}`);
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (panelId === 'panel-home') {
    renderHomeCatalog();
  } else if (panelId === 'panel-exam') {
    renderExamLobby();
  } else if (panelId === 'panel-dashboard') {
    loadDashboard();
  } else if (panelId === 'panel-certificate') {
    renderCertificatePanel();
  } else if (panelId === 'panel-verify') {
    loadRegistry($('#verify-query')?.value || '');
  } else if (panelId === 'panel-docs') {
    loadLibrary();
  }
}

function initTabs() {
  const tablist = $('[role="tablist"]');
  const tabs = $$('.nav-tab');
  if (!tablist || tabs.length === 0) return;

  for (const tab of tabs) {
    tab.addEventListener('click', () => switchTab(tab.dataset.panel));
  }

  tablist.addEventListener('keydown', (e) => {
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      switchTab(tabs[nextIdx].dataset.panel, { focusTab: true });
    }
  });
}

/* ==================== FORM VALIDATION & AUTH DIALOG ==================== */

function captureFieldMetadata(form) {
  const fields = $$('input, select, textarea', form);
  for (const field of fields) {
    const desc = field.getAttribute('aria-describedby') || '';
    baseDescribedBy.set(field, desc.split(/\s+/).filter(Boolean));
    const errId = field.dataset.error;
    const errEl = errId ? document.getElementById(errId) : null;
    if (errEl) {
      defaultErrorText.set(errEl, errEl.textContent.trim().replace(/^✕\s*/, ''));
    }
  }
}

function renderFieldErrorContent(errEl, message) {
  if (!errEl) return;
  errEl.replaceChildren(
    el('span', { role: 'img', 'aria-label': 'Error', textContent: '✕' }),
    document.createTextNode(` ${message}`)
  );
}

function syncAria(field, customMessage = null, forceInvalidStyle = false) {
  const errId = field.dataset.error;
  const errEl = errId ? document.getElementById(errId) : null;
  const isInvalid = !field.checkValidity() || Boolean(customMessage);

  if (forceInvalidStyle) {
    field.classList.toggle('user-invalid-fallback', isInvalid);
  } else if (!isInvalid) {
    field.classList.remove('user-invalid-fallback');
  }

  field.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');

  const baseIds = baseDescribedBy.get(field) || [];
  if (errEl) {
    if (isInvalid) {
      const msg = customMessage || field.validationMessage || defaultErrorText.get(errEl) || (isEn() ? 'Invalid value.' : 'Giá trị chưa hợp lệ.');
      renderFieldErrorContent(errEl, msg);
      const merged = [...new Set([...baseIds, errEl.id])];
      field.setAttribute('aria-describedby', merged.join(' '));
    } else {
      const orig = defaultErrorText.get(errEl);
      if (orig) renderFieldErrorContent(errEl, orig);
      if (baseIds.length > 0) field.setAttribute('aria-describedby', baseIds.join(' '));
      else field.removeAttribute('aria-describedby');
    }
  }
  return !isInvalid;
}

function setFeedback(elNode, message, isError = false) {
  if (!elNode) return;
  elNode.textContent = message || '';
  elNode.style.color = isError ? 'var(--danger)' : 'var(--success)';
}

function setAuthMode(mode = 'login') {
  const isLogin = mode === 'login';
  const loginForm = $('#auth-login-form');
  const regForm = $('#auth-register-form');
  const btnLogin = $('#btn-auth-mode-login');
  const btnReg = $('#btn-auth-mode-register');

  if (loginForm) loginForm.hidden = !isLogin;
  if (regForm) regForm.hidden = isLogin;

  btnLogin?.classList.toggle('active', isLogin);
  btnLogin?.setAttribute('aria-selected', isLogin ? 'true' : 'false');
  btnReg?.classList.toggle('active', !isLogin);
  btnReg?.setAttribute('aria-selected', !isLogin ? 'true' : 'false');

  setFeedback($('#auth-login-feedback'), '');
  setFeedback($('#auth-register-feedback'), '');
}

function openAuthDialog(mode = 'login', targetProgramLabel = null, targetProgramId = null) {
  const dialog = $('#auth-dialog');
  if (!dialog) return;
  setAuthMode(mode);
  const titleEl = $('#auth-dialog-title');
  if (titleEl) {
    if (isEn()) {
      titleEl.textContent = targetProgramLabel ? `Sign In for ${targetProgramLabel}` : 'Sign In to Exam Center';
    } else {
      titleEl.textContent = targetProgramLabel ? `Đăng Nhập Để Thi ${targetProgramLabel}` : 'Đăng Nhập Vào Phòng Thi';
    }
  }
  const authLogos = $('#auth-dialog-logos');
  if (authLogos) {
    if (targetProgramId && PROGRAM_LOGO_DEFS[targetProgramId]) {
      authLogos.replaceChildren(...renderProgramLogoNodes(targetProgramId, 'card'));
    } else {
      authLogos.replaceChildren(
        ...['AWS_CWI', 'CSWIP_3_1', 'IWI'].flatMap((pid) => renderProgramLogoNodes(pid, 'xs'))
      );
    }
  }
  dialog.showModal();
  window.requestAnimationFrame(() => {
    const firstInput = mode === 'register' ? $('#reg-fullname') : $('#login-username');
    firstInput?.focus();
  });
}

function renderAuthChrome() {
  const user = state.authUser;
  const prog = getActiveProgram();

  const progBadge = $('#sidebar-program-badge');
  if (progBadge && prog) {
    progBadge.textContent = SIDEBAR_SHORT_BADGE[prog.id] || prog.shortCode.slice(0, 9);
  }

  const sbOnline = $('#sidebar-online-dot');
  const sbInitials = $('#sidebar-avatar-initials');
  const sbName = $('#sidebar-user-name');
  const sbDept = $('#sidebar-user-dept');
  const sbAuthBtn = $('#btn-sidebar-auth');
  const sbCertDot = $('#sidebar-cert-dot');

  const hdrLoginBtn = $('#btn-header-login');
  const hdrCluster = $('#header-user-cluster');
  const hdrText = $('#header-candidate-text');

  const homeCta = $('#btn-home-primary-cta');
  const examBanner = $('#exam-auth-banner');

  if (user) {
    if (sbOnline) sbOnline.hidden = false;
    if (sbInitials) sbInitials.textContent = computeInitials(user.fullName);
    if (sbName) sbName.textContent = user.fullName;
    if (sbDept) sbDept.textContent = user.department || (isEn() ? 'Internal' : 'Nội bộ');
    if (sbAuthBtn) {
      sbAuthBtn.textContent = uiText(state.lang, 'signOutBtn');
      sbAuthBtn.title = isEn() ? 'Sign out' : 'Đăng xuất tài khoản';
    }
    const anyCert = Boolean(
      state.profile?.certificate ||
        Object.values(state.profile?.programProgress || {}).some((p) => p.certificateNumber || p.canIssueFull || p.canIssueAssoc)
    );
    if (sbCertDot) sbCertDot.hidden = !anyCert;

    if (hdrLoginBtn) hdrLoginBtn.hidden = true;
    if (hdrCluster) hdrCluster.hidden = false;
    if (hdrText) hdrText.textContent = user.fullName;
    if (homeCta) homeCta.textContent = uiText(state.lang, 'homePrimaryCtaIn');
    if (examBanner) examBanner.hidden = true;
  } else {
    if (sbOnline) sbOnline.hidden = true;
    if (sbInitials) sbInitials.textContent = '?';
    if (sbName) sbName.textContent = uiText(state.lang, 'notSignedIn');
    if (sbDept) sbDept.textContent = uiText(state.lang, 'clickToSignIn');
    if (sbAuthBtn) {
      sbAuthBtn.textContent = uiText(state.lang, 'signInBtn');
      sbAuthBtn.title = isEn() ? 'Sign in / Create account' : 'Đăng nhập / Tạo tài khoản';
    }
    if (sbCertDot) sbCertDot.hidden = true;

    if (hdrLoginBtn) hdrLoginBtn.hidden = false;
    if (hdrCluster) hdrCluster.hidden = true;
    if (homeCta) homeCta.textContent = uiText(state.lang, 'homePrimaryCtaOut');
    if (examBanner) examBanner.hidden = false;
  }
}

async function applyAuthSessionResult(payload) {
  state.authUser = payload.user || null;
  state.profile = payload.profile || null;

  const dialog = $('#auth-dialog');
  if (dialog?.open) dialog.close('authenticated');

  renderAuthChrome();
  renderHomeCatalog();

  const pending = state.pendingAction;
  state.pendingAction = null;

  if (pending?.programId && state.programsById.has(pending.programId)) {
    await selectProgram(pending.programId, { refreshProfile: true });
  }

  if (pending?.type === 'startExam' && pending.part) {
    switchTab('panel-exam');
    await startExam(pending.part);
    return;
  }

  if (pending?.type === 'selectProgram') {
    switchTab('panel-exam');
    return;
  }

  if (state.activePanel === 'panel-home') {
    switchTab('panel-exam');
  } else if (state.activePanel === 'panel-exam') {
    renderExamLobby();
  } else if (state.activePanel === 'panel-certificate') {
    renderCertificatePanel();
  } else if (state.activePanel === 'panel-dashboard') {
    loadDashboard();
  }
}

async function handleLogout() {
  try {
    await api('/api/auth/logout', { method: 'POST', body: '{}' });
  } catch {
    // Clear local state regardless
  }
  clearExamTimer();
  state.exam = null;
  stopExamCamera();
  state.lastResult = null;
  state.authUser = null;
  state.profile = null;
  state.pendingAction = null;
  $('#exam-runner').hidden = true;
  $('#exam-result').hidden = true;
  $('#exam-lobby').hidden = false;

  renderAuthChrome();
  renderHomeCatalog();
  if (state.activePanel === 'panel-exam') renderExamLobby();
  if (state.activePanel === 'panel-certificate') renderCertificatePanel();
  if (state.activePanel === 'panel-dashboard') loadDashboard();
  announce(isEn() ? 'Signed out cleanly.' : 'Đã đăng xuất khỏi tài khoản.');
}

function initAuthControls() {
  $('#btn-header-login')?.addEventListener('click', () => openAuthDialog('login'));
  $('#btn-banner-login')?.addEventListener('click', () => openAuthDialog('login', getActiveProgram()?.shortCode));
  $('#btn-header-logout')?.addEventListener('click', handleLogout);
  $('#btn-sidebar-auth')?.addEventListener('click', () => {
    if (state.authUser) handleLogout();
    else openAuthDialog('login');
  });

  $('#btn-auth-mode-login')?.addEventListener('click', () => setAuthMode('login'));
  $('#btn-auth-mode-register')?.addEventListener('click', () => setAuthMode('register'));

  $('#btn-auth-quick-demo')?.addEventListener('click', async () => {
    const btn = $('#btn-auth-quick-demo');
    const fb = $('#auth-login-feedback');
    if (btn) btn.disabled = true;
    try {
      const targetProg = state.pendingAction?.programId || state.activeProgramId || 'AWS_CWI';
      const payload = await api('/api/auth/quick-demo', {
        method: 'POST',
        body: JSON.stringify({ programId: targetProg })
      });
      await applyAuthSessionResult(payload);
      announce(isEn() ? `Signed in as ${payload.user.fullName}.` : `Đã đăng nhập nhanh với tài khoản ${payload.user.fullName}.`);
    } catch (err) {
      setFeedback(fb, err.message, true);
      announce(err.message, true);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  const loginForm = $('#auth-login-form');
  if (loginForm) {
    captureFieldMetadata(loginForm);
    const uField = $('#login-username');
    const pField = $('#login-password');
    const fb = $('#auth-login-feedback');

    for (const f of [uField, pField].filter(Boolean)) {
      f.addEventListener('input', () => {
        f.setCustomValidity('');
        syncAria(f, null, false);
        setFeedback(fb, '');
      });
    }

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      for (const f of [uField, pField].filter(Boolean)) {
        if (!syncAria(f, null, true)) ok = false;
      }
      if (!ok) {
        uField?.checkValidity() ? pField?.focus() : uField?.focus();
        setFeedback(fb, isEn() ? 'Please check your login details.' : 'Vui lòng kiểm tra thông tin đăng nhập.', true);
        return;
      }

      const submitBtn = $('#btn-submit-login');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const targetProg = state.pendingAction?.programId || state.activeProgramId || 'AWS_CWI';
        const payload = await api('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            username: String(uField.value || '').trim(),
            password: String(pField.value || ''),
            programId: targetProg
          })
        });
        await applyAuthSessionResult(payload);
        announce(isEn() ? `Welcome, ${payload.user.fullName}.` : `Đăng nhập thành công: ${payload.user.fullName}.`);
      } catch (err) {
        setFeedback(fb, err.message, true);
        announce(err.message, true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  const regForm = $('#auth-register-form');
  if (regForm) {
    captureFieldMetadata(regForm);
    const fnField = $('#reg-fullname');
    const deptField = $('#reg-department');
    const unField = $('#reg-username');
    const pwField = $('#reg-password');
    const fb = $('#auth-register-feedback');

    for (const f of [fnField, deptField, unField, pwField].filter(Boolean)) {
      f.addEventListener('input', () => {
        f.setCustomValidity('');
        syncAria(f, null, false);
        setFeedback(fb, '');
      });
    }

    regForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstInvalid = null;
      for (const f of [fnField, deptField, unField, pwField].filter(Boolean)) {
        const valid = syncAria(f, null, true);
        if (!valid && !firstInvalid) firstInvalid = f;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        setFeedback(fb, isEn() ? 'Please complete all required fields.' : 'Vui lòng hoàn thiện đầy đủ thông tin hợp lệ.', true);
        return;
      }

      const submitBtn = $('#btn-submit-register');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const targetProg = state.pendingAction?.programId || state.activeProgramId || 'AWS_CWI';
        const payload = await api('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            fullName: String(fnField.value || '').trim(),
            department: String(deptField.value || '').trim(),
            username: String(unField.value || '').trim(),
            password: String(pwField.value || ''),
            programId: targetProg
          })
        });
        await applyAuthSessionResult(payload);
        announce(isEn() ? `Account created: ${payload.user.fullName}.` : `Đã tạo tài khoản và đăng nhập: ${payload.user.fullName}.`);
      } catch (err) {
        setFeedback(fb, err.message, true);
        announce(err.message, true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

/* ==================== PROGRAM SELECTION & HOME CATALOG ==================== */

async function selectProgram(programId, { refreshProfile = true } = {}) {
  if (!state.programsById.has(programId)) return;
  state.activeProgramId = programId;
  window.localStorage.setItem(ACTIVE_PROG_KEY, programId);

  if (refreshProfile && state.authUser?.candidateId) {
    try {
      state.profile = await api(
        `/api/candidates/${encodeURIComponent(state.authUser.candidateId)}?programId=${encodeURIComponent(programId)}`
      );
    } catch {
      // Retain existing profile gracefully
    }
  }

  renderAuthChrome();
  if (state.activePanel === 'panel-exam') renderExamLobby();
  if (state.activePanel === 'panel-certificate') renderCertificatePanel();
}

function populateProgramFilterSelects() {
  const dashSelect = $('#dash-program-filter');
  const verifySelect = $('#verify-program-filter');

  if (dashSelect) {
    const prev = dashSelect.value;
    dashSelect.replaceChildren(
      el('option', { value: '', textContent: isEn() ? 'All 6 Certification Tracks' : 'Tất cả 6 chương trình' }),
      ...state.programs.map((p) =>
        el('option', { value: p.id, textContent: `${p.shortCode} — ${pickText(p.organization, p.organizationEn, state.lang)}` })
      )
    );
    if (prev && state.programsById.has(prev)) dashSelect.value = prev;
  }

  if (verifySelect) {
    const prev = verifySelect.value;
    verifySelect.replaceChildren(
      el('option', { value: '', textContent: isEn() ? 'All Tracks' : 'Tất cả' }),
      ...state.programs.map((p) => el('option', { value: p.id, textContent: p.shortCode }))
    );
    if (prev && state.programsById.has(prev)) verifySelect.value = prev;
  }
}

function renderHomeCatalog() {
  const grid = $('#home-programs-grid');
  const totalQEl = $('#home-total-q-kpi');
  if (totalQEl && state.programs.length > 0) {
    const totalQ = state.programs.reduce((s, p) => s + (p.totalQuestions || 0), 0);
    totalQEl.textContent = isEn() ? `${totalQ} Questions` : `${totalQ} Câu hỏi`;
  }
  if (!grid || state.programs.length === 0) return;

  grid.replaceChildren(
    ...state.programs.map((p) => {
      const progStat = state.profile?.programProgress?.[p.id];
      const statusPill = progStat?.certificateNumber
        ? el('span', { className: 'pill pill-success', textContent: `${isEn() ? 'Issued' : 'Đã cấp'}: ${progStat.certificateNumber}` })
        : progStat && progStat.donePartsCount > 0
          ? el('span', {
              className: 'pill tabular',
              textContent: `${isEn() ? 'Progress' : 'Tiến độ'}: ${progStat.donePartsCount}/${progStat.requiredPartsCount}`
            })
          : el('span', {
              className: 'pill tabular',
              textContent: `${p.parts.length} ${isEn() ? 'parts' : 'phần thi'}`
            });

      const ctaLabel = state.authUser
        ? isEn()
          ? 'Open track →'
          : 'Chọn phần thi →'
        : isEn()
          ? 'Sign in & Start →'
          : 'Đăng nhập & Thi →';

      const ctaBtn = el('button', {
        type: 'button',
        className: 'btn btn-primary btn-sm-pill',
        textContent: ctaLabel,
        onClick: async () => {
          if (!state.authUser) {
            state.pendingAction = { type: 'selectProgram', programId: p.id };
            openAuthDialog('login', p.shortCode, p.id);
          } else {
            await selectProgram(p.id);
            switchTab('panel-exam');
          }
        }
      });

      const metaText = isEn()
        ? `${p.totalQuestions} Qs · Pass ≥ ${p.passingPct}%`
        : `${p.totalQuestions} câu · Chuẩn ≥ ${p.passingPct}%`;

      return el('article', { className: 'program-card', dataset: { tone: p.badgeTone || 'amber' } }, [
        el('div', { className: 'program-card-top' }, [
          el('div', { className: 'prog-logos-row' }, [
            ...renderProgramLogoNodes(p.id, 'card'),
            el('span', { className: 'pill pill-accent', textContent: p.shortCode })
          ]),
          statusPill
        ]),
        el('h3', { textContent: pickText(p.title, p.titleEn, state.lang) }),
        el('p', { className: 'program-card-desc' }, renderBiNodes(p.tagline, p.taglineEn, state.lang)),
        el('div', { className: 'program-card-meta' }, [
          el('span', { className: 'pill', textContent: pickText(p.organization, p.organizationEn, state.lang) }),
          el('span', { className: 'pill tabular', textContent: metaText })
        ]),
        el('div', { className: 'program-card-actions' }, [
          el('span', { className: 'mono-id muted', style: 'font-size:0.74rem;', textContent: p.codebookLabel }),
          ctaBtn
        ])
      ]);
    })
  );
}

/* ==================== EXAM LOBBY, RUNNER & RESULT ==================== */

function getSelectedExamMode() {
  return $('input[name="examMode"]:checked')?.value || 'INTERNAL';
}

function getSelectedExamLength() {
  return $('input[name="examLength"]:checked')?.value || 'STANDARD';
}

function getSelectedExamFocus() {
  return $('input[name="examFocus"]:checked')?.value || 'RANDOM';
}

function computePreviewSpec(poolCount, baseDraw, baseMinutes, lengthOpt) {
  let drawn = baseDraw;
  if (lengthOpt === 'FULL') {
    drawn = poolCount;
  } else if (lengthOpt === 'STANDARD' || !lengthOpt) {
    drawn = Math.min(poolCount, baseDraw);
  } else if (Number.isFinite(Number(lengthOpt)) && Number(lengthOpt) > 0) {
    drawn = Math.max(1, Math.min(poolCount, Number(lengthOpt)));
  } else {
    drawn = Math.min(poolCount, baseDraw);
  }
  const scaledMin =
    drawn === baseDraw ? baseMinutes : Math.max(5, Math.round((drawn / Math.max(1, baseDraw)) * baseMinutes));
  return { drawn, pool: poolCount, minutes: scaledMin };
}

function renderExamLobby() {
  const prog = getActiveProgram();
  if (!prog) return;

  renderAuthChrome();

  const mode = getSelectedExamMode();
  const lengthOpt = getSelectedExamLength();
  const focusOpt = getSelectedExamFocus();
  const p = state.profile;
  const activeProgPill = $('#lobby-active-prog-pill');
  if (activeProgPill) {
    activeProgPill.textContent = prog.shortCode;
  }

  const titleEl = $('#selected-prog-title');
  const codeEl = $('#selected-prog-codebook');
  const selLogos = $('#selected-prog-logos');
  if (selLogos) selLogos.replaceChildren(...renderProgramLogoNodes(prog.id, 'card'));
  if (titleEl) titleEl.textContent = pickText(prog.title, prog.titleEn, state.lang);
  if (codeEl) {
    const orgTxt = pickText(prog.organization, prog.organizationEn, state.lang);
    codeEl.textContent = isEn()
      ? `${orgTxt} · ${prog.codebookLabel} · Pass ≥ ${prog.passingPct}%`
      : `${orgTxt} · ${prog.codebookLabel} · Chuẩn đạt ≥ ${prog.passingPct}%`;
  }

  const selectorGrid = $('#program-selector-grid');
  if (selectorGrid) {
    selectorGrid.replaceChildren(
      ...state.programs.map((item) => {
        const isSelected = item.id === prog.id;
        const stat = p?.programProgress?.[item.id];
        const progText = stat?.certificateNumber
          ? '✓'
          : stat
            ? `${stat.donePartsCount}/${stat.requiredPartsCount}`
            : `${item.parts.length}p`;
        return el(
          'button',
          {
            type: 'button',
            className: 'prog-sel-card',
            'aria-pressed': isSelected ? 'true' : 'false',
            onClick: () => selectProgram(item.id)
          },
          [
            el('div', { className: 'prog-logos-row' }, [
              ...renderProgramLogoNodes(item.id, 'xs'),
              el('span', { className: 'prog-sel-code', textContent: item.shortCode })
            ]),
            el('span', { className: 'prog-sel-progress tabular', textContent: progText })
          ]
        );
      })
    );
  }

  const issueBtn = $('#btn-issue-cert-from-lobby');
  if (issueBtn) {
    const canShow = Boolean(state.authUser && (p?.gates?.canIssueCwi || p?.gates?.canIssueCawi || p?.certificate));
    issueBtn.hidden = !canShow;
    if (p?.certificate) issueBtn.textContent = isEn() ? `View ${prog.shortCode} Certificate` : `Xem Chứng Nhận ${prog.shortCode}`;
    else if (p?.gates?.canIssueCwi) issueBtn.textContent = isEn() ? `Issue ${prog.shortCode} Certificate` : `Cấp Chứng Nhận ${prog.shortCode} Ngay`;
    else if (p?.gates?.canIssueCawi) issueBtn.textContent = isEn() ? `Issue Foundation Cert (≥${prog.associatePct}%)` : `Cấp Chứng Nhận Cơ Bản (≥${prog.associatePct}%)`;
  }

  const alertBox = $('#exam-lobby-alert');
  if (alertBox) {
    alertBox.hidden = true;
    alertBox.textContent = '';
  }

  const partsGrid = $('#exam-cards-section');
  if (partsGrid) {
    const modeAction = !state.authUser
      ? isEn()
        ? 'Sign in & Start →'
        : 'Đăng nhập & Thi →'
      : mode === 'PRACTICE'
        ? isEn()
          ? 'Start Practice →'
          : 'Ôn tập ngay →'
        : isEn()
          ? 'Start Exam →'
          : 'Bắt đầu thi →';

    const focusHint = focusOpt === 'WEAKEST' ? (isEn() ? 'Weak Topics' : 'Ưu tiên điểm yếu') : isEn() ? 'Shuffled' : 'Đảo đề';

    const partCards = prog.parts.map((partDef) => {
      const stat = p?.partSummary?.[partDef.part];
      const passTarget = partDef.passingPct || prog.passingPct;
      const statusBadge =
        !stat || stat.bestScorePct === null
          ? el('span', { className: 'pill', textContent: isEn() ? 'Not taken' : 'Chưa thi' })
          : el('span', {
              className: `pill ${stat.passed ? 'pill-success' : 'pill-accent'} tabular`,
              textContent: `${stat.bestScorePct}%`
            });

      const poolCnt = partDef.poolCount || partDef.questionCount;
      const baseDraw = partDef.drawCount || poolCnt;
      const spec = computePreviewSpec(poolCnt, baseDraw, partDef.durationMinutes, lengthOpt);
      const specLine = isEn()
        ? `${spec.drawn}/${spec.pool} Qs · ${spec.minutes} min · ≥ ${passTarget}% · ${focusHint}`
        : `${spec.drawn}/${spec.pool} câu · ${spec.minutes} phút · Đạt ≥ ${passTarget}%`;

      const officialNote = pickText(partDef.officialBenchmark, partDef.officialBenchmarkEn, state.lang);
      const descText = pickText(partDef.description, partDef.descriptionEn, state.lang);

      return el('article', { className: 'glass-card exam-part-card' }, [
        el('div', { className: 'part-card-top' }, [
          el('span', { className: 'pill pill-accent', textContent: pickText(partDef.badge, partDef.badgeEn, state.lang) }),
          statusBadge
        ]),
        el('h3', { className: 'part-card-title', textContent: pickText(partDef.title, partDef.titleEn, state.lang) }),
        el('div', { className: 'part-spec-line tabular', textContent: specLine }),
        el('details', { className: 'syllabus-details' }, [
          el('summary', { textContent: isEn() ? 'Syllabus & official standard' : 'Phạm vi & chuẩn đối chiếu' }),
          el('p', { textContent: descText }),
          officialNote ? el('p', { textContent: officialNote }) : null
        ]),
        el('div', { className: 'part-card-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary btn-start-exam',
            textContent:
              stat?.attemptsCount > 0 && state.authUser && mode === 'INTERNAL'
                ? isEn()
                  ? `Retake ${partDef.code} →`
                  : `Thi lại ${partDef.code} →`
                : modeAction,
            onClick: () => startExam(partDef.part, prog.id)
          })
        ])
      ]);
    });

    // Combined Full-Track Mock card for ALL certifications
    const totalPool = prog.totalQuestions || prog.parts.reduce((s, x) => s + (x.poolCount || x.questionCount || 0), 0);
    const totalBaseDraw = prog.parts.reduce((s, x) => s + (x.drawCount || x.questionCount || 10), 0);
    const totalBaseMin = prog.parts.reduce((s, x) => s + (x.durationMinutes || 15), 0);
    const mixedDefault = Math.min(totalPool, 20);
    const mixedSpec =
      lengthOpt === 'FULL'
        ? { drawn: totalPool, pool: totalPool, minutes: Math.max(8, Math.round((totalPool / Math.max(1, totalBaseDraw)) * totalBaseMin)) }
        : Number.isFinite(Number(lengthOpt))
          ? computePreviewSpec(totalPool, totalBaseDraw, totalBaseMin, lengthOpt)
          : { drawn: mixedDefault, pool: totalPool, minutes: Math.max(8, Math.round((mixedDefault / Math.max(1, totalBaseDraw)) * totalBaseMin)) };

    const mixedCard = el('article', { className: 'glass-card exam-part-card is-mixed-card' }, [
      el('div', { className: 'part-card-top' }, [
        el('span', { className: 'pill pill-accent', textContent: isEn() ? 'FULL MOCK' : 'TỔNG HỢP' }),
        el('span', { className: 'pill', textContent: `${prog.parts.length} ${isEn() ? 'parts mixed' : 'phần trộn đề'}` })
      ]),
      el('h3', {
        className: 'part-card-title',
        textContent: isEn() ? `${prog.shortCode} Combined Full-Track Mock` : `Đề Tổng Hợp Toàn Chương Trình ${prog.shortCode}`
      }),
      el('div', {
        className: 'part-spec-line tabular',
        textContent: isEn()
          ? `${mixedSpec.drawn}/${mixedSpec.pool} Qs · ${mixedSpec.minutes} min · ≥ ${prog.passingPct}%`
          : `${mixedSpec.drawn}/${mixedSpec.pool} câu trộn · ${mixedSpec.minutes} phút · ≥ ${prog.passingPct}%`
      }),
      el('details', { className: 'syllabus-details' }, [
        el('summary', { textContent: isEn() ? 'About combined exam' : 'Cách tính điểm đề tổng hợp' }),
        el('p', {
          textContent: isEn()
            ? `Mixes randomized questions from all ${prog.parts.length} parts (${prog.parts.map((x) => x.code).join(' + ')}). Great for end-to-end readiness check; logged to Competency Dashboard.`
            : `Trộn ngẫu nhiên câu hỏi từ cả ${prog.parts.length} phần (${prog.parts.map((x) => x.code).join(' + ')}) để rà soát toàn diện & lưu phân tích vào Dashboard.`
        })
      ]),
      el('div', { className: 'part-card-actions' }, [
        el('button', {
          type: 'button',
          className: 'btn btn-secondary btn-start-exam',
          textContent: state.authUser
            ? isEn()
              ? 'Start Combined Mock →'
              : 'Thi Đề Tổng Hợp →'
            : modeAction,
          onClick: () => startExam('MIXED', prog.id)
        })
      ])
    ]);

    partsGrid.replaceChildren(...partCards, mixedCard);
  }
}

function buildPartBSvgDiagram(diagramType, lang = state.lang) {
  const en = lang === 'en';
  const wrap = svgEl('svg', {
    viewBox: '0 0 640 210',
    role: 'img',
    style: 'width:100%;max-width:620px;height:auto;display:block;margin-inline:auto;font-family:monospace;'
  });

  if (diagramType === 'undercut') {
    wrap.setAttribute(
      'aria-label',
      en ? 'Butt joint undercut depth measurement sketch on 10 mm plate' : 'Bản vẽ đo chiều sâu cháy cạnh (undercut) trên mối hàn giáp mối tấm dày 10 mm'
    );
    wrap.appendChild(svgEl('rect', { x: 20, y: 15, width: 600, height: 180, rx: 6, fill: '#f8fafc', stroke: '#cbd5e1' }));
    wrap.appendChild(
      svgEl('path', {
        d: 'M 70 80 L 235 80 L 245 96 L 260 80 L 260 155 L 70 155 Z',
        fill: '#94a3b8',
        stroke: '#334155',
        'stroke-width': 2
      })
    );
    wrap.appendChild(
      svgEl('rect', { x: 375, y: 80, width: 195, height: 75, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 })
    );
    wrap.appendChild(
      svgEl('path', { d: 'M 258 80 Q 318 46 377 80 L 365 155 Q 318 168 270 155 Z', fill: '#e2e8f0', stroke: '#1e3a8a', 'stroke-width': 2.5 })
    );
    wrap.appendChild(svgEl('line', { x1: 180, y1: 80, x2: 390, y2: 80, stroke: '#b91c1c', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
    wrap.appendChild(svgEl('line', { x1: 245, y1: 96, x2: 185, y2: 45, stroke: '#b91c1c', 'stroke-width': 2 }));
    wrap.appendChild(svgEl('circle', { cx: 245, cy: 96, r: 4, fill: '#b91c1c' }));
    wrap.appendChild(svgEl('text', { x: 40, y: 40, fill: '#b91c1c', 'font-size': 13, 'font-weight': 'bold' }, en ? 'UNDERCUT DEPTH: 1.2 mm' : 'UNDERCUT (CHÁY CẠNH): 1.2 mm'));
    wrap.appendChild(svgEl('text', { x: 40, y: 58, fill: '#334155', 'font-size': 12 }, en ? 'Base metal thickness (t): 10.0 mm' : 'Bề dày tấm cơ bản (t): 10.0 mm'));
    wrap.appendChild(svgEl('text', { x: 400, y: 45, fill: '#1e3a8a', 'font-size': 12, 'font-weight': 'bold' }, 'BOS 2017 Table: Max 1.0 mm'));
    wrap.appendChild(svgEl('text', { x: 75, y: 178, fill: '#475569', 'font-size': 12 }, en ? 'Unit: Metric (mm) · Gauge: Pit / Undercut Gauge' : 'Đơn vị đo: mm · Dụng cụ: Pit/Undercut Gauge'));
    return wrap;
  }

  if (diagramType === 'fillet') {
    wrap.setAttribute('aria-label', en ? 'T-joint fillet weld leg size and convexity diagram' : 'Bản vẽ kiểm tra kích thước chân hàn góc chữ T và độ lồi mối hàn');
    wrap.appendChild(svgEl('rect', { x: 20, y: 15, width: 600, height: 180, rx: 6, fill: '#f8fafc', stroke: '#cbd5e1' }));
    wrap.appendChild(svgEl('rect', { x: 80, y: 145, width: 470, height: 26, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 }));
    wrap.appendChild(svgEl('rect', { x: 255, y: 38, width: 28, height: 107, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 }));
    wrap.appendChild(svgEl('path', { d: 'M 283 78 Q 345 90 368 145 L 283 145 Z', fill: '#e2e8f0', stroke: '#1e3a8a', 'stroke-width': 2.5 }));
    wrap.appendChild(svgEl('line', { x1: 283, y1: 78, x2: 368, y2: 145, stroke: '#b45309', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
    wrap.appendChild(svgEl('text', { x: 375, y: 72, fill: '#1e3a8a', 'font-size': 13, 'font-weight': 'bold' }, en ? 'Vertical leg z1 = 6.0 mm · Horiz z2 = 8.0 mm' : 'Chân đứng z1 = 6.0 mm · Chân ngang z2 = 8.0 mm'));
    wrap.appendChild(svgEl('text', { x: 375, y: 94, fill: '#b45309', 'font-size': 12 }, en ? 'Theoretical throat a = 0.707 × min(z)' : 'Chiều cao họng lý thuyết a = 0.707 × min(z)'));
    wrap.appendChild(svgEl('text', { x: 375, y: 116, fill: '#334155', 'font-size': 12 }, en ? 'Tool: Fillet Weld Gauge (Metric mm)' : 'Đo bằng Fillet Weld Gauge (Hệ Metric mm)'));
    return wrap;
  }

  wrap.setAttribute('aria-label', en ? 'Guided bend specimen with convex surface discontinuity' : 'Bản vẽ kiểm tra mẫu thử uốn dẫn hướng (Guided Bend Test) với khuyết tật mở bề mặt');
  wrap.appendChild(svgEl('rect', { x: 20, y: 15, width: 600, height: 180, rx: 6, fill: '#f8fafc', stroke: '#cbd5e1' }));
  wrap.appendChild(
    svgEl('path', {
      d: 'M 185 160 L 185 95 A 135 100 0 0 1 455 95 L 455 160 L 420 160 L 420 98 A 100 70 0 0 0 220 98 L 220 160 Z',
      fill: '#94a3b8',
      stroke: '#334155',
      'stroke-width': 2.5
    })
  );
  wrap.appendChild(svgEl('line', { x1: 318, y1: 42, x2: 332, y2: 52, stroke: '#b91c1c', 'stroke-width': 3.5 }));
  wrap.appendChild(svgEl('text', { x: 42, y: 42, fill: '#b91c1c', 'font-size': 13, 'font-weight': 'bold' }, en ? 'Convex surface opening: 3.5 mm (BOS Limit: ≤ 3.0 mm)' : 'Vết nứt bề mặt lồi: 3.5 mm (Giới hạn BOS: ≤ 3.0 mm)'));
  wrap.appendChild(svgEl('text', { x: 42, y: 182, fill: '#334155', 'font-size': 12 }, en ? 'Note corner-crack exception unless slag or LOF causes the opening' : 'Lưu ý ngoại lệ vết nứt góc cạnh (Corner Cracks) trừ phi có xỉ/ngậm thấu'));
  return wrap;
}

function formatTimerClock(seconds) {
  const sec = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const rem = sec % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function clearExamTimer() {
  if (state.exam?.timerId) {
    window.clearInterval(state.exam.timerId);
    state.exam.timerId = null;
  }
}

function renderExamQuestion() {
  const ex = state.exam;
  if (!ex) return;
  const q = ex.questions[ex.currentIndex];
  const total = ex.questions.length;

  $('#q-counter').textContent = isEn() ? `Question ${ex.currentIndex + 1} / ${total}` : `Câu ${ex.currentIndex + 1} / ${total}`;
  $('#q-topic-tag').textContent = `${q.topic} (${q.weightPct}%)`;
  const flagBtn = $('#btn-flag-q');
  const isFlagged = ex.flagged.has(q.id);
  flagBtn.setAttribute('aria-pressed', isFlagged ? 'true' : 'false');
  flagBtn.textContent = isFlagged ? uiText(state.lang, 'btnFlagged') : uiText(state.lang, 'btnFlag');

  const diagramSlot = $('#q-diagram-slot');
  if (q.svgDiagram) {
    diagramSlot.hidden = false;
    diagramSlot.replaceChildren(buildPartBSvgDiagram(q.svgDiagram, state.lang));
  } else {
    diagramSlot.hidden = true;
    diagramSlot.replaceChildren();
  }

  const qVi = q.qVi || q.q;
  const qEn = q.qEn || q.q;
  $('#q-stem').replaceChildren(...renderBiNodes(qVi, qEn, state.lang));

  const optsList = $('#q-options-list');
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const optsVi = q.optsVi || q.opts;
  const optsEn = q.optsEn || q.opts;

  optsList.replaceChildren(
    ...optsVi.map((viOpt, optIdx) => {
      const enOpt = optsEn[optIdx] || viOpt;
      const prefix = `${letters[optIdx] || optIdx + 1}. `;
      const input = el('input', {
        type: 'radio',
        name: `exam-q-${q.id}`,
        value: String(optIdx),
        dataset: { examInput: 'true' },
        checked: ex.answers[q.id] === optIdx
      });
      input.addEventListener('change', () => {
        ex.answers[q.id] = optIdx;
        renderExamPalette();
        renderInstantFeedback();
      });

      let contentNode;
      if (state.lang === 'en') {
        contentNode = el('span', { lang: 'en', textContent: `${prefix}${enOpt}` });
      } else if (state.lang === 'vi' || viOpt === enOpt) {
        contentNode = el('span', { lang: 'vi', textContent: `${prefix}${viOpt}` });
      } else {
        contentNode = el('span', { className: 'bi-opt-wrap' }, [
          el('span', { lang: 'en', textContent: `${prefix}${enOpt}` }),
          el('span', { lang: 'vi', className: 'bi-opt-vi', textContent: viOpt })
        ]);
      }

      return el('label', { className: 'q-option-label' }, [input, contentNode]);
    })
  );

  const instantWrap = $('#instant-check-wrap');
  if (instantWrap) {
    instantWrap.hidden = !(ex.mode === 'PRACTICE' && ex.practiceKeys);
  }
  const instantChk = $('#chk-instant-feedback');
  if (instantChk) instantChk.checked = state.instantFeedback;
  renderInstantFeedback();

  $('#btn-prev-q').disabled = ex.currentIndex === 0;
  $('#btn-next-q').disabled = ex.currentIndex >= total - 1;
  renderExamPalette();
}

function renderInstantFeedback() {
  const box = $('#q-instant-feedback');
  const ex = state.exam;
  if (!box) return;
  if (!ex || ex.mode !== 'PRACTICE' || !ex.practiceKeys || !state.instantFeedback) {
    box.hidden = true;
    box.className = 'instant-feedback-box';
    box.replaceChildren();
    return;
  }
  const q = ex.questions[ex.currentIndex];
  const chosen = ex.answers[q.id];
  const key = ex.practiceKeys[q.id];
  if (!Number.isInteger(chosen) || !key) {
    box.hidden = true;
    box.className = 'instant-feedback-box';
    box.replaceChildren();
    return;
  }

  const letters = ['A', 'B', 'C', 'D', 'E'];
  const ok = chosen === key.ans;
  box.hidden = false;
  box.className = `instant-feedback-box ${ok ? 'is-ok' : 'is-bad'}`;
  const headline = ok
    ? isEn()
      ? `Correct (${letters[key.ans]})`
      : `Chính xác (${letters[key.ans]})`
    : isEn()
      ? `Incorrect — Correct answer: ${letters[key.ans]}`
      : `Chưa đúng — Đáp án chuẩn: ${letters[key.ans]}`;

  box.replaceChildren(
    el('strong', { textContent: headline }),
    el('div', {}, renderBiNodes(key.explain || '', key.explainEn || key.explain || '', state.lang)),
    key.ref ? el('span', { className: 'muted', textContent: `${isEn() ? 'Reference' : 'Quy chuẩn'}: ${key.ref}` }) : null
  );
}

function renderExamPalette() {
  const ex = state.exam;
  if (!ex) return;
  const answeredCount = Object.keys(ex.answers).length;
  $('#palette-answered-count').textContent = isEn()
    ? `${answeredCount}/${ex.questions.length} answered`
    : `${answeredCount}/${ex.questions.length} đã chọn`;

  const grid = $('#q-palette-grid');
  grid.replaceChildren(
    ...ex.questions.map((q, idx) => {
      const classes = ['palette-btn'];
      if (Number.isInteger(ex.answers[q.id])) classes.push('answered');
      if (ex.flagged.has(q.id)) classes.push('flagged');
      if (idx === ex.currentIndex) classes.push('current');

      const btn = el('button', {
        type: 'button',
        className: classes.join(' '),
        textContent: String(idx + 1),
        'aria-label': isEn()
          ? `Question ${idx + 1}${ex.flagged.has(q.id) ? ' (flagged)' : ''}`
          : `Câu ${idx + 1}${ex.flagged.has(q.id) ? ' (đã gắn cờ)' : ''}`
      });
      if (idx === ex.currentIndex) btn.setAttribute('aria-current', 'true');
      btn.addEventListener('click', () => {
        ex.currentIndex = idx;
        renderExamQuestion();
      });
      return btn;
    })
  );
}

async function startExam(part, programId = state.activeProgramId, modeOverride = null, optionsOverride = null) {
  if (!state.authUser) {
    state.pendingAction = { type: 'startExam', programId, part };
    const targetProg = state.programsById.get(programId);
    openAuthDialog('login', targetProg?.shortCode);
    return;
  }

  const mode = modeOverride || getSelectedExamMode();
  const questionCountRaw = optionsOverride?.questionCount ?? getSelectedExamLength();
  const questionCount = questionCountRaw === 'STANDARD' ? null : questionCountRaw;
  const focusMode = optionsOverride?.focusMode ?? getSelectedExamFocus();
  if (modeOverride) {
    const radio = $(`input[name="examMode"][value="${modeOverride}"]`);
    if (radio) radio.checked = true;
  }
  state.lastStartOptions = { questionCount: questionCountRaw, focusMode };

  try {
    const cameraReady = await ensureExamCamera();
    if (!cameraReady) return;
    const session = await api('/api/exams/start', {
      method: 'POST',
      body: JSON.stringify({ programId, part, mode, questionCount, focusMode })
    });

    clearExamTimer();
    const totalSec = (session.rule?.durationMinutes || 60) * 60;
    const tools = session.rule?.tools || ['calc'];
    state.lastResult = null;
    state.exam = {
      attemptId: session.attemptId,
      programId: session.programId,
      programTitle: session.programTitle,
      part: session.part,
      mode: session.mode,
      attemptNumber: session.attemptNumber,
      poolCount: session.poolCount || session.questions?.length || 0,
      drawCount: session.drawCount || session.questions?.length || 0,
      practiceKeys: session.practiceKeys || null,
      rule: session.rule,
      questions: session.questions,
      answers: {},
      flagged: new Set(),
      currentIndex: 0,
      totalSeconds: totalSec,
      remainingSeconds: totalSec,
      timerId: null
    };

    $('#exam-lobby').hidden = true;
    $('#exam-result').hidden = true;
    $('#exam-runner').hidden = false;
    resetProctorSession();
    attachCameraToPreviews(examCameraStream);
    addMonitorEvent(`Bắt đầu phiên thi ${session.programTitle} (${session.part})`);
    window.scrollTo({ top: 0, behavior: 'instant' });

    const modeBadge = isEn() ? session.mode : session.mode === 'INTERNAL' ? 'NỘI BỘ' : 'ÔN TẬP';
    const partLabel = session.part === 'MIXED' ? (isEn() ? 'COMBINED' : 'TỔNG HỢP') : `PART ${session.part}`;
    $('#runner-part-badge').textContent = `${session.programTitle} · ${partLabel} · ${modeBadge}`;
    $('#runner-title').textContent = isEn() ? session.rule?.titleEn || session.rule?.title : session.rule?.title;
    $('#runner-rule-note').textContent = formatRunnerRuleNote(
      session.rule,
      state.exam.poolCount,
      state.exam.drawCount,
      state.lang
    );

    $('#btn-open-bos').hidden = !tools.includes('bos');
    $('#btn-open-api').hidden = !tools.includes('api');

    const timerNode = $('#exam-timer');
    timerNode.textContent = formatTimerClock(state.exam.remainingSeconds);
    state.exam.timerId = window.setInterval(() => {
      if (!state.exam || state.exam.attentionPaused) return;
      state.exam.remainingSeconds -= 1;
      timerNode.textContent = formatTimerClock(state.exam.remainingSeconds);
      if (state.exam.remainingSeconds <= 0) {
        submitActiveExam();
      }
    }, 1000);

    renderExamQuestion();
    announce(isEn() ? `Started ${session.rule?.titleEn || 'Part ' + session.part}.` : `Đã mở đề thi ${session.rule?.title || 'Part ' + session.part}.`);
  } catch (err) {
    if (err.status === 401) {
      state.authUser = null;
      state.pendingAction = { type: 'startExam', programId, part };
      renderAuthChrome();
      openAuthDialog('login', getActiveProgram()?.shortCode);
      return;
    }
    const alertBox = $('#exam-lobby-alert');
    if (alertBox) {
      alertBox.hidden = false;
      alertBox.textContent = err.message;
    }
    announce(err.message, true);
  }
}

async function submitActiveExam() {
  const ex = state.exam;
  if (!ex) return;

  const finishBtn = $('#btn-finish-exam');
  if (finishBtn) finishBtn.disabled = true;

  const elapsed = Math.max(1, ex.totalSeconds - ex.remainingSeconds);
  clearExamTimer();

  try {
    const result = await api('/api/exams/submit', {
      method: 'POST',
      body: JSON.stringify({
        attemptId: ex.attemptId,
        answers: ex.answers,
        durationSeconds: elapsed
      })
    });

    const proctorReport = {
      stats: { ...proctorStats },
      events: [...examMonitorEvents]
    };
    state.exam = null;
    stopExamCamera();
    state.lastResult = { ...result, proctorReport };
    if (result.profile) {
      state.profile = result.profile;
      if (result.programId) state.activeProgramId = result.programId;
      renderAuthChrome();
    }
    renderExamResult(result);
    refreshSidebarCounter();
    announce(isEn() ? `Graded Part ${result.part}: ${result.scorePct}%.` : `Đã chấm điểm ${result.programTitle || ''} Part ${result.part}: ${result.scorePct}%.`);
  } catch (err) {
    announce(err.message, true);
  } finally {
    if (finishBtn) finishBtn.disabled = false;
  }
}

function buildTopicBarNodes(topicBreakdown = []) {
  const weightWord = isEn() ? 'Weight' : 'Tỷ trọng';
  return topicBreakdown.map((t) => {
    const ratio = t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0;
    return el('div', { className: 'topic-bar-row' }, [
      el('div', { className: 'topic-bar-meta' }, [
        el('span', { textContent: `${t.topic} (${weightWord} ${t.weightPct}%)` }),
        el('strong', { className: 'tabular', textContent: `${t.correct}/${t.total} (${ratio}%)` })
      ]),
      el('div', { className: 'topic-track' }, [
        el('div', { className: 'topic-fill', style: `width: ${ratio}%` })
      ])
    ]);
  });
}

function buildReviewNodes(review = []) {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  return review.map((item, idx) => {
    const optsVi = item.optsVi || item.opts || [];
    const optsEn = item.optsEn || item.opts || [];

    const formatChoice = (optIndex) => {
      if (optIndex === null || optIndex === undefined || !optsVi[optIndex]) {
        return isEn() ? 'Not answered' : 'Không trả lời';
      }
      const l = letters[optIndex] || optIndex + 1;
      const viStr = `${l}. ${optsVi[optIndex]}`;
      const enStr = `${l}. ${optsEn[optIndex] || optsVi[optIndex]}`;
      return state.lang === 'en' ? enStr : state.lang === 'bi' && viStr !== enStr ? `${enStr} (${optsVi[optIndex]})` : viStr;
    };

    const chosenLabel = isEn() ? 'Selected: ' : 'Bạn chọn: ';
    const rightLabel = isEn() ? 'Correct answer: ' : 'Đáp án đúng: ';
    const expLabel = isEn() ? 'Explanation: ' : 'Giải thích: ';
    const qPrefix = isEn() ? 'Question' : 'Câu';

    return el('article', { className: `review-item ${item.isCorrect ? 'ok' : 'bad'}` }, [
      el('div', { className: 'panel-head-inline' }, [
        el('strong', { textContent: `${qPrefix} ${idx + 1} (${item.id}) — ${item.topic}` }),
        el('span', {
          className: `pill ${item.isCorrect ? 'pill-success' : 'pill-danger'}`,
          textContent: item.isCorrect ? (isEn() ? 'Correct' : 'Đúng') : isEn() ? 'Incorrect' : 'Sai'
        })
      ]),
      el('p', {}, renderBiNodes(item.qVi || item.q, item.qEn || item.q, state.lang)),
      el('p', { textContent: `${chosenLabel}${formatChoice(item.chosen)}` }),
      !item.isCorrect ? el('p', { textContent: `${rightLabel}${formatChoice(item.correctAns)}` }) : null,
      el('div', { className: 'muted' }, [
        el('strong', { textContent: expLabel }),
        ...renderBiNodes(item.expVi || item.exp, item.expEn || item.exp, state.lang)
      ]),
      el('p', { className: 'mono-id muted', textContent: `${isEn() ? 'Reference' : 'Tham chiếu'}: ${item.ref}` })
    ]);
  });
}

function renderExamResult(res) {
  $('#exam-lobby').hidden = true;
  $('#exam-runner').hidden = true;
  $('#exam-result').hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });

  const prog = state.programsById.get(res.programId) || getActiveProgram();
  const passThreshold = res.passingPct || prog?.passingPct || 72;
  const assocThreshold = prog?.associatePct || 60;

  const pill = $('#result-status-pill');
  pill.className = 'pill';
  if (res.status === 'PASSED') {
    pill.classList.add('pill-success');
    pill.textContent = isEn() ? `PASSED ${res.programTitle || 'CWI'} (≥ ${passThreshold}%)` : `ĐẠT CHUẨN ${res.programTitle || 'CWI'} (≥ ${passThreshold}%)`;
  } else if (res.cawiQualifiedPart) {
    pill.classList.add('pill-accent');
    pill.textContent = isEn() ? `FOUNDATION TIER (${assocThreshold}%–${passThreshold - 1}%)` : `MỨC CƠ BẢN (${assocThreshold}%–${passThreshold - 1}%)`;
  } else {
    pill.classList.add('pill-danger');
    pill.textContent = isEn() ? `NOT PASSED (< ${passThreshold}%)` : `CHƯA ĐẠT (< ${passThreshold}%)`;
  }

  const modeWord = isEn() ? (res.mode === 'INTERNAL' ? 'Internal' : 'Practice') : res.mode === 'INTERNAL' ? 'Nội bộ' : 'Ôn tập';
  const resPartText = res.part === 'MIXED' ? (isEn() ? 'Combined Mock' : 'Đề Tổng Hợp') : `Part ${res.part}`;
  $('#result-title').textContent = isEn()
    ? `${res.programTitle || 'CWI'} — ${resPartText} Results (${modeWord})`
    : `${res.programTitle || 'CWI'} — Kết Quả ${resPartText} (${modeWord})`;
  $('#result-subtitle').textContent = isEn()
    ? res.mode === 'INTERNAL'
      ? 'Score recorded to Analytics Dashboard and certification progress.'
      : 'Practice attempt recorded on Analytics Dashboard without altering qualification status.'
    : res.mode === 'INTERNAL'
      ? 'Kết quả đã được ghi nhận vào Dashboard đánh giá năng lực và tiến độ cấp chứng nhận nội bộ.'
      : 'Bài ôn tập nhanh dùng để tự kiểm tra kiến thức và thống kê trên Dashboard.';

  $('#result-pct').textContent = `${res.scorePct}%`;
  $('#result-raw').textContent = isEn()
    ? `${res.scoreCorrect} / ${res.scoreTotal} correct (Attempt #${res.attemptNumber})`
    : `${res.scoreCorrect} / ${res.scoreTotal} câu đúng (Lần #${res.attemptNumber})`;

  const evalSummary = $('#result-eval-summary');
  if (evalSummary && res.evaluation) {
    evalSummary.replaceChildren(...renderBiNodes(res.evaluation.summary, res.evaluation.summaryEn, state.lang));
  }

  const issueBtn = $('#btn-result-issue-cert');
  if (issueBtn) {
    const prof = state.profile;
    const canIssue = Boolean(prof?.gates?.canIssueCwi || prof?.gates?.canIssueCawi || prof?.certificate);
    issueBtn.hidden = !canIssue;
    if (prof?.certificate) issueBtn.textContent = isEn() ? `View ${prog?.shortCode || ''} Certificate` : `Xem Chứng Nhận ${prog?.shortCode || ''}`;
    else if (prof?.gates?.canIssueCwi) issueBtn.textContent = isEn() ? `Issue ${prog?.shortCode || ''} Certificate` : `Cấp Chứng Nhận ${prog?.shortCode || 'CWI'} Ngay!`;
    else if (prof?.gates?.canIssueCawi) issueBtn.textContent = isEn() ? 'Issue Foundation Certificate' : 'Cấp Chứng Nhận Cơ Bản';
  }

  const proctorCard = $('#result-proctor-card');
  if (proctorCard) {
    const report = res.proctorReport;
    if (report) {
      const s = report.stats || { tabSwitches: 0, cameraDrops: 0, copyAttempts: 0 };
      const totalWarn = (s.tabSwitches || 0) + (s.cameraDrops || 0) + (s.copyAttempts || 0);
      proctorCard.hidden = false;
      $('#result-proctor-summary').textContent = `Rời tab/cửa sổ: ${s.tabSwitches} lần · Ngắt camera: ${s.cameraDrops} lần · Sao chép bị chặn: ${s.copyAttempts} lần.`;
      const badge = $('#result-proctor-badge');
      if (badge) {
        badge.className = totalWarn === 0 ? 'pill pill-success' : 'pill pill-accent';
        badge.textContent = totalWarn === 0 ? 'Hợp lệ · 0 cảnh báo' : `Cần xem lại · ${totalWarn} cảnh báo`;
      }
      const logEl = $('#result-proctor-log');
      if (logEl) {
        logEl.replaceChildren(...(report.events || []).map((line) => el('li', { textContent: line })));
      }
    } else {
      proctorCard.hidden = true;
    }
  }

  $('#result-topic-bars').replaceChildren(...buildTopicBarNodes(res.topicBreakdown));
  $('#result-review-list').replaceChildren(...buildReviewNodes(res.review));
}

/* ==================== PERFORMANCE & ANALYTICS DASHBOARD (V7 BENTO) ==================== */

async function refreshSidebarCounter() {
  try {
    const data = await api('/api/analytics');
    const badge = $('#sidebar-attempts-badge');
    if (badge) badge.textContent = String(data.summary?.totalAttempts ?? 0);
  } catch {
    // Non-critical background sync
  }
}

function renderPartBarChartSvg(container, partPerformance, activeParts = null) {
  const rows = activeParts
    ? partPerformance.filter((p) => activeParts.includes(p.part))
    : partPerformance;

  const svg = svgEl('svg', {
    viewBox: '0 0 540 220',
    role: 'img',
    'aria-label': isEn() ? 'Average vs Peak Score by Exam Part' : 'Biểu đồ so sánh điểm trung bình và điểm cao nhất theo từng phần thi',
    style: 'width:100%;max-width:540px;height:auto;display:block;'
  });

  const baseY = 178;
  const chartH = 136;
  const passY = baseY - (72 / 100) * chartH;

  for (const pct of [0, 25, 50, 100]) {
    const y = baseY - (pct / 100) * chartH;
    svg.appendChild(svgEl('line', { x1: 42, y1: y, x2: 520, y2: y, stroke: 'currentColor', 'stroke-opacity': 0.14, 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: 8, y: y + 4, fill: 'currentColor', 'fill-opacity': 0.55, 'font-size': 10, 'font-family': 'monospace' }, `${pct}%`));
  }

  svg.appendChild(svgEl('line', { x1: 42, y1: passY, x2: 520, y2: passY, stroke: '#f59e0b', 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }));
  svg.appendChild(svgEl('text', { x: 446, y: passY - 6, fill: '#f59e0b', 'font-size': 10, 'font-weight': 'bold' }, isEn() ? '72% Pass' : 'Chuẩn 72%'));

  const groupX = rows.length === 2 ? [175, 365] : [95, 255, 415];
  rows.forEach((p, idx) => {
    const cx = groupX[idx] ?? 95 + idx * 160;
    const avgVal = p.attemptsCount > 0 ? p.avgScorePct : 0;
    const bestVal = p.attemptsCount > 0 ? p.bestScorePct : 0;
    const avgH = Math.max(4, (avgVal / 100) * chartH);
    const bestH = Math.max(4, (bestVal / 100) * chartH);

    svg.appendChild(svgEl('rect', { x: cx + 8, y: baseY - bestH, width: 34, height: bestH, rx: 6, fill: '#94a3b8', 'fill-opacity': 0.28 }));
    const avgFill = p.attemptsCount === 0 ? '#64748b' : avgVal >= 72 ? '#3b82f6' : '#f59e0b';
    svg.appendChild(svgEl('rect', { x: cx - 32, y: baseY - avgH, width: 36, height: avgH, rx: 7, fill: avgFill }));

    svg.appendChild(svgEl('text', { x: cx - 14, y: baseY - avgH - 7, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 11, 'font-weight': 'bold' }, `${avgVal}%`));
    svg.appendChild(svgEl('text', { x: cx + 25, y: baseY - bestH - 7, 'text-anchor': 'middle', fill: 'currentColor', 'fill-opacity': 0.65, 'font-size': 10 }, `${bestVal}%`));
    svg.appendChild(svgEl('text', { x: cx + 4, y: 202, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 12, 'font-weight': 'bold' }, `Part ${p.part} (${p.attemptsCount})`));
  });

  container.replaceChildren(svg);
}

function renderReadinessGaugeSvg(container, readinessPct) {
  const pct = Math.max(0, Math.min(100, Number(readinessPct) || 0));
  const arcLen = Math.PI * 92;
  const fillLen = (pct / 100) * arcLen;
  const strokeColor = pct >= 72 ? '#22c55e' : pct >= 60 ? '#f59e0b' : '#3b82f6';

  const svg = svgEl('svg', {
    viewBox: '0 0 240 142',
    role: 'img',
    'aria-label': isEn() ? `Overall Readiness Index ${pct}%` : `Đồng hồ chỉ số sẵn sàng đạt ${pct}%`,
    style: 'width:100%;max-width:260px;height:auto;display:block;'
  });

  svg.appendChild(svgEl('path', { d: 'M 28 118 A 92 92 0 0 1 212 118', fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.16, 'stroke-width': 18, 'stroke-linecap': 'round' }));
  svg.appendChild(svgEl('path', { d: 'M 28 118 A 92 92 0 0 1 212 118', fill: 'none', stroke: strokeColor, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-dasharray': `${fillLen.toFixed(1)} ${arcLen.toFixed(1)}` }));
  svg.appendChild(svgEl('text', { x: 120, y: 100, 'text-anchor': 'middle', fill: 'currentColor', 'font-size': 30, 'font-weight': 'bold', 'font-family': 'monospace' }, `${pct}%`));
  svg.appendChild(
    svgEl(
      'text',
      { x: 120, y: 122, 'text-anchor': 'middle', fill: 'currentColor', 'fill-opacity': 0.65, 'font-size': 10, 'font-weight': 'bold' },
      isEn() ? 'OVERALL READINESS INDEX' : 'CHỈ SỐ NĂNG LỰC TỔNG HỢP'
    )
  );

  container.replaceChildren(svg);
}

function renderTopicCompetencyMatrix() {
  const data = state.analytics;
  if (!data) return;

  const matrix = $('#dash-topic-matrix');
  const filterPart = state.dashTopicFilter;
  const rows = (data.topicCompetency || []).filter((t) => filterPart === 'ALL' || t.part === filterPart);

  if (rows.length === 0) {
    matrix.replaceChildren(
      el('p', { className: 'muted', textContent: isEn() ? 'No exam submissions recorded for this part yet.' : 'Chưa có dữ liệu làm bài cho phần thi này.' })
    );
    return;
  }

  matrix.replaceChildren(
    ...rows.map((t) => {
      const progressCls = t.accuracyPct >= 72 ? 'comp-progress good' : 'comp-progress warn';
      const pillCls = t.accuracyPct >= 85 ? 'pill pill-success' : t.accuracyPct >= 72 ? 'pill' : 'pill pill-accent';
      const progBadge = state.programsById.get(t.programId)?.shortCode || '';
      const lvlLabel = pickText(t.level, t.levelEn, state.lang);
      const prog = el('progress', { className: progressCls, max: '100', value: String(t.accuracyPct), 'aria-label': `${t.topic}: ${t.accuracyPct}%` });
      return el('div', { className: 'competency-row' }, [
        el('div', { className: 'competency-head' }, [
          el('strong', { textContent: `${progBadge ? `[${progBadge} · P${t.part}]` : `[Part ${t.part}]`} ${t.topic}` }),
          el('div', { className: 'form-actions' }, [
            el('span', { className: 'tabular muted', textContent: `${t.totalCorrect}/${t.totalAnswered} (${t.accuracyPct}%)` }),
            el('span', { className: pillCls, textContent: lvlLabel })
          ])
        ]),
        prog
      ]);
    })
  );
}

function renderAttemptEvalBody(detail) {
  const metaEl = $('#attempt-eval-meta');
  const bodyEl = $('#attempt-eval-body');
  if (!metaEl || !bodyEl || !detail) return;

  $('#attempt-eval-title').textContent = isEn()
    ? `${detail.programTitle || ''} Part ${detail.part} Evaluation — ${detail.fullName}`
    : `Đánh Giá ${detail.programTitle || ''} Part ${detail.part} — ${detail.fullName}`;
  metaEl.textContent = isEn()
    ? `Dept: ${detail.department} · Score: ${detail.scorePct}% (${detail.scoreCorrect}/${detail.scoreTotal}) · Duration: ${formatDurationCompact(detail.durationSeconds)} · ${formatDateVi(detail.submittedAt)}`
    : `Bộ phận: ${detail.department} · Điểm: ${detail.scorePct}% (${detail.scoreCorrect}/${detail.scoreTotal}) · Thời gian: ${formatDurationCompact(detail.durationSeconds)} · ${formatDateVi(detail.submittedAt)}`;

  const pillCls =
    detail.evaluation?.tone === 'success'
      ? 'pill pill-success'
      : detail.evaluation?.tone === 'accent'
        ? 'pill pill-accent'
        : 'pill pill-danger';

  bodyEl.replaceChildren(
    el('div', { className: 'eval-callout' }, [
      el('div', { className: 'panel-head-inline' }, [
        el('strong', { textContent: isEn() ? 'Competency Remarks' : 'Nhận xét đánh giá năng lực' }),
        el('span', {
          className: pillCls,
          textContent: pickText(detail.evaluation?.gradeLabel || detail.status, detail.evaluation?.gradeLabelEn || detail.status, state.lang)
        })
      ]),
      el('p', { className: 'muted' }, renderBiNodes(detail.evaluation?.summary || '', detail.evaluation?.summaryEn || '', state.lang))
    ]),
    el('h3', { textContent: isEn() ? 'BOK Topic Breakdown' : 'Phân tích theo chuyên đề BOK' }),
    el('div', { className: 'topic-bars' }, buildTopicBarNodes(detail.topicBreakdown || [])),
    el('h3', { textContent: isEn() ? 'Question-by-Question Review' : 'Chi tiết đáp án từng câu' }),
    el('div', { className: 'review-list' }, buildReviewNodes(detail.review || []))
  );
}

async function openAttemptEvaluationDialog(attemptId) {
  const dialog = $('#attempt-eval-dialog');
  if (!dialog) return;

  try {
    const detail = await api(`/api/attempts/${encodeURIComponent(attemptId)}`);
    state.lastEvalDetail = detail;
    renderAttemptEvalBody(detail);
    dialog.showModal();
  } catch (err) {
    announce(err.message, true);
  }
}

function renderDashboard(data) {
  state.analytics = data;
  const s = data.summary;
  const selectedDashProg = $('#dash-program-filter')?.value || '';
  const selectedProgDef = selectedDashProg ? state.programsById.get(selectedDashProg) : null;

  $('#kpi-total-attempts').textContent = String(s.totalAttempts);
  $('#kpi-attempts-split').textContent = isEn()
    ? `${s.internalAttempts} internal · ${s.practiceAttempts} practice`
    : `${s.internalAttempts} nội bộ · ${s.practiceAttempts} ôn tập`;
  $('#kpi-pass-rate').textContent = `${s.passRatePct}%`;
  $('#kpi-pass-split').textContent = isEn()
    ? `${s.passedAttempts} / ${s.totalAttempts} passed`
    : `${s.passedAttempts} / ${s.totalAttempts} bài đạt`;
  $('#kpi-avg-score').textContent = `${s.avgScorePct}%`;
  $('#kpi-avg-duration').textContent = isEn()
    ? `Avg time: ${formatDurationCompact(s.avgDurationSeconds)}`
    : `TB thời gian: ${formatDurationCompact(s.avgDurationSeconds)}`;
  $('#kpi-total-certs').textContent = String(s.totalCertificates);
  $('#kpi-certs-split').textContent = isEn()
    ? `${s.cwiCertificates} full · ${s.cawiCertificates} foundation`
    : `${s.cwiCertificates} chính · ${s.cawiCertificates} cơ bản`;
  $('#dash-participants-pill').textContent = isEn() ? `${s.activeParticipants} candidates` : `${s.activeParticipants} thí sinh`;

  const sbBadge = $('#sidebar-attempts-badge');
  if (sbBadge && !selectedDashProg) sbBadge.textContent = String(s.totalAttempts);

  const breakdownWrap = $('#dash-program-breakdown');
  if (breakdownWrap) {
    breakdownWrap.replaceChildren(
      ...(data.programBreakdown || []).map((pb) => {
        const isCurrent = selectedDashProg === pb.programId;
        const unitLabel = isEn() ? 'runs' : 'lượt';
        const passLbl = isEn() ? 'Pass' : 'Đạt';
        const avgLbl = isEn() ? 'Avg' : 'TB';
        return el(
          'button',
          {
            type: 'button',
            className: `prog-chip-card${isCurrent ? ' active' : ''}`,
            'aria-pressed': isCurrent ? 'true' : 'false',
            onClick: () => {
              const sel = $('#dash-program-filter');
              if (sel) {
                sel.value = isCurrent ? '' : pb.programId;
                loadDashboard();
              }
            }
          },
          [
            el('div', { className: 'prog-chip-top' }, [
              el('strong', { textContent: pb.shortCode }),
              el('span', { className: `pill ${pb.attemptsCount > 0 && pb.passRatePct >= 70 ? 'pill-success' : ''}`, textContent: `${pb.attemptsCount} ${unitLabel}` })
            ]),
            el('div', { className: 'prog-chip-meta tabular' }, [
              el('span', { textContent: `${passLbl}: ${pb.passRatePct}%` }),
              el('span', { textContent: `${avgLbl}: ${pb.avgScorePct}%` })
            ])
          ]
        );
      })
    );
  }

  const activeParts = selectedProgDef ? selectedProgDef.parts.map((x) => x.part) : null;
  renderPartBarChartSvg($('#dash-part-chart'), data.partPerformance || [], activeParts);

  const visibleParts = activeParts
    ? (data.partPerformance || []).filter((p) => activeParts.includes(p.part))
    : data.partPerformance || [];
  $('#dash-part-summary-dl').replaceChildren(
    ...visibleParts.map((p) =>
      el('div', {}, [
        el('dt', { textContent: p.label }),
        el('dd', {
          className: 'tabular',
          textContent:
            p.attemptsCount > 0
              ? isEn()
                ? `Avg ${p.avgScorePct}% · Peak ${p.bestScorePct}%`
                : `TB ${p.avgScorePct}% · Đỉnh ${p.bestScorePct}%`
              : isEn()
                ? 'No attempts'
                : 'Chưa có bài'
        })
      ])
    )
  );

  renderReadinessGaugeSvg($('#dash-readiness-gauge'), data.overallEvaluation?.readinessPct ?? 0);
  $('#dash-eval-grade').textContent = pickText(
    data.overallEvaluation?.readinessGrade || 'Chưa có dữ liệu',
    data.overallEvaluation?.readinessGradeEn || 'No data yet',
    state.lang
  );
  $('#dash-eval-recommendation').replaceChildren(
    ...renderBiNodes(data.overallEvaluation?.recommendation || '', data.overallEvaluation?.recommendationEn || '', state.lang)
  );

  const strList = $('#dash-strengths-list');
  const weakList = $('#dash-weaknesses-list');
  strList.replaceChildren(
    ...(data.strengths?.length
      ? data.strengths.map((x) => el('li', { textContent: `[Part ${x.part}] ${x.topic}: ${x.accuracyPct}%` }))
      : [el('li', { className: 'muted', textContent: isEn() ? 'No topics ≥ 72% yet' : 'Chưa có chuyên đề đạt ≥ 72%' })])
  );
  weakList.replaceChildren(
    ...(data.weaknesses?.length
      ? data.weaknesses.map((x) => el('li', { textContent: `[Part ${x.part}] ${x.topic}: ${x.accuracyPct}%` }))
      : [el('li', { className: 'muted', textContent: isEn() ? 'No topics below 72% benchmark' : 'Không có chuyên đề dưới chuẩn 72%' })])
  );

  renderTopicCompetencyMatrix();

  const deptList = $('#dash-dept-list');
  deptList.replaceChildren(
    ...(data.departmentPerformance?.length
      ? data.departmentPerformance.map((d) =>
          el('div', { className: 'dept-card' }, [
            el('div', {}, [
              el('strong', { textContent: d.department }),
              el('div', {
                className: 'muted tabular',
                textContent: isEn() ? `${d.attemptsCount} runs · ${d.passRatePct}% pass` : `${d.attemptsCount} lượt · Đạt ${d.passRatePct}%`
              })
            ]),
            el('span', { className: `pill ${d.avgScorePct >= 72 ? 'pill-success' : 'pill-accent'} tabular`, textContent: `${isEn() ? 'Avg' : 'TB'} ${d.avgScorePct}%` })
          ])
        )
      : [el('p', { className: 'muted', textContent: isEn() ? 'No department submissions recorded yet.' : 'Chưa có lượt nộp bài theo đơn vị.' })])
  );

  const tbody = $('#attempts-tbody');
  const attempts = data.recentAttempts || [];
  if (attempts.length === 0) {
    tbody.replaceChildren(
      el('tr', {}, [
        el('td', {
          colspan: '8',
          className: 'muted',
          textContent: isEn() ? 'No completed exam attempts match the active filter.' : 'Chưa có lượt test bài hoàn tất theo bộ lọc hiện tại.'
        })
      ])
    );
    return;
  }

  tbody.replaceChildren(
    ...attempts.map((a) => {
      const inspectBtn = el('button', {
        type: 'button',
        className: 'btn btn-secondary',
        style: 'min-block-size:36px;padding:0.3rem 0.65rem;font-size:0.8rem;',
        textContent: isEn() ? 'View Review' : 'Xem đánh giá',
        onClick: () => openAttemptEvaluationDialog(a.attemptId)
      });
      const badgeCls =
        a.evaluation?.tone === 'success'
          ? 'pill pill-success'
          : a.evaluation?.tone === 'accent'
            ? 'pill pill-accent'
            : 'pill pill-danger';

      return el('tr', {}, [
        el('th', { scope: 'row' }, [
          el('div', { textContent: a.fullName }),
          el('div', { className: 'muted', style: 'font-weight:400;font-size:0.75rem;', textContent: a.department })
        ]),
        el('td', { dataset: { label: uiText(state.lang, 'thProgram') } }, [
          el('span', { className: 'pill pill-accent', textContent: a.programTitle || 'AWS CWI' })
        ]),
        el('td', { dataset: { label: uiText(state.lang, 'thPart') }, textContent: `Part ${a.part} (#${a.attemptNumber})` }),
        el('td', { dataset: { label: uiText(state.lang, 'thMode') }, textContent: isEn() ? (a.mode === 'INTERNAL' ? 'Internal' : 'Practice') : a.mode === 'INTERNAL' ? 'Nội bộ' : 'Ôn tập' }),
        el('td', { dataset: { label: uiText(state.lang, 'thScore') }, className: 'tabular', textContent: `${a.scorePct}% (${a.scoreCorrect}/${a.scoreTotal})` }),
        el('td', { dataset: { label: uiText(state.lang, 'thDuration') }, className: 'tabular', textContent: formatDurationCompact(a.durationSeconds) }),
        el('td', { dataset: { label: uiText(state.lang, 'thEval') } }, [
          el('span', { className: badgeCls, textContent: pickText(a.evaluation?.gradeLabel || a.status, a.evaluation?.gradeLabelEn || a.status, state.lang) })
        ]),
        el('td', { dataset: { label: uiText(state.lang, 'thDetails') } }, [inspectBtn])
      ]);
    })
  );
}

async function loadDashboard() {
  const programId = $('#dash-program-filter')?.value || '';
  const scope = $('#dash-scope-filter')?.value || 'ALL';
  const part = $('#dash-part-filter')?.value || '';
  const params = new URLSearchParams();
  if (programId) params.set('programId', programId);
  if (part) params.set('part', part);
  if (scope === 'MINE' && state.authUser) {
    params.set('mine', '1');
  }
  try {
    const data = await api(`/api/analytics?${params.toString()}`);
    renderDashboard(data);
  } catch (err) {
    announce(`Analytics error: ${err.message}`, true);
  }
}

/* ==================== DEDICATED DOCUMENT LIBRARY ==================== */

function openPdfViewer(pdf) {
  const dialog = $('#pdf-viewer-dialog');
  const frame = $('#pdf-viewer-frame');
  if (!dialog || !frame) return;
  $('#pdf-viewer-title').textContent = pickText(pdf.title, pdf.titleEn, state.lang);
  $('#pdf-viewer-meta').textContent = `${pdf.fileName} · ${pickText(pdf.pages, pdf.pagesEn, state.lang)} · ${pdf.sizeLabel}`;
  const dlLink = $('#pdf-viewer-download');
  if (dlLink) dlLink.href = pdf.downloadUrl;
  frame.src = pdf.url;
  dialog.showModal();
}

function renderLibraryModules() {
  const lib = state.library;
  if (!lib) return;

  const q = state.docQuery.trim().toLowerCase();
  const cat = state.docCategory;

  const filteredModules = (lib.modules || []).filter((m) => cat === 'ALL' || m.id === cat);
  const cards = [];

  for (const mod of filteredModules) {
    for (const sec of mod.sections || []) {
      const itemsVi = sec.items || [];
      const itemsEn = sec.itemsEn || itemsVi;
      const headVi = sec.heading || '';
      const headEn = sec.headingEn || headVi;
      const catLabel = pickText(mod.category, mod.categoryEn, state.lang);

      const indices = [];
      for (let i = 0; i < Math.max(itemsVi.length, itemsEn.length); i += 1) {
        const v = (itemsVi[i] || '').toLowerCase();
        const e = (itemsEn[i] || '').toLowerCase();
        const hMatch = headVi.toLowerCase().includes(q) || headEn.toLowerCase().includes(q);
        const mMatch = (mod.title || '').toLowerCase().includes(q) || (mod.titleEn || '').toLowerCase().includes(q);
        if (!q || v.includes(q) || e.includes(q) || hMatch || mMatch) {
          indices.push(i);
        }
      }
      if (q && indices.length === 0) continue;

      const partJump = mod.id.startsWith('part-') ? mod.id.split('-')[1].toUpperCase() : null;
      cards.push(
        el('article', { className: 'doc-section-card' }, [
          el('div', { className: 'panel-head-inline' }, [
            el('div', {}, [
              el('span', { className: 'pill pill-accent', textContent: catLabel }),
              el('h4', { style: 'margin-top:0.35rem;' }, renderBiNodes(headVi, headEn, state.lang))
            ]),
            partJump
              ? el('button', {
                  type: 'button',
                  className: 'btn btn-secondary',
                  style: 'min-block-size:36px;padding:0.25rem 0.7rem;font-size:0.8rem;',
                  textContent: isEn() ? `Practice AWS Part ${partJump}` : `Thi thử AWS Part ${partJump}`,
                  onClick: async () => {
                    await selectProgram('AWS_CWI');
                    switchTab('panel-exam');
                    await startExam(partJump, 'AWS_CWI');
                  }
                })
              : null
          ]),
          el(
            'ul',
            {},
            indices.map((idx) => el('li', {}, renderBiNodes(itemsVi[idx] || itemsEn[idx], itemsEn[idx] || itemsVi[idx], state.lang)))
          )
        ])
      );
    }
  }

  const listWrap = $('#doc-modules-list');
  if (cards.length === 0) {
    listWrap.replaceChildren(
      el('p', {
        className: 'muted',
        textContent: isEn()
          ? `No reference entries matching "${state.docQuery}".`
          : `Không tìm thấy mục tài liệu nào chứa từ khóa "${state.docQuery}".`
      })
    );
  } else {
    listWrap.replaceChildren(...cards);
  }
}

function renderLibraryPdfCards() {
  const pdfGrid = $('#doc-pdfs-grid');
  if (!pdfGrid || !state.library) return;

  const q = state.docQuery.trim().toLowerCase();
  const filteredPdfs = (state.library.pdfs || []).filter((pdf) => {
    if (state.docPdfGroup !== 'ALL' && pdf.group !== state.docPdfGroup) return false;
    if (!q) return true;
    const hay = `${pdf.part} ${pdf.title} ${pdf.titleEn || ''} ${pdf.description} ${pdf.descriptionEn || ''} ${pdf.fileName}`.toLowerCase();
    return hay.includes(q);
  });

  if (filteredPdfs.length === 0) {
    pdfGrid.replaceChildren(
      el('p', {
        className: 'muted',
        textContent: isEn()
          ? `No PDF documents matching filter "${state.docQuery || state.docPdfGroup}".`
          : `Không tìm thấy file PDF phù hợp "${state.docQuery || state.docPdfGroup}".`
      })
    );
    return;
  }

  pdfGrid.replaceChildren(
    ...filteredPdfs.map((pdf) =>
      el('article', { className: 'glass-card pdf-card' }, [
        el('div', { className: 'pdf-card-head' }, [
          el('span', { className: 'pill pill-accent', textContent: pdf.part }),
          el('span', { className: 'pdf-meta-right tabular', textContent: `${pickText(pdf.pages, pdf.pagesEn, state.lang)} · ${pdf.sizeLabel}` })
        ]),
        el('h3', { textContent: pickText(pdf.title, pdf.titleEn, state.lang) }),
        el('p', { className: 'muted' }, renderBiNodes(pdf.description, pdf.descriptionEn, state.lang)),
        el('div', { className: 'pdf-card-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            textContent: isEn() ? 'Read PDF' : 'Đọc PDF',
            disabled: !pdf.available,
            onClick: () => openPdfViewer(pdf)
          }),
          el('a', {
            href: pdf.url,
            target: '_blank',
            rel: 'noopener',
            className: 'btn btn-secondary',
            textContent: isEn() ? 'New Tab' : 'Mở tab mới'
          }),
          el('a', {
            href: pdf.downloadUrl,
            download: pdf.fileName,
            className: 'btn btn-ghost',
            textContent: isEn() ? 'Download' : 'Tải về'
          })
        ])
      ])
    )
  );
}

async function loadLibrary() {
  if (!state.library) {
    try {
      state.library = await api('/api/library');
    } catch (err) {
      announce(`Library error: ${err.message}`, true);
      return;
    }
  }

  const driveBanner = $('#doc-drive-banner');
  const dl = state.library.driveLibrary;
  if (driveBanner && dl) {
    driveBanner.replaceChildren(
      el('div', { className: 'drive-banner-head' }, [
        el('div', {}, [
          el('p', { className: 'eyebrow', textContent: isEn() ? 'LINKED GOOGLE DRIVE REPOSITORY' : 'KHO TÀI LIỆU GOOGLE DRIVE ĐÃ ĐỒNG BỘ' }),
          el('h3', { textContent: pickText(dl.titleVi, dl.titleEn, state.lang), style: 'margin:0.2rem 0 0.35rem;' }),
          el('p', { className: 'muted', style: 'margin:0;max-inline-size:74ch;' }, renderBiNodes(dl.summaryVi, dl.summaryEn, state.lang))
        ]),
        el('a', {
          href: dl.folderUrl,
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'btn btn-primary',
          textContent: isEn() ? 'Open Source Google Drive ↗' : 'Mở Google Drive Gốc ↗'
        })
      ]),
      el(
        'div',
        { className: 'drive-folder-chips' },
        (dl.folders || []).map((f) =>
          el('div', { className: 'drive-folder-chip' }, [
            el('strong', { textContent: f.code }),
            el('span', { textContent: pickText(f.nameVi, f.nameEn, state.lang) })
          ])
        )
      )
    );
  }

  const pdfGroupBar = $('#doc-pdf-group-tabs');
  if (pdfGroupBar) {
    const allPdfs = state.library.pdfs || [];
    const cnt = (g) => (g === 'ALL' ? allPdfs.length : allPdfs.filter((p) => p.group === g).length);
    const pdfGroups = [
      { id: 'ALL', label: isEn() ? `All (${cnt('ALL')})` : `Tất cả (${cnt('ALL')})` },
      { id: 'CORE_CWI', label: isEn() ? `Core CWI (${cnt('CORE_CWI')})` : `CWI Cốt lõi (${cnt('CORE_CWI')})` },
      { id: 'AWS_ISO', label: isEn() ? `AWS & ISO 2025 (${cnt('AWS_ISO')})` : `AWS & ISO 2025 (${cnt('AWS_ISO')})` },
      { id: 'API_ASME_OFFSHORE', label: isEn() ? `API / ASME / Offshore (${cnt('API_ASME_OFFSHORE')})` : `Áp lực & Offshore (${cnt('API_ASME_OFFSHORE')})` }
    ];
    pdfGroupBar.replaceChildren(
      ...pdfGroups.map((grp) =>
        el('button', {
          type: 'button',
          className: `mini-pill${state.docPdfGroup === grp.id ? ' active' : ''}`,
          textContent: grp.label,
          onClick: () => {
            state.docPdfGroup = grp.id;
            for (const b of $$('.mini-pill', pdfGroupBar)) b.classList.remove('active');
            const target = Array.from(pdfGroupBar.children).find((c) => c.textContent === grp.label);
            if (target) target.classList.add('active');
            renderLibraryPdfCards();
          }
        })
      )
    );
  }

  renderLibraryPdfCards();

  const tabBar = $('#doc-module-tabs');
  const filterDefs = [
    { id: 'ALL', label: isEn() ? 'All' : 'Tất cả' },
    ...(state.library.modules || []).map((m) => ({ id: m.id, label: pickText(m.category, m.categoryEn, state.lang) }))
  ];
  tabBar.replaceChildren(
    ...filterDefs.map((f) =>
      el('button', {
        type: 'button',
        className: `mini-pill${state.docCategory === f.id ? ' active' : ''}`,
        textContent: f.label,
        onClick: () => {
          state.docCategory = f.id;
          for (const b of $$('.mini-pill', tabBar)) b.classList.remove('active');
          renderLibraryModules();
          const currentBtn = Array.from(tabBar.children).find((c) => c.textContent === f.label);
          if (currentBtn) currentBtn.classList.add('active');
        }
      })
    )
  );

  renderLibraryModules();
}

/* ==================== CERTIFICATE & BARCODE ==================== */

function renderCertBarcodeSvg(container, certNumber, sigHash) {
  const svg = svgEl('svg', {
    viewBox: '0 0 220 56',
    role: 'img',
    'aria-label': `Certificate barcode ${certNumber}`,
    style: 'width:200px;height:52px;display:block;margin-inline:auto;background:#ffffff;'
  });

  const seedStr = `${certNumber}:${sigHash || ''}`;
  let x = 10;
  svg.appendChild(svgEl('rect', { x, y: 4, width: 2, height: 38, fill: '#0f172a' }));
  x += 4;
  svg.appendChild(svgEl('rect', { x, y: 4, width: 2, height: 38, fill: '#0f172a' }));
  x += 5;

  for (let i = 0; i < seedStr.length && x < 204; i += 1) {
    const code = seedStr.charCodeAt(i);
    const barW = (code % 3) + 1;
    const gapW = ((code >> 2) % 3) + 1;
    svg.appendChild(svgEl('rect', { x, y: 4, width: barW, height: 34, fill: '#0f172a' }));
    x += barW + gapW;
  }

  svg.appendChild(svgEl('rect', { x: 206, y: 4, width: 2, height: 38, fill: '#0f172a' }));
  svg.appendChild(svgEl('rect', { x: 210, y: 4, width: 2, height: 38, fill: '#0f172a' }));
  svg.appendChild(svgEl('text', { x: 110, y: 52, 'text-anchor': 'middle', fill: '#334155', 'font-size': 9, 'font-family': 'monospace' }, certNumber));
  container.replaceChildren(svg);
}

function populateCertificateView(cert) {
  const prog = state.programsById.get(cert.programId);
  const lang = state.lang;
  const progId = cert.programId || 'AWS_CWI';
  const brandTheme = getCertBrandTheme(progId);
  const en = lang === 'en';
  const bi = lang === 'bi';

  $('#cert-toolbar-number').textContent = cert.certNumber;
  const statusEl = $('#cert-toolbar-status');
  statusEl.textContent = cert.status === 'SPECIMEN' ? (en ? 'SPECIMEN PREVIEW' : 'BẢN XEM MẪU') : cert.status;
  statusEl.className = 'pill';
  statusEl.classList.add(cert.status === 'ACTIVE' ? 'pill-success' : cert.status === 'SPECIMEN' ? 'pill-accent' : 'pill-danger');

  const sheetEl = $('#printable-certificate');
  if (sheetEl) sheetEl.dataset.certProgram = progId;
  const transcriptEl = $('#printable-transcript');
  if (transcriptEl) transcriptEl.dataset.certProgram = progId;
  const walletCardEl = $('#printable-wallet-card');
  if (walletCardEl) walletCardEl.dataset.certProgram = progId;

  // Sheet 1: Mathematical Security Guilloche Frame + Rosette Watermark
  const frameWrap = $('#cert-frame-svg');
  if (frameWrap) {
    frameWrap.replaceChildren(parseSvgStringNode(buildDiplomaFrameSvg(progId)));
  }

  // Masthead zQC Issuing Board + Left Pillar Accreditation Mark
  const orgSub = $('#cert-org-sub');
  const kickerEl = $('#cert-kicker-tag');
  if (orgSub) orgSub.textContent = en ? brandTheme.mastheadEn : bi ? brandTheme.mastheadEn : brandTheme.mastheadVi;
  if (kickerEl) kickerEl.textContent = lang === 'vi' ? brandTheme.kickerVi : brandTheme.kicker;

  const noLbl = $('#cert-no-lbl');
  if (noLbl) noLbl.textContent = en ? 'CERTIFICATE NO.' : bi ? 'SỐ CHỨNG CHỈ / CERT NO.' : 'SỐ CHỨNG CHỈ';
  $('#cert-number-val').textContent = cert.certNumber;
  const accredOrg = $('#cert-accred-org');
  if (accredOrg) accredOrg.textContent = brandTheme.accreditationOrg;
  const pillarProg = $('#cert-pillar-prog');
  if (pillarProg) pillarProg.textContent = cert.programTitle || prog?.shortCode || 'AWS CWI';
  const accredMark = $('#cert-accred-mark');
  if (accredMark) accredMark.replaceChildren(parseSvgStringNode(buildAccreditationMarkSvg(progId)));

  const titleBanner = $('#cert-title-banner');
  if (titleBanner) {
    titleBanner.textContent = en
      ? 'CERTIFICATE OF QUALIFICATION'
      : bi
        ? 'CERTIFICATE OF QUALIFICATION · CHỨNG CHỈ NĂNG LỰC'
        : 'CHỨNG CHỈ NĂNG LỰC CHUYÊN MÔN QUỐC TẾ';
  }

  // Center Proclamation & Recipient Focal Stage
  const proclaimTop = $('#cert-proclaim-top');
  if (proclaimTop) {
    proclaimTop.textContent = en
      ? 'This is to certify that'
      : bi
        ? 'Chứng nhận rằng  ·  This is to certify that'
        : 'Trân trọng chứng nhận';
  }

  $('#cert-holder-name').textContent = cert.holderName;

  const deptEl = $('#cert-holder-dept');
  if (deptEl) {
    const deptTxt = cert.department || (en ? 'Quality Assurance & Welding Inspection' : 'Phòng QA/QC Hàn & NDT');
    deptEl.textContent = deptTxt;
  }

  const statementEl = $('#cert-statement-text');
  if (statementEl) {
    statementEl.textContent = en ? brandTheme.proclamationEn : bi ? `${brandTheme.proclamationEn}` : brandTheme.proclamationVi;
  }

  const orgMain = $('#cert-org-main');
  if (orgMain) {
    orgMain.textContent = en ? brandTheme.designationEn : bi ? brandTheme.designationEn : brandTheme.designationVi;
  }
  const scopeEl = $('#cert-scope-line');
  if (scopeEl) {
    scopeEl.textContent = en ? brandTheme.scopeEn : bi ? brandTheme.scopeEn : brandTheme.scopeVi;
  }

  // Clean Museum-Grade Hairline Score Ledger on Diploma
  const activeScorePairs = [
    { key: 'A', val: cert.partAScore },
    { key: 'B', val: cert.partBScore },
    { key: 'C', val: cert.partCScore }
  ].filter((pr) => pr.val !== null && pr.val !== undefined);

  const tierText = getOverallTierText(prog, cert.compositeScore, lang);
  const checksWrap = $('#cert-part-checks');
  if (checksWrap) {
    const cols = activeScorePairs.map((pr) =>
      el('div', { className: 'diploma-ledger-cell tabular' }, [
        el('span', { className: 'diploma-ledger-lbl', textContent: `PART ${pr.key}` }),
        el('strong', { className: 'diploma-ledger-val', textContent: `${Math.round(pr.val)}%` })
      ])
    );
    cols.push(
      el('div', { className: 'diploma-ledger-cell is-composite tabular' }, [
        el('span', { className: 'diploma-ledger-lbl', textContent: en ? 'COMPOSITE' : 'TỔNG HỢP' }),
        el('strong', { className: 'diploma-ledger-val', textContent: `${Math.round(cert.compositeScore)}/100` }),
        el('span', { className: 'diploma-ledger-tier', textContent: tierText })
      ])
    );
    checksWrap.replaceChildren(...cols);
  }

  // Footer Executive Signatures
  const sig1Svg = $('#cert-sig-1-svg');
  const sig2Svg = $('#cert-sig-2-svg');
  if (sig1Svg) sig1Svg.replaceChildren(parseSvgStringNode(buildSignatureSvg(1, brandTheme.accent)));
  if (sig2Svg) sig2Svg.replaceChildren(parseSvgStringNode(buildSignatureSvg(2, '#1E293B')));
  const sig1Name = $('#cert-sig-1-name');
  const sig1Role = $('#cert-sig-1-role');
  const sig2Name = $('#cert-sig-2-name');
  const sig2Role = $('#cert-sig-2-role');
  if (sig1Name) sig1Name.textContent = brandTheme.signer1Name;
  if (sig1Role) sig1Role.textContent = en ? brandTheme.signer1RoleEn : bi ? brandTheme.signer1RoleEn : brandTheme.signer1RoleVi;
  if (sig2Name) sig2Name.textContent = brandTheme.signer2Name;
  if (sig2Role) sig2Role.textContent = en ? brandTheme.signer2RoleEn : bi ? brandTheme.signer2RoleEn : brandTheme.signer2RoleVi;

  // Coin-Milled Intaglio Metallic Foil Seal
  const crestWrap = $('#cert-ef-crest');
  const yearMatch = String(cert.effectiveDate || '').match(/^(\d{4})/);
  const issueYear = yearMatch ? yearMatch[1] : '2026';
  if (crestWrap) {
    crestWrap.replaceChildren(
      parseSvgStringNode(
        buildIntaglioSealSvg({
          programId: progId,
          year: issueYear,
          shortCode: cert.programTitle || prog?.shortCode || 'CWI',
          tierLabel: tierText,
          uniqueSuffix: 'web'
        })
      )
    );
  }

  // Validity Dates
  const awardedLbl = $('#cert-awarded-lbl');
  if (awardedLbl) awardedLbl.textContent = en ? 'Issue Date' : bi ? 'Issue Date' : 'Ngày cấp';
  const setDt = (id, viTxt, enTxt) => {
    const n = $(id);
    if (!n) return;
    n.textContent = en ? enTxt : bi ? enTxt : viTxt;
  };
  setDt('#dt-cert-ren', 'Đánh giá lại (3 năm)', '3-Year Renewal');
  setDt('#dt-cert-rec', 'Chu kỳ tái cấp', 'Recertification');
  setDt('#dt-cert-sig', 'HMAC-SHA256:', 'HMAC-SHA256:');

  $('#cert-eff-date').textContent = formatDateVi(cert.effectiveDate);
  $('#cert-ren-date').textContent = formatDateVi(cert.renewal3yrDate);
  $('#cert-rec-date').textContent =
    cert.credentialLevel === 'CWI' ? formatDateVi(cert.recert9yrDate) : en ? '3-Year Cycle' : 'Chu kỳ 3 năm';

  const sigShort = String(cert.signatureHash || '').slice(0, 14);
  $('#cert-sig-hash').textContent = `HMAC · ${sigShort}…`;
  const sigFullEl = $('#cert-sig-hash-full');
  if (sigFullEl) sigFullEl.textContent = `${String(cert.signatureHash || '').slice(0, 26)}…`;

  // Scannable ISO/IEC 18004 QR Code on Diploma
  const qrSvgWrap = $('#cert-qr-svg');
  if (qrSvgWrap) {
    const origin = window.location?.origin || 'http://127.0.0.1:4175';
    const verifyPayload = `${origin}/#verify=${encodeURIComponent(cert.certNumber)}`;
    qrSvgWrap.replaceChildren(parseSvgStringNode(buildQrSvg(verifyPayload, { sizePx: 78, fg: '#0F172A', bg: '#FFFFFF' })));
  }
  const qrScanLbl = $('#cert-qr-scan-lbl');
  if (qrScanLbl) {
    qrScanLbl.textContent = en ? 'SCAN TO VERIFY' : bi ? 'SCAN QR · XÁC THỰC' : 'QUÉT QR XÁC THỰC';
  }

  // Sheet 2: Executive Competency Transcript
  const transEyebrow = $('#cert-transcript-eyebrow');
  if (transEyebrow) {
    transEyebrow.textContent = `${brandTheme.accreditationOrg} · ${brandTheme.accreditationCode} · ${cert.certNumber}`;
  }
  const resHeading = $('#cert-results-heading');
  if (resHeading) {
    resHeading.textContent = en
      ? 'Official Examination Transcript & Competency Statement'
      : bi
        ? 'Official Examination Transcript · Bảng Điểm Năng Lực'
        : 'Bảng Điểm Kiểm Tra & Hồ Sơ Năng Lực Chuyên Môn';
  }
  const compLbl = $('#cert-comp-lbl');
  const compVal = $('#cert-comp-val');
  const compTier = $('#cert-comp-tier');
  if (compLbl) compLbl.textContent = en ? 'COMPOSITE' : 'ĐIỂM TỔNG HỢP';
  if (compVal) compVal.textContent = `${Math.round(cert.compositeScore)}/100`;
  if (compTier) compTier.textContent = tierText;

  const matrixWrap = $('#cert-scale-matrix');
  if (matrixWrap) {
    const tiers = getScaleTiersForCert(prog, cert.compositeScore, lang);
    matrixWrap.replaceChildren(
      el('div', { className: 'transcript-scale-rowhead', textContent: cert.programTitle || 'Scale' }),
      ...tiers.map((t) =>
        el('div', { className: `transcript-scale-cell tabular${t.active ? ' is-active' : ''}` }, [el('strong', { textContent: t.range })])
      ),
      el('div', { className: 'transcript-scale-rowhead', textContent: en ? 'Qualification' : 'Cấp độ chuẩn' }),
      ...tiers.map((t) =>
        el('div', { className: `transcript-scale-cell${t.active ? ' is-active' : ''}` }, [
          el('strong', { textContent: t.code }),
          el('span', { textContent: t.label })
        ])
      )
    );
  }

  const formulaEl = $('#cert-scale-formula');
  if (formulaEl) {
    const passPct = prog?.passingPct || 72;
    formulaEl.textContent = en
      ? `Composite score ${cert.compositeScore}/100 (${tierText}) evaluated against ${cert.codebook} · ${cert.unitSystem} (Qualifying threshold ≥ ${passPct}%).`
      : `Điểm tổng hợp ${cert.compositeScore}/100 (${tierText}) đánh giá theo quy chuẩn ${cert.codebook} · ${cert.unitSystem} (Ngưỡng đạt chuẩn ≥ ${passPct}%).`;
  }

  const scoresGrid = $('#cert-scores-grid');
  if (scoresGrid) {
    scoresGrid.replaceChildren(
      ...activeScorePairs.map((pr, idx) => {
        const partMeta = prog?.parts?.find((x) => x.part === pr.key);
        const cardMeta = getPartSkillCardMeta(prog, partMeta, pr.val, idx, lang);
        const donutNode = parseSvgStringNode(buildEfDonutGaugeSvg(pr.val, cardMeta.ringColor));
        const bullets = en ? cardMeta.bulletsEn : cardMeta.bulletsVi;

        return el('section', { className: 'transcript-part-card' }, [
          el('div', { className: 'transcript-part-top' }, [
            donutNode,
            el('div', { className: 'transcript-part-head' }, [
              el('span', { className: 'transcript-part-track', textContent: `${cert.programTitle || 'CWI'} · ${cardMeta.badge}` }),
              el('h4', { className: 'transcript-part-title', textContent: cardMeta.title }),
              el('span', { className: 'transcript-part-tier', textContent: cardMeta.tier })
            ])
          ]),
          el(
            'ul',
            { className: 'transcript-part-bullets' },
            bullets.map((b) => el('li', { textContent: b }))
          )
        ]);
      })
    );
  }

  const aboutTitle = $('#cert-about-title');
  if (aboutTitle) {
    aboutTitle.textContent = en
      ? 'Cryptographic Authenticity & Anti-Fraud Registry'
      : bi
        ? 'Xác Thực Ký Số & Tra Cứu Chứng Chỉ (Registry)'
        : 'Xác Thực Chứng Chỉ & Bảo Mật Ký Số HMAC-SHA256';
  }
  const aboutCopy = $('#cert-about-copy');
  if (aboutCopy) {
    const deptText = cert.department || (en ? 'Internal' : 'Nội bộ');
    aboutCopy.textContent = en
      ? `Issued to ${cert.holderName} (${deptText}). This credential certifies verified inspection competency under ${cert.codebook}. Scan the QR code on Page 1 or query the public Registry Portal to confirm live status.`
      : `Chứng chỉ cấp cho ${cert.holderName} (${deptText}) xác nhận năng lực kiểm tra hàn đạt chuẩn ${cert.codebook}. Quét mã QR trên mặt bằng hoặc nhập số chứng chỉ tại Cổng Tra cứu để kiểm tra hiệu lực tức thời.`;
  }

  const qrCaption = $('#cert-qr-caption-text');
  if (qrCaption) {
    qrCaption.textContent = en
      ? 'Verify live status online via the Registry Portal'
      : bi
        ? 'Tra cứu trực tuyến / Verify online via Registry Portal'
        : 'Tra cứu hiệu lực trực tuyến tại cổng Tra cứu Chứng chỉ';
  }

  renderCertBarcodeSvg($('#cert-barcode-svg'), cert.certNumber, cert.signatureHash);

  const copyHeroBtn = $('#btn-copy-verify-hero');
  if (copyHeroBtn) copyHeroBtn.hidden = cert.status === 'SPECIMEN';

  // ISO CR80 Pocket Wallet ID Card
  const walletProgLabel = $('#wallet-prog-label');
  if (walletProgLabel) walletProgLabel.textContent = cert.programTitle || 'INTERNAL QUALIFICATION';
  $('#wallet-level').textContent = cert.credentialLevel;
  $('#wallet-name').textContent = cert.holderName;
  $('#wallet-number').textContent = `Cert #: ${cert.certNumber}`;
  $('#wallet-codebook').textContent = `${cert.codebook} · ${cert.department || 'Internal'}`;
  const wValidLbl = $('#wallet-valid-label');
  if (wValidLbl) wValidLbl.textContent = en ? 'Valid' : 'Hiệu lực';
  $('#wallet-dates').textContent = `${formatDateVi(cert.effectiveDate)} → ${formatDateVi(cert.renewal3yrDate)}`;
}

function renderCertificatePanel() {
  const prog = getActiveProgram();
  const tabsWrap = $('#cert-program-tabs');

  if (tabsWrap && state.programs.length > 0) {
    tabsWrap.replaceChildren(
      ...state.programs.map((item) => {
        const pStat = state.profile?.programProgress?.[item.id];
        const suffix = pStat?.certificateNumber ? ' ✓' : '';
        return el('button', {
          type: 'button',
          className: `mini-pill${item.id === state.activeProgramId ? ' active' : ''}`,
          textContent: `${item.shortCode}${suffix}`,
          onClick: async () => {
            await selectProgram(item.id, { refreshProfile: true });
          }
        });
      })
    );
  }

  const p = state.profile;
  const realCert = p?.certificate || null;
  if (realCert) state.certPreviewMode = false;

  const sampleCert =
    !realCert && state.certPreviewMode && prog
      ? {
          programId: prog.id,
          programTitle: prog.shortCode,
          certNumber: `${prog.id.replace(/[^A-Z0-9]/g, '')}-2026-SPECIMEN`,
          status: 'SPECIMEN',
          holderName: state.authUser?.fullName || 'NGUYEN MINH DUC',
          department: state.authUser?.department || 'Phòng QA/QC Hàn & NDT',
          unitSystem: prog.unitLabel,
          codebook: prog.codebookLabel,
          credentialLevel: prog.id === 'AWS_CWI' ? 'CWI' : prog.shortCode,
          credentialTitle: pickText(prog.title, prog.titleEn, state.lang),
          partAScore: prog.parts.some((x) => x.part === 'A') ? 88 : null,
          partBScore: prog.parts.some((x) => x.part === 'B') ? 84 : null,
          partCScore: prog.parts.some((x) => x.part === 'C') ? 90 : null,
          compositeScore: Math.round(
            prog.parts.reduce((s, x) => s + (x.part === 'A' ? 88 : x.part === 'B' ? 84 : 90), 0) / Math.max(1, prog.parts.length)
          ),
          effectiveDate: '2026-12-01',
          renewal3yrDate: '2029-12-01',
          recert9yrDate: '2035-12-01',
          signatureHash: 'SPECIMEN8F4A92C1E70B3D5A88F1'
        }
      : null;

  const cert = realCert || sampleCert;

  const closePreviewBtn = $('#btn-cert-close-preview');
  if (closePreviewBtn) closePreviewBtn.hidden = !sampleCert;
  const copyVerifyBtn = $('#btn-copy-verify-link');
  if (copyVerifyBtn) copyVerifyBtn.hidden = Boolean(sampleCert);

  if (!cert) {
    $('#cert-empty').hidden = false;
    $('#cert-issued-view').hidden = true;

    const emptyLogos = $('#cert-empty-prog-logos');
    if (emptyLogos && prog) emptyLogos.replaceChildren(...renderProgramLogoNodes(prog.id, 'header'));

    const emptyHeading = $('#cert-empty-heading');
    if (emptyHeading && prog) {
      emptyHeading.textContent = isEn() ? `${prog.shortCode} Certification Progress` : `Tiến Độ Cấp Chứng Nhận ${prog.shortCode}`;
    }

    const pillsWrap = $('#cert-progress-pills');
    if (pillsWrap && prog) {
      pillsWrap.replaceChildren(
        ...prog.parts.map((partDef) => {
          const stat = p?.partSummary?.[partDef.part];
          const passRule = partDef.passingPct || prog.passingPct;
          const scoreText = !stat || stat.bestScorePct === null ? '—' : `${stat.bestScorePct}%`;
          const statusLabel =
            !stat || stat.bestScorePct === null
              ? isEn()
                ? 'Not taken'
                : 'Chưa thi'
              : stat.passed
                ? isEn()
                  ? `Pass (≥${passRule}%)`
                  : `Đạt (≥${passRule}%)`
                : isEn()
                  ? `Target ≥${passRule}%`
                  : `Cần ≥${passRule}%`;
          const badgeCls = stat?.passed ? 'pill pill-success' : stat?.bestScorePct >= prog.associatePct ? 'pill pill-accent' : 'pill';
          return el('div', { className: 'cert-part-tile' }, [
            el('div', { className: 'cert-part-tile-head' }, [
              el('span', { textContent: partDef.code }),
              el('span', { className: badgeCls, textContent: statusLabel })
            ]),
            el('div', { className: 'cert-part-score tabular', textContent: scoreText }),
            el('span', { className: 'muted', textContent: pickText(partDef.title, partDef.titleEn, state.lang) })
          ]);
        })
      );
    }

    const allTracksGrid = $('#cert-all-tracks-grid');
    if (allTracksGrid && state.programs.length > 0) {
      allTracksGrid.replaceChildren(
        ...state.programs.map((item) => {
          const stat = p?.programProgress?.[item.id];
          const statusTxt = stat?.certificateNumber
            ? '✓'
            : stat
              ? `${stat.donePartsCount}/${stat.requiredPartsCount}`
              : `0/${item.parts.length}`;
          return el(
            'button',
            {
              type: 'button',
              className: 'cert-mini-track',
              'aria-current': item.id === state.activeProgramId ? 'true' : 'false',
              onClick: () => selectProgram(item.id, { refreshProfile: true })
            },
            [
              el('span', { textContent: item.shortCode }),
              el('span', { className: 'tabular muted', textContent: statusTxt })
            ]
          );
        })
      );
    }

    const reasonEl = $('#cert-empty-reason');
    const issueNowBtn = $('#btn-cert-issue-now');

    if (!state.authUser || !p) {
      reasonEl.textContent = prog
        ? isEn()
          ? `Sign in and complete all ${prog.parts.length} parts (${prog.parts.map((x) => x.code).join(', ')}) of ${prog.shortCode} with ≥ ${prog.passingPct}% to issue an HMAC-signed certificate.`
          : `Hãy đăng nhập và hoàn thành đủ ${prog.parts.length} phần thi (${prog.parts.map((x) => x.code).join(', ')}) của ${prog.shortCode} với điểm ≥ ${prog.passingPct}% để ký số và phát hành chứng nhận.`
        : '';
      issueNowBtn.hidden = true;
    } else if (p.gates.canIssueCwi || p.gates.canIssueCawi) {
      reasonEl.textContent = p.gates.canIssueCwi
        ? isEn()
          ? `Candidate "${p.candidate.fullName}" passed all ${prog.shortCode} parts (≥ ${prog.passingPct}%)! Click below to issue your certificate.`
          : `Tài khoản "${p.candidate.fullName}" đã đạt ≥ ${prog.passingPct}% toàn bộ phần thi ${prog.shortCode}! Nhấn nút bên dưới để ký số và phát hành chứng nhận.`
        : isEn()
          ? `Candidate "${p.candidate.fullName}" achieved foundation tier (≥ ${prog.associatePct}%) across all parts.`
          : `Tài khoản "${p.candidate.fullName}" đạt mức cơ bản ≥ ${prog.associatePct}% toàn bộ phần thi — đủ điều kiện cấp chứng nhận cơ bản.`;
      issueNowBtn.hidden = false;
      issueNowBtn.textContent = isEn() ? 'Issue Certificate Now' : 'Phát hành Chứng nhận ngay';
    } else if (prog) {
      const done = prog.parts.filter((pt) => p.partSummary?.[pt.part]?.attemptsCount > 0);
      reasonEl.textContent =
        done.length < prog.parts.length
          ? isEn()
            ? `Completed ${done.length}/${prog.parts.length} required parts for ${prog.shortCode}. Complete remaining parts in Internal mode.`
            : `Bạn đã hoàn thành ${done.length}/${prog.parts.length} phần thi cho ${prog.shortCode}. Hãy làm nốt các phần còn lại ở chế độ Nội bộ.`
          : isEn()
            ? `Current scores are below ${prog.associatePct}% / ${prog.passingPct}%. You can retake any part immediately.`
            : `Điểm hiện tại chưa đạt tối thiểu ${prog.associatePct}% (cơ bản) hoặc ${prog.passingPct}% (chuẩn) ở tất cả phần thi. Bạn có thể thi lại ngay.`;
      issueNowBtn.hidden = true;
    }
    return;
  }

  $('#cert-empty').hidden = true;
  $('#cert-issued-view').hidden = false;
  populateCertificateView(cert);
}

async function issueCertificateForActiveCandidate() {
  if (!state.authUser) {
    openAuthDialog('login', getActiveProgram()?.shortCode);
    return;
  }
  const progId = state.activeProgramId || 'AWS_CWI';
  try {
    const res = await api('/api/certificates/issue', {
      method: 'POST',
      body: JSON.stringify({ programId: progId })
    });
    const freshProfile = await api(
      `/api/candidates/${encodeURIComponent(state.authUser.candidateId)}?programId=${encodeURIComponent(progId)}`
    );
    state.profile = freshProfile;
    renderAuthChrome();
    renderHomeCatalog();
    renderExamLobby();
    switchTab('panel-certificate');
    renderCertificatePanel();
    loadRegistry($('#verify-query')?.value || '');
    announce(isEn() ? `Issued certificate ${res.certificate.certNumber}.` : `Đã cấp chứng nhận ${res.certificate.certNumber} cho ${res.certificate.holderName}.`);
  } catch (err) {
    announce(err.message, true);
  }
}

/* ==================== PUBLIC VERIFY REGISTRY ==================== */

function formatCertScoreBreakdown(cert) {
  const vals = [cert.partAScore, cert.partBScore, cert.partCScore].filter((v) => v !== null && v !== undefined);
  const avgLbl = isEn() ? 'Avg' : 'TB';
  return vals.length > 0 ? `${vals.map((v) => `${v}%`).join(' / ')} → ${avgLbl} ${cert.compositeScore}%` : `${avgLbl} ${cert.compositeScore}%`;
}

function renderVerifiedDetailCard(cert) {
  const card = $('#verify-detail-card');
  if (!cert) {
    card.hidden = true;
    card.replaceChildren();
    return;
  }

  card.hidden = false;
  const sigBadge = el('span', {
    className: `pill ${cert.signatureValid ? 'pill-success' : 'pill-danger'}`,
    textContent: cert.signatureValid
      ? isEn()
        ? 'Valid HMAC-SHA256 Signature'
        : 'Chữ ký số HMAC-SHA256 hợp lệ'
      : isEn()
        ? 'Warning: Signature Mismatch'
        : 'Cảnh báo: Chữ ký số không khớp'
  });
  const statusBadge = el('span', {
    className: `pill ${cert.status === 'ACTIVE' ? 'pill-success' : 'pill-danger'}`,
    textContent: `${isEn() ? 'Status' : 'Trạng thái'}: ${cert.status}`
  });

  card.replaceChildren(
    el('div', { className: 'panel-head-inline', style: 'margin-bottom:0.5rem;' }, [
      el('strong', { className: 'mono-id', textContent: `${cert.certNumber} · ${cert.programTitle} · ${cert.holderName}` }),
      el('div', { className: 'form-actions' }, [
        sigBadge,
        statusBadge,
        el('button', {
          type: 'button',
          className: 'btn btn-primary btn-sm-pill',
          textContent: isEn() ? 'Download PDF' : 'Tải PDF',
          onClick: (e) => downloadCertificatePdf({ certNumber: cert.certNumber, btn: e.currentTarget })
        })
      ])
    ]),
    el('p', {
      className: 'muted',
      style: 'margin:0 0 0.4rem;',
      textContent: isEn()
        ? `Unit: ${cert.department || 'Internal'} · Credential: ${cert.credentialTitle || cert.credentialLevel} · Scores: ${formatCertScoreBreakdown(cert)}`
        : `Đơn vị: ${cert.department || 'Nội bộ'} · Văn bằng: ${cert.credentialTitle || cert.credentialLevel} · Điểm: ${formatCertScoreBreakdown(cert)}`
    }),
    el('p', {
      className: 'muted',
      style: 'margin:0;',
      textContent: isEn()
        ? `Standard: ${cert.codebook} (${cert.unitSystem}) · Effective: ${formatDateVi(cert.effectiveDate)} · Note: ${cert.statusNote || '—'}`
        : `Quy chuẩn: ${cert.codebook} (${cert.unitSystem}) · Hiệu lực: ${formatDateVi(cert.effectiveDate)} · Ghi chú: ${cert.statusNote || '—'}`
    })
  );
}

async function downloadCertificatePdf({ certNumber = null, programId = state.activeProgramId, btn = null } = {}) {
  const prevText = btn?.textContent || '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = isEn() ? 'Generating PDF...' : 'Đang xuất PDF...';
  }
  try {
    const isSpecimen = !certNumber || String(certNumber).endsWith('-SPECIMEN');
    const url = isSpecimen
      ? '/api/certificates/specimen-pdf'
      : `/api/certificates/${encodeURIComponent(certNumber)}/pdf?lang=${encodeURIComponent(state.lang)}`;

    const resp = await fetch(
      url,
      isSpecimen
        ? {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              programId,
              lang: state.lang,
              holderName: state.authUser?.fullName || undefined,
              department: state.authUser?.department || undefined
            })
          }
        : { method: 'GET' }
    );
    if (!resp.ok) {
      let msg = `HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        if (errJson?.error) msg = errJson.error;
      } catch {
        // Ignore parse failures
      }
      throw new Error(msg);
    }

    const blob = await resp.blob();
    const prog = state.programsById.get(programId);
    const shortClean = (prog?.shortCode || 'Certificate').replace(/[^A-Za-z0-9_-]/g, '');
    const fileName = isSpecimen
      ? `zQC-${shortClean}-Specimen.pdf`
      : `zQC-${String(certNumber).replace(/[^A-Za-z0-9_-]/g, '')}.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
    announce(isEn() ? `Downloaded ${fileName}.` : `Đã tải xuống tệp ${fileName}.`);
  } catch (err) {
    announce(err.message, true);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = prevText;
    }
  }
}

async function verifyCertificate(certNumber) {
  const clean = String(certNumber || '').trim();
  if (!clean) return;
  try {
    const res = await api(`/api/certificates/verify/${encodeURIComponent(clean)}`);
    state.lastVerifiedCert = res.certificate;
    renderVerifiedDetailCard(res.certificate);
    announce(`Verified ${res.certificate.certNumber}: ${res.certificate.status}.`);
  } catch (err) {
    renderVerifiedDetailCard(null);
    announce(err.message, true);
  }
}

async function toggleCertStatus(cert) {
  const nextStatus = cert.status === 'ACTIVE' ? 'REVOKED' : 'ACTIVE';
  const note =
    nextStatus === 'REVOKED'
      ? isEn()
        ? 'Suspended in internal verification registry.'
        : 'Đình chỉ hiệu lực trên cổng tra cứu nội bộ.'
      : isEn()
        ? 'Restored to active status in registry.'
        : 'Khôi phục hiệu lực hoạt động trên cổng nội bộ.';
  try {
    const res = await api(`/api/certificates/${encodeURIComponent(cert.certNumber)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus, note })
    });
    if (state.lastVerifiedCert?.certNumber === cert.certNumber) {
      state.lastVerifiedCert = res.certificate;
      renderVerifiedDetailCard(res.certificate);
    }
    if (state.profile?.certificate?.certNumber === cert.certNumber) {
      state.profile.certificate = res.certificate;
      renderCertificatePanel();
    }
    await loadRegistry($('#verify-query')?.value || '');
    announce(`${cert.certNumber} → ${nextStatus}.`);
  } catch (err) {
    announce(err.message, true);
  }
}

async function loadRegistry(query = '') {
  const tbody = $('#registry-tbody');
  if (!tbody) return;
  const programId = $('#verify-program-filter')?.value || '';
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (programId) params.set('programId', programId);

  try {
    const data = await api(`/api/certificates?${params.toString()}`);
    state.registryItems = data.items || [];
    if (state.registryItems.length === 0) {
      tbody.replaceChildren(
        el('tr', {}, [
          el('td', {
            colspan: '8',
            className: 'muted',
            textContent: isEn() ? 'No matching certificates found.' : 'Không tìm thấy chứng nhận khớp bộ lọc tra cứu.'
          })
        ])
      );
      return;
    }

    tbody.replaceChildren(
      ...state.registryItems.map((cert) => {
        const inspectBtn = el('button', {
          type: 'button',
          className: 'btn btn-secondary',
          style: 'min-block-size:36px;padding:0.3rem 0.65rem;font-size:0.8rem;',
          textContent: isEn() ? 'Verify' : 'Xác thực',
          onClick: () => verifyCertificate(cert.certNumber)
        });
        const statusBtn = el('button', {
          type: 'button',
          className: 'btn btn-ghost',
          style: 'min-block-size:36px;padding:0.3rem 0.65rem;font-size:0.8rem;',
          textContent: cert.status === 'ACTIVE' ? (isEn() ? 'Revoke' : 'Đình chỉ') : isEn() ? 'Activate' : 'Kích hoạt',
          onClick: () => toggleCertStatus(cert)
        });

        return el('tr', {}, [
          el('th', { scope: 'row', className: 'mono-id', textContent: cert.certNumber }),
          el('td', { dataset: { label: uiText(state.lang, 'thProgram') } }, [
            el('span', { className: 'pill pill-accent', textContent: cert.programTitle || 'AWS CWI' })
          ]),
          el('td', { dataset: { label: uiText(state.lang, 'thCandidate') }, textContent: cert.holderName }),
          el('td', { dataset: { label: uiText(state.lang, 'thDept') }, textContent: cert.department || 'Internal' }),
          el('td', { dataset: { label: uiText(state.lang, 'thAvgPct') }, className: 'tabular', textContent: `${cert.compositeScore}%` }),
          el('td', { dataset: { label: uiText(state.lang, 'thEffective') }, className: 'tabular', textContent: formatDateVi(cert.effectiveDate) }),
          el('td', { dataset: { label: uiText(state.lang, 'thStatus') } }, [
            el('span', { className: `pill ${cert.status === 'ACTIVE' ? 'pill-success' : 'pill-danger'}`, textContent: cert.status })
          ]),
          el('td', { dataset: { label: uiText(state.lang, 'thActions') } }, [
            el('div', { style: 'display:flex;gap:0.4rem;flex-wrap:wrap;' }, [inspectBtn, statusBtn])
          ])
        ]);
      })
    );
  } catch (err) {
    tbody.replaceChildren(el('tr', {}, [el('td', { colspan: '8', className: 'muted', textContent: err.message })]));
  }
}

/* ==================== NATIVE <DIALOG> MODALS ==================== */

function setupDialogBehavior(dialog) {
  if (!dialog) return;
  const allowOutside = dialog.getAttribute('closedby') === 'any';
  let downOutside = false;

  dialog.addEventListener('pointerdown', (e) => {
    if (!allowOutside) {
      downOutside = false;
      return;
    }
    const r = dialog.getBoundingClientRect();
    downOutside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  });

  dialog.addEventListener('pointerup', (e) => {
    if (!allowOutside || !downOutside) return;
    downOutside = false;
    const r = dialog.getBoundingClientRect();
    const upOutside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (upOutside) dialog.close('cancel');
  });

  dialog.addEventListener('close', () => {
    if (dialog.id === 'pdf-viewer-dialog') {
      const frame = $('#pdf-viewer-frame');
      if (frame) frame.src = 'about:blank';
    }
    queueMicrotask(() => {
      dialog.returnValue = '';
    });
  });
}

function evaluateArithmetic(rawExpr) {
  const clean = String(rawExpr || '').replace(/\s+/g, '');
  if (!clean || !/^[0-9+\-*/().]+$/.test(clean)) {
    throw new Error('Syntax Error');
  }
  let pos = 0;

  function parseExpression() {
    let val = parseTerm();
    while (clean[pos] === '+' || clean[pos] === '-') {
      const op = clean[pos++];
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm() {
    let val = parseFactor();
    while (clean[pos] === '*' || clean[pos] === '/') {
      const op = clean[pos++];
      const rhs = parseFactor();
      if (op === '/') {
        if (rhs === 0) throw new Error('Div/0');
        val /= rhs;
      } else {
        val *= rhs;
      }
    }
    return val;
  }

  function parseFactor() {
    if (clean[pos] === '+') {
      pos++;
      return parseFactor();
    }
    if (clean[pos] === '-') {
      pos++;
      return -parseFactor();
    }
    if (clean[pos] === '(') {
      pos++;
      const val = parseExpression();
      if (clean[pos] !== ')') throw new Error('Paren');
      pos++;
      return val;
    }
    const start = pos;
    let seenDot = false;
    while (pos < clean.length && ((clean[pos] >= '0' && clean[pos] <= '9') || clean[pos] === '.')) {
      if (clean[pos] === '.') {
        if (seenDot) throw new Error('Decimal');
        seenDot = true;
      }
      pos++;
    }
    if (pos === start) throw new Error('Syntax');
    const num = Number(clean.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('Overflow');
    return num;
  }

  const result = parseExpression();
  if (pos !== clean.length) throw new Error('Syntax');
  return Math.round(result * 1e6) / 1e6;
}

function initCalculatorDialog() {
  const dialog = $('#calc-dialog');
  const display = $('#calc-display');
  if (!dialog || !display) return;
  let expr = '0';

  const syncDisplay = () => {
    display.value = expr || '0';
  };

  const applyKey = (key) => {
    if (key === 'C') {
      expr = '0';
    } else if (key === 'BACK') {
      expr = expr.length > 1 ? expr.slice(0, -1) : '0';
    } else if (key === '=') {
      try {
        expr = String(evaluateArithmetic(expr));
      } catch (err) {
        expr = err.message || 'Error';
      }
    } else {
      if (expr === '0' && /^[0-9(]$/.test(key)) expr = key;
      else if (/^(Syntax|Div|Paren|Decimal|Overflow|Error)/.test(expr)) expr = key;
      else expr += key;
    }
    syncDisplay();
  };

  for (const btn of $$('[data-calc]', dialog)) {
    btn.addEventListener('click', () => applyKey(btn.dataset.calc));
  }

  dialog.addEventListener('keydown', (e) => {
    if (/^[0-9+\-*/().]$/.test(e.key)) {
      e.preventDefault();
      applyKey(e.key);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      applyKey('=');
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      applyKey('BACK');
    }
  });
}

async function openReferenceDialog(mode) {
  const dialog = $('#ref-dialog');
  const titleEl = $('#ref-dialog-title');
  const noticeEl = $('#ref-dialog-notice');
  const navEl = $('#ref-bookmark-nav');
  const contentEl = $('#ref-content-pane');
  state.currentRefMode = mode;

  try {
    let sections = [];
    if (mode === 'BOS') {
      if (!state.refDocs.bos) state.refDocs.bos = await api('/api/reference/bos-2017');
      titleEl.textContent = pickText(state.refDocs.bos.title, state.refDocs.bos.titleEn, state.lang);
      noticeEl.textContent = isEn()
        ? 'Metric System (mm) · Select a section on the left to review BOS 2017 tolerances.'
        : 'Hệ Metric (mm) · Chọn mục bên trái để tra cứu giới hạn dung sai BOS 2017.';
      sections = state.refDocs.bos.sections;
    } else {
      if (!state.refDocs.api) state.refDocs.api = await api('/api/reference/api-1104');
      titleEl.textContent = pickText(state.refDocs.api.title, state.refDocs.api.titleEn, state.lang);
      noticeEl.textContent = pickText(
        state.refDocs.api.searchDisabledNotice,
        state.refDocs.api.searchDisabledNoticeEn,
        state.lang
      );
      sections = state.refDocs.api.bookmarks;
    }

    const renderSection = (sec, activeBtn) => {
      for (const b of $$('.ref-bm-btn', navEl)) b.removeAttribute('aria-current');
      activeBtn.setAttribute('aria-current', 'true');
      const cVi = sec.content || [];
      const cEn = sec.contentEn || cVi;
      const nodes = [
        el('h2', { style: 'margin-top:0;font-size:1.1rem;' }, renderBiNodes(sec.title, sec.titleEn, state.lang)),
        sec.summary || sec.summaryEn
          ? el('p', { className: 'muted' }, renderBiNodes(sec.summary || '', sec.summaryEn || '', state.lang))
          : null,
        el(
          'ul',
          {},
          cVi.map((vLine, i) => el('li', {}, renderBiNodes(vLine, cEn[i] || vLine, state.lang)))
        )
      ].filter(Boolean);
      contentEl.replaceChildren(...nodes);
    };

    const btns = sections.map((sec) => {
      const b = el('button', { type: 'button', className: 'ref-bm-btn', textContent: pickText(sec.title, sec.titleEn, state.lang) });
      b.addEventListener('click', () => renderSection(sec, b));
      return { sec, b };
    });

    navEl.replaceChildren(...btns.map((x) => x.b));
    if (btns[0]) renderSection(btns[0].sec, btns[0].b);
    if (!dialog.open) dialog.showModal();
  } catch (err) {
    announce(err.message, true);
  }
}

function initDialogs() {
  for (const dialog of $$('dialog')) {
    setupDialogBehavior(dialog);
  }

  for (const btn of $$('[data-close-dialog]')) {
    btn.addEventListener('click', () => {
      const id = btn.dataset.closeDialog;
      const d = document.getElementById(id);
      if (d?.open) d.close('cancel');
    });
  }

  initCalculatorDialog();

  const refDialog = $('#ref-dialog');
  if (refDialog) {
    refDialog.addEventListener('keydown', (e) => {
      if (state.currentRefMode === 'API' && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        announce(
          isEn()
            ? 'Ctrl+F search is disabled inside API 1104 Bookmarks. Navigate via Bookmarks list.'
            : 'Phím tắt Ctrl+F bị khóa trong trình đọc API 1104 Bookmarks. Vui lòng chọn trực tiếp Bookmarks.',
          true
        );
      }
    });
  }
}

/* ==================== BOOTSTRAP & EVENT WIRING ==================== */

function initEvents() {
  $('#btn-home-primary-cta')?.addEventListener('click', () => {
    if (!state.authUser) {
      state.pendingAction = { type: 'selectProgram', programId: state.activeProgramId };
      openAuthDialog('login', getActiveProgram()?.shortCode, state.activeProgramId);
    } else {
      switchTab('panel-exam');
    }
  });
  $('#btn-home-docs')?.addEventListener('click', () => switchTab('panel-docs'));
  $('#btn-home-verify')?.addEventListener('click', () => switchTab('panel-verify'));

  for (const btn of $$('[data-footer-program]')) {
    btn.addEventListener('click', async () => {
      const pid = btn.dataset.footerProgram;
      if (pid && state.programsById.has(pid)) {
        await selectProgram(pid, { refreshProfile: Boolean(state.authUser) });
      }
      switchTab('panel-exam');
    });
  }
  for (const btn of $$('footer [data-jump-panel]')) {
    btn.addEventListener('click', () => switchTab(btn.dataset.jumpPanel));
  }

  for (const radio of $$('input[name="examMode"], input[name="examLength"], input[name="examFocus"]')) {
    radio.addEventListener('change', renderExamLobby);
  }
  $('#chk-instant-feedback')?.addEventListener('change', (e) => {
    state.instantFeedback = Boolean(e.target.checked);
    renderInstantFeedback();
  });

  $('#btn-go-dashboard-after-submit')?.addEventListener('click', () => switchTab('panel-dashboard'));

  $('#btn-flag-q')?.addEventListener('click', () => {
    const ex = state.exam;
    if (!ex) return;
    const q = ex.questions[ex.currentIndex];
    if (ex.flagged.has(q.id)) ex.flagged.delete(q.id);
    else ex.flagged.add(q.id);
    renderExamQuestion();
  });

  $('#btn-prev-q')?.addEventListener('click', () => {
    if (!state.exam || state.exam.currentIndex <= 0) return;
    state.exam.currentIndex -= 1;
    renderExamQuestion();
  });
  $('#btn-next-q')?.addEventListener('click', () => {
    if (!state.exam || state.exam.currentIndex >= state.exam.questions.length - 1) return;
    state.exam.currentIndex += 1;
    renderExamQuestion();
  });
  $('#btn-finish-exam')?.addEventListener('click', submitActiveExam);

  $('#btn-abort-exam')?.addEventListener('click', () => {
    clearExamTimer();
    state.exam = null;
    stopExamCamera();
    $('#exam-runner').hidden = true;
    $('#exam-result').hidden = true;
    $('#exam-lobby').hidden = false;
    renderExamLobby();
  });

  $('#btn-retake-same-part')?.addEventListener('click', () => {
    const r = state.lastResult;
    if (!r) return;
    startExam(r.part, r.programId, r.mode === 'INTERNAL' ? 'INTERNAL' : 'PRACTICE', state.lastStartOptions);
  });

  $('#btn-back-lobby')?.addEventListener('click', () => {
    state.lastResult = null;
    $('#exam-result').hidden = true;
    $('#exam-runner').hidden = true;
    $('#exam-lobby').hidden = false;
    renderExamLobby();
  });

  $('#btn-open-calc')?.addEventListener('click', () => $('#calc-dialog')?.showModal());
  $('#btn-camera-start')?.addEventListener('click', startExamCamera);
  const triggerCameraRecovery = () => {
    openCameraRecoveryDialog((ok) => {
      if (ok) resumeExamAfterAttention();
    });
  };
  $('#btn-recover-camera')?.addEventListener('click', triggerCameraRecovery);
  $('#btn-attention-camera')?.addEventListener('click', triggerCameraRecovery);
  $('#btn-open-exam-monitor')?.addEventListener('click', () => {
    syncProctorUi();
    $('#exam-monitor-dialog')?.showModal();
  });
  $('#btn-attention-resume')?.addEventListener('click', resumeExamAfterAttention);
  const cancelCameraDialog = () => {
    $('#exam-camera-dialog')?.close();
    const resolver = examCameraDialogResolve;
    examCameraDialogResolve = null;
    resolver?.(false);
  };
  $('#btn-camera-cancel')?.addEventListener('click', cancelCameraDialog);
  $('#btn-camera-close-x')?.addEventListener('click', cancelCameraDialog);

  document.addEventListener('visibilitychange', () => {
    if (!state.exam) return;
    if (document.hidden) {
      proctorStats.tabSwitches += 1;
      pauseExamForAttention('Bạn đã rời khỏi tab thi. Hãy quay lại tab và nhấn "Quay lại và tiếp tục".');
    } else {
      syncProctorUi();
    }
  });

  window.addEventListener('blur', () => {
    if (!state.exam || document.hidden || $('#exam-camera-dialog')?.open || $('#exam-monitor-dialog')?.open || $('#calc-dialog')?.open || $('#ref-dialog')?.open) return;
    const now = Date.now();
    if (now - lastBlurEventAt < 1500) return;
    lastBlurEventAt = now;
    proctorStats.tabSwitches += 1;
    pauseExamForAttention('Cửa sổ làm bài mất tiêu điểm (chuyển ứng dụng). Quay lại và nhấn "Quay lại và tiếp tục".');
  });

  const examRunnerNode = $('#exam-runner');
  examRunnerNode?.addEventListener('copy', (e) => {
    if (!state.exam) return;
    e.preventDefault();
    proctorStats.copyAttempts += 1;
    addMonitorEvent('Đã chặn thao tác sao chép câu hỏi');
    announce('Hệ thống giám sát không cho phép sao chép nội dung đề thi.', true);
  });
  examRunnerNode?.addEventListener('contextmenu', (e) => {
    if (!state.exam) return;
    e.preventDefault();
    proctorStats.copyAttempts += 1;
    addMonitorEvent('Đã chặn menu chuột phải trong phòng thi');
  });
  $('#btn-open-bos')?.addEventListener('click', () => openReferenceDialog('BOS'));
  $('#btn-open-api')?.addEventListener('click', () => openReferenceDialog('API'));

  $('#btn-cert-go-exam')?.addEventListener('click', () => switchTab('panel-exam'));
  $('#btn-cert-preview-sample')?.addEventListener('click', () => {
    state.certPreviewMode = true;
    renderCertificatePanel();
  });
  $('#btn-cert-close-preview')?.addEventListener('click', () => {
    state.certPreviewMode = false;
    renderCertificatePanel();
  });

  const handleIssueClick = () => {
    if (state.profile?.certificate) {
      switchTab('panel-certificate');
    } else {
      issueCertificateForActiveCandidate();
    }
  };
  $('#btn-issue-cert-from-lobby')?.addEventListener('click', handleIssueClick);
  $('#btn-result-issue-cert')?.addEventListener('click', handleIssueClick);
  $('#btn-cert-issue-now')?.addEventListener('click', issueCertificateForActiveCandidate);

  $('#btn-print-cert')?.addEventListener('click', () => window.print());
  $('#btn-download-cert-pdf')?.addEventListener('click', (e) => {
    const cert = state.profile?.certificate;
    downloadCertificatePdf({
      certNumber: state.certPreviewMode ? null : cert?.certNumber || null,
      programId: state.activeProgramId,
      btn: e.currentTarget
    });
  });
  $('#btn-download-pdf-hero')?.addEventListener('click', (e) => {
    const cert = state.profile?.certificate;
    downloadCertificatePdf({
      certNumber: state.certPreviewMode ? null : cert?.certNumber || null,
      programId: state.activeProgramId,
      btn: e.currentTarget
    });
  });
  $('#btn-copy-verify-hero')?.addEventListener('click', () => $('#btn-copy-verify-link')?.click());
  $('#btn-copy-verify-link')?.addEventListener('click', async () => {
    const certNumber = state.profile?.certificate?.certNumber;
    if (!certNumber) return;
    const shareUrl = `${window.location.origin}/#verify=${encodeURIComponent(certNumber)}`;
    try {
      await navigator.clipboard?.writeText(shareUrl);
      announce(isEn() ? `Copied verification link for ${certNumber}.` : `Đã sao chép liên kết tra cứu cho chứng nhận ${certNumber}.`);
    } catch {
      announce(`${shareUrl}`);
    }
  });

  $('#verify-search-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = String($('#verify-query')?.value || '').trim();
    await loadRegistry(q);
    if (q) {
      const exact = state.registryItems.find((c) => c.certNumber.toUpperCase() === q.toUpperCase());
      if (exact || /^[A-Z0-9]+-\d{4}-\d{6}$/i.test(q)) {
        await verifyCertificate(q);
      } else if (state.registryItems.length === 1) {
        await verifyCertificate(state.registryItems[0].certNumber);
      }
    }
  });
  $('#verify-program-filter')?.addEventListener('change', () => {
    loadRegistry($('#verify-query')?.value || '');
  });

  $('#dash-program-filter')?.addEventListener('change', loadDashboard);
  $('#dash-scope-filter')?.addEventListener('change', loadDashboard);
  $('#dash-part-filter')?.addEventListener('change', loadDashboard);
  $('#btn-refresh-dashboard')?.addEventListener('click', loadDashboard);

  for (const btn of $$('#dash-topic-tabs .mini-pill')) {
    btn.addEventListener('click', () => {
      state.dashTopicFilter = btn.dataset.topicPart || 'ALL';
      for (const b of $$('#dash-topic-tabs .mini-pill')) b.classList.remove('active');
      btn.classList.add('active');
      renderTopicCompetencyMatrix();
    });
  }

  $('#doc-search-input')?.addEventListener('input', (e) => {
    state.docQuery = e.target.value || '';
    renderLibraryPdfCards();
    renderLibraryModules();
  });
}

async function restoreInitialState() {
  initSidebarAndTheme();
  initTabs();
  initAuthControls();
  initDialogs();
  initEvents();

  try {
    const [healthRes, progRes] = await Promise.all([api('/api/health'), api('/api/programs')]);
    state.rules = healthRes.rules;
    state.programs = progRes.programs || [];
    state.programsById = new Map(state.programs.map((p) => [p.id, p]));
    if (!state.programsById.has(state.activeProgramId) && state.programs[0]) {
      state.activeProgramId = state.programs[0].id;
    }
    populateProgramFilterSelects();
  } catch (err) {
    announce(`Server connection error: ${err.message}`, true);
  }

  try {
    const me = await api(`/api/auth/me?programId=${encodeURIComponent(state.activeProgramId)}`);
    state.authUser = me.authenticated ? me.user : null;
    state.profile = me.profile || null;
  } catch {
    state.authUser = null;
    state.profile = null;
  }

  renderAuthChrome();
  renderHomeCatalog();
  renderExamLobby();
  refreshSidebarCounter();

  const hash = window.location.hash || '';
  if (['#home', '#exam', '#dashboard', '#docs'].includes(hash)) {
    switchTab(`panel-${hash.slice(1)}`, { updateHash: false });
  } else {
    switchTab('panel-home', { updateHash: false });
  }
}

document.addEventListener('DOMContentLoaded', restoreInitialState);
