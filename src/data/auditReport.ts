import type { AuditStatus, ManualGroupId } from '../types/manual';

export interface LessonAuditEntry {
  lessonId: string;
  groupId: ManualGroupId;
  title: string;
  status: AuditStatus;
  issue: string;
  fix: string;
  source?: string;
}

export interface LegalSourceEntry {
  document: string;
  articles: string;
  keyRules: string;
  effectiveDate: string;
  checkedDate: string;
  authority: string;
}

export interface ImageAuditSummaryItem {
  imageId: string;
  previousLesson: string;
  verdict: 'Tạm loại (đã gỡ)' | 'Giữ kèm lưu ý' | 'Đổi nhãn nguồn gốc';
  detail: string;
  replacement: string;
}

export const AUDIT_METADATA = {
  checkedDate: '22/12/2026',
  totalLessons: 67,
  totalImages: 81,
  approvedImages: 77,
  heldOutImages: 4,
  visuallyInspectedImages: 40,
  notIndividuallyInspectedImages: 41,
  unverifiedPhotoTotal: 11,
  unverifiedPhotoActive: 9,
  aiSimulatedActive: 68,
  vectorDiagramsTotal: 67,
  newVectorDiagramsAdded: 49,
  lessonsWithLegalBasis: 19,
};

export const OFFICIAL_LEGAL_SOURCES: LegalSourceEntry[] = [
  {
    document: 'Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15',
    articles: 'Điều 11, 14, 15, 16, 17, 18, 20, 22, 25, 27',
    keyRules:
      'Thứ tự hiệu lực báo hiệu (CSGT → Đèn → Biển → Vạch); đèn vàng/xanh; vượt bên trái; cấm quay đầu/lùi; tránh xe đường hẹp & dốc; đỗ xe dốc; bật đèn 18h00–06h00 & hạ đèn pha; nhường vòng xuyến R.303 bên trái / không R.303 bên phải; sự cố cao tốc đặt cảnh báo ≥150 m; thứ tự 6 nhóm xe ưu tiên.',
    effectiveDate: '01/01/2025',
    checkedDate: '22/12/2026',
    authority: 'Quốc hội / CSDL quốc gia về văn bản pháp luật',
  },
  {
    document: 'Thông tư số 38/2024/TT-BGTVT',
    articles: 'Điều 6, Điều 7, Điều 11',
    keyRules:
      'Tốc độ tối đa ô tô con (≤28 chỗ không kể buýt, tải ≤3,5 tấn): trong khu đông dân cư 50/60 km/h, ngoài khu đông dân cư 80/90 km/h tùy loại đường; khoảng cách an toàn tối thiểu đường khô (60→35 m, 60–80→55 m, 80–100→70 m, 100–120→100 m); tăng thêm khi mưa, sương mù, đèo dốc.',
    effectiveDate: '01/01/2025',
    checkedDate: '22/12/2026',
    authority: 'Bộ Giao thông vận tải / Cổng TTĐT Chính phủ',
  },
  {
    document: 'Nghị định số 168/2024/NĐ-CP',
    articles: 'Điều 6',
    keyRules:
      'Mức xử phạt & trừ điểm GPLX ô tô: dùng điện thoại khi lái (4–6 triệu, trừ 4 điểm; gây tai nạn 20–22 triệu, trừ 10 điểm); không nhường xe ưu tiên (6–8 triệu, trừ 4 điểm); không nhường người đi bộ/xe lăn (6–8 triệu); vượt sai quy định (4–6 triệu, trừ 2 điểm); không nhường xe xin vượt (2–3 triệu, trừ 2 điểm).',
    effectiveDate: '01/01/2025',
    checkedDate: '22/12/2026',
    authority: 'Chính phủ / Bộ Công an',
  },
];

export const IMAGE_AUDIT_FINDINGS: ImageAuditSummaryItem[] = [
  {
    imageId: 'rightMirror',
    previousLesson: 'c-03',
    verdict: 'Tạm loại (đã gỡ)',
    detail: 'Ảnh gương chiếu hậu bên phải bị đảo ngược trái/phải (thân xe nằm mép phải, bó vỉa bên trái — thực tế là bố cục gương trái).',
    replacement: 'Sơ đồ vector right-mirror-curb (4 khung Split-view POV chuẩn: Đúng vs Sai, hố ga & leo/xuống lề chéo 30–45°).',
  },
  {
    imageId: 'seqBitingPoint',
    previousLesson: 'b-02',
    verdict: 'Tạm loại (đã gỡ)',
    detail: 'Chân trái đặt lên bàn nghỉ chân (dead pedal), bàn đạp côn không được chạm — minh họa sai thao tác giữ điểm bắt côn.',
    replacement: 'Sơ đồ vector clutch-bite-stages (4 nhịp chân trái qua điểm bắt).',
  },
  {
    imageId: 'frontCar',
    previousLesson: 'c-05',
    verdict: 'Tạm loại (đã gỡ)',
    detail: 'Xe dừng quá sát làm khuất hoàn toàn 2 bánh sau xe trước (mâu thuẫn hướng dẫn) và cụm đồng hồ bị lỗi AI có 2 đồng hồ tốc độ.',
    replacement: 'Sơ đồ vector front-stop-distance (so sánh thấy bánh sau vs dí sát).',
  },
  {
    imageId: 'hzPhoneDriftSameDir',
    previousLesson: 'h-01',
    verdict: 'Tạm loại (đã gỡ)',
    detail: 'Hình mô tả người lái xe mình đang cầm điện thoại, không minh họa tình huống xe trước phanh gấp / xe bên cạnh tạt đầu.',
    replacement: 'Sơ đồ vector emergency-brake-straight + cảnh báo pháp lý NĐ 168/2024.',
  },
  {
    imageId: 'figClutchAssembly',
    previousLesson: 'b-02',
    verdict: 'Giữ kèm lưu ý',
    detail: 'Ảnh chụp rời cụm ly hợp trên bàn kỹ thuật (không phải sơ đồ cắt mặt cắt nguyên lý hoạt động).',
    replacement: 'Đã sửa chú thích trung thực + bổ sung sơ đồ vector clutch-bite-stages.',
  },
  {
    imageId: 'scRailwayExtClean',
    previousLesson: 'e-06',
    verdict: 'Giữ kèm lưu ý',
    detail: 'Xe trắng trong ảnh minh họa dừng hơi đè vạch nét đứt giữa đường.',
    replacement: 'Đã ghi chú rõ trong chú thích ảnh: thực tế cần dừng gọn đúng phần đường bên phải.',
  },
  {
    imageId: 'seqParallelParkV3',
    previousLesson: 'g-05',
    verdict: 'Giữ kèm lưu ý',
    detail: 'Xe đen đỗ phía trước hướng ngược chiều so với chiều di chuyển.',
    replacement: 'Đã ghi chú trong sổ đăng ký & giữ sơ đồ vector parallel-park-steps làm chuẩn.',
  },
  {
    imageId: 'scCurbWheelChock',
    previousLesson: 'g-06',
    verdict: 'Giữ kèm lưu ý',
    detail: 'Cản trước xe nhô gần mép tường chắn có chênh cao.',
    replacement: 'Đã ghi chú trong sổ đăng ký; hướng dẫn thực tế giữ khoảng cách an toàn khỏi mép vực/tường.',
  },
  {
    imageId: '11 ảnh cũ (coverYard, pedals, shifter, postureSide, eyeStraight, eyeYardCones, alignRight, frontCar, mirrorLeft, rightMirror, wheelRightExt)',
    previousLesson: 'Nhóm A, C',
    verdict: 'Đổi nhãn nguồn gốc',
    detail: 'Nhãn cũ ghi "Ảnh chụp thực tế", nhưng rà soát thị giác phát hiện dấu vết sinh ảnh AI (PRND trên xe số sàn, bảng hiệu lặp, đồng hồ kép, mũ bảo hiểm lơ lửng).',
    replacement: 'Đổi toàn bộ sang nhãn trung thực "Ảnh minh họa (chưa xác minh chụp thật)". 2 ảnh lỗi nặng (rightMirror, frontCar) đã tạm loại.',
  },
];

export const LESSON_AUDIT_ENTRIES: LessonAuditEntry[] = [
  // Nhóm A
  { lessonId: 'a-01', groupId: 'A', title: 'Kiểm tra xe nhanh trước khi lên xe', status: 'ĐÚNG', issue: 'Nhãn ảnh coverYard trước đây ghi "Ảnh chụp thực tế" chưa xác minh được.', fix: 'Đổi nhãn nguồn gốc sang "Ảnh minh họa (chưa xác minh chụp thật)".' },
  { lessonId: 'a-02', groupId: 'A', title: 'Chỉnh ghế lái đúng tầm đạp côn & đánh lái', status: 'ĐÚNG', issue: 'Trình tự chỉnh ghế hợp lý, phù hợp người mới.', fix: 'Giữ nguyên nội dung; đổi nhãn nguồn ảnh postureSide.' },
  { lessonId: 'a-03', groupId: 'A', title: 'Chỉnh 3 gương chiếu hậu giảm điểm mù', status: 'ĐÚNG', issue: 'Sơ đồ mirror-setup rõ ràng, đúng nguyên tắc giảm điểm mù.', fix: 'Giữ nguyên.' },
  { lessonId: 'a-04', groupId: 'A', title: 'Làm quen vô lăng & vị trí cầm tay chuẩn', status: 'ĐÚNG', issue: 'Chuẩn cầm 9–3 (hoặc 10–2), ngón cái ngoài chấu.', fix: 'Giữ nguyên.' },
  { lessonId: 'a-05', groupId: 'A', title: 'Nhận biết 3 bàn đạp: Côn – Phanh – Ga', status: 'ĐÚNG', issue: 'Chú thích cũ ghi "Ảnh chụp thực tế".', fix: 'Sửa chú thích thành "Ảnh minh họa".' },
  { lessonId: 'a-06', groupId: 'A', title: 'Nhận biết cần số sàn & sơ đồ chữ H (5 số + R)', status: 'PHỤ THUỘC LOẠI XE', issue: 'Vị trí số lùi (R) khác nhau giữa các xe (có xe có lẫy kéo/ấn xuống) nhưng chưa nhấn mạnh rõ.', fix: 'Bổ sung lưu ý phụ thuộc loại xe về cơ cấu khóa số R.' },
  { lessonId: 'a-07', groupId: 'A', title: 'Xi nhan, đèn, còi, gạt mưa & đèn cảnh báo đỏ', status: 'ĐÚNG', issue: 'Cảnh báo đèn đỏ áp suất dầu, nhiệt độ nước, phanh chính xác.', fix: 'Giữ nguyên.' },

  // Nhóm B
  { lessonId: 'b-01', groupId: 'B', title: 'Đạp côn & nhả côn đúng cách', status: 'PHỤ THUỘC LOẠI XE', issue: 'Thiếu sơ đồ minh họa 3 vùng hành trình côn và lưu ý hành trình côn tùy từng xe.', fix: 'Gắn thêm sơ đồ vector clutch-travel-guide và ghi rõ phụ thuộc loại xe/độ mòn lá côn.' },
  { lessonId: 'b-02', groupId: 'B', title: 'Cảm nhận điểm bắt côn (Côn ra – ga vào)', status: 'SAI', issue: 'Ảnh seqBitingPoint sai nghiêm trọng (chân trái gác trên bàn nghỉ, không chạm côn); ảnh figClutchAssembly là linh kiện tháo rời.', fix: 'Tạm loại seqBitingPoint; bổ sung sơ đồ vector clutch-bite-stages; sửa chú thích figClutchAssembly trung thực và ghi rõ phụ thuộc loại xe.' },
  { lessonId: 'b-03', groupId: 'B', title: 'Khởi hành êm không chết máy (4 bước cầm tay chỉ việc)', status: 'ĐÚNG', issue: 'Trình tự thao tác 4 bước hợp lý cho người mới.', fix: 'Giữ nguyên.' },
  { lessonId: 'b-04', groupId: 'B', title: 'Khi nào cần thêm ga & khi nào chỉ dùng côn?', status: 'ĐÚNG', issue: 'Phân tách rõ đường bằng vắng vs tải nặng/dốc.', fix: 'Giữ nguyên.' },
  { lessonId: 'b-05', groupId: 'B', title: 'Vì sao xe chết máy & bị giật — cách xử lý trong 3 giây', status: 'ĐÚNG', issue: 'Quy trình Phanh + Côn → Về N → Đề máy đúng thực tế.', fix: 'Giữ nguyên.' },
  { lessonId: 'b-06', groupId: 'B', title: 'Khi nào lên số & chuyển số thế nào để không giật?', status: 'PHỤ THUỘC LOẠI XE', issue: 'Tốc độ/vòng tua chuyển số khác nhau tùy dung tích máy và tải trọng.', fix: 'Bổ sung safetyDisclaimer nhấn mạnh phụ thuộc loại xe (xăng/dầu, dung tích, tải trọng).' },
  { lessonId: 'b-07', groupId: 'B', title: 'Khi nào về số & tránh ép số / thả trôi mo', status: 'ĐÚNG', issue: 'Đúng kỹ thuật số sàn, tránh ép số cao và cấm thả mo.', fix: 'Giữ nguyên.' },
  { lessonId: 'b-08', groupId: 'B', title: 'Dừng xe êm không chúi đầu', status: 'ĐÚNG', issue: 'Đúng trình tự phanh trước, côn sau khi gần dừng.', fix: 'Giữ nguyên.' },
  { lessonId: 'b-09', groupId: 'B', title: 'Đi chậm trong đường đông mà không giật cục', status: 'ĐÚNG', issue: 'Kỹ thuật nhả côn nhẹ số 1 đi chậm hợp lý; lưu ý không rà côn lâu.', fix: 'Giữ nguyên.' },
  { lessonId: 'b-10', groupId: 'B', title: 'Khởi hành ngang dốc (đề-pa) & phanh động cơ khi xuống dốc', status: 'CẦN SỬA', issue: 'Bổ sung tình huống đề-pa khi xe sau bám sát đuôi, xuống hầm chung cư cua gắt và dẫn chiếu luật nhường dốc.', fix: 'Cập nhật quy trình phanh tay chống trôi, cua hầm số thấp, legalBasis Điều 17 Luật 36/2024/QH15 và sơ đồ Split-view 5 khung hill-start-engine-brake.', source: 'Luật 36/2024/QH15, Điều 17' },

  // Nhóm C
  { lessonId: 'c-01', groupId: 'C', title: 'Hiệu chỉnh mốc căn xe cho riêng chiếc xe đang tập', status: 'CẦN SỬA', issue: 'Chú thích ảnh wheelRightExt ghi "Ảnh chụp thực tế"; cần thêm quy trình tự đo bằng chai nước/cọc mềm.', fix: 'Đổi sang "Ảnh minh họa"; bổ sung quy trình tự hiệu chuẩn bánh trái–phải & mũi xe bằng chai nước và sơ đồ Split-view 4 khung bottle-self-calibration (ghi rõ phụ thuộc chiều cao ghế & từng xe, ví dụ Vios).' },
  { lessonId: 'c-02', groupId: 'C', title: 'Căn bánh trái & giữ xe đi giữa làn thẳng', status: 'CẦN SỬA', issue: 'Chú thích ảnh eyeStraight ghi "Ảnh chụp thực tế" dù cụm đồng hồ có ký hiệu PRND; cần bổ sung tránh ổ gà, nắp cống, gờ giảm tốc.', fix: 'Đổi sang "Ảnh minh họa"; bổ sung kỹ năng tránh ổ gà, nắp cống hở, gờ giảm tốc và sơ đồ Split-view 3 khung left-wheel-lane-split (POV không chữ đè).' },
  { lessonId: 'c-03', groupId: 'C', title: 'Căn bánh phải & căn lề phải an toàn', status: 'SAI', issue: 'Ảnh rightMirror bị đảo ngược trái/phải; cần thêm tránh hố ga mép phải & leo/xuống lề chéo 30–45°.', fix: 'Tạm loại rightMirror; thay bằng sơ đồ Split-view 4 khung right-mirror-curb (Đúng vs Sai, hố ga & leo/xuống lề chéo).' },
  { lessonId: 'c-04', groupId: 'C', title: 'Căn tâm xe & ước lượng đầu xe / đuôi xe', status: 'CẦN SỬA', issue: 'Chú thích ảnh eyeYardCones ghi "Ảnh chụp thực tế".', fix: 'Đổi sang "Ảnh minh họa"; giữ sơ đồ car-footprint-calibration.' },
  { lessonId: 'c-05', groupId: 'C', title: 'Ước lượng khoảng cách với xe phía trước khi dừng', status: 'SAI', issue: 'Ảnh frontCar dừng quá sát che mất bánh sau (mâu thuẫn lời văn) và có lỗi đồng hồ kép.', fix: 'Tạm loại frontCar; thay bằng sơ đồ vector front-stop-distance.' },
  { lessonId: 'c-06', groupId: 'C', title: 'Đi qua cổng hẹp & đường có xe đỗ hai bên', status: 'ĐÚNG', issue: 'Bổ sung mẹo thực chiến tránh xe bên phải bằng gương chiếu hậu.', fix: 'Thêm quy tắc "qua gương là qua thân" khi đi thẳng (kèm ngoại lệ khi đánh lái cua) và sơ đồ Split-view narrow-gate-mirror-rule.' },
  { lessonId: 'c-07', groupId: 'C', title: 'Tránh xe đối diện ở đường hẹp & cầu cống hẹp', status: 'CẦN SỬA', issue: 'Chưa dẫn chiếu điều khoản Luật hiện hành 2025.', fix: 'Bổ sung legalBasis Điều 17 Luật 36/2024/QH15 và sơ đồ Split-view oncoming-narrow-yield.', source: 'Luật 36/2024/QH15, Điều 17' },
  { lessonId: 'c-08', groupId: 'C', title: 'Quan sát trụ A, 3 gương & điểm mù quanh xe', status: 'CẦN SỬA', issue: 'Chú thích ảnh mirrorLeft ghi "Ảnh chụp thực tế".', fix: 'Đổi sang "Ảnh minh họa"; giữ sơ đồ blind-spot-zones.' },

  // Nhóm D
  { lessonId: 'd-01', groupId: 'D', title: 'Giữ vô lăng thẳng & chỉnh hướng nhỏ chính xác', status: 'ĐÚNG', issue: 'Nguyên tắc nhìn xa, chỉnh nhỏ chính xác.', fix: 'Giữ nguyên.' },
  { lessonId: 'd-02', groupId: 'D', title: 'Đánh lái trái / phải & trả lái đúng nhịp', status: 'ĐÚNG', issue: 'Đúng kỹ thuật kéo–đẩy và đỡ trả lái.', fix: 'Giữ nguyên.' },
  { lessonId: 'd-03', groupId: 'D', title: 'Rẽ phải vuông góc không leo bánh sau lên lề', status: 'ĐÚNG', issue: 'Cần minh họa trực quan hiện tượng bánh sau cắt cua trong.', fix: 'Bổ sung kiến thức độ cắt cua trong, mốc vai/trụ B (phụ thuộc chiều dài cơ sở xe) và sơ đồ 2 khung right-turn-offtrack.' },
  { lessonId: 'd-04', groupId: 'D', title: 'Rẽ trái qua gần tâm giao lộ không cắt đầu xe ngược chiều', status: 'ĐÚNG', issue: 'Hướng dẫn bám sát tâm giao lộ hợp lý với giao thông VN.', fix: 'Giữ nguyên.' },
  { lessonId: 'd-05', groupId: 'D', title: 'Rẽ vào đường / cổng hẹp không cọ hông', status: 'ĐÚNG', issue: 'Nhắc mở góc và quan sát cả hông trong/đầu ngoài đúng.', fix: 'Giữ nguyên.' },
  { lessonId: 'd-06', groupId: 'D', title: 'Quay đầu xe thực chiến (1 đỏ, 3 đỏ chữ K, phố đông, khuất tầm nhìn)', status: 'CẦN SỬA', issue: 'Cần mở rộng đầy đủ 1 đỏ, 3 đỏ, phố đông xe máy, nơi khuất tầm nhìn & 8 vị trí cấm quay đầu.', fix: 'Bổ sung hướng dẫn thực chiến + legalBasis Điều 15 Luật 36/2024/QH15 và sơ đồ Split-view 5 khung u-turn-3-point (POV chuẩn không chữ đè).', source: 'Luật 36/2024/QH15, Điều 15' },
  { lessonId: 'd-07', groupId: 'D', title: 'Tránh xe máy, người đi bộ & không đánh lái quá mức', status: 'ĐÚNG', issue: 'Phù hợp thực tế giao thông VN.', fix: 'Giữ nguyên.' },

  // Nhóm E
  { lessonId: 'e-01', groupId: 'E', title: 'Đi chung với xe máy kẹp hai bên & cắt ngang bất ngờ', status: 'ĐÚNG', issue: 'Sát thực tế đường phố Việt Nam.', fix: 'Giữ nguyên.' },
  { lessonId: 'e-02', groupId: 'E', title: 'Qua chợ, cổng trường học & khu dân cư', status: 'ĐÚNG', issue: 'Lời khuyên giảm tốc và thủ chân phanh chuẩn.', fix: 'Giữ nguyên.' },
  { lessonId: 'e-03', groupId: 'E', title: 'Qua giao lộ không đèn & nhường xe bên phải', status: 'CẦN SỬA', issue: 'Chưa gắn nguồn luật chính thức hiệu lực 01/01/2025.', fix: 'Bổ sung legalBasis Điều 22 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 22' },
  { lessonId: 'e-04', groupId: 'E', title: 'Đèn đỏ, đèn vàng & không cố vượt khi ngã tư đang kẹt', status: 'CẦN SỬA', issue: 'Chưa nêu rõ quy định đèn vàng/nhấp nháy theo luật mới.', fix: 'Bổ sung legalBasis Điều 11 Khoản 4 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 11' },
  { lessonId: 'e-05', groupId: 'E', title: 'Vòng xuyến: chọn làn, nhường đường & thoát ra an toàn', status: 'CẦN SỬA', issue: 'Thiếu sơ đồ phân biệt có/không biển R.303 và nguồn luật.', fix: 'Thêm sơ đồ vector roundabout-yield-vn và legalBasis Điều 22 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 22' },
  { lessonId: 'e-06', groupId: 'E', title: 'Chấp hành hiệu lệnh CSGT & giao cắt đường sắt', status: 'CẦN SỬA', issue: 'Chưa trích nguồn thứ tự báo hiệu; ảnh scRailwayExtClean xe trắng hơi đè vạch giữa.', fix: 'Thêm legalBasis Điều 11 Luật 36/2024/QH15 và ghi chú trung thực trên ảnh scRailwayExtClean.', source: 'Luật 36/2024/QH15, Điều 11' },
  { lessonId: 'e-07', groupId: 'E', title: 'Xe đỗ sát lề & xe buýt đang đón trả khách', status: 'ĐÚNG', issue: 'Tình huống thực tế VN chuẩn xác.', fix: 'Giữ nguyên.' },
  { lessonId: 'e-08', groupId: 'E', title: 'Nhường đường cho xe ưu tiên (cứu thương, cứu hỏa)', status: 'CẦN SỬA', issue: 'Thiếu thứ tự 6 nhóm xe ưu tiên và mức phạt theo NĐ 168/2024.', fix: 'Bổ sung legalBasis Điều 27 Luật 36/2024/QH15 & NĐ 168/2024/NĐ-CP.', source: 'Luật 36/2024 & NĐ 168/2024' },
  { lessonId: 'e-09', groupId: 'E', title: 'Đi đúng mũi tên làn đường & tôn trọng vạch vàng liền', status: 'ĐÚNG', issue: 'Phù hợp quy chuẩn báo hiệu Việt Nam.', fix: 'Giữ nguyên.' },
  { lessonId: 'e-10', groupId: 'E', title: 'Đi đường quốc lộ & phòng xe thiếu đèn ban đêm', status: 'CẦN SỬA', issue: 'Cần cập nhật tốc độ TT 38/2024 & khung giờ bật đèn mới 18h00–06h00 (cũ 19h–05h).', fix: 'Bổ sung legalBasis Thông tư 38/2024/TT-BGTVT (Điều 6) & Luật 36/2024/QH15 (Điều 20).', source: 'TT 38/2024 & Luật 36/2024' },
  { lessonId: 'e-11', groupId: 'E', title: 'Đi đường cao tốc: nhập làn, giữ làn & ra khỏi cao tốc', status: 'CẦN SỬA', issue: 'Cần nêu rõ xử lý sự cố làn khẩn cấp vs làn xe chạy (≥150 m).', fix: 'Bổ sung legalBasis Điều 25 Luật 36/2024/QH15 & TT 38/2024/TT-BGTVT.', source: 'Luật 36/2024 & TT 38/2024' },
  { lessonId: 'e-12', groupId: 'E', title: 'Liên hệ thực tế với sân thi sát hạch', status: 'ĐÚNG', issue: 'Gắn kết tốt giữa lý thuyết thực tế và bài thi sa hình.', fix: 'Giữ nguyên.' },

  // Nhóm F
  { lessonId: 'f-01', groupId: 'F', title: 'Khi nào ĐƯỢC PHÉP vượt & khi nào TUYỆT ĐỐI KHÔNG vượt?', status: 'CẦN SỬA', issue: 'Chưa dẫn chiếu quy định vượt xe & mức phạt vượt sai / không nhường xe xin vượt.', fix: 'Bổ sung legalBasis Điều 14 Luật 36/2024/QH15 & NĐ 168/2024/NĐ-CP.', source: 'Luật 36/2024 & NĐ 168/2024' },
  { lessonId: 'f-02', groupId: 'F', title: 'Đánh giá xe đối diện & khoảng trống thực tế trước khi vượt', status: 'ĐÚNG', issue: 'Sơ đồ 5 giai đoạn và cảnh báo không áp số mét cứng đúng chuẩn.', fix: 'Giữ nguyên.' },
  { lessonId: 'f-03', groupId: 'F', title: 'Quy trình 5 giai đoạn vượt xe an toàn (không cắt đầu)', status: 'ĐÚNG', issue: 'Trình tự quan sát → xi nhan → vượt → gương giữa → về làn chuẩn.', fix: 'Giữ nguyên.' },
  { lessonId: 'f-04', groupId: 'F', title: 'Khi nào BẮT BUỘC HỦY VƯỢT & xử lý chướng ngại bất ngờ', status: 'ĐÚNG', issue: 'Nhấn mạnh hủy vượt dứt khoát đúng tư duy an toàn.', fix: 'Giữ nguyên.' },
  { lessonId: 'f-05', groupId: 'F', title: 'Giữ khoảng cách an toàn theo tốc độ, tải trọng & mặt đường', status: 'CẦN SỬA', issue: 'Thiếu bảng số liệu khoảng cách tối thiểu theo Điều 11 Thông tư 38/2024/TT-BGTVT.', fix: 'Bổ sung referenceTable & legalBasis Điều 11 Thông tư 38/2024/TT-BGTVT.', source: 'TT 38/2024/TT-BGTVT, Điều 11' },

  // Nhóm G
  { lessonId: 'g-01', groupId: 'G', title: 'Nguyên tắc vàng khi lùi: chậm – đủ 3 gương – nghiêng đầu', status: 'CẦN SỬA', issue: 'Chưa dẫn chiếu danh sách khu vực cấm lùi theo luật mới.', fix: 'Bổ sung legalBasis Điều 16 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 16' },
  { lessonId: 'g-02', groupId: 'G', title: 'Lùi thẳng & cách chỉnh khi đuôi xe bị lệch', status: 'ĐÚNG', issue: 'Đúng kỹ thuật lùi thẳng nhìn gương và sửa lệch.', fix: 'Giữ nguyên.' },
  { lessonId: 'g-03', groupId: 'G', title: 'Lùi theo đường cong & lùi vào cổng nhà', status: 'ĐÚNG', issue: 'Cảnh báo văng mũi xe chính xác.', fix: 'Giữ nguyên.' },
  { lessonId: 'g-04', groupId: 'G', title: 'Lùi chuồng / ghép dọc vào ô đỗ vuông góc', status: 'ĐÚNG', issue: 'Sơ đồ vector rõ ràng, trình tự hợp lý.', fix: 'Giữ nguyên.' },
  { lessonId: 'g-05', groupId: 'G', title: 'Ghép xe song song (ghép ngang) sát lề đường', status: 'CẦN SỬA', issue: 'Ảnh seqParallelParkV3 có xe đen phía trước đỗ ngược chiều.', fix: 'Ghi chú lưu ý ảnh trong sổ đăng ký và giữ sơ đồ parallel-park-steps làm chuẩn.' },
  { lessonId: 'g-06', groupId: 'G', title: 'Đỗ xe trên dốc, chèn bánh & khi nào phải xuống kiểm tra', status: 'CẦN SỬA', issue: 'Chưa dẫn chiếu quy định dừng/đỗ trên dốc & khoảng cách xe ngược chiều; ảnh scCurbWheelChock cản trước nhô gần mép tường.', fix: 'Bổ sung legalBasis Điều 18 Luật 36/2024/QH15 và ghi chú ảnh scCurbWheelChock.', source: 'Luật 36/2024/QH15, Điều 18' },

  // Nhóm H
  { lessonId: 'h-01', groupId: 'H', title: 'Xe trước phanh gấp & xe bên cạnh tạt đầu bất ngờ', status: 'SAI', issue: 'Ảnh hzPhoneDriftSameDir mô tả tài xế cầm điện thoại, sai chủ đề bài học.', fix: 'Tạm loại hzPhoneDriftSameDir; thay bằng sơ đồ vector emergency-brake-straight và bổ sung mức phạt dùng điện thoại theo NĐ 168/2024.', source: 'NĐ 168/2024/NĐ-CP, Điều 6' },
  { lessonId: 'h-02', groupId: 'H', title: 'Trẻ em chạy ra & người đi bộ qua vạch bất ngờ', status: 'CẦN SỬA', issue: 'Chưa dẫn chiếu mức phạt không nhường người đi bộ/xe lăn.', fix: 'Bổ sung legalBasis Nghị định 168/2024/NĐ-CP.', source: 'NĐ 168/2024/NĐ-CP' },
  { lessonId: 'h-03', groupId: 'H', title: 'Xe đối diện bật đèn pha chói mắt & đi đêm đúng đèn cốt', status: 'CẦN SỬA', issue: 'Thiếu khung giờ 18h00–06h00 và 4 trường hợp bắt buộc tắt chiếu xa.', fix: 'Bổ sung legalBasis Điều 20 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 20' },
  { lessonId: 'h-04', groupId: 'H', title: 'Mất tầm nhìn: sương mù dày, kính mờ mưa & khói rơm rạ', status: 'CẦN SỬA', issue: 'Chưa trích nguồn bắt buộc bật đèn khi sương mù/khói/mưa.', fix: 'Bổ sung legalBasis Điều 20 Khoản 1 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 20' },
  { lessonId: 'h-05', groupId: 'H', title: 'Đường mưa trơn & hiện tượng trượt nước (mất lái tạm thời)', status: 'ĐÚNG', issue: 'Hướng dẫn nhả ga, giữ thẳng vô lăng, tránh phanh khóa bánh đúng.', fix: 'Giữ nguyên.' },
  { lessonId: 'h-06', groupId: 'H', title: 'Đường ngập sâu & vũng nước che ổ gà', status: 'ĐÚNG', issue: 'Nguyên tắc đi đều ga, không đề lại nếu chết máy đúng thực tế.', fix: 'Giữ nguyên.' },
  { lessonId: 'h-07', groupId: 'H', title: 'Chướng ngại vật rơi trên đường & gia súc băng ngang', status: 'ĐÚNG', issue: 'Phù hợp đường quốc lộ/nông thôn VN.', fix: 'Giữ nguyên.' },
  { lessonId: 'h-08', groupId: 'H', title: 'Nổ lốp tốc độ cao & kiểm tra lốp phồng trước khi đi', status: 'ĐÚNG', issue: 'Giữ chặt vô lăng, không phanh gấp khi nổ lốp chuẩn xác.', fix: 'Giữ nguyên.' },
  { lessonId: 'h-09', groupId: 'H', title: 'Phanh bất thường / mất phanh & kẹt bàn đạp do thảm sàn', status: 'ĐÚNG', issue: 'Hướng dẫn về số thấp/phanh tay từ từ & kiểm tra thảm sàn đúng.', fix: 'Giữ nguyên.' },
  { lessonId: 'h-10', groupId: 'H', title: 'Động cơ quá nhiệt (bốc hơi nước từ nắp capo)', status: 'ĐÚNG', issue: 'Cảnh báo không mở nắp két nước khi nóng đúng an toàn.', fix: 'Giữ nguyên.' },
  { lessonId: 'h-11', groupId: 'H', title: 'Xe chết máy giữa giao lộ & xe hỏng / hết xăng giữa đường', status: 'CẦN SỬA', issue: 'Cần cập nhật chuẩn đặt biển cảnh báo ≥150 m trên làn chạy cao tốc.', fix: 'Bổ sung legalBasis Điều 25 Khoản 2 Luật 36/2024/QH15.', source: 'Luật 36/2024/QH15, Điều 25' },
  { lessonId: 'h-12', groupId: 'H', title: 'Mệt mỏi, buồn ngủ khi lái đường dài & ban đêm', status: 'ĐÚNG', issue: 'Lời khuyên nghỉ ngơi an toàn, thực tế.', fix: 'Giữ nguyên.' },
];
