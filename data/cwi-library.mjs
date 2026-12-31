import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { API_1104_BOOKMARKS, BOS_2017_BOOKMARKS, EXAM_RULES } from './cwi-data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_CWI_DIR = path.resolve(__dirname, '..', '..', 'CWI');

export const DRIVE_LIBRARY_META = {
  folderId: '1_CxoSMEUn70ALa_Fkd_1YeI7EJvO7bXL',
  folderUrl: 'https://drive.google.com/drive/folders/1_CxoSMEUn70ALa_Fkd_1YeI7EJvO7bXL',
  titleVi: 'Kho Tài Liệu & Tiêu Chuẩn Kỹ Thuật Hàn – NDT (Google Drive)',
  titleEn: 'Welding QC, NDT & Inspection Standards Library (Google Drive)',
  summaryVi:
    'Tích hợp trực tiếp từ thư mục Google Drive chia sẻ: 01 QLHT Hàn (ISO 3834), 02 WPS/PQR (ISO 15614/9606), 03 Mức chất lượng (ISO 5817/6520-1/TCVN 7472), 04 NDT (VT/PT/MT/UT/RT, IAEA TCS-13/52/67, ISO 9712), 05 Thiết bị áp lực (API 510/580, ASME VIII/B31.3/PCC-2, TCVN 6008), 06 AWS QC1/B5.1/D1.1 & Offshore NORSOK M-501.',
  summaryEn:
    'Synced from the shared Google Drive repository covering ISO 3834 QMS, WPS/PQR (ISO 15614/9606), Weld Quality (ISO 5817/6520-1/TCVN 7472), NDT (IAEA TCS-13/52/67, ISO 9712:2021), Pressure Equipment (API 510/580, ASME B31.3/PCC-2, TCVN 6008), AWS QC1/B5.1:2025/D1.1:2025, and NORSOK M-501.',
  folders: [
    {
      code: '01 · ISO 3834',
      nameVi: 'Quản lý Hệ thống Chất lượng Hàn (ISO 3834-2/3/4 & ISO 9001)',
      nameEn: 'Welding Quality Systems (ISO 3834-2/3/4 & ISO 9001)'
    },
    {
      code: '02 · WPS / PQR',
      nameVi: 'Quy trình hàn & Tay nghề thợ hàn (ISO 15614, ISO 9606-1, AWS D1.1, ASME IX)',
      nameEn: 'WPS/PQR & Welder Qualification (ISO 15614, ISO 9606-1, AWS D1.1, ASME IX)'
    },
    {
      code: '03 · Mức Chất Lượng',
      nameVi: 'Nghiệm thu mối hàn & Khuyết tật (ISO 5817, ISO 6520-1, TCVN 7472:2005)',
      nameEn: 'Acceptance Levels & Imperfections (ISO 5817, ISO 6520-1, TCVN 7472:2005)'
    },
    {
      code: '04 · NDT & ISO 9712',
      nameVi: 'VT / PT / MT / UT / RT · IAEA TCS-13/52/67 · TECDOC-628 · ISO 9712:2021',
      nameEn: 'NDT VT/PT/MT/UT/RT · IAEA TCS-13/52/67 · TECDOC-628 · ISO 9712:2021'
    },
    {
      code: '05 · Áp lực & Sửa chữa',
      nameVi: 'API 510 (2022) · API 580 RBI · ASME B31.3 · ASME PCC-2 · TCVN 6008',
      nameEn: 'API 510 (2022) · API 580 RBI · ASME B31.3 · ASME PCC-2 · TCVN 6008'
    },
    {
      code: '06 · Inspector & Offshore',
      nameVi: 'AWS QC1:2016 · AWS B5.1:2025 · AWS D1.1:2025 · NORSOK M-501',
      nameEn: 'AWS QC1:2016 · AWS B5.1:2025 · AWS D1.1:2025 · NORSOK M-501'
    }
  ]
};

export const SOURCE_PDF_FILES = [
  {
    slug: 'bos-2017-metric.pdf',
    fileName: '2017-CWI-Part-B-BOS-Metric.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, '2017-CWI-Part-B-BOS-Metric.pdf'),
    group: 'CORE_CWI',
    part: 'Part B',
    badge: 'Open-Book chính thức · Metric (mm)',
    title: '2017 AWS CWI Part B Book of Specifications (Metric)',
    pages: '60 trang',
    sizeLabel: '1.1 MB',
    description:
      'Sổ tay quy chuẩn & giới hạn nghiệm thu Part B thực hành hệ Metric: Structural Steel (Table 1–3), Pipeline (Table 4), Pressure Piping (Table 5), WPS/WPQ (Table 6–15) & Công thức Annex V.'
  },
  {
    slug: 'api-1104-22nd.pdf',
    fileName: 'Part C - API 1104 22nd Edition July 2021.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'Part C - API 1104 22nd Edition July 2021.pdf'),
    group: 'CORE_CWI',
    part: 'Part C',
    badge: 'Open-Book chính thức · 22nd Ed. (2021)',
    title: 'API Standard 1104 — Welding of Pipelines and Related Facilities',
    pages: '168 trang PDF',
    sizeLabel: '4.6 MB',
    description:
      'Ấn bản 22 hiện hành áp dụng trong phòng thi Prometric CBT (trình đọc Bookmarks tắt Ctrl+F). Trọng tâm: Section 5 Cat I/II, Section 6 Thợ hàn, Section 9 NDT/Table 8 Undercut & Section 10 Repair.'
  },
  {
    slug: 'part-a-wit-2008.pdf',
    fileName: 'Part A - Welding Inspection Technology 2008 - CWI.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'Part A - Welding Inspection Technology 2008 - CWI.pdf'),
    group: 'CORE_CWI',
    part: 'Part A',
    badge: 'Giáo trình tham khảo · Closed-Book',
    title: 'AWS Welding Inspection Technology (Part A — WIT 2008)',
    pages: 'Giáo trình gốc AWS',
    sizeLabel: '29.4 MB',
    description:
      'Tài liệu nền tảng cho Part A (Closed-Book): 10 mô-đun về nhiệm vụ thanh tra viên, thuật ngữ A3.0, ký hiệu hàn/NDE A2.4, quy trình hàn hồ quang, luyện kim, khuyết tật & NDT.'
  },
  {
    slug: 'aws-qc1-2016.pdf',
    fileName: 'AWS-QC1-2016-CWI-Standard.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'AWS-QC1-2016-CWI-Standard.pdf'),
    group: 'AWS_ISO',
    part: 'AWS QC1',
    badge: 'Google Drive · Quy chế CWI/CAWI/SCWI',
    title: 'AWS QC1:2016 — Specification for AWS Certification of Welding Inspectors',
    pages: '32 trang',
    sizeLabel: '294 KB',
    description:
      'Quy chuẩn chính thức cấp bằng SCWI/CWI/CAWI: yêu cầu thị lực Jaeger J2 (≤ 1 năm), hạn nộp khám mắt 60 ngày, quy tắc Split Exam, đạo đức nghề nghiệp §11 & tái chứng nhận 9 năm (80 PDHs).'
  },
  {
    slug: 'aws-b5-1-2025.pdf',
    fileName: 'AWS-B5.1-2025-Welding-Inspectors.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'AWS-B5.1-2025-Welding-Inspectors.pdf'),
    group: 'AWS_ISO',
    part: 'AWS B5.1',
    badge: 'Google Drive · Ấn bản 2025 mới nhất',
    title: 'AWS B5.1:2025 — Qualification of Welding Inspectors',
    pages: '28 trang',
    sizeLabel: '267 KB',
    description:
      'Quy định năng lực bậc AWI/WI/SWI (Table 5.1), khung thâm niên thay thế bằng cấp (5–15 năm), chuẩn thị lực 7.1 & tỷ trọng kiến thức đề thi WI/AWI/SWI (Tables 8.1–8.2).'
  },
  {
    slug: 'aws-d1-1-2025.pdf',
    fileName: 'AWS-D1.1-2025-Preview.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'AWS-D1.1-2025-Preview.pdf'),
    group: 'AWS_ISO',
    part: 'AWS D1.1',
    badge: 'Google Drive · Ấn bản 2025 (25th Ed.)',
    title: 'AWS D1.1/D1.1M:2025 — Structural Welding Code—Steel (Overview)',
    pages: '26 trang',
    sizeLabel: '1.1 MB',
    description:
      'Cập nhật 25th Ed. (2025) cho kết cấu thép: bỏ AWS A5.36, tách Clause 5 Prequalification WPS & Clause 6 Qualification, nâng cấp kiểm tra MT/PT/Visual Clause 8 & Annex S vật liệu nền mới.'
  },
  {
    slug: 'iso-9712-2021.pdf',
    fileName: 'ISO-9712-2021-NDT-Qualification.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'ISO-9712-2021-NDT-Qualification.pdf'),
    group: 'AWS_ISO',
    part: 'ISO 9712',
    badge: 'Google Drive · NDT Qualification 2021',
    title: 'ISO 9712:2021 — Qualification and Certification of NDT Personnel',
    pages: '52 trang',
    sizeLabel: '575 KB',
    description:
      'Chuẩn quốc tế cấp bậc NDT Level 1/2/3 cho 10 phương pháp (Table 1): số ngày đào tạo (Table 2), kinh nghiệm công nghiệp (Table 3), thị lực J1 hàng năm (§7.4), điểm đỗ ≥ 70%, gia hạn 5 năm & tái thi 10 năm.'
  },
  {
    slug: 'api-510-2022.pdf',
    fileName: 'API-510-2022-Pressure-Vessel.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'API-510-2022-Pressure-Vessel.pdf'),
    group: 'API_ASME_OFFSHORE',
    part: 'API 510',
    badge: 'Google Drive · 11th Ed. (Oct 2022)',
    title: 'API 510 — Pressure Vessel Inspection Code (11th Edition)',
    pages: '83 trang',
    sizeLabel: '1.2 MB',
    description:
      'Quy chuẩn kiểm tra bình chịu áp lực đang vận hành: tốc độ ăn mòn LT/ST, tuổi thọ còn lại & chu kỳ 1/2 remaining life (tối đa 10 năm), hoãn hạn Simplified Deferral 10%/6 tháng, công thức miếng vá d = 4√Rt & hàn CDW.'
  },
  {
    slug: 'api-580-rbi.pdf',
    fileName: 'API-580-Risk-Based-Inspection.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'API-580-Risk-Based-Inspection.pdf'),
    group: 'API_ASME_OFFSHORE',
    part: 'API 580',
    badge: 'Google Drive · Risk-Based Inspection',
    title: 'API RP 580 — Risk-Based Inspection (RBI) Framework',
    pages: '60 trang',
    sizeLabel: '448 KB',
    description:
      'Phương pháp luận kiểm tra dựa trên rủi ro (Risk = POF × COF), phân tích Qualitative vs Quantitative (QRA/Event Tree), 4 nhóm cơ chế hư hỏng chính & quy trình cập nhật RBI.'
  },
  {
    slug: 'asme-pcc-2.pdf',
    fileName: 'ASME-PCC-2-Equipment-Repair.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'ASME-PCC-2-Equipment-Repair.pdf'),
    group: 'API_ASME_OFFSHORE',
    part: 'ASME PCC-2',
    badge: 'Google Drive · Repair & Testing',
    title: 'ASME PCC-2 — Repair of Pressure Equipment and Piping Guide',
    pages: '53 trang',
    sizeLabel: '171 KB',
    description:
      'Hướng dẫn sửa chữa sau chế tạo: ống bọc gia cường Type A vs chứa áp Type B (Art. 2.6), hàn đang vận hành ISW (Art. 2.10), phương án thay thế gia nhiệt/PWHT, bọc composite (Part 4) & NDT thay thế thử áp (Art. 5.3).'
  },
  {
    slug: 'asme-b31-3.pdf',
    fileName: 'ASME-B31.3-Process-Piping-Ref.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'ASME-B31.3-Process-Piping-Ref.pdf'),
    group: 'API_ASME_OFFSHORE',
    part: 'ASME B31.3',
    badge: 'Google Drive · Process Piping Reference',
    title: 'ASME B31.3 — Process Piping Code Reference Edition',
    pages: '554 trang (Bản Scan)',
    sizeLabel: '298 KB',
    description:
      'Tài liệu tra cứu đường ống công nghệ B31.3 trong bộ Drive: phân cấp dịch vụ Normal / Category D / Category M / Severe Cyclic, tỷ lệ chụp RT ngẫu nhiên 5% vs 100%, kiểm tra độ cứng & thử áp.'
  },
  {
    slug: 'norsok-m501.pdf',
    fileName: 'NORSOK-M501-Coating-Standard.pdf',
    fullPath: path.join(WORKSPACE_CWI_DIR, 'NORSOK-M501-Coating-Standard.pdf'),
    group: 'API_ASME_OFFSHORE',
    part: 'NORSOK M-501',
    badge: 'Google Drive · Offshore Surface Coating',
    title: 'NORSOK Standard M-501 (Ed. 6) — Surface Preparation & Protective Coating',
    pages: '32 trang',
    sizeLabel: '280 KB',
    description:
      'Chuẩn sơn phủ công trình biển Offshore: làm sạch Sa 2½ & xử lý cạnh sắc ISO 8501-3 P3 (R ≥ 2 mm), điều kiện RH ≤ 85% & ΔT ≥ 3°C trên điểm sương, test muối Bresle ≤ 20 mg/m², DFT ISO 19840 & Holiday ISO 29601.'
  }
];

export const DOC_MODULES = [
  {
    id: 'rules',
    category: 'Quy chế & Điểm số',
    title: 'Quy chế khảo thí AWS CWI & Cách tính điểm',
    summary: 'Tổng hợp ngưỡng đỗ 72%, làm tròn xuống, phân hạng CWI/CAWI và chu kỳ chứng nhận.',
    sections: [
      {
        heading: 'Cấu trúc 3 phần thi & Thời lượng chuẩn AWS',
        items: [
          `Part A (Fundamentals — Closed-Book): ${EXAM_RULES.parts.A.officialQuestions} câu (${EXAM_RULES.parts.A.scoredQuestions} tính điểm) · ${EXAM_RULES.parts.A.durationMinutes} phút. Dùng máy tính khoa học Prometric, không mở tài liệu.`,
          `Part B (Practical — Open-Book BOS 2017 Metric): ${EXAM_RULES.parts.B.officialQuestions} câu thực hành mẫu nhựa & dụng cụ · ${EXAM_RULES.parts.B.durationMinutes} phút.`,
          `Part C (Codebook — API 1104 22nd Ed.): ${EXAM_RULES.parts.C.officialQuestions} câu (${EXAM_RULES.parts.C.scoredQuestions} tính điểm) · ${EXAM_RULES.parts.C.durationMinutes} phút. Chỉ điều hướng bằng Bookmarks (tắt Ctrl+F).`
        ]
      },
      {
        heading: 'Quy tắc chấm điểm & Cấp chứng nhận nội bộ',
        items: [
          'Điểm mỗi phần làm tròn xuống số nguyên gần nhất (Math.floor(Đúng / Tổng × 100)).',
          'Mức CWI: Đạt tối thiểu 72% ở TỪNG phần (Part A, B, C) và điểm trung bình cộng ≥ 72%.',
          'Mức CAWI: Từ 60% đến 71% ở từng phần (cả 3 phần ≥ 60% nhưng chưa đạt cả 3 phần ≥ 72%).',
          'Trong cổng nội bộ này, đề thi được rút ngẫu nhiên từ kho tài liệu cập nhật và tự động xáo trộn thứ tự câu hỏi + đáp án A/B/C/D để chống học vẹt.'
        ]
      }
    ]
  },
  {
    id: 'part-a',
    category: 'Part A · Nền tảng',
    title: 'Sổ tay ôn tập 11 chuyên đề BOK Part A (Closed-Book)',
    summary: 'Các định nghĩa, ký hiệu hàn A2.4, quy trình hàn và công thức tính toán trọng tâm hay ra thi.',
    sections: [
      {
        heading: 'Ký hiệu hàn & Quy trình (AWS A2.4 & Processes)',
        items: [
          'Quy tắc phía mũi tên (Arrow Side / Other Side): Thông số dưới đường tham chiếu = Phía mũi tên; trên đường tham chiếu = Phía đối diện; cả 2 bên hoặc vòng tròn tại gấp khúc = Hàn xung quanh (Weld All Around).',
          'Hàn góc (Fillet Weld): Tam giác vuông bên trái kích thước là cạnh/chân (Leg size) trừ khi ghi "a" hoặc trong ngoặc chỉ cổ hàn hiệu quả; cạnh đứng của tam giác LUÔN nằm bên trái.',
          'GMAW chế độ Short-Circuiting (GMAW-S): Dễ thiếu ngấu (LOF) khi hàn thép dày nếu không kiểm soát kỹ năng lượng đường; SAW nổi bật tốc độ đắp rất cao nhưng chủ yếu hàn sấp (1G/1F) & ngang (2F).',
          'FCAW-G (dùng khí CO2/Ar-CO2) khác FCAW-S (tự bảo vệ không khí ngoài, nhạy cảm điện áp & vươn dây CTWD).'
        ]
      },
      {
        heading: 'Công thức tính toán & Kiểm tra không phá hủy (NDE)',
        items: [
          'Nhiệt lượng đường hàn (Heat Input — Metric): H (kJ/mm) = (Điện áp V × Dòng điện A × 0.06) / Tốc độ hàn (mm/phút).',
          'Ứng suất kéo cực hạn (UTS — Metric): UTS (MPa) = Lực kéo đứt (kN) / Diện tích mặt cắt ngang (mm²) × 1000.',
          'So sánh NDE: PT phát hiện khuyết tật hở ra bề mặt trên mọi vật liệu không xốp; MT phát hiện bề mặt & gần bề mặt nhưng CHỈ dùng cho vật liệu sắt từ; RT nhạy khuyết tật thể tích (xỉ, rỗ khí); UT nhạy khuyết tật phẳng (LOF, nứt).'
        ]
      }
    ]
  },
  {
    id: 'part-b',
    category: 'Part B · BOS 2017 Metric',
    title: 'Hệ quy chuẩn & Dụng cụ đo kiểm Part B Practical (Metric)',
    summary: 'Toàn bộ giới hạn dung sai BOS 2017 Metric (Tr. 1–60) và hướng dẫn sử dụng bộ Kit đo kiểm.',
    sections: BOS_2017_BOOKMARKS.map((sec) => ({
      heading: sec.title,
      items: sec.summary ? [sec.summary, ...sec.content] : sec.content
    }))
  },
  {
    id: 'part-c',
    category: 'Part C · API 1104 (22nd Ed.)',
    title: 'Chỉ mục Bookmarks API 1104 22nd Edition (July 2021)',
    summary: 'Tra cứu nhanh các bảng và điều khoản trọng tâm API 1104 mà không phụ thuộc Ctrl+F.',
    sections: API_1104_BOOKMARKS.map((sec) => ({
      heading: sec.title,
      items: sec.content
    }))
  },
  {
    id: 'drive-qc-iso',
    category: 'Drive · ISO 3834 & 6520-1',
    title: 'Quản lý Chất lượng Hàn (ISO 3834) & Phân loại Khuyết tật (ISO 6520-1 / TCVN 7472)',
    summary: 'Hệ thống tài liệu Drive thư mục 01–03: ISO 3834-2/3/4, WPS/PQR ISO 15614-1, tay nghề thợ hàn ISO 9606-1 & 6 nhóm khuyết tật ISO 6520-1.',
    sections: [
      {
        heading: 'ISO 3834-2/3/4 & Quản lý WPS/PQR (Thư mục Drive 01–02)',
        items: [
          'ISO 3834 gồm 3 cấp yêu cầu chất lượng: Part 2 (Comprehensive — Toàn diện cho kết cấu trọng yếu), Part 3 (Standard — Tiêu chuẩn), Part 4 (Elementary — Cơ bản).',
          'Điều phối viên hàn (RWC — ISO 14731) giám sát rà soát hợp đồng/thiết kế, hiệu chuẩn máy hàn (ISO 17662), quản lý vật liệu hàn & hồ sơ truy xuất.',
          'Phân biệt WPQR/PQR (ISO 15614-1: đánh giá quy trình hàn bằng mẫu thử phá hủy + NDT) và WPQ/Chứng chỉ thợ hàn (ISO 9606-1: duy trì chữ ký xác nhận mỗi 6 tháng liên tục).'
        ]
      },
      {
        heading: 'Phân loại khuyết tật ISO 6520-1 & Mức chất lượng ISO 5817 / TCVN 7472:2005',
        items: [
          '6 nhóm khuyết tật chính theo ISO 6520-1: Nhóm 1 (Cracks — Nứt), Nhóm 2 (Cavities — Lỗ rỗng/Rỗ khí 2011–2017), Nhóm 3 (Solid inclusions — Ngậm xỉ/Vonfram), Nhóm 4 (Lack of fusion/penetration — 401/402), Nhóm 5 (Imperfect shape — Cháy cạnh 501, Lồi 503), Nhóm 6 (Miscellaneous — Cháy hồ quang, bắn tóe).',
          'Ba mức chất lượng nghiệm thu ISO 5817 (TCVN 7472:2005 tương đương): Level D (Moderate), Level C (Intermediate), Level B (Stringent — Khắt khe nhất cho kết cấu áp lực/chu kỳ mỏi).'
        ]
      }
    ]
  },
  {
    id: 'drive-ndt-9712',
    category: 'Drive · NDT & ISO 9712',
    title: 'Nhân sự NDT ISO 9712:2021 & Quy trình Thực hành IAEA (VT/PT/MT/UT/RT)',
    summary: 'Tổng hợp từ PDF ISO 9712:2021 và bộ giáo trình IAEA TCS-13 / TCS-52 / TCS-67 / TECDOC-628 trong thư mục Drive 04.',
    sections: [
      {
        heading: 'Chuẩn năng lực & Thị lực Nhân sự NDT — ISO 9712:2021',
        items: [
          '10 phương pháp NDT (Table 1): AT, ET, LT, MT, PT, RT, ST, TT, UT, VT. Điểm đỗ tối thiểu ≥ 70% trên mọi phần thi (General, Specific, Practical, NDT Instruction).',
          'Cấp bậc: Level 1 (thao tác theo hướng dẫn viết sẵn, KHÔNG được giải đoán hay chọn kỹ thuật), Level 2 (chọn kỹ thuật, soạn hướng dẫn Level 1, đánh giá & báo cáo), Level 3 (phê duyệt quy trình, thiết lập tiêu chí nghiệm thu).',
          'Thị lực (§7.4): Kiểm tra thị lực gần hàng năm (Jaeger No. 1 hoặc Times Roman N4.5 ở khoảng cách ≥ 30 cm / ISO 18490); kiểm tra sắc giác (Ishihara 24 bản) tối thiểu 5 năm/lần.',
          'Thời hạn chứng chỉ tối đa 5 năm (gia hạn Structured Credit System ≥ 100 điểm hoặc thi thực hành ≥ 50% mẫu) và tái chứng nhận mỗi 10 năm. Giám khảo không được chấm thí sinh mình trực tiếp đào tạo trong vòng 2 năm (§5.8.2).'
        ]
      },
      {
        heading: 'NDT Thực hành theo IAEA TCS-13, TCS-52, TCS-67 & TECDOC-628',
        items: [
          'VT trực tiếp (ISO 17637): Khoảng cách mắt tới bề mặt ≤ 600 mm, góc nhìn ≥ 30°, độ rọi tối thiểu ≥ 500 lx (tối thiểu 350 lx cho kiểm tra sơ bộ).',
          'PT (ISO 3452-1): 6 bước chuẩn — Làm sạch sơ bộ → Phun thấm (dwell time) → Lau/Rửa chất thấm dư → Phun hiện hình (developer) → Đọc kết quả (10–60 phút) → Làm sạch sau thử.',
          'UT & RT (IAEA TCS-52/67 & TECDOC-628): Hiệu chuẩn khối IIW V1/V2, tính bước nhảy Skip Distance = 2 × t × tan(θ) định vị khuyết tật chân vs mặt; chụp RT kiểm soát độ nhòe hình học Ug = F × t / D0 và mật độ phim 1.8–4.0.'
        ]
      }
    ]
  },
  {
    id: 'drive-pressure-repair',
    category: 'Drive · API 510/580 & PCC-2',
    title: 'Thiết bị Áp lực (API 510 / TCVN 6008), RBI (API 580) & Sửa chữa (ASME PCC-2 / B31.3)',
    summary: 'Tổng hợp chuẩn in-service API 510:2022, RBI API RP 580, sửa chữa ASME PCC-2, đường ống B31.3 & TCVN 6008.',
    sections: [
      {
        heading: 'API 510:2022 — Chu kỳ Kiểm tra, Tốc độ Ăn mòn & Tuổi thọ Còn lại',
        items: [
          'Chu kỳ tối đa: External Visual ≤ 5 năm; Internal / On-stream & Đo dày CML ≤ 1/2 Remaining Life hoặc 10 năm (chọn giá trị nhỏ hơn); nếu Remaining Life < 4 năm → chu kỳ bằng toàn bộ Remaining Life tối đa 2 năm.',
          'Miễn kiểm tra bên trong bằng On-stream (§6.5.2.1): Tốc độ ăn mòn < 0.125 mm/năm (< 0.005 in./yr), Remaining Life > 10 năm, lịch sử dịch vụ ≥ 5 năm, không có nứt môi trường/hydro, không lót rời.',
          'Công thứcRemaining Life = (t_actual − t_required) / Corrosion Rate; chiều dày tính MAWP kỳ tới t = t_actual − 2(C_rate × I_internal).',
          'Miếng vá Fillet-welded (§8.2.2): Góc bo bán kính R ≥ 25 mm (1 in.), khoảng cách chân hai miếng vá cạnh nhau d = 4√(R × t); không hàn vật liệu C > 0.35%.',
          'Hàn Controlled-Deposition Welding (CDW §8.6.3): Vật liệu P-1/P-3/P-4 (SMAW/GMAW/GTAW), preheat duy trì ≥ 100 mm hoặc 4t hai bên rãnh hàn, bakeout hydro 260°C ± 30°C trong 2 giờ (trừ dùng que H4).'
        ]
      },
      {
        heading: 'API RP 580 (RBI) · ASME PCC-2 & ASME B31.3 / TCVN 6008:2010',
        items: [
          'API RP 580: Risk = Probability of Failure (POF) × Consequence of Failure (COF). Kết hợp 4 cơ chế suy giảm: Thinning, Stress Corrosion Cracking (SCC), Metallurgical (HTHA Nelson curves API 941), Mechanical (Fatigue/Creep).',
          'ASME PCC-2 Sửa chữa: Ống bọc Type A (chỉ gia cường khuyết tật không rò, không phát triển) vs Type B (hàn chu vi chịu áp hoàn toàn khi có rò rỉ); Art. 2.10 In-Service Welding kiểm soát cháy thủng (burn-through) & nứt nguội hydro; Art. 5.3 NDE thay thế thử áp.',
          'ASME B31.3 & TCVN 6008:2010: Phân cấp kiểm tra mối hàn đường ống từ 5% RT ngẫu nhiên (Normal Fluid Service) đến 100% RT (Severe Cyclic Service) và nghiệm thu thử áp thủy lực bình áp lực.'
        ]
      }
    ]
  },
  {
    id: 'drive-cwi-2025',
    category: 'Drive · AWS 2025 & Offshore',
    title: 'Quy chuẩn AWS Cập nhật (QC1 · B5.1:2025 · D1.1:2025) & Sơn Offshore (NORSOK M-501)',
    summary: 'Cập nhật mới nhất từ PDF AWS B5.1:2025, AWS D1.1:2025, AWS QC1:2016 & Tiêu chuẩn sơn phủ công trình biển NORSOK M-501.',
    sections: [
      {
        heading: 'AWS QC1:2016 · AWS B5.1:2025 & AWS D1.1/D1.1M:2025',
        items: [
          'AWS B5.1:2025 quy định 3 cấp (AWI, WI, SWI): AWI tối thiểu 2 năm kinh nghiệm; WI tối thiểu 5 năm (tối đa bù 4 năm ĐH Kỹ thuật hàn); SWI tối thiểu 15 năm và đang giữ chứng chỉ WI.',
          'AWS QC1:2016: Chứng chỉ hiệu lực 3 năm (ân hạn hành chính 60 ngày), tái chứng nhận mỗi 9 năm qua thi thực hành Part B hoặc tích lũy ≥ 80 PDHs (≥ 20 PDHs trong 3 năm cuối). Thị lực J2 hợp lệ ≤ 1 năm trước thi, nộp form mắt ≤ 60 ngày sau thi.',
          'AWS D1.1:2025 (25th Ed.): Loại bỏ hoàn toàn tiêu chuẩn dây hàn AWS A5.36; tách Table 5.1 thành 4 bảng prequalified riêng biệt; cập nhật yêu cầu gia nhiệt/interpass (Cl. 6–7) & mở rộng kiểm tra MT/PT (Cl. 8).'
        ]
      },
      {
        heading: 'Sơn phủ & Bảo vệ Ăn mòn Offshore — NORSOK M-501 (Edition 6)',
        items: [
          'Điều kiện môi trường (§4.4): Độ ẩm tương đối RH ≤ 85%, nhiệt độ thép tối thiểu cao hơn điểm sương ≥ 3°C và không sơn thi công khi thép ≤ 0°C.',
          'Chuẩn bị bề mặt (§6): Mài tròn cạnh sắc & mối hàn đạt ISO 8501-3 Grade P3 (bán kính tối thiểu 2 mm); phun hạt làm sạch đạt Sa 2½ (ISO 8501-1), bụi cấp ≤ Rating 2 (ISO 8502-3), hàm lượng muối hòa tan Bresle test ≤ 20 mg/m² NaCl.',
          'Kiểm tra sơn (Table 3): Quét dặm chổi (Stripe coat) từng lớp lên mối hàn/cạnh sắc; đo DFT bằng ISO 19840; thử độ bám kéo đứt ISO 4624 (≥ 5.0 MPa cho đa số hệ sơn); thử dò lỗ hổng tia lửa Holiday Detection theo ISO 29601.'
        ]
      }
    ]
  }
];
