/**
 * Verified AWS CWI Examination Data, Blueprint, Education Rules,
 * 55 Curated Questions (Part A, Part B BOS 2017 Metric, Part C API 1104 22nd Ed.),
 * and Open-Book Reference Excerpts extracted from workspace PDFs.
 */

export const EXAM_RULES = {
  passingScorePct: 72,
  cawiPassingScorePct: 60,
  windowDaysAfterPartB: 120,
  maxRetestsIn3Years: 3,
  retestTrainingHoursPartial: 16,
  retestTrainingHoursFull: 40,
  parts: {
    B: {
      code: 'B',
      title: 'Part B — Practical Inspection (BOS 2017 Metric)',
      delivery: 'AWS Practical Paper-Based Test + Plastic Replicas + 10-Tool Kit',
      officialQuestions: 46,
      scoredQuestions: 46,
      pretestQuestions: 0,
      durationMinutes: 120,
      openBook: true,
      bookTitle: '2017-CWI-Part-B-BOS-Metric.pdf',
      mustBeFirst: true,
      passingRule: '≥ 72% (làm tròn xuống; tối thiểu 34/46 câu để đạt 73%)'
    },
    A: {
      code: 'A',
      title: 'Part A — Welding Inspection Fundamentals',
      delivery: 'Prometric Computer-Based Test (CBT)',
      officialQuestions: 165,
      scoredQuestions: 150,
      pretestQuestions: 15,
      durationMinutes: 135,
      openBook: false,
      bookTitle: 'Closed-Book (Tham khảo: Welding Inspection Technology 2008)',
      mustBeFirst: false,
      passingRule: '≥ 72% (tối thiểu 108/150 câu tính điểm)'
    },
    C: {
      code: 'C',
      title: 'Part C — Codebook Application (API 1104 22nd Ed.)',
      delivery: 'Prometric Computer-Based Test (CBT)',
      officialQuestions: 65,
      scoredQuestions: 60,
      pretestQuestions: 5,
      durationMinutes: 135,
      openBook: true,
      bookTitle: 'API Standard 1104 — 22nd Edition (July 2021)',
      mustBeFirst: false,
      passingRule: '≥ 72% (tối thiểu 44/60 câu tính điểm để đạt 73%)'
    }
  }
};

export const EDUCATION_TIERS = [
  {
    id: 'bachelor_welding',
    label: 'Đại học / Sau ĐH ngành Kỹ thuật Hàn (Welding Engineering)',
    minYearsCwi: 1,
    eduCreditYears: 4,
    minYearsCawi: 1
  },
  {
    id: 'assoc_eng_sci',
    label: 'Cao đẳng / Đại học Kỹ thuật hoặc Khoa học Tự nhiên khác',
    minYearsCwi: 2,
    eduCreditYears: 3,
    minYearsCawi: 1
  },
  {
    id: 'college_courses',
    label: 'Hoàn thành khóa học kỹ thuật bậc ĐH/CĐ tương đương',
    minYearsCwi: 3,
    eduCreditYears: 2,
    minYearsCawi: 2
  },
  {
    id: 'trade_vocational',
    label: 'Trung cấp / Khóa đào tạo nghề hàn',
    minYearsCwi: 4,
    eduCreditYears: 1,
    minYearsCawi: 2
  },
  {
    id: 'high_school',
    label: 'Tốt nghiệp THPT (hoặc tương đương GED)',
    minYearsCwi: 5,
    eduCreditYears: 0,
    minYearsCawi: 2
  },
  {
    id: 'grade_8',
    label: 'Hết lớp 8 (8th Grade)',
    minYearsCwi: 9,
    eduCreditYears: 0,
    minYearsCawi: 4
  },
  {
    id: 'below_grade_8',
    label: 'Dưới lớp 8',
    minYearsCwi: 12,
    eduCreditYears: 0,
    minYearsCawi: 6
  }
];

export const QUESTIONS = [
  // ==================== PART A (20) ====================
  {
    id: 'A1',
    part: 'A',
    topic: 'Definitions & Terminology',
    weightPct: 12,
    q: 'Theo AWS A3.0, khuyết tật incomplete fusion (IF) được định nghĩa chính xác là gì?',
    opts: [
      'Vùng kim loại cơ bản bị cháy thủng hoàn toàn tại chân mối hàn',
      'Sự không ngấu giữa kim loại hàn với kim loại cơ bản hoặc giữa các lớp hàn kế tiếp',
      'Lỗ rỗ khí kéo dài dọc theo đường hàn ở lớp lót',
      'Vết nứt nguội hình thành dưới chân mối hàn do hydro'
    ],
    ans: 1,
    exp: 'Incomplete fusion (IF) xảy ra khi kim loại mối hàn không hợp nhất hoàn toàn vào kim loại cơ bản hoặc lớp hàn liền kề.',
    ref: 'Part A PDF: Ch. 9 (tr. 275, 297)'
  },
  {
    id: 'A2',
    part: 'A',
    topic: 'Definitions & Terminology',
    weightPct: 12,
    q: 'Mối quan hệ đúng giữa NDE, NDT và NDI theo chuẩn thuật ngữ ANSI/AWS là gì?',
    opts: [
      'NDE chỉ dùng cho kiểm tra trực quan, NDT dùng cho siêu âm và chụp phim',
      'NDE là thuật ngữ chuẩn ưu tiên của ANSI/AWS; NDT và NDI là thuật ngữ không chuẩn đồng nghĩa',
      'NDE là phương pháp kiểm tra phá hủy mẫu cơ tính',
      'NDE chỉ áp dụng cho kiểm tra áp suất thủy lực'
    ],
    ans: 1,
    exp: 'ANSI/AWS ưu tiên dùng NDE (Nondestructive Examination); NDT và NDI là các thuật ngữ không chuẩn có cùng ý nghĩa.',
    ref: 'Part A PDF: Ch. 1 Key Terms (tr. 15)'
  },
  {
    id: 'A3',
    part: 'A',
    topic: 'Welding Processes',
    weightPct: 12,
    q: '[Câu mẫu chính thức AWS Part A #1] Which of the following represents a classification of SAW flux?',
    opts: ['Active', 'Low alloy', 'Nickel-based', 'Slag'],
    ans: 0,
    exp: 'Theo phân loại dựa trên mức độ làm biến đổi thành phần hóa học mối hàn, thuốc hàn SAW chia thành neutral, active và alloy.',
    ref: 'AWS Part A Guide p.5; Part A PDF Ch. 3 (tr. 57)'
  },
  {
    id: 'A4',
    part: 'A',
    topic: 'Welding Processes',
    weightPct: 12,
    q: 'Trong ký hiệu que hàn SMAW E7018, chữ số "70" và chữ số cuối "8" lần lượt biểu thị điều gì?',
    opts: [
      'Giới hạn chảy 70 ksi; chỉ hàn bằng dòng AC',
      'Độ bền kéo tối thiểu 70 000 psi (70 ksi); thuốc bọc ít hydro (low-hydrogen) chứa bột sắt',
      'Dòng hàn tối đa 70 A; mọi vị trí trừ đứng xuống',
      'Năng lượng va đập 70 J; điện cực xenluloza'
    ],
    ans: 1,
    exp: 'Hai chữ số đầu chỉ độ bền kéo tối thiểu (70 ksi); đuôi 5, 6, 8 là nhóm low-hydrogen phải bảo quản trong tủ sấy ≥ 250°F [120°C] sau khi mở hộp.',
    ref: 'Part A PDF: Ch. 3 (tr. 41–42)'
  },
  {
    id: 'A5',
    part: 'A',
    topic: 'Welding Processes',
    weightPct: 12,
    q: 'Quá trình hàn nào sử dụng điện cực vonfram không nóng chảy và dễ phát sinh lẫn vonfram (tungsten inclusion) khi chạm điện cực vào bể hàn?',
    opts: ['GMAW', 'FCAW', 'GTAW', 'SAW'],
    ans: 2,
    exp: 'GTAW sử dụng điện cực vonfram không nóng chảy; 5 nguyên nhân lẫn vonfram được nêu tại Chương 3 (tr. 56).',
    ref: 'Part A PDF: Ch. 3 (tr. 53–56)'
  },
  {
    id: 'A6',
    part: 'A',
    topic: 'Welding Processes',
    weightPct: 12,
    q: 'Trong ký hiệu tổ hợp thuốc-dây hàn SAW F7A6-EM12K, ký tự "A" và số "6" có ý nghĩa gì?',
    opts: [
      'Trạng thái As-welded (chưa nhiệt luyện) và đạt ≥ 20 ft·lb [27 J] tại −60°F [−51°C]',
      'Dòng AC và đường kính dây 6 mm',
      'Thuốc Active và độ bền kéo 60 ksi',
      'Đã PWHT và đạt 60 J tại 0°F'
    ],
    ans: 0,
    exp: 'A = As-welded (P = PWHT); 6 = nhiệt độ thử va đập Charpy V-notch tối thiểu −60°F (−51°C).',
    ref: 'Part A PDF: Ch. 3 Fig. 3.25 (tr. 57)'
  },
  {
    id: 'A7',
    part: 'A',
    topic: 'Symbols — Welding & NDE',
    weightPct: 10,
    q: '[Câu mẫu chính thức AWS Part A #2] Một mối nối chữ T có ký hiệu hàn góc ở cả hai phía đường tham chiếu: phía other side ghi kích thước 1/4, phía arrow side ghi 3/8. Tên gọi đúng của ký hiệu này là gì?',
    opts: [
      'Double leg fillet weld',
      'Equal double-fillet weld',
      'Unequal double-fillet welds',
      'Unequal leg fillet weld'
    ],
    ans: 2,
    exp: 'Mối hàn góc hai phía có kích thước cạnh ghi bên trái ký hiệu khác nhau (1/4 và 3/8) nên gọi là unequal double-fillet welds.',
    ref: 'AWS Part A Guide p.6; Part A PDF Ch. 4 (tr. 112–114)'
  },
  {
    id: 'A8',
    part: 'A',
    topic: 'Symbols — Welding & NDE',
    weightPct: 10,
    q: 'Đoạn gấp khúc trên đường mũi tên (broken arrow) của ký hiệu hàn theo AWS A2.4 có ý nghĩa gì?',
    opts: [
      'Mối hàn phải hàn ngắt quãng',
      'Đoạn mũi tên gấp khúc chỉ vào chi tiết phải gia công vát mép (groove preparation)',
      'Ưu tiên hàn phía other side trước',
      'Thay đổi quá trình hàn ở giữa đường hàn'
    ],
    ans: 1,
    exp: 'Với mối nối vát một bên (single-bevel, single-J), mũi tên bẻ khúc luôn chỉ vào tấm/chi tiết cần gia công vát mép.',
    ref: 'Part A PDF: Ch. 4 (tr. 112, 114)'
  },
  {
    id: 'A9',
    part: 'A',
    topic: 'Symbols — Welding & NDE',
    weightPct: 10,
    q: 'Khi ký hiệu hàn có nhiều đường tham chiếu (multiple reference lines), trình tự thực hiện công việc được đọc như thế nào?',
    opts: [
      'Từ trên xuống dưới không phụ thuộc vị trí mũi tên',
      'Đường tham chiếu gần mũi tên nhất thực hiện đầu tiên, rồi tuần tự ra xa mũi tên',
      'Đường tham chiếu xa mũi tên nhất thực hiện trước',
      'Thực hiện đồng thời các bước'
    ],
    ans: 1,
    exp: 'Theo quy tắc đa đường tham chiếu AWS A2.4, thao tác đầu tiên nằm trên đường tham chiếu gần mũi tên nhất.',
    ref: 'Part A PDF: Ch. 4 (tr. 115)'
  },
  {
    id: 'A10',
    part: 'A',
    topic: 'Weld Examination',
    weightPct: 10,
    q: 'Vì sao nứt (crack) được xem là loại gián đoạn nguy hiểm nhất trong kết cấu hàn?',
    opts: [
      'Vì nứt làm mất thẩm mỹ bề mặt',
      'Vì nứt có dạng tuyến tính với đầu cực nhọn tạo tập trung ứng suất cao và dễ lan truyền khi chịu tải',
      'Vì không phương pháp NDT nào phát hiện được nứt',
      'Vì nứt chỉ xuất hiện ở thép không gỉ austenit'
    ],
    ans: 1,
    exp: 'Đầu nứt rất sắc nhọn đóng vai trò stress riser cực mạnh, dễ vượt giới hạn bền cục bộ và gây phá hủy lan truyền.',
    ref: 'Part A PDF: Ch. 9 (tr. 276)'
  },
  {
    id: 'A11',
    part: 'A',
    topic: 'Weld Examination',
    weightPct: 10,
    q: 'Phương pháp kiểm tra không phá hủy nào hiệu quả nhất để phát hiện khuyết tật tách lớp (lamination) nằm song song bề mặt tấm thép?',
    opts: ['Thẩm thấu lỏng (PT)', 'Hạt từ (MT)', 'Siêu âm (UT)', 'Dòng điện xoáy (ET)'],
    ans: 2,
    exp: 'Tách lớp nằm song song mặt tấm bên trong kim loại cơ bản; sóng siêu âm chùm thẳng phản xạ trực tiếp từ mặt tách lớp.',
    ref: 'Part A PDF: Ch. 9 (tr. 294)'
  },
  {
    id: 'A12',
    part: 'A',
    topic: 'Welding Performance',
    weightPct: 9,
    q: 'Phát biểu nào phân biệt đúng vai trò của WPS, PQR và WPQ?',
    opts: [
      'WPS ghi kết quả thử tay nghề thợ hàn',
      'WPS là tài liệu hướng dẫn thông số hàn sản xuất; PQR ghi thông số thực tế & kết quả thử chứng nhận WPS; WPQ chứng nhận tay nghề thợ hàn',
      'PQR do thợ hàn tự ký xác nhận tại xưởng',
      'WPS và PQR là hai tên gọi giống nhau'
    ],
    ans: 1,
    exp: 'WPS quy định dải thông số sản xuất; PQR là hồ sơ thử nghiệm chứng minh tính đúng đắn của WPS; WPQ ghi nhận phạm vi chứng nhận thợ hàn.',
    ref: 'Part A PDF: Ch. 5 (tr. 187–205)'
  },
  {
    id: 'A13',
    part: 'A',
    topic: 'Welding Performance',
    weightPct: 9,
    q: 'Trong hàn GMAW dùng nguồn điện áp không đổi (Constant Potential / CV), nếu thợ hàn đưa súng lại gần vật hàn (giảm stickout), điều gì xảy ra?',
    opts: [
      'Dòng hàn giảm mạnh và hồ quang tắt',
      'Điện trở giảm làm dòng hàn tăng tức thời, đốt chảy dây nhanh hơn để tự đưa chiều dài hồ quang về ổn định',
      'Tốc độ cấp dây tự ngắt',
      'Điện áp tăng gấp đôi gây cháy thủng'
    ],
    ans: 1,
    exp: 'Hệ thống nguồn CV có đặc tính tự điều chỉnh (self-regulating arc), giảm bớt sự phụ thuộc vào tay nghề giữ khoảng cách hồ quang.',
    ref: 'Part A PDF: Ch. 3 (tr. 47)'
  },
  {
    id: 'A14',
    part: 'A',
    topic: 'Test Methods — NDE',
    weightPct: 8,
    q: 'Kiểm tra hạt từ (MT) sử dụng gông từ (yoke) tạo ra loại từ trường nào, và dòng điện AC có ưu điểm gì?',
    opts: [
      'Từ trường tròn; dòng AC xuyên sâu vào lõi vật hàn',
      'Từ trường dọc (longitudinal); dòng AC tập trung mạnh ở bề mặt và tạo độ linh động hạt từ tốt',
      'Từ trường xoắn; dùng được cho nhôm',
      'Chỉ dùng cho thép không gỉ austenit'
    ],
    ans: 1,
    exp: 'Yoke tạo từ trường dọc giữa 2 cực; Prod tạo từ trường tròn. MT chỉ áp dụng cho vật liệu sắt từ (ferromagnetic).',
    ref: 'Part A PDF: Ch. 10 (tr. 314–316)'
  },
  {
    id: 'A15',
    part: 'A',
    topic: 'Test Methods — NDE',
    weightPct: 8,
    q: 'Trên phim chụp bức xạ (RT), rỗ khí (porosity) và tạp chất vonfram (tungsten inclusion) hiển thị khác nhau như thế nào?',
    opts: [
      'Cả hai đều hiện vùng sáng trắng',
      'Rỗ khí hiện vùng tối rõ nét (giảm mật độ); vonfram hiện vùng sáng/trắng (mật độ lớn hơn thép)',
      'Rỗ khí hiện vùng sáng, vonfram hiện vùng tối',
      'Cả hai đều không hiển thị trên phim RT'
    ],
    ans: 1,
    exp: 'Khuyết tật rỗng ít hấp thụ tia X/gamma nên phim bị đen hơn; tạp chất nặng như vonfram hấp thụ nhiều tia hơn nên hiện vùng sáng.',
    ref: 'Part A PDF: Ch. 9 & 10 (tr. 287, 318)'
  },
  {
    id: 'A16',
    part: 'A',
    topic: 'Heat Control & Metallurgy',
    weightPct: 6,
    q: 'Hiện tượng nhạy cảm hóa (sensitization) gây ăn mòn tinh giới (IGA) ở thép không gỉ austenit xảy ra do đâu và cách xử lý nhiệt khắc phục?',
    opts: [
      'Tạo Martensite ở 723°C; khắc phục bằng làm nguội chậm trong lò',
      'Kết tủa cacbit crom dọc biên hạt làm nghèo crom; khắc phục bằng ủ hòa tan 1950°F–2000°F rồi tôi nhanh trong nước',
      'Hấp thụ nitơ ở nhiệt độ phòng; nung sơ bộ 200°F',
      'Mất cacbon bề mặt; hàn lại không dùng khí bảo vệ'
    ],
    ans: 1,
    exp: 'Ủ hòa tan (solution annealing) ở 1950–2000°F hòa tan cacbit crom và làm nguội nhanh để ngăn tái kết tủa.',
    ref: 'Part A PDF: Ch. 8 (tr. 269)'
  },
  {
    id: 'A17',
    part: 'A',
    topic: 'Welding Related Calculations',
    weightPct: 6,
    q: 'Một mẫu kéo đạt độ bền kéo cực đại UTS = 625 MPa. Quy đổi sang psi (hệ số 1 MPa = 1.450 × 10² psi) cho kết quả nào?',
    opts: ['62 500 psi', '90 625 psi', '43 103 psi', '906 250 psi'],
    ans: 1,
    exp: '625 × 1.450 × 10² = 90 625 psi (theo Ví dụ 9 trong giáo trình WIT).',
    ref: 'Part A PDF: Ch. 7 Example 9 (tr. 246)'
  },
  {
    id: 'A18',
    part: 'A',
    topic: 'Welding Related Calculations',
    weightPct: 6,
    q: 'Que hàn đường kính 5/32 in. tương đương bao nhiêu milimet (1 in. = 25.4 mm, làm tròn 3 chữ số)?',
    opts: ['3.18 mm', '3.97 mm', '4.00 mm', '4.76 mm'],
    ans: 1,
    exp: '5 ÷ 32 = 0.15625 in.; 0.15625 × 25.4 = 3.96875 ≈ 3.97 mm.',
    ref: 'Part A PDF: Ch. 7 Example 10 (tr. 246)'
  },
  {
    id: 'A19',
    part: 'A',
    topic: 'Duties & Responsibilities',
    weightPct: 4,
    q: 'Khi ghi nhầm số liệu trên báo cáo kiểm tra viết tay bằng bút mực, CWI phải sửa như thế nào?',
    opts: [
      'Dùng bút xóa trắng che kín rồi viết đè lên',
      'Gạch một nét đơn (single-line out) giữ nguyên chữ gốc, ghi giá trị đúng, ký tắt (initial) và ghi ngày',
      'Xé bỏ trang báo cáo viết lại từ đầu',
      'Nhờ thợ hàn sửa lại'
    ],
    ans: 1,
    exp: 'Nguyên tắc truy xuất nguồn gốc hồ sơ chất lượng: không tẩy xóa làm mất dữ liệu cũ; phải gạch một nét đơn, ghi chú, ký tắt và đề ngày.',
    ref: 'Part A PDF: Ch. 1 (tr. 10)'
  },
  {
    id: 'A20',
    part: 'A',
    topic: 'Destructive Tests & Cutting',
    weightPct: 5,
    q: 'Phát biểu nào ĐÚNG về chuẩn bị mẫu thử uốn (guided bend) và quá trình cắt hồ quang carbon khí nén (CAC-A)?',
    opts: [
      'Vết mài bề mặt mẫu uốn vuông góc hướng uốn; CAC-A dùng khí oxy thổi kim loại lỏng',
      'Vết mài song song hướng uốn và cạnh mẫu bo tròn; CAC-A dùng điện cực carbon + luồng khí nén thổi kim loại nóng chảy',
      'Góc mẫu uốn để sắc 90°; CAC-A chỉ cắt được thép carbon',
      'Mẫu uốn luôn uốn 90°'
    ],
    ans: 1,
    exp: 'Vết mài ngang tạo rãnh tập trung ứng suất gây đứt sớm mẫu uốn; CAC-A dùng nguồn dòng không đổi (CC) và khí nén thổi xỉ/kim loại lỏng.',
    ref: 'Part A PDF: Ch. 3 (tr. 77) & Ch. 6 (tr. 227–228)'
  },
  {
    id: 'A21',
    part: 'A',
    topic: 'Inspector Duties & Certification (AWS QC1)',
    weightPct: 8,
    q: 'Theo tiêu chuẩn AWS QC1:2016 (Điều 4.4 & 7.1), Thanh tra viên Hàn liên kết (CAWI) đạt điểm bao nhiêu và có quyền hạn ký nghiệm thu mối hàn như thế nào?',
    opts: [
      'Đạt tối thiểu 60% mỗi phần thi A/B/C và chỉ được thực hiện kiểm tra dưới sự giám sát trực tiếp (active supervision) của CWI hoặc SCWI chịu trách nhiệm nghiệm thu cuối',
      'Đạt tối thiểu 72% và có quyền ký độc lập thay thế hoàn toàn CWI trên toàn bộ công trình',
      'Đạt 50% mỗi phần và tự ký chứng nhận thợ hàn cho nhà thầu phụ',
      'CAWI không cần làm phần thi Part B và Part C'
    ],
    ans: 0,
    exp: 'AWS QC1:2016 §7.1 quy định mức CAWI là ≥ 60% ở cả 3 phần A, B, C; §4.4 quy định CAWI chỉ kiểm tra dưới active supervision của SCWI/CWI và SCWI/CWI giữ trách nhiệm phê duyệt cuối.',
    ref: 'AWS QC1:2016 §4.4 & §7.1 (Drive Library PDF)'
  },
  {
    id: 'A22',
    part: 'A',
    topic: 'Inspector Duties & Certification (AWS QC1)',
    weightPct: 8,
    q: 'Theo AWS QC1:2016 (§8.1) & AWS B5.1:2025 (§7.1), yêu cầu khám thị lực gần (Near Vision Acuity) đối với ứng viên CWI và thời hạn nộp phiếu khám mắt sau ngày thi là bao nhiêu?',
    opts: [
      'Đọc được cỡ chữ Jaeger J2 trở xuống ở khoảng cách ≥ 12 in. (305 mm); phiếu khám hiệu lực 1 năm trước thi và nộp muộn nhất 60 ngày sau ngày thi',
      'Đọc được cỡ chữ J6 ở khoảng cách 2 m; nộp muộn nhất 1 năm sau thi',
      'Chỉ cần khám nhận biết màu sắc, không bắt buộc thị lực nhìn gần',
      'Phải nộp phiếu khám mắt trước ngày thi ít nhất 6 tháng, không chấp nhận sau thi'
    ],
    ans: 0,
    exp: 'AWS B5.1 §7.1 yêu cầu đọc Jaeger Number 2 trở xuống ở ≥ 12 in.; AWS QC1:2016 §8.1.1 & §8.1.2 mở rộng thời hạn giấy khám 1 năm trước thi và cho phép nộp kết quả muộn tối đa 60 ngày sau ngày thi.',
    ref: 'AWS QC1:2016 §8.1.1–8.1.2 & AWS B5.1:2025 §7.1 (Drive PDF)'
  },
  {
    id: 'A23',
    part: 'A',
    topic: 'Inspector Duties & Certification (AWS QC1)',
    weightPct: 8,
    q: 'Chu kỳ gia hạn (Renewal) và tái chứng nhận 9 năm (9-Year Recertification) của chứng chỉ AWS CWI theo AWS QC1:2016 (§15–§16) được quy định như thế nào?',
    opts: [
      'Hiệu lực mỗi kỳ 3 năm (tối đa 2 lần gia hạn trước kỳ thứ 3); tái chứng nhận năm thứ 9 bằng thi Part B Practical hoặc tích lũy ≥ 80 PDHs (tối thiểu 20 PDHs trong 3 năm cuối)',
      'Hiệu lực vĩnh viễn không cần gia hạn hoặc tích lũy PDH',
      'Hiệu lực 10 năm và bắt buộc thi lại cả 3 phần A, B, C ngay cả khi gia hạn lần đầu',
      'Chỉ gia hạn được 1 năm/lần với tối đa 10 PDHs'
    ],
    ans: 0,
    exp: 'AWS QC1:2016 §10.1, §15.3–15.5 và §16.3–16.4: Chu kỳ hiệu lực 3 năm (60 ngày ân hạn hành chính), tối đa 2 kỳ gia hạn liên tiếp trước tái chứng nhận 9 năm (Part B hoặc ≥ 80 PDHs, ≥ 20 PDHs ở kỳ 3 năm cuối).',
    ref: 'AWS QC1:2016 §15 & §16.4 (Drive PDF)'
  },
  {
    id: 'A24',
    part: 'A',
    topic: 'Welding Inspector Levels (AWS B5.1:2025)',
    weightPct: 8,
    q: 'Theo tiêu chuẩn AWS B5.1:2025 (Table 5.1 & Điều 5–6), năng lực đặc thù nào dưới đây CHỈ thuộc phạm vi thẩm quyền tối thiểu của Senior Welding Inspector (SWI) mà AWI và WI không mặc nhiên có?',
    opts: [
      'Soạn thảo WPS mới, lập kế hoạch Đảm bảo Chất lượng (QA/Audit plan), lập yêu cầu NDE/thử phá hủy và giám sát/đánh giá các WI',
      'Thực hiện kiểm tra trực quan (VT) dưới sự giám sát trực tiếp',
      'Kiểm tra tình trạng lưu trữ vật tư hàn tại công trường',
      'Đọc hiểu ký hiệu hàn trên bản vẽ kết cấu'
    ],
    ans: 0,
    exp: 'AWS B5.1:2025 Table 5.1 & §5.1.3 quy định SWI chịu trách nhiệm soạn thảo WPS, lập kế hoạch QA & kiểm toán nhà cung cấp, lập yêu cầu NDT/DT, xử lý tranh chấp chất lượng và đào tạo/đánh giá WI.',
    ref: 'AWS B5.1:2025 §5.1.3 & Table 5.1 (Drive PDF)'
  },
  {
    id: 'A25',
    part: 'A',
    topic: 'Structural Steel Code Updates (AWS D1.1:2025)',
    weightPct: 8,
    q: 'Thay đổi tổng quát đáng chú ý trong ấn bản mới AWS D1.1/D1.1M:2025 (25th Edition) liên quan đến phân loại vật liệu hàn (Filler Metal) và cấu trúc Clause 5 là gì?',
    opts: [
      'Loại bỏ toàn bộ các phân loại và tính chất vật liệu hàn AWS A5.36 khỏi tiêu chuẩn; tách Table 5.1 trước đây thành 4 bảng WPS Prequalification riêng biệt',
      'Xóa bỏ hoàn toàn quy trình hàn SMAW khỏi kết cấu thép xây dựng',
      'Hợp nhất mọi điều khoản thanh tra và thiết kế thành 1 chương duy nhất',
      'Không còn cho phép sử dụng WPS tiền thẩm định (Prequalified WPS)'
    ],
    ans: 0,
    exp: 'Summary of Changes trong AWS D1.1/D1.1M:2025 nêu rõ: loại bỏ toàn bộ AWS A5.36 filler metal classifications, chia Table 5.1 Prequalified WPS thành 4 bảng tách biệt và bổ sung quy định MT/PT/Visual tại Clause 8.',
    ref: 'AWS D1.1/D1.1M:2025 Foreword Summary of Changes (Drive PDF)'
  },
  {
    id: 'A26',
    part: 'A',
    topic: 'Design & Qualification (AWS D1.1:2025)',
    weightPct: 8,
    q: 'Theo AWS D1.1/D1.1M:2025 Clause 4 & Clause 6 (WPS & Prequalification), quy định nào đúng khi chọn kim loại đắp (Filler Metal) và thử va đập Charpy (CVN)?',
    opts: [
      'Cần tuân thủ bảng nhóm vật liệu nền / filler matching hoặc undermatching (Clause 4.4 / 5.6.1), kiểm soát chặt chẽ gia nhiệt/interpass và thử CVN theo Part D Clause 6 khi có yêu cầu độ dai',
      'Mọi mối hàn kết cấu đều bắt buộc dùng điện cực cường độ cao gấp đôi thép nền',
      'Thử nghiệm Macroetch và preheat đã bị bãi bỏ hoàn toàn khỏi Clause 6',
      'Mối hàn góc không bao giờ cần kiểm tra kích thước chân tối đa dọc theo mép tấm'
    ],
    ans: 0,
    exp: 'AWS D1.1:2025 Clause 4–6 làm rõ matching/undermatching filler metal strength, thêm Group V vào Table 5.7, cập nhật tiêu chí Macroetch và giữ nguyên quy trình thử CVN ở Clause 6 Part D.',
    ref: 'AWS D1.1/D1.1M:2025 Clauses 4, 5 & 6 (Drive PDF)'
  },
  {
    id: 'A27',
    part: 'A',
    topic: 'Weld Imperfection Classification (ISO 6520-1)',
    weightPct: 6,
    q: 'Theo hệ thống phân loại khuyết tật mối hàn nóng chảy ISO 6520-1 trong bộ tài liệu Drive (Thư mục 03), 6 nhóm khuyết tật chuẩn từ Nhóm 1 đến Nhóm 6 lần lượt là gì?',
    opts: [
      '1: Nứt (Cracks); 2: Lỗ rỗng/Rỗ khí (Cavities); 3: Ngậm tạp chất rắn (Solid inclusions); 4: Không ngấu/Thấu không hết (LOF/LOJP); 5: Sai lệch hình dạng & kích thước; 6: Khuyết tật khác (bắn tóe, cháy hồ quang)',
      '1: Rỗ khí; 2: Nứt nóng; 3: Hàn lồi; 4: Ăn mòn; 5: Biến dạng; 6: Sơn bong tróc',
      'Chỉ chia làm 2 nhóm là Khuyết tật bề mặt và Khuyết tật chụp phim',
      'Là mã quy định loại que hàn bọc thuốc SMAW'
    ],
    ans: 0,
    exp: 'ISO 6520-1 phân định 6 nhóm số hiệu 1xx (Cracks), 2xx (Cavities), 3xx (Solid inclusions), 4xx (Lack of fusion/penetration), 5xx (Imperfect shape/dimensions), 6xx (Miscellaneous imperfections).',
    ref: 'Drive Doc 03 (ISO 6520-1 · Weld Imperfection Groups 1–6)'
  },
  {
    id: 'A28',
    part: 'A',
    topic: 'Code of Ethics & Practice (AWS QC1)',
    weightPct: 6,
    q: 'Theo Bộ quy tắc Đạo đức AWS QC1:2016 (§11.2.5 & §11.4), thanh tra viên CWI/SCWI vi phạm quy tắc khi thực hiện hành động nào sau đây?',
    opts: [
      'Ký xác nhận nghiệm thu cho hạng mục hàn mà mình không trực tiếp kiểm tra hoặc không giám sát tích cực (active supervision), hoặc nhận thù lao từ cả hai bên tranh chấp mà không công khai',
      'Từ chối nghiệm thu mối hàn có vết nứt vượt tiêu chuẩn dù tiến độ công trường đang gấp',
      'Ghi lại đầy đủ kết quả đo thực tế vào biên bản kiểm tra hàng ngày',
      'Từ chối nhận quà tặng từ nhà thầu thi công'
    ],
    ans: 0,
    exp: 'AWS QC1 §11.2.5 cấm ký vào công việc không tự kiểm tra hoặc không giám sát tích cực; §11.4.2 cấm nhận thù lao từ nhiều bên cho cùng một dịch vụ dự án mà không được các bên liên quan chấp thuận.',
    ref: 'AWS QC1:2016 §11.2.5 & §11.4 · Code of Ethics (Drive PDF)'
  },

  // ==================== PART B (15) ====================
  {
    id: 'B1',
    part: 'B',
    topic: 'Welding Inspection & Flaws',
    weightPct: 34,
    q: 'Khi kiểm tra mẫu nhựa đúc (plastic weld replica) trong phòng thi Part B và thấy lỗ kim (pinholes), đường ghép khuôn hoặc keo thừa, thí sinh phải xử lý thế nào?',
    opts: [
      'Ghi nhận là khuyết tật rỗ khí bề mặt',
      'Bỏ qua hoàn toàn lỗ kim, đường ghép khuôn, keo tràn và sai lệch màu sắc do quá trình đúc nhựa',
      'Đo kích thước lỗ kim bằng thước V-WAC',
      'Báo giám thị đổi mẫu'
    ],
    ans: 1,
    exp: 'Foreword IMPORTANT #2 trong BOS 2017 quy định bắt buộc bỏ qua các khiếm khuyết phát sinh từ quy trình đúc nhựa.',
    ref: 'BOS Metric PDF: Foreword (tr. 3)'
  },
  {
    id: 'B2',
    part: 'B',
    topic: 'Welding Inspection & Flaws',
    weightPct: 34,
    q: 'Theo Structural Steel (BOS Clause 2.0), mối hàn trên thép ASTM A514 hoặc A517 chỉ được nghiệm thu kiểm tra trực quan sau tối thiểu bao lâu?',
    opts: [
      'Ngay khi mối hàn nguội về nhiệt độ môi trường',
      'Không sớm hơn 24 giờ sau khi hàn xong',
      'Không sớm hơn 48 giờ sau khi hàn xong',
      'Sau 72 giờ kể từ khi PWHT'
    ],
    ans: 2,
    exp: 'Bảng 1 mục (5): Thép tôi và ram độ bền cao (ASTM A514, A517, A709 Grade 100 & 100W) dễ nứt trễ hydro nên nghiệm thu trực quan phải thực hiện không sớm hơn 48 giờ.',
    ref: 'BOS Metric PDF: Table 1 item (5) (tr. 11)'
  },
  {
    id: 'B3',
    part: 'B',
    topic: 'Welding Inspection & Flaws',
    weightPct: 34,
    svgDiagram: 'undercut',
    q: 'Kết cấu thép tải trọng chu kỳ (Cyclically Loaded Nontubular), phần tử chính (primary member) có mối hàn ngang ứng suất kéo. Độ sâu undercut tối đa cho phép theo BOS Table 1 là?',
    opts: ['≤ 2.0 mm', '≤ 0.8 mm', '≤ 0.25 mm', '0 mm (cấm hoàn toàn)'],
    ans: 2,
    exp: 'BOS Table 1 mục (7)(B): Trong primary members có mối hàn ngang ứng suất kéo, độ sâu undercut tối đa là 0.25 mm; các trường hợp khác tối đa 0.8 mm.',
    ref: 'BOS Metric PDF: Table 1 (tr. 11)'
  },
  {
    id: 'B4',
    part: 'B',
    topic: 'Welding Inspection & Flaws',
    weightPct: 34,
    svgDiagram: 'fillet',
    q: 'Một mối hàn góc liên tục thiết kế chân hàn danh nghĩa L = 6 mm. Theo BOS Table 1 mục (6), mức hụt kích thước chân hàn (undersized weld) tối đa cho phép mà không cần sửa là?',
    opts: ['≤ 2 mm', '≤ 2.5 mm', '≤ 3 mm', '0 mm'],
    ans: 1,
    exp: 'Bảng 1 mục (6): L ≤ 5 mm → giảm ≤ 2 mm; L = 6 mm → giảm ≤ 2.5 mm; L ≥ 8 mm → giảm ≤ 3 mm. Dung sai Clause 1.3.2 không áp dụng cho chân mối hàn góc (Clause 2.4.2).',
    ref: 'BOS Metric PDF: Table 1 & Cl. 2.4.2 (tr. 10–11)'
  },
  {
    id: 'B5',
    part: 'B',
    topic: 'Welding Inspection & Flaws',
    weightPct: 34,
    q: 'Trên Pipeline (BOS Clause 3.0), vết cháy cạnh ngoài (EU) đo được sâu 0.6 mm và dài 40 mm trên ống dày t = 8.0 mm, chu vi hàn 400 mm. Theo BOS Table 4, vết cháy cạnh này đạt hay trượt?',
    opts: [
      'Đạt (sâu 0.6 mm nằm trong dải >0.4 đến ≤0.8 mm, và dài 40 mm ≤ 50 mm)',
      'Trượt vì vượt quá 0.4 mm',
      'Trượt vì vượt quá 6% chiều dày ống',
      'Trượt vì vượt quá 1/6 chiều dài mối hàn'
    ],
    ans: 0,
    exp: '6% của 8 mm = 0.48 mm; 12.5% = 1.0 mm. Khoảng giữa Table 4 lấy giá trị nhỏ hơn → (>0.4 đến ≤0.8 mm), chiều dài tối đa là min(50 mm trong 300 mm, 1/6 × 400 = 66.7 mm) = 50 mm. Do 0.6 ≤ 0.8 và 40 ≤ 50 → Đạt.',
    ref: 'BOS Metric PDF: Table 4 (tr. 18)'
  },
  {
    id: 'B6',
    part: 'B',
    topic: 'Welding Inspection & Flaws',
    weightPct: 34,
    q: 'Theo Pressure Piping (BOS Clause 4.0), hai ống hàn đối đầu làm việc ở nhiệt độ thiết kế 250°C, chiều dày kim loại cơ bản mỏng hơn là 10 mm. Độ cao phần lồi tối đa theo Table 5 là?',
    opts: ['2.0 mm', '4.0 mm', '5.0 mm', '6.0 mm'],
    ans: 1,
    exp: 'Tra Table 5 cột 175°C–400°C, dòng Over 5 to 13, incl. → phần lồi tối đa là 4 mm.',
    ref: 'BOS Metric PDF: Table 5 & Note 3 (tr. 20)'
  },
  {
    id: 'B7',
    part: 'B',
    topic: 'Procedure & Welder Qualifications',
    weightPct: 28,
    q: 'Một PQR chứng nhận hàn cặp thép M-5A với M-5A bằng quá trình SMAW (không yêu cầu thử độ dai va đập). Theo BOS Clause 5.2.1.1, quy trình này đồng thời chứng nhận cho những cặp nào?',
    opts: [
      'Chỉ M-5A với M-5A',
      'M-5A với M-5A, và M-5A với M-4, M-3, M-1',
      'Mọi cặp vật liệu từ M-1 đến M-11',
      'Chỉ M-5A với M-5B'
    ],
    ans: 1,
    exp: 'Theo BOS 5.2.1.1, các vật liệu M-1, M-3, M-4, M-5A với SMAW/GTAW/GMAW/FCAW chứng nhận cho chính nó và mọi M-Number thấp hơn trong nhóm đó.',
    ref: 'BOS Metric PDF: Cl. 5.2.1.1 (tr. 23)'
  },
  {
    id: 'B8',
    part: 'B',
    topic: 'Procedure & Welder Qualifications',
    weightPct: 28,
    q: 'Theo BOS Table 8 (PQR Data Matrix), khi nhiệt độ nung sơ bộ tối thiểu (preheat) giảm 60°C so với giá trị ghi trên PQR thì ảnh hưởng thế nào?',
    opts: [
      'Không cần chứng nhận lại vì giảm chưa tới 100°C',
      'Phải lập PQR mới và chứng nhận lại WPS cho mọi ứng dụng (biến Q — giảm > 55°C cho cả FCAW, GMAW, GTAW, SMAW)',
      'Chỉ phải chứng nhận lại khi có thử va đập (T)',
      'Chỉ áp dụng cho GTAW'
    ],
    ans: 1,
    exp: 'Mục 5.2.3.4 (1) trong Table 8 đánh dấu Q cho cả 4 quá trình khi preheat giảm vượt quá 55°C.',
    ref: 'BOS Metric PDF: Table 8 (tr. 26)'
  },
  {
    id: 'B9',
    part: 'B',
    topic: 'Procedure & Welder Qualifications',
    weightPct: 28,
    q: 'Thợ hàn đạt sát hạch trên ống hàn rãnh ngấu hoàn toàn ở vị trí 6G, OD = 60.3 mm, chiều dày đắp t = 12 mm không tấm lót, dùng que F-4. Theo BOS Tables 9, 14, 15, phạm vi chứng nhận là?',
    opts: [
      'OD tối thiểu 25 mm; chiều dày đắp tối đa 24 mm; mọi vị trí (All); que F-1 đến F-4',
      'OD tối thiểu 60.3 mm; chiều dày tối đa 12 mm; chỉ vị trí 6G',
      'OD tối thiểu 73 mm; chiều dày không giới hạn; chỉ F-4',
      'Chỉ được hàn tấm, không được hàn ống'
    ],
    ans: 0,
    exp: 'Table 9: OD 25–73 mm → min 25 mm; t < 19 mm → max 2t = 24 mm. Table 15: 6G → All positions. Table 14: F-4 → F-1 đến F-4.',
    ref: 'BOS Metric PDF: Tables 9, 14, 15 (tr. 32, 34, 35)'
  },
  {
    id: 'B10',
    part: 'B',
    topic: 'Mechanical Test & Properties',
    weightPct: 8,
    svgDiagram: 'bend',
    q: '[Theo câu mẫu AWS Part B #2 & Annex IV] Khi kiểm tra mẫu uốn nhựa (bend specimen), điều kiện nào sau đây vi phạm yêu cầu chuẩn bị mẫu theo BOS Annex IV?',
    opts: [
      'Chiều dài mẫu tối thiểu 150 mm',
      'Vết mài không song song hướng uốn, bán kính bo góc cạnh > 3 mm hoặc chưa mài phẳng (flush) phần lồi/tấm lót',
      'Thử nghiệm trên thép có giới hạn chảy ≥ 620 MPa',
      'Chiều rộng mẫu uốn ngang tấm là 38 mm'
    ],
    ans: 1,
    exp: 'Annex IV quy định bán kính bo cạnh tối đa 3 mm, phần lồi mối hàn và tấm lót phải mài phẳng (flush) và khuyến nghị vết mài song song với hướng uốn.',
    ref: 'AWS Part B Guide p.7; BOS Metric PDF Annex IV (tr. 47–48)'
  },
  {
    id: 'B11',
    part: 'B',
    topic: 'Mechanical Test & Properties',
    weightPct: 8,
    q: 'Mẫu thử kéo chữ nhật có bề rộng w = 19 mm, chiều dày t = 12 mm, chịu lực kéo đứt lớn nhất P = 114 kN. Tính UTS theo BOS Annex V và đối chiếu với thép ASTM A516 Grade 70 (Annex III-B)?',
    opts: [
      '500 MPa — Đạt (UTS tối thiểu A516 Gr. 70 là 485 MPa)',
      '450 MPa — Trượt',
      '500 MPa — Trượt (yêu cầu 515 MPa)',
      '550 MPa — Đạt'
    ],
    ans: 0,
    exp: 'CSA = 19 × 12 = 228 mm²; UTS = Force (kN) / CSA (mm²) × 1000 = 114 / 228 × 1000 = 500 MPa. Annex III-B quy định A516 Gr. 70 tối thiểu 485 MPa → Đạt.',
    ref: 'BOS Metric PDF: Annex III-B (tr. 43) & Annex V (tr. 51)'
  },
  {
    id: 'B12',
    part: 'B',
    topic: 'NDE',
    weightPct: 8,
    q: 'Theo Pressure Piping (BOS Clause 4.1.9.3), mọi sửa chữa mối hàn có độ sâu vượt quá 25 mm hoặc 20% chiều dày tiết diện (lấy giá trị nhỏ hơn) bắt buộc phải kiểm tra NDE bằng phương pháp nào?',
    opts: [
      'Chỉ kiểm tra trực quan (VT)',
      'Chụp bức xạ (RT) VÀ kiểm tra hạt từ (MT) hoặc thẩm thấu lỏng (PT) trên bề mặt mối hàn hoàn thiện (sau PWHT)',
      'Chỉ kiểm tra siêu âm (UT)',
      'Chỉ kiểm tra PT trước khi hàn sửa'
    ],
    ans: 1,
    exp: 'Clause 4.1.9.3: Sửa chữa sâu hơn min(25 mm, 20% t) phải kiểm tra bằng RT và MT hoặc PT bề mặt hoàn thiện (thực hiện sau PWHT).',
    ref: 'BOS Metric PDF: Cl. 4.1.9.3 (tr. 20)'
  },
  {
    id: 'B13',
    part: 'B',
    topic: 'NDE',
    weightPct: 8,
    q: 'Theo BOS Table 11, chụp bức xạ (RT) có thể thay thế cho thử uốn (bend test) trong sát hạch thợ hàn đối với những quá trình nào (trên ống/tấm ≥ 2 mm)?',
    opts: [
      'Chỉ GMAW-S và SAW',
      'SMAW, GTAW, GMAW (trừ chế độ ngắn mạch GMAW-S) và FCAW',
      'Mọi quá trình kể cả ống mỏng < 2 mm',
      'Không bao giờ được thay thế thử uốn'
    ],
    ans: 1,
    exp: 'Chú thích (a) của Table 11 cho phép dùng RT thay thế bend test cho SMAW, GTAW, GMAW (trừ short-circuiting) và FCAW.',
    ref: 'BOS Metric PDF: Table 11 (tr. 33)'
  },
  {
    id: 'B14',
    part: 'B',
    topic: 'Utilization of Specs & Drawings',
    weightPct: 8,
    q: 'Bản vẽ kết cấu yêu cầu chiều dài tối thiểu mối hàn góc gián đoạn là 75 mm, khoảng cách bước (pitch) tối đa 75 mm. Đo thực tế được dài 74.2 mm và bước 75.8 mm. Theo BOS Clause 1.3.2 & 2.4.1, kết luận thế nào?',
    opts: [
      'Trượt cả chiều dài và bước hàn',
      'Đạt cả hai (vì dung sai số nguyên 25–150 mm là ±1.5 mm: 73.5 ≤ 74.2 và 75.8 ≤ 76.5)',
      'Chỉ đạt chiều dài, trượt bước hàn',
      'Chỉ đạt bước hàn, trượt chiều dài'
    ],
    ans: 1,
    exp: 'Clause 2.4.1 nêu nguyên văn ví dụ 74.2 mm và 75.8 mm cùng đạt yêu cầu 75 mm nhờ dung sai ±1.5 mm của Clause 1.3.2.',
    ref: 'BOS Metric PDF: Cl. 1.3.2 & 2.4.1 (tr. 8, 10)'
  },
  {
    id: 'B15',
    part: 'B',
    topic: 'Utilization of Specs & Drawings',
    weightPct: 8,
    q: 'Độ nhám bề mặt mép vát cắt cho quá trình hàn bán tự động (BOS 2.2.1.1) phải đạt mức nào trên thước mẫu AWS C4.1-77?',
    opts: [
      'Không thô hơn Sample 1; vết lõm ≤ 3 mm',
      'Không thô hơn Sample 3; không có vết lõm (gouges) sâu hơn 1.5 mm',
      'Không thô hơn Sample 4; không vết lõm nào',
      'Không thô hơn Sample 2; vết lõm ≤ 1.5 mm'
    ],
    ans: 1,
    exp: 'Trên thước AWS C4.1-77, Sample 1 thô nhất và Sample 4 mịn nhất. Quá trình manual/semiautomatic yêu cầu không thô hơn Sample 3 và vết lõm ≤ 1.5 mm.',
    ref: 'BOS Metric PDF: Cl. 2.2.1.1 (tr. 9) & Annex V (tr. 49)'
  },

  // ==================== PART C (20) ====================
  {
    id: 'C1',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: '[Câu mẫu chính thức AWS Part C — API 1104] Which of the following welding procedure changes requires requalification testing for semiautomatic welding with E71T-1 electrode?',
    opts: [
      'A change from a single bevel to a V groove',
      'A change in the minimum time between passes',
      'A change in shielding gas flow rate over 15%',
      'An increase in the specified preheat temperature'
    ],
    ans: 0,
    exp: 'Table 1 mục 5.4.2.3 b): thay đổi lớn về kiểu liên kết (single-bevel sang V-groove) là biến thiết yếu. Lưu lượng khí chỉ tính khi giảm > 20%; preheat chỉ khi giảm.',
    ref: 'AWS Part C Guide p.6; API 1104 PDF Table 1 (tr. 29–30)'
  },
  {
    id: 'C2',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: 'Sự khác biệt giữa Category I và Category II trong Bảng 1 (Essential Variables) của API 1104 22nd Edition là gì?',
    opts: [
      'Hàn trong xưởng so với ngoài công trường',
      'Category I áp dụng khi KHÔNG yêu cầu độ cứng/độ dai; Category II áp dụng khi Công ty CÓ quy định yêu cầu độ cứng và/hoặc độ dai',
      'Ống < 12 in. so với ≥ 12 in.',
      'SMAW so với GTAW'
    ],
    ans: 1,
    exp: 'Category II bổ sung kiểm soát chặt chiều dày (±25%), heat input (±20%), tăng interpass >100°F (55°C), và mác que hàn ở mọi cấp độ bền.',
    ref: 'API 1104 PDF: Sec 5.4 & Table 1 (tr. 28–30)'
  },
  {
    id: 'C3',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: 'Một WPS Category I được chứng nhận trên ống dày danh nghĩa t = 0.500 in. (12.7 mm). Khoảng chiều dày thành ống được phép áp dụng là?',
    opts: [
      '0.500 in. đến 1.000 in.',
      '0.154 in. (3.9 mm) đến 1.000 in. (25.4 mm) [tức 0.154 in. đến 2t]',
      '0.250 in. đến không giới hạn',
      '0.375 in. đến 0.625 in.'
    ],
    ans: 1,
    exp: 'Table 1 mục 5.4.2.2 b) ii: khi 0.154 in. (3.9 mm) ≤ t ≤ 1.00 in. (25.4 mm), dải chiều dày Category I là 0.154 in. (3.9 mm) đến 2t.',
    ref: 'API 1104 PDF: Table 1 (tr. 29)'
  },
  {
    id: 'C4',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: 'Chứng nhận WPS trên ống OD = 16 in. (406.4 mm), dày t = 0.625 in. (15.9 mm). Theo API 1104 Table 3, cần tối thiểu bao nhiêu mẫu Side Bend và tổng số mẫu?',
    opts: [
      '4 Side Bend; tổng 8 mẫu',
      '8 Side Bend; tổng 16 mẫu (4 Tensile + 4 Nick Break + 8 Side Bend)',
      '4 Face Bend + 4 Root Bend; tổng 16 mẫu',
      '2 Side Bend; tổng 4 mẫu'
    ],
    ans: 1,
    exp: 'OD > 12.750 in. (323.9 mm) & t > 0.500 in. (12.7 mm) → Table 3 yêu cầu 4 Tensile, 4 Nick Break (tùy chọn thay bằng RT/UT), 8 Side Bend = 16 mẫu.',
    ref: 'API 1104 PDF: Table 3 (tr. 33)'
  },
  {
    id: 'C5',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: 'Thợ hàn thi đậu Single Qualification dùng E6010 lớp lót + E7018 lớp phủ. Khi thi công đổi sang E8010 lớp lót + E8018 lớp phủ, có phải thi lại thợ hàn không?',
    opts: [
      'Có, do thay đổi cấp độ bền que hàn',
      'Không, vì theo Table 4 của thợ hàn, cả E6010 & E8010 thuộc nhóm WF-1; cả E7018 & E8018 thuộc nhóm WF-2',
      'Có, do thay đổi F-Number',
      'Chỉ được dùng E7018 cho cả lớp lót'
    ],
    ans: 1,
    exp: 'API 1104 22nd Ed. phân biệt rõ Table 2 (dùng cho WPS) và Table 4 (WF-1..WF-6 dùng cho Welder Qualification).',
    ref: 'API 1104 PDF: Sec 6.2.2 c) & Table 4 (tr. 42, 49)'
  },
  {
    id: 'C6',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: 'Để đạt chứng nhận đa năng Multiple Qualification (Section 6.3), thợ hàn phải hoàn thành 2 bài thi nào?',
    opts: [
      '1 mối hàn đối đầu ≥ 4.5 in. và 1 mối hàn góc',
      '1 butt weld cố định trên ống OD ≥ 6.625 in. (168.3 mm), t ≥ 0.250 in. (6.4 mm) + 1 branch-on-pipe bằng cỡ OD ≥ 2.375 in. (60.3 mm), t ≥ 0.250 in.',
      '1 mối hàn tấm 3G và 1 mối hàn ống 2G',
      'Chỉ cần 1 bài 6G trên ống OD ≥ 2.375 in.'
    ],
    ans: 1,
    exp: 'Section 6.3.1 yêu cầu cả 2 bài (butt weld cố định không tấm lót và branch-on-pipe kích thước bằng nhau) với cùng quá trình và nhóm filler metal Table 4.',
    ref: 'API 1104 PDF: Sec 6.3.1 (tr. 45–46)'
  },
  {
    id: 'C7',
    part: 'C',
    topic: 'Qualification (API 1104)',
    weightPct: 25,
    q: 'Khi kiểm tra trực quan bài thi thợ hàn (Section 6.4), giới hạn khuyết tật cháy thủng (BT) quy định thế nào?',
    opts: [
      'Cả mối đối đầu và mối nhánh đều cho phép BT ≤ 6 mm',
      'Mối đối đầu: KHÔNG cho phép BT; Mối nhánh: BT dài ≤ 1/4 in. (6 mm) và tổng trong 12 in. (300 mm) ≤ 1/2 in. (13 mm)',
      'Mối nhánh cấm BT, mối đối đầu cho phép 6 mm',
      'Cả hai đều cấm hoàn toàn BT'
    ],
    ans: 1,
    exp: 'Section 6.4 phân biệt rõ: butt weld không được có BT; branch connection cho phép ≤ 1/4 in. (6 mm) với tổng ≤ 1/2 in. (13 mm) trong 12 in.',
    ref: 'API 1104 PDF: Sec 6.4 (tr. 49)'
  },
  {
    id: 'C8',
    part: 'C',
    topic: 'Fabrication (API 1104)',
    weightPct: 25,
    q: 'Độ lệch mép (offset) tại bất kỳ vị trí nào khi ghép nối hai ống cùng OD và chiều dày danh định trong Section 7.2 không nên vượt quá bao nhiêu?',
    opts: ['1/16 in. (1.6 mm)', '1/8 in. (3 mm)', '1/4 in. (6 mm)', '3/32 in. (2.4 mm)'],
    ans: 1,
    exp: 'Section 7.2: offset không quá 1/8 in. (3 mm) trừ sai số chế tạo ống đã được chia đều quanh chu vi; cấm dùng hinge tacks để bẻ khe hở.',
    ref: 'API 1104 PDF: Sec 7.2 (tr. 51–52)'
  },
  {
    id: 'C9',
    part: 'C',
    topic: 'Fabrication (API 1104)',
    weightPct: 25,
    q: 'Khoảng không gian làm việc tối thiểu xung quanh ống khi hàn trên mặt đất (above ground, Section 7.6) nên là bao nhiêu?',
    opts: ['12 in. (300 mm)', '16 in. (400 mm)', '18 in. (450 mm)', '24 in. (600 mm)'],
    ans: 1,
    exp: 'Section 7.6 quy định working clearance xung quanh mối hàn trên mặt đất không nên nhỏ hơn 16 in. (400 mm).',
    ref: 'API 1104 PDF: Sec 7.6 (tr. 52)'
  },
  {
    id: 'C10',
    part: 'C',
    topic: 'Fabrication (API 1104)',
    weightPct: 25,
    q: 'Theo API 1104 22nd Edition Section 10.2.1, những trường hợp sửa chữa nào sau đây BẮT BUỘC phải có ủy quyền của Công ty (Company authorization)?',
    opts: [
      'Chỉ sửa bằng mài nguội không gia nhiệt',
      'Sửa nứt, sửa hàn mặt sau (back weld), sửa lần hai (double repair), và sửa mối hàn trên ống OD < 2.375 in. (60.3 mm)',
      'Chỉ sửa lần hai (double repair)',
      'Mọi sửa chữa trên ống đường kính 24 in.'
    ],
    ans: 1,
    exp: 'Section 10.2.1 liệt kê đủ 4 trường hợp bắt buộc có Company authorization: (a) crack repair, (b) back weld repair, (c) double repair, (d) pipe OD < 2.375 in. (60.3 mm).',
    ref: 'API 1104 PDF: Sec 10.2.1 (tr. 66)'
  },
  {
    id: 'C11',
    part: 'C',
    topic: 'Fabrication (API 1104)',
    weightPct: 25,
    q: 'Khi nào mối hàn có vết nứt (crack defect) bắt buộc phải cắt bỏ hoàn toàn (cut out) theo Section 10.2.3?',
    opts: [
      'Bất kỳ vết nứt nào dài > 25 mm',
      'Chiều dài 1 vết nứt hoặc tổng chiều dài nhiều vết nứt > 8% chiều dài mối hàn, HOẶC xuất hiện nứt lại sau khi đã sửa (cấm double repair vết nứt)',
      'Chỉ khi nứt ở lớp lót',
      'Mọi vết nứt hố hồ quang dài 2 mm nằm trong phần lồi'
    ],
    ans: 1,
    exp: 'Crater/star crack nằm gọn trong phần lồi có thể mài bỏ không cần quy trình sửa; các vết nứt > 8% hoặc nứt lại sau sửa phải cut-out.',
    ref: 'API 1104 PDF: Sec 10.2.3 (tr. 66)'
  },
  {
    id: 'C12',
    part: 'C',
    topic: 'Fabrication (API 1104)',
    weightPct: 25,
    q: 'Chiều dài tối thiểu của một vùng sửa chữa bằng đắp kim loại hàn (deposited repair area, Sec 10.2.6.2) đo tại đáy vùng sửa là bao nhiêu?',
    opts: ['1 in. (25 mm)', 'Ít nhất 2 in. (50 mm)', '4 in. (100 mm)', '8 in. (203 mm)'],
    ans: 1,
    exp: '10.2.6.2 quy định tối thiểu 2 in. (50 mm) cho sửa sản xuất. (8 in. / 203 mm là chiều dài tối thiểu của mẫu thử chứng nhận quy trình sửa tại 10.3.5).',
    ref: 'API 1104 PDF: Sec 10.2.6.2 (tr. 67)'
  },
  {
    id: 'C13',
    part: 'C',
    topic: 'Inspection (API 1104)',
    weightPct: 25,
    q: 'Tiêu chuẩn thị lực nhìn gần (Sec 8.4.3.1) và chu kỳ tái chứng nhận (Sec 8.4.2) cho nhân sự NDT so với nhân sự kiểm tra trực quan (non-NDT) là gì?',
    opts: [
      'Cả hai đạt Jaeger J1 và tái chứng nhận mỗi 3 năm',
      'Nhân sự NDT đạt Jaeger No. 1 (≥12 in./300 mm) và tái chứng nhận tối thiểu mỗi 5 năm; Kiểm tra trực quan non-NDT đạt Jaeger No. 2 (≥12 in./300 mm)',
      'NDT đạt Jaeger J2; kiểm tra trực quan đạt Jaeger J1',
      'Tái chứng nhận NDT mỗi 9 năm'
    ],
    ans: 1,
    exp: 'Mục 8.4.2 quy định tái chứng nhận NDT tối thiểu mỗi 5 năm; Mục 8.4.3.1 phân biệt Jaeger No. 1 (NDT) và Jaeger No. 2 (non-NDT visual inspector).',
    ref: 'API 1104 PDF: Sec 8.4.2 & 8.4.3.1 (tr. 54)'
  },
  {
    id: 'C14',
    part: 'C',
    topic: 'Inspection (API 1104)',
    weightPct: 25,
    q: 'Trên phim RT của ống OD ≥ 2.375 in. (60.3 mm), hai đường ngậm xỉ song song (wagon tracks) bị tách ra tính thành hai chỉ thị riêng biệt khi nào?',
    opts: [
      'Khi mỗi đường dài > 25 mm',
      'Khi bề rộng của bất kỳ đường nào trong hai đường đó vượt quá 1/32 in. (0.8 mm)',
      'Khi tổng chiều dài vượt quá 13 mm',
      'Luôn luôn tính là hai chỉ thị'
    ],
    ans: 1,
    exp: 'Sec 9.3.8.2 b): wagon tracks được tính là 1 chỉ thị trừ khi bề rộng của một trong hai đường vượt quá 1/32 in. (0.8 mm).',
    ref: 'API 1104 PDF: Sec 9.3.8.2 b) (tr. 58)'
  },
  {
    id: 'C15',
    part: 'C',
    topic: 'Inspection (API 1104)',
    weightPct: 25,
    q: 'Trên phim RT, lõm mặt trong (internal concavity — IC) dài 75 mm có mật độ ảnh không tối hơn phần kim loại cơ bản mỏng nhất liền kề. Theo Sec 9.3.6 đánh giá thế nào?',
    opts: [
      'Loại vì dài vượt quá 50 mm',
      'Loại vì vượt quá 8% chu vi',
      'Đạt yêu cầu (Acceptable) ở mọi chiều dài miễn mật độ ảnh không vượt quá kim loại nền mỏng nhất liền kề',
      'Đánh giá theo tiêu chuẩn cháy thủng (BT)'
    ],
    ans: 2,
    exp: 'Sec 9.3.6 chấp nhận IC mọi chiều dài trên phim RT nếu mật độ ảnh ≤ kim loại nền mỏng nhất. (Lưu ý khác với kiểm tra mắt Sec 9.8: sâu > cap height là loại!).',
    ref: 'API 1104 PDF: Sec 9.3.6 (tr. 57) & Sec 9.8 (tr. 65)'
  },
  {
    id: 'C16',
    part: 'C',
    topic: 'Inspection (API 1104)',
    weightPct: 25,
    q: 'Trên phim RT (Sec 9.3.10), nứt hố hồ quang (crater crack) hoặc nứt sao (star crack) bị coi là khuyết tật khi chiều dài vượt quá bao nhiêu?',
    opts: ['0 mm (cấm ở mọi kích thước)', '5/32 in. (4 mm)', '1/8 in. (3 mm)', '1/4 in. (6 mm)'],
    ans: 1,
    exp: 'Các loại nứt khác ngoài crater/star crack bị loại ở mọi kích thước; riêng crater hoặc star crack chỉ bị coi là khuyết tật khi vượt quá 5/32 in. (4 mm).',
    ref: 'API 1104 PDF: Sec 9.3.10 (tr. 60)'
  },
  {
    id: 'C17',
    part: 'C',
    topic: 'Inspection (API 1104)',
    weightPct: 25,
    q: 'Đo cơ khí vết cháy cạnh ngoài được sâu 0.5 mm, dài 45 mm (ống dày 10 mm), trong khi phim RT đọc dài 55 mm. Quy tắc nào trong Section 9.7.2 quyết định?',
    opts: [
      'Kết quả phim RT luôn có quyền quyết định cao nhất',
      'Phép đo cơ khí quyết định (mechanical measurements shall govern) → tra Table 8: sâu 0.5 mm, dài 45 ≤ 50 mm → Đạt',
      'Phải kiểm tra lại bằng siêu âm UT',
      'Loại bỏ ngay vì hai kết quả không khớp'
    ],
    ans: 1,
    exp: 'Sec 9.7.2: "When both mechanical and radiographic measurements are available, the mechanical measurements shall govern."',
    ref: 'API 1104 PDF: Sec 9.7.2 & Table 8 (tr. 65)'
  },
  {
    id: 'C18',
    part: 'C',
    topic: 'Inspection (API 1104)',
    weightPct: 25,
    q: 'Khi chụp X-quang toàn chu vi 1 lần phát nguồn đặt bên trong ống (SWE/SWV) trên mối hàn dày 0.375 in. (9.5 mm) bằng ASTM E747 Wire IQI, cần đặt tối thiểu bao nhiêu IQI và dây thiết yếu là gì?',
    opts: [
      '1 IQI; dây 0.008 in. Set A',
      'Tối thiểu 4 IQI đặt đều quanh chu vi; dây thiết yếu 0.010 in. (0.25 mm) thuộc Set A hoặc B',
      '2 IQI; dây 0.013 in. Set B',
      '4 IQI; dây 0.016 in. Set B'
    ],
    ans: 1,
    exp: 'Sec 11.1.6 a): đặt tối thiểu 4 IQI đều quanh chu vi cho SWE/SWV; Table 17 dòng >0.250 to 0.375 in. cho dây thiết yếu 0.010 in. (0.25 mm) Set A hoặc B.',
    ref: 'API 1104 PDF: Sec 11.1.6 & Table 17 (tr. 86)'
  },
  {
    id: 'C19',
    part: 'C',
    topic: 'Reports & Records (API 1104)',
    weightPct: 5,
    q: 'Sau khi hàn sửa chữa có đắp thêm kim loại hàn, yêu cầu phạm vi kiểm tra NDT (Sec 10.6) và lưu hồ sơ (Sec 10.5) là gì?',
    opts: [
      'Chỉ kiểm tra VT, không cần lưu hồ sơ',
      'Áp dụng toàn bộ NDT gốc trên toàn vùng sửa + ít nhất 2 in. (50 mm) mỗi phía; mọi sửa chữa phải lập tài liệu và lưu giữ bởi Công ty',
      'Chỉ kiểm tra MT/PT vùng sửa + 1 in. mỗi phía',
      'Chỉ lưu hồ sơ đối với double repair'
    ],
    ans: 1,
    exp: 'Sec 10.5 bắt buộc lập hồ sơ lưu tại Công ty; Sec 10.6 yêu cầu NDT tối thiểu toàn vùng sửa cộng thêm 2 in. (50 mm) về mỗi phía.',
    ref: 'API 1104 PDF: Sec 10.5 & 10.6 (tr. 80)'
  },
  {
    id: 'C20',
    part: 'C',
    topic: 'Materials & Design (API 1104)',
    weightPct: 5,
    q: 'Ranh giới pháp lý phân biệt giữa Repair (3.1.44) và Rework (3.1.48) trong API 1104 22nd Edition là gì?',
    opts: [
      'Rework chỉ là mài nguội, Repair phải đắp hàn',
      'Rework là chỉnh sửa bất toàn trước khi NDT hoặc trước khi mối hàn bị kết luận đạt/không đạt (không phải Repair); mọi chỉnh sửa sau khi đã đánh giá bởi VT/NDT đều là Repair',
      'Rework cần phê duyệt Công ty, Repair không cần',
      'Hai thuật ngữ giống hệt nhau'
    ],
    ans: 1,
    exp: 'Note 3.1.48 khẳng định: Một khi mối hàn đã được đánh giá đạt hoặc không đạt bởi VT và/hoặc NDT, bất kỳ chỉnh sửa nào đều được coi là Repair.',
    ref: 'API 1104 PDF: Sec 3.1.44 & 3.1.48 (tr. 15–16)'
  },
  {
    id: 'C21',
    part: 'C',
    topic: 'WPS Qualification (API 1104 Sec 5)',
    weightPct: 20,
    q: 'Theo API 1104 22nd Edition Section 5.4.2, thay đổi thông số điện hồ quang nào được coi là Biến thiết yếu cho CẢ Category I và Category II (5.4.2.8)?',
    opts: [
      'Thay đổi cực tính điện (Polarity) hoặc dạng sóng dòng điện (Waveform); riêng thay đổi Heat Input > ±20% là biến thiết yếu cho Category II',
      'Chỉ cần đổi màu vỏ bọc cáp hàn',
      'Thay đổi dòng hàn nhỏ hơn 2% so với PQR',
      'Đổi ca làm việc của thợ phụ'
    ],
    ans: 0,
    exp: 'API 1104 Sec 5.4.2.8 quy định thay đổi cực tính/waveform bắt buộc lập WPS/PQR mới cho cả Cat I & II; còn biến thiên nhiệt lượng đường hàn (Heat Input) vượt ±20% kích hoạt biến thiết yếu ở Cat II.',
    ref: 'API 1104 22nd Ed.: Sec 5.4.2.8 (Electrical Characteristics)'
  },
  {
    id: 'C22',
    part: 'C',
    topic: 'WPS Qualification (API 1104 Table 3)',
    weightPct: 20,
    q: 'Theo API 1104 Table 3, khi thẩm định quy trình hàn (PQR) trên ống đường kính ngoài OD > 323.9 mm (12.75 in.) và chiều dày thành ống t > 12.7 mm (0.500 in.), tổng số lượng và chủng loại mẫu thử cơ tính tối thiểu là bao nhiêu?',
    opts: [
      '16 mẫu: 4 Kéo (Tensile), 4 Bẻ gãy có khía (Nick Break) và 8 Uốn ngang mặt cắt (Side Bend)',
      '16 mẫu: 4 Kéo, 4 Nick Break, 4 Root Bend và 4 Face Bend',
      '8 mẫu: 2 Kéo, 2 Nick Break và 4 Root Bend',
      'Chỉ cần chụp X-ray không cần thử phá hủy'
    ],
    ans: 0,
    exp: 'API 1104 Table 3: Với ống OD > 323.9 mm và chiều dày t > 12.7 mm, dùng uốn cạnh (8 Side Bends) thay cho Root/Face bends, cùng 4 Tensile và 4 Nick Break = 16 mẫu.',
    ref: 'API 1104 22nd Ed.: Table 3 · Specimen Type & Count'
  },
  {
    id: 'C23',
    part: 'C',
    topic: 'Production Welding (API 1104 Sec 7)',
    weightPct: 15,
    q: 'Theo API 1104 Section 7.2 & 7.6, yêu cầu về độ lệch mép (Alignment Offset) đối với hai đoạn ống có cùng đường kính & chiều dày danh nghĩa và khoảng trống thao tác quanh ống tối thiểu là bao nhiêu?',
    opts: [
      'Độ lệch mép ≤ 3 mm (1/8 in.), cấm gá đính dạng bản lề (hinge tacks); khoảng hở làm việc quanh ống ngoài mặt đất ≥ 400 mm (16 in.)',
      'Độ lệch mép cho phép tới 6 mm miễn là hàn bù mặt ngoài',
      'Khoảng hở quanh ống chỉ cần 100 mm đủ đưa mỏ hàn',
      'Bắt buộc sử dụng đính bản lề cho mọi đường ống'
    ],
    ans: 0,
    exp: 'API 1104 Sec 7.2 giới hạn độ lệch (high-low) ≤ 1/8 in. (3 mm) và cấm hinge tacks; Sec 7.6 quy định khoảng hở làm việc quanh ống tối thiểu 16 in. (400 mm) khi hàn trên mặt đất.',
    ref: 'API 1104 22nd Ed.: Sec 7.2 Alignment & Sec 7.6 Clearance'
  },
  {
    id: 'C24',
    part: 'C',
    topic: 'NDT Qualification & Vision (API 1104 Sec 8)',
    weightPct: 15,
    q: 'Theo API 1104 Section 8.4.2 & 8.4.3, chu kỳ tái chứng nhận nhân sự NDT và chuẩn khám thị lực gần (Near Vision) giữa nhân sự NDT với thanh tra trực quan không phải NDT là gì?',
    opts: [
      'Nhân sự NDT Level I/II/III tái chứng nhận ít nhất mỗi 5 năm; nhân sự NDT khám chuẩn Jaeger No. 1 (≥ 300 mm) còn thanh tra trực quan Non-NDT tối thiểu Jaeger No. 2 (≥ 300 mm)',
      'Không cần tái chứng nhận nhân sự NDT sau khi đã cấp bằng lần đầu',
      'Cả NDT và Non-NDT chỉ cần đọc Jaeger J6 ở khoảng cách 1 m',
      'Chu kỳ tái chứng nhận nhân sự NDT là 15 năm'
    ],
    ans: 0,
    exp: 'API 1104 Sec 8.4.2 yêu cầu tái chứng nhận NDT ít nhất mỗi 5 năm; Sec 8.4.3.1 phân biệt NDT Personnel dùng Jaeger No. 1 còn Non-NDT Visual Inspector dùng Jaeger No. 2 ở ≥ 12 in. (300 mm).',
    ref: 'API 1104 22nd Ed.: Sec 8.4.2 & 8.4.3.1'
  },
  {
    id: 'C25',
    part: 'C',
    topic: 'NDT Acceptance Standards (API 1104 Sec 9)',
    weightPct: 30,
    q: 'Theo API 1104 Section 9.3.10 & 9.8, quy định nghiệm thu đối với vết nứt miệng hố hàn (Crater Crack) và độ lõm mặt trong (Visual Internal Concavity — IC) là gì?',
    opts: [
      'Mọi vết nứt đều bị loại TRỪ nứt hình sao/miệng hố nông dài ≤ 4 mm (5/32 in.); IC đo trực quan có chiều sâu lớn hơn chiều cao lồi mũ hàn (cap height) tại cùng vị trí sẽ bị loại',
      'Mọi vết nứt miệng hố ≤ 12 mm đều được chấp nhận',
      'Độ lõm IC không bao giờ bị loại kể cả sâu hơn mũ hàn ngoài',
      'Chụp phim X-ray luôn được ưu tiên hơn kết quả đo cơ khí đối với khuyết tật cháy cạnh'
    ],
    ans: 0,
    exp: 'Sec 9.3.10 loại mọi crack trừ shallow crater/star cracks ≤ 5/32 in. (4 mm); Sec 9.8 quy định IC đo trực quan sâu vượt quá crown height tại cùng vị trí phải loại bỏ (và Sec 9.7.2: đo cơ khí Undercut ưu tiên hơn RT).',
    ref: 'API 1104 22nd Ed.: Sec 9.3.10, Sec 9.7.2 & Sec 9.8'
  },
  {
    id: 'C26',
    part: 'C',
    topic: 'Repair Criteria (API 1104 Sec 10)',
    weightPct: 20,
    q: 'Theo API 1104 Section 10.2.1 & 10.2.6.2, bốn trường hợp sửa chữa nào bắt buộc phải có Văn bản Chấp thuận của Công ty Chủ đầu tư (Company Authorization) trước khi thực hiện và chiều dài đáy rãnh sửa chữa tối thiểu là bao nhiêu?',
    opts: [
      '4 trường hợp: (1) Sửa vết nứt, (2) Hàn lót mặt trong (Back weld), (3) Sửa lần hai (Double repair), (4) Ống OD < 60.3 mm (2.375 in.); chiều dài đáy rãnh sửa ≥ 50 mm (2 in.)',
      'Chỉ sửa rỗ khí trên ống lớn; đáy rãnh sửa tối thiểu 10 mm',
      'Không trường hợp nào cần Company Authorization nếu nhà thầu tự chịu trách nhiệm',
      'Cấm tuyệt đối sửa chữa trên mọi đường ống thép API 5L'
    ],
    ans: 0,
    exp: 'Sec 10.2.1 liệt kê đủ 4 trường hợp bắt buộc Company Authorization trước sửa chữa (Crack, Back weld, Double repair, OD < 2.375 in.); Sec 10.2.6.2 quy định chiều dài đáy rãnh sửa ≥ 2 in. (50 mm).',
    ref: 'API 1104 22nd Ed.: Sec 10.2.1 & 10.2.6.2'
  }
];

export const BOS_2017_BOOKMARKS = [
  {
    id: 'bos-1',
    title: 'Foreword & 1.0 General Requirements (Tr. 3–8)',
    summary: 'Quy tắc mẫu nhựa, thuật ngữ shall/should/may và dung sai mặc định.',
    content: [
      '• Mẫu nhựa đúc: BỎ QUA lỗ kim (pinholes), đường ghép khuôn (seams), keo tràn (glue squeezed out), và lệch màu nhựa.',
      '• Chỉ căn cứ theo nội dung BOS 2017 (không dùng trí nhớ D1.1/API 1104 ngoài đời).',
      '• Dung sai mặc định Clause 1.3 (không áp dụng cho Annex IV và giới hạn khuyết tật):',
      '  - Số thập phân X.X → ± 0.3 mm | X.XX → ± 0.13 mm',
      '  - Số nguyên: 1 đến <25 mm → ±0.8 mm | 25 đến 150 mm → ±1.5 mm | >150 mm → ±3 mm'
    ]
  },
  {
    id: 'bos-2',
    title: '2.0 Structural Steel (Table 1–3, Tr. 9–13)',
    summary: 'Chuẩn bị mép, độ nhám C4.1-77, Table 1 nghiệm thu trực quan, Table 2–3 biên dạng.',
    content: [
      '• Độ nhám mép vát (2.2.1): Manual/Semiauto ≤ Sample 3 (gouge ≤ 1.5 mm); Mechanized/Auto trừ SAW ≤ Sample 4 (no gouges); SAW ≤ Sample 3 (no gouges).',
      '• Kết thúc mối hàn góc (2.2.4): Static → lùi ≥ L hoặc vòng 2L–4L; Cyclic → bắt buộc vòng 2L–4L.',
      '• Table 1 mục (5): Thép ASTM A514, A517, A709 Gr 100/100W → nghiệm thu VT không sớm hơn 48 giờ sau hàn.',
      '• Table 1 mục (6) Hụt chân hàn góc: L ≤ 5 mm (giảm ≤ 2 mm); L = 6 mm (≤ 2.5 mm); L ≥ 8 mm (≤ 3 mm).',
      '• Table 1 mục (7) Undercut: Static (<25mm: ≤0.8 mm; ≥25mm: ≤2 mm) | Cyclic/Tubular (Primary ngang kéo: ≤0.25 mm; Khác: ≤0.8 mm).',
      '• Table 3 Schedule A (Reinforcement) & B (Convexity): ≤8 mm / ≤25 mm: max 2 mm; >25–50 / >8–<25: max 3 mm; >50 / ≥25: max 5 mm.'
    ]
  },
  {
    id: 'bos-3',
    title: '3.0 Pipeline (Table 4 & Fig C–E, Tr. 15–18)',
    summary: 'Lệch mép 3 mm, sửa chữa 3.1.9, tiêu chuẩn IP, IPD, IF, BT, Porosity & Undercut.',
    content: [
      '• Lệch mép ống cùng dày: ≤ 3 mm. Vồng nắp không cao quá 2 mm; rộng không quá mép vát + 3 mm. Cấm arc burns.',
      '• IP / IF: đơn lẻ > 25 mm, hoặc tổng trong 300 mm > 25 mm, hoặc > 8% chiều dài (nếu dài < 300 mm) → Defect.',
      '• IPD: đơn lẻ > 50 mm, hoặc tổng trong 300 mm > 75 mm → Defect.',
      '• BT (Burn-through): kích thước lớn nhất > 6 mm, hoặc tổng > 13 mm trong 300 mm → Defect.',
      '• Porosity: đơn lẻ > 3 mm hoặc > 25% t mỏng hơn; Cluster pass phủ > 13 mm hoặc tổng > 13 mm/300 mm.',
      '• Table 4 Undercut (EU/IU): >0.8 mm hoặc >12.5% t → Loại | >0.4–≤0.8 mm hoặc >6%–≤12.5% t (lấy nhỏ hơn) → max 50 mm/300 mm hoặc 1/6 L | ≤0.4 mm hoặc ≤6% t → Đạt.'
    ]
  },
  {
    id: 'bos-4',
    title: '4.0 Pressure Piping (Table 5, Tr. 19–20)',
    summary: 'Lệch mép 2 mm, sửa chữa NDT 4.1.9.3, Table 5 phần lồi theo nhiệt độ.',
    content: [
      '• Lệch mép trong (4.1.1): ≤ 2 mm (vát côn ≤ 30° nếu vượt). Cấm arc strikes & spatter.',
      '• Gián đoạn hàn khi chưa xong (4.1.5): cần đắp tối thiểu 10 mm hoặc 25% rãnh trước khi nguội chậm.',
      '• Kiểm tra sửa chữa (4.1.9.3): sâu > min(25 mm, 20% t) → bắt buộc RT + MT/PT bề mặt sau PWHT.',
      '• Visual (4.2): Cấm crack, LOF, IP, chỉ thị dài > 5 mm, undercut > 0.8 mm, rỗ tròn > 5 mm hoặc ≥4 lỗ cách ≤ 2 mm.',
      '• Table 5 Phần lồi (Reinforcement): (>400°C: 2–4 mm) | (175–400°C: ≤3mm→2.5; >3–5→3; >5–13→4; >13–25→5; >25–50→6 mm).'
    ]
  },
  {
    id: 'bos-5',
    title: '5.0 & 6.0 Qualifications + Annexes I–X (Tr. 21–60)',
    summary: 'Chứng nhận WPS/PQR (Tables 6–8), Thợ hàn (Tables 9–15), A/F/M-No, Bend & Công thức.',
    content: [
      '• Clause 5.2.1.1: M-5A qua M-5A (không CVN) chứng nhận luôn cho M-4, M-3, M-1 (SMAW/GTAW/GMAW/FCAW).',
      '• Table 8: Giảm preheat > 55°C = Q; tăng interpass > 55°C = T; đổi F-No / A-No / thêm bớt khí / đổi transfer mode ngắn mạch = Q.',
      '• Table 9 (Pipe WPQ): OD <25→Size welded; 25–73→min 25 mm; >73→min 73 mm. t <19→2t; ≥19→Unlimited (GMAW-S max 1.1t).',
      '• Table 11 & 14 & 15: RT thay uốn trừ GMAW-S; F-1..F-5 chứng nhận cho chính nó và thấp hơn; 6G chứng nhận All.',
      '• Annex IV: Mẫu uốn cạnh bo ≤ 3 mm, mài phẳng lồi/backing, vết mài song song hướng uốn.',
      '• Annex V: UTS (MPa) = Force (kN) / CSA (mm²) × 1000. Heat Input (kJ/mm) = (V × A × 0.06) / Travel Speed (mm/min).'
    ]
  }
];

export const API_1104_BOOKMARKS = [
  {
    id: 'api-1-4',
    title: 'Sections 1–4: Scope, Terms & Specifications (PDF Tr. 10–21)',
    content: [
      '• Sec 1 Scope: Hàn ống & phụ kiện thép carbon/hợp kim thấp (xây mới & in-service). Hệ USC và SI dùng độc lập.',
      '• Sec 3.1.3 Back weld repair vs 3.1.2 Back weld.',
      '• Sec 3.1.44 Repair vs 3.1.48 Rework: Rework là xử lý trước khi VT/NDT đánh giá; sau khi đã đánh giá đạt/không đạt bởi VT/NDT thì mọi chỉnh sửa là Repair.',
      '• Sec 3.1.54 Slag inclusion (ESI / ISI) | 3.1.55 Stacked defects | 3.1.67 Weld face.'
    ]
  },
  {
    id: 'api-5',
    title: 'Section 5: Procedure Qualification & Table 1–3 (PDF Tr. 22–40)',
    content: [
      '• Sec 5.4 Table 1 (22nd Ed.): Chia Category I (WPS thường) & Category II (có yêu cầu độ cứng/độ dai).',
      '  - Chiều dày Cat I (5.4.2.2 b): t < 3.9 mm → [t..2t]; 3.9–25.4 mm → [3.9 mm..2t]; >25.4 mm → [0.5t..Unlimited].',
      '  - Chiều dày Cat II (5.4.2.2 c): ± 25% chiều dày chứng nhận.',
      '  - Khí bảo vệ (5.4.2.7): Đổi phân loại AWS A5.32 hoặc giảm lưu lượng > 20% dưới danh nghĩa → Chứng nhận lại.',
      '  - Điện (5.4.2.8): Đổi cực tính/waveform = Cat I & II; Đổi Heat Input > ± 20% = Cat II.',
      '  - Preheat / Interpass: Giảm dưới preheat PQR (hoặc < min(16°C, T thực tế)) = Cat I & II; Interpass > 260°C (500°F) = Cat I & II; tăng > 55°C (100°F) trên mức PQR = Cat II.',
      '• Table 2 Filler Groups: Group 1 (E6010/6011/7010-A1/P1); Group 2 (E8010-P1); Group 3 (E7018/8018...); Group 5 (ER70S/80S); Group 7–8 (FCAW).',
      '• Table 3 Specimen Count: OD > 323.9 mm & t ≤ 12.7 mm → 4T + 4NB + 4RB + 4FB = 16; t > 12.7 mm → 4T + 4NB + 8SB = 16.'
    ]
  },
  {
    id: 'api-6',
    title: 'Section 6: Welder Qualification & Table 4–7 (PDF Tr. 41–51)',
    content: [
      '• Table 4 Filler Metal Groups for Welder Qual: WF-1 (Cellulosic EXX10/11); WF-2 (Low-H EXX15/16/18); WF-3 (Low-H Down E8045..); WF-4 (GMAW/GTAW); WF-5 (OFW); WF-6 (FCAW).',
      '• Table 5 Thickness (Single Qual): <3.9 mm → [t..max(3.9,1.5t)]; 3.9–<19 mm → [3.9..max(19,1.5t)]; ≥19 mm → [19..Unlimited].',
      '• Sec 6.3 Multiple Qual: Butt weld cố định OD ≥ 6.625 in. (168.3 mm), t ≥ 0.250 in. (6.4 mm) + Branch-on-pipe bằng cỡ OD ≥ 2.375 in. (60.3 mm), t ≥ 0.250 in. (6.4 mm).',
      '• Sec 6.4 Visual Examination: Butt weld cấm hoàn toàn Burn-Through (BT); Branch cho phép BT ≤ 1/4 in. (6 mm), tổng ≤ 1/2 in. (13 mm) trong 12 in. (300 mm).',
      '• Table 7 Specimens: ≤12.7 mm (4–8 mẫu dùng Root/Face + Nick Break); >12.7 mm (4–8 mẫu dùng Side Bend + Nick Break).'
    ]
  },
  {
    id: 'api-7-8',
    title: 'Sections 7 & 8: Production & Inspection Vision (PDF Tr. 51–54)',
    content: [
      '• Sec 7.2 Alignment: Độ lệch mép ống cùng OD & dày ≤ 1/8 in. (3 mm). Cấm dùng hinge tacks.',
      '• Sec 7.3 Lineup clamps: Rút kẹp theo tỷ lệ chu vi quy định trong WPS, phân bố đều.',
      '• Sec 7.6 Clearance: Không gian làm việc quanh ống trên mặt đất tối thiểu 16 in. (400 mm).',
      '• Sec 8.4.2 Recertification: Nhân sự NDT (Level I, II, III) tái chứng nhận tối thiểu mỗi 5 năm.',
      '• Sec 8.4.3.1 Near Vision: NDT personnel → Jaeger No. 1 ≥ 12 in. (300 mm); Non-NDT Visual Inspector → Jaeger No. 2 ≥ 12 in. (300 mm).'
    ]
  },
  {
    id: 'api-9',
    title: 'Section 9: NDT Acceptance & Table 8 Undercut (PDF Tr. 54–65)',
    content: [
      '• Sec 9.3.1 IP & 9.3.4 IF: Đơn > 1 in. (25 mm) hoặc tổng > 1 in. (25 mm) / 12 in. (300 mm) hoặc > 8% L (khi L < 300 mm).',
      '• Sec 9.3.2 IPD: Đơn > 2 in. (50 mm) hoặc tổng > 3 in. (75 mm) / 12 in. (300 mm).',
      '• Sec 9.3.3 ICP & 9.3.5 IFD: ICP đơn/tổng > 2 in. (50 mm); IFD > 2 in. (50 mm) hoặc > 8% L.',
      '• Sec 9.3.6 Internal Concavity (RT): Đạt ở mọi chiều dài miễn độ đen ảnh không vượt kim loại nền mỏng nhất liền kề.',
      '• Sec 9.3.8.2 Slag (OD ≥ 60.3 mm): ESI dài > 50 mm hoặc rộng > 1.6 mm (wagon tracks tách riêng nếu rộng > 0.8 mm); ISI tổng > 13 mm/300 mm, rộng > 3 mm, hoặc >4 ISI max width.',
      '• Sec 9.3.9.3 Hollow Bead (HB): Đơn > 25 mm, tổng > 50 mm/300 mm, hoặc > 8% L.',
      '• Sec 9.3.10 Cracks: Cấm mọi vết nứt trừ crater/star crack ≤ 5/32 in. (4 mm).',
      '• Sec 9.7.2 & Table 8 Undercut: Đo cơ khí quyết định nếu có cả đo cơ khí & RT. (>0.8 mm hoặc >12.5% t → Loại | >0.4–≤0.8 mm hoặc >6–≤12.5% t → max 50 mm/300 mm hoặc 1/6 L | ≤0.4 mm hoặc ≤6% t → Đạt).',
      '• Sec 9.8 Visual IC: Nếu kiểm tra bằng mắt độ sâu IC > chiều cao cap tại cùng vị trí → Defect.'
    ]
  },
  {
    id: 'api-10-12',
    title: 'Sections 10–12 & Annexes: Repair, IQI, Mechanized & ECA (PDF Tr. 65–168)',
    content: [
      '• Sec 10.2.1 Company Authorization bắt buộc cho: (a) Crack repair, (b) Back weld repair, (c) Double repair, (d) Ống OD < 2.375 in. (60.3 mm).',
      '• Sec 10.2.3 Crack cut-out: Chiều dài vết nứt > 8% chiều dài mối hàn HOẶC xuất hiện nứt lại sau khi sửa (cấm double repair vết nứt).',
      '• Sec 10.2.6.2 Min repair area length: ≥ 2 in. (50 mm) tại điểm sâu nhất.',
      '• Sec 10.5 & 10.6: Ghi nhận hồ sơ sửa chữa; NDT toàn vùng sửa + ít nhất 2 in. (50 mm) mỗi bên.',
      '• Sec 11.1.6 & Table 17 IQI: SWE/SWV tối thiểu 4 IQI đều quanh chu vi; DWE/DWV tối thiểu 1 IQI phía nguồn. Dày >6.4–9.5 mm → ASTM E747 dây 0.010 in. (0.25 mm) Set A hoặc B.',
      '• Sec 12 Mechanized Welding | Annex A (ECA Alternative Acceptance) | Annex B (In-service Welding).'
    ]
  }
];
