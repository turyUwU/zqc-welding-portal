/**
 * Bilingual UI Dictionary & Formatting Helpers (VI · EN · Song ngữ VI/EN)
 */

export const SUPPORTED_LANGS = ['vi', 'en', 'bi'];

export const UI_STRINGS = {
  // Document title & Skip link
  docTitle: {
    vi: 'zQC — Cổng Thi & Cấp Chứng Chỉ Thanh Tra Hàn Quốc Tế (AWS CWI, CSWIP, API, IWI, ASME)',
    en: 'zQC — International Welding Inspection Certification Portal (AWS CWI, CSWIP, API, IWI, ASME)',
    bi: 'zQC — Cổng Thi Song Ngữ (VI/EN) AWS CWI, CSWIP, API, IWI & ASME'
  },
  skipLink: { vi: 'Chuyển đến nội dung chính', en: 'Skip to main content' },

  // Sidebar & Header Navigation
  brandSub: { vi: 'CWI · CSWIP · API · IWI', en: 'CWI · CSWIP · API · IWI' },
  quickSearch: { vi: 'Tìm tài liệu...', en: 'Search docs...' },
  grpPortal: { vi: 'CỔNG CHÍNH', en: 'MAIN PORTAL' },
  grpCertDocs: { vi: 'CHỨNG CHỈ & TÀI LIỆU', en: 'CREDENTIALS & DOCS' },
  navHome: { vi: 'Trang chủ', en: 'Home' },
  navHomeCount: { vi: '6 hệ', en: '6 tracks' },
  navExam: { vi: 'Chọn & Thi', en: 'Exam Hub' },
  navDashboard: { vi: 'Dashboard Năng lực', en: 'Analytics' },
  navDashboardTab: { vi: 'Dashboard', en: 'Dashboard' },
  navCertSidebar: { vi: 'Chứng chỉ & In PDF', en: 'Certificates & Print' },
  navCertTab: { vi: 'Chứng chỉ', en: 'Certificates' },
  navVerifySidebar: { vi: 'Tra cứu Chứng chỉ', en: 'Verify Registry' },
  navVerifyTab: { vi: 'Tra cứu', en: 'Verify' },
  navDocsSidebar: { vi: 'Thư viện Tài liệu', en: 'Document Library' },
  navDocsTab: { vi: 'Tài liệu', en: 'Docs' },
  themeLabel: { vi: 'Sáng / Tối', en: 'Light / Dark' },
  langLabel: { vi: 'Ngôn ngữ', en: 'Language' },
  notSignedIn: { vi: 'Chưa đăng nhập', en: 'Not signed in' },
  clickToSignIn: { vi: 'Bấm để đăng nhập', en: 'Click to sign in' },
  signInBtn: { vi: 'Vào', en: 'In' },
  signOutBtn: { vi: 'Thoát', en: 'Out' },
  headerLoginBtn: { vi: 'Đăng nhập', en: 'Sign In' },
  headerLogoutBtn: { vi: 'Thoát', en: 'Sign Out' },

  // Home Panel
  homeHeroTitle: {
    vi: 'Nền Tảng Thi & Đánh Giá Năng Lực Thanh Tra Hàn Quốc Tế',
    en: 'International Welding Inspector Assessment & Certification Portal',
    bi: 'Nền Tảng Thi Song Ngữ (VI/EN) Thanh Tra Hàn Quốc Tế'
  },
  homeHeroLead: {
    vi: 'Đăng nhập bằng tài khoản cá nhân (không yêu cầu CCCD) để chọn chương trình thi AWS CWI, CSWIP 3.1, CSWIP 3.2, API, IWI hoặc ASME & NDT, theo dõi Dashboard phân tích điểm yếu và nhận chứng nhận ký số.',
    en: 'Sign in cleanly without KYC or ID cards to challenge AWS CWI, CSWIP 3.1, CSWIP 3.2, API, IWI, or ASME & NDT modules, analyze competency gaps on the Dashboard, and issue HMAC-signed certificates.',
    bi: 'Hỗ trợ song ngữ Anh–Việt đồng thời trên từng câu hỏi, đáp án, giải thích, Sổ tay quy chuẩn & Chứng chỉ. Không yêu cầu CCCD — chọn ngay AWS CWI, CSWIP 3.1/3.2, API, IWI hoặc ASME.'
  },
  homePrimaryCtaOut: { vi: 'Đăng nhập để chọn phần thi →', en: 'Sign in & select exam →' },
  homePrimaryCtaIn: { vi: 'Vào chọn chương trình & phần thi →', en: 'Select certification track →' },
  homeDocsBtn: { vi: 'Mở Thư viện Tài liệu (12 PDF)', en: 'Open Document Library (12 PDFs)' },
  homeVerifyBtn: { vi: 'Tra cứu Chứng chỉ', en: 'Verify Certificate' },
  homeKpiTracksLabel: { vi: 'Hệ thống chứng chỉ', en: 'Certification tracks' },
  homeKpiTracksVal: { vi: '6 Chương trình', en: '6 Programs' },
  homeKpiTracksNote: { vi: 'AWS · CSWIP · API · IWI · ASME', en: 'AWS · CSWIP · API · IWI · ASME' },
  homeKpiBankLabel: { vi: 'Ngân hàng câu hỏi', en: 'Question bank' },
  homeKpiBankNote: { vi: 'Kèm giải thích & trích dẫn điều khoản', en: 'Bilingual explanations & code citations' },
  homeKpiAnalyticsLabel: { vi: 'Đánh giá năng lực', en: 'Competency evaluation' },
  homeKpiAnalyticsNote: { vi: 'Biểu đồ điểm mạnh / yếu theo chuyên đề', en: 'BOK strengths & improvement gaps' },
  homeKpiDocsLabel: { vi: 'Tài liệu & Công cụ', en: 'References & CBT tools' },
  homeKpiDocsNote: { vi: 'BOS 2017 · API 1104/510/580 · ISO 9712', en: 'BOS 2017 · API 1104/510/580 · ISO 9712' },
  homeCatalogEyebrow: { vi: 'CHỌN LỘ TRÌNH CHỨNG CHỈ KỸ THUẬT', en: 'CHOOSE YOUR CERTIFICATION TRACK' },
  homeCatalogHeading: {
    vi: 'Các Chương Trình Kiểm Tra Năng Lực Hiện Có',
    en: 'Available Welding & NDT Certification Programs'
  },
  homeCatalogLead: {
    vi: 'Nhấn vào bất kỳ thẻ chứng chỉ nào bên dưới để đăng nhập (hoặc vào thẳng phòng thi nếu đã đăng nhập) và chọn phần thi.',
    en: 'Select any certification track below to sign in (or jump straight into the exam lobby if signed in) and start testing.'
  },

  // Exam Hub & Runner
  authGateEyebrow: { vi: 'YÊU CẦU ĐĂNG NHẬP ĐỂ BẮT ĐẦU LÀM BÀI', en: 'SIGN IN REQUIRED TO START TESTING' },
  authGateTitle: {
    vi: 'Đăng Nhập Tài Khoản Để Lưu Kết Quả & Cấp Chứng Chỉ',
    en: 'Sign In to Save Scores & Issue Credentials'
  },
  authGateDesc: {
    vi: 'Không yêu cầu CCCD hoặc giấy khám thị lực — chỉ cần tài khoản (hoặc dùng 1 chạm tài khoản Mẫu QA/QC) là có thể mở toàn bộ đề thi CSWIP, API, AWS CWI, IWI.',
    en: 'No national ID or visual acuity check needed — sign in with your internal account (or 1-click QA/QC demo) to unlock CSWIP, API, AWS CWI & IWI modules.'
  },
  authGateBtn: { vi: 'Đăng nhập / Tạo tài khoản', en: 'Sign In / Create Account' },
  step1Eyebrow: { vi: 'CHỌN CHỨNG CHỈ KHẢO THÍ', en: 'SELECT CERTIFICATION TRACK' },
  step1Heading: { vi: 'Danh Mục Chứng Chỉ & Tiến Độ Của Bạn', en: 'Certification Tracks & Your Progress' },
  optModeLabel: { vi: 'Chế độ', en: 'Mode' },
  modeShortInternal: { vi: 'Chuẩn Nội Bộ', en: 'Scored Exam' },
  modeShortPractice: { vi: 'Ôn + Đáp án', en: 'Practice + Key' },
  optLenLabel: { vi: 'Số câu', en: 'Length' },
  lenQuick: { vi: 'Nhanh 5', en: 'Quick 5' },
  lenStd: { vi: '10 câu', en: '10 Qs' },
  lenStandard: { vi: 'Chuẩn phần', en: 'Standard' },
  lenFull: { vi: 'Full kho', en: 'All Pool' },
  optFocusLabel: { vi: 'Chọn câu', en: 'Selection' },
  focusRandom: { vi: 'Ngẫu nhiên', en: 'Random' },
  focusWeakest: { vi: 'Điểm yếu', en: 'Weak Topics' },
  instantFeedbackLabel: { vi: 'Hiện đáp án ngay', en: 'Instant answer check' },
  modeLegend: { vi: 'Chế độ làm bài', en: 'Exam Mode' },
  modeInternal: {
    vi: 'Thi Chuẩn Nội Bộ (Lưu điểm & cấp chứng nhận)',
    en: 'Internal Qualification (Counted toward certification)'
  },
  modePractice: {
    vi: 'Ôn Tập Nhanh (Không ghi đè điểm cấp bằng)',
    en: 'Quick Practice (Stats tracked, non-qualifying)'
  },
  btnCalc: { vi: 'Máy tính Prometric', en: 'Prometric Calculator' },
  btnBos: { vi: 'Sổ tay BOS 2017', en: 'BOS 2017 Handbook' },
  btnApi: { vi: 'API 1104 Bookmarks (No Ctrl+F)', en: 'API 1104 Bookmarks (No Ctrl+F)' },
  timerRemaining: { vi: 'Còn lại', en: 'Time left' },
  btnFlag: { vi: 'Đánh dấu xem lại', en: 'Flag for review' },
  btnFlagged: { vi: 'Đã gắn cờ xem lại', en: 'Flagged for review' },
  btnPrevQ: { vi: '← Câu trước', en: '← Previous' },
  btnNextQ: { vi: 'Câu tiếp →', en: 'Next →' },
  btnSubmitExam: { vi: 'Nộp bài & Chấm điểm', en: 'Submit & Grade' },
  paletteHeading: { vi: 'Bảng câu hỏi', en: 'Question Palette' },
  legAnswered: { vi: 'Đã chọn', en: 'Answered' },
  legFlagged: { vi: 'Gắn cờ', en: 'Flagged' },
  legCurrent: { vi: 'Đang xem', en: 'Current' },
  btnAbortExam: { vi: 'Thoát về chọn phần thi', en: 'Exit to Exam Lobby' },
  btnRetakePart: { vi: 'Thi lại phần này (Xáo đề mới)', en: 'Retake Part (New Shuffle)' },
  btnBackLobby: { vi: '← Quay lại chọn phần thi', en: '← Back to Programs' },
  btnViewDash: { vi: 'Xem Dashboard Năng lực', en: 'Open Competency Dashboard' },
  resTopicHeading: { vi: 'Đánh giá & Phân tích theo chuyên đề', en: 'Topic Breakdown & Evaluation' },
  resReviewHeading: { vi: 'Giải thích chi tiết & Trích dẫn quy chuẩn', en: 'Detailed Explanations & Code References' },

  // Dashboard
  dashEyebrow: {
    vi: 'PHÂN TÍCH HIỆU SUẤT & NĂNG LỰC ĐA CHƯƠNG TRÌNH',
    en: 'MULTI-PROGRAM PERFORMANCE & BOK ANALYTICS'
  },
  dashHeading: {
    vi: 'Dashboard Lượt Test Bài & Đánh Giá Năng Lực',
    en: 'Attempts Telemetry & Competency Evaluation Dashboard'
  },
  dashScopeAll: { vi: 'Toàn bộ hệ thống', en: 'All System Attempts' },
  dashScopeMine: { vi: 'Chỉ bài của tôi', en: 'My Attempts Only' },
  dashPartAll: { vi: 'Tất cả phần', en: 'All Parts' },
  btnRefresh: { vi: 'Làm mới', en: 'Refresh' },
  kpiTotalAttempts: { vi: 'Tổng lượt test bài', en: 'Total Attempts' },
  kpiPassRate: { vi: 'Tỷ lệ đạt chuẩn', en: 'Pass Rate' },
  kpiAvgScore: { vi: 'Điểm trung bình', en: 'Average Score' },
  kpiCerts: { vi: 'Chứng nhận đã cấp', en: 'Issued Certificates' },
  dashProgHeading: {
    vi: 'Thống Kê Theo Từng Chương Trình (AWS CWI · CSWIP 3.1/3.2 · API · IWI · ASME)',
    en: 'Breakdown by Certification Track (AWS CWI · CSWIP 3.1/3.2 · API · IWI · ASME)'
  },
  dashChartHeading: {
    vi: 'Biểu Đồ Điểm Trung Bình & Đỉnh Theo Phần Thi',
    en: 'Average vs Peak Score by Exam Part'
  },
  dashChartSub: {
    vi: 'Đường đứt nét cam đánh dấu mốc đạt 72%.',
    en: 'Dashed amber line marks the 72% passing benchmark.'
  },
  dashGaugeHeading: { vi: 'Mức Độ Sẵn Sàng & Đánh Giá Tổng Hợp', en: 'Readiness Index & Overall Evaluation' },
  dashMatrixHeading: { vi: 'Ma Trận Năng Lực Theo Chuyên Đề BOK', en: 'BOK Topic Competency Matrix' },
  dashMatrixSub: {
    vi: 'Tổng hợp từ kết quả trả lời thực tế của các bài đã nộp.',
    en: 'Aggregated from actual question responses across submitted attempts.'
  },
  dashStrengthsHeading: { vi: 'Điểm Mạnh (≥ 72%)', en: 'Strengths (≥ 72%)' },
  dashWeakHeading: { vi: 'Cần Củng Cố (< 72%)', en: 'Needs Improvement (< 72%)' },
  dashDeptHeading: { vi: 'Thống Kê Theo Bộ Phận / Đơn Vị', en: 'Performance by Department / Unit' },
  dashDeptSub: { vi: 'Tỷ lệ đạt & điểm trung bình theo đơn vị tham gia kiểm tra.', en: 'Pass rate and average scores across participating teams.' },
  dashLogsHeading: { vi: 'Nhật Ký Các Lượt Test Bài & Đánh Giá Chi Tiết', en: 'Recent Exam Attempts & Evaluation Log' },
  dashLogsSub: {
    vi: 'Nhấn Xem đánh giá để mở phân tích chuyên đề và từng câu trả lời của bài thi.',
    en: 'Click View Evaluation to inspect topic mastery and question-by-question review.'
  },
  thCandidate: { vi: 'Thí sinh', en: 'Candidate' },
  thProgram: { vi: 'Chương trình', en: 'Program' },
  thPart: { vi: 'Phần thi', en: 'Part' },
  thMode: { vi: 'Chế độ', en: 'Mode' },
  thScore: { vi: 'Điểm số', en: 'Score' },
  thDuration: { vi: 'Thời gian', en: 'Duration' },
  thEval: { vi: 'Đánh giá', en: 'Evaluation' },
  thDetails: { vi: 'Chi tiết', en: 'Details' },

  // Certificate & Verify
  certBarLabel: { vi: 'Xem / Phát hành chứng nhận cho chương trình', en: 'View / Issue Certificate for Program' },
  btnCertGoExam: { vi: 'Đi tới Chọn & Thi', en: 'Go to Exam Hub' },
  btnCertPreview: { vi: 'Xem mẫu Bằng & Thẻ', en: 'Preview Specimen Diploma' },
  btnCertClosePreview: { vi: '← Quay lại Tiến độ', en: '← Back to Progress' },
  btnCopyVerify: { vi: 'Sao chép link tra cứu', en: 'Copy Verification Link' },
  btnPrintCert: { vi: 'In trực tiếp', en: 'Print Dialog' },
  btnDownloadPdf: { vi: 'Tải PDF Bằng', en: 'Download PDF' },
  verifyTitle: {
    vi: 'Cổng Tra Cứu & Xác Minh Chứng Nhận Công Khai',
    en: 'Public Certificate Verification & HMAC Registry'
  },
  verifyDesc: {
    vi: 'Tra cứu chứng nhận theo chương trình (AWS CWI, CSWIP 3.1/3.2, API, IWI, ASME), họ tên hoặc mã chứng nhận và xác thực chữ ký số HMAC-SHA256.',
    en: 'Search issued certificates by track (AWS CWI, CSWIP 3.1/3.2, API, IWI, ASME), holder name, or certificate number and validate HMAC-SHA256 digital signatures.'
  },
  verifyQueryLabel: { vi: 'Từ khóa tra cứu (Số chứng nhận, Họ tên, Bộ phận)', en: 'Search keyword (Cert #, Name, Department)' },
  verifyQueryPlaceholder: {
    vi: 'VD: CWI-2026-841104, CSWIP31, NGUYEN MINH DUC...',
    en: 'e.g., CWI-2026-841104, CSWIP31, NGUYEN MINH DUC...'
  },
  verifyProgLabel: { vi: 'Chương trình', en: 'Program' },
  verifyBtn: { vi: 'Tra cứu', en: 'Search' },
  thCertNo: { vi: 'Số Chứng Nhận', en: 'Certificate #' },
  thDept: { vi: 'Bộ phận', en: 'Department' },
  thAvgPct: { vi: 'Điểm TB', en: 'Avg Score' },
  thEffective: { vi: 'Hiệu lực', en: 'Effective' },
  thStatus: { vi: 'Trạng thái', en: 'Status' },
  thActions: { vi: 'Thao tác', en: 'Actions' },

  // Docs
  docsEyebrow: { vi: 'THƯ VIỆN TÀI LIỆU & QUY CHUẨN KỸ THUẬT', en: 'REFERENCE DOCUMENTS & TECHNICAL HANDBOOK' },
  docsTitle: { vi: 'Tài Liệu Gốc PDF & Sổ Tay Ôn Tập Trọng Tâm', en: 'Source PDF Library & Revision Handbook' },
  docsLead: {
    vi: 'Đọc trực tiếp 12 tài liệu tiêu chuẩn PDF (AWS, API, ASME, ISO 9712, NORSOK) từ Google Drive & tra cứu sổ tay ôn tập trọng tâm.',
    en: 'Read all 12 official & Google Drive standard PDFs (AWS, API, ASME, ISO 9712, NORSOK) inline or search the technical handbook.'
  },
  docsPdfsHeading: {
    vi: 'Tài Liệu PDF Gốc & Tiêu Chuẩn Chuyên Ngành (12 PDF)',
    en: 'Source PDFs & Engineering Standards (12 PDFs)'
  },
  docsSearchPlaceholder: {
    vi: 'Tìm nhanh: undercut, Heat Input, ISO 9712, API 510, NORSOK...',
    en: 'Search keywords: undercut, Heat Input, ISO 9712, API 510, NORSOK...'
  },
  docsHandbookHeading: {
    vi: 'Sổ Tay Tóm Tắt Quy Chuẩn & Công Thức Theo Phần Thi',
    en: 'Standards Summary & Key Equations by Module'
  },

  // Auth Dialog & Other Dialogs
  authSubtitle: {
    vi: 'Chọn tài khoản để mở CSWIP 3.1/3.2, API, AWS CWI, IWI & ASME (không cần CCCD)',
    en: 'Access CSWIP 3.1/3.2, API, AWS CWI, IWI & ASME modules (no KYC / ID required)'
  },
  authTabLogin: { vi: 'Đăng nhập', en: 'Sign In' },
  authTabRegister: { vi: 'Tạo tài khoản mới', en: 'Create Account' },
  authQuickDemo: {
    vi: 'Vào nhanh bằng Tài khoản Mẫu QA/QC (1 chạm)',
    en: '1-Click Quick Demo Login (QA/QC Engineer)'
  },
  lblLoginUser: { vi: 'Tên đăng nhập hoặc Email *', en: 'Username or Email *' },
  lblLoginPass: { vi: 'Mật khẩu *', en: 'Password *' },
  btnSubmitLogin: { vi: 'Đăng nhập & Chọn phần thi', en: 'Sign In & Open Exams' },
  lblRegName: { vi: 'Họ và tên hiển thị trên chứng chỉ *', en: 'Full Name (shown on Certificate) *' },
  lblRegDept: { vi: 'Bộ phận / Đơn vị', en: 'Department / Team' },
  lblRegUser: { vi: 'Tên đăng nhập (không dấu, viết liền) *', en: 'Username (letters, digits, ., _) *' },
  lblRegPass: { vi: 'Mật khẩu *', en: 'Password *' },
  btnSubmitReg: { vi: 'Tạo tài khoản & Vào chọn đề thi', en: 'Create Account & Start Exams' },
  calcTitle: { vi: 'Máy Tính Khoa Học Prometric (Non-Programmable)', en: 'Prometric Scientific Calculator (Non-Programmable)' },
  calcTip: {
    vi: 'Hỗ trợ chuyển đổi nhanh: nhân 25.4 (in → mm), × 145.038 (MPa → psi).',
    en: 'Quick conversions: × 25.4 (in → mm), × 145.038 (MPa → psi).'
  },
  pdfDownloadBtn: { vi: 'Tải về PDF', en: 'Download PDF' },
  footerText: {
    vi: 'zQC International Certification Suite — Hệ thống khảo thí, đánh giá năng lực và cấp chứng chỉ thanh tra hàn quốc tế (AWS CWI, CSWIP 3.1/3.2, API, IWI & ASME/NDT).',
    en: 'zQC International Certification Suite — International Welding & NDT Inspection Assessment, Analytics & Accredited Qualification Registry.'
  },
  footerColTracks: { vi: 'Chương Trình Khảo Thí', en: 'Certification Tracks' },
  footerColResources: { vi: 'Tài Nguyên & Xác Minh', en: 'Resources & Registry' },
  footerStandardsMeta: {
    vi: 'Quy chuẩn áp dụng: API 1104 (22nd) · BOS 2017 Metric · EN ISO 5817 · ASME IX/V',
    en: 'Standards Covered: API 1104 (22nd Ed.) · BOS 2017 Metric · EN ISO 5817 · ASME IX/V'
  },
  footerLegalLeft: {
    vi: '© zQC Welding Inspection Academy — Nền tảng đào tạo & chuẩn hóa năng lực QA/QC Hàn (VI · EN · Song ngữ)',
    en: '© zQC Welding Inspection Academy — QA/QC Welding Inspection Training & Qualification Platform (VI · EN · Bilingual)'
  },
  footerLegalRight: {
    vi: 'Ký số HMAC-SHA256 · Không yêu cầu CCCD',
    en: 'HMAC-SHA256 Registry · Zero KYC'
  }
};

export function uiText(lang, key) {
  const entry = UI_STRINGS[key];
  if (!entry) return '';
  if (lang === 'en') return entry.en || entry.vi;
  if (lang === 'bi' && entry.bi) return entry.bi;
  return entry.vi;
}

export function applyStaticI18n(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'vi';
  document.title = uiText(lang, 'docTitle');

  for (const node of document.querySelectorAll('[data-i18n]')) {
    const val = uiText(lang, node.dataset.i18n);
    if (val) node.textContent = val;
  }
  for (const node of document.querySelectorAll('[data-i18n-placeholder]')) {
    const val = uiText(lang, node.dataset.i18nPlaceholder);
    if (val) node.setAttribute('placeholder', val);
  }
  for (const node of document.querySelectorAll('[data-i18n-aria]')) {
    const val = uiText(lang, node.dataset.i18nAria);
    if (val) node.setAttribute('aria-label', val);
  }
}

export function pickText(viVal, enVal, lang) {
  if (lang === 'en') return enVal || viVal || '';
  return viVal || enVal || '';
}
