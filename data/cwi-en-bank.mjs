/**
 * Bilingual English (EN) & Vietnamese (VI) Technical Translations
 * for all 95 unique questions across AWS CWI, CSWIP 3.1/3.2, API, IWI & ASME/NDT,
 * plus Programs Metadata, Reference Bookmarks (BOS 2017 & API 1104), and Library Modules.
 */

export const QUESTIONS_EN = {
  // ==================== AWS CWI PART A (A1–A20) ====================
  A1: {
    qEn: 'According to AWS A3.0, what is the precise definition of incomplete fusion (IF)?',
    optsEn: [
      'A region where the base metal melts completely through at the weld root',
      'Failure of weld metal to fuse completely with base metal or a preceding weld bead',
      'Elongated gas porosity formed along the root pass of the weld',
      'Cold cracking formed at the weld toe caused by diffused hydrogen'
    ],
    expEn: 'Incomplete fusion (IF) occurs when deposited weld metal fails to fuse completely with the base metal or an adjacent weld bead.'
  },
  A2: {
    qEn: 'What is the proper relationship among NDE, NDT, and NDI according to standard ANSI/AWS terminology?',
    optsEn: [
      'NDE applies only to visual inspection, while NDT refers to ultrasonic and radiographic testing',
      'NDE is the preferred ANSI/AWS standard term; NDT and NDI are nonstandard synonymous terms',
      'NDE refers to destructive mechanical property testing of weld coupons',
      'NDE applies solely to hydrostatic pressure vessel testing'
    ],
    expEn: 'ANSI/AWS prefers NDE (Nondestructive Examination); NDT and NDI are nonstandard terms sharing the same meaning.'
  },
  A3: {
    qVi: '[Câu mẫu AWS Part A #1] Phương án nào dưới đây là một phân loại hợp lệ của thuốc hàn hồ quang chìm SAW?',
    optsVi: ['Active (Hoạt tính)', 'Hợp kim thấp (Low alloy)', 'Gốc Niken (Nickel-based)', 'Xỉ hàn (Slag)'],
    expVi: 'Dựa trên mức độ biến đổi thành phần hóa học mối hàn, thuốc hàn SAW phân loại thành Neutral (trung tính), Active (hoạt tính) và Alloy (hợp kim).',
    qEn: '[Official AWS Part A Sample #1] Which of the following represents a classification of SAW flux?',
    optsEn: ['Active', 'Low alloy', 'Nickel-based', 'Slag'],
    expEn: 'Based on weld metal chemical composition effect, SAW fluxes are classified as neutral, active, or alloy.'
  },
  A4: {
    qEn: 'In the SMAW electrode designation E7018, what do the digits "70" and the final digit "8" signify respectively?',
    optsEn: [
      '70 ksi yield strength; AC welding current only',
      '70,000 psi (70 ksi) minimum tensile strength; low-hydrogen potassium covering with iron powder',
      '70 A maximum welding current; all positions except vertical down',
      '70 J impact energy; high-cellulose sodium covering'
    ],
    expEn: 'The first two digits indicate minimum tensile strength (70 ksi); suffixes 5, 6, and 8 designate low-hydrogen electrodes requiring storage ≥ 250°F [120°C] once opened.'
  },
  A5: {
    qEn: 'Which welding process uses a nonconsumable tungsten electrode and is prone to tungsten inclusions if the electrode touches the weld pool?',
    optsEn: ['GMAW', 'FCAW', 'GTAW', 'SAW'],
    expEn: 'GTAW uses a nonconsumable tungsten electrode; five causes of tungsten inclusions are detailed in Chapter 3 (p. 56).'
  },
  A6: {
    qEn: 'In the SAW flux-electrode classification F7A6-EM12K, what do the letter "A" and the digit "6" indicate?',
    optsEn: [
      'As-welded condition meeting ≥ 20 ft·lb [27 J] at −60°F [−51°C]',
      'AC current and 6 mm wire diameter',
      'Active flux and 60 ksi tensile strength',
      'PWHT condition meeting 60 J at 0°F'
    ],
    expEn: 'A = As-welded (P = PWHT); 6 = minimum Charpy V-notch impact test temperature of −60°F (−51°C).'
  },
  A7: {
    qEn: '[Official AWS Part A Sample #2] A T-joint has fillet weld symbols on both sides of the reference line: size 1/4 on the other side and size 3/8 on the arrow side. What is the correct name for this weld symbol?',
    optsEn: [
      'Double leg fillet weld',
      'Equal double-fillet weld',
      'Unequal double-fillet welds',
      'Unequal leg fillet weld'
    ],
    expEn: 'A double-sided fillet weld with differing leg sizes specified to the left of the symbols (1/4 and 3/8) is termed unequal double-fillet welds.'
  },
  A8: {
    qEn: 'What is the meaning of a broken arrow (dogleg) in an AWS A2.4 welding symbol?',
    optsEn: [
      'The weld must be applied intermittently',
      'The broken arrow points specifically to the member that must receive groove preparation (beveling)',
      'The other side must be welded first',
      'Change the welding process mid-joint'
    ],
    expEn: 'For single-bevel or single-J joints, a broken arrow always points to the specific joint member requiring groove preparation.'
  },
  A9: {
    qEn: 'When a welding symbol includes multiple reference lines, in what sequence must the operations be performed?',
    optsEn: [
      'Top to bottom regardless of arrow location',
      'The reference line closest to the arrow is performed first, proceeding sequentially outward',
      'The reference line farthest from the arrow is performed first',
      'All operations are performed simultaneously'
    ],
    expEn: 'Under AWS A2.4 multiple reference line rules, the first operation appears on the reference line nearest the arrow.'
  },
  A10: {
    qEn: 'Why is a crack considered the most critical discontinuity in welded structures?',
    optsEn: [
      'Because cracks degrade surface cosmetics',
      'Because cracks are linear with sharp tips that create severe stress concentrations and propagate under load',
      'Because no NDT method can detect cracks',
      'Because cracks appear exclusively in austenitic stainless steel'
    ],
    expEn: 'Sharp crack tips act as extreme stress risers that easily exceed local material strength and cause brittle or fatigue fracture propagation.'
  },
  A11: {
    qEn: 'Which nondestructive examination method is most effective for detecting base-metal laminations oriented parallel to the plate surface?',
    optsEn: ['Liquid Penetrant (PT)', 'Magnetic Particle (MT)', 'Ultrasonic Testing (UT)', 'Eddy Current (ET)'],
    expEn: 'Laminations lie parallel to the plate surface inside base metal; straight-beam ultrasonic waves reflect directly off the planar separation.'
  },
  A12: {
    qEn: 'Which statement accurately distinguishes the roles of WPS, PQR, and WPQ?',
    optsEn: [
      'A WPS records individual welder qualification test results',
      'A WPS provides production welding parameters; a PQR records actual test weld data proving WPS soundness; a WPQ qualifies welder skill',
      'A PQR is self-certified by the welder on the shop floor',
      'WPS and PQR are interchangeable terms for the same form'
    ],
    expEn: 'The WPS defines production parameter ranges; the PQR documents actual test variables and mechanical results; the WPQ tracks welder qualification limits.'
  },
  A13: {
    qEn: 'In GMAW using a constant voltage (CV) power source, what happens if the welder moves the gun closer to the work (reducing electrode stickout)?',
    optsEn: [
      'Welding current drops sharply and the arc extinguishes',
      'Lower electrical resistance raises current instantaneously, melting wire faster to restore stable arc length',
      'Wire feed speed shuts off automatically',
      'Arc voltage doubles and causes burn-through'
    ],
    expEn: 'CV systems exhibit self-regulating arc characteristics, reducing sensitivity to manual variations in nozzle-to-work distance.'
  },
  A14: {
    qEn: 'What type of magnetic field does an electromagnetic yoke generate in Magnetic Particle Testing (MT), and what is the advantage of AC current?',
    optsEn: [
      'Circular field; AC penetrates deeply into the component core',
      'Longitudinal field; AC concentrates near the surface (skin effect) and gives superior particle mobility',
      'Helical field; suitable for aluminum alloys',
      'Used exclusively on austenitic stainless steels'
    ],
    expEn: 'A yoke establishes a longitudinal magnetic field between poles; prods create circular fields. MT works only on ferromagnetic materials.'
  },
  A15: {
    qEn: 'On a radiographic film (RT), how do gas porosity and tungsten inclusions appear differently?',
    optsEn: [
      'Both appear as bright white indications',
      'Porosity appears dark (lower radiation attenuation); tungsten appears bright/white (higher density than steel)',
      'Porosity appears bright, while tungsten appears dark',
      'Neither discontinuity is visible on radiographic film'
    ],
    expEn: 'Voids absorb less X-ray/gamma radiation so the film appears darker; dense inclusions like tungsten absorb more radiation and show as light areas.'
  },
  A16: {
    qEn: 'What causes sensitization (intergranular corrosion / IGA) in austenitic stainless steel, and what heat treatment reverses it?',
    optsEn: [
      'Martensite formation at 723°C; reversed by slow furnace cooling',
      'Chromium carbide precipitation at grain boundaries depleting adjacent Cr; reversed by solution annealing at 1950°F–2000°F followed by rapid water quench',
      'Nitrogen absorption at room temperature; 200°F preheat',
      'Surface decarburization; re-welding without shielding gas'
    ],
    expEn: 'Solution annealing at 1950–2000°F dissolves chromium carbides back into solution, and rapid quenching prevents re-precipitation.'
  },
  A17: {
    qEn: 'A tensile specimen reaches an ultimate tensile strength UTS = 625 MPa. What is the equivalent value in psi (1 MPa = 1.450 × 10² psi)?',
    optsEn: ['62,500 psi', '90,625 psi', '43,103 psi', '906,250 psi'],
    expEn: '625 × 1.450 × 10² = 90,625 psi (per Example 9 in the AWS WIT textbook).'
  },
  A18: {
    qEn: 'What is the metric equivalent in millimeters of a 5/32 in. diameter electrode (1 in. = 25.4 mm, rounded to 2 decimal places)?',
    optsEn: ['3.18 mm', '3.97 mm', '4.00 mm', '4.76 mm'],
    expEn: '5 ÷ 32 = 0.15625 in.; 0.15625 × 25.4 = 3.96875 ≈ 3.97 mm.'
  },
  A19: {
    qEn: 'When a CWI makes an entry error on a handwritten ink inspection report, how must the correction be made?',
    optsEn: [
      'Cover the mistake completely with white correction fluid and overwrite',
      'Draw a single line through the original text keeping it legible, enter the correct value, initial, and date',
      'Tear up the page and rewrite the entire report',
      'Ask the welder to edit the report'
    ],
    expEn: 'Quality record traceability prohibits erasing or obscuring original entries; use a single-line strikeout, initial, and date.'
  },
  A20: {
    qEn: 'Which statement is TRUE regarding guided-bend specimen preparation and Air Carbon Arc Cutting (CAC-A)?',
    optsEn: [
      'Grind marks run perpendicular to the bend axis; CAC-A uses oxygen jets to blow molten metal',
      'Grind marks run parallel to the bend direction with rounded edges; CAC-A uses a carbon electrode and compressed air jet to expel molten metal',
      'Leave specimen edges sharp at 90°; CAC-A cuts carbon steel only',
      'Guided-bend specimens are always bent to 90°'
    ],
    expEn: 'Transverse grind marks act as stress risers causing premature failure; CAC-A uses constant-current (CC) power and compressed air to blow away molten slag/metal.'
  },
  A21: {
    qEn: 'Under AWS QC1:2016 (§4.4 & §7.1), what minimum examination score must a Certified Associate Welding Inspector (CAWI) achieve, and under what authority can a CAWI inspect?',
    optsEn: [
      'Minimum 60% on Parts A, B, and C, performing inspections strictly under active supervision of a CWI or SCWI who retains final acceptance responsibility',
      'Minimum 72% with independent authority to replace a CWI across all contracts',
      '50% on each part and authority to certify subcontractor welders independently',
      'CAWIs are exempt from taking Parts B and C'
    ],
    expEn: 'AWS QC1:2016 §7.1 establishes ≥ 60% across Parts A, B, and C for CAWI; §4.4 restricts CAWI practice to active supervision by a SCWI or CWI.'
  },
  A22: {
    qEn: 'Under AWS QC1:2016 (§8.1) and AWS B5.1:2025 (§7.1), what are the near-vision acuity standard for CWI candidates and the submission deadline after the exam?',
    optsEn: [
      'Read Jaeger Number 2 or smaller at ≥ 12 in. (305 mm); eye exam remains valid within 1 year prior and results must reach AWS within 60 days after examination',
      'Read Jaeger J6 letters at 2 meters; submit up to 1 year after examination',
      'Color perception only; near-vision acuity is optional',
      'Must be submitted 6 months in advance with zero post-exam allowance'
    ],
    expEn: 'AWS B5.1 §7.1 mandates reading Jaeger J2 or smaller at ≥ 12 in.; AWS QC1:2016 §8.1.1–8.1.2 specifies 1-year pre-exam validity and 60-day post-exam submission deadline.'
  },
  A23: {
    qEn: 'How do AWS QC1:2016 (§15 & §16) regulate 3-year renewal and 9-year recertification cycles for CWIs?',
    optsEn: [
      '3-year validity periods (up to 2 consecutive renewals before the 9th year); 9-year recertification requires passing Part B Practical OR earning ≥ 80 PDHs (at least 20 PDHs in final 3 years)',
      'Permanent lifetime credential requiring zero continuing education',
      '10-year validity requiring retaking Parts A, B, and C on every renewal',
      '1-year renewal capped at 10 PDHs'
    ],
    expEn: 'AWS QC1:2016 §10.1, §15.3–15.5, and §16.3–16.4 specify 3-year periods (+60-day grace), two renewals maximum before 9-year recertification (Part B Practical or ≥ 80 PDHs with ≥ 20 in final 3 yrs).'
  },
  A24: {
    qEn: 'Per AWS B5.1:2025 (Table 5.1 & §5.1.3), which capability belongs exclusively to the minimum scope of a Senior Welding Inspector (SWI) rather than AWI or WI?',
    optsEn: [
      'Writing welding procedures (WPS), preparing weld inspection QA/audit plans, preparing NDE/destructive test requirements, and evaluating WIs',
      'Performing visual examination under direct supervision',
      'Checking consumable storage conditions on the shop floor',
      'Reading standard welding symbols on drawings'
    ],
    expEn: 'AWS B5.1:2025 Table 5.1 assigns WPS authoring, QA & audit plan preparation, NDE/DT requirements preparation, dispute reporting, and WI training/evaluation specifically to the SWI level.'
  },
  A25: {
    qEn: 'What key structural change appears in the 25th Edition AWS D1.1/D1.1M:2025 regarding filler metal standards and Clause 5 Prequalification?',
    optsEn: [
      'All AWS A5.36 filler metal classifications were removed throughout the code, and former Table 5.1 was split into 4 separate prequalified WPS tables',
      'SMAW was completely prohibited from structural steel fabrication',
      'All design and inspection provisions were merged into one clause',
      'Prequalified WPSs were eliminated from structural welding'
    ],
    expEn: 'The AWS D1.1/D1.1M:2025 Summary of Changes notes complete removal of AWS A5.36 filler classifications, splitting previous Table 5.1 into 4 tables, and updated Clause 8 MT/PT/Visual provisions.'
  },
  A26: {
    qEn: 'Per AWS D1.1/D1.1M:2025 Clauses 4, 5, and 6, what principles govern filler metal strength matching and CVN impact toughness qualification?',
    optsEn: [
      'Base/filler matching or permitted undermatching provisions (Cl. 4.4 / 5.6.1), preheat/interpass qualification controls (Cl. 6), and CVN impact testing per Clause 6 Part D where specified',
      'Every structural weld must use filler metal double the base metal strength',
      'Macroetch and preheat checks were completely abolished in Clause 6',
      'Fillet weld leg size along plate edges has no code limit'
    ],
    expEn: 'AWS D1.1:2025 refines matching/undermatching filler provisions, adds Group V steels to Table 5.7, revises Clause 6 preheat/macroetch acceptance, and preserves Clause 6 Part D CVN testing.'
  },
  A27: {
    qEn: 'Under the ISO 6520-1 weld imperfection taxonomy (Drive Module 03), what are the six numbered imperfection groups (1xx through 6xx)?',
    optsEn: [
      '1: Cracks; 2: Cavities/Porosity; 3: Solid inclusions; 4: Lack of fusion/penetration; 5: Imperfect shape/dimensions; 6: Miscellaneous imperfections (stray arc, spatter)',
      '1: Porosity; 2: Hot cracking; 3: Excess convexity; 4: Corrosion; 5: Distortion; 6: Paint peeling',
      'Only 2 groups covering surface vs subsurface flaws',
      'SMAW coated electrode usability codes'
    ],
    expEn: 'ISO 6520-1 classifies fusion weld imperfections into Groups 1 (Cracks), 2 (Cavities), 3 (Solid inclusions), 4 (Lack of fusion/penetration), 5 (Imperfect shape), and 6 (Miscellaneous).'
  },
  A28: {
    qEn: 'Under the AWS QC1:2016 Code of Ethics (§11.2.5 & §11.4), which action violates inspector conduct rules?',
    optsEn: [
      'Signing off inspection work not personally inspected or actively supervised, or accepting undisclosed compensation from multiple parties on the same project',
      'Rejecting a weld containing a linear crack despite urgent construction schedule pressure',
      'Recording exact daily gauge measurements in inspection logs',
      'Declining gifts or favors from fabrication contractors'
    ],
    expEn: 'AWS QC1 §11.2.5 restricts sign-off strictly to work personally inspected or overseen via active supervision, and §11.4.2 prohibits undisclosed dual-party compensation.'
  },

  // ==================== AWS CWI PART B (B1–B15) ====================
  B1: {
    qEn: 'When inspecting molded plastic weld replicas during the Part B practical exam and noticing pinholes, mold seams, or excess glue, how should a candidate handle them?',
    optsEn: [
      'Document them as surface gas porosity defects',
      'Completely disregard pinholes, mold parting seams, glue residue, and color variations from plastic molding',
      'Measure pinhole depth using a V-WAC gauge',
      'Ask the proctor for a replacement replica'
    ],
    expEn: 'BOS 2017 Foreword IMPORTANT #2 explicitly requires ignoring artifacts created by the plastic casting process.'
  },
  B2: {
    qEn: 'Under Structural Steel (BOS Clause 2.0), welds on ASTM A514 or A517 quenched-and-tempered steels may receive final visual acceptance no sooner than how long after welding?',
    optsEn: [
      'Immediately once the weld cools to ambient temperature',
      'Not less than 24 hours after weld completion',
      'Not less than 48 hours after weld completion',
      '72 hours after postweld heat treatment'
    ],
    expEn: 'Table 1 item (5): High-strength quenched-and-tempered steels (ASTM A514, A517, A709 Grade 100/100W) require a 48-hour minimum wait before final VT acceptance due to delayed hydrogen cracking.'
  },
  B3: {
    qEn: 'For cyclically loaded nontubular structures, a primary member contains a weld transverse to tensile stress. What is the maximum permissible undercut depth per BOS Table 1?',
    optsEn: ['≤ 2.0 mm', '≤ 0.8 mm', '≤ 0.25 mm', '0 mm (totally prohibited)'],
    expEn: 'BOS Table 1 item (7)(B): For primary members with welds transverse to tensile stress, max undercut is 0.25 mm; all other cases allow up to 0.8 mm.'
  },
  B4: {
    qEn: 'A continuous fillet weld has a specified nominal leg size L = 6 mm. Under BOS Table 1 item (6), what is the maximum permitted localized weld undersize without repair?',
    optsEn: ['≤ 2 mm', '≤ 2.5 mm', '≤ 3 mm', '0 mm'],
    expEn: 'Table 1 item (6): L ≤ 5 mm → 2 mm max reduction; L = 6 mm → 2.5 mm max reduction; L ≥ 8 mm → 3 mm max reduction (Clause 1.3.2 tolerances do not apply to fillet leg sizes per Cl. 2.4.2).'
  },
  B5: {
    qEn: 'In Pipeline (BOS Clause 3.0), external undercut (EU) measures 0.6 mm deep and 40 mm long on pipe wall t = 8.0 mm with 400 mm weld circumference. Per BOS Table 4, does it pass or fail?',
    optsEn: [
      'Acceptable (depth 0.6 mm falls in >0.4 to ≤0.8 mm range, and length 40 mm ≤ 50 mm limit)',
      'Reject because depth exceeds 0.4 mm',
      'Reject because depth exceeds 6% of wall thickness',
      'Reject because length exceeds 1/6 of weld length'
    ],
    expEn: '6% of 8 mm = 0.48 mm; 12.5% = 1.0 mm. Table 4 intermediate tier takes the smaller value (>0.4 to ≤0.8 mm), max length = min(50 mm in 300 mm, 1/6 × 400 = 66.7 mm) = 50 mm. Since 0.6 ≤ 0.8 and 40 ≤ 50 → Acceptable.'
  },
  B6: {
    qEn: 'Under Pressure Piping (BOS Clause 4.0), two butt-welded pipes operate at a design temperature of 250°C and the thinner base metal thickness is 10 mm. What is the maximum reinforcement height per Table 5?',
    optsEn: ['2.0 mm', '4.0 mm', '5.0 mm', '6.0 mm'],
    expEn: 'In BOS Table 5, column 175°C–400°C, row Over 5 to 13 mm incl. permits maximum weld reinforcement of 4 mm.'
  },
  B7: {
    qEn: 'A PQR qualifies welding M-5A base metal to M-5A using SMAW without impact testing requirements. Under BOS Clause 5.2.1.1, which additional base metal pairings are qualified?',
    optsEn: [
      'M-5A to M-5A only',
      'M-5A to M-5A, and M-5A to M-4, M-3, and M-1',
      'Any combination from M-1 through M-11',
      'M-5A to M-5B only'
    ],
    expEn: 'Per BOS 5.2.1.1, M-1, M-3, M-4, and M-5A welded with SMAW/GTAW/GMAW/FCAW qualify that M-number welded to itself or any lower M-number in that group.'
  },
  B8: {
    qEn: 'According to BOS Table 8 (PQR Data Matrix), decreasing the minimum preheat temperature by 60°C below the PQR recorded value causes what effect?',
    optsEn: [
      'No requalification needed since decrease is under 100°C',
      'Requires establishing a new PQR and requalifying the WPS for all applications (Variable Q — decrease > 55°C across FCAW, GMAW, GTAW, SMAW)',
      'Requalification required only when notch toughness (T) applies',
      'Applies only to GTAW'
    ],
    expEn: 'Item 5.2.3.4 (1) in BOS Table 8 assigns "Q" across all four processes when preheat drops by more than 55°C.'
  },
  B9: {
    qEn: 'A welder qualifies on a complete-penetration groove pipe test in the 6G position (OD = 60.3 mm, deposited weld thickness t = 12 mm without backing, F-4 electrode). Per BOS Tables 9, 14, and 15, what is the qualified range?',
    optsEn: [
      'Min OD 25 mm; max deposited thickness 24 mm; All positions; F-1 through F-4 electrodes',
      'Min OD 60.3 mm; max thickness 12 mm; 6G position only',
      'Min OD 73 mm; unlimited thickness; F-4 only',
      'Plate welding only; no pipe welding allowed'
    ],
    expEn: 'Table 9: OD 25–73 mm → min 25 mm; t < 19 mm → max 2t = 24 mm. Table 15: 6G → All positions. Table 14: F-4 → F-1 through F-4.'
  },
  B10: {
    qEn: '[AWS Part B Sample #2 & Annex IV] When inspecting a plastic guided-bend specimen, which condition violates specimen preparation rules per BOS Annex IV?',
    optsEn: [
      'Minimum specimen length of 150 mm',
      'Grind marks not parallel to bend direction, edge corner radius > 3 mm, or un-flushed reinforcement/backing strip',
      'Testing steel with yield strength ≥ 620 MPa',
      'Plate transverse bend width of 38 mm'
    ],
    expEn: 'Annex IV specifies max edge radius 3 mm, weld reinforcement and backing flush with base metal, and grinding marks parallel to bend direction.'
  },
  B11: {
    qEn: 'A rectangular tensile specimen measures width w = 19 mm and thickness t = 12 mm, failing at max load P = 114 kN. Compute UTS per BOS Annex V and evaluate against ASTM A516 Grade 70 (Annex III-B).',
    optsEn: [
      '500 MPa — Acceptable (A516 Gr. 70 minimum UTS is 485 MPa)',
      '450 MPa — Reject',
      '500 MPa — Reject (515 MPa required)',
      '550 MPa — Acceptable'
    ],
    expEn: 'CSA = 19 × 12 = 228 mm²; UTS = (114 kN / 228 mm²) × 1000 = 500 MPa. Annex III-B lists A516 Gr. 70 min UTS = 485 MPa → Pass.'
  },
  B12: {
    qEn: 'Under Pressure Piping (BOS Clause 4.1.9.3), any weld repair exceeding 25 mm in depth or 20% of section thickness (whichever is less) must be examined using which NDT method(s)?',
    optsEn: [
      'Visual Testing (VT) only',
      'Radiographic Testing (RT) AND Magnetic Particle (MT) or Liquid Penetrant (PT) on finished surface (after PWHT)',
      'Ultrasonic Testing (UT) only',
      'Liquid Penetrant (PT) prior to repair welding only'
    ],
    expEn: 'Clause 4.1.9.3: Repairs deeper than min(25 mm, 20% t) require RT plus final-surface MT or PT performed after PWHT.'
  },
  B13: {
    qEn: 'Per BOS Table 11, radiography (RT) may substitute for guided-bend tests in welder qualification for which processes (on material ≥ 2 mm)?',
    optsEn: [
      'GMAW-S and SAW only',
      'SMAW, GTAW, GMAW (except short-circuiting mode GMAW-S), and FCAW',
      'All processes including thin pipe < 2 mm',
      'RT may never substitute for bend testing'
    ],
    expEn: 'Footnote (a) of BOS Table 11 permits RT substitution for bend testing on SMAW, GTAW, GMAW (excluding GMAW-S), and FCAW.'
  },
  B14: {
    qEn: 'A structural drawing calls for an intermittent fillet weld with minimum length 75 mm and maximum pitch 75 mm. Actual measurements are 74.2 mm length and 75.8 mm pitch. Per BOS Cl. 1.3.2 & 2.4.1, what is the result?',
    optsEn: [
      'Both length and pitch fail',
      'Both PASS (integer tolerance for 25–150 mm is ±1.5 mm: 73.5 ≤ 74.2 and 75.8 ≤ 76.5)',
      'Length passes, pitch fails',
      'Length fails, pitch passes'
    ],
    expEn: 'Clause 2.4.1 cites 74.2 mm and 75.8 mm verbatim as passing a 75 mm requirement under the ±1.5 mm tolerance of Clause 1.3.2.'
  },
  B15: {
    qEn: 'Under BOS Clause 2.2.1.1, thermal-cut groove surface roughness for semiautomatic welding must meet which limit on the AWS C4.1-77 replica gauge?',
    optsEn: [
      'Not rougher than Sample 1; gouges ≤ 3 mm',
      'Not rougher than Sample 3; no gouges deeper than 1.5 mm',
      'Not rougher than Sample 4; zero gouges permitted',
      'Not rougher than Sample 2; gouges ≤ 1.5 mm'
    ],
    expEn: 'On AWS C4.1-77, Sample 1 is coarsest and Sample 4 smoothest. Manual/semiautomatic processes allow ≤ Sample 3 with gouges ≤ 1.5 mm.'
  },

  // ==================== AWS CWI PART C / API 1104 (C1–C20) ====================
  C1: {
    qVi: '[Câu mẫu AWS Part C — API 1104] Thay đổi nào trong quy trình hàn bán tự động dùng dây E71T-1 yêu cầu phải lập và thử nghiệm chứng nhận lại WPS?',
    optsVi: [
      'Thay đổi kiểu rãnh hàn từ vát đơn (single bevel) sang chữ V (V groove)',
      'Thay đổi thời gian nghỉ tối thiểu giữa các lớp hàn',
      'Thay đổi lưu lượng khí bảo vệ vượt quá 15%',
      'Tăng nhiệt độ gia nhiệt trước (preheat) quy định'
    ],
    expVi: 'Bảng 1 mục 5.4.2.3 b): Thay đổi lớn về kiểu liên kết (single-bevel sang V-groove) là biến thiết yếu. Lưu lượng khí chỉ kích hoạt khi giảm > 20%; preheat chỉ khi giảm.',
    qEn: '[Official AWS Part C — API 1104 Sample] Which of the following welding procedure changes requires requalification testing for semiautomatic welding with E71T-1 electrode?',
    optsEn: [
      'A change from a single bevel to a V groove',
      'A change in the minimum time between passes',
      'A change in shielding gas flow rate over 15%',
      'An increase in the specified preheat temperature'
    ],
    expEn: 'Table 1 item 5.4.2.3 b): A major change in joint design (single-bevel to V-groove) is essential. Gas flow applies when decreased > 20%; preheat applies only when reduced.'
  },
  C2: {
    qEn: 'What distinguishes Category I from Category II in Table 1 (Essential Variables) of API 1104 22nd Edition?',
    optsEn: [
      'Shop fabrication vs field pipeline welding',
      'Category I applies when NO hardness/toughness testing is specified; Category II applies when the Company specifies hardness and/or toughness requirements',
      'Pipe OD < 12 in. vs OD ≥ 12 in.',
      'SMAW vs GTAW processes'
    ],
    expEn: 'Category II adds stricter essential variables including thickness (±25%), heat input (±20%), interpass temperature rise > 100°F (55°C), and filler metal grade across all strengths.'
  },
  C3: {
    qEn: 'A Category I WPS is qualified on pipe of nominal wall thickness t = 0.500 in. (12.7 mm). What wall thickness range is qualified?',
    optsEn: [
      '0.500 in. to 1.000 in.',
      '0.154 in. (3.9 mm) to 1.000 in. (25.4 mm) [i.e., 0.154 in. to 2t]',
      '0.250 in. to unlimited',
      '0.375 in. to 0.625 in.'
    ],
    expEn: 'Table 1 item 5.4.2.2 b) ii: For 0.154 in. (3.9 mm) ≤ t ≤ 1.00 in. (25.4 mm), Category I qualifies 0.154 in. (3.9 mm) up to 2t.'
  },
  C4: {
    qEn: 'For a WPS qualification on pipe OD = 16 in. (406.4 mm) and wall thickness t = 0.625 in. (15.9 mm), how many Side Bend specimens and total specimens are required per API 1104 Table 3?',
    optsEn: [
      '4 Side Bends; 8 total specimens',
      '8 Side Bends; 16 total specimens (4 Tensile + 4 Nick Break + 8 Side Bend)',
      '4 Face Bends + 4 Root Bends; 16 total specimens',
      '2 Side Bends; 4 total specimens'
    ],
    expEn: 'For OD > 12.750 in. (323.9 mm) & t > 0.500 in. (12.7 mm), Table 3 mandates 4 Tensile, 4 Nick Break (optionally RT/UT), and 8 Side Bend specimens = 16 total.'
  },
  C5: {
    qEn: 'A welder completes Single Qualification using E6010 root pass and E7018 fill/cap. In production, electrodes change to E8010 root + E8018 fill/cap. Does the welder need to requalify?',
    optsEn: [
      'Yes, due to higher filler strength classification',
      'No, because under Table 4 (Welder Qualification), both E6010 & E8010 fall in Group WF-1, and both E7018 & E8018 fall in Group WF-2',
      'Yes, due to an F-Number change',
      'No, provided E7018 is used for the root pass'
    ],
    expEn: 'API 1104 22nd Edition separates Table 2 (WPS qualification) from Table 4 (WF-1 through WF-6 for Welder Qualification).'
  },
  C6: {
    qEn: 'To obtain Multiple Qualification under Section 6.3, which two test welds must the welder complete?',
    optsEn: [
      'One groove weld ≥ 4.5 in. and one fillet weld',
      'One fixed butt weld on pipe OD ≥ 6.625 in. (168.3 mm), t ≥ 0.250 in. (6.4 mm) PLUS one full-size branch-on-pipe weld OD ≥ 2.375 in. (60.3 mm), t ≥ 0.250 in.',
      'One 3G plate weld and one 2G pipe weld',
      'A single 6G test weld on OD ≥ 2.375 in.'
    ],
    expEn: 'Section 6.3.1 requires both tests (fixed butt weld without backing and equal-diameter branch connection) using the same process and Table 4 filler group.'
  },
  C7: {
    qEn: 'During visual examination of a welder qualification test (Section 6.4), what is the burn-through (BT) acceptance limit?',
    optsEn: [
      'Both butt welds and branch welds allow BT ≤ 6 mm',
      'Butt welds: NO burn-through permitted; Branch connections: BT ≤ 1/4 in. (6 mm) single and ≤ 1/2 in. (13 mm) aggregate in 12 in. (300 mm)',
      'Branch welds forbid BT; butt welds allow 6 mm',
      'Both forbid burn-through completely'
    ],
    expEn: 'Section 6.4 strictly separates them: butt welds prohibit all BT; branch connections permit ≤ 1/4 in. (6 mm) with ≤ 1/2 in. (13 mm) total in 12 in.'
  },
  C8: {
    qEn: 'When aligning two pipes of identical nominal OD and wall thickness per Section 7.2, maximum alignment offset at any point should not exceed?',
    optsEn: ['1/16 in. (1.6 mm)', '1/8 in. (3 mm)', '1/4 in. (6 mm)', '3/32 in. (2.4 mm)'],
    expEn: 'Section 7.2: offset should not exceed 1/8 in. (3 mm) provided pipe dimensional tolerances are distributed around circumference; hinge tacks are prohibited.'
  },
  C9: {
    qEn: 'What minimum working clearance around an above-ground pipe weld should be maintained during production welding per Section 7.6?',
    optsEn: ['12 in. (300 mm)', '16 in. (400 mm)', '18 in. (450 mm)', '24 in. (600 mm)'],
    expEn: 'Section 7.6 specifies at least 16 in. (400 mm) clear working space around above-ground pipe welds.'
  },
  C10: {
    qEn: 'Under API 1104 22nd Edition Section 10.2.1, which repair cases MANDATORILY require prior Company authorization?',
    optsEn: [
      'Only cold grinding without re-welding',
      'Crack repairs, back weld repairs, double repairs, and weld repairs on pipe OD < 2.375 in. (60.3 mm)',
      'Double repairs only',
      'All repairs on 24 in. diameter pipe'
    ],
    expEn: 'Section 10.2.1 enumerates four cases requiring Company authorization: (a) crack repair, (b) back weld repair, (c) double repair, (d) pipe OD < 2.375 in. (60.3 mm).'
  },
  C11: {
    qEn: 'When must a weld containing a crack defect be completely cut out per Section 10.2.3?',
    optsEn: [
      'Any crack longer than 25 mm',
      'Single or aggregate crack length exceeds 8% of weld length, OR a crack re-occurs after a repair (double repair of cracks prohibited)',
      'Only when cracks appear in the root pass',
      'Any 2 mm crater crack confined within weld cap reinforcement'
    ],
    expEn: 'Crater/star cracks wholly within cap reinforcement may be removed by grinding without repair procedure; cracks > 8% or post-repair re-cracking require cutout.'
  },
  C12: {
    qEn: 'What is the minimum length of a deposited weld metal repair area measured at the bottom of the excavation (Section 10.2.6.2)?',
    optsEn: ['1 in. (25 mm)', 'At least 2 in. (50 mm)', '4 in. (100 mm)', '8 in. (203 mm)'],
    expEn: '10.2.6.2 mandates a minimum 2 in. (50 mm) length for production repairs (8 in. / 203 mm applies to repair procedure qualification test welds in 10.3.5).'
  },
  C13: {
    qEn: 'What are the near-vision requirements (Sec 8.4.3.1) and recertification interval (Sec 8.4.2) for NDT personnel versus non-NDT visual inspectors?',
    optsEn: [
      'Both require Jaeger J1 and recertification every 3 years',
      'NDT personnel: Jaeger No. 1 (≥ 12 in./300 mm) and recertification at least every 5 years; Non-NDT Visual Inspector: Jaeger No. 2 (≥ 12 in./300 mm)',
      'NDT: Jaeger J2; Non-NDT visual inspector: Jaeger J1',
      'NDT recertification every 9 years'
    ],
    expEn: 'Section 8.4.2 sets maximum 5-year NDT recertification intervals; Section 8.4.3.1 specifies Jaeger No. 1 (NDT) vs Jaeger No. 2 (non-NDT visual personnel).'
  },
  C14: {
    qEn: 'On RT film for pipe OD ≥ 2.375 in. (60.3 mm), when are parallel elongated slag lines (wagon tracks) evaluated as two separate indications?',
    optsEn: [
      'When each line exceeds 25 mm in length',
      'When the width of EITHER slag line exceeds 1/32 in. (0.8 mm)',
      'When aggregate length exceeds 13 mm',
      'Always counted as two separate indications'
    ],
    expEn: 'Section 9.3.8.2 b): Wagon tracks are counted as one indication unless the width of either line exceeds 1/32 in. (0.8 mm).'
  },
  C15: {
    qEn: 'On RT film, internal concavity (IC) measures 75 mm long with film density not darker than the thinner adjacent base metal. How is it evaluated under Section 9.3.6?',
    optsEn: [
      'Reject because length exceeds 50 mm',
      'Reject because length exceeds 8% of circumference',
      'Acceptable at any length provided radiographic density does not exceed that of the thinner adjacent base metal',
      'Evaluate using Burn-Through (BT) limits'
    ],
    expEn: 'Section 9.3.6 accepts IC of any length on RT when density ≤ thinner adjacent parent metal (note visual Section 9.8 rejects IC deeper than cap height).'
  },
  C16: {
    qEn: 'On radiographic film (Section 9.3.10), when is a crater crack or star crack classified as a rejectable defect?',
    optsEn: ['0 mm (rejected at any size)', 'Exceeding 5/32 in. (4 mm)', 'Exceeding 1/8 in. (3 mm)', 'Exceeding 1/4 in. (6 mm)'],
    expEn: 'All cracks other than crater/star cracks are rejected regardless of size; crater or star cracks are rejectable only when exceeding 5/32 in. (4 mm).'
  },
  C17: {
    qEn: 'Mechanical measurement shows external undercut depth 0.5 mm and length 45 mm (pipe wall 10 mm), whereas RT film indicates 55 mm length. Which Section 9.7.2 rule governs?',
    optsEn: [
      'RT film results always override mechanical measurements',
      'Mechanical measurements shall govern → per Table 8: depth 0.5 mm & length 45 ≤ 50 mm → Acceptable',
      'Must re-inspect using UT before deciding',
      'Automatic rejection due to conflicting readings'
    ],
    expEn: 'Section 9.7.2 explicitly states: "When both mechanical and radiographic measurements are available, the mechanical measurements shall govern."'
  },
  C18: {
    qEn: 'When performing single-wall panoramic internal radiography (SWE/SWV) on a 0.375 in. (9.5 mm) weld using ASTM E747 wire IQIs, how many IQIs and what essential wire diameter are required?',
    optsEn: [
      '1 IQI; 0.008 in. Set A wire',
      'Minimum 4 IQIs spaced evenly around circumference; essential wire 0.010 in. (0.25 mm) in Set A or B',
      '2 IQIs; 0.013 in. Set B wire',
      '4 IQIs; 0.016 in. Set B wire'
    ],
    expEn: 'Sec 11.1.6 a) requires at least 4 evenly spaced IQIs for SWE/SWV; Table 17 for > 0.250 to 0.375 in. requires 0.010 in. (0.25 mm) essential wire in Set A or B.'
  },
  C19: {
    qEn: 'After completing a weld repair involving deposited weld metal, what NDT coverage (Sec 10.6) and documentation (Sec 10.5) are required?',
    optsEn: [
      'Visual examination only; no records required',
      'Re-apply all original NDT across the entire repair plus at least 2 in. (50 mm) beyond each end; document all repairs in Company records',
      'MT/PT on repair plus 1 in. on each side',
      'Documentation required for double repairs only'
    ],
    expEn: 'Section 10.5 mandates repair documentation retained by Company; Section 10.6 requires NDT across the repair plus ≥ 2 in. (50 mm) on each side.'
  },
  C20: {
    qEn: 'What is the legal/code boundary distinguishing Repair (3.1.44) from Rework (3.1.48) in API 1104 22nd Edition?',
    optsEn: [
      'Rework is grinding only; Repair always requires welding',
      'Rework is correction of an imperfection before NDT or before weld acceptance/rejection; once evaluated as acceptable or unacceptable by VT/NDT, any correction is a Repair',
      'Rework requires Company authorization; Repair does not',
      'The two terms are identical'
    ],
    expEn: 'Note 3.1.48 clarifies: Once a weld has been evaluated as acceptable or unacceptable by VT and/or NDT, any subsequent correction constitutes a Repair.'
  },
  C21: {
    qEn: 'Per API 1104 22nd Edition Sec 5.4.2.8, which electrical parameter change constitutes an Essential Variable for BOTH Category I and Category II WPS qualifications?',
    optsEn: [
      'Change in polarity or waveform; whereas Heat Input changes exceeding ±20% trigger requalification specifically for Category II',
      'Changing welding cable insulation color',
      'Adjusting current by less than 2% within the PQR range',
      'Rotating the welder helper shift'
    ],
    expEn: 'API 1104 Sec 5.4.2.8 specifies polarity/waveform changes as essential variables for both Cat I & II, while Heat Input variance > ±20% requires requalification for Category II.'
  },
  C22: {
    qEn: 'Under API 1104 Table 3, how many mechanical test specimens are required for a WPS qualification pipe with OD > 323.9 mm (12.75 in.) and wall thickness t > 12.7 mm (0.500 in.)?',
    optsEn: [
      '16 specimens total: 4 Tensile, 4 Nick Break, and 8 Side Bends',
      '16 specimens total: 4 Tensile, 4 Nick Break, 4 Root Bends, and 4 Face Bends',
      '8 specimens total: 2 Tensile, 2 Nick Break, and 4 Root Bends',
      'Radiography only without mechanical testing'
    ],
    expEn: 'Table 3 replaces root/face bends with 8 side bends when t > 12.7 mm alongside 4 tensile and 4 nick break specimens (16 total) for OD > 323.9 mm.'
  },
  C23: {
    qEn: 'Per API 1104 Sec 7.2 & 7.6, what is the alignment offset limit between pipes of identical nominal OD/wall thickness, and what minimum above-ground working clearance around the weld is mandated?',
    optsEn: [
      'Alignment offset ≤ 3 mm (1/8 in.) with hinge tacks prohibited; minimum 400 mm (16 in.) clear working space around the pipe',
      'Up to 6 mm offset permitted if capped heavily',
      '100 mm clearance around pipe is sufficient',
      'Hinge tacking is mandatory on all pipeline joints'
    ],
    expEn: 'Sec 7.2 caps internal high-low alignment offset at ≤ 1/8 in. (3 mm) and forbids hinge tacks; Sec 7.6 requires ≥ 16 in. (400 mm) clearance around open welds.'
  },
  C24: {
    qEn: 'According to API 1104 Sec 8.4.2 & 8.4.3, what is the recertification frequency for NDT personnel and the difference in near-vision acuity standard between NDT and Non-NDT visual inspectors?',
    optsEn: [
      'NDT Level I/II/III personnel recertify at least every 5 years; NDT personnel require Jaeger No. 1 at ≥ 300 mm whereas Non-NDT visual inspectors require Jaeger No. 2 at ≥ 300 mm',
      'No recertification is ever needed after initial NDT certification',
      'Both groups only require Jaeger J6 at 1 meter',
      'NDT personnel recertify every 15 years'
    ],
    expEn: 'Sec 8.4.2 mandates NDT recertification at least every 5 years; Sec 8.4.3.1 specifies Jaeger J1 for NDT personnel vs Jaeger J2 for Non-NDT inspectors at ≥ 12 in. (300 mm).'
  },
  C25: {
    qEn: 'Under API 1104 Sec 9.3.10 & 9.8, what is the exception to crack rejection and when is visually measured Internal Concavity (IC) rejected?',
    optsEn: [
      'All cracks are rejected EXCEPT shallow crater/star cracks ≤ 4 mm (5/32 in.); visual IC is rejected if its measured depth exceeds the cap reinforcement height at the same location',
      'Crater cracks up to 12 mm are always accepted',
      'Visual IC is acceptable regardless of depth relative to cap height',
      'Radiography always overrides mechanical depth gauge readings for undercut'
    ],
    expEn: 'Sec 9.3.10 permits only shallow crater/star cracks ≤ 5/32 in. (4 mm); Sec 9.8 rejects visual IC deeper than external cap height at that location (and Sec 9.7.2 makes mechanical undercut gauges govern).'
  },
  C26: {
    qEn: 'Under API 1104 Sec 10.2.1 & 10.2.6.2, which four repair situations require prior Company Authorization and what is the minimum length of a repair groove at its base?',
    optsEn: [
      '(1) Crack repair, (2) Back weld repair, (3) Double repair, (4) Pipe OD < 60.3 mm (2.375 in.); minimum repair groove bottom length ≥ 50 mm (2 in.)',
      'Porosity repair on large pipes only; 10 mm minimum groove bottom',
      'Company Authorization is never required if the contractor signs off',
      'Repairs are strictly forbidden on all API 5L line pipe'
    ],
    expEn: 'Sec 10.2.1 mandates written Company Authorization before repairing cracks, back welds, previously repaired areas (double repair), or pipe OD < 2.375 in.; Sec 10.2.6.2 requires ≥ 2 in. (50 mm) repair groove base length.'
  },

  // ==================== CSWIP 3.1 (10) ====================
  C31_A1: {
    qEn: 'Per EN ISO 2553 System A, if a welding symbol has its dashed identification line BELOW the continuous reference line, on which side is the weld located?',
    optsEn: [
      'Arrow side',
      'Other side',
      'Symmetrical on both sides',
      'Weld all around circumference'
    ],
    expEn: 'In ISO 2553 System A, the continuous line always represents the Arrow side and the dashed identification line represents the Other side, regardless of position.'
  },
  C31_A2: {
    qEn: 'When SMAW (111) welds at 140 A, 24 V, and 180 mm/min travel speed (thermal efficiency factor k = 0.8 per BS EN 1011-1), what is the approximate Heat Input Q?',
    optsEn: ['0.65 kJ/mm', '0.90 kJ/mm', '1.12 kJ/mm', '1.40 kJ/mm'],
    expEn: 'Q = k × (U × I × 60) / (v × 1000) = 0.8 × (24 × 140 × 60) / (180 × 1000) = 0.896 ≈ 0.90 kJ/mm.'
  },
  C31_A3: {
    qEn: 'Which four conditions must exist simultaneously for Hydrogen-Induced Cold Cracking (HICC) in the HAZ of carbon-manganese steel?',
    optsEn: [
      'Diffusible hydrogen, tensile residual stress, susceptible brittle microstructure (Martensite), and weld temperature below ~150°C',
      'Lack of shielding gas, slow travel speed, high sulfur, and temperature > 600°C',
      'Low Carbon Equivalent (< 0.25%), rutile electrodes, multi-pass weld, and austenitic steel',
      'Slag inclusions, surface porosity, large-diameter electrode, and AC current'
    ],
    expEn: 'TWI/CSWIP 3.1 emphasizes 4 simultaneous HICC drivers: Hydrogen, tensile stress, sensitive martensitic HAZ, and low temperature (< ~150°C). Low-H drying and preheat mitigate them.'
  },
  C31_A4: {
    qEn: 'For TIG (141) welding of carbon steel and stainless steel, what are the standard polarity and shielding gas?',
    optsEn: [
      'DCEP with 100% CO2 gas',
      'DCEN (electrode negative) with 100% pure Argon',
      'Balanced AC with Ar + 20% CO2',
      'DCEN with Ar + 5% O2'
    ],
    expEn: 'TIG steel welding uses DCEN (~70% heat at the workpiece preserving the tungsten electrode) with pure inert Argon (CO2/O2 would oxidize tungsten).'
  },
  C31_A5: {
    qEn: 'Which power source characteristic is typically used for constant wire-feed processes such as SAW (121) or MIG/MAG (135)?',
    optsEn: [
      'Constant Current (CC — drooping characteristic)',
      'Constant Voltage (CV — flat characteristic enabling self-adjusting arc length)',
      'Ultra-high-frequency pulse transformer',
      'Resistance spot power supply'
    ],
    expEn: 'Constant-speed wire feed processes rely on Constant Voltage (CV) power sources to maintain a self-adjusting arc.'
  },
  C31_A6: {
    qEn: 'Which IIW Carbon Equivalent (CEV) formula evaluates weldability and preheat requirements for C-Mn steels?',
    optsEn: [
      'CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15',
      'CEV = C + Mn/20 + Si/30 + Cr/10',
      'CEV = Cr + Mo + 1.5 Si + 0.5 Nb',
      'CEV = C + 3.3(S + P)'
    ],
    expEn: 'IIW CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15; values exceeding 0.45% typically require preheating or low-hydrogen consumables.'
  },
  C31_A7: {
    qEn: 'Per ISO 3834 (Drive Folder 01), what are the three progressive quality requirement levels for fusion welding from most comprehensive to basic?',
    optsEn: [
      'ISO 3834-2 (Comprehensive), ISO 3834-3 (Standard), ISO 3834-4 (Elementary)',
      'ISO 3834-1 (Nuclear), ISO 3834-5 (Marine), ISO 3834-9 (Visual only)',
      'Only ISO 3834-1 applies to all fabrication shops',
      'ISO 3834-4 is stricter than ISO 3834-2'
    ],
    expEn: 'ISO 3834 Part 2 specifies Comprehensive quality controls (full traceability, ITP, calibration & PWHT), Part 3 Standard, and Part 4 Elementary.'
  },
  C31_A8: {
    qEn: 'Per Drive Folder 02 standards (ISO 15614-1 & ISO 9606-1), how do WPQR validity and Welder Qualification renewal differ?',
    optsEn: [
      'ISO 15614-1 qualifies the welding procedure WPQR (remains valid under active QMS); ISO 9606-1 qualifies individual welder skill and requires employer continuity confirmation every 6 months',
      'ISO 9606-1 is used to approve bridge WPSs',
      'ISO 15614-1 expires every 3 months without retesting',
      'Welders holding ISO 9606-1 automatically sign new WPQRs'
    ],
    expEn: 'ISO 15614-1 validates welding procedures via NDT and destructive tests; ISO 9606-1 validates welder dexterity and mandates 6-month continuity sign-off.'
  },
  C31_A9: {
    qEn: 'Vietnamese standard TCVN 7472:2005 (technically identical to ISO 5817 in Drive Folder 03) classifies weld imperfection acceptance thresholds into which levels?',
    optsEn: [
      'Three quality levels: D (Moderate), C (Intermediate), and B (Stringent — strictest)',
      'Five grades 1 through 5 per TCVN 4395',
      'Pass and Reject binary categories only',
      'Grades X, Y, Z based on electrode diameter'
    ],
    expEn: 'TCVN 7472:2005 / ISO 5817 define three progressively tighter acceptance tiers: D, C, and B.'
  },
  C31_A10: {
    qEn: 'Per IAEA TCS-13 and ISO 17637 (Drive Folder 04.1 VT), what geometric eye positioning and minimum viewing angle are required for Direct Visual Testing?',
    optsEn: [
      'Eye within ≤ 600 mm of the test surface at a viewing angle ≥ 30°',
      'Eye distance ≥ 1.5 m at an angle < 10°',
      'Inspect under 50 lx ambient dim lighting',
      'Remote camera only from 5 m away'
    ],
    expEn: 'ISO 17637 and IAEA TCS-13 stipulate viewing within 600 mm at ≥ 30° angle with 350–500 lx lighting.'
  },
  C31_B1: {
    qEn: 'Under EN ISO 17637 (Visual Testing of Fusion-Welded Joints), what are the minimum required and recommended surface illuminance levels?',
    optsEn: [
      'Minimum 160 lx, recommended 350 lx',
      'Minimum 350 lx, recommended ≥ 500 lx',
      'Minimum 1000 lx requiring UV lamp',
      'Minimum 50 lx in a darkened booth'
    ],
    expEn: 'EN ISO 17637 Clause 5 specifies ≥ 350 lx minimum illuminance, recommending 500 lx, with viewing distance ≤ 600 mm and angle ≥ 30°.'
  },
  C31_B2: {
    qEn: 'According to EN ISO 5817, fatigue-critical welds requiring the most stringent acceptance criteria fall under which Quality Level?',
    optsEn: ['Quality Level D (Moderate)', 'Quality Level C (Intermediate)', 'Quality Level B (Stringent)', 'Quality Level A (Critical)'],
    expEn: 'ISO 5817 defines three levels: B (Stringent), C (Intermediate), and D (Moderate). Quality Level A does not exist.'
  },
  C31_B3: {
    qEn: 'During macroscopic cross-section etching (Macro Examination per ISO 17639) of carbon steel welds, which reagent reveals run sequence, HAZ, and lack of fusion?',
    optsEn: ['5% saturated brine solution', 'Nital (2–10% Nitric Acid in Ethanol/Methanol)', '50% Hydrofluoric Acid (HF)', 'Soap leak-detection solution'],
    expEn: 'Macro etching of carbon steel uses Nital (5–10% HNO3 in alcohol) to clearly reveal weld beads, penetration, HAZ, slag, and cracks.'
  },
  C31_B4: {
    qEn: 'For a single-sided fillet weld with specified equal leg length z = 8 mm (no deep penetration credit), what is the minimum design throat thickness a?',
    optsEn: ['4.0 mm', '5.7 mm (0.7 × 8 mm)', '8.0 mm', '11.3 mm'],
    expEn: 'Theoretical design throat a = z × sin(45°) ≈ 0.707 × 8 = 5.66 ≈ 5.7 mm (conversely z ≈ 1.414 × a).'
  },
  C31_B5: {
    qEn: 'When logging imperfections per ISO 6520-1 (Drive Doc 03), what defect pairs do codes 2011/2017 and 401/402 represent respectively?',
    optsEn: [
      '2011/2017: Gas pore / Wormhole (Cavities); 401/402: Lack of fusion / Incomplete penetration',
      '2011/2017: Undercut; 401/402: Cold cracking',
      '2011/2017: Spatter; 401/402: Excessive weld metal',
      '2011/2017: Tungsten inclusion; 401/402: Linear misalignment'
    ],
    expEn: 'ISO 6520-1 designates Group 2 cavities (2011 gas pore, 2017 wormhole) and Group 4 lack of fusion (401) / incomplete penetration (402).'
  },
  C31_B6: {
    qEn: 'Under ISO 3452-1 & IAEA PT guidelines (Drive Folder 04.2), why should coarse grinding or heavy wire brushing be avoided before applying liquid penetrant on aluminum or stainless welds?',
    optsEn: [
      'Mechanical smearing or peening can close fine surface-breaking crack openings and block penetrant capillary entry',
      'Stainless steel loses its liquid wettability completely',
      'It increases developer brightness excessively',
      'It has no impact if sufficient dwell time is applied'
    ],
    expEn: 'Plastic metal smearing from heavy grinding/peening seals surface discontinuities shut, causing false-negative PT results.'
  },
  C31_B7: {
    qEn: 'Per NORSOK M-501 (§4.4 & §6.1, Drive PDF) when inspecting structural welds prior to offshore blasting/coating, what steel-to-dew-point ΔT, RH limit, and edge rounding (ISO 8501-3 P3) apply?',
    optsEn: [
      'Steel temperature ≥ 3°C above dew point (RH ≤ 85%); sharp edges and welds ground to ISO 8501-3 P3 (min radius R = 2 mm)',
      '0.5°C above dew point with raw 90° CNC flame-cut corners',
      'Up to 98% RH allowed with epoxy primers',
      'Post-blast soluble salt checks are never required'
    ],
    expEn: 'NORSOK M-501 §4.4 requires steel ≥ 3°C above dew point (RH ≤ 85%, > 0°C), and §6.1 requires ISO 8501-3 Grade P3 surface preparation with min R = 2 mm radius.'
  },
  C31_B8: {
    qEn: 'What is the correct 6-step execution sequence for Liquid Penetrant Testing (PT per ISO 3452-1 / Drive 04.2)?',
    optsEn: [
      'Pre-cleaning → Penetrant application & dwell → Excess penetrant removal → Developer application → Inspection & interpretation → Post-cleaning',
      'Developer → Penetrant → High-pressure wash → Immediate readout',
      'Penetrant → Surface grinding → Developer → Final release',
      'Acid pickling → Dry magnetic powder → UV light scan'
    ],
    expEn: 'ISO 3452-1 defines six sequential PT steps: Pre-clean → Penetration dwell → Excess removal → Develop → Inspect → Post-clean.'
  },

  // ==================== CSWIP 3.2 (8) ====================
  C32_A1: {
    qEn: 'When welding austenitic stainless steels (e.g., 304/316), why should weld metal maintain roughly 3–10 FN Delta Ferrite?',
    optsEn: [
      'To make the weld magnetic for easier MT inspection',
      'To prevent solidification (hot) cracking, as ferrite dissolves impurities like P and S better than austenite',
      'To harden the weld like wear-resistant Martensite',
      'To lower the arc melting temperature'
    ],
    expEn: 'Delta Ferrite (3–10 FN via WRC-1992) raises solubility for S/P and disrupts grain boundaries to suppress hot cracking; excess ferrite (>12–15 FN) risks embrittling Sigma phase at 550–850°C.'
  },
  C32_A2: {
    qEn: 'Weld decay (sensitization / intergranular corrosion) in the HAZ of 304 stainless steel occurs in which temperature range and how is it prevented?',
    optsEn: [
      '450–850°C due to Cr23C6 carbide precipitation at grain boundaries; prevented with Low-Carbon grades (304L ≤ 0.03% C) or Nb/Ti stabilization (347/321)',
      '100–200°C; prevented by 300°C preheat',
      '1200–1400°C; prevented by doubling Heat Input',
      'Occurs only when welding with pure Argon'
    ],
    expEn: 'Between 450–850°C, chromium combines with carbon at grain boundaries, depleting passive Cr (<12%). Using 304L/316L or Ti/Nb-stabilized grades eliminates sensitization.'
  },
  C32_A3: {
    qEn: 'In Charpy V-Notch impact testing (CVN — ISO 148-1), what parameters enable a Senior Inspector to evaluate the ductile-to-brittle transition?',
    optsEn: [
      'Ductile-to-Brittle Transition Temperature (DBTT) combined with absorbed energy (Joules) and percentage crystalline fracture',
      'Vickers HV10 hardness at the root pass',
      'Room-temperature Rp0.2 yield strength',
      'Percentage elongation A5'
    ],
    expEn: 'Multi-temperature CVN curves establish DBTT along with specified minimum absorbed energy (e.g., 27 J or 40 J) and lateral expansion.'
  },
  C32_A4: {
    qEn: 'Reheat cracking (Stress Relief Cracking) during PWHT most typically affects which alloy class and location?',
    optsEn: [
      'Creep-resistant Cr-Mo-V low-alloy steels in the coarse-grained HAZ due to intragranular carbide precipitation stiffening grain interiors',
      '5083 aluminum alloy at cap center',
      '4 mm mild Q235 carbon steel',
      'Pure copper welded by TIG'
    ],
    expEn: 'Cr-Mo-V steels (especially V > 0.1%) precipitate fine vanadium carbides inside coarse HAZ grains during 550–650°C PWHT, concentrating creep strain along weakened grain boundaries.'
  },
  C32_A5: {
    qEn: 'Under an ISO 3834-2 quality system (Drive Doc 01), who holds overall technical authority per ISO 14731 over contract review, subcontractor oversight, WPS approval, and fabrication monitoring?',
    optsEn: [
      'The Responsible Welding Coordinator (RWC)',
      'Site security shift supervisor only',
      'Newly qualified 1F tack welder',
      'General stationery inventory clerk'
    ],
    expEn: 'ISO 3834-2 requires appointing a competent RWC per ISO 14731 (typically IWE/IWT/IWS or Senior Welding Inspector matched to the structural scope).'
  },
  C32_A6: {
    qEn: 'Per NORSOK M-501 (§4.8, Drive PDF) at a dissimilar joint between coated carbon steel (CS) and uncoated stainless steel (SS), how far must the CS coating overlap onto SS, and are metallic zinc primers permitted on SS?',
    optsEn: [
      'Apply the CS coating system at least 50 mm past the weld onto the stainless steel; metallic zinc coatings are strictly PROHIBITED on stainless steel',
      'Stop coating 50 mm short of the CS weld toe',
      'Apply zinc ethyl silicate primer across the entire 316L stainless pipe',
      'No separation or overlap rules apply to dissimilar CS-SS welds'
    ],
    expEn: 'NORSOK M-501 §4.8 requires ≥ 50 mm overlap past the CS-to-SS weld onto SS to protect the galvanic boundary, while prohibiting zinc-based coatings on SS due to liquid-metal embrittlement risk.'
  },
  C32_A7: {
    qEn: 'When using Controlled Deposition Welding (CDW / Temper Bead) for SMAW pressure-vessel repairs in lieu of PWHT per API 510 §8.6.3 / ASME PCC-2 Art. 209, what hydrogen bakeout postheating applies?',
    optsEn: [
      'Without cooling below min preheat, raise to 260°C ± 30°C (500°F ± 50°F) for ≥ 2 hours to diffuse hydrogen — omissible if using H4 electrodes (e.g., E7018-H4)',
      'Quench immediately in cold water to refine grain size',
      'Hold all carbon steels at 900°C for 24 hours',
      'H8/H4 low-hydrogen consumables are unnecessary'
    ],
    expEn: 'API 510 §8.6.3 f)8) & ASME PCC-2 Art. 209 mandate immediate postheat hydrogen bakeout at 260°C ± 30°C for ≥ 2 h unless H4 electrodes are used, plus grinding the final temper-bead layer flush.'
  },
  C32_B1: {
    qEn: 'What are the three quality requirement levels specified by EN ISO 3834 (Parts 2, 3, and 4) for fusion welding of metallic materials?',
    optsEn: [
      'Part 2: Comprehensive, Part 3: Standard, Part 4: Elementary quality requirements',
      'Part 2: Nuclear Class 1, Part 3: Offshore, Part 4: Pipeline',
      'Part 2: VT only, Part 3: RT only, Part 4: UT only',
      'Part 2: Manual, Part 3: Automatic, Part 4: Robotic'
    ],
    expEn: 'ISO 3834 specifies Comprehensive (3834-2), Standard (3834-3), and Elementary (3834-4) quality systems.'
  },
  C32_B2: {
    qEn: 'In industrial radiography (RT — ISO 17636-1 Class B), how is Geometric Unsharpness (Ug) governed?',
    optsEn: [
      'Ug = (f × d) / D — Directly proportional to focal spot size (f) & object-to-film distance (d), inversely proportional to source-to-object distance (D)',
      'Ug depends solely on film processing speed',
      'Ug increases when exposure time is shortened',
      'Ug depends strictly on darkroom temperature'
    ],
    expEn: 'Ug = f·b / a; smaller focal spot f, minimal specimen-film gap, and adequate Source-to-Film Distance (SFD) sharpen radiographic images.'
  },
  C32_B3: {
    qEn: 'Per EN ISO 15614-1 Level 2, when a multi-run butt weld WPQR uses process 135 (MAG) at test plate thickness t = 20 mm, what base metal thickness range is qualified?',
    optsEn: [
      'From 0.5t (10 mm) to 2t (40 mm)',
      'Exactly 20 mm only',
      'From 3 mm to 40 mm',
      'From 10 mm to 20 mm'
    ],
    expEn: 'ISO 15614-1 Table 5 specifies a qualified range of 0.5t to 2t (10–40 mm for t = 20 mm) for multi-run butt welds when 12 mm ≤ t ≤ 100 mm.'
  },
  C32_B4: {
    qEn: 'What distinguishes the core duties of a CSWIP 3.2 Senior Welding Inspector reviewing a subcontractor ITP compared to a CSWIP 3.1 Inspector?',
    optsEn: [
      'Assigning Hold (H) & Witness (W) points, auditing ISO 3834/WPQR compliance, and resolving complex NDT dispositions and NCRs',
      'Measuring painted fillet welds with a gauge only',
      'Manually weld-repairing every defective joint',
      'Counting daily electrode consumption only'
    ],
    expEn: 'CSWIP 3.2 carries senior authority over inspection plans (ITP), WPS/WPQR approval review, supervision of 3.1/NDT staff, and NCR disposition.'
  },
  C32_B5: {
    qEn: 'Under ISO 9712:2021 (§6.3 & §8.3.4, Drive PDF), what authority distinguishes Level 3 NDT personnel from Level 2, and what passing score is required across Level 3 exam items (A–F)?',
    optsEn: [
      'Level 3 validates NDT procedures/instructions and assists setting acceptance criteria where missing; candidates must score ≥ 70% in EVERY part A through F',
      'Level 3 grades Level 1 practicals only with a 50% average pass mark',
      'Only Part D requires 70%; Parts E and F are optional',
      'Level 2 personnel independently validate Level 3 procedures'
    ],
    expEn: 'ISO 9712:2021 §6.3.2 & §8.3.4 empower Level 3 to review/validate NDT procedures and mandate ≥ 70% minimum score on each item A, B, C, D, E, and F.'
  },
  C32_B6: {
    qEn: 'Which statement accurately reflects ISO 9712:2021 rules on examiner impartiality (§5.8.2), 5-year renewal (§10), and 10-year recertification (§11)?',
    optsEn: [
      'Examiners cannot examine candidates they trained for 2 years post-training; max validity is 5 years (renew via 100-pt Structured Credit System or 50% practical exam) with full recertification every 10 years',
      'Instructors may certify their own trainees immediately the next day',
      'Certificates last 9 years with zero annual eye test requirements',
      'A 6-month work break causes permanent withdrawal'
    ],
    expEn: 'ISO 9712:2021 enforces a 2-year examiner restriction on former trainees (§5.8.2), 5-year max validity (§9.3.1), renewal via 100-point credits or 50% practical (§10), and 10-year recertification (§11).'
  },
  C32_B7: {
    qEn: 'When auditing an RT procedure per IAEA TECDOC-628 / ISO 17636 with fixed focal spot F = 2.0 mm and specimen thickness t = 20 mm, how should source-to-object distance D₀ be adjusted if geometric unsharpness Ug is too high?',
    optsEn: [
      'Increase source-to-object distance D₀ because Ug = (F × t) / D₀ decreases inversely as D₀ increases',
      'Move the radiation source closer to sharpen film edges',
      'Keep D₀ unchanged and double exposure time',
      'Place the IQI 50 mm farther from the film'
    ],
    expEn: 'Since Ug = (F × t) / D₀, reducing focal spot size F, keeping the film tightly against the weld, or increasing source-to-object distance D₀ lowers geometric unsharpness.'
  },

  // ==================== API 510 / 570 / 653 (6) ====================
  API_A1: {
    qEn: 'An API 510 pressure vessel measures t_actual = 14.0 mm, required minimum t_min = 10.0 mm, with long-term corrosion rate CR = 0.5 mm/year. What is the Remaining Life?',
    optsEn: ['4 years', '8 years', '10 years', '20 years'],
    expEn: 'Remaining Life = (14.0 − 10.0) / 0.5 = 8.0 years. Next thickness inspection interval per API 510 cannot exceed min(Remaining Life / 2, 10 years) = 4 years.'
  },
  API_A2: {
    qEn: 'According to API RP 571, Corrosion Under Insulation (CUI) on carbon steel piping and vessels is most severe within which operating temperature range?',
    optsEn: [
      'From −12°C to 175°C (10°F to 350°F), peaking near 60–120°C',
      'Above 600°C',
      'Below −50°C only',
      'From 350°C to 500°C'
    ],
    expEn: 'API 571 Sec 4.3.3.2 states carbon steel CUI is active between −12°C and 175°C where trapped moisture cannot evaporate rapidly.'
  },
  API_A3: {
    qEn: 'Under API 510 (for post-1999 ASME Sec VIII Div.1 vessels), what is the standard minimum hydrostatic test pressure after major repairs or alterations (prior to temperature adjustment)?',
    optsEn: ['1.0 × MAWP', '1.1 × MAWP', '1.3 × MAWP × (Stress_test / Stress_design)', '2.5 × MAWP'],
    expEn: 'ASME VIII Div.1 UG-99 & API 510 apply 1.3 × MAWP × (S_test / S_design) for vessels built to 1999 or later editions (pre-1999 may use 1.5×).'
  },
  API_A4: {
    qEn: 'Per API 570 piping classification, lines carrying toxic gases (high H2S), strong acids, or hydrogen capable of severe emergency consequences fall into which class and max external VT interval?',
    optsEn: [
      'Class 1 — Maximum 5 years external VT interval (5 years thickness interval)',
      'Class 2 — Maximum 10 years external interval',
      'Class 3 — Maximum 15 years external interval',
      'Class 4 — Inspect only upon active leakage'
    ],
    expEn: 'API 570 Table 6.1 assigns highest-consequence Class 1 lines a maximum 5-year external visual inspection interval and 5-year thickness measurement maximum.'
  },
  API_A5: {
    qEn: 'When inspecting aboveground crude oil storage tank bottoms under API 653, which NDT technique screens broadly for bottom-side soil corrosion pitting through carbon steel floor plates?',
    optsEn: [
      'Magnetic Flux Leakage (MFL) floor scan paired with UT thickness prove-up',
      'Top-surface Liquid Penetrant (PT) only',
      'Visual examination from tank roof only',
      'Cut-out tensile coupons'
    ],
    expEn: 'API 653 recommends MFL floor scanning to map underside corrosion indications across tank bottoms, followed by UT prove-up for precise pit depth.'
  },
  API_A6: {
    qEn: 'Which joint API/ASME code specifically governs Fitness-For-Service (FFS) assessments of pressurized equipment operating with flaws like local thinning, cracks, or distortion?',
    optsEn: ['API 579-1 / ASME FFS-1', 'API 1104 Sec 2', 'API 650 Appendix A', 'API RP 582'],
    expEn: 'API 579-1 / ASME FFS-1 provides Level 1, 2, and 3 Fitness-For-Service methodologies for corroded, pitted, or cracked pressure components.'
  },
  API_A7: {
    qEn: 'Under API 510 (11th Ed., §6.4 & §6.5.1.1) without RBI, if a pressure vessel has a calculated Remaining Life of 3 years (< 4 years), what are maximum external and internal/thickness inspection intervals?',
    optsEn: [
      'External ≤ 5 years (or required internal/on-stream interval); Internal / thickness interval may equal full Remaining Life up to a 2-year maximum (2 years here)',
      'Internal interval extends to 10 years regardless of < 4 yr remaining life',
      'External 10 years and Internal 15 years',
      'No thickness monitoring is required for general thinning'
    ],
    expEn: 'API 510:2022 §6.5.1.1 limits internal/thickness intervals to min(1/2 Remaining Life, 10 yrs), or full Remaining Life capped at 2 years whenever Remaining Life < 4 years.'
  },
  API_A8: {
    qEn: 'Under API 510:2022 §6.5.2.1 b), when substituting an on-stream inspection for an internal inspection on an enterable vessel, which prerequisite CANNOT be violated?',
    optsEn: [
      'General corrosion rate < 0.125 mm/yr (0.005 in./yr), remaining life > 10 yrs, ≥ 5 yrs similar service history, no environmental cracking/hydrogen damage, and no nonintegrally bonded liners',
      'General corrosion rate < 1.5 mm/yr and remaining life ≥ 2 yrs',
      'Allowed for vessels prone to SOHIC/HIC provided external insulation exists',
      'Depends solely on external paint color'
    ],
    expEn: 'API 510 §6.5.2.1 b) lists 7 mandatory prerequisites including CR < 0.125 mm/yr, remaining life > 10 yrs, ≥ 5 yrs history, no creep/environmental cracking/H2 damage, and no strip linings.'
  },
  API_A9: {
    qEn: 'Per API 510:2022 (§6.6.3 & §6.7.2), what are standard maximum Pressure-Relieving Device (PRD) testing intervals and the cap on a one-time Simplified Deferral?',
    optsEn: [
      'PRDs: 5 years typical process / 10 years clean nonfouling service (as-received pop-tested prior to cleaning); Simplified Deferral: max 10% of interval or 6 months whichever is less (never previously deferred)',
      'PRDs every 20 years with unlimited deferrals',
      'Simplified Deferral allows doubling (100%) any interval without inspector consent',
      'Always water-wash internal valve deposits prior to as-received pop testing'
    ],
    expEn: '§6.6.3 sets 5-yr/10-yr PRD limits and requires pre-cleaning as-received pop testing; §6.7.2 limits one-time Simplified Deferrals to ≤ min(10%, 6 months) with inspector and operations consent.'
  },
  API_A10: {
    qEn: 'Under API 510:2022 (§7.3.3 & §7.4.3), which wall thickness enters future MAWP calculations and when may widely scattered pits be ignored during inspection?',
    optsEn: [
      't = t_actual − 2(C_rate × I_internal); pits may be ignored if remaining wall > 1/2 t_required (> 1.6 mm), total pit area ≤ 45 cm² in a 20 cm circle, and pit diameter sum ≤ 5 cm along any 20 cm line',
      't = t_actual + C_rate × I_internal; ignore any pits under 50 mm wide',
      'Pitting rules apply solely to thin < 3 mm sheet shells',
      'MAWP uses nominal original thickness ignoring future corrosion'
    ],
    expEn: 'Equation (6) uses t = t_actual − 2(C_rate × I_internal) to cover two future half-intervals; §7.4.3 defines the three quantitative widely scattered pitting criteria.'
  },
  API_A11: {
    qEn: 'According to API 510:2022 (§8.1.4 & §8.2.2), above what carbon percentage is repair welding prohibited, and what spacing/corner rules govern fillet-welded patches?',
    optsEn: [
      'Steels with C > 0.35% shall not be welded; adjacent fillet patch toes must maintain separation d ≥ 4√(Rt) with min rounded corner radius R = 25 mm (1 in.)',
      'Welding is prohibited only above 2.0% C with sharp 90° patch corners',
      'Fillet patches may be stacked flush directly on top of previous patches',
      'Permanent flush insert plates require zero RT or UT'
    ],
    expEn: 'API 510 §8.1.4 prohibits welding C > 0.35% (>0.30% warrants preheat care); §8.2.2.3–4 mandates d ≥ 4√(Rt) separation, 25 mm min corner radius, and forbids overlapping fillet patches.'
  },
  API_A12: {
    qEn: 'Under API RP 580 (Drive PDF), how is Risk defined mathematically and when is inspection alone insufficient as the sole risk-mitigation tool?',
    optsEn: [
      'Risk = POF (Probability of Failure) × COF (Consequence of Failure); periodic inspection alone cannot manage instantaneous/event-driven failures like brittle fracture or high-cycle fatigue',
      'Risk = Operating Pressure + Nominal Thickness',
      'Increasing UT spot readings eliminates residual risk completely to zero',
      'RBI evaluates economic loss exclusively while ignoring toxic or flammable hazards'
    ],
    expEn: 'API RP 580 §4.1 & §5.5.3 state Risk = POF × COF and warn that brittle fracture, high-cycle fatigue, or nearing-retirement risks require IOW controls, redesign, or repair beyond inspection.'
  },
  API_A13: {
    qEn: 'Per ASME PCC-2 (Articles 2.6, 2.10 & 5.3, Drive PDF), how do Type A and Type B full-encirclement sleeves differ, and what two primary hazards govern In-Service Welding (ISW)?',
    optsEn: [
      'Type A is reinforcing-only for non-leaking defects (ends not welded); Type B is circumferentially welded for full pressure containment on leaks; ISW hazards are burn-through and hydrogen cracking',
      'Type A carries full internal pressure leaks while Type B is cosmetic',
      'ASME PCC-2 mandates full unit shutdown and hydrotest for every minor pipe repair',
      'Article 5.3 prohibits NDE in lieu of pressure testing under all circumstances'
    ],
    expEn: 'ASME PCC-2 Art. 2.6 differentiates Type A (reinforcing) vs Type B (pressure-containing sleeves); Art. 2.10 addresses burn-through & H2 cracking in ISW; Art. 5.3 outlines NDE in lieu of pressure testing.'
  },
  API_A14: {
    qEn: 'Under Vietnam National Standard TCVN 6008:2010 for Pressure Vessels (Drive Folder 05), what fabrication and acceptance checks must be completed before commissioning?',
    optsEn: [
      'Verified WPS/WPQ records, required NDT on longitudinal/circumferential seams (up to 100% RT/UT by vessel class/joint factor), and witnessed hydrostatic strength/tightness test',
      'Visual check only after final protective paint application',
      'Uncoordinated pneumatic air testing at 5× design pressure without safeguards',
      'TCVN 6008 applies solely to underground PVC drainpipes'
    ],
    expEn: 'TCVN 6008:2010 & QCVN 01:2008 mandate qualified welding procedures/welders, code-compliant RT/UT/MT/PT weld NDE, and witnessed hydrostatic pressure testing.'
  },

  // ==================== IIW IWI (8) ====================
  IWI_A1: {
    qEn: 'Under ISO 4063 welding process numerical codes commonly shown on IIW/ISO drawings and WPSs, what processes correspond to 111, 135, 141, and 121 respectively?',
    optsEn: [
      '111 = SMAW, 135 = MAG (GMAW active gas), 141 = TIG (GTAW), 121 = SAW (Submerged Arc)',
      '111 = TIG, 135 = SAW, 141 = SMAW, 121 = Oxyfuel',
      '111 = FCAW, 135 = PAW, 141 = EBW, 121 = LBW',
      '111 = Laser, 135 = SMAW, 141 = MAG, 121 = TIG'
    ],
    expEn: 'ISO 4063 assigns 111 (Manual Metal Arc / SMAW), 121 (SAW), 131 (MIG), 135 (MAG), 136 (FCAW-active), and 141 (TIG / GTAW).'
  },
  IWI_A2: {
    qEn: 'Per ISO 14731 and IIW IWI guidelines, how do the roles of Welding Coordinator (IWE/IWT/IWS) and International Welding Inspector (IWI) differ?',
    optsEn: [
      'The Coordinator manages technical welding activities and approves WPSs; the IWI performs independent monitoring and inspection verifying ITP compliance',
      'An IWI may unilaterally modify primary structural design drawings',
      'The two roles are strictly prohibited from communicating',
      'Coordinators handle material invoicing exclusively'
    ],
    expEn: 'ISO 14731 governs coordination engineering tasks, whereas the IWI carries out independent verification before, during, and after welding per the ITP.'
  },
  IWI_A3: {
    qEn: 'Under ISO 9606-1 Clause 9.3a, what is the maximum initial qualification validity period for a steel welder certificate, provided continuity is confirmed every 6 months?',
    optsEn: [
      '1 year',
      '3 years (with mandatory 6-month continuity sign-off)',
      '10 years without sign-offs',
      'Lifetime permanent validity'
    ],
    expEn: 'ISO 9606-1 Clause 9 requires 6-month employment confirmation; Option 9.3a expires after 3 years (9.3b lasts 2 years with NDT verification; 9.3c stays indefinite under ISO 3834).'
  },
  IWI_A4: {
    qEn: 'How can Lamellar Tearing under T-joints in thick rolled steel plates loaded in the through-thickness direction be prevented?',
    optsEn: [
      'Specify Z-quality steel plates (Z15/Z25/Z35 per EN 10164 with ultra-low sulfur ≤ 0.005%) combined with bevel design minimizing Z-axis shrinkage',
      'Select high-sulfur steel > 0.05% S for better machinability',
      'Apply thicker anti-corrosion primer prior to welding',
      'Weld cold using minimum amperage'
    ],
    expEn: 'Flat elongated MnS/silicate inclusions fail under through-thickness shrinkage; using Z25/Z35 tested plate and buttering/bevel orientation avoids tearing.'
  },
  IWI_A5: {
    qEn: 'Under ISO 9712:2021 (Table 1 & §7.4, Drive PDF), how frequently must NDT personnel verify near-vision acuity (Jaeger J1 / ISO 18490 at ≥ 30 cm) and color vision (Ishihara)?',
    optsEn: [
      'Near-vision acuity annually (every 12 months); color/grey-scale vision within the preceding 5 calendar years',
      'One-time check upon initial hiring only',
      'Near-vision check only every 10 years at recertification',
      'ISO 9712 excludes VT and PT methods'
    ],
    expEn: 'ISO 9712:2021 §7.4.2 mandates near-vision acuity annually, and §7.4.3 requires color vision verification within the past 5 years.'
  },
  IWI_A6: {
    qEn: 'Per AWS B5.1:2025 (Table 5.1) and IIW pre-welding inspection stages, which verifications must an inspector complete BEFORE root-pass arc strike?',
    optsEn: [
      'Base metal & filler compliance/storage, bevel/joint geometry fit-up, qualified welding equipment readiness, and valid welder WPQ status',
      'Wait until welding completes to measure fillet leg lengths only',
      'Verify NORSOK M-501 finish coat gloss exclusively',
      'Cut destructive tensile coupons out of production piping prior to fit-up'
    ],
    expEn: 'Pre-welding inspection per B5.1 Table 5.1 & IIW IWI covers material/consumable traceability, edge preparation/fit-up, equipment validation, and active WPQ continuity.'
  },
  IWI_A7: {
    qEn: 'Which item does NOT belong inside the technical quality requirements of ISO 3834-2 (Drive Doc 01)?',
    optsEn: [
      'Tracking daily stock market prices of client companies',
      'Equipment calibration, base/filler metal traceability, PWHT chart retention, and NCR resolution',
      'Welding and NDT personnel qualification and WPQR validation',
      'Technical contract and design requirement review prior to fabrication'
    ],
    expEn: 'ISO 3834-2 covers technical fabrication controls from contract/design review and subcontractor qualification through equipment calibration, traceability, and PWHT records.'
  },
  IWI_B1: {
    qEn: 'In an Inspection and Test Plan (ITP), what is the contractual difference between a Hold Point (H) and a Witness Point (W)?',
    optsEn: [
      'Hold Point: Mandatory stop requiring inspector verification and sign-off before proceeding; Witness Point: Advance notice required to attend, work may proceed if notified party is absent',
      'Witness Point is stricter than Hold Point',
      'Both points may be bypassed freely during tight schedules',
      'Hold Points apply only after final painting'
    ],
    expEn: 'International QA/QC practice defines a Hold Point as a mandatory stop gate that cannot be passed without formal release.'
  },
  IWI_B2: {
    qEn: 'According to EN ISO 17635 Table A.1, if visual inspection requires Quality Level B per ISO 5817, what acceptance level applies to Magnetic Particle Testing (MT per ISO 23278)?',
    optsEn: ['Level 1 (2X)', 'Level 2X', 'Level 3', 'No correlation exists'],
    expEn: 'ISO 17635 Table A.1 maps ISO 5817 Level B to ISO 23278 (MT) Level 2X, ISO 23277 (PT) Level 2X, ISO 10675-1 (RT) Level 1, and ISO 11666 (UT) Level 2.'
  },
  IWI_B3: {
    qEn: 'Under consumable management guidelines (EN ISO 14344 / IWI), how must vacuum-sealed basic low-hydrogen electrodes (E7018) be handled on site once opened?',
    optsEn: [
      'Store in portable heated holding quivers (~100–150°C) or re-bake at ~300–350°C for 1–2 hours if exposure limits are exceeded',
      'Dip in water before striking to stabilize the arc',
      'Leave exposed outdoors overnight and weld normally',
      'Wipe lightly with an oily rag'
    ],
    expEn: 'Basic coverings absorb atmospheric moisture quickly, generating diffusible hydrogen; use heated quivers and strictly control re-baking cycles.'
  },
  IWI_B4: {
    qEn: 'According to EN ISO 17662, which calibrated instruments should an inspector use independently to validate actual welding parameters against machine displays?',
    optsEn: [
      'Calibrated clamp-on ammeter & voltmeter, stopwatch, and gas flowmeter (rotameter) measured directly at the torch nozzle',
      'Visual estimation from worn mechanical control dials',
      'Standard mechanical vernier caliper',
      'Smartphone camera'
    ],
    expEn: 'ISO 17662 requires independent validation using calibrated clamp meters and direct torch-cup gas flowmeters rather than cylinder regulator gauges alone.'
  },
  IWI_B5: {
    qEn: 'Per NORSOK M-501 Table 3 & §7.2–7.3 (Drive PDF), what is the maximum allowable soluble salt level (Bresle ISO 8502-6/9) after blasting, and how must stripe coats be applied?',
    optsEn: [
      'Maximum 20 mg/m² NaCl conductivity equivalent; brush-apply a stripe coat for EVERY coat onto welds, corners, edges, and spray-shadow areas',
      'Up to 200 mg/m² NaCl; stripe coat only once on final topcoat',
      'Roller application of the first primer coat is preferred',
      'Holiday (ISO 29601) and DFT (ISO 19840) checks are optional'
    ],
    expEn: 'NORSOK M-501 §6.3 & Table 3 limit soluble salts to 20 mg/m² NaCl, §7.2 bans rollers for first primer, and §7.3 mandates brush stripe coating for every coat alongside ISO 19840 DFT & ISO 29601 holiday checks.'
  },
  IWI_B6: {
    qEn: 'During Magnetic Particle Testing (MT) using a portable yoke (Drive Folder 04.3 / IAEA), how must the pole axis be oriented relative to expected cracks?',
    optsEn: [
      'Position poles PERPENDICULAR to expected crack direction (cutting magnetic flux lines at ~45°–90°) and inspect each area twice at 90° orthogonal orientations',
      'Always align poles parallel with the crack axis for peak flux leakage',
      'Test in one fixed direction only across all weld orientations',
      'Inspect non-magnetic 316L austenitic stainless steel pipe using an AC yoke'
    ],
    expEn: 'Flux runs between the poles; cracks must intersect flux lines cleanly (45°–90°) to create detectable leakage fields, requiring two orthogonal inspections per location.'
  },
  IWI_B7: {
    qEn: 'When qualifying full Joint Efficiency E = 1.0 on Category A longitudinal butt seams under TCVN 6008:2010 / ASME VIII (Drive Folder 05), what NDE extent is mandatory?',
    optsEn: [
      '100% full-length Radiography (or code-approved UT in lieu of RT) across Category A/B butt welds plus hydrotest verification',
      'Visual and soap-bubble check only after final painting',
      'A single spot radiograph per vessel regardless of length',
      'Omit tack-weld checks and internal cleaning prior to hydrotest'
    ],
    expEn: 'Both ASME VIII Div.1 (UW-12) and TCVN 6008 require Full 100% RT on Category A/B welds to earn joint efficiency E = 1.0 prior to hydrostatic pressure testing.'
  },

  // ==================== ASME SEC IX & NDT LEVEL II (8) ====================
  ASME_A1: {
    qEn: 'In ASME BPVC Section IX (QW-250), what is the core distinction between an Essential Variable and a Nonessential Variable on a WPS?',
    optsEn: [
      'Changing an Essential Variable REQUIRES qualifying a new PQR; changing a Nonessential Variable requires revising/re-issuing the WPS without PQR re-testing',
      'Both require full PQR requalification testing',
      'Nonessential Variables carry greater mechanical impact',
      'Essential Variables are omitted from the PQR'
    ],
    expEn: 'ASME IX QW-251.2: Essential Variables affect weld mechanical properties and trigger PQR requalification; Nonessential Variables (e.g., bevel angle, nominal root opening) require WPS revision only.'
  },
  ASME_A2: {
    qEn: 'Per ASME IX Table QW-451.1, a groove weld PQR coupon of thickness T = 16 mm (5/8 in.) passes mechanical testing. Without special process limits (e.g., GMAW-S), what maximum base metal thickness is qualified?',
    optsEn: ['16 mm (T)', '32 mm (2T)', '200 mm (8 in.)', '4.8 mm'],
    expEn: 'In Table QW-451.1 for 3/8" ≤ T < 3/4" (10–19 mm), the qualified base metal thickness range is 5 mm (3/16 in.) up to 2T = 32 mm.'
  },
  ASME_A3: {
    qEn: 'What do P-Number, F-Number, and A-Number classify respectively within ASME Section IX?',
    optsEn: [
      'P-No: Base metal grouping; F-No: Filler metal usability characteristics; A-No: Ferrous weld metal chemical analysis',
      'P-No: Welding position; F-No: Amperage range; A-No: Shielding gas',
      'P-No: Pressure rating; F-No: Vessel service life; A-No: Electrode diameter',
      'All three denote manufacturer trade names'
    ],
    expEn: 'P-Numbers group compatible base metals (e.g., P-1 carbon steel, P-8 austenitic stainless); F-Numbers group filler usability (e.g., F-4 E7018); A-Numbers classify deposited ferrous weld chemistry.'
  },
  ASME_A4: {
    qEn: 'When do Supplementary Essential Variables (such as elevated Heat Input or vertical-up 3G progression) become MANDATORY like Essential Variables in ASME IX?',
    optsEn: [
      'Whenever the referencing construction code (e.g., ASME VIII Div.1) requires Notch Toughness / Impact Testing',
      'For tack welds only',
      'For aluminum thinner than 2 mm only',
      'They are never mandatory for pressure vessels'
    ],
    expEn: 'ASME IX QW-251.2 makes Supplementary Essential Variables binding only when impact/notch-toughness testing applies; otherwise they act as Nonessential Variables.'
  },
  ASME_A5: {
    qEn: 'Per the ASME PCC-2 guide (pp. 11–16, Drive PDF), what is the scope of ASME PCC-2 regarding administrative Hold Points and classifying repairs as Temporary vs Permanent?',
    optsEn: [
      'PCC-2 provides technical repair/testing articles (Welded, Mechanical, Nonmetallic Composite, Examination) and intentionally leaves administrative Hold Points and temporary/permanent life determinations to in-service codes and owner-users',
      'PCC-2 prohibits nonmetallic composite pipe wraps completely',
      'PCC-2 applies exclusively to atmospheric potable water tanks',
      'PCC-2 prescribes rigid statutory inspection intervals for all jurisdictions'
    ],
    expEn: 'ASME PCC-2 Overview pp. 11–12 explicitly notes that administrative approvals/hold points and repair life classification rest with referencing in-service codes (API 510/570) and owner-operators.'
  },
  ASME_A6: {
    qEn: 'Under ASME B31.3 Chapter VI (Para 341.4, Drive Doc 05), how do minimum radiographic examination extents compare between Normal Fluid Service and Severe Cyclic Service?',
    optsEn: [
      'Normal Fluid Service: 100% VT plus ≥ 5% random RT/UT on girth/miter groove welds; Severe Cyclic Service: mandatory 100% RT (or UT)',
      '1% visual check suffices for both services',
      'Normal Service requires 100% RT whereas Severe Cyclic uses 5%',
      'ASME B31.3 forbids UT and MT methods'
    ],
    expEn: 'ASME B31.3 requires minimum 5% random circumferential weld RT/UT for Normal Service, 20% for Category M (per 341.4.3), and 100% RT/UT for Severe Cyclic Conditions.'
  },
  ASME_A7: {
    qEn: 'When using the Preheating Method (no impact testing) in lieu of PWHT per API 510 §8.6.2 / ASME PCC-2 Art. 209, what minimum preheat, max interpass, and heated band width apply for P-No. 1 & P-No. 3 steels?',
    optsEn: [
      'Maintain ≥ 150°C (300°F) preheat and ≤ 315°C (600°F) interpass across at least 100 mm (4 in.) or 4× thickness (whichever is greater) each side using SMAW/GMAW/GTAW',
      'Preheat to 50°C over a 10 mm band for all alloy steels',
      'Permitted on P-No. 8 and P-No. 15E with unlimited interpass temperature',
      'Applies without restricting welding process or Mn-Mo grades'
    ],
    expEn: 'API 510 §8.6.2 restricts the preheat PWHT alternative to P-No. 1 (Grp 1–3) & P-No. 3 (Grp 1–2 excl. Mn-Mo) with SMAW/GMAW/GTAW, maintaining 150°C min / 315°C max across max(100 mm, 4t) each side.'
  },
  ASME_B1: {
    qEn: 'Under ASME Section V Article 6 (Liquid Penetrant Testing — PT) on steel between 10–52°C, what are standard minimum Penetration Dwell and Developing Time requirements?',
    optsEn: [
      'Minimum 5–10 minutes penetrant dwell (up to 10–30 min per procedure) and at least 10 minutes developing time prior to final evaluation',
      'Only 5 seconds for each stage',
      '24 hours developing time before viewing',
      'Apply developer prior to spraying penetrant'
    ],
    expEn: 'ASME V Art. 6 Tables T-672 & T-675 specify procedure dwell minimums (commonly 5–10 min for welds) and 10–60 minutes developing time before final acceptance.'
  },
  ASME_B2: {
    qEn: 'According to ASME V Article 7, what minimum lifting power test weight must an AC electromagnetic yoke lift prior to MT inspection?',
    optsEn: [
      'At least 10 lb (4.5 kg) steel weight at the maximum pole spacing used',
      'At least 40 lb (18 kg)',
      'At least 0.5 kg',
      'AC yokes are exempt from lifting calibration'
    ],
    expEn: 'ASME V Art. 7 T-762 mandates 10 lb (4.5 kg) lifting capacity for AC electromagnetic yokes, compared to 40 lb (18.1 kg) for DC or permanent magnet yokes.'
  },
  ASME_B3: {
    qEn: 'On a weld radiograph conforming to ASME V Article 2, what does the hole-type Image Quality Indicator (IQI) sensitivity designation "2-2T" mean?',
    optsEn: [
      'The IQI shim outline (2% of specimen thickness) AND the 2T hole (diameter twice IQI thickness) are clearly resolved',
      'Exposed at 220 kV using double film',
      'Exactly two 2 mm pores exist in the weld',
      'Source placed exactly 2 feet from film'
    ],
    expEn: 'Standard 2-2T ASME radiographic sensitivity (Table T-276) requires resolving a 2% thick shim ("2") and its hole of diameter 2 × T ("2T").'
  },
  ASME_B4: {
    qEn: 'During shear-wave ultrasonic calibration on an IIW Type 1 block per ASME V Art. 4, which block features verify the Beam Index Point and refracted angle (e.g., 45°, 60°, 70°)?',
    optsEn: [
      'The R=100 mm curved radius (for beam exit index at 0) and the 50 mm Plexiglas-filled side-drilled hole (or small side-drilled hole with engraved angle scale)',
      'Brinell hardness test pad',
      '5 mm thick copper filter plate',
      '10× magnifier and UV blacklight'
    ],
    expEn: 'Peaking the echo from the concentric R=100 mm arc locates the exact beam index point, while maximizing the 50 mm/1.5 mm hole against the angle scale checks actual wedge refracted angle.'
  },
  ASME_B5: {
    qEn: 'According to ISO 9712:2021 (§6.1–6.2 & §8.2.5, Drive PDF), what is the key functional distinction between Level 1 and Level 2 certified NDT personnel?',
    optsEn: [
      'Level 1 sets up and performs tests strictly per written NDT instructions and CANNOT choose techniques or interpret results; Level 2 selects techniques, drafts Level 1 instructions, and interprets/reports per codes (≥ 70% pass)',
      'Level 1 writes all NDT procedures independently',
      'Level 2 is prohibited from performing hands-on field tests',
      'Both Level 1 and Level 2 share a 50% exam passing grade'
    ],
    expEn: 'ISO 9712:2021 §6.1.2 bars Level 1 from technique choice and interpretation; §6.2 delegates technique selection, written instructions, and result interpretation to Level 2 (passing threshold ≥ 70%).'
  },
  ASME_B6: {
    qEn: 'How does ISO 9712:2021 (§3.38 & §9.3.4, Drive PDF) define a "Significant Interruption" that triggers suspension of an NDT certificate?',
    optsEn: [
      'Absence or work change preventing certified NDT practice for a continuous period > 1 year OR multiple periods totaling > 2 years (excluding holidays/illness/training < 30 days)',
      'Taking a 10-day public holiday vacation',
      'Missing an optional weekend practice session',
      'Switching to a different ultrasonic flaw detector brand'
    ],
    expEn: 'ISO 9712:2021 §3.38 defines Significant Interruption as > 1 year continuous or > 2 years cumulative absence from practice within scope, causing suspension per §9.3.4.'
  },
  ASME_B7: {
    qEn: 'In industrial radiography (ASME Sec V Art. 2 & IAEA TCS-52 Drive 04.5), how does doubling the Source-to-Film Distance (SFD) affect exposure per the Inverse Square Law, and what H&D film density range is standard?',
    optsEn: [
      'Doubling SFD requires 4× exposure (I₁/I₂ = D₂²/D₁²); standard H&D film density is 1.8–4.0 (X-ray) or 2.0–4.0 (Gamma) with -15%/+30% variation across IQI body',
      'Lower density around 0.3 provides peak flaw contrast',
      'Doubling SFD requires only 2× exposure',
      'Densitometer calibration is omitted in ASME Sec V'
    ],
    expEn: 'Radiation intensity follows the inverse square law (4× time when SFD doubles); ASME V T-282 specifies 1.8–4.0 (X-ray) and 2.0–4.0 (Gamma) density with −15%/+30% IQI variance bounds.'
  },
  ASME_B8: {
    qEn: 'When performing angle-beam UT on a 20 mm butt-welded plate using a 60° shear-wave probe (IAEA TCS-67 Drive 04.4), what are the Full Skip Distance (2 × t × tan θ) and half-skip Sound Path to the bottom root?',
    optsEn: [
      'Full Skip ≈ 69.3 mm (2 × 20 × 1.732); Half-skip Sound Path = t / cos(60°) = 40.0 mm',
      'Full Skip = 20.0 mm; Sound Path = 10.0 mm',
      'Full Skip = 40.0 mm; Sound Path = 20.0 mm',
      'Full Skip = 100.0 mm; Sound Path = 80.0 mm'
    ],
    expEn: 'At θ = 60° (tan 60° ≈ 1.732, cos 60° = 0.5): Full Skip surface projection = 2 × 20 × 1.732 ≈ 69.3 mm, while bottom-root Sound Path = 20 / 0.5 = 40.0 mm.'
  }
};

export const PROGRAMS_EN = {
  AWS_CWI: {
    titleEn: 'AWS Certified Welding Inspector (CWI)',
    organizationEn: 'American Welding Society (AWS)',
    taglineEn: 'US-standard Welding Inspector certification — Full 3-part bank: Part A (11 BOK), Part B (BOS 2017 Metric + SVG gauges) & Part C (API 1104 22nd Ed.).',
    codebookLabelEn: 'API 1104 (22nd Ed., July 2021) & AWS B5.1',
    unitLabelEn: 'Metric (BOS 2017)',
    parts: {
      A: {
        titleEn: 'Part A — Welding Fundamentals',
        badgeEn: 'Closed-Book · Prometric CBT',
        descriptionEn: '20 randomized Qs from 28-Q pool (11 BOK + AWS QC1/B5.1:2025/D1.1:2025/ISO 6520-1) · Shuffled options.',
        officialBenchmarkEn: 'AWS QC1 Rule: 150 scored Qs / 135 min (~0.9 min/Q) · Calibrated 20-Q draw = 25 min'
      },
      B: {
        titleEn: 'Part B — Practical Inspection',
        badgeEn: 'Open-Book BOS 2017 Metric',
        descriptionEn: '15 practical SVG gauge & BOS 2017 Metric questions · Randomized question & A/B/C/D option order.',
        officialBenchmarkEn: 'AWS QC1 Rule: 40–46 practical Qs / 120 min (~2.6 min/Q) · Calibrated 15-Q draw = 40 min'
      },
      C: {
        titleEn: 'Part C — Codebook API 1104',
        badgeEn: 'Open-Book 22nd Ed. (2021)',
        descriptionEn: '20 randomized Qs from 26-Q API 1104 22nd Ed. pool · Bookmarks viewer (Ctrl+F disabled) & shuffled options.',
        officialBenchmarkEn: 'AWS QC1 Rule: 46–60 scored Qs / 135 min (~2.25 min/Q) · Calibrated 20-Q draw = 45 min'
      }
    }
  },
  CSWIP_3_1: {
    titleEn: 'CSWIP 3.1 Welding Inspector (Level 2)',
    organizationEn: 'TWI Certification Ltd. (UK / ISO Standards)',
    taglineEn: 'Level 2 UK/ISO Welding Inspector — Focus on EN ISO 2553 symbols, BS EN 1011 (Heat Input / CEV), ISO 5817 quality levels & ISO 17637/17639.',
    codebookLabelEn: 'BS EN ISO 5817 · ISO 17637 · EN 1011-2',
    unitLabelEn: 'SI Metric (TWI Scheme)',
    parts: {
      A: {
        titleEn: 'Part 1 — General Engineering & Welding Technology',
        badgeEn: 'Closed-Book · ISO 2553 & 3834',
        descriptionEn: '8 randomized Qs from 10-Q Drive pool: ISO 2553, Heat Input, CEV, HICC, ISO 3834 & TCVN 7472.',
        officialBenchmarkEn: 'TWI CSWIP 3.1 Rule: Theory Part 1 (80 Qs / 120 min = 1.5 min/Q) · Calibrated 8 Qs = 15 min'
      },
      B: {
        titleEn: 'Part 2 — Visual, Macro & ISO 5817 Assessment',
        badgeEn: 'Practice · ISO 5817 / NORSOK M-501',
        descriptionEn: '6 randomized Qs from 8-Q practical pool: 500 lx VT, Nital macro, ISO 6520-1, PT ISO 3452-1 & NORSOK M-501 P3.',
        officialBenchmarkEn: 'TWI CSWIP 3.1 Rule: Theory Part 2 (40 Qs / 90 min = 2.25 min/Q) · Calibrated 6 Qs = 15 min'
      }
    }
  },
  CSWIP_3_2: {
    titleEn: 'CSWIP 3.2 Senior Welding Inspector (Level 3)',
    organizationEn: 'TWI Certification Ltd. (Senior Inspector)',
    taglineEn: 'Level 3 Senior Welding Inspector — Advanced metallurgy (WRC-1992, hot/reheat cracking, sensitization), CVN fracture mechanics, ISO 3834 & NDT auditing.',
    codebookLabelEn: 'ISO 3834-2 · ISO 15614-1 · WRC-1992',
    unitLabelEn: 'SI Metric (Senior L3)',
    parts: {
      A: {
        titleEn: 'Part 1 — Advanced Metallurgy & Fracture Mechanics',
        badgeEn: 'Theory · WRC, ISO 14731 & CDW',
        descriptionEn: '6 randomized Qs from 7-Q senior pool: Delta Ferrite, Weld Decay, DBTT, Reheat Cracking, ISO 3834 RWC & CDW.',
        officialBenchmarkEn: 'TWI CSWIP 3.2 Rule: Part 1 Theory (30 Qs / 45 min = 1.5 min/Q) · Calibrated 6 Qs = 12 min'
      },
      B: {
        titleEn: 'Part 2 — Quality Management, WPQR & NDT Review',
        badgeEn: 'Senior Supervision · ISO 9712 & RT',
        descriptionEn: '6 randomized Qs from 7-Q management pool: ISO 3834, ISO 9712 Level 3 & 2-yr impartiality, Ug & ISO 15614-1.',
        officialBenchmarkEn: 'TWI CSWIP 3.2 Rule: Scenario (60 Qs / 150m) + NDT Reports (75m) · Calibrated 6 Qs = 15 min'
      }
    }
  },
  API: {
    titleEn: 'API 510 / 570 / 653 & API 1104 Suite',
    organizationEn: 'American Petroleum Institute (API ICP)',
    taglineEn: 'API inspection suite for pressure vessels, process piping & storage tanks (API 510/570/571/653) paired with API 1104 22nd Ed. pipeline welding.',
    codebookLabelEn: 'API 510 · API 570 · API 653 · API 1104 (22nd)',
    unitLabelEn: 'SI Metric & USC',
    parts: {
      A: {
        titleEn: 'Part A — API 510 / 570 / 653 / 580 & PCC-2 Integrity',
        badgeEn: 'In-Service, RBI & Repair',
        descriptionEn: '10 randomized Qs from 14-Q pool: Remaining Life, On-stream API 510:2022, API 580 RBI, ASME PCC-2 Type A/B & TCVN 6008.',
        officialBenchmarkEn: 'API 510 Rule: 140 scored Qs (110 Closed + 60 Open) / 6.5 hrs (~2.3 min/Q) · Calibrated 10 Qs = 25 min'
      },
      C: {
        titleEn: 'Part C — API 1104 22nd Ed. Pipeline Codebook',
        badgeEn: 'Open-Book Bookmarks (22nd Ed.)',
        descriptionEn: '20 randomized Qs from 26-Q API 1104 22nd Ed. pool: Cat I/II WPS, Sec 6 Welders, Sec 9 NDT/Table 8 & Sec 10.',
        officialBenchmarkEn: 'API 1104 Rule: 60 scored Qs / 135 min (~2.25 min/Q) · Calibrated 20 Qs = 45 min'
      }
    }
  },
  IWI: {
    titleEn: 'IIW International Welding Inspector (IWI-B / S / C)',
    organizationEn: 'International Institute of Welding (IIW)',
    taglineEn: 'IIW International Welding Inspector track — ISO 4063 process codes, ISO 14731 coordination, ISO 9606-1 welder validity, ITP & ISO 17635 NDT correlation.',
    codebookLabelEn: 'ISO 14731 · ISO 3834 · ISO 9606-1 · ISO 17635',
    unitLabelEn: 'SI Metric (IIW Guideline)',
    parts: {
      A: {
        titleEn: 'Module 1 — Materials, Processes & ISO 14731',
        badgeEn: 'ISO 4063 · ISO 9606-1 · B5.1:2025',
        descriptionEn: '6 randomized Qs from 7-Q pool: ISO 4063, ISO 14731 RWC, ISO 9606-1, ISO 9712 J1 vision & AWS B5.1 pre-weld.',
        officialBenchmarkEn: 'IIW IAB-041 Rule: WTE/WIE written papers 60–90 min (~2 min/Q) · Calibrated 6 Qs = 12 min'
      },
      B: {
        titleEn: 'Module 2 — Quality Control, ITP, Coating & NDT',
        badgeEn: 'ITP · ISO 17635 · NORSOK M-501',
        descriptionEn: '6 randomized Qs from 7-Q QA/QC pool: Hold vs Witness, ISO 17635, NORSOK M-501 salts/stripe coat, MT Yoke & TCVN 6008.',
        officialBenchmarkEn: 'IIW IWI-S Rule: Inspection / Application of Standards (ASE-S) ~90 min · Calibrated 6 Qs = 15 min'
      }
    }
  },
  ASME_NDT: {
    titleEn: 'ASME Section VIII / IX & NDT Level II Suite',
    organizationEn: 'ASME BPVC & ASNT SNT-TC-1A',
    taglineEn: 'ASME Section IX qualification rules (WPS/PQR, P/F/A-Numbers, QW-451) integrated with Level II NDT practice (PT, MT, RT 2-2T IQI, UT IIW).',
    codebookLabelEn: 'ASME BPVC Sec V & Sec IX · SNT-TC-1A',
    unitLabelEn: 'USC & SI Metric',
    parts: {
      A: {
        titleEn: 'Module IX — ASME IX, B31.3 & PCC-2 Qualifications',
        badgeEn: 'Sec IX · B31.3 · PCC-2 · Preheat',
        descriptionEn: '6 randomized Qs from 7-Q pool: P/F/A-No, QW-451 2T, B31.3 5%/100% RT, PCC-2 scope & 150°C preheat alternative.',
        officialBenchmarkEn: 'ISO 9712 §8.1.3 Rule: General exam 2 min/Q (40 Qs / 80 min) · Calibrated 6 Qs = 12 min'
      },
      B: {
        titleEn: 'Module V — ASME Sec V & ISO 9712 NDT Level II',
        badgeEn: 'PT · MT · RT 2-2T · UT Skip · ISO 9712',
        descriptionEn: '6 randomized Qs from 8-Q NDT pool: PT/MT/RT 2-2T & H&D, 60° UT Skip Distance & ISO 9712:2021 levels/interruptions.',
        officialBenchmarkEn: 'ISO 9712 §8.1.3 Rule: Specific exam 3 min/Q (20–30 Qs / 60–90 min) · Calibrated 6 Qs = 18 min'
      }
    }
  }
};

export const BOS_2017_BOOKMARKS_EN = {
  'bos-1': {
    titleEn: 'Foreword & 1.0 General Requirements (pp. 3–8)',
    summaryEn: 'Plastic replica rules, shall/should/may terminology, and default measurement tolerances.',
    contentEn: [
      '• Plastic Replicas: IGNORE casting pinholes, mold seams, squeezed-out glue, and plastic color variations.',
      '• Answer strictly per BOS 2017 printed contents (do not substitute external D1.1/API 1104 rules).',
      '• Default Clause 1.3 Tolerances (inapplicable to Annex IV & specific defect acceptance criteria):',
      '  - Decimals: X.X → ±0.3 mm | X.XX → ±0.13 mm',
      '  - Integers: 1 to <25 mm → ±0.8 mm | 25 to 150 mm → ±1.5 mm | >150 mm → ±3 mm'
    ]
  },
  'bos-2': {
    titleEn: '2.0 Structural Steel (Tables 1–3, pp. 9–13)',
    summaryEn: 'Edge preparation, C4.1-77 roughness, Table 1 visual acceptance, and Tables 2–3 weld profiles.',
    contentEn: [
      '• Bevel Roughness (2.2.1): Manual/Semiauto ≤ Sample 3 (gouges ≤ 1.5 mm); Mechanized/Auto ex. SAW ≤ Sample 4 (no gouges); SAW ≤ Sample 3.',
      '• Fillet Terminations (2.2.4): Static → hold back ≥ L or wrap 2L–4L; Cyclic → wrap 2L–4L mandatory.',
      '• Table 1 (5): ASTM A514, A517, A709 Gr 100/100W → final VT acceptance no sooner than 48 hrs after welding.',
      '• Table 1 (6) Undersized Fillet: L ≤ 5 mm (2 mm max); L = 6 mm (2.5 mm max); L ≥ 8 mm (3 mm max).',
      '• Table 1 (7) Undercut: Static (<25 mm: ≤0.8 mm; ≥25 mm: ≤2 mm) | Cyclic/Tubular (Primary transverse tensile: ≤0.25 mm; Others: ≤0.8 mm).',
      '• Table 3 Sched. A (Reinforcement) & B (Convexity): ≤8 / ≤25 mm: max 2 mm; >25–50 / >8–<25: max 3 mm; >50 / ≥25: max 5 mm.'
    ]
  },
  'bos-3': {
    titleEn: '3.0 Pipeline (Table 4 & Figs C–E, pp. 15–18)',
    summaryEn: '3 mm alignment, 3.1.9 repairs, IP, IPD, IF, BT, porosity, and Table 4 undercut criteria.',
    contentEn: [
      '• Pipe Offset (same thickness): ≤ 3 mm. Cap reinforcement ≤ 2 mm; width ≤ groove + 3 mm. No arc burns.',
      '• IP / IF: Single > 25 mm, or total > 25 mm per 300 mm, or > 8% weld length (if < 300 mm) → Reject.',
      '• IPD: Single > 50 mm, or aggregate > 75 mm per 300 mm → Reject.',
      '• BT (Burn-through): Max dimension > 6 mm, or total > 13 mm per 300 mm → Reject.',
      '• Porosity: Individual > 3 mm or > 25% thinner wall; Cover-pass cluster > 13 mm or > 13 mm/300 mm.',
      '• Table 4 Undercut (EU/IU): >0.8 mm or >12.5% t → Reject | >0.4–≤0.8 mm or >6–≤12.5% t (whichever is smaller) → max 50 mm/300 mm or 1/6 L | ≤0.4 mm or ≤6% t → Accept.'
    ]
  },
  'bos-4': {
    titleEn: '4.0 Pressure Piping (Table 5, pp. 19–20)',
    summaryEn: '2 mm internal offset, 4.1.9.3 repair NDT, and Table 5 reinforcement limits by temperature.',
    contentEn: [
      '• Internal Offset (4.1.1): ≤ 2 mm (taper transition ≤ 30° if exceeded). Arc strikes & weld spatter prohibited.',
      '• Weld Interruption (4.1.5): Deposit at least 10 mm or 25% of groove depth prior to controlled cooling.',
      '• Repair NDT (4.1.9.3): Depth > min(25 mm, 20% t) → mandatory RT + finished-surface MT or PT after PWHT.',
      '• Visual (4.2): Reject cracks, LOF, IP, linear > 5 mm, undercut > 0.8 mm, rounded > 5 mm or ≥4 pores spaced ≤ 2 mm.',
      '• Table 5 Reinforcement: (>400°C: 2–4 mm) | (175–400°C: ≤3 mm→2.5; >3–5→3; >5–13→4; >13–25→5; >25–50→6 mm).'
    ]
  },
  'bos-5': {
    titleEn: '5.0 & 6.0 Qualifications + Annexes I–X (pp. 21–60)',
    summaryEn: 'WPS/PQR (Tables 6–8), Welder Qualification (Tables 9–15), Bend criteria & Annex V formulas.',
    contentEn: [
      '• Cl. 5.2.1.1: M-5A to M-5A (no CVN) qualifies M-4, M-3, M-1 combinations (SMAW/GTAW/GMAW/FCAW).',
      '• Table 8: Preheat drop > 55°C = Q; Interpass rise > 55°C = T; F-No/A-No/gas change or short-circuit transfer shift = Q.',
      '• Table 9 (Pipe WPQ): OD <25→Size welded; 25–73→min 25 mm; >73→min 73 mm. t <19→2t; ≥19→Unlimited (GMAW-S max 1.1t).',
      '• Tables 11, 14 & 15: RT substitutes bend tests except GMAW-S; F-1..F-5 qualify self and lower; 6G qualifies All positions.',
      '• Annex IV: Bend edges ≤ 3 mm radius, flush reinforcement/backing, parallel grind marks.',
      '• Annex V: UTS (MPa) = Force (kN) / CSA (mm²) × 1000. Heat Input (kJ/mm) = (V × A × 0.06) / Travel Speed (mm/min).'
    ]
  }
};

export const API_1104_BOOKMARKS_EN = {
  'api-1-4': {
    titleEn: 'Sections 1–4: Scope, Terms & Definitions (PDF pp. 10–21)',
    contentEn: [
      '• Sec 1 Scope: Welding of carbon and low-alloy steel pipelines (new construction & in-service). USC and SI units used independently.',
      '• Sec 3.1.3 Back weld repair vs 3.1.2 Back weld.',
      '• Sec 3.1.44 Repair vs 3.1.48 Rework: Rework addresses imperfections prior to VT/NDT evaluation; post-evaluation correction is always a Repair.',
      '• Sec 3.1.54 Slag inclusion (ESI / ISI) | 3.1.55 Stacked defects | 3.1.67 Weld face.'
    ]
  },
  'api-5': {
    titleEn: 'Section 5: Procedure Qualification & Tables 1–3 (PDF pp. 22–40)',
    contentEn: [
      '• Sec 5.4 Table 1 (22nd Ed.): Category I (standard) vs Category II (hardness/toughness specified).',
      '  - Cat I Thickness (5.4.2.2 b): t < 3.9 mm → [t..2t]; 3.9–25.4 mm → [3.9 mm..2t]; >25.4 mm → [0.5t..Unlimited].',
      '  - Cat II Thickness (5.4.2.2 c): ±25% of qualified thickness.',
      '  - Shielding Gas (5.4.2.7): AWS A5.32 class change or >20% flow decrease below nominal → Requalify.',
      '  - Electrical (5.4.2.8): Polarity/waveform change = Cat I & II; Heat input change > ±20% = Cat II.',
      '  - Preheat / Interpass: Drop below PQR preheat = Cat I & II; Interpass > 260°C (500°F) = Cat I & II; >55°C rise above PQR = Cat II.',
      '• Table 2 Filler Groups: Group 1 (E6010/6011/7010-A1/P1); Group 2 (E8010-P1); Group 3 (E7018/8018); Group 5 (ER70S/80S); Group 7–8 (FCAW).',
      '• Table 3 Specimen Count: OD > 323.9 mm & t ≤ 12.7 mm → 4T + 4NB + 4RB + 4FB = 16; t > 12.7 mm → 4T + 4NB + 8SB = 16.'
    ]
  },
  'api-6': {
    titleEn: 'Section 6: Welder Qualification & Tables 4–7 (PDF pp. 41–51)',
    contentEn: [
      '• Table 4 Welder Filler Groups: WF-1 (Cellulosic EXX10/11); WF-2 (Low-H EXX15/16/18); WF-3 (Low-H Down E8045); WF-4 (GMAW/GTAW); WF-5 (OFW); WF-6 (FCAW).',
      '• Table 5 Thickness (Single Qual): <3.9 mm → [t..max(3.9,1.5t)]; 3.9–<19 mm → [3.9..max(19,1.5t)]; ≥19 mm → [19..Unlimited].',
      '• Sec 6.3 Multiple Qual: Fixed butt weld OD ≥ 6.625 in. (168.3 mm), t ≥ 0.250 in. (6.4 mm) + Equal-diameter branch OD ≥ 2.375 in. (60.3 mm), t ≥ 0.250 in.',
      '• Sec 6.4 Visual Examination: Butt welds forbid Burn-Through (BT); Branch allows BT ≤ 1/4 in. (6 mm), total ≤ 1/2 in. (13 mm) per 12 in. (300 mm).',
      '• Table 7 Specimens: ≤12.7 mm (4–8 total w/ Root/Face + Nick Break); >12.7 mm (4–8 total w/ Side Bend + Nick Break).'
    ]
  },
  'api-7-8': {
    titleEn: 'Sections 7 & 8: Production & Inspector Vision (PDF pp. 51–54)',
    contentEn: [
      '• Sec 7.2 Alignment: Identical pipe OD/wall offset ≤ 1/8 in. (3 mm). Hinge tacks prohibited.',
      '• Sec 7.3 Lineup Clamps: Release per WPS circumference percentage evenly around joint.',
      '• Sec 7.6 Working Clearance: At least 16 in. (400 mm) around above-ground welds.',
      '• Sec 8.4.2 Recertification: NDT personnel (Levels I, II, III) recertified at least every 5 years.',
      '• Sec 8.4.3.1 Near Vision: NDT personnel → Jaeger No. 1 at ≥ 12 in. (300 mm); Non-NDT Visual Inspector → Jaeger No. 2 at ≥ 12 in. (300 mm).'
    ]
  },
  'api-9': {
    titleEn: 'Section 9: NDT Acceptance & Table 8 Undercut (PDF pp. 54–65)',
    contentEn: [
      '• Sec 9.3.1 IP & 9.3.4 IF: Single > 1 in. (25 mm), total > 1 in./12 in. (25/300 mm), or > 8% L (if L < 300 mm).',
      '• Sec 9.3.2 IPD: Single > 2 in. (50 mm) or total > 3 in. (75 mm) per 12 in. (300 mm).',
      '• Sec 9.3.3 ICP & 9.3.5 IFD: ICP single/total > 2 in. (50 mm); IFD > 2 in. (50 mm) or > 8% L.',
      '• Sec 9.3.6 Internal Concavity (RT): Acceptable at any length if density ≤ thinner adjacent parent metal.',
      '• Sec 9.3.8.2 Slag (OD ≥ 60.3 mm): ESI > 50 mm long or > 1.6 mm wide (wagon tracks separate if > 0.8 mm wide); ISI > 13 mm/300 mm, > 3 mm wide, or >4 ISI max.',
      '• Sec 9.3.9.3 Hollow Bead (HB): Single > 25 mm, total > 50 mm/300 mm, or > 8% L.',
      '• Sec 9.3.10 Cracks: Reject all except crater/star cracks ≤ 5/32 in. (4 mm).',
      '• Sec 9.7.2 & Table 8 Undercut: Mechanical measurements govern over RT. (>0.8 mm or >12.5% t → Reject | >0.4–≤0.8 mm or >6–≤12.5% t → max 50 mm/300 mm or 1/6 L | ≤0.4 mm or ≤6% t → Accept).',
      '• Sec 9.8 Visual IC: Visually measured IC depth > cap height at same location → Reject.'
    ]
  },
  'api-10-12': {
    titleEn: 'Sections 10–12 & Annexes: Repair, IQI & ECA (PDF pp. 65–168)',
    contentEn: [
      '• Sec 10.2.1 Company Authorization required for: (a) Crack repair, (b) Back weld repair, (c) Double repair, (d) Pipe OD < 2.375 in. (60.3 mm).',
      '• Sec 10.2.3 Crack Cut-out: Cracks > 8% of weld length OR re-cracking after initial repair (no double crack repairs).',
      '• Sec 10.2.6.2 Minimum Repair Length: ≥ 2 in. (50 mm) at repair groove bottom.',
      '• Sec 10.5 & 10.6: Retain Company repair records; NDT entire repair + minimum 2 in. (50 mm) each side.',
      '• Sec 11.1.6 & Table 17 IQI: SWE/SWV min 4 IQIs spaced evenly; DWE/DWV min 1 source-side IQI. Thickness >6.4–9.5 mm → ASTM E747 0.010 in. (0.25 mm) wire Set A/B.',
      '• Sec 12 Mechanized Welding | Annex A (ECA Engineering Critical Assessment) | Annex B (In-service Welding).'
    ]
  }
};

export const SOURCE_PDF_EN = {
  'bos-2017-metric.pdf': {
    badgeEn: 'Official Open-Book · Metric (mm)',
    titleEn: '2017 AWS CWI Part B Book of Specifications (Metric)',
    pagesEn: '60 pages',
    descriptionEn: 'Official Metric Part B specification tolerance guide: Structural Steel (Tables 1–3), Pipeline (Table 4), Pressure Piping (Table 5), WPS/WPQ (Tables 6–15) & Annex V formulas.'
  },
  'api-1104-22nd.pdf': {
    badgeEn: 'Official Open-Book · 22nd Ed. (2021)',
    titleEn: 'API Standard 1104 — Welding of Pipelines and Related Facilities',
    pagesEn: '168 PDF pages',
    descriptionEn: 'Current 22nd Edition pipeline codebook for Prometric CBT (Bookmarks without Ctrl+F). Focus: Sec 5 Cat I/II, Sec 6 Welders, Sec 9 NDT/Table 8 & Sec 10 Repairs.'
  },
  'part-a-wit-2008.pdf': {
    badgeEn: 'Core Study Guide · Closed-Book',
    titleEn: 'AWS Welding Inspection Technology (Part A — WIT 2008)',
    pagesEn: 'AWS Source Textbook',
    descriptionEn: 'Foundational text for Part A (Closed-Book): 10 modules on Inspector Duties, A3.0 Terms, A2.4 Symbols, Arc Processes, Metallurgy, Discontinuities & NDT.'
  },
  'aws-qc1-2016.pdf': {
    badgeEn: 'Google Drive · CWI/CAWI/SCWI Standard',
    titleEn: 'AWS QC1:2016 — Specification for AWS Certification of Welding Inspectors',
    pagesEn: '32 pages',
    descriptionEn: 'Official SCWI/CWI/CAWI credential rules: Jaeger J2 acuity (≤ 1 yr), 60-day eye exam window, Split Exam scoring rules, Code of Ethics §11, and 9-year recertification (80 PDHs).'
  },
  'aws-b5-1-2025.pdf': {
    badgeEn: 'Google Drive · Latest 2025 Edition',
    titleEn: 'AWS B5.1:2025 — Specification for the Qualification of Welding Inspectors',
    pagesEn: '28 pages',
    descriptionEn: 'Inspector qualification hierarchy AWI/WI/SWI (Table 5.1), education substitution rules (5–15 yrs), vision requirements (§7.1), and exam blueprints (Tables 8.1–8.2).'
  },
  'aws-d1-1-2025.pdf': {
    badgeEn: 'Google Drive · 2025 Edition (25th Ed.)',
    titleEn: 'AWS D1.1/D1.1M:2025 — Structural Welding Code—Steel (Overview)',
    pagesEn: '26 pages',
    descriptionEn: '25th Edition updates for structural steel: AWS A5.36 removal, reorganized Clause 5 Prequalified WPSs & Clause 6 Qualification, expanded MT/PT inspection Clause 8, and Annex S.'
  },
  'iso-9712-2021.pdf': {
    badgeEn: 'Google Drive · NDT Qualification 2021',
    titleEn: 'ISO 9712:2021 — Non-Destructive Testing: Qualification & Certification',
    pagesEn: '52 pages',
    descriptionEn: 'Global NDT Level 1/2/3 framework covering 10 methods (Table 1): training days (Table 2), industrial experience (Table 3), annual J1 acuity (§7.4), 70% pass threshold, 5-yr renewal & 10-yr recert.'
  },
  'api-510-2022.pdf': {
    badgeEn: 'Google Drive · 11th Ed. (Oct 2022)',
    titleEn: 'API 510 — Pressure Vessel Inspection Code (11th Edition)',
    pagesEn: '83 pages',
    descriptionEn: 'In-service pressure vessel code: LT/ST corrosion rates, remaining life & half-life intervals (max 10 yrs), 10%/6-mo simplified deferral, patch formula d = 4√Rt, and CDW PWHT alternatives.'
  },
  'api-580-rbi.pdf': {
    badgeEn: 'Google Drive · Risk-Based Inspection',
    titleEn: 'API RP 580 — Risk-Based Inspection (RBI) Framework',
    pagesEn: '60 pages',
    descriptionEn: 'Risk = POF × COF methodology linking inspection plans to containment failure likelihood/consequence, qualitative vs quantitative QRA, and four core damage mechanisms.'
  },
  'asme-pcc-2.pdf': {
    badgeEn: 'Google Drive · Repair & Testing',
    titleEn: 'ASME PCC-2 — Repair of Pressure Equipment and Piping Guide',
    pagesEn: '53 pages',
    descriptionEn: 'Post-construction repair handbook: Type A reinforcing vs Type B pressure-containing sleeves (Art. 2.6), In-Service Welding (Art. 2.10), composite wraps (Part 4) & NDE in lieu of pressure test (Art. 5.3).'
  },
  'asme-b31-3.pdf': {
    badgeEn: 'Google Drive · Process Piping Reference',
    titleEn: 'ASME B31.3 — Process Piping Code Reference Edition',
    pagesEn: '554 pages (Scan)',
    descriptionEn: 'Process piping reference code from Drive: Normal vs Category D/M/Severe Cyclic fluid services, 5% random vs 100% radiography criteria, hardness checks, and hydro/pneumatic testing.'
  },
  'norsok-m501.pdf': {
    badgeEn: 'Google Drive · Offshore Surface Coating',
    titleEn: 'NORSOK Standard M-501 (Ed. 6) — Surface Preparation & Protective Coating',
    pagesEn: '32 pages',
    descriptionEn: 'Offshore coating standard: Sa 2½ blast cleaning & ISO 8501-3 P3 edge rounding (R ≥ 2 mm), RH ≤ 85% & steel ≥ 3°C above dew point, Bresle salt ≤ 20 mg/m², DFT ISO 19840 & Holiday ISO 29601.'
  }
};

export const DOC_MODULES_EN = {
  rules: {
    categoryEn: 'Rules & Scoring',
    titleEn: 'AWS CWI Exam Regulations & Scoring Scheme',
    summaryEn: '72% minimum passing score, round-down scoring rule, CWI/CAWI tiers, and renewal cycles.',
    sections: [
      {
        headingEn: '3-Part Exam Structure & Official Timing',
        itemsEn: [
          'Part A (Fundamentals — Closed-Book): 165 questions (150 scored) · 135 minutes. Non-programmable Prometric calculator only.',
          'Part B (Practical — Open-Book BOS 2017 Metric): 46 practical replica & gauge questions · 120 minutes.',
          'Part C (Codebook — API 1104 22nd Ed.): 65 questions (60 scored) · 135 minutes. Navigate via Bookmarks only (Ctrl+F disabled).'
        ]
      },
      {
        headingEn: 'Scoring Rules & Internal Qualification',
        itemsEn: [
          'Each part score is rounded down to the nearest whole percentage (Math.floor(Correct / Total × 100)).',
          'CWI Tier: Achieve ≥ 72% on EVERY part (A, B, C) with composite average ≥ 72%.',
          'CAWI Tier: Between 60% and 71% on any part (all parts ≥ 60% but not all ≥ 72%).',
          'Questions are randomly drawn from updated technical material pools and both question order and A/B/C/D options are shuffled per attempt.'
        ]
      }
    ]
  },
  'part-a': {
    categoryEn: 'Part A · Fundamentals',
    titleEn: '11-Topic BOK Quick Revision Guide (Closed-Book)',
    summaryEn: 'High-yield AWS A2.4 symbol rules, welding process characteristics, metallurgy & essential formulas.',
    sections: [
      {
        headingEn: 'Welding Symbols & Arc Processes (AWS A2.4)',
        itemsEn: [
          'Arrow/Other Side Rule: Symbols below reference line = Arrow side; above reference line = Other side; circle at bend = Weld All Around.',
          'Fillet Weld Leg Size: Dimension left of triangle is leg size unless "a" or parentheses specify effective throat; vertical leg ALWAYS faces left.',
          'GMAW-S (Short-Circuiting): Prone to Lack of Fusion (LOF) on thick sections if heat input is unverified; SAW excels at high deposition in flat (1G/1F) & horizontal fillet (2F).',
          'FCAW-G (gas-shielded CO2/Ar-CO2) vs FCAW-S (self-shielded outdoor use, sensitive to arc voltage & CTWD).'
        ]
      },
      {
        headingEn: 'Core Equations & NDE Methods Comparison',
        itemsEn: [
          'Heat Input (Metric): H (kJ/mm) = (Volts × Amps × 0.06) / Travel Speed (mm/min).',
          'Ultimate Tensile Strength (Metric): UTS (MPa) = Ultimate Load (kN) / Cross-Sectional Area (mm²) × 1000.',
          'NDE Selection: PT detects surface-open flaws on nonporous materials; MT detects surface/near-surface flaws in ferromagnetic materials only; RT excels on volumetric flaws; UT excels on planar flaws (LOF, cracks).'
        ]
      }
    ]
  },
  'drive-qc-iso': {
    categoryEn: 'Drive · ISO 3834 & 6520-1',
    titleEn: 'Welding QMS (ISO 3834) & Imperfection Taxonomy (ISO 6520-1 / TCVN 7472)',
    summaryEn: 'Summary of Drive folders 01–03 covering ISO 3834-2/3/4, ISO 15614-1/9606-1, and 6 weld imperfection groups.',
    sections: [
      {
        headingEn: 'ISO 3834-2/3/4 & WPS/WPQ Governance (Drive Folders 01–02)',
        itemsEn: [
          'ISO 3834 defines 3 quality tiers: Part 2 (Comprehensive — critical pressure/structural fabrication), Part 3 (Standard), Part 4 (Elementary).',
          'Responsible Welding Coordinator (RWC per ISO 14731) oversees contract/design review, equipment calibration (ISO 17662), filler storage, and traceability.',
          'WPQR/PQR (ISO 15614-1 qualifies procedure via NDT + destructive testing) vs WPQ (ISO 9606-1 qualifies individual welder continuity signed every 6 months).'
        ]
      },
      {
        headingEn: 'ISO 6520-1 Imperfection Groups & ISO 5817 / TCVN 7472 Quality Levels',
        itemsEn: [
          'Six imperfection groups in ISO 6520-1: Group 1 (Cracks), Group 2 (Cavities/Porosity 2011–2017), Group 3 (Solid inclusions), Group 4 (Lack of fusion/penetration 401/402), Group 5 (Imperfect shape — undercut 501, excess cap 503), Group 6 (Miscellaneous — stray arc, spatter).',
          'Quality acceptance levels in ISO 5817 (equivalent TCVN 7472:2005): D (Moderate), C (Intermediate), B (Stringent — strictest thresholds for critical/cyclic welds).'
        ]
      }
    ]
  },
  'drive-ndt-9712': {
    categoryEn: 'Drive · NDT & ISO 9712',
    titleEn: 'ISO 9712:2021 NDT Qualification & IAEA Practices (VT/PT/MT/UT/RT)',
    summaryEn: 'Extracted from ISO 9712:2021 PDF and IAEA TCS-13/52/67 & TECDOC-628 manuals in Drive folder 04.',
    sections: [
      {
        headingEn: 'NDT Competence Levels & Visual Acuity — ISO 9712:2021',
        itemsEn: [
          'Covers 10 NDT methods (Table 1: AT, ET, LT, MT, PT, RT, ST, TT, UT, VT). Minimum passing score is ≥ 70% across all examination elements.',
          'Levels: Level 1 tests per written instructions only (cannot interpret or select technique); Level 2 selects techniques, translates codes into instructions & interprets results; Level 3 validates procedures & sets criteria.',
          'Vision (§7.4): Annual near-vision acuity (Jaeger No. 1 / Times Roman N4.5 at ≥ 30 cm per ISO 18490) plus 5-year colour vision (Ishihara 24-plate test).',
          'Validity: 5-year max (renew via 100-pt Structured Credit System or 50% practical exam) and 10-year recertification. Examiners face a 2-year cooling-off restriction on their own trainees (§5.8.2).'
        ]
      },
      {
        headingEn: 'Field NDT Guidelines — IAEA TCS-13, TCS-52, TCS-67 & TECDOC-628',
        itemsEn: [
          'Direct Visual Testing (ISO 17637): Eye within ≤ 600 mm of surface, viewing angle ≥ 30°, minimum 500 lx illumination for weld inspection.',
          'Liquid Penetrant (ISO 3452-1): Six-step cycle — Pre-clean → Penetrant dwell → Excess removal → Developer → Inspection (10–60 min) → Post-clean.',
          'UT & RT (IAEA TCS-52/67 & TECDOC-628): IIW V1/V2 calibration, Skip Distance = 2 × t × tan(θ) to isolate root vs cap echoes; RT controls geometric unsharpness Ug = F × t / D0 and film density 1.8–4.0.'
        ]
      }
    ]
  },
  'drive-pressure-repair': {
    categoryEn: 'Drive · API 510/580 & PCC-2',
    titleEn: 'Pressure Vessels (API 510 / TCVN 6008), RBI (API 580) & Repairs (ASME PCC-2 / B31.3)',
    summaryEn: 'Key rules from API 510:2022, API RP 580 RBI, ASME PCC-2 repair articles, ASME B31.3 & TCVN 6008.',
    sections: [
      {
        headingEn: 'API 510:2022 — Inspection Intervals, Corrosion Rate & Repairs',
        itemsEn: [
          'Max Intervals: External visual ≤ 5 yrs; Internal/On-stream & CML thickness ≤ lesser of 1/2 Remaining Life or 10 yrs (if remaining life < 4 yrs, full remaining life up to 2 yrs max).',
          'On-Stream Substitution (§6.5.2.1): Corrosion rate < 0.125 mm/yr (< 0.005 in./yr), remaining life > 10 yrs, ≥ 5 yrs similar service, no environmental cracking/H2 damage, no strip lining.',
          'Equations: Remaining Life = (t_actual − t_required) / Corrosion Rate; projected MAWP thickness t = t_actual − 2(C_rate × I_internal).',
          'Repairs (§8.2–8.6): Fillet patch toe separation d = 4√(Rt), corners R ≥ 25 mm (1 in.), no welding on C > 0.35%; CDW P-1/P-3/P-4 maintains preheat ≥ 100 mm/4t each side plus 2h 260°C±30°C hydrogen bakeout unless H4 consumables used.'
        ]
      },
      {
        headingEn: 'API RP 580 (RBI) · ASME PCC-2 & ASME B31.3 / TCVN 6008:2010',
        itemsEn: [
          'API RP 580: Risk = POF × COF across four deterioration categories (Thinning, SCC, Metallurgical e.g. HTHA API 941, Mechanical e.g. Fatigue/Creep); QRA applies Fault/Event Trees.',
          'ASME PCC-2: Full-encirclement sleeves Type A (reinforcing, non-leaking) vs Type B (pressure-containing, circumferentially welded); Art. 2.10 In-Service Welding manages burn-through & H2 cracking; Art. 5.3 governs NDE in lieu of pressure test.',
          'ASME B31.3 & TCVN 6008:2010: Graduated examination from 5% random RT (Normal Fluid Service) to 100% RT (Severe Cyclic Service) plus mandatory hardness/hydrotest verification.'
        ]
      }
    ]
  },
  'drive-cwi-2025': {
    categoryEn: 'Drive · AWS 2025 & Offshore',
    titleEn: 'Updated AWS Codes (QC1 · B5.1:2025 · D1.1:2025) & NORSOK M-501 Coating',
    summaryEn: 'Highlights from AWS B5.1:2025, AWS D1.1:2025, AWS QC1:2016, and NORSOK M-501 Ed. 6.',
    sections: [
      {
        headingEn: 'AWS QC1:2016 · AWS B5.1:2025 & AWS D1.1/D1.1M:2025',
        itemsEn: [
          'AWS B5.1:2025 establishes 3 tiers (AWI, WI, SWI): AWI min 2 yrs, WI min 5 yrs (up to 4 yrs welding degree credit), SWI min 15 yrs while holding active WI.',
          'AWS QC1:2016: 3-year cycle (+ 60-day admin grace), 9-year recertification via Part B Practical or ≥ 80 PDHs (≥ 20 PDHs in final 3 yrs). J2 eye exam valid ≤ 1 yr prior, due within 60 days after exam.',
          'AWS D1.1:2025 (25th Ed.): Removed AWS A5.36 filler classifications throughout, split Table 5.1 into 4 prequalified tables, refined Clause 6–7 preheat/interpass rules & Clause 8 MT/PT provisions.'
        ]
      },
      {
        headingEn: 'Offshore Protective Coating — NORSOK M-501 (Edition 6)',
        itemsEn: [
          'Ambient Limits (§4.4): RH ≤ 85%, steel ≥ 3°C above dew point, zero application when steel ≤ 0°C.',
          'Surface Prep (§6): Dress edges/welds per ISO 8501-3 P3 (min radius 2 mm); abrasive blast Sa 2½ (ISO 8501-1), dust ≤ Rating 2 (ISO 8502-3), soluble salts (Bresle ISO 8502-6/9) ≤ 20 mg/m² NaCl.',
          'QC Testing (Table 3): Brush stripe coat per layer on welds/edges, DFT per ISO 19840, pull-off adhesion ISO 4624 (≥ 5.0 MPa), and holiday testing per ISO 29601.'
        ]
      }
    ]
  }
};

export function enrichQuestionBi(q) {
  if (!q) return null;
  const en = QUESTIONS_EN[q.id] || {};
  return {
    ...q,
    qVi: en.qVi || q.q,
    qEn: en.qEn || q.q,
    optsVi: en.optsVi || q.opts,
    optsEn: en.optsEn || q.opts,
    expVi: en.expVi || q.exp,
    expEn: en.expEn || q.exp
  };
}
