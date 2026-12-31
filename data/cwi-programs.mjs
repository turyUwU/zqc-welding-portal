import { QUESTIONS as AWS_CWI_QUESTIONS } from './cwi-data.mjs';
import { PROGRAMS_EN, enrichQuestionBi } from './cwi-en-bank.mjs';

const CSWIP_31_QUESTIONS = [
  {
    id: 'C31_A1',
    part: 'A',
    topic: 'CSWIP 3.1 · Duties & Symbols (ISO 2553)',
    weightPct: 20,
    q: 'Theo tiêu chuẩn EN ISO 2553, đối với ký hiệu hàn có đường đứt nét nằm DƯỚI đường tham chiếu liên tục (System A), mối hàn nằm ở phía nào?',
    opts: [
      'Phía mũi tên (Arrow side)',
      'Phía đối diện mũi tên (Other side)',
      'Hàn đối xứng cả hai phía',
      'Hàn xung quanh chu vi (All around)'
    ],
    ans: 1,
    exp: 'Trong ISO 2553 System A, đường liên tục chỉ phía mũi tên (Arrow side) còn đường đứt nét (identification line) chỉ phía đối diện (Other side), bất kể nằm trên hay dưới đường liền.',
    ref: 'EN ISO 2553:2019 Sec 4.2 · Welding Symbol Identification Line'
  },
  {
    id: 'C31_A2',
    part: 'A',
    topic: 'CSWIP 3.1 · Heat Input & Metallurgy',
    weightPct: 20,
    q: 'Khi hàn SMAW (111) ở dòng 140 A, điện áp 24 V và tốc độ di chuyển 180 mm/phút (hệ số hiệu suất nhiệt k = 0.8 theo EN 1011-1), nhiệt lượng đường hàn Q (Heat Input) xấp xỉ bao nhiêu?',
    opts: ['0.65 kJ/mm', '0.90 kJ/mm', '1.12 kJ/mm', '1.40 kJ/mm'],
    ans: 1,
    exp: 'Q = k × (U × I × 60) / (v × 1000) = 0.8 × (24 × 140 × 60) / (180 × 1000) = 0.8 × 201600 / 180000 = 0.896 ≈ 0.90 kJ/mm.',
    ref: 'BS EN 1011-1 Clause 19 · Heat Input with Thermal Efficiency k=0.8 (SMAW)'
  },
  {
    id: 'C31_A3',
    part: 'A',
    topic: 'CSWIP 3.1 · Heat Input & Metallurgy',
    weightPct: 20,
    q: 'Bốn điều kiện bắt buộc phải hội tụ đồng thời để xảy ra nứt nguội do hydro (HICC / Cold Cracking) ở vùng ảnh hưởng nhiệt HAZ thép carbon-mangan là gì?',
    opts: [
      'Hydro khuếch tán, ứng suất dư kéo, cấu trúc tế vi giòn (Martensite) và nhiệt độ vùng hàn dưới ~150°C',
      'Thiếu khí bảo vệ, tốc độ hàn chậm, lưu huỳnh cao và nhiệt độ trên 600°C',
      'Carbon tương đương thấp (< 0.25%), que hàn rutil, đường hàn nhiều lớp và thép austenit',
      'Xỉ kẹt giữa lớp, rỗ khí bề mặt, điện cực đường kính lớn và dòng xoay chiều AC'
    ],
    ans: 0,
    exp: 'TWI/CSWIP 3.1 nhấn mạnh 4 yếu tố HICC: Hydro > mức giới hạn, tổ chức nhạy cảm (Martensite), ứng suất kéo và nhiệt độ thấp (< ~150°C). Sấy que ít hydro & gia nhiệt trước giúp loại bỏ yếu tố này.',
    ref: 'TWI WIS-5 Sec 9 · Hydrogen Induced Cold Cracking'
  },
  {
    id: 'C31_A4',
    part: 'A',
    topic: 'CSWIP 3.1 · Welding Processes',
    weightPct: 20,
    q: 'Trong quy trình hàn TIG (141) thép carbon và thép không gỉ, cực tính tiêu chuẩn và khí bảo vệ phổ biến nhất là gì?',
    opts: [
      'DCEP (cực dương điện cực) với khí 100% CO2',
      'DCEN (cực âm điện cực) với khí 100% Argon',
      'AC cân bằng với hỗn hợp Ar + 20% CO2',
      'DCEN với hỗn hợp Ar + 5% O2'
    ],
    ans: 1,
    exp: 'Hàn TIG thép dùng DCEN (~70% nhiệt tập trung vào vật hàn giúp điện cực Vonfram bền không chảy) cùng khí trơ Argon tinh khiết (không dùng CO2/O2 vì sẽ oxy hóa điện cực Vonfram).',
    ref: 'TWI CSWIP 3.1 · TIG (141) Polarity & Shielding Gas'
  },
  {
    id: 'C31_A5',
    part: 'A',
    topic: 'CSWIP 3.1 · Welding Processes',
    weightPct: 20,
    q: 'Với nguồn hàn hồ quang chìm SAW (121) hoặc MIG/MAG (135) dùng dây cấp liên tục, đặc tính nguồn điện nào thường được sử dụng?',
    opts: [
      'Constant Current (CC — đường đặc tính dốc đứng)',
      'Constant Voltage (CV — đường đặc tính phẳng tự điều chỉnh chiều dài hồ quang)',
      'Biến áp xung tần số siêu cao',
      'Nguồn hàn điểm điện trở'
    ],
    ans: 1,
    exp: 'Quy trình bán tự động/tự động cấp dây tốc độ không đổi sử dụng nguồn CV (điện áp không đổi) để duy trì cơ chế tự điều chỉnh chiều dài hồ quang (self-adjusting arc).',
    ref: 'TWI CSWIP 3.1 · Power Source Characteristics (CV vs CC)'
  },
  {
    id: 'C31_A6',
    part: 'A',
    topic: 'CSWIP 3.1 · Carbon Equivalent & Preheat',
    weightPct: 20,
    q: 'Công thức tính Carbon tương đương (CEV) của IIW thường dùng để đánh giá tính hàn và nhu cầu gia nhiệt trước cho thép C-Mn là gì?',
    opts: [
      'CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15',
      'CEV = C + Mn/20 + Si/30 + Cr/10',
      'CEV = Cr + Mo + 1.5 Si + 0.5 Nb',
      'CEV = C + 3.3(S + P)'
    ],
    ans: 0,
    exp: 'Công thức IIW CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15; khi CEV > 0.45% thường cần xem xét gia nhiệt trước hoặc dùng que hàn hydro thấp.',
    ref: 'BS EN 1011-2 · IIW Carbon Equivalent Formula'
  },
  {
    id: 'C31_A7',
    part: 'A',
    topic: 'CSWIP 3.1 · Quality Systems (ISO 3834)',
    weightPct: 20,
    q: 'Theo tài liệu ISO 3834 trong Thư mục Drive 01, ba cấp độ yêu cầu chất lượng hàn nóng chảy từ nghiêm ngặt nhất đến cơ bản nhất tương ứng các phần nào?',
    opts: [
      'ISO 3834-2 (Comprehensive — Toàn diện), ISO 3834-3 (Standard — Tiêu chuẩn), ISO 3834-4 (Elementary — Cơ bản)',
      'ISO 3834-1 (Nuclear), ISO 3834-5 (Marine), ISO 3834-9 (Visual only)',
      'Chỉ có duy nhất ISO 3834-1 cho mọi loại nhà xưởng',
      'ISO 3834-4 khắt khe hơn ISO 3834-2'
    ],
    ans: 0,
    exp: 'ISO 3834 Part 2 quy định yêu cầu chất lượng toàn diện (thường yêu cầu truy xuất đầy đủ, ITP, hiệu chuẩn & PWHT), Part 3 tiêu chuẩn, Part 4 cơ bản.',
    ref: 'Drive Doc 01 · ISO 3834-2 / 3834-3 / 3834-4'
  },
  {
    id: 'C31_A8',
    part: 'A',
    topic: 'CSWIP 3.1 · WPS & Welder Qualification',
    weightPct: 20,
    q: 'Theo bộ tiêu chuẩn hàn ISO trong Thư mục Drive 02 (ISO 15614-1 & ISO 9606-1), sự khác biệt về đối tượng kiểm tra và duy trì hiệu lực giữa WPQR và Chứng chỉ Thợ hàn là gì?',
    opts: [
      'ISO 15614-1 đánh giá quy trình hàn WPQR (không hết hạn nếu xưởng duy trì chất lượng); ISO 9606-1 chứng nhận kỹ năng thợ hàn (bắt buộc xác nhận hành nghề mỗi 6 tháng)',
      'ISO 9606-1 dùng để phê duyệt WPS cho kết cấu cầu thép',
      'ISO 15614-1 hết hạn sau mỗi 3 tháng nếu không thi lại',
      'Thợ hàn đạt ISO 9606-1 tự động được quyền viết và ký WPQR mới'
    ],
    ans: 0,
    exp: 'ISO 15614-1 chứng minh sự phù hợp của quy trình hàn qua kiểm tra NDT + DT; ISO 9606-1 kiểm tra tay nghề thợ hàn và cần chữ ký xác nhận tính liên tục mỗi 6 tháng.',
    ref: 'Drive Doc 02 · ISO 15614-1 & ISO 9606-1'
  },
  {
    id: 'C31_A9',
    part: 'A',
    topic: 'CSWIP 3.1 · Quality Levels (TCVN 7472)',
    weightPct: 20,
    q: 'Tiêu chuẩn Việt Nam TCVN 7472:2005 (tương đương hoàn toàn ISO 5817 trong Thư mục Drive 03) quy định ngưỡng chấp nhận các khuyết tật hình học mối hàn theo ký hiệu nào?',
    opts: [
      'Ba cấp chất lượng D (Trung bình/Thấp), C (Khá), B (Cao — nghiêm ngặt nhất)',
      'Năm cấp từ 1 đến 5 theo tiêu chuẩn TCVN 4395',
      'Chỉ hai cấp Đạt (Pass) và Loại (Reject) cho mọi kết cấu',
      'Cấp X, Y, Z tùy theo đường kính que hàn'
    ],
    ans: 0,
    exp: 'TCVN 7472:2005 / ISO 5817 xác định 3 mức chất lượng B, C, D theo mức độ khắt khe giảm dần đối với khuyết tật bề mặt và bên trong.',
    ref: 'Drive Doc 03 · TCVN 7472:2005 & ISO 5817 Quality Levels'
  },
  {
    id: 'C31_A10',
    part: 'A',
    topic: 'CSWIP 3.1 · Visual Testing (IAEA TCS-13)',
    weightPct: 20,
    q: 'Theo tài liệu IAEA TCS-13 và ISO 17637 (Thư mục Drive 04.1 VT), điều kiện hình học khi thực hiện Kiểm tra Trực quan Trực tiếp (Direct VT) là gì?',
    opts: [
      'Khoảng cách mắt tới bề mặt kiểm tra ≤ 600 mm và góc nhìn tạo với bề mặt không nhỏ hơn 30°',
      'Khoảng cách mắt ≥ 1.5 m và góc nhìn < 10°',
      'Kiểm tra dưới độ rọi 50 lx không cần kính hỗ trợ',
      'Chỉ cần nhìn qua camera ở khoảng cách 5 m'
    ],
    ans: 0,
    exp: 'ISO 17637 & IAEA TCS-13 quy định Direct VT phải đặt mắt trong khoảng ≤ 600 mm từ bề mặt, góc nhìn ≥ 30° và chiếu sáng ≥ 350–500 lx.',
    ref: 'Drive Doc 04 · IAEA TCS-13 & ISO 17637 Direct VT'
  },
  {
    id: 'C31_B1',
    part: 'B',
    topic: 'CSWIP 3.1 · ISO 5817 Acceptance',
    weightPct: 25,
    q: 'Theo EN ISO 17637 (Kiểm tra trực quan mối hàn), điều kiện ánh sáng tối thiểu bắt buộc và mức khuyến nghị trên bề mặt mối hàn khi kiểm tra là bao nhiêu?',
    opts: [
      'Tối thiểu 160 lx, khuyến nghị 350 lx',
      'Tối thiểu 350 lx, khuyến nghị ≥ 500 lx',
      'Tối thiểu 1000 lx bắt buộc dùng đèn UV',
      'Tối thiểu 50 lx trong xưởng tối'
    ],
    ans: 1,
    exp: 'EN ISO 17637 Sec 5 quy định cường độ sáng tại bề mặt kiểm tra tối thiểu 350 lx, khuyến nghị 500 lx (tương đương độ sáng văn phòng/bàn kiểm tra tốt); khoảng cách mắt ≤ 600 mm và góc nhìn ≥ 30°.',
    ref: 'EN ISO 17637:2016 Clause 5 · Illumination & Viewing Conditions'
  },
  {
    id: 'C31_B2',
    part: 'B',
    topic: 'CSWIP 3.1 · ISO 5817 Acceptance',
    weightPct: 25,
    q: 'Theo EN ISO 5817, mối hàn chịu tải trọng mỏi cao hoặc yêu cầu nghiêm ngặt nhất (Strict / Stringent) được xếp vào cấp chất lượng nào?',
    opts: ['Quality Level D (Moderate)', 'Quality Level C (Intermediate)', 'Quality Level B (Stringent)', 'Quality Level A (Critical)'],
    ans: 2,
    exp: 'ISO 5817 chia làm 3 cấp: B (nghiêm ngặt nhất), C (trung bình) và D (thông thường). Không có Level A.',
    ref: 'EN ISO 5817:2023 Clause 4 · Quality Levels B, C, D'
  },
  {
    id: 'C31_B3',
    part: 'B',
    topic: 'CSWIP 3.1 · Destructive & Macro Tests',
    weightPct: 25,
    q: 'Khi ăn mòn mặt cắt ngang thô (Macro Examination theo ISO 17639) trên thép carbon, dung dịch thường dùng để làm hiện rõ ranh giới các lớp hàn, vùng HAZ và không ngấu là gì?',
    opts: ['Nước muối bão hòa 5%', 'Dung dịch Nital (2–10% Axit Nitric pha trong Ethanol/Methanol)', 'Axit Flohydric 50% (HF)', 'Dung dịch Xà phòng kiểm tra rò khí'],
    ans: 1,
    exp: 'Macro etching thép carbon sử dụng Nital (thường 5%–10% HNO3 trong cồn), bộc lộ rất rõ số lớp hàn (run sequence), độ ngấu, HAZ, xỉ kẹt và các vết nứt tế vi.',
    ref: 'EN ISO 17639 · Macroscopic Examination (Nital Etchant)'
  },
  {
    id: 'C31_B4',
    part: 'B',
    topic: 'CSWIP 3.1 · Visual & Gauge Practice',
    weightPct: 25,
    q: 'Đối với mối hàn góc kích thước thiết kế cạnh z = 8 mm (một phía) không yêu cầu độ sâu ngấu thêm, chiều cao họng thiết kế a tối thiểu là bao nhiêu?',
    opts: ['4.0 mm', '5.7 mm (0.7 × 8 mm)', '8.0 mm', '11.3 mm'],
    ans: 1,
    exp: 'Chiều cao họng lý thuyết a = z × sin(45°) ≈ 0.707 × 8 = 5.66 ≈ 5.7 mm. Ngược lại z ≈ 1.414 × a.',
    ref: 'TWI CSWIP 3.1 · Fillet Weld Design Throat (a = 0.707z)'
  },
  {
    id: 'C31_B5',
    part: 'B',
    topic: 'CSWIP 3.1 · Imperfection Codes (ISO 6520-1)',
    weightPct: 25,
    q: 'Khi lập báo cáo kiểm tra khuyết tật theo ISO 6520-1 (Drive Doc 03), mã số 2011 / 2017 và 401 / 402 lần lượt đại diện cho cặp khuyết tật nào?',
    opts: [
      '2011/2017: Rỗ khí đơn / Rỗ hình sâu (Cavities); 401/402: Không ngấu (LOF) / Thấu không hết (Lack of penetration)',
      '2011/2017: Cháy cạnh; 401/402: Nứt nguội',
      '2011/2017: Bắn tóe bề mặt; 401/402: Độ lồi vượt chuẩn',
      '2011/2017: Ngậm Vonfram; 401/402: Lệch mép'
    ],
    ans: 0,
    exp: 'Trong ISO 6520-1: Group 2 (2011 gas pore, 2017 wormhole), Group 4 (401 lack of fusion, 402 incomplete penetration).',
    ref: 'Drive Doc 03 · ISO 6520-1 Designations (201x & 401/402)'
  },
  {
    id: 'C31_B6',
    part: 'B',
    topic: 'CSWIP 3.1 · NDT Practice (IAEA TCS-52/PT)',
    weightPct: 25,
    q: 'Theo quy trình kiểm tra thẩm thấu lỏng (PT) ISO 3452-1 & IAEA (Thư mục Drive 04.2), vì sao KHÔNG được dùng bàn chải sắt thô hoặc máy mài mạnh lên bề mặt nhôm/inox trước khi phun chất thấm?',
    opts: [
      'Có thể làm bít/dát kim loại che lấp miệng vết nứt mảnh khiến chất thấm không chui vào khe hở được (smearing)',
      'Làm thép không gỉ mất hoàn toàn khả năng thấm nước',
      'Tăng độ sáng của thuốc hiện hình lên quá mức',
      'Không ảnh hưởng gì nếu phun dư chất thấm'
    ],
    ans: 0,
    exp: 'Gia công cơ học mạnh như mài thô/búa gõ xỉ (peening/smearing) trên vật liệu dẻo sẽ bịt miệng vết nứt bề mặt, vô hiệu hóa phương pháp PT.',
    ref: 'Drive Doc 04 · ISO 3452-1 & IAEA PT Pre-cleaning Precaution'
  },
  {
    id: 'C31_B7',
    part: 'B',
    topic: 'CSWIP 3.1 · Coating Surface Prep (NORSOK M-501)',
    weightPct: 25,
    q: 'Theo NORSOK M-501 (§4.4 & §6.1, Drive PDF) khi thanh tra bề mặt kết cấu hàn trước sơn phủ Offshore, yêu cầu nhiệt độ thép so với điểm sương (Dew Point) và xử lý cạnh sắc theo ISO 8501-3 Grade P3 là gì?',
    opts: [
      'Nhiệt độ thép tối thiểu cao hơn điểm sương ≥ 3°C (RH ≤ 85%), cạnh sắc/mối hàn gồ ghề phải mài đạt ISO 8501-3 P3 (bán kính tối thiểu R = 2 mm)',
      'Chỉ cần nhiệt độ thép cao hơn 0.5°C và giữ nguyên cạnh cắt CNC sắc 90°',
      'Độ ẩm không khí cho phép 98% miễn là sơn lót epoxy',
      'Không cần kiểm tra muối hòa tan trên bề mặt sau phun bi'
    ],
    ans: 0,
    exp: 'NORSOK M-501 §4.4 quy định thép ≥ 3°C trên dew point, RH ≤ 85%, > 0°C; §6.1 yêu cầu chuẩn bị cạnh/mối hàn đạt ISO 8501-3 Grade P3 với bán kính bo cạnh tối thiểu 2 mm.',
    ref: 'NORSOK M-501 Ed.6 §4.4 & §6.1 (Drive PDF)'
  },
  {
    id: 'C31_B8',
    part: 'B',
    topic: 'CSWIP 3.1 · Penetrant Workflow (ISO 3452-1)',
    weightPct: 25,
    q: 'Trình tự 6 bước chuẩn của quy trình Kiểm tra Thẩm thấu Lỏng (PT — ISO 3452-1 / Drive 04.2) từ đầu đến cuối là gì?',
    opts: [
      'Làm sạch sơ bộ → Phun chất thấm & giữ thời gian thấm → Loại bỏ chất thấm dư → Phun hiện hình (Developer) → Quan sát & đánh giá → Làm sạch sau thử',
      'Phun hiện hình → Phun chất thấm → Rửa sạch hoàn toàn bằng nước áp lực cao → Đọc ngay',
      'Phun chất thấm → Mài phẳng bề mặt → Phun hiện hình → Bàn giao',
      'Ngâm axit → Phun bột từ khô → Chiếu đèn UV'
    ],
    ans: 0,
    exp: 'Quy trình PT 6 bước chuẩn theo ISO 3452-1 (Drive 04.2): Pre-cleaning → Penetration → Excess penetrant removal → Development → Inspection → Post-cleaning.',
    ref: 'Drive Doc 04.2 · ISO 3452-1 Six-Step PT Sequence'
  }
];

const CSWIP_32_QUESTIONS = [
  {
    id: 'C32_A1',
    part: 'A',
    topic: 'CSWIP 3.2 · Stainless Metallurgy (WRC/Delta)',
    weightPct: 25,
    q: 'Khi hàn thép không gỉ Austenit (ví dụ 304/316), tại sao kim loại mối hàn cần duy trì hàm lượng Delta Ferrite khoảng 3–10 FN (Ferrite Number)?',
    opts: [
      'Để tăng tính từ tính giúp dễ kiểm tra MT',
      'Để ngăn ngừa nứt nóng hóa rắn (Solidification Cracking) do độ hòa tan tạp chất P, S trong ferrite cao hơn austenit',
      'Để làm thép cứng như Martensite chịu mài mòn',
      'Để giảm nhiệt độ nóng chảy của hồ quang'
    ],
    ans: 1,
    exp: 'Delta Ferrite (3–10 FN theo biểu đồ WRC-1992) có khả năng hòa tan lưu huỳnh/photpho tốt hơn và tạo ranh giới pha khúc khuỷu ngăn vết nứt nóng dọc trục mối hàn. Quá cao (>12–15 FN) khi nung 550–850°C sẽ dễ biến thành pha Sigma giòn.',
    ref: 'TWI CSWIP 3.2 · WRC-1992 Diagram & Hot Cracking Prevention'
  },
  {
    id: 'C32_A2',
    part: 'A',
    topic: 'CSWIP 3.2 · Metallurgy & Cracking',
    weightPct: 25,
    q: 'Hiện tượng nhạy cảm hóa (Weld Decay / Intergranular Corrosion) ở vùng HAZ thép không gỉ 304 thường xảy ra ở dải nhiệt độ nào và cách phòng chống tối ưu là gì?',
    opts: [
      'Dải 450–850°C gây kết tủa Cr23C6 tại biên hạt; dùng thép Low Carbon (304L, C ≤ 0.03%) hoặc ổn định hóa Nb/Ti (347/321)',
      'Dải 100–200°C; khắc phục bằng gia nhiệt trước 300°C',
      'Dải 1200–1400°C; khắc phục bằng tăng Heat Input gấp đôi',
      'Chỉ xảy ra khi hàn bằng khí Argon tinh khiết'
    ],
    ans: 0,
    exp: 'Ở 450–850°C, Cr kết hợp C tạo carbide crom Cr23C6 tại biên hạt làm vùng biên hạt nghèo Cr (<12%) mất thụ động chống ăn mòn. Thép 304L/316L hoặc ổn định Ti/Nb loại bỏ sự thiếu hụt Cr này.',
    ref: 'TWI CSWIP 3.2 · Austenitic Stainless Steel Sensitization'
  },
  {
    id: 'C32_A3',
    part: 'A',
    topic: 'CSWIP 3.2 · Fracture Mechanics',
    weightPct: 25,
    q: 'Trong thử nghiệm va đập Charpy V-Notch (CVN — ISO 148-1), đại lượng nào giúp Senior Inspector đánh giá sự chuyển dịch từ phá hủy dẻo sang phá hủy giòn?',
    opts: [
      'Nhiệt độ chuyển tiếp dẻo-giòn (DBTT) kết hợp với năng lượng hấp thụ (Joule) và tỷ lệ vết gãy tinh thể (%)',
      'Chỉ số độ cứng Vickers HV10 ở lớp lót',
      'Giới hạn chảy Rp0.2 ở nhiệt độ phòng',
      'Độ giãn dài tương đối A5'
    ],
    ans: 0,
    exp: 'Thử nghiệm CVN tại các mức nhiệt độ hạ thấp vẽ đường cong chuyển tiếp dẻo-giòn (DBTT), kết hợp giá trị Joule tối thiểu (ví dụ 27J hay 40J) và Lateral Expansion.',
    ref: 'TWI CSWIP 3.2 · Fracture Toughness & DBTT Curve'
  },
  {
    id: 'C32_A4',
    part: 'A',
    topic: 'CSWIP 3.2 · Cracking & PWHT',
    weightPct: 25,
    q: 'Nứt tái nung nhiệt (Reheat Cracking / Stress Relief Cracking) trong quá trình PWHT thường gặp nhất ở loại vật liệu và vị trí nào?',
    opts: [
      'Thép hợp kim thấp bền nóng chứa Cr-Mo-V tại vùng HAZ hạt thô do carbide kết tủa làm cứng bên trong hạt',
      'Nhôm hợp kim 5083 ở giữa đường hàn lấp',
      'Thép carbon mềm Q235 có bề dày 4 mm',
      'Đồng đỏ nguyên chất khi hàn TIG'
    ],
    ans: 0,
    exp: 'Thép Cr-Mo-V (nhất là V > 0.1%) khi PWHT ~550–650°C kết tủa mịn carbide Vanadi trong lõi hạt làm biến dạng tập trung vào biên hạt yếu gây nứt chân mối hàn hạt thô HAZ.',
    ref: 'TWI CSWIP 3.2 · Reheat Cracking Mechanism in Cr-Mo-V Steels'
  },
  {
    id: 'C32_A5',
    part: 'A',
    topic: 'CSWIP 3.2 · Welding Coordination & ISO 3834',
    weightPct: 25,
    q: 'Trong hệ thống quản lý chất lượng ISO 3834-2 (Drive Doc 01), nhân sự chịu trách nhiệm kỹ thuật toàn diện đối với xem xét hợp đồng, lựa chọn nhà thầu phụ, thẩm định WPS và giám sát thi công hàn theo ISO 14731 là ai?',
    opts: [
      'Điều phối viên Hàn Có Trách nhiệm (RWC — Responsible Welding Coordinator)',
      'Chỉ duy nhất tổ trưởng tổ bảo vệ công trường',
      'Thợ hàn mới đạt chứng chỉ bậc cơ bản 1F',
      'Nhân viên kho quản lý vật tư văn phòng'
    ],
    ans: 0,
    exp: 'ISO 3834-2 yêu cầu doanh nghiệp phải chỉ định RWC đủ năng lực theo ISO 14731 (thường IWE/IWT/IWS hoặc CSWIP 3.2/Senior Engineer tương ứng phạm vi công việc).',
    ref: 'Drive Doc 01 · ISO 3834-2 & ISO 14731 RWC Duties'
  },
  {
    id: 'C32_A6',
    part: 'A',
    topic: 'CSWIP 3.2 · Offshore Transition Joints (NORSOK M-501)',
    weightPct: 25,
    q: 'Theo NORSOK M-501 (§4.8, Drive PDF) đối với mối nối hàn khác loại giữa thép carbon (CS) có sơn bảo vệ và thép không gỉ (SS) không sơn trên giàn Offshore, phạm vi sơn phủ phải phủ trùm như thế nào và có được dùng sơn kẽm (metallic zinc) lên inox không?',
    opts: [
      'Hệ sơn trên thép carbon phải sơn lấn sang vùng thép không gỉ tối thiểu 50 mm vượt qua mối hàn; tuyệt đối KHÔNG dùng sơn gốc kẽm (metallic zinc) trên bề mặt inox',
      'Dừng sơn cách mép hàn thép carbon đúng 50 mm để chừa rỉ tự nhiên',
      'Bắt buộc phun kẽm giàu (zinc ethyl silicate) trực tiếp lên toàn bộ ống inox 316L',
      'Không có quy định tách biệt khi sơn mối hàn dị kim CS-SS'
    ],
    ans: 0,
    exp: 'NORSOK M-501 §4.8 quy định phủ hệ sơn CS vượt qua mối hàn sang bề mặt SS ít nhất 50 mm để tránh ăn mòn điện hóa kẽ hở, và cấm phủ sơn kẽm kim loại lên SS do nguy cơ nứt lỏng hóa kim loại khi gặp nhiệt cao (LME).',
    ref: 'NORSOK M-501 Ed.6 §4.8 · Dissimilar Welds Coating (Drive PDF)'
  },
  {
    id: 'C32_A7',
    part: 'A',
    topic: 'CSWIP 3.2 · CDW & PWHT Alternatives',
    weightPct: 25,
    q: 'Khi không thể thực hiện PWHT bình chịu áp lực thép P-No. 1/3/4 và áp dụng Hàn lắng đọng có kiểm soát (CDW / Temper Bead) theo API 510 §8.6.3 / ASME PCC-2 Art. 209, yêu cầu xử lý nhiệt khuếch tán hydro (Hydrogen Bakeout) cho hàn SMAW là gì?',
    opts: [
      'Trước khi để nguội dưới preheat tối thiểu, gia nhiệt lên 260°C ± 30°C (500°F ± 50°F) giữ ít nhất 2 giờ — có thể bỏ qua bước này nếu dùng điện cực H4 (như E7018-H4)',
      'Nhúng ngay vào nước lạnh để tôi martensite bề mặt',
      'Giữ ở 900°C trong 24 giờ cho mọi trường hợp',
      'Không bao giờ cần dùng điện cực hydro thấp H8/H4'
    ],
    ans: 0,
    exp: 'API 510 §8.6.3 f)8) & ASME PCC-2 Art. 209 quy định postheating bakeout 260°C ± 30°C trong ≥ 2 giờ ngay sau hàn SMAW để thoát hydro (miễn khi dùng H4) và mài bỏ lớp temper bead cuối bằng mặt thép nền.',
    ref: 'API 510:2022 §8.6.3 & ASME PCC-2 Art. 209 (Drive PDFs)'
  },
  {
    id: 'C32_B1',
    part: 'B',
    topic: 'CSWIP 3.2 · ISO 3834 & Quality',
    weightPct: 25,
    q: 'Bộ tiêu chuẩn EN ISO 3834 quy định các yêu cầu chất lượng đối với hàn nóng chảy kim loại chia làm 3 cấp nào (Part 2, Part 3, Part 4)?',
    opts: [
      'Part 2: Comprehensive (Toàn diện), Part 3: Standard (Tiêu chuẩn), Part 4: Elementary (Cơ bản)',
      'Part 2: Class 1 Nuclear, Part 3: Offshore, Part 4: Pipeline',
      'Part 2: VT only, Part 3: RT only, Part 4: UT only',
      'Part 2: Manual, Part 3: Automatic, Part 4: Robotic'
    ],
    ans: 0,
    exp: 'ISO 3834-2 là mức toàn diện cho kết cấu trọng yếu/áp lực, 3834-3 là mức tiêu chuẩn, và 3834-4 là mức cơ bản.',
    ref: 'EN ISO 3834 · Quality Requirements for Fusion Welding'
  },
  {
    id: 'C32_B2',
    part: 'B',
    topic: 'CSWIP 3.2 · Advanced NDT & RT',
    weightPct: 25,
    q: 'Trong chụp ảnh bức xạ công nghiệp (RT — ISO 17636-1 Class B), hiện tượng "Geometric Unsharpness (Ug)" phụ thuộc trực tiếp vào yếu tố nào sau đây?',
    opts: [
      'Ug = (f × d) / D — Tỷ lệ thuận với kích thước tiêu điểm (f) & khoảng cách vật-phim (d), tỷ lệ nghịch với khoảng cách nguồn-vật (D)',
      'Ug chỉ phụ thuộc vào tốc độ rửa phim',
      'Ug tăng khi giảm thời gian chiếu',
      'Ug chỉ phụ thuộc vào nhiệt độ phòng rửa phim'
    ],
    ans: 0,
    exp: 'Công thức chuẩn Ug = f·b / a (kích thước tiêu điểm × khoảng cách từ khuyết tật tới phim / khoảng cách nguồn tới bề mặt nguồn vật). Giảm f và tăng SFD giúp ảnh sắc nét hơn.',
    ref: 'EN ISO 17636-1 · Geometric Unsharpness Principles'
  },
  {
    id: 'C32_B3',
    part: 'B',
    topic: 'CSWIP 3.2 · WPQR & Variables (ISO 15614-1)',
    weightPct: 25,
    q: 'Theo EN ISO 15614-1 Level 2, khi doanh nghiệp đã có WPQR đạt chuẩn bằng quy trình 135 (MAG) ở chiều dày t = 20 mm, phạm vi chiều dày kim loại cơ bản được phép hàn là bao nhiêu cho mối hàn đối đầu nhiều lớp (multi-run)?',
    opts: [
      'Từ 0.5t (10 mm) đến 2t (40 mm)',
      'Chỉ duy nhất đúng 20 mm',
      'Từ 3 mm đến 40 mm',
      'Từ 10 mm đến 20 mm'
    ],
    ans: 0,
    exp: 'ISO 15614-1 Table 5 quy định với mối hàn đối đầu nhiều lớp khi t ≥ 12 mm và <= 100 mm: phạm vi chứng nhận là 0.5t đến 2t (tức 10 mm đến 40 mm cho t=20 mm).',
    ref: 'EN ISO 15614-1:2017 Table 5 · Thickness Qualification Range'
  },
  {
    id: 'C32_B4',
    part: 'B',
    topic: 'CSWIP 3.2 · Supervision & Auditing',
    weightPct: 25,
    q: 'Nhiệm vụ cốt lõi của CSWIP 3.2 Senior Welding Inspector khi kiểm tra ITP (Inspection & Test Plan) từ nhà thầu phụ so với CSWIP 3.1 là gì?',
    opts: [
      'Đặt Hold Points (H) & Witness Points (W), đánh giá tuân thủ hệ thống ISO 3834/WPQR và giải quyết các sai lỗi NDT phức tạp / NCR',
      'Chỉ đo kích thước chân hàn bằng thước fillet sau khi sơn phủ',
      'Trực tiếp đứng hàn sửa chữa toàn bộ mối lỗi',
      'Chỉ đếm số que hàn tiêu thụ trong ngày'
    ],
    ans: 0,
    exp: 'CSWIP 3.2 chịu trách nhiệm quản lý toàn bộ quy trình kiểm tra, xem xét thẩm định WPS/WPQR/ITP, giám sát đội ngũ 3.1/NDT và ra quyết định xử lý kỹ thuật đối với NCR/tài liệu.',
    ref: 'CSWIP Document WI-6-92 · Duties of Senior Welding Inspector (3.2)'
  },
  {
    id: 'C32_B5',
    part: 'B',
    topic: 'CSWIP 3.2 · NDT Governance (ISO 9712:2021)',
    weightPct: 25,
    q: 'Theo ISO 9712:2021 (§6.3 & §8.3.4, Drive PDF), chuyên gia NDT Level 3 có thẩm quyền gì vượt trội so với Level 2, và điểm đỗ tối thiểu ở từng học phần thi Level 3 (A, B, C, D, E, F) là bao nhiêu?',
    opts: [
      'Level 3 được thẩm định/xác thực (validate) quy trình NDT và hỗ trợ thiết lập tiêu chí nghiệm thu khi chuẩn còn thiếu; phải đạt tối thiểu ≥ 70% ở MỌI phần thi từ A đến F',
      'Level 3 chỉ được chấm kết quả Level 1 với điểm đỗ trung bình 50%',
      'Level 3 chỉ cần đạt 70% phần D, phần E và F được miễn hoàn toàn',
      'Level 2 tự phê duyệt quy trình NDT cấp 3 mà không cần giám sát'
    ],
    ans: 0,
    exp: 'ISO 9712:2021 §6.3.2 & §8.3.4: Level 3 thẩm định tính chính xác kỹ thuật/biên tập của mọi quy trình & hướng dẫn NDT; ứng viên phải đạt ≥ 70% ở từng hạng mục Basic (A, B, C) và Main Method (D, E, F).',
    ref: 'ISO 9712:2021 §6.3.2 & §8.3.4 (Drive PDF)'
  },
  {
    id: 'C32_B6',
    part: 'B',
    topic: 'CSWIP 3.2 · Examiner Impartiality (ISO 9712:2021)',
    weightPct: 25,
    q: 'Theo quy định tính khách quan của Giám khảo và Gia hạn/Tái chứng nhận tại ISO 9712:2021 (§5.8.2, §9.3, §10), phát biểu nào chính xác?',
    opts: [
      'Giám khảo Level 3 không được chấm thi bất kỳ thí sinh nào do chính mình trực tiếp đào tạo trong vòng 2 năm sau khóa học; chứng chỉ hiệu lực tối đa 5 năm (gia hạn Credit ≥ 100 điểm hoặc 50% thực hành) & tái thi 10 năm',
      'Giảng viên đào tạo được quyền trực tiếp ký cấp bằng thi thực hành cho học viên ngay ngày hôm sau',
      'Chứng chỉ ISO 9712 có giá trị 9 năm và không bao giờ phải khám mắt định kỳ',
      'Chỉ cần gián đoạn công việc 6 tháng là bị thu hồi vĩnh viễn chứng chỉ'
    ],
    ans: 0,
    exp: 'ISO 9712:2021 §5.8.2 quy định thời gian cách ly 2 năm với học viên tự đào tạo; §9.3.1 thời hạn 5 năm; §10.2 gia hạn 100 điểm Structured Credit hoặc 50% thực hành; §11 tái chứng nhận sau 2 chu kỳ (10 năm).',
    ref: 'ISO 9712:2021 §5.8.2, §9.3 & §10–11 (Drive PDF)'
  },
  {
    id: 'C32_B7',
    part: 'B',
    topic: 'CSWIP 3.2 · RT Procedure Review (IAEA TECDOC-628)',
    weightPct: 25,
    q: 'Khi CSWIP 3.2 kiểm tra quy trình chụp ảnh bức xạ (RT) theo IAEA TECDOC-628 / ISO 17636, nếu giữ nguyên kích thước tiêu điểm nguồn bức xạ F = 2.0 mm và chiều dày thành ống t = 20 mm, cần thay đổi khoảng cách nguồn–mặt trước vật (D₀) thế nào nếu độ nhòe hình học Ug đang vượt chuẩn?',
    opts: [
      'Tăng khoảng cách nguồn–vật D₀ (Source-to-Object Distance) vì Ug = F × t / D₀ tỷ lệ nghịch với D₀',
      'Giảm khoảng cách D₀ xuống sát nguồn càng gần càng sắc nét',
      'Giữ nguyên D₀ và tăng thời gian chiếu gấp đôi',
      'Đặt chỉ thị IQI ra xa phim thêm 50 mm'
    ],
    ans: 0,
    exp: 'Theo công thức hình học Ug = (F × t) / D₀ (IAEA TECDOC-628 / ISO 17636), để giảm độ nhòe Ug phải giảm tiêu điểm F, đặt phim sát mối hàn (giảm d) hoặc tăng khoảng cách nguồn-vật D₀.',
    ref: 'Drive Doc 04.5 · IAEA TECDOC-628 & ISO 17636'
  }
];

const API_INTEGRITY_QUESTIONS = [
  {
    id: 'API_A1',
    part: 'A',
    topic: 'API 510/570 · Thickness & Corrosion Rate',
    weightPct: 25,
    q: 'Một bình áp lực API 510 đo chiều dày thực tế t_actual = 14.0 mm, chiều dày tối thiểu yêu cầu t_min = 10.0 mm, và tốc độ ăn mòn dài hạn CR = 0.5 mm/năm. Tuổi thọ còn lại (Remaining Life) là bao nhiêu?',
    opts: ['4 năm', '8 năm', '10 năm', '20 năm'],
    ans: 1,
    exp: 'Remaining Life = (t_actual - t_min) / CR = (14.0 - 10.0) / 0.5 = 8.0 năm. Theo API 510, chu kỳ đo dày tiếp theo không vượt quá min(Remaining Life / 2, 10 năm) = 4 năm.',
    ref: 'API 510 Sec 7.1 & 6.5 · Remaining Life & Half-Life Inspection Interval'
  },
  {
    id: 'API_A2',
    part: 'A',
    topic: 'API 510/570 · Damage Mechanisms (API 571)',
    weightPct: 25,
    q: 'Cơ chế hư hỏng Corrosion Under Insulation (CUI) trên đường ống & bình thép carbon theo API 571 phát triển mạnh nhất trong dải nhiệt độ vận hành nào?',
    opts: [
      'Từ -12°C đến 175°C (10°F đến 350°F), đặc biệt quanh 60–120°C',
      'Trên 600°C',
      'Chỉ dưới -50°C',
      'Từ 350°C đến 500°C'
    ],
    ans: 0,
    exp: 'API 571 Sec 4.3.3.2 nêu CUI thép carbon hoạt động mạnh từ -12°C đến 175°C nơi nước đọng dưới lớp bảo ôn không bay hơi kịp và tốc độ ăn mòn tăng nhanh gần 100–120°C.',
    ref: 'API RP 571 · Corrosion Under Insulation (CUI) Temperature Range'
  },
  {
    id: 'API_A3',
    part: 'A',
    topic: 'API 510/570 · Pressure & Hydrotest',
    weightPct: 25,
    q: 'Theo API 510 (tuân theo ASME Sec VIII Div.1 sau năm 1999), áp suất thử thủy lực chuẩn cho sửa chữa lớn (Alteration/Major Repair) tối thiểu bằng bao nhiêu nếu không tính hiệu chỉnh tỷ số ứng suất nhiệt độ?',
    opts: ['1.0 × MAWP', '1.1 × MAWP', '1.3 × MAWP × (Stress_test / Stress_design)', '2.5 × MAWP'],
    ans: 2,
    exp: 'ASME VIII Div.1 UG-99 & API 510 áp dụng hệ số thử thủy lực 1.3 × MAWP × (S_test / S_design). (Lưu ý các bình thiết kế trước 1999 có thể dùng 1.5×).',
    ref: 'API 510 Sec 5.8 · Hydrostatic Pressure Test (1.3× MAWP Rule)'
  },
  {
    id: 'API_A4',
    part: 'A',
    topic: 'API 510/570 · Piping Classes (API 570)',
    weightPct: 25,
    q: 'Theo phân loại đường ống API 570, tuyến ống dẫn khí độc (H2S cao), axit mạnh hoặc hydro dễ gây hậu quả thảm khốc khi rò rỉ thuộc cấp nào và chu kỳ kiểm tra bên ngoài (External VT) tối đa là bao lâu?',
    opts: [
      'Class 1 — External inspection tối đa mỗi 5 năm (Thickness mỗi 5 năm)',
      'Class 2 — External tối đa mỗi 10 năm',
      'Class 3 — External tối đa mỗi 15 năm',
      'Class 4 — Chỉ kiểm tra khi có rò rỉ'
    ],
    ans: 0,
    exp: 'API 570 Table 6.1: Class 1 (dịch vụ nguy hiểm nhất) yêu cầu kiểm tra trực quan bên ngoài (External) tối đa mỗi 5 năm và đo chiều dày tối đa mỗi 5 năm (hoặc nửa tuổi thọ còn lại nếu nhỏ hơn).',
    ref: 'API 570 Table 6.1 · Maximum Inspection Intervals by Piping Class'
  },
  {
    id: 'API_A5',
    part: 'A',
    topic: 'API 510/570 · Storage Tanks (API 653)',
    weightPct: 25,
    q: 'Khi thanh tra đáy bồn chứa dầu thô trụ đứng theo API 653, phương pháp kiểm tra không phá hủy (NDT) nào được dùng để dò toàn diện rỗ ăn mòn mặt dưới (Bottom-side Pitting) qua tấm đáy thép carbon?',
    opts: [
      'MFL (Magnetic Flux Leakage Floor Scan) kết hợp đo xác nhận UT',
      'Chỉ thử thấm lỏng PT ở mặt trên',
      'Chỉ kiểm tra bằng mắt từ đỉnh bồn',
      'Thử kéo mẫu cắt rời'
    ],
    ans: 0,
    exp: 'API 653 khuyến nghị dùng máy quét MFL (Từ thông rò) quét toàn bề mặt đáy bồn kết hợp đầu dò UT đo chiều sâu chính xác tại các vị trí có chỉ thị rỗ đáy.',
    ref: 'API 653 Sec 4.4 & 6.4 · Tank Bottom MFL + UT Inspection'
  },
  {
    id: 'API_A6',
    part: 'A',
    topic: 'API 510/570 · Fitness-for-Service & PRD',
    weightPct: 25,
    q: 'Cơ quan/tài liệu chuẩn của API chuyên dùng để đánh giá "Khả năng tiếp tục vận hành an toàn" (Fitness-For-Service) đối với thiết bị đang có khuyết tật như mòn cục bộ, vết nứt hoặc biến dạng là gì?',
    opts: ['API 579-1 / ASME FFS-1', 'API 1104 Sec 2', 'API 650 Appendix A', 'API RP 582'],
    ans: 0,
    exp: 'API 579-1 / ASME FFS-1 là tiêu chuẩn Fitness-For-Service gồm Level 1, 2, 3 đánh giá khuyết tật ăn mòn, rỗ, nứt và phồng rộp trên thiết bị áp lực và đường ống.',
    ref: 'API 510 / API 570 Reference · API 579-1/ASME FFS-1'
  },
  {
    id: 'API_A7',
    part: 'A',
    topic: 'API 510:2022 · Inspection Intervals',
    weightPct: 25,
    q: 'Theo API 510 (11th Ed., §6.4 & §6.5.1.1), khi bình chịu áp lực không áp dụng RBI và có Tuổi thọ Còn lại (Remaining Life) là 3 năm (< 4 năm), chu kỳ tối đa giữa các lần kiểm tra Bên ngoài (External) và Bên trong/Đo dày là bao nhiêu?',
    opts: [
      'External ≤ 5 năm (hoặc không muộn hơn kỳ internal); Internal / đo dày được phép chạy hết phần Remaining Life nhưng tối đa 2 năm (với Remaining Life = 3 năm → tối đa 2 năm)',
      'Internal được kéo dài thành 10 năm bất chấp Remaining Life còn dưới 4 năm',
      'External 10 năm và Internal 15 năm',
      'Không cần đo độ dày nữa nếu ăn mòn đều'
    ],
    ans: 0,
    exp: 'API 510:2022 §6.5.1.1: Chu kỳ Internal/CML ≤ min(1/2 Remaining Life, 10 năm); riêng trường hợp Remaining Life < 4 năm, chu kỳ được lấy bằng toàn bộ Remaining Life tối đa 2 năm.',
    ref: 'API 510 11th Ed.: §6.4.1 & §6.5.1.1 (Drive PDF)'
  },
  {
    id: 'API_A8',
    part: 'A',
    topic: 'API 510:2022 · On-Stream Substitution',
    weightPct: 25,
    q: 'Theo API 510:2022 §6.5.2.1 b), để thay thế kiểm tra Bên trong (Internal) bằng Kiểm tra Đang Vận Hành (On-Stream) đối với bình có thể chui vào được, điều kiện bắt buộc nào KHÔNG ĐƯỢC vi phạm?',
    opts: [
      'Tốc độ ăn mòn chung < 0.125 mm/năm (0.005 in./yr), Remaining Life > 10 năm, lịch sử ≥ 5 năm tương đồng và bình KHÔNG thuộc nhóm có nguy cơ nứt môi trường/hư hỏng hydro hoặc có lớp lót rời (strip lining)',
      'Tốc độ ăn mòn < 1.5 mm/năm và Remaining Life ≥ 2 năm',
      'Áp dụng thoải mái kể cả bình đang có nguy cơ SOHIC/HIC miễn là có bảo ôn bên ngoài',
      'Chỉ cần bình được sơn màu xanh bên ngoài'
    ],
    ans: 0,
    exp: 'API 510 §6.5.2.1 b) liệt kê đủ 7 điều kiện: general CR < 0.125 mm/yr, remaining life > 10 yrs, ≥ 5 yrs same service history, không nghi ngại khi external VT, dưới ngưỡng creep, không nứt môi trường/H2, và không dùng nonintegrally bonded liner.',
    ref: 'API 510 11th Ed.: §6.5.2.1 b) (Drive PDF)'
  },
  {
    id: 'API_A9',
    part: 'A',
    topic: 'API 510:2022 · PRDs & Deferral Rules',
    weightPct: 25,
    q: 'Theo API 510:2022 (§6.6.3 & §6.7.2), chu kỳ kiểm tra van an toàn PRD chuẩn và giới hạn Hoãn hạn Đơn giản (Simplified Deferral) một lần là bao nhiêu?',
    opts: [
      'PRD: Tối đa 5 năm (dịch vụ thông thường) / 10 năm (môi chất sạch không đóng cặn); Simplified Deferral: Tối đa 10% chu kỳ hiện tại hoặc 6 tháng (chọn giá trị nhỏ hơn) và chỉ hoãn 1 lần',
      'PRD kiểm tra mỗi 20 năm và hoãn hạn thoải mái không giới hạn số lần',
      'Simplified Deferral cho phép tăng chu kỳ lên gấp đôi (100%) mà không cần chữ ký thanh tra viên',
      'Bắt buộc rửa sạch mọi cặn bám trong PRD trước khi làm "as-received pop test"'
    ],
    ans: 0,
    exp: '§6.6.3.2–6.6.3.3: PRD tối đa 5 năm/10 năm, phải pop-test ngay khi mới tháo (chưa rửa cặn); §6.7.2 giới hạn Simplified Deferral ≤ min(10% interval, 6 months), chưa từng hoãn trước đó, có đồng thuận Inspector + Operations.',
    ref: 'API 510 11th Ed.: §6.6.3 & §6.7.2 (Drive PDF)'
  },
  {
    id: 'API_A10',
    part: 'A',
    topic: 'API 510:2022 · MAWP & Pitting Assessment',
    weightPct: 25,
    q: 'Theo API 510:2022 (§7.3.3 & §7.4.3), chiều dày dùng để tính MAWP kỳ tới là công thức nào và một vết rỗ phân tán rộng (Widely Scattered Pits) được bỏ qua nếu thỏa mãn điều kiện nào?',
    opts: [
      't = t_actual − 2(C_rate × I_internal); vết rỗ được bỏ qua khi phần dày còn lại dưới đáy rỗ > 1/2 t_required (> 1.6 mm), tổng diện tích rỗ sâu ≤ 45 cm² trong vòng tròn Ø 20 cm và tổng đường kính rỗ trên đường thẳng 20 cm ≤ 5 cm',
      't = t_actual + C_rate × I_internal; chỉ cần đường kính rỗ < 50 mm là bỏ qua hết',
      'Vết rỗ chỉ đánh giá trên vỏ tôn mỏng ≤ 3 mm và không liên quan tới t_required',
      'MAWP được tính trực tiếp từ chiều dày danh nghĩa ban đầu không cần trừ ăn mòn tương lai'
    ],
    ans: 0,
    exp: 'Equation (6) trong API 510 §7.3.3 lấy t = t_actual − 2(C_rate × I_internal) để đảm bảo đủ dày tại giữa 2 kỳ; §7.4.3 quy định 3 tiêu chí bỏ qua rỗ phân tán (> ½ t_req & > 1.6 mm, ≤ 45 cm² / 20 cm circle, ≤ 5 cm / 20 cm line).',
    ref: 'API 510 11th Ed.: §7.3.3 & §7.4.3 (Drive PDF)'
  },
  {
    id: 'API_A11',
    part: 'A',
    topic: 'API 510:2022 · Vessel Repairs & Patches',
    weightPct: 25,
    q: 'Theo API 510:2022 (§8.1.4 & §8.2.2), thép có hàm lượng Carbon bao nhiêu thì CẤM hàn sửa chữa, và khoảng cách tối thiểu giữa các chân mối hàn góc của hai miếng vá cạnh nhau là bao nhiêu?',
    opts: [
      'Thép C > 0.35% không được hàn; khoảng cách d ≥ 4√(Rt), góc miếng vá bo tròn R ≥ 25 mm (1 in.)',
      'Chỉ cấm hàn khi thép C > 2.0%; miếng vá để góc vuông 90° không cần khoảng cách tối thiểu',
      'Được phép hàn đè trực tiếp miếng vá mới chồng khít lên miếng vá cũ',
      'Insert plate sửa chữa vĩnh viễn không cần kiểm tra RT hoặc UT'
    ],
    ans: 0,
    exp: 'API 510 §8.1.4 cấm hàn thép C > 0.35% (>0.30% cần chú ý preheat); §8.2.2.3–4 yêu cầu góc miếng vá R ≥ 25 mm, cấm chồng lên nhau (trừ gia cường lỗ mở theo code) và giữ d = 4√(Rt).',
    ref: 'API 510 11th Ed.: §8.1.4 & §8.2.2.3–4 (Drive PDF)'
  },
  {
    id: 'API_A12',
    part: 'A',
    topic: 'API RP 580 · Risk-Based Inspection',
    weightPct: 25,
    q: 'Theo API RP 580 (Drive PDF), Risk được xác định bằng công thức nào và kiểm tra RBI KHÔNG thể thay thế hoàn toàn hành động giảm thiểu nào khi thiết bị đối mặt cơ chế hư hỏng tức thời?',
    opts: [
      'Risk = POF (Xác suất hư hỏng) × COF (Hậu quả hư hỏng mất chứa); RBI dựa trên kiểm tra định kỳ không thể kiểm soát cơ chế tức thời/khó lường như nứt giòn (Brittle Fracture) hoặc mỏi chu kỳ cao bằng một mình phương án kiểm tra',
      'Risk = Áp suất vận hành + Chiều dày danh nghĩa',
      'Chỉ cần tăng tần suất kiểm tra siêu âm là loại bỏ được 100% rủi ro về mức 0 tuyệt đối',
      'RBI chỉ xét hậu quả kinh tế, hoàn toàn bỏ qua độ độc hại và cháy nổ'
    ],
    ans: 0,
    exp: 'API RP 580 §4.1 & §5.5.3: Risk = POF × COF; kiểm tra chỉ giảm sự bất định về hư hỏng theo thời gian chứ không triệt tiêu rủi ro về 0 và không đủ đối với brittle fracture/fatigue (cần kiểm soát cửa sổ vận hành IOW, nâng cấp vật liệu hoặc sửa chữa).',
    ref: 'API RP 580 §4.1, §4.4 & §5.5.3 (Drive PDF)'
  },
  {
    id: 'API_A13',
    part: 'A',
    topic: 'ASME PCC-2 · Repair & Testing Methods',
    weightPct: 25,
    q: 'Theo ASME PCC-2 (Article 2.6, 2.10 & 5.3 trong Drive PDF), phân biệt giữa Ống bọc Toàn chu vi Type A và Type B, cùng hai rủi ro chính khi Hàn Đang Vận Hành (In-Service Welding) là gì?',
    opts: [
      'Type A chỉ gia cường khuyết tật không rò/không phát triển (không hàn kín hai đầu); Type B hàn kín chu vi chịu áp & rò rỉ; ISW đối mặt rủi ro cháy thủng (burn-through) và nứt nguội hydro',
      'Type A chịu toàn bộ áp lực rò rỉ; Type B chỉ là băng dính nhựa trang trí',
      'ASME PCC-2 bắt buộc mọi sửa chữa đường ống đều phải dừng hệ thống và thử áp bằng nước',
      'Article 5.3 cấm dùng NDE thay cho thử áp trong mọi trường hợp'
    ],
    ans: 0,
    exp: 'ASME PCC-2 Art. 2.6: Type A không chứa áp (reinforcing only), Type B hàn chu vi chứa áp đầy đủ; Art. 2.10 ISW nhấn mạnh 2 rủi ro chính: burn-through và hydrogen cracking; Art. 5.3 cho phép NDE thay thử áp khi chứng minh an toàn/hiệu quả hơn.',
    ref: 'ASME PCC-2 Articles 2.6, 2.10 & 5.3 (Drive PDF)'
  },
  {
    id: 'API_A14',
    part: 'A',
    topic: 'Vietnam Standards · TCVN 6008:2010',
    weightPct: 25,
    q: 'Theo tiêu chuẩn quốc gia TCVN 6008:2010 về Thiết bị áp lực (Thư mục Drive 05), yêu cầu cơ bản trong chế tạo, kiểm tra mối hàn và thử nghiệm trước xuất xưởng bình áp lực là gì?',
    opts: [
      'WPS/thợ hàn có chứng nhận hợp lệ, kiểm tra NDT mối hàn dọc/vòng (đến 100% RT/UT tùy hệ số bền mối hàn/nhóm thiết bị) và chứng kiến thử thủy lực áp suất thử quy chuẩn',
      'Chỉ kiểm tra ngoại quan bằng mắt thường sau khi sơn chống rỉ phủ kín',
      'Thử áp suất bằng không khí nén ở áp suất gấp 5 lần áp suất thiết kế không cần biện pháp an toàn',
      'TCVN 6008 chỉ áp dụng cho đường ống dẫn nhựa'
    ],
    ans: 0,
    exp: 'TCVN 6008:2010 & QCVN 01:2008 quy định chặt chẽ hồ sơ WPS/WPQ, nghiệm thu NDT (RT/UT/MT/PT tùy nhóm bình và hệ số mối hàn) và thử bền thủy lực trước nghiệm thu xuất xưởng.',
    ref: 'Drive Doc 05 · TCVN 6008:2010 Pressure Equipment Rules'
  }
];

const IWI_QUESTIONS = [
  {
    id: 'IWI_A1',
    part: 'A',
    topic: 'IWI · IIW Standards & ISO 4063',
    weightPct: 25,
    q: 'Theo quy ước mã số quy trình hàn quốc tế ISO 4063 thường dùng trên bản vẽ & WPS chuẩn IIW/ISO, các mã 111, 135, 141, 121 lần lượt tương ứng với quy trình nào?',
    opts: [
      '111 = SMAW (Hàn que), 135 = MAG (GMAW khí hoạt tính), 141 = TIG (GTAW), 121 = SAW (Hồ quang chìm)',
      '111 = TIG, 135 = SAW, 141 = SMAW, 121 = Hàn gió đá',
      '111 = FCAW, 135 = PAW, 141 = EBW, 121 = LBW',
      '111 = Laser, 135 = SMAW, 141 = MAG, 121 = TIG'
    ],
    ans: 0,
    exp: 'ISO 4063 quy định: 111 (Manual Metal Arc / SMAW), 121 (Submerged Arc / SAW), 131 (MIG), 135 (MAG), 136 (FCAW-active gas), 141 (TIG / GTAW).',
    ref: 'ISO 4063 · Reference Numbers for Welding Processes'
  },
  {
    id: 'IWI_A2',
    part: 'A',
    topic: 'IWI · Welding Coordination (ISO 14731)',
    weightPct: 25,
    q: 'Theo ISO 14731 & IWI Guideline, vai trò chính của Điều phối viên Hàn (Welding Coordinator — IWE/IWT/IWS) và Thanh tra viên Hàn (IWI) khác nhau như thế nào?',
    opts: [
      'Điều phối viên quản lý kỹ thuật/năng lực hàn & phê duyệt WPS; IWI thực hiện giám sát/kiểm tra độc lập chứng minh sự tuân thủ ITP và tiêu chuẩn',
      'IWI có quyền tự ý thay đổi bản vẽ thiết kế kết cấu chịu lực',
      'Hai chức danh hoàn toàn cấm trao đổi thông tin với nhau',
      'Điều phối viên chỉ làm thủ tục thanh toán vật tư'
    ],
    ans: 0,
    exp: 'ISO 14731 xác định trách nhiệm kỹ thuật điều phối hàn; IWI chịu trách nhiệm kiểm tra, xác nhận thử nghiệm trước-trong-sau hàn theo ITP một cách khách quan.',
    ref: 'ISO 14731 & IIW IAB-041 · Welding Coordination vs Inspection'
  },
  {
    id: 'IWI_A3',
    part: 'A',
    topic: 'IWI · Welder Qualification (ISO 9606-1)',
    weightPct: 25,
    q: 'Theo ISO 9606-1 Sec 9.3, chứng chỉ thợ hàn thép (Option 9.3a) có thời hạn hiệu lực tối đa bao lâu nếu cứ mỗi 6 tháng được người sử dụng lao động/điều phối viên ký xác nhận vẫn làm việc trong phạm vi chứng nhận?',
    opts: [
      '1 năm',
      '3 năm (kèm xác nhận định kỳ mỗi 6 tháng)',
      '10 năm không cần ký xác nhận',
      'Vĩnh viễn trọn đời'
    ],
    ans: 1,
    exp: 'ISO 9606-1 9.3 quy định hiệu lực mỗi 6 tháng cần xác nhận duy trì tay nghề; riêng Option 9.3a gia hạn tái xác nhận sau 3 năm (hoặc 9.3b gia hạn 2 năm nếu có kết quả RT/UT đạt, hoặc 9.3c mở rộng vô thời hạn kèm hệ thống chất lượng ISO 3834).',
    ref: 'ISO 9606-1:2012 Clause 9 · Period of Validity (Option 9.3a/b/c)'
  },
  {
    id: 'IWI_A4',
    part: 'A',
    topic: 'IWI · Materials & Lamellar Tearing',
    weightPct: 25,
    q: 'Khuyết tật Xé lớp (Lamellar Tearing) hay gặp dưới chân mối hàn chữ T trên thép tấm cán dày chịu kéo theo phương chiều dày (through-thickness) được phòng tránh bằng cách chọn thép ký hiệu nào?',
    opts: [
      'Thép có cấp chống xé lớp Z (Z15, Z25, Z35 theo EN 10164 — hàm lượng S rất thấp ≤ 0.005%) kết hợp thiết kế vát mép giảm co ngót chiều Z',
      'Thép có hàm lượng Lưu huỳnh cao > 0.05% để tăng độ bôi trơn',
      'Tăng chiều dày lớp sơn chống gỉ trước khi hàn',
      'Hàn thật nguội bằng dòng cực thấp'
    ],
    ans: 0,
    exp: 'Xé lớp xảy ra do tạp chất dạng dải phẳng (MnS, silicates) dưới ứng suất co ngót phương Z. Dùng thép Z25/Z35 (thắt diện tích phương chiều dày ≥ 25%/35%) và buttering/vát mép đúng hướng sẽ ngăn hiện tượng này.',
    ref: 'IIW IWI-S / EN 10164 · Lamellar Tearing & Through-Thickness Properties'
  },
  {
    id: 'IWI_A5',
    part: 'A',
    topic: 'IWI · NDT Qualification & Vision (ISO 9712)',
    weightPct: 25,
    q: 'Theo ISO 9712:2021 (§4 Table 1 & §7.4, Drive PDF), chu kỳ kiểm tra thị lực nhìn gần (Jaeger No. 1 hoặc Times Roman N4.5 ở ≥ 30 cm) và kiểm tra sắc giác (Ishihara) cho nhân sự NDT là bao lâu?',
    opts: [
      'Thị lực nhìn gần: Hàng năm (Annually); Sắc giác / thang xám: Ít nhất 5 năm một lần',
      'Cả thị lực nhìn gần và sắc giác chỉ cần khám 1 lần lúc mới xin việc',
      'Thị lực gần khám mỗi 10 năm theo chu kỳ tái chứng nhận',
      'ISO 9712 không áp dụng cho phương pháp VT và PT'
    ],
    ans: 0,
    exp: 'ISO 9712:2021 §7.4.2 & §7.4.3 quy định rõ Near Vision Acuity (ISO 18490 / J1 ở ≥ 30 cm) phải xác minh trước chứng nhận và HÀNG NĂM sau đó; Colour Vision (Ishihara 24-plate) trong vòng 5 năm trước đó.',
    ref: 'ISO 9712:2021 §7.4.2–7.4.3 (Drive PDF)'
  },
  {
    id: 'IWI_A6',
    part: 'A',
    topic: 'IWI · Inspection Checkpoints (AWS B5.1:2025)',
    weightPct: 25,
    q: 'Theo khung năng lực thanh tra trước và trong khi hàn (AWS B5.1:2025 Table 5.1 & IIW), hạng mục nào thanh tra viên phải xác minh TRƯỚC KHI thợ hàn bắt đầu đi đường lót?',
    opts: [
      'Sự phù hợp vật liệu nền & vật tư hàn (storage/handling), kích thước vát mép (fit-up/edge prep), đúng quy trình thiết bị hàn và thợ hàn có bằng WPQ còn hiệu lực',
      'Chờ hàn xong hết toàn bộ mới đo kích thước chân mối hàn góc',
      'Chỉ kiểm tra chứng chỉ sơn phủ NORSOK M-501',
      'Tháo rời dây chuyền sản xuất để đo phá hủy ngay lập tức'
    ],
    ans: 0,
    exp: 'Kiểm tra trước hàn (Before Welding per B5.1 Table 5.1 & IWI) gồm: base material & filler compliance, fit-up/bevel prep, welder WPQ continuity, và preheat readiness.',
    ref: 'AWS B5.1:2025 Table 5.1 & IIW IWI Inspection Stages'
  },
  {
    id: 'IWI_A7',
    part: 'A',
    topic: 'IWI · Welding QMS (ISO 3834-2)',
    weightPct: 25,
    q: 'Theo bộ tài liệu ISO 3834-2 (Drive Doc 01), yếu tố nào KHÔNG thuộc danh mục kiểm soát bắt buộc của hệ thống chất lượng hàn toàn diện?',
    opts: [
      'Quyết định giá cổ phiếu thị trường của khách hàng mua thiết bị',
      'Hiệu chuẩn thiết bị hàn/đo kiểm, truy xuất vật liệu hàn-vật liệu gốc, lưu hồ sơ PWHT & quản lý sai lỗi (NCR)',
      'Đánh giá năng lực thợ hàn/nhân sự NDT và phê duyệt WPQR',
      'Rà soát yêu cầu thiết kế và hợp đồng kỹ thuật trước sản xuất'
    ],
    ans: 0,
    exp: 'ISO 3834-2 kiểm soát kỹ thuật chuỗi chế tạo hàn từ Contract/Design Review, Subcontracting, Welding/NDT Personnel, Equipment Calibration, Consumable/Base Material Traceability đến PWHT & Records.',
    ref: 'Drive Doc 01 · ISO 3834-2 Elements'
  },
  {
    id: 'IWI_B1',
    part: 'B',
    topic: 'IWI · ITP & Hold/Witness Points',
    weightPct: 25,
    q: 'Trong Kế hoạch Kiểm tra và Thử nghiệm (ITP), sự khác biệt pháp lý giữa "Hold Point (H)" và "Witness Point (W)" là gì?',
    opts: [
      'Hold Point: Bắt buộc dừng thi công cho tới khi bên kiểm tra xác nhận ký duyệt mới được làm bước tiếp theo; Witness Point: Thông báo trước để chứng kiến, nếu vắng mặt đúng hẹn nhà thầu vẫn có thể tiến hành',
      'Witness Point nghiêm ngặt hơn Hold Point',
      'Cả hai đều có thể bỏ qua nếu bận tiến độ',
      'Hold Point chỉ áp dụng sau khi sơn hoàn thiện'
    ],
    ans: 0,
    exp: 'Quy chuẩn QA/QC quốc tế định nghĩa Hold Point là rào dừng bắt buộc (mandatory stop) không được phép vượt qua nếu chưa ký giải tỏa.',
    ref: 'IIW IWI Inspection Planning · ITP Hold vs Witness Points'
  },
  {
    id: 'IWI_B2',
    part: 'B',
    topic: 'IWI · NDT Standards (ISO 17635)',
    weightPct: 25,
    q: 'Theo bảng liên kết ISO 17635 (Quy tắc chung NDT mối hàn), nếu yêu cầu nghiệm thu mối hàn trực quan đạt Cấp B theo ISO 5817 thì khi thử bột từ (MT) áp dụng tiêu chuẩn chấp nhận ISO 23278 ở cấp nào?',
    opts: ['Level 1 (2X)', 'Level 2X', 'Level 3', 'Không liên quan đến nhau'],
    ans: 1,
    exp: 'ISO 17635 Table A.1 đối chiếu ISO 5817 Level B tương ứng ISO 23278 (MT) Level 2X, ISO 23277 (PT) Level 2X, ISO 10675-1 (RT) Level 1 và ISO 11666 (UT) Level 2.',
    ref: 'EN ISO 17635:2016 Annex A Table A.1 · Acceptance Levels Correlation'
  },
  {
    id: 'IWI_B3',
    part: 'B',
    topic: 'IWI · Consumables & Storage (EN ISO 14344)',
    weightPct: 25,
    q: 'Theo nguyên tắc kiểm soát vật tư tiêu hao (ISO 14344 / IWI), que hàn bọc thuốc ít hydro (Basic E7018) sau khi khui hộp chân không phải được xử lý thế nào tại công trường?',
    opts: [
      'Đặt trong bình giữ ấm di động (Holding Quiver) ~100–150°C hoặc sấy hoàn nguyên ~300–350°C trong 1–2 giờ nếu vượt quá thời gian phơi ẩm quy định',
      'Ngâm nước trước khi hàn để hồ quang êm hơn',
      'Để ngoài trời mưa qua đêm rồi hàn bình thường',
      'Chỉ cần lau sơ bằng giẻ dầu'
    ],
    ans: 0,
    exp: 'Thuốc bọc Basic rất dễ hút ẩm tạo hydro sinh nứt nguội HAZ. Phải cấp qua ống sấy cầm tay (quiver) và kiểm soát số lần sấy lại tối đa theo khuyến nghị nhà sản xuất.',
    ref: 'IIW IWI-S · Consumable Control & Re-drying Management'
  },
  {
    id: 'IWI_B4',
    part: 'B',
    topic: 'IWI · Equipment Calibration (ISO 17662)',
    weightPct: 25,
    q: 'Theo EN ISO 17662, khi kiểm tra thông số máy hàn thực tế so với đồng hồ hiển thị trên máy (Validation), dụng cụ chuẩn nào được thanh tra viên dùng độc lập?',
    opts: [
      'Ampe kìm + Vôn kế đã hiệu chuẩn (Calibrated Clamp-on Ammeter/Voltmeter) kèm đồng hồ bấm giờ & máy đo lưu lượng khí đặt tại đầu mỏ',
      'Đọc bằng mắt ước lượng từ núm vặn cơ học rỉ sét',
      'Thước cặp cơ khí thông thường',
      'Máy ảnh điện thoại'
    ],
    ans: 0,
    exp: 'ISO 17662 quy định cần hiệu chuẩn/kiểm chứng thiết bị hàn; thanh tra kiểm tra độc lập bằng kìm dòng hiệu chuẩn và rotameter đo trực tiếp tại chụp khí (nozzle) chứ không chỉ đọc đồng hồ bình khí.',
    ref: 'EN ISO 17662 · Calibration & Validation of Welding Equipment'
  },
  {
    id: 'IWI_B5',
    part: 'B',
    topic: 'IWI · Surface Coating QC (NORSOK M-501)',
    weightPct: 25,
    q: 'Theo bảng kiểm tra sơn phủ NORSOK M-501 Table 3 (Drive PDF), giới hạn hàm lượng muối hòa tan tối đa (ISO 8502-6/9 Bresle Test) sau phun hạt làm sạch và quy định quét dặm chổi (Stripe Coat §7.3) là gì?',
    opts: [
      'Muối hòa tan tối đa ≤ 20 mg/m² NaCl; mỗi lớp sơn đều phải quét Stripe Coat bằng chổi tại mối hàn, góc cạnh và khuất tầm phun súng trước/khi thi công',
      'Muối hòa tan tối đa 200 mg/m²; chỉ cần quét stripe coat ở lớp phủ bóng cuối cùng',
      'Dùng con lăn (roller) lăn lớp sơn lót đầu tiên (First Primer Coat) được khuyến khích ưu tiên',
      'Không cần kiểm tra Holiday (ISO 29601) hoặc độ dày DFT (ISO 19840)'
    ],
    ans: 0,
    exp: 'NORSOK M-501 §6.3 & Table 3 giới hạn NaCl ≤ 20 mg/m², §7.2 cấm dùng roller cho lớp primer đầu tiên, §7.3 bắt buộc stripe coat bằng chổi cho mọi lớp sơn lên mối hàn/cạnh sắc, DFT theo ISO 19840 & Holiday theo ISO 29601.',
    ref: 'NORSOK M-501 Ed.6 §6.3, §7.2–7.3 & Table 3 (Drive PDF)'
  },
  {
    id: 'IWI_B6',
    part: 'B',
    topic: 'IWI · NDT Calibration & Technique (IAEA TCS-52)',
    weightPct: 25,
    q: 'Khi thực hành Kiểm tra Bột Từ (MT) bằng gông từ cầm tay theo tài liệu IAEA (Thư mục Drive 04.3 MT), hướng đặt hai cực gông từ phải bố trí thế nào so với hướng vết nứt cần phát hiện?',
    opts: [
      'Đặt đường nối hai cực gông từ VUÔNG GÓC với hướng vết nứt (để các đường sức từ cắt ngang vết nứt ở góc ~45°–90°), và xoay hai lần vuông góc nhau tại mỗi vùng',
      'Đặt song song tuyệt đối với trục vết nứt ở mọi vị trí để tăng cường tín hiệu',
      'Chỉ đặt theo một hướng duy nhất rồi kết luận toàn mối hàn sạch khuyết tật',
      'Dùng AC Yoke kiểm tra nứt trên ống thép không gỉ 316L phi từ tính'
    ],
    ans: 0,
    exp: 'Từ thông đi dọc đường nối hai cực (Longitudinal field); chỉ những khuyết tật cắt ngang đường sức từ mới tạo từ trường rò hút bột từ rõ nhất, nên bắt buộc đặt 2 góc vuông góc 90° cho mỗi khu vực.',
    ref: 'Drive Doc 04.3 · IAEA MT Magnetic Field Orientation'
  },
  {
    id: 'IWI_B7',
    part: 'B',
    topic: 'IWI · Pressure Vessel Acceptance (TCVN 6008)',
    weightPct: 25,
    q: 'Khi kiểm tra nghiệm thu thiết bị áp lực theo TCVN 6008:2010 / ASME VIII (Drive Doc 05), trường hợp nào mối hàn đối đầu dọc thân bình chịu hệ số bền mối hàn E = 1.0 bắt buộc phải thực hiện?',
    opts: [
      'Phải chụp bức xạ RT (hoặc siêu âm UT thay thế hợp lệ) 100% toàn bộ chiều dài mối hàn dọc thân và chỏm cầu loại A/B tương ứng',
      'Chỉ kiểm tra ngoại quan VT và thử xà phòng',
      'Chụp ngẫu nhiên 1 phim duy nhất cho toàn bộ bình',
      'Không cần kiểm tra mối hàn đính và tẩy rỉ trước khi thử áp'
    ],
    ans: 0,
    exp: 'Cả ASME Sec VIII Div.1 (UW-12) và TCVN 6008 đều yêu cầu chụp RT toàn phần (Full 100% RT) đối với mối hàn giáp mối Category A/B để đạt Joint Efficiency E = 1.0.',
    ref: 'Drive Doc 05 · TCVN 6008:2010 & ASME VIII Joint Efficiency'
  }
];

const ASME_NDT_QUESTIONS = [
  {
    id: 'ASME_A1',
    part: 'A',
    topic: 'ASME Sec IX · WPS / PQR Variables',
    weightPct: 25,
    q: 'Trong ASME Boiler and Pressure Vessel Code Section IX (QW-250), sự khác nhau cốt lõi giữa Biến thiết yếu (Essential Variable) và Biến không thiết yếu (Nonessential Variable) trên WPS là gì?',
    opts: [
      'Thay đổi Biến thiết yếu BẮT BUỘC phải lập và thử nghiệm PQR chứng nhận lại; thay đổi Biến không thiết yếu chỉ cần sửa/ban hành lại WPS mà không cần thi lại PQR',
      'Cả hai đều bắt buộc làm lại PQR',
      'Biến không thiết yếu quan trọng hơn biến thiết yếu',
      'Biến thiết yếu không cần ghi trên PQR'
    ],
    ans: 0,
    exp: 'ASME IX QW-251.2: Essential Variables ảnh hưởng cơ tính mối hàn nên bắt buộc re-qualify PQR; Nonessential Variables (như hình dạng mép vát, thay đổi kích thước khe hở rễ thông thường) chỉ cần chỉnh WPS.',
    ref: 'ASME BPVC Sec IX QW-251 · Essential vs Nonessential Variables'
  },
  {
    id: 'ASME_A2',
    part: 'A',
    topic: 'ASME Sec IX · Thickness Limits (QW-451)',
    weightPct: 25,
    q: 'Theo bảng ASME IX QW-451.1, khi hàn thử nghiệm tấm PQR mối hàn đối đầu rãnh có chiều dày T = 16 mm (5/8 in.) đạt yêu cầu cơ tính, chiều dày kim loại cơ bản tối đa được chứng nhận (nếu không có hạn chế đặc biệt như GMAW-S) là bao nhiêu?',
    opts: ['16 mm (T)', '32 mm (2T)', '200 mm (8 in.)', '4.8 mm'],
    ans: 1,
    exp: 'Theo ASME IX QW-451.1 dòng 3/8" ≤ T < 3/4" (hoặc 10–19 mm): phạm vi chiều dày kim loại cơ bản được chứng nhận là từ 5 mm (3/16 in.) đến 2T = 32 mm.',
    ref: 'ASME Sec IX Table QW-451.1 · Groove Weld Tension & Bend Limits'
  },
  {
    id: 'ASME_A3',
    part: 'A',
    topic: 'ASME Sec IX · P-No, F-No & A-No',
    weightPct: 25,
    q: 'Hệ thống phân nhóm P-Number, F-Number và A-Number trong ASME Section IX đại diện lần lượt cho thông số nào?',
    opts: [
      'P-No: Nhóm kim loại cơ bản; F-No: Nhóm đặc tính sử dụng vật liệu hàn (Filler); A-No: Thành phần hóa học kim loại mối hàn đắp',
      'P-No: Tư thế hàn; F-No: Cường độ dòng điện; A-No: Khí bảo vệ',
      'P-No: Cấp áp lực; F-No: Tuổi thọ bình; A-No: Kích thước que hàn',
      'Cả 3 chỉ khác nhau về nhà sản xuất'
    ],
    ans: 0,
    exp: 'P-No giảm số PQR cần thiết cho kim loại cơ bản (ví dụ P-1 thép carbon, P-8 thép không gỉ austenit); F-No xếp theo kỹ năng thao tác thợ hàn (ví dụ F-4 E7018); A-No xác định thành phần hóa học mối hàn sắt/thép.',
    ref: 'ASME Sec IX QW-420 / QW-430 / QW-440 · Groupings'
  },
  {
    id: 'ASME_A4',
    part: 'A',
    topic: 'ASME Sec IX · Supplementary Essential Variables',
    weightPct: 25,
    q: 'Khi nào nhóm "Biến thiết yếu bổ sung" (Supplementary Essential Variables — ví dụ tăng Heat Input, đổi vị trí hàn lên 3G leo đứng) trở thành BẮT BUỘC phải tuân thủ như biến thiết yếu?',
    opts: [
      'Khi bộ luật thiết kế (như ASME VIII Div.1) yêu cầu thử nghiệm độ dai va đập (Notch Toughness / Impact Testing)',
      'Chỉ đối với mối hàn đính (Tack weld)',
      'Chỉ khi hàn nhôm dày < 2 mm',
      'Không bao giờ áp dụng trong bình áp lực'
    ],
    ans: 0,
    exp: 'ASME IX QW-251.2: Supplementary Essential Variables chỉ kích hoạt thành bắt buộc khi vật liệu/thiết kế có yêu cầu thử va đập Charpy (Impact test); nếu không, chúng xử lý như Nonessential.',
    ref: 'ASME Sec IX QW-251.2 · Impact Test Trigger'
  },
  {
    id: 'ASME_A5',
    part: 'A',
    topic: 'ASME PCC-2 · Post-Construction Repairs',
    weightPct: 25,
    q: 'Theo tài liệu ASME PCC-2 (Overview pp. 11–16, Drive PDF), phạm vi điều chỉnh của tiêu chuẩn ASME PCC-2 và cách phân loại sửa chữa "Tạm thời" vs "Vĩnh viễn" được quy định như thế nào?',
    opts: [
      'ASME PCC-2 tập trung vào các giải pháp kỹ thuật sửa chữa & thử nghiệm (Hàn, Cơ khí, Vật liệu Composite) và KHÔNG quy định thủ tục hành chính hay phân loại cố định Tạm thời/Vĩnh viễn (do code vận hành & Chủ sở hữu quyết định tuổi thọ thiết kế)',
      'ASME PCC-2 cấm mọi biện pháp sửa chữa bọc Composite phi kim trên đường ống',
      'Mọi phương pháp trong PCC-2 chỉ được sử dụng cho bồn chứa nước sinh hoạt áp suất khí quyển',
      'PCC-2 quy định cứng thời hạn Hold Point cho mọi cơ quan nhà nước toàn cầu'
    ],
    ans: 0,
    exp: 'ASME PCC-2 slide pp. 11–12 khẳng định chuẩn này chỉ tập trung khía cạnh kỹ thuật sửa chữa (Parts 2–5), để lại các thủ tục hành chính/Hold Points và đánh giá tạm thời vs vĩnh viễn cho owner-user / API 510/570.',
    ref: 'ASME PCC-2 Overview (Drive PDF pp. 11–16)'
  },
  {
    id: 'ASME_A6',
    part: 'A',
    topic: 'ASME B31.3 · Process Piping Inspection',
    weightPct: 25,
    q: 'Theo bộ quy chuẩn đường ống công nghệ ASME B31.3 (Chapter VI, Drive Doc 05 & PDF), tỷ lệ kiểm tra chụp bức xạ (RT) ngẫu nhiên tối thiểu đối với mối hàn giáp mối dịch vụ Thông thường (Normal Fluid Service) và dịch vụ Chu kỳ Khắc nghiệt (Severe Cyclic) là bao nhiêu?',
    opts: [
      'Normal Fluid Service: Tối thiểu 5% chụp RT/UT ngẫu nhiên + 100% VT; Severe Cyclic Conditions & Category M nhất định: Bắt buộc 100% RT (hoặc UT)',
      'Cả hai loại đều chỉ kiểm tra 1% bằng mắt thường',
      'Normal Fluid Service bắt buộc 100% RT; Severe Cyclic chỉ cần 5%',
      'ASME B31.3 cấm kiểm tra siêu âm UT và từ bột MT'
    ],
    ans: 0,
    exp: 'ASME B31.3 Table 341.3.2 & Para 341.4: Normal Service kiểm 100% VT + tối thiểu 5% random RT/UT cho mối hàn vòng; Category M yêu cầu 20% RT/UT; Severe Cyclic Conditions bắt buộc 100% RT/UT.',
    ref: 'ASME B31.3 Chapter VI Para 341.4 · Examination Extent'
  },
  {
    id: 'ASME_A7',
    part: 'A',
    topic: 'ASME / API 510 · Preheat Alternative to PWHT',
    weightPct: 25,
    q: 'Khi áp dụng phương pháp Gia nhiệt trước (Preheating Method không yêu cầu thử va đập) để thay thế PWHT theo API 510 §8.6.2 / ASME PCC-2 Art. 209, ngưỡng nhiệt độ gia nhiệt tối thiểu, nhiệt độ giữa các đường (interpass) tối đa và phạm vi gia nhiệt hai bên rãnh là gì?',
    opts: [
      'Gia nhiệt tối thiểu 150°C (300°F), interpass tối đa 315°C (600°F), duy trì vùng tối thiểu 100 mm (4 in.) hoặc 4× chiều dày vật liệu (chọn giá trị lớn hơn) về mỗi phía mối hàn cho P-No. 1 & P-No. 3 (trừ Mn-Mo)',
      'Gia nhiệt 50°C với phạm vi 10 mm hai bên mép hàn cho mọi loại thép hợp kim cao',
      'Cho phép áp dụng cho thép P-No. 8 và P-No. 15E không giới hạn nhiệt độ interpass',
      'Không cần kiểm soát độ ẩm hay quy trình hàn SMAW/GMAW/GTAW'
    ],
    ans: 0,
    exp: 'API 510:2022 §8.6.2 quy định rõ cho P-No. 1 (Grp 1–3) & P-No. 3 (Grp 1–2 trừ Mn-Mo) với SMAW/GMAW/GTAW: min preheat 150°C (300°F), max interpass 315°C (600°F) phủ rộng max(100 mm, 4t) mỗi bên.',
    ref: 'API 510 11th Ed.: §8.6.2 & ASME PCC-2 Art. 209 (Drive PDF)'
  },
  {
    id: 'ASME_B1',
    part: 'B',
    topic: 'NDT Level II · Liquid Penetrant (PT)',
    weightPct: 25,
    q: 'Theo ASME Section V Article 6 (Kiểm tra thấm lỏng PT), khoảng thời gian tối thiểu khuyến nghị cho bước "Penetration Dwell Time" và bước "Developing Time" trên thép ở 10–52°C thường là bao lâu?',
    opts: [
      'Thấm tối thiểu 5–10 phút (tùy quy trình, có thể 10–30 phút) và Hiện hình (Development) tối thiểu 10 phút trước khi đọc kết quả cuối',
      'Chỉ cần 5 giây cho mỗi bước',
      'Hiện hình 24 giờ mới được nhìn',
      'Xịt hiện hình trước khi phun chất thấm đỏ'
    ],
    ans: 0,
    exp: 'ASME V Art. 6 Table T-672 & T-675 quy định dwell time tối thiểu theo bảng (thường 5–10 phút cho hàn) và thời gian hiện hình ít nhất 10 phút (tối đa 60 phút) trước nghiệm thu cuối.',
    ref: 'ASME Sec V Article 6 · PT Dwell & Developing Time'
  },
  {
    id: 'ASME_B2',
    part: 'B',
    topic: 'NDT Level II · Magnetic Particle (MT)',
    weightPct: 25,
    q: 'Theo ASME V Article 7, yêu cầu kiểm tra lực nâng tối thiểu (Lifting Power Calibration) đối với Gông từ xoay chiều (AC Yoke) trước khi làm việc là bao nhiêu?',
    opts: [
      'AC Yoke phải nâng được quả cân thép tối thiểu 10 lb (4.5 kg) ở khoảng cách cực lớn nhất sử dụng',
      'AC Yoke phải nâng được 40 lb (18 kg)',
      'AC Yoke chỉ cần nâng được 0.5 kg',
      'Không cần kiểm tra lực nâng cho AC Yoke'
    ],
    ans: 0,
    exp: 'ASME V Art. 7 T-762: AC Electromagnetic Yoke phải nâng được quả cân 10 lb (4.5 kg), trong khi DC hoặc nam châm vĩnh cửu phải nâng được 40 lb (18.1 kg).',
    ref: 'ASME Sec V Article 7 T-762 · Yoke Lifting Force Check'
  },
  {
    id: 'ASME_B3',
    part: 'B',
    topic: 'NDT Level II · Radiography (RT IQI)',
    weightPct: 25,
    q: 'Trên phim chụp X-ray/Gamma theo ASME V Article 2, ký hiệu chỉ tiêu độ nhạy ảnh IQI tiêu chuẩn dạng lỗ (Hole-type) "2-2T" mang ý nghĩa gì?',
    opts: [
      'Nhìn thấy rõ biên dạng tấm IQI dày bằng 2% chiều dày mối hàn VÀ nhìn thấy rõ lỗ đường kính bằng 2T (gấp đôi bề dày IQI)',
      'Chụp ở điện áp 220 kV với 2 phim lồng nhau',
      'Có đúng 2 vết rỗ khí dài 2 mm',
      'Nguồn bức xạ cách phim đúng 2 feet'
    ],
    ans: 0,
    exp: 'Độ nhạy 2-2T là chuẩn ASME (Table T-276): bề dày IQI xấp xỉ 2% vật thử (1st number "2") và nhìn rõ lỗ 2T (2nd number "2T").',
    ref: 'ASME Sec V Article 2 T-283 · 2-2T Radiographic Sensitivity'
  },
  {
    id: 'ASME_B4',
    part: 'B',
    topic: 'NDT Level II · Ultrasonic Testing (UT)',
    weightPct: 25,
    q: 'Trong siêu âm góc mối hàn (UT Shear Wave) hiệu chuẩn trên khối chuẩn IIW Type 1, việc xác định "Beam Index Point" (điểm thoát chùm tia) và góc khúc xạ (ví dụ 45°, 60°, 70°) dùng bộ phận nào trên khối IIW?',
    opts: [
      'Cung tròn bán kính R=100 mm (cho điểm thoát chùm tia 0) và lỗ khoan bên D=50 mm bằng nhựa Plexiglas (Acrylic) hoặc lỗ nhỏ bên cạnh thước góc khắc sẵn',
      'Khối đo độ cứng Brinell',
      'Tấm lọc đồng dày 5 mm',
      'Kính lúp 10× và đèn tia cực tím'
    ],
    ans: 0,
    exp: 'Cung R=100 mm tìm chính xác điểm Index (tại cực đại biên độ tiếng vọng mặt trụ đồng tâm) và vạch chia độ kết hợp lỗ 50 mm / 1.5 mm kiểm tra góc khúc xạ thực tế của đầu dò.',
    ref: 'ASME Sec V Article 4 · IIW Type 1 Calibration Block (Index & Angle)'
  },
  {
    id: 'ASME_B5',
    part: 'B',
    topic: 'NDT Qualification · ISO 9712:2021 Levels 1 & 2',
    weightPct: 25,
    q: 'Theo ISO 9712:2021 (§6.1 & §6.2, Drive PDF), điểm khác biệt pháp lý quan trọng nhất giữa Nhân sự NDT Level 1 và Level 2 là gì?',
    opts: [
      'Level 1 chỉ lắp đặt/thao tác/ghi nhận theo hướng dẫn viết sẵn và KHÔNG được chọn phương pháp/kỹ thuật hay giải đoán đánh giá kết quả; Level 2 được chọn kỹ thuật, chuyển thể quy chuẩn thành hướng dẫn NDT và giải đoán/nghiệm thu theo chuẩn',
      'Level 1 tự do viết quy trình NDT mới thay thế Level 3',
      'Level 2 không được phép trực tiếp cầm đầu dò thực hiện thử nghiệm hiện trường',
      'Cả Level 1 và Level 2 đều có điểm đỗ tối thiểu là 50%'
    ],
    ans: 0,
    exp: 'ISO 9712:2021 §6.1.2 khẳng định Level 1 không chịu trách nhiệm chọn test method/technique hay giải đoán kết quả; §6.2 cho phép Level 2 chọn kỹ thuật, soạn NDT Instruction cho Level 1 và đánh giá kết quả với điểm đỗ tối thiểu ≥ 70%.',
    ref: 'ISO 9712:2021 §6.1, §6.2 & §8.2.5 (Drive PDF)'
  },
  {
    id: 'ASME_B6',
    part: 'B',
    topic: 'NDT Qualification · ISO 9712 Interruptions',
    weightPct: 25,
    q: 'Theo ISO 9712:2021 (§3.38 & §9.3.4, Drive PDF), thế nào là "Gián đoạn Đáng kể" (Significant Interruption) làm tạm đình chỉ hiệu lực chứng chỉ NDT?',
    opts: [
      'Vắng mặt hoặc chuyển đổi công việc không thực hành phương pháp/lĩnh vực được chứng nhận liên tục trên 1 năm HOẶC cộng dồn nhiều đợt vượt quá 2 năm (không tính nghỉ lễ/ốm/học < 30 ngày)',
      'Nghỉ phép lễ quốc gia dài 10 ngày liên tục',
      'Không tham gia thi lại vào cuối tuần đầu tiên',
      'Thay đổi nhà sản xuất thiết bị siêu âm cùng chủng loại'
    ],
    ans: 0,
    exp: 'ISO 9712:2021 §3.38 định nghĩa Significant Interruption là gián đoạn công tác chuyên môn > 1 năm liên tục hoặc tổng > 2 năm (trừ kỳ nghỉ phép luật định/ốm/khóa học < 30 ngày), dẫn tới tạm đình chỉ chứng chỉ (§9.3.4 c).',
    ref: 'ISO 9712:2021 §3.38 & §9.3.4 (Drive PDF)'
  },
  {
    id: 'ASME_B7',
    part: 'B',
    topic: 'NDT Level II · RT Density & Exposure (IAEA TCS-52)',
    weightPct: 25,
    q: 'Trong thực hành chụp ảnh bức xạ công nghiệp RT (ASME Sec V Art. 2 & IAEA TCS-52 Drive 04.5), định luật Bình phương Nghịch đảo (Inverse Square Law) và dải Mật độ Đen (Film Density H&D) tiêu chuẩn đối với chụp nguồn X-ray / Gamma là gì?',
    opts: [
      'Thời gian chiếu tăng tỷ lệ với bình phương khoảng cách nguồn–phim (I₁/I₂ = D₂²/D₁²); mật độ đen phim chuẩn thường nằm trong khoảng 1.8–4.0 (X-ray) hoặc 2.0–4.0 (Gamma) và chỉ thị mật độ qua IQI sai lệch tối đa -15% / +30%',
      'Mật độ phim càng gần 0.3 càng sắc nét dễ đọc khuyết tật',
      'Nếu tăng gấp đôi khoảng cách SFD từ 500 mm lên 1000 mm thì thời gian chiếu chỉ tăng gấp đôi',
      'ASME V cấm sử dụng Densitometer đã hiệu chuẩn để kiểm tra độ đen phim'
    ],
    ans: 0,
    exp: 'IAEA TCS-52 & ASME V Art. 2 T-282: Tăng SFD gấp đôi đòi hỏi tăng chiếu xạ 4 lần (D²); dải Film Density hợp lệ 1.8–4.0 (X-ray) & 2.0–4.0 (Gamma) cùng kiểm soát chênh lệch mật độ -15% đến +30% quanh thân IQI.',
    ref: 'ASME Sec V Art. 2 & IAEA TCS-52 (Drive 04.5)'
  },
  {
    id: 'ASME_B8',
    part: 'B',
    topic: 'NDT Level II · UT Angle Beam Math (IAEA TCS-67)',
    weightPct: 25,
    q: 'Khi siêu âm mối hàn giáp mối tấm dày t = 20 mm bằng đầu dò sóng ngang góc 60° (theo IAEA TCS-67 Drive 04.4), Khoảng cách Bước nhảy Đầy đủ (Full Skip Distance = 2 × t × tan θ) và Đường truyền Sóng 1/2 bước nhảy (Sound Path tới chân hàn đáy tấm) bằng bao nhiêu?',
    opts: [
      'Full Skip ≈ 69.3 mm (2 × 20 × 1.732); Sound Path 1/2 skip = t / cos(60°) = 40.0 mm',
      'Full Skip = 20.0 mm; Sound Path 1/2 skip = 10.0 mm',
      'Full Skip = 40.0 mm; Sound Path = 20.0 mm',
      'Full Skip = 100.0 mm; Sound Path = 80.0 mm'
    ],
    ans: 0,
    exp: 'Với θ = 60°, tan(60°) ≈ 1.732 và cos(60°) = 0.5: Half-skip surface distance = 20 × 1.732 = 34.64 mm; Full Skip Distance = 2 × 34.64 ≈ 69.3 mm; Sound Path tại đáy (t / cos θ) = 20 / 0.5 = 40.0 mm.',
    ref: 'Drive Doc 04.4 · IAEA TCS-67 UT Angle Beam Geometry'
  }
];

export const CERT_PROGRAMS = [
  {
    id: 'AWS_CWI',
    shortCode: 'AWS CWI',
    title: 'AWS Certified Welding Inspector (CWI)',
    organization: 'American Welding Society (AWS)',
    tagline: 'Chứng chỉ thanh tra hàn chuẩn Mỹ — Bộ đề gốc đầy đủ 3 phần Part A (11 BOK), Part B (BOS 2017 Metric + SVG) & Part C (API 1104 22nd Ed.).',
    badgeTone: 'primary',
    passingPct: 72,
    associatePct: 60,
    associateTitle: 'AWS CAWI — Associate Welding Inspector (Internal)',
    fullTitle: 'AWS CWI — Certified Welding Inspector (Internal)',
    certPrefix: 'CWI',
    codebookLabel: 'API 1104 (22nd Ed., July 2021) & AWS B5.1',
    unitLabel: 'Metric (BOS 2017)',
    hasRealPdfSuite: true,
    parts: [
      {
        part: 'A',
        code: 'Part A',
        title: 'Part A — Kiến Thức Nền Tảng',
        badge: 'Closed-Book · Prometric CBT',
        description: 'Rút ngẫu nhiên 20/28 câu (11 chuyên đề BOK + AWS QC1/B5.1:2025/D1.1:2025/ISO 6520-1) · Xáo A/B/C/D.',
        officialBenchmark: 'Luật gốc AWS QC1: 150 câu tính điểm / 135 phút (~0.9p/câu) · Mô phỏng 20 câu = 25 phút',
        drawCount: 28,
        durationMinutes: 60,
        passingPct: 72,
        tools: ['calc']
      },
      {
        part: 'B',
        code: 'Part B',
        title: 'Part B — Thực Hành Đo Kiểm',
        badge: 'Open-Book BOS 2017 Metric',
        description: '15 câu thực hành SVG thước đo kiểm (undercut, fillet, bend) & sổ tay BOS 2017 Metric (đảo câu & A/B/C/D).',
        officialBenchmark: 'Luật gốc AWS QC1: 40–46 câu thực hành / 120 phút (~2.6p/câu) · Mô phỏng 15 câu = 40 phút',
        drawCount: 15,
        durationMinutes: 45,
        passingPct: 72,
        tools: ['calc', 'bos'],
        featured: true
      },
      {
        part: 'C',
        code: 'Part C',
        title: 'Part C — Tiêu Chuẩn API 1104',
        badge: 'Open-Book 22nd Ed. (2021)',
        description: 'Rút ngẫu nhiên 20/26 câu API 1104 (22nd Ed.) · Bookmarks tắt Ctrl+F & xáo phương án mỗi lượt thi.',
        officialBenchmark: 'Luật gốc AWS QC1: 46–60 câu tính điểm / 135 phút (~2.25p/câu) · Mô phỏng 20 câu = 45 phút',
        drawCount: 26,
        durationMinutes: 60,
        passingPct: 72,
        tools: ['calc', 'api']
      }
    ],
    questions: AWS_CWI_QUESTIONS
  },
  {
    id: 'CSWIP_3_1',
    shortCode: 'CSWIP 3.1',
    title: 'CSWIP 3.1 Welding Inspector (Level 2)',
    organization: 'TWI Certification Ltd. (UK / ISO Standards)',
    tagline: 'Thanh tra viên Hàn cấp độ 2 chuẩn Anh/ISO — Trọng tâm EN ISO 2553, BS EN 1011 (Heat Input / CEV), ISO 5817 Quality Levels & ISO 17637/17639.',
    badgeTone: 'accent',
    passingPct: 70,
    associatePct: 60,
    associateTitle: 'CSWIP 3.1 Foundation Assessment',
    fullTitle: 'CSWIP 3.1 — Welding Inspector Level 2 (Internal)',
    certPrefix: 'CSWIP31',
    codebookLabel: 'BS EN ISO 5817 · ISO 17637 · EN 1011-2',
    unitLabel: 'SI Metric (TWI Scheme)',
    hasRealPdfSuite: false,
    parts: [
      {
        part: 'A',
        code: 'Part 1',
        title: 'General Engineering & Welding Technology',
        badge: 'Closed-Book · ISO 2553 & 3834',
        description: 'Rút ngẫu nhiên 8/10 câu từ tài liệu Drive: Ký hiệu ISO 2553, Heat Input, CEV, HICC, ISO 3834 & TCVN 7472.',
        officialBenchmark: 'Luật gốc TWI CSWIP 3.1: Theory Part 1 (80 câu / 120 phút = 1.5p/câu) · Mô phỏng 10 câu = 25 phút',
        drawCount: 10,
        durationMinutes: 25,
        passingPct: 70,
        tools: ['calc']
      },
      {
        part: 'B',
        code: 'Part 2',
        title: 'Visual, Macro & ISO 5817 Quality Assessment',
        badge: 'Practice · ISO 5817 / NORSOK M-501',
        description: 'Rút ngẫu nhiên 6/8 câu thực hành: 500 lx VT, Macro Nital, ISO 6520-1, PT ISO 3452-1 & NORSOK M-501 P3.',
        officialBenchmark: 'Luật gốc TWI CSWIP 3.1: Theory Part 2 (40 câu / 90 phút = 2.25p/câu) · Mô phỏng 6 câu = 15 phút',
        drawCount: 8,
        durationMinutes: 20,
        passingPct: 70,
        tools: ['calc'],
        featured: true
      }
    ],
    questions: CSWIP_31_QUESTIONS
  },
  {
    id: 'CSWIP_3_2',
    shortCode: 'CSWIP 3.2',
    title: 'CSWIP 3.2 Senior Welding Inspector (Level 3)',
    organization: 'TWI Certification Ltd. (Senior Inspector)',
    tagline: 'Chuyên gia Thanh tra Hàn cấp 3 — Luyện kim nâng cao (WRC-1992, nứt nóng/tái nung, nhạy cảm hóa), Cơ học phá hủy CVN, ISO 3834 & Giám sát NDT.',
    badgeTone: 'accent',
    passingPct: 70,
    associatePct: 60,
    associateTitle: 'CSWIP 3.2 Senior Review Certificate',
    fullTitle: 'CSWIP 3.2 — Senior Welding Inspector (Internal)',
    certPrefix: 'CSWIP32',
    codebookLabel: 'ISO 3834-2 · ISO 15614-1 · WRC-1992',
    unitLabel: 'SI Metric (Senior L3)',
    hasRealPdfSuite: false,
    parts: [
      {
        part: 'A',
        code: 'Part 1',
        title: 'Advanced Metallurgy & Fracture Mechanics',
        badge: 'Theory · WRC, ISO 14731 & CDW',
        description: 'Rút ngẫu nhiên 6/7 câu chuyên sâu: Delta Ferrite, Weld Decay, DBTT, Reheat Cracking, ISO 3834 RWC & CDW.',
        officialBenchmark: 'Luật gốc TWI CSWIP 3.2: Part 1 Theory (30 câu / 45 phút = 1.5p/câu) · Mô phỏng 6 câu = 12 phút',
        drawCount: 7,
        durationMinutes: 20,
        passingPct: 70,
        tools: ['calc']
      },
      {
        part: 'B',
        code: 'Part 2',
        title: 'Quality Management, WPQR & NDT Review',
        badge: 'Senior Supervision · ISO 9712 & RT',
        description: 'Rút ngẫu nhiên 6/7 câu quản trị: ISO 3834, ISO 9712 Level 3 & cách ly giám khảo 2 năm, Ug RT & ISO 15614-1.',
        officialBenchmark: 'Luật gốc TWI CSWIP 3.2: Scenario (60 câu / 150p) + NDT Reports (75p) · Mô phỏng 6 câu = 15 phút',
        drawCount: 7,
        durationMinutes: 20,
        passingPct: 70,
        tools: ['calc'],
        featured: true
      }
    ],
    questions: CSWIP_32_QUESTIONS
  },
  {
    id: 'API',
    shortCode: 'API Inspector',
    title: 'API 510 / 570 / 653 & API 1104 Suite',
    organization: 'American Petroleum Institute (API ICP)',
    tagline: 'Bộ đề chuẩn API cho kỹ sư kiểm tra thiết bị áp lực, đường ống công nghệ (API 510/570/571/653) và kiểm tra hàn đường ống dẫn API 1104 22nd Ed.',
    badgeTone: 'primary',
    passingPct: 72,
    associatePct: 60,
    associateTitle: 'API Inspection Core Certificate',
    fullTitle: 'API Piping, Vessel & Pipeline Inspector (Internal)',
    certPrefix: 'API',
    codebookLabel: 'API 510 · API 570 · API 653 · API 1104 (22nd)',
    unitLabel: 'SI Metric & USC',
    hasRealPdfSuite: true,
    parts: [
      {
        part: 'A',
        code: 'Part A',
        title: 'API 510 / 570 / 653 / 580 & PCC-2 Integrity',
        badge: 'In-Service, RBI & Repair',
        description: 'Rút ngẫu nhiên 10/14 câu: Remaining Life, On-stream API 510:2022, API 580 RBI, ASME PCC-2 Type A/B & TCVN 6008.',
        officialBenchmark: 'Luật gốc API 510: 140 câu tính điểm (110 Closed + 60 Open) / 6.5 giờ (~2.3p/câu) · Mô phỏng 14 câu = 35 phút',
        drawCount: 14,
        durationMinutes: 35,
        passingPct: 72,
        tools: ['calc']
      },
      {
        part: 'C',
        code: 'Part C',
        title: 'API 1104 — 22nd Ed. Pipeline Welding Codebook',
        badge: 'Open-Book Bookmarks (22nd Ed.)',
        description: 'Rút ngẫu nhiên 20/26 câu ấn bản 22 (July 2021): WPS Cat I/II, Thợ hàn Sec 6, Nghiệm thu NDT Table 8 & Repair Sec 10.',
        officialBenchmark: 'Luật gốc API 1104: 60 câu tính điểm / 135 phút (~2.25p/câu) · Mô phỏng 26 câu = 60 phút',
        drawCount: 26,
        durationMinutes: 60,
        passingPct: 72,
        tools: ['calc', 'api'],
        featured: true
      }
    ],
    questions: [
      ...API_INTEGRITY_QUESTIONS,
      ...AWS_CWI_QUESTIONS.filter((q) => q.part === 'C').map((q) => ({ ...q }))
    ]
  },
  {
    id: 'IWI',
    shortCode: 'IWI (IIW)',
    title: 'IIW International Welding Inspector (IWI-B / S / C)',
    organization: 'International Institute of Welding (IIW)',
    tagline: 'Chứng nhận Thanh tra Hàn Quốc tế IIW — Nền tảng ISO 4063, Điều phối hàn ISO 14731, Chứng nhận thợ hàn ISO 9606-1, ITP & Liên kết NDT ISO 17635.',
    badgeTone: 'primary',
    passingPct: 70,
    associatePct: 60,
    associateTitle: 'IWI Basic (IWI-B) Assessment',
    fullTitle: 'IIW IWI-S — Standard Welding Inspector (Internal)',
    certPrefix: 'IWI',
    codebookLabel: 'ISO 14731 · ISO 3834 · ISO 9606-1 · ISO 17635',
    unitLabel: 'SI Metric (IIW Guideline)',
    hasRealPdfSuite: false,
    parts: [
      {
        part: 'A',
        code: 'Module 1',
        title: 'Materials, Welding Technology & ISO 14731',
        badge: 'ISO 4063 · ISO 9606-1 · B5.1:2025',
        description: 'Rút ngẫu nhiên 6/7 câu IIW: ISO 4063, ISO 14731 RWC, ISO 9606-1, ISO 9712 thị lực J1 & AWS B5.1 trước hàn.',
        officialBenchmark: 'Luật gốc IIW IAB-041: Phần thi lý thuyết viết 60–90 phút (~2p/câu) · Mô phỏng 6 câu = 12 phút',
        drawCount: 7,
        durationMinutes: 20,
        passingPct: 70,
        tools: ['calc']
      },
      {
        part: 'B',
        code: 'Module 2',
        title: 'Quality Control, ITP, Coating & NDT',
        badge: 'ITP · ISO 17635 · NORSOK M-501',
        description: 'Rút ngẫu nhiên 6/7 câu thực hành QA/QC: Hold vs Witness, ISO 17635, NORSOK M-501 muối/stripe coat, MT Yoke & TCVN 6008.',
        officialBenchmark: 'Luật gốc IIW IWI-S: Inspection/Standards Case (ASE-S) ~90 phút · Mô phỏng 6 câu = 15 phút',
        drawCount: 7,
        durationMinutes: 20,
        passingPct: 70,
        tools: ['calc'],
        featured: true
      }
    ],
    questions: IWI_QUESTIONS
  },
  {
    id: 'ASME_NDT',
    shortCode: 'ASME & NDT',
    title: 'ASME Section VIII / IX & NDT Level II Suite',
    organization: 'ASME BPVC & ASNT SNT-TC-1A',
    tagline: 'Bộ đề chuẩn ASME Section IX (WPS/PQR, P/F/A-Number, QW-451) kết hợp thực hành Kiểm tra Không Phá Hủy NDT (PT, MT, RT IQI 2-2T, UT IIW).',
    badgeTone: 'accent',
    passingPct: 70,
    associatePct: 60,
    associateTitle: 'ASME / NDT Foundation Pass',
    fullTitle: 'ASME Sec IX & NDT Level II Specialist (Internal)',
    certPrefix: 'ASME',
    codebookLabel: 'ASME BPVC Sec V & Sec IX · SNT-TC-1A',
    unitLabel: 'USC & SI Metric',
    hasRealPdfSuite: false,
    parts: [
      {
        part: 'A',
        code: 'Module IX',
        title: 'ASME IX, B31.3 & PCC-2 Qualifications',
        badge: 'Sec IX · B31.3 · PCC-2 · Preheat',
        description: 'Rút ngẫu nhiên 6/7 câu ASME IX & áp lực: P/F/A-No, QW-451 2T, B31.3 RT 5%/100%, PCC-2 & Preheat 150°C.',
        officialBenchmark: 'Chuẩn ISO 9712 §8.1.3 (General: 2 phút/câu, 40 câu / 80p) · Mô phỏng 6 câu = 12 phút',
        drawCount: 7,
        durationMinutes: 20,
        passingPct: 70,
        tools: ['calc']
      },
      {
        part: 'B',
        code: 'Module V',
        title: 'ASME Sec V & ISO 9712 — NDT Level II',
        badge: 'PT · MT · RT 2-2T · UT Skip · ISO 9712',
        description: 'Rút ngẫu nhiên 6/8 câu chuẩn NDT Level II: PT/MT/RT 2-2T & H&D, UT Skip 60° IIW & thẩm quyền/gián đoạn ISO 9712:2021.',
        officialBenchmark: 'Chuẩn ISO 9712 §8.1.3 (Specific: 3 phút/câu, 20–30 câu / 60–90p) · Mô phỏng 6 câu = 18 phút',
        drawCount: 8,
        durationMinutes: 25,
        passingPct: 70,
        tools: ['calc'],
        featured: true
      }
    ],
    questions: ASME_NDT_QUESTIONS
  }
];

export const PROGRAMS_BY_ID = new Map(CERT_PROGRAMS.map((p) => [p.id, p]));

export const QUESTIONS_BY_PROGRAM = new Map(
  CERT_PROGRAMS.map((p) => [p.id, new Map(p.questions.map((q) => [q.id, q]))])
);

export function findQuestion(programId, qid) {
  const progMap = QUESTIONS_BY_PROGRAM.get(programId);
  if (progMap?.has(qid)) return enrichQuestionBi(progMap.get(qid));
  for (const m of QUESTIONS_BY_PROGRAM.values()) {
    if (m.has(qid)) return enrichQuestionBi(m.get(qid));
  }
  return null;
}

export function getProgramPublicInfo(prog) {
  const en = PROGRAMS_EN[prog.id] || {};
  return {
    id: prog.id,
    shortCode: prog.shortCode,
    title: prog.title,
    titleEn: en.titleEn || prog.title,
    organization: prog.organization,
    organizationEn: en.organizationEn || prog.organization,
    tagline: prog.tagline,
    taglineEn: en.taglineEn || prog.tagline,
    badgeTone: prog.badgeTone,
    passingPct: prog.passingPct,
    associatePct: prog.associatePct,
    certPrefix: prog.certPrefix,
    codebookLabel: prog.codebookLabel,
    codebookLabelEn: en.codebookLabelEn || prog.codebookLabel,
    unitLabel: prog.unitLabel,
    unitLabelEn: en.unitLabelEn || prog.unitLabel,
    hasRealPdfSuite: prog.hasRealPdfSuite,
    totalQuestions: prog.questions.length,
    parts: prog.parts.map((part) => {
      const pEn = en.parts?.[part.part] || {};
      const poolCount = prog.questions.filter((q) => q.part === part.part).length;
      const drawCount = Math.min(poolCount, part.drawCount || poolCount);
      return {
        ...part,
        titleEn: pEn.titleEn || part.title,
        badgeEn: pEn.badgeEn || part.badge,
        descriptionEn: pEn.descriptionEn || part.description,
        officialBenchmark: part.officialBenchmark || '',
        officialBenchmarkEn: pEn.officialBenchmarkEn || part.officialBenchmark || '',
        poolCount,
        drawCount,
        questionCount: drawCount
      };
    })
  };
}
