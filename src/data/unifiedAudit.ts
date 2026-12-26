import type { UnifiedAuditReport } from '../types/unifiedCurriculum';

/**
 * Báo cáo kiểm toán tái cấu trúc 9 chương thống nhất (309 mục gốc).
 * Sinh tự động bởi scripts/audit-unified-9ch.ts — không sửa tay.
 */
export const UNIFIED_AUDIT_REPORT: UnifiedAuditReport = {
  "generatedAt": "2026-12-24",
  "sourceTotals": {
    "manual-ah": 67,
    "real-world": 18,
    "handbook-120": 120,
    "mastery-k": 104,
    "total": 309
  },
  "chapterCounts": [
    {
      "chapterNumber": 1,
      "title": "Làm quen với xe và vị trí người lái",
      "guide": 10,
      "exercise": 0,
      "situation": 1,
      "total": 11,
      "fromManualAH": 8,
      "fromRealWorld": 0,
      "fromHandbook120": 1,
      "fromMasteryK": 2
    },
    {
      "chapterNumber": 2,
      "title": "Điều khiển xe cơ bản",
      "guide": 17,
      "exercise": 5,
      "situation": 2,
      "total": 24,
      "fromManualAH": 7,
      "fromRealWorld": 0,
      "fromHandbook120": 0,
      "fromMasteryK": 17
    },
    {
      "chapterNumber": 3,
      "title": "Điều khiển xe mượt mà và kiểm soát tốc độ",
      "guide": 17,
      "exercise": 1,
      "situation": 6,
      "total": 24,
      "fromManualAH": 3,
      "fromRealWorld": 0,
      "fromHandbook120": 6,
      "fromMasteryK": 15
    },
    {
      "chapterNumber": 4,
      "title": "Kỹ thuật đánh lái và chuyển hướng",
      "guide": 19,
      "exercise": 3,
      "situation": 15,
      "total": 37,
      "fromManualAH": 7,
      "fromRealWorld": 4,
      "fromHandbook120": 11,
      "fromMasteryK": 15
    },
    {
      "chapterNumber": 5,
      "title": "Kỹ thuật căn xe và xác định vị trí",
      "guide": 19,
      "exercise": 4,
      "situation": 9,
      "total": 32,
      "fromManualAH": 7,
      "fromRealWorld": 2,
      "fromHandbook120": 7,
      "fromMasteryK": 16
    },
    {
      "chapterNumber": 6,
      "title": "Các thao tác lái xe trong thực tế",
      "guide": 17,
      "exercise": 4,
      "situation": 17,
      "total": 38,
      "fromManualAH": 8,
      "fromRealWorld": 3,
      "fromHandbook120": 14,
      "fromMasteryK": 13
    },
    {
      "chapterNumber": 7,
      "title": "Tham gia giao thông tại Việt Nam",
      "guide": 23,
      "exercise": 0,
      "situation": 50,
      "total": 73,
      "fromManualAH": 10,
      "fromRealWorld": 5,
      "fromHandbook120": 45,
      "fromMasteryK": 13
    },
    {
      "chapterNumber": 8,
      "title": "Xử lý nguy hiểm và tình huống bất ngờ",
      "guide": 20,
      "exercise": 1,
      "situation": 36,
      "total": 57,
      "fromManualAH": 10,
      "fromRealWorld": 1,
      "fromHandbook120": 35,
      "fromMasteryK": 11
    },
    {
      "chapterNumber": 9,
      "title": "Đỗ xe và hoàn thiện kỹ năng",
      "guide": 4,
      "exercise": 5,
      "situation": 4,
      "total": 13,
      "fromManualAH": 7,
      "fromRealWorld": 3,
      "fromHandbook120": 1,
      "fromMasteryK": 2
    }
  ],
  "totalMapped": 309,
  "missingIds": [],
  "duplicateIds": [],
  "supplemental3DCount": 14,
  "totalExistingVisualsPreserved": 666,
  "crossRefRows": [
    {
      "newCode": "1.1",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-01",
      "sourceKind": "manual-ah",
      "title": "Kiểm tra xe nhanh trước khi lên xe",
      "reason": "Kiểm tra an toàn xe trước khi lên lái"
    },
    {
      "newCode": "1.2",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-02",
      "sourceKind": "manual-ah",
      "title": "Chỉnh ghế lái đúng tầm đạp côn & đánh lái",
      "reason": "Chỉnh ghế lái đúng tầm đạp côn và đánh lái"
    },
    {
      "newCode": "1.3",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-03",
      "sourceKind": "manual-ah",
      "title": "Chỉnh 3 gương chiếu hậu giảm điểm mù",
      "reason": "Chỉnh 3 gương chiếu hậu giảm điểm mù"
    },
    {
      "newCode": "1.4",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-04",
      "sourceKind": "manual-ah",
      "title": "Làm quen vô lăng & vị trí cầm tay chuẩn",
      "reason": "Làm quen vô lăng và tư thế cầm tay"
    },
    {
      "newCode": "1.5",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-05",
      "sourceKind": "manual-ah",
      "title": "Nhận biết 3 bàn đạp: Côn – Phanh – Ga",
      "reason": "Nhận biết 3 bàn đạp côn - phanh - ga"
    },
    {
      "newCode": "1.6",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-06",
      "sourceKind": "manual-ah",
      "title": "Nhận biết cần số sàn & sơ đồ chữ H (5 số + R)",
      "reason": "Sơ đồ cần số sàn chữ H và số lùi R"
    },
    {
      "newCode": "1.7",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "a-07",
      "sourceKind": "manual-ah",
      "title": "Xi nhan, đèn, còi, gạt mưa & đèn cảnh báo đỏ",
      "reason": "Cần xi-nhan, đèn, còi, gạt mưa và đèn báo đỏ"
    },
    {
      "newCode": "1.8",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "c-08",
      "sourceKind": "manual-ah",
      "title": "Quan sát trụ A, 3 gương & điểm mù quanh xe",
      "reason": "Quan sát trụ A, 3 gương và điểm mù quanh xe"
    },
    {
      "newCode": "1.9",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "K4.09",
      "sourceKind": "mastery-k",
      "title": "Đặt tư thế ghế lái đúng để không nhanh mỏi và làm chủ lực phanh",
      "reason": "Tối ưu tư thế ghế lái chống mỏi và làm chủ lực phanh"
    },
    {
      "newCode": "1.10",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "guide",
      "legacyId": "K4.10",
      "sourceKind": "mastery-k",
      "title": "Điều khiển điều hòa, đèn và gạt mưa không làm phân tâm",
      "reason": "Thao tác điều hòa, đèn, gạt mưa không phân tâm"
    },
    {
      "newCode": "1.11",
      "chapterNumber": 1,
      "chapterShortTitle": "Làm quen xe",
      "role": "situation",
      "legacyId": "117",
      "sourceKind": "handbook-120",
      "title": "Đèn cảnh báo túi khí / hệ thống phanh ABS sáng khi khởi hành",
      "reason": "Đèn cảnh báo túi khí/ABS bật sáng ngay khi khởi hành"
    },
    {
      "newCode": "2.1",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "b-01",
      "sourceKind": "manual-ah",
      "title": "Đạp côn & nhả côn đúng cách",
      "reason": "Kỹ thuật đạp và nhả bàn đạp côn đúng cách"
    },
    {
      "newCode": "2.2",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "b-03",
      "sourceKind": "manual-ah",
      "title": "Khởi hành êm không chết máy",
      "reason": "Khởi hành êm trên đường bằng không chết máy"
    },
    {
      "newCode": "2.3",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "b-04",
      "sourceKind": "manual-ah",
      "title": "Khi nào cần thêm ga & khi nào chỉ dùng côn?",
      "reason": "Phân biệt lúc chỉ dùng côn và lúc thêm ga"
    },
    {
      "newCode": "2.4",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "b-06",
      "sourceKind": "manual-ah",
      "title": "Khi nào lên số & chuyển số thế nào để không giật?",
      "reason": "Thời điểm lên số và sang số không giật"
    },
    {
      "newCode": "2.5",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "b-07",
      "sourceKind": "manual-ah",
      "title": "Khi nào về số & tránh ép số / thả trôi mo",
      "reason": "Thời điểm về số, tránh ép số và thả trôi mo"
    },
    {
      "newCode": "2.6",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.01",
      "sourceKind": "mastery-k",
      "title": "Hiểu đúng bản chất và hành trình chân côn",
      "reason": "Hiểu bản chất và hành trình chân côn"
    },
    {
      "newCode": "2.7",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.02",
      "sourceKind": "mastery-k",
      "title": "Kỹ thuật nhả côn mượt không bị giật hay chết máy",
      "reason": "Nhả côn mượt theo vùng bắt"
    },
    {
      "newCode": "2.8",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.03",
      "sourceKind": "mastery-k",
      "title": "Lên số 1 → 2 thật êm không bị khựng đầu",
      "reason": "Lên số 1 -> 2 êm không khựng đầu"
    },
    {
      "newCode": "2.9",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.04",
      "sourceKind": "mastery-k",
      "title": "Lên số 2 → 3 → 4 → 5 đúng nhịp và đúng vòng tua",
      "reason": "Lên số 2 -> 3 -> 4 -> 5 đúng nhịp vòng tua"
    },
    {
      "newCode": "2.10",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.05",
      "sourceKind": "mastery-k",
      "title": "Cách chọn số theo tốc độ, vòng tua và độ dốc (không ép cứng)",
      "reason": "Chọn số theo tốc độ, vòng tua và độ dốc"
    },
    {
      "newCode": "2.11",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.06",
      "sourceKind": "mastery-k",
      "title": "Cách về số êm không bị giật ghì đầu xe",
      "reason": "Về số êm không giật ghì xe"
    },
    {
      "newCode": "2.12",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.07",
      "sourceKind": "mastery-k",
      "title": "Dùng phanh động cơ bằng cách về số đúng lúc",
      "reason": "Dùng phanh động cơ bằng cách về số đúng lúc"
    },
    {
      "newCode": "2.13",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.13",
      "sourceKind": "mastery-k",
      "title": "Điều chỉnh nhịp sang số khi chở đủ người và bật điều hòa",
      "reason": "Điều chỉnh nhịp sang số khi đủ tải và bật điều hòa"
    },
    {
      "newCode": "2.14",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.15",
      "sourceKind": "mastery-k",
      "title": "Tránh thao tác sang số lùi (R) sai gây kẹt và gãy răng số",
      "reason": "Thao tác sang số lùi R an toàn tránh gãy răng số"
    },
    {
      "newCode": "2.15",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.17",
      "sourceKind": "mastery-k",
      "title": "6 thói quen làm nhanh cháy côn và mòn hộp số cần bỏ ngay",
      "reason": "6 thói quen gây nhanh mòn côn và hộp số"
    },
    {
      "newCode": "2.16",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.19",
      "sourceKind": "mastery-k",
      "title": "Đề-pa xe máy nguội buổi sáng và chuyển số những phút đầu",
      "reason": "Khởi hành xe máy nguội buổi sáng"
    },
    {
      "newCode": "2.17",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "guide",
      "legacyId": "K3.20",
      "sourceKind": "mastery-k",
      "title": "Khi nào nên về số N (mo) và khi nào tuyệt đối không",
      "reason": "Khi nào về mo (N) và khi nào tuyệt đối không"
    },
    {
      "newCode": "2.18",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "exercise",
      "legacyId": "b-02",
      "sourceKind": "manual-ah",
      "title": "Cảm nhận điểm bắt côn (Côn ra – ga vào)",
      "reason": "Cảm nhận điểm bắt côn (côn ra - ga vào)"
    },
    {
      "newCode": "2.19",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "exercise",
      "legacyId": "K3.08",
      "sourceKind": "mastery-k",
      "title": "Bài mẫu từng bước: Xe đang chạy số 3, giảm tốc và rẽ phải",
      "reason": "Bài mẫu 6 bước: đang chạy số 3, giảm tốc và rẽ phải"
    },
    {
      "newCode": "2.20",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "exercise",
      "legacyId": "K3.09",
      "sourceKind": "mastery-k",
      "title": "Đang chạy số 4 giảm tốc nhanh trước đèn đỏ (nhảy số 4 → 2)",
      "reason": "Đang chạy số 4 giảm tốc nhanh về số 2 trước đèn đỏ"
    },
    {
      "newCode": "2.21",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "exercise",
      "legacyId": "K3.21",
      "sourceKind": "mastery-k",
      "title": "Rev Matching (đồng bộ vòng tua khi về số)",
      "reason": "Kỹ thuật nâng cao: Rev Matching đồng bộ vòng tua"
    },
    {
      "newCode": "2.22",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "exercise",
      "legacyId": "K3.22",
      "sourceKind": "mastery-k",
      "title": "Heel-and-Toe (vừa phanh vừa vẩy ga đồng tốc)",
      "reason": "Kỹ thuật nâng cao: Heel-and-Toe vừa phanh vừa vẩy ga"
    },
    {
      "newCode": "2.23",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "situation",
      "legacyId": "b-05",
      "sourceKind": "manual-ah",
      "title": "Vì sao xe chết máy & bị giật — cách xử lý trong 3 giây",
      "reason": "Xử lý xe chết máy và giật cục trong 3 giây"
    },
    {
      "newCode": "2.24",
      "chapterNumber": 2,
      "chapterShortTitle": "Điều khiển cơ bản",
      "role": "situation",
      "legacyId": "K3.16",
      "sourceKind": "mastery-k",
      "title": "Xử lý ngay khi lỡ gài nhầm số cao hoặc nhầm số thấp",
      "reason": "Xử lý ngay khi lỡ gài nhầm số cao hoặc số thấp"
    },
    {
      "newCode": "3.1",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "b-08",
      "sourceKind": "manual-ah",
      "title": "Dừng xe êm không chúi đầu",
      "reason": "Dừng xe êm không chúi đầu"
    },
    {
      "newCode": "3.2",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "b-09",
      "sourceKind": "manual-ah",
      "title": "Đi chậm trong đường đông mà không giật cục",
      "reason": "Đi chậm trong đường đông không giật cục"
    },
    {
      "newCode": "3.3",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "f-05",
      "sourceKind": "manual-ah",
      "title": "Giữ khoảng cách an toàn theo tốc độ, tải trọng & mặt đường",
      "reason": "Giữ khoảng cách an toàn theo tốc độ và mặt đường"
    },
    {
      "newCode": "3.4",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.01",
      "sourceKind": "mastery-k",
      "title": "Phanh êm giảm tốc thông thường (nguyên tắc 3 nhịp)",
      "reason": "Phanh êm giảm tốc thông thường 3 nhịp"
    },
    {
      "newCode": "3.5",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.02",
      "sourceKind": "mastery-k",
      "title": "Phanh giảm tốc từ xa trước giao lộ",
      "reason": "Phanh giảm tốc từ xa trước giao lộ"
    },
    {
      "newCode": "3.6",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.03",
      "sourceKind": "mastery-k",
      "title": "Phanh dừng trước đèn đỏ và giữ xe an toàn",
      "reason": "Phanh dừng trước đèn đỏ và giữ xe an toàn"
    },
    {
      "newCode": "3.7",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.14",
      "sourceKind": "mastery-k",
      "title": "Phối hợp thứ tự côn và phanh khi giảm tốc",
      "reason": "Thứ tự phối hợp côn và phanh khi giảm tốc"
    },
    {
      "newCode": "3.8",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.15",
      "sourceKind": "mastery-k",
      "title": "Dừng xe số sàn không bị chết máy hoặc giật cục",
      "reason": "Dừng xe số sàn không chết máy hay giật"
    },
    {
      "newCode": "3.9",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.16",
      "sourceKind": "mastery-k",
      "title": "Giữ khoảng cách an toàn theo quy tắc 2–3–4 giây",
      "reason": "Giữ khoảng cách an toàn theo quy tắc 2-3-4 giây"
    },
    {
      "newCode": "3.10",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K2.17",
      "sourceKind": "mastery-k",
      "title": "Tránh phanh gấp liên tục gây mỏi và mất an toàn",
      "reason": "Tránh rà phanh và phanh gấp liên tục"
    },
    {
      "newCode": "3.11",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.01",
      "sourceKind": "mastery-k",
      "title": "Điều khiển chân ga mềm (tựa gót làm trụ)",
      "reason": "Điều khiển chân ga mềm bằng trụ gót chân"
    },
    {
      "newCode": "3.12",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.02",
      "sourceKind": "mastery-k",
      "title": "Điều khiển xe không bị chúi đầu và bật ngược khi dừng",
      "reason": "Nới phanh mét cuối chống chúi và bật ngược"
    },
    {
      "newCode": "3.13",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.03",
      "sourceKind": "mastery-k",
      "title": "Vô lăng mềm: bắt đầu và kết thúc mỗi cú đánh lái đều êm",
      "reason": "Đánh và trả lái êm không giật vai hành khách"
    },
    {
      "newCode": "3.14",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.04",
      "sourceKind": "mastery-k",
      "title": "Giữ tốc độ đều và tránh kiểu lái \"bập bênh\" ga – phanh",
      "reason": "Giữ ga đều, bỏ kiểu lái bập bênh ga - phanh"
    },
    {
      "newCode": "3.15",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.06",
      "sourceKind": "mastery-k",
      "title": "Đọc đường xa 10–12 giây phía trước để hết bất ngờ",
      "reason": "Đọc đường xa 10-12 giây để chủ động giảm tốc"
    },
    {
      "newCode": "3.16",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.08",
      "sourceKind": "mastery-k",
      "title": "Điều hòa nhịp thở và giữ tâm lý điềm tĩnh khi gặp sự cố",
      "reason": "Điều hòa nhịp thở và giữ điềm tĩnh khi tắc đường"
    },
    {
      "newCode": "3.17",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "guide",
      "legacyId": "K4.11",
      "sourceKind": "mastery-k",
      "title": "7 thói quen xấu gây giật xe & say xe cần bỏ ngay",
      "reason": "7 thói quen xấu gây giật xe và say xe"
    },
    {
      "newCode": "3.18",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "exercise",
      "legacyId": "K3.12",
      "sourceKind": "mastery-k",
      "title": "Điều khiển xe bò chậm trong kẹt xe bằng côn",
      "reason": "Điều khiển xe bò chậm trong kẹt xe bằng côn"
    },
    {
      "newCode": "3.19",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "situation",
      "legacyId": "003",
      "sourceKind": "handbook-120",
      "title": "Xe phía trước phanh gấp trước vạch người đi bộ",
      "reason": "Xe trước phanh gấp trước vạch người đi bộ"
    },
    {
      "newCode": "3.20",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "situation",
      "legacyId": "013",
      "sourceKind": "handbook-120",
      "title": "Đèn xanh nhấp nháy chuyển vàng tại giao lộ đông xe",
      "reason": "Đèn xanh nhấp nháy chuyển vàng tại giao lộ đông"
    },
    {
      "newCode": "3.21",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "situation",
      "legacyId": "041",
      "sourceKind": "handbook-120",
      "title": "Xe con phía trước giảm tốc đột ngột trên làn tốc độ cao",
      "reason": "Xe con trước giảm tốc đột ngột trên làn tốc độ cao"
    },
    {
      "newCode": "3.22",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "situation",
      "legacyId": "050",
      "sourceKind": "handbook-120",
      "title": "Xe sau bám sát đuôi nháy đèn pha ép nhường trên cao tốc",
      "reason": "Xe sau bám sát đuôi nháy pha ép nhường trên cao tốc"
    },
    {
      "newCode": "3.23",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "situation",
      "legacyId": "054",
      "sourceKind": "handbook-120",
      "title": "Xe đi trước bỗng bật đèn phanh vào trạm thu phí không dừng (ETC)",
      "reason": "Xe trước bật đèn phanh khi tiến vào trạm thu phí ETC"
    },
    {
      "newCode": "3.24",
      "chapterNumber": 3,
      "chapterShortTitle": "Lái mượt & tốc độ",
      "role": "situation",
      "legacyId": "101",
      "sourceKind": "handbook-120",
      "title": "Va chạm dây chuyền phía trước trên đường đông xe",
      "reason": "Phòng tránh va chạm dây chuyền khi đường đông"
    },
    {
      "newCode": "4.1",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "d-01",
      "sourceKind": "manual-ah",
      "title": "Giữ vô lăng thẳng & chỉnh hướng nhỏ chính xác",
      "reason": "Giữ vô lăng thẳng và chỉnh hướng nhỏ chính xác"
    },
    {
      "newCode": "4.2",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "d-02",
      "sourceKind": "manual-ah",
      "title": "Đánh lái trái / phải & trả lái đúng nhịp",
      "reason": "Đánh lái trái/phải và trả lái đúng nhịp"
    },
    {
      "newCode": "4.3",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "d-03",
      "sourceKind": "manual-ah",
      "title": "Rẽ phải vuông góc không leo bánh sau lên lề",
      "reason": "Rẽ phải vuông góc không leo bánh sau lên lề"
    },
    {
      "newCode": "4.4",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "d-04",
      "sourceKind": "manual-ah",
      "title": "Rẽ trái qua gần tâm giao lộ không cắt đầu xe ngược chiều",
      "reason": "Rẽ trái qua gần tâm giao lộ không cắt đầu xe"
    },
    {
      "newCode": "4.5",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "d-05",
      "sourceKind": "manual-ah",
      "title": "Rẽ vào đường / cổng hẹp không cọ hông",
      "reason": "Rẽ vào đường hoặc cổng hẹp không cọ hông"
    },
    {
      "newCode": "4.6",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "d-06",
      "sourceKind": "manual-ah",
      "title": "Quay đầu xe (1 đỏ, 3 đỏ chữ K, đông xe & khuất tầm nhìn)",
      "reason": "Quay đầu xe 1 đỏ và 3 đỏ chữ K"
    },
    {
      "newCode": "4.7",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "e-05",
      "sourceKind": "manual-ah",
      "title": "Vòng xuyến: chọn làn, nhường đường & thoát ra an toàn",
      "reason": "Chọn làn, nhường đường và thoát vòng xuyến"
    },
    {
      "newCode": "4.8",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.01",
      "sourceKind": "mastery-k",
      "title": "Cua trái nhẹ trên đường rộng",
      "reason": "Cua trái nhẹ trên đường rộng (đủ 9 câu hỏi)"
    },
    {
      "newCode": "4.9",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.02",
      "sourceKind": "mastery-k",
      "title": "Cua phải nhẹ trên đường rộng",
      "reason": "Cua phải nhẹ trên đường rộng (đủ 9 câu hỏi)"
    },
    {
      "newCode": "4.10",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.03",
      "sourceKind": "mastery-k",
      "title": "Cua trái góc 90 độ ở ngã tư",
      "reason": "Cua trái góc 90 độ ở ngã tư"
    },
    {
      "newCode": "4.11",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.04",
      "sourceKind": "mastery-k",
      "title": "Cua phải góc 90 độ ở ngã tư",
      "reason": "Cua phải góc 90 độ ở ngã tư"
    },
    {
      "newCode": "4.12",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.08",
      "sourceKind": "mastery-k",
      "title": "Vào cua khi đường hẹp có xe ngược chiều",
      "reason": "Vào cua khi đường hẹp có xe ngược chiều"
    },
    {
      "newCode": "4.13",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.09",
      "sourceKind": "mastery-k",
      "title": "Vào ngõ nhỏ góc hẹp từ đường chính",
      "reason": "Vào ngõ nhỏ góc hẹp từ đường chính"
    },
    {
      "newCode": "4.14",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.10",
      "sourceKind": "mastery-k",
      "title": "Rẽ tại giao lộ đông đúc hỗn hợp",
      "reason": "Rẽ tại giao lộ đông đúc hỗn hợp"
    },
    {
      "newCode": "4.15",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.11",
      "sourceKind": "mastery-k",
      "title": "Vào cua khi có xe máy bám sát phía trong",
      "reason": "Vào cua có xe máy bám sát phía trong"
    },
    {
      "newCode": "4.16",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.15",
      "sourceKind": "mastery-k",
      "title": "Vào cua khi khuất tầm nhìn (chưa thấy hết cuối cua)",
      "reason": "Vào cua khuất tầm nhìn chưa thấy cuối cua"
    },
    {
      "newCode": "4.17",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K1.18",
      "sourceKind": "mastery-k",
      "title": "Ôm cua trong vòng xuyến nhiều làn",
      "reason": "Ôm cua trong vòng xuyến nhiều làn"
    },
    {
      "newCode": "4.18",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K4.05",
      "sourceKind": "mastery-k",
      "title": "Chuyển làn cực êm không gây cảm giác \"tạt\" người",
      "reason": "Chuyển làn cực êm góc nhỏ 3-4 giây"
    },
    {
      "newCode": "4.19",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "guide",
      "legacyId": "K4.07",
      "sourceKind": "mastery-k",
      "title": "Vào cua và thoát cua không gây nghiêng lắc khó chịu",
      "reason": "Vào cua và thoát cua không gây nghiêng lắc"
    },
    {
      "newCode": "4.20",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "exercise",
      "legacyId": "K1.05",
      "sourceKind": "mastery-k",
      "title": "Quay đầu xe chữ U trên đường vừa",
      "reason": "Quay đầu xe chữ U trên đường rộng vừa"
    },
    {
      "newCode": "4.21",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "exercise",
      "legacyId": "K1.06",
      "sourceKind": "mastery-k",
      "title": "Quay đầu xe trên đường hẹp (quay 3 nhịp)",
      "reason": "Quay đầu xe 3 nhịp trên đường hẹp"
    },
    {
      "newCode": "4.22",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "exercise",
      "legacyId": "K1.07",
      "sourceKind": "mastery-k",
      "title": "Vào cua chữ S (2 khúc cua liên tiếp ngược chiều)",
      "reason": "Vào cua chữ S hai khúc liên tiếp ngược chiều"
    },
    {
      "newCode": "4.23",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "rw-uturn-median",
      "sourceKind": "real-world",
      "title": "Quay đầu chỗ mở dải phân cách",
      "reason": "Quay đầu chỗ mở dải phân cách thực tế"
    },
    {
      "newCode": "4.24",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "rw-uturn-narrow-alley",
      "sourceKind": "real-world",
      "title": "Quay đầu đường hẹp / ngõ nhỏ (tiến–lùi nhiều nhịp)",
      "reason": "Quay đầu trong ngõ hẹp nhiều nhịp tiến - lùi"
    },
    {
      "newCode": "4.25",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "rw-uturn-blind-intersection",
      "sourceKind": "real-world",
      "title": "Quay đầu gần giao lộ / khuất tầm nhìn",
      "reason": "Quay đầu gần giao lộ khuất tầm nhìn"
    },
    {
      "newCode": "4.26",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "rw-blind-multilane-merge",
      "sourceKind": "real-world",
      "title": "Chuyển làn nhiều lớp / nhập làn",
      "reason": "Chuyển làn nhiều lớp và nhập làn hỗn hợp"
    },
    {
      "newCode": "4.27",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "015",
      "sourceKind": "handbook-120",
      "title": "Xe phía trước đột ngột bật xi-nhan quay đầu chữ U",
      "reason": "Xe trước đột ngột bật xi-nhan quay đầu chữ U"
    },
    {
      "newCode": "4.28",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "017",
      "sourceKind": "handbook-120",
      "title": "Vào vòng xuyến bị xe máy kẹp phải và xe ô tô cắt ngang",
      "reason": "Vào vòng xuyến bị xe máy kẹp phải và ô tô cắt ngang"
    },
    {
      "newCode": "4.29",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "040",
      "sourceKind": "handbook-120",
      "title": "Xe tự chế/ba gác chở dài quay đầu giữa đường quê",
      "reason": "Xe ba gác chở dài quay đầu giữa đường quê"
    },
    {
      "newCode": "4.30",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "042",
      "sourceKind": "handbook-120",
      "title": "Xe từ đường nhánh tăng tốc nhập làn cao tốc",
      "reason": "Xe từ đường nhánh tăng tốc nhập làn cao tốc"
    },
    {
      "newCode": "4.31",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "048",
      "sourceKind": "handbook-120",
      "title": "Xe tải chuyển làn cắt ngang không bật xi-nhan",
      "reason": "Xe tải chuyển làn cắt ngang không bật xi-nhan"
    },
    {
      "newCode": "4.32",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "052",
      "sourceKind": "handbook-120",
      "title": "Xe con vượt ẩu kẹp vào khoảng trống giữa mình và xe trước",
      "reason": "Xe con vượt ẩu kẹp giữa khoảng trống khi chuyển làn"
    },
    {
      "newCode": "4.33",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "080",
      "sourceKind": "handbook-120",
      "title": "Quay đầu xe trên đường đèo hẹp có taluy âm",
      "reason": "Quay đầu xe trên đường đèo hẹp có taluy âm"
    },
    {
      "newCode": "4.34",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "089",
      "sourceKind": "handbook-120",
      "title": "Xe máy quay đầu bất ngờ qua khe mở dải phân cách quốc lộ",
      "reason": "Xe máy quay đầu bất ngờ qua khe dải phân cách"
    },
    {
      "newCode": "4.35",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "091",
      "sourceKind": "handbook-120",
      "title": "Xe container quay đầu dài chắn ngang cả 2 làn quốc lộ",
      "reason": "Xe container quay đầu dài chắn ngang 2 làn quốc lộ"
    },
    {
      "newCode": "4.36",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "096",
      "sourceKind": "handbook-120",
      "title": "Xe bồn/tải lớn phía trước rẽ phải vào trạm xăng bất ngờ",
      "reason": "Xe bồn/tải lớn phía trước rẽ phải đột ngột vào trạm xăng"
    },
    {
      "newCode": "4.37",
      "chapterNumber": 4,
      "chapterShortTitle": "Đánh lái & chuyển hướng",
      "role": "situation",
      "legacyId": "099",
      "sourceKind": "handbook-120",
      "title": "Xe phía trước bật xi-nhan trái giả vờ nhưng bất ngờ rẽ phải",
      "reason": "Xe trước bật xi-nhan trái nhưng bất ngờ rẽ phải"
    },
    {
      "newCode": "5.1",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "c-02",
      "sourceKind": "manual-ah",
      "title": "Căn bánh trái, giữ làn & tránh ổ gà, nắp cống, gờ giảm tốc",
      "reason": "Căn bánh trái, giữ làn và tránh ổ gà/nắp cống"
    },
    {
      "newCode": "5.2",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "c-03",
      "sourceKind": "manual-ah",
      "title": "Căn bánh phải, tránh hố ga & leo/xuống lề chéo an toàn",
      "reason": "Căn bánh phải, tránh hố ga và leo/xuống lề chéo"
    },
    {
      "newCode": "5.3",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "c-04",
      "sourceKind": "manual-ah",
      "title": "Căn tâm xe & ước lượng đầu xe / đuôi xe",
      "reason": "Căn tâm xe và ước lượng đầu/đuôi xe"
    },
    {
      "newCode": "5.4",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "c-05",
      "sourceKind": "manual-ah",
      "title": "Ước lượng khoảng cách với xe phía trước khi dừng",
      "reason": "Ước lượng khoảng cách đầu xe khi dừng sau xe khác"
    },
    {
      "newCode": "5.5",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "c-07",
      "sourceKind": "manual-ah",
      "title": "Tránh xe đối diện ở đường hẹp & cầu cống hẹp",
      "reason": "Tránh xe đối diện ở đường hẹp và cầu cống hẹp"
    },
    {
      "newCode": "5.6",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.01",
      "sourceKind": "mastery-k",
      "title": "Thông số kích thước thật Toyota Vios 2014–2018 & điểm mốc ngồi lái",
      "reason": "Thông số kích thước thật Toyota Vios 2014-2018"
    },
    {
      "newCode": "5.7",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.02",
      "sourceKind": "mastery-k",
      "title": "Tại sao ngồi ghế lái bên trái vẫn căn được chính xác bánh phải?",
      "reason": "Hình học vì sao ngồi ghế trái căn được bánh phải"
    },
    {
      "newCode": "5.8",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.03",
      "sourceKind": "mastery-k",
      "title": "Căn vị trí bánh trước bên trái bằng chân trái & vô lăng",
      "reason": "Căn bánh trước bên trái qua chân trái và vô lăng"
    },
    {
      "newCode": "5.9",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.04",
      "sourceKind": "mastery-k",
      "title": "Căn vị trí bánh trước bên phải (so sánh mốc kính & gạt mưa)",
      "reason": "Căn bánh trước bên phải theo mốc kính và gạt mưa"
    },
    {
      "newCode": "5.10",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.05",
      "sourceKind": "mastery-k",
      "title": "Căn khoảng cách đầu xe và cản trước Vios (dừng sau xe, sát tường)",
      "reason": "Căn khoảng cách cản trước và đầu xe Vios"
    },
    {
      "newCode": "5.11",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.06",
      "sourceKind": "mastery-k",
      "title": "Căn khoảng cách đuôi xe khi lùi (tay nắm cửa & gương trong)",
      "reason": "Căn khoảng cách đuôi xe qua tay nắm cửa và gương trong"
    },
    {
      "newCode": "5.12",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.07",
      "sourceKind": "mastery-k",
      "title": "Căn thân xe đi đúng giữa làn & quy tắc \"qua gương\" qua khe hẹp",
      "reason": "Căn thân xe giữa làn và quy tắc qua gương"
    },
    {
      "newCode": "5.13",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.08",
      "sourceKind": "mastery-k",
      "title": "Độ cắt cua trong của bánh sau (Offtracking) trên Vios",
      "reason": "Độ cắt cua trong của bánh sau (Offtracking) trên Vios"
    },
    {
      "newCode": "5.14",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.09",
      "sourceKind": "mastery-k",
      "title": "Bảng so sánh 11 phương pháp căn xe: ưu – nhược & điểm mù",
      "reason": "Bảng so sánh 11 phương pháp căn xe"
    },
    {
      "newCode": "5.15",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.12",
      "sourceKind": "mastery-k",
      "title": "Căn khi vượt xe máy và xe đạp trên đường hẹp Việt Nam",
      "reason": "Căn khe hở an toàn khi vượt xe máy và xe đạp"
    },
    {
      "newCode": "5.16",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.13",
      "sourceKind": "mastery-k",
      "title": "Căn khi đi qua 2 hàng xe đang chạy song song (đường nhiều làn)",
      "reason": "Căn đi giữa 2 hàng xe song song đường nhiều làn"
    },
    {
      "newCode": "5.17",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.14",
      "sourceKind": "mastery-k",
      "title": "Sai số căn xe khi thay đổi người lái, độ cao ghế hoặc lên xuống dốc",
      "reason": "Sai số căn xe khi đổi người lái, độ cao ghế hoặc dốc"
    },
    {
      "newCode": "5.18",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.15",
      "sourceKind": "mastery-k",
      "title": "Ảnh hưởng của loại lốp, áp suất lốp và tải nặng lên cảm nhận căn xe",
      "reason": "Ảnh hưởng của lốp, áp suất và tải trọng lên điểm căn"
    },
    {
      "newCode": "5.19",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "guide",
      "legacyId": "K5.18",
      "sourceKind": "mastery-k",
      "title": "Sai lầm phổ biến nhất khi căn xe: quá tin mẹo kính & quên liếc gương",
      "reason": "Sai lầm quá tin mẹo kính và quên liếc gương"
    },
    {
      "newCode": "5.20",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "exercise",
      "legacyId": "c-01",
      "sourceKind": "manual-ah",
      "title": "Tự hiệu chuẩn điểm căn xe bằng chai nước / cọc tiêu mềm",
      "reason": "Tự hiệu chuẩn điểm căn xe bằng chai nước/cọc mềm"
    },
    {
      "newCode": "5.21",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "exercise",
      "legacyId": "c-06",
      "sourceKind": "manual-ah",
      "title": "Đi qua cổng hẹp & đường có xe đỗ hai bên",
      "reason": "Đi qua cổng hẹp và đường có xe đỗ hai bên"
    },
    {
      "newCode": "5.22",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "exercise",
      "legacyId": "K5.16",
      "sourceKind": "mastery-k",
      "title": "Bài tập tự hiệu chỉnh mốc xe Vios trong sân vắng (15 phút)",
      "reason": "Bài tập tự hiệu chỉnh mốc xe Vios trong 15 phút"
    },
    {
      "newCode": "5.23",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "exercise",
      "legacyId": "K5.17",
      "sourceKind": "mastery-k",
      "title": "Căn qua cổng nhà hẹp hoặc lối vào có cua gắt sát tường",
      "reason": "Căn qua cổng nhà hẹp có góc cua gắt sát tường"
    },
    {
      "newCode": "5.24",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "rw-oncoming-narrow-2way",
      "sourceKind": "real-world",
      "title": "Đường 2 chiều hẹp không đủ tránh nhau",
      "reason": "Tránh nhau đường 2 chiều hẹp sát lề"
    },
    {
      "newCode": "5.25",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "rw-terrain-bridge-pothole",
      "sourceKind": "real-world",
      "title": "Qua cầu hẹp / ổ gà / nắp cống trơn",
      "reason": "Căn bánh qua cầu hẹp, ổ gà và nắp cống trơn"
    },
    {
      "newCode": "5.26",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "025",
      "sourceKind": "handbook-120",
      "title": "Tránh xe khách/tải ngược chiều trên đường bê tông hẹp",
      "reason": "Tránh xe khách/tải ngược chiều đường bê tông hẹp"
    },
    {
      "newCode": "5.27",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "027",
      "sourceKind": "handbook-120",
      "title": "Qua cầu hẹp nông thôn chỉ đủ 1 làn xe",
      "reason": "Căn xe qua cầu hẹp nông thôn chỉ đủ 1 làn"
    },
    {
      "newCode": "5.28",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "053",
      "sourceKind": "handbook-120",
      "title": "Đoạn cao tốc sửa chữa thu hẹp từ 3 làn còn 2 làn",
      "reason": "Thu hẹp từ 3 làn còn 2 làn khi cao tốc sửa chữa"
    },
    {
      "newCode": "5.29",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "077",
      "sourceKind": "handbook-120",
      "title": "Qua cầu treo/cầu sắt đèo hẹp ván gỗ rung lắc",
      "reason": "Qua cầu treo/cầu sắt đèo hẹp ván gỗ rung lắc"
    },
    {
      "newCode": "5.30",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "095",
      "sourceKind": "handbook-120",
      "title": "Đoạn quốc lộ đang thảm nhựa mới có ổ gà và gờ cao chênh làn",
      "reason": "Quốc lộ thảm nhựa mới có ổ gà và gờ chênh làn"
    },
    {
      "newCode": "5.31",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "098",
      "sourceKind": "handbook-120",
      "title": "Xe máy kẹp bên phải khi đi qua cầu hẹp quốc lộ",
      "reason": "Xe máy kẹp bên phải khi đi qua cầu hẹp quốc lộ"
    },
    {
      "newCode": "5.32",
      "chapterNumber": 5,
      "chapterShortTitle": "Căn xe & Vios",
      "role": "situation",
      "legacyId": "112",
      "sourceKind": "handbook-120",
      "title": "Xe con chệch bánh phải xuống mép đường thấp rồi giật lái lên lại",
      "reason": "Chệch bánh phải xuống mép đường thấp rồi lên lại"
    },
    {
      "newCode": "6.1",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "b-10",
      "sourceKind": "manual-ah",
      "title": "Đề-pa ngang dốc (kể cả bám đuôi) & hầm chung cư hẹp cua gắt",
      "reason": "Đề-pa ngang dốc và hầm chung cư hẹp cua gắt"
    },
    {
      "newCode": "6.2",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "e-09",
      "sourceKind": "manual-ah",
      "title": "Đi đúng mũi tên làn đường & tôn trọng vạch vàng liền",
      "reason": "Đi đúng mũi tên làn đường và vạch vàng liền"
    },
    {
      "newCode": "6.3",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "e-10",
      "sourceKind": "manual-ah",
      "title": "Đi đường quốc lộ & phòng xe thiếu đèn ban đêm",
      "reason": "Đi đường quốc lộ và phòng xe thiếu đèn ban đêm"
    },
    {
      "newCode": "6.4",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "e-11",
      "sourceKind": "manual-ah",
      "title": "Đi đường cao tốc: nhập làn, giữ làn & ra khỏi cao tốc",
      "reason": "Cao tốc: nhập làn, giữ làn và tách làn ra đúng lối"
    },
    {
      "newCode": "6.5",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "f-01",
      "sourceKind": "manual-ah",
      "title": "Khi nào ĐƯỢC PHÉP vượt & khi nào TUYỆT ĐỐI KHÔNG vượt?",
      "reason": "Khi nào được phép vượt và tuyệt đối không vượt"
    },
    {
      "newCode": "6.6",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "f-02",
      "sourceKind": "manual-ah",
      "title": "Đánh giá xe đối diện & khoảng trống thực tế trước khi vượt",
      "reason": "Đánh giá xe đối diện và khoảng trống trước khi vượt"
    },
    {
      "newCode": "6.7",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "f-03",
      "sourceKind": "manual-ah",
      "title": "Quy trình 5 giai đoạn vượt xe an toàn (không cắt đầu)",
      "reason": "Quy trình 5 bước vượt xe an toàn không cắt đầu"
    },
    {
      "newCode": "6.8",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "f-04",
      "sourceKind": "manual-ah",
      "title": "Khi nào BẮT BUỘC HỦY VƯỢT & xử lý chướng ngại bất ngờ",
      "reason": "Khi nào bắt buộc hủy vượt khẩn cấp"
    },
    {
      "newCode": "6.9",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K1.12",
      "sourceKind": "mastery-k",
      "title": "Vào cua trên đoạn đường đang lên dốc",
      "reason": "Vào cua trên đoạn đường đang lên dốc"
    },
    {
      "newCode": "6.10",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K1.13",
      "sourceKind": "mastery-k",
      "title": "Vào cua khi đường đang xuống dốc",
      "reason": "Vào cua khi đường đang xuống dốc"
    },
    {
      "newCode": "6.11",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K1.14",
      "sourceKind": "mastery-k",
      "title": "Cua tay áo trên đường đèo núi",
      "reason": "Cua tay áo trên đường đèo núi"
    },
    {
      "newCode": "6.12",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K2.09",
      "sourceKind": "mastery-k",
      "title": "Phanh khi xuống dốc dài (chống nóng cháy phanh)",
      "reason": "Phanh kết hợp phanh động cơ khi xuống dốc dài"
    },
    {
      "newCode": "6.13",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K3.14",
      "sourceKind": "mastery-k",
      "title": "Sang số trước khi vượt xe khác trên đường hai chiều",
      "reason": "Chọn số trước khi vượt trên đường hai chiều"
    },
    {
      "newCode": "6.14",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K3.18",
      "sourceKind": "mastery-k",
      "title": "Kiểm soát côn khi đi qua gờ giảm tốc và dốc cầu",
      "reason": "Kiểm soát côn qua gờ giảm tốc và dốc cầu"
    },
    {
      "newCode": "6.15",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K6.01",
      "sourceKind": "mastery-k",
      "title": "Qua trạm thu phí không dừng (ETC) đúng làn & đúng cự ly barie",
      "reason": "Qua trạm thu phí không dừng (ETC) đúng làn và cự ly"
    },
    {
      "newCode": "6.16",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K6.06",
      "sourceKind": "mastery-k",
      "title": "Nhập làn cao tốc từ đường dẫn (tăng tốc đồng nhịp)",
      "reason": "Nhập làn cao tốc đồng tốc từ đường dẫn"
    },
    {
      "newCode": "6.17",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "guide",
      "legacyId": "K6.07",
      "sourceKind": "mastery-k",
      "title": "Thoát khỏi cao tốc đúng lối ra (tránh lỡ rẽ gấp & cấm lùi)",
      "reason": "Thoát khỏi cao tốc đúng lối ra, cấm lùi"
    },
    {
      "newCode": "6.18",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "exercise",
      "legacyId": "K1.19",
      "sourceKind": "mastery-k",
      "title": "Cua xoắn ốc xuống hầm gửi xe chung cư",
      "reason": "Cua xoắn ốc xuống hầm gửi xe chung cư"
    },
    {
      "newCode": "6.19",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "exercise",
      "legacyId": "K1.20",
      "sourceKind": "mastery-k",
      "title": "Đánh lái chéo lên dốc cao tránh cạ gầm mũi xe",
      "reason": "Đánh lái chéo lên dốc cao tránh cạ gầm mũi Vios"
    },
    {
      "newCode": "6.20",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "exercise",
      "legacyId": "K3.10",
      "sourceKind": "mastery-k",
      "title": "Đề-pa ngang dốc bằng phanh tay (chống tụt dốc tuyệt đối)",
      "reason": "Đề-pa ngang dốc bằng phanh tay chống tụt"
    },
    {
      "newCode": "6.21",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "exercise",
      "legacyId": "K3.11",
      "sourceKind": "mastery-k",
      "title": "Đề-pa dốc thoai thoải bằng chân phanh (không phanh tay)",
      "reason": "Đề-pa dốc thoai thoải bằng chân phanh"
    },
    {
      "newCode": "6.22",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "rw-terrain-hill-tailgate",
      "sourceKind": "real-world",
      "title": "Đề-pa / dừng-khởi hành trên dốc cao, dốc hẹp, xe bám đuôi",
      "reason": "Dừng và đề-pa trên dốc cao có xe bám đuôi"
    },
    {
      "newCode": "6.23",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "rw-oncoming-cut-corner",
      "sourceKind": "real-world",
      "title": "Tránh xe ngược chiều lấn làn ở khúc cua",
      "reason": "Tránh xe ngược chiều cắt cua lấn làn"
    },
    {
      "newCode": "6.24",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "rw-encroach-headon-overtake",
      "sourceKind": "real-world",
      "title": "Xe đối diện vượt ẩu / lấn làn trực diện",
      "reason": "Xe đối diện vượt ẩu lấn làn trực diện"
    },
    {
      "newCode": "6.25",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "043",
      "sourceKind": "handbook-120",
      "title": "Tự nhập làn vào cao tốc từ đường dẫn tăng tốc",
      "reason": "Tự nhập làn vào cao tốc từ đường dẫn tăng tốc"
    },
    {
      "newCode": "6.26",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "046",
      "sourceKind": "handbook-120",
      "title": "Xe con đi sai lối lùi hoặc quay đầu trên cao tốc",
      "reason": "Xe con đi sai lối lùi hoặc quay đầu trên cao tốc"
    },
    {
      "newCode": "6.27",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "047",
      "sourceKind": "handbook-120",
      "title": "Xe đi ngược chiều xuất hiện hiếm gặp trên làn sát dải phân cách",
      "reason": "Xe đi ngược chiều trên làn sát dải phân cách cao tốc"
    },
    {
      "newCode": "6.28",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "051",
      "sourceKind": "handbook-120",
      "title": "Thoát khỏi cao tốc đúng lối ra khi đang ở làn trong cùng",
      "reason": "Thoát cao tốc đúng lối ra khi đang ở làn trong"
    },
    {
      "newCode": "6.29",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "061",
      "sourceKind": "handbook-120",
      "title": "Đổ đèo dốc dài đúng số thấp (phanh động cơ)",
      "reason": "Đổ đèo dốc dài đúng số thấp giữ phanh"
    },
    {
      "newCode": "6.30",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "062",
      "sourceKind": "handbook-120",
      "title": "Vào cua tay áo khuất tầm nhìn gặp xe tải lấn làn",
      "reason": "Cua tay áo khuất tầm nhìn gặp xe tải lấn làn"
    },
    {
      "newCode": "6.31",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "063",
      "sourceKind": "handbook-120",
      "title": "Đề-pa leo dốc đèo hẹp có xe bám sát đuôi",
      "reason": "Đề-pa leo dốc đèo hẹp có xe bám sát đuôi"
    },
    {
      "newCode": "6.32",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "066",
      "sourceKind": "handbook-120",
      "title": "Xe đầu kéo / xe khách xuống dốc mất đà bò chậm trước mũi",
      "reason": "Xe đầu kéo/xe khách xuống dốc mất đà bò chậm"
    },
    {
      "newCode": "6.33",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "075",
      "sourceKind": "handbook-120",
      "title": "Đỗ xe tạm ngắm cảnh hoặc nghỉ dọc đường đèo có độ dốc",
      "reason": "Đỗ xe tạm nghỉ dọc đường đèo có độ dốc"
    },
    {
      "newCode": "6.34",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "076",
      "sourceKind": "handbook-120",
      "title": "Xe bán tải/tải nhỏ tụt số giữa dốc gắt đứng khựng",
      "reason": "Xe bán tải/tải nhỏ tụt số đứng khựng giữa dốc gắt"
    },
    {
      "newCode": "6.35",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "081",
      "sourceKind": "handbook-120",
      "title": "Vượt xe tải/container trên quốc lộ 2 chiều không dải phân cách",
      "reason": "Vượt xe tải/container trên quốc lộ 2 chiều"
    },
    {
      "newCode": "6.36",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "082",
      "sourceKind": "handbook-120",
      "title": "Buộc phải hủy vượt khi xe ngược chiều bất ngờ xuất hiện",
      "reason": "Hủy vượt khẩn cấp khi xe ngược chiều xuất hiện"
    },
    {
      "newCode": "6.37",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "092",
      "sourceKind": "handbook-120",
      "title": "Đường quốc lộ 2 làn, vạch vàng liền cấm vượt đoạn cầu dài",
      "reason": "Quốc lộ 2 làn có vạch vàng liền cấm vượt đoạn cầu"
    },
    {
      "newCode": "6.38",
      "chapterNumber": 6,
      "chapterShortTitle": "Thực tế & đường trường",
      "role": "situation",
      "legacyId": "094",
      "sourceKind": "handbook-120",
      "title": "Xe con vượt ẩu từ làn đối diện lao thẳng trên quốc lộ 2 làn",
      "reason": "Xe con vượt ẩu từ làn đối diện lao thẳng quốc lộ"
    },
    {
      "newCode": "7.1",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-01",
      "sourceKind": "manual-ah",
      "title": "Đi phố đông & khi bị xe máy chen hai bên",
      "reason": "Đi phố đông và xử lý khi xe máy chen hai bên"
    },
    {
      "newCode": "7.2",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-02",
      "sourceKind": "manual-ah",
      "title": "Qua chợ, cổng trường học & khu dân cư",
      "reason": "Đi qua chợ, cổng trường học và khu dân cư"
    },
    {
      "newCode": "7.3",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-03",
      "sourceKind": "manual-ah",
      "title": "Qua giao lộ không đèn & nhường xe bên phải",
      "reason": "Qua giao lộ không đèn và quy tắc nhường bên phải"
    },
    {
      "newCode": "7.4",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-04",
      "sourceKind": "manual-ah",
      "title": "Đèn đỏ, đèn vàng & không cố vượt khi ngã tư đang kẹt",
      "reason": "Đèn đỏ, đèn vàng và không cố vượt khi ngã tư kẹt"
    },
    {
      "newCode": "7.5",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-06",
      "sourceKind": "manual-ah",
      "title": "Chấp hành hiệu lệnh CSGT & giao cắt đường sắt",
      "reason": "Chấp hành hiệu lệnh CSGT và giao cắt đường sắt"
    },
    {
      "newCode": "7.6",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-07",
      "sourceKind": "manual-ah",
      "title": "Xe đỗ sát lề & xe buýt đang đón trả khách",
      "reason": "Đi qua xe đỗ sát lề và xe buýt đang trả khách"
    },
    {
      "newCode": "7.7",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "e-08",
      "sourceKind": "manual-ah",
      "title": "Nhường đường cho xe ưu tiên (cứu thương, cứu hỏa)",
      "reason": "Nhường đường đúng cách cho xe ưu tiên"
    },
    {
      "newCode": "7.8",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "h-03",
      "sourceKind": "manual-ah",
      "title": "Xe đối diện bật đèn pha chói mắt & đi đêm đúng đèn cốt",
      "reason": "Đối phó xe đối diện bật đèn pha chói mắt ban đêm"
    },
    {
      "newCode": "7.9",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "h-04",
      "sourceKind": "manual-ah",
      "title": "Mất tầm nhìn: sương mù dày, kính mờ mưa & khói rơm rạ",
      "reason": "Tầm nhìn kém: sương mù dày, kính mờ mưa, khói rơm"
    },
    {
      "newCode": "7.10",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "h-06",
      "sourceKind": "manual-ah",
      "title": "Đường ngập sâu & vũng nước che ổ gà",
      "reason": "Đánh giá đường ngập sâu và vũng nước che ổ gà"
    },
    {
      "newCode": "7.11",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K1.16",
      "sourceKind": "mastery-k",
      "title": "Vào cua khi đường trơn, ướt hoặc có sỏi cát",
      "reason": "Vào cua khi mặt đường ướt, trơn hoặc có sỏi cát"
    },
    {
      "newCode": "7.12",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.02",
      "sourceKind": "mastery-k",
      "title": "Gặp xe máy đi ngược chiều bất ngờ trên đường một chiều / làn sát dải",
      "reason": "Xe máy đi ngược chiều bất ngờ sát dải phân cách"
    },
    {
      "newCode": "7.13",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.03",
      "sourceKind": "mastery-k",
      "title": "Qua đoạn đường đang thi công, rào tôn và tấm thép trơn",
      "reason": "Qua công trình thi công, rào tôn và tấm thép trơn"
    },
    {
      "newCode": "7.14",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.04",
      "sourceKind": "mastery-k",
      "title": "Đánh giá độ sâu và kỹ thuật đi qua đoạn đường ngập nước",
      "reason": "Đánh giá độ sâu và kỹ thuật lội ngập tránh thủy kích Vios"
    },
    {
      "newCode": "7.15",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.05",
      "sourceKind": "mastery-k",
      "title": "Xử lý khi bị đèn pha xe đối diện chiếu chói ban đêm",
      "reason": "Xử lý bị đèn pha đối diện chiếu chói ban đêm"
    },
    {
      "newCode": "7.16",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.08",
      "sourceKind": "mastery-k",
      "title": "Tránh xe buýt ra/vào trạm và khách bước xuống đột ngột",
      "reason": "Tránh xe buýt ra/vào trạm và khách xuống bất ngờ"
    },
    {
      "newCode": "7.17",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.09",
      "sourceKind": "mastery-k",
      "title": "Thoát khỏi vùng điểm mù của xe tải, container và xe khách dài",
      "reason": "Thoát vùng điểm mù xe tải, container và xe khách dài"
    },
    {
      "newCode": "7.18",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.10",
      "sourceKind": "mastery-k",
      "title": "Qua đường ngang giao nhau với đường sắt không có rào chắn",
      "reason": "Qua đường ngang đường sắt không có rào chắn"
    },
    {
      "newCode": "7.19",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.11",
      "sourceKind": "mastery-k",
      "title": "Qua khu chợ cóc, trường học và giờ tan tầm đông trẻ nhỏ",
      "reason": "Qua chợ cóc, cổng trường giờ tan tầm"
    },
    {
      "newCode": "7.20",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.12",
      "sourceKind": "mastery-k",
      "title": "Xử lý xe ô tô đỗ ven đường bất ngờ mở tung cánh cửa",
      "reason": "Phòng tránh xe đỗ ven đường bất ngờ mở tung cửa"
    },
    {
      "newCode": "7.21",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.13",
      "sourceKind": "mastery-k",
      "title": "Tránh bẫy chuyển làn/tạt đầu và xi-nhan giả của xe phía trước",
      "reason": "Tránh bẫy xi-nhan giả và tạt đầu xe phía trước"
    },
    {
      "newCode": "7.22",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.15",
      "sourceKind": "mastery-k",
      "title": "Tránh nhau với xe chở hàng cồng kềnh, xe ba gác và súc vật vùng quê",
      "reason": "Tránh xe chở hàng cồng kềnh, ba gác và gia súc"
    },
    {
      "newCode": "7.23",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "guide",
      "legacyId": "K6.16",
      "sourceKind": "mastery-k",
      "title": "Đọc biển báo, đèn đỏ, nhường đường theo Luật 36/2024 & NĐ 168/2024",
      "reason": "Biển báo, đèn đỏ, nhường đường theo Luật 36/2024 & NĐ 168/2024"
    },
    {
      "newCode": "7.24",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "rw-oncoming-truck-wind",
      "sourceKind": "real-world",
      "title": "Gặp xe tải / khách / container tạo gió & văng nước",
      "reason": "Gặp xe tải/container tạo luồng gió và văng nước"
    },
    {
      "newCode": "7.25",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "rw-encroach-blocked-lane",
      "sourceKind": "real-world",
      "title": "Làn đường bị chắn do xe đỗ / sự cố / công trình",
      "reason": "Làn đường bị chắn bởi xe đỗ, sự cố hoặc công trình"
    },
    {
      "newCode": "7.26",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "rw-blind-truck-parallel",
      "sourceKind": "real-world",
      "title": "Đi song song xe tải / container",
      "reason": "Đi song song xe tải/container và vùng điểm mù"
    },
    {
      "newCode": "7.27",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "rw-blind-motorbike-roundabout",
      "sourceKind": "real-world",
      "title": "Xe máy kẹp 2 bên / vượt phải khi vào cua hoặc vòng xuyến",
      "reason": "Xe máy kẹp 2 bên khi vào cua hoặc vòng xuyến"
    },
    {
      "newCode": "7.28",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "rw-terrain-rain-flood-glare",
      "sourceKind": "real-world",
      "title": "Mưa lớn / ngập nhẹ / ban đêm chói đèn pha",
      "reason": "Mưa lớn, ngập nhẹ và đèn pha chói ban đêm"
    },
    {
      "newCode": "7.29",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "001",
      "sourceKind": "handbook-120",
      "title": "Người đi bộ bước khuất sau xe tải đỗ ven đường",
      "reason": "Người đi bộ bước ra từ sau xe tải đỗ ven đường"
    },
    {
      "newCode": "7.30",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "002",
      "sourceKind": "handbook-120",
      "title": "Người đi bộ băng ngang sau lưng xe buýt vừa rẽ",
      "reason": "Người đi bộ băng ngang sau xe buýt vừa rẽ"
    },
    {
      "newCode": "7.31",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "006",
      "sourceKind": "handbook-120",
      "title": "Xe buýt bật xi-nhan rời bến nhập làn trái",
      "reason": "Xe buýt bật xi-nhan rời bến nhập làn trái"
    },
    {
      "newCode": "7.32",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "008",
      "sourceKind": "handbook-120",
      "title": "Xe đạp từ hẻm trái băng thẳng qua giao lộ",
      "reason": "Xe đạp từ hẻm trái băng qua giao lộ"
    },
    {
      "newCode": "7.33",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "009",
      "sourceKind": "handbook-120",
      "title": "Xe ô tô ngược chiều lấn vạch vượt tại giao lộ đông",
      "reason": "Ô tô ngược chiều lấn vạch vượt tại giao lộ đông"
    },
    {
      "newCode": "7.34",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "010",
      "sourceKind": "handbook-120",
      "title": "Xe con đỗ lề mở cửa đột ngột phía làn xe chạy",
      "reason": "Xe con đỗ lề mở cửa đột ngột phía làn chạy"
    },
    {
      "newCode": "7.35",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "011",
      "sourceKind": "handbook-120",
      "title": "Xe trộn bê tông/xe tải rẽ phải chậm, đuôi quét rộng",
      "reason": "Xe tải/trộn bê tông rẽ phải chậm đuôi quét rộng"
    },
    {
      "newCode": "7.36",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "014",
      "sourceKind": "handbook-120",
      "title": "Xe cấp cứu bật còi hú xin nhường đường sau lưng",
      "reason": "Xe cấp cứu bật còi hú xin nhường đường phía sau"
    },
    {
      "newCode": "7.37",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "018",
      "sourceKind": "handbook-120",
      "title": "Đoạn phố thi công thu hẹp làn đột ngột ban đêm",
      "reason": "Đoạn phố thi công thu hẹp làn ban đêm"
    },
    {
      "newCode": "7.38",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "019",
      "sourceKind": "handbook-120",
      "title": "Đường phố mưa lớn gây nước bắn mờ kính và trơn trượt",
      "reason": "Mưa lớn bắn mờ kính và đường phố trơn trượt"
    },
    {
      "newCode": "7.39",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "020",
      "sourceKind": "handbook-120",
      "title": "Xe máy đi ngược chiều sát dải phân cách giờ tan tầm",
      "reason": "Xe máy đi ngược chiều sát dải phân cách giờ tan tầm"
    },
    {
      "newCode": "7.40",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "022",
      "sourceKind": "handbook-120",
      "title": "Xe công nông / máy cày ra từ đường đất ruộng",
      "reason": "Xe công nông/máy cày từ đường đất ra đường chính"
    },
    {
      "newCode": "7.41",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "024",
      "sourceKind": "handbook-120",
      "title": "Qua ngã ba nông thôn bị bụi cây che kín tầm nhìn",
      "reason": "Ngã ba nông thôn bị bụi cây che kín tầm nhìn"
    },
    {
      "newCode": "7.42",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "026",
      "sourceKind": "handbook-120",
      "title": "Xe máy chở hàng cồng kềnh lảo đảo trước đầu",
      "reason": "Xe máy chở hàng cồng kềnh lảo đảo phía trước"
    },
    {
      "newCode": "7.43",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "028",
      "sourceKind": "handbook-120",
      "title": "Đoạn đường nông thôn phơi rơm rạ / thóc chiếm mặt đường",
      "reason": "Đường nông thôn phơi rơm rạ chiếm mặt đường"
    },
    {
      "newCode": "7.44",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "029",
      "sourceKind": "handbook-120",
      "title": "Khói đốt rơm rạ mù mịt phủ kín đoạn đường thẳng",
      "reason": "Khói đốt rơm rạ mù mịt trên đường thẳng"
    },
    {
      "newCode": "7.45",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "030",
      "sourceKind": "handbook-120",
      "title": "Vũng nước đục che ổ gà sâu trên đường đất pha nhựa",
      "reason": "Vũng nước đục che ổ gà sâu trên đường liên xã"
    },
    {
      "newCode": "7.46",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "031",
      "sourceKind": "handbook-120",
      "title": "Xe đạp điện học sinh tan trường tụ tập giữa đường",
      "reason": "Xe đạp điện học sinh tan trường tụ tập giữa đường"
    },
    {
      "newCode": "7.47",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "032",
      "sourceKind": "handbook-120",
      "title": "Vào khúc cua đường làng gặp người đi bộ ôm cua trái",
      "reason": "Khúc cua đường làng có người đi bộ ôm cua trái"
    },
    {
      "newCode": "7.48",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "033",
      "sourceKind": "handbook-120",
      "title": "Đường làng ban đêm không đèn đường, người đi xe đạp không đèn phản quang",
      "reason": "Người đi xe đạp không đèn phản quang ban đêm"
    },
    {
      "newCode": "7.49",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "034",
      "sourceKind": "handbook-120",
      "title": "Xe máy từ đường đê lao dốc xuống nhập đường liên xã",
      "reason": "Xe máy lao dốc từ đường đê nhập đường liên xã"
    },
    {
      "newCode": "7.50",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "035",
      "sourceKind": "handbook-120",
      "title": "Đoạn đường đê trơn bùn đất sét sau mưa",
      "reason": "Đường đê trơn bùn đất sét sau mưa"
    },
    {
      "newCode": "7.51",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "037",
      "sourceKind": "handbook-120",
      "title": "Xe máy chở rơm/cỏ cao khuất tầm nhìn phía sau",
      "reason": "Xe máy chở rơm/cỏ cao khuất tầm nhìn phía sau"
    },
    {
      "newCode": "7.52",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "038",
      "sourceKind": "handbook-120",
      "title": "Trời chạng vạng nắng xiên chói mắt thẳng kính lái",
      "reason": "Trời chạng vạng nắng xiên chói kính lái"
    },
    {
      "newCode": "7.53",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "039",
      "sourceKind": "handbook-120",
      "title": "Đường quê không rào chắn có đường sắt băng ngang",
      "reason": "Đường quê giao đường sắt không có rào chắn"
    },
    {
      "newCode": "7.54",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "044",
      "sourceKind": "handbook-120",
      "title": "Xe bị hư dừng khẩn cấp ở làn phải sát dải dừng",
      "reason": "Xe hư dừng khẩn cấp ở làn phải sát dải dừng"
    },
    {
      "newCode": "7.55",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "055",
      "sourceKind": "handbook-120",
      "title": "Vào hầm đường bộ trên cao tốc mất thích nghi ánh sáng",
      "reason": "Vào hầm đường bộ mất thích nghi ánh sáng"
    },
    {
      "newCode": "7.56",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "056",
      "sourceKind": "handbook-120",
      "title": "Gió ngang mạnh khi vượt xe khách/container trên cầu cạn cao tốc",
      "reason": "Gió ngang mạnh khi vượt xe khách/container cầu cạn"
    },
    {
      "newCode": "7.57",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "057",
      "sourceKind": "handbook-120",
      "title": "Đoạn cao tốc sương mù dày vào sáng sớm",
      "reason": "Đoạn cao tốc sương mù dày sáng sớm"
    },
    {
      "newCode": "7.58",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "065",
      "sourceKind": "handbook-120",
      "title": "Sương mù dày đặc trên đỉnh đèo tầm nhìn dưới 20 m",
      "reason": "Sương mù dày trên đỉnh đèo tầm nhìn dưới 20 m"
    },
    {
      "newCode": "7.59",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "068",
      "sourceKind": "handbook-120",
      "title": "Trời mưa xối trên đèo tạo dòng nước xiết chảy ngang mặt đường",
      "reason": "Mưa xối trên đèo tạo dòng nước xiết ngang đường"
    },
    {
      "newCode": "7.60",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "069",
      "sourceKind": "handbook-120",
      "title": "Xe máy phượt đổ đèo cắt cua lấn sang làn ngược chiều",
      "reason": "Xe máy đổ đèo cắt cua lấn sang làn ngược chiều"
    },
    {
      "newCode": "7.61",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "072",
      "sourceKind": "handbook-120",
      "title": "Trời tối trên đèo gặp xe ngược chiều pha sáng chói giữa cua",
      "reason": "Trời tối trên đèo gặp đèn pha chói giữa khúc cua"
    },
    {
      "newCode": "7.62",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "073",
      "sourceKind": "handbook-120",
      "title": "Đoạn đèo đất đỏ ướt trơn sau cơn mưa rào",
      "reason": "Đường đèo đất đỏ ướt trơn sau cơn mưa rào"
    },
    {
      "newCode": "7.63",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "074",
      "sourceKind": "handbook-120",
      "title": "Học sinh vùng cao đi bộ sát mép đường đèo ngược chiều",
      "reason": "Học sinh đi bộ sát mép đường đèo ngược chiều"
    },
    {
      "newCode": "7.64",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "083",
      "sourceKind": "handbook-120",
      "title": "Xe máy từ đường nhánh khu công nghiệp lao thẳng ra quốc lộ",
      "reason": "Xe máy từ nhánh khu công nghiệp lao ra quốc lộ"
    },
    {
      "newCode": "7.65",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "084",
      "sourceKind": "handbook-120",
      "title": "Xe khách đường dài dừng bắt khách bất ngờ ven quốc lộ",
      "reason": "Xe khách dừng bắt khách bất ngờ ven quốc lộ"
    },
    {
      "newCode": "7.66",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "085",
      "sourceKind": "handbook-120",
      "title": "Xe tải chạy ban đêm không đèn hậu trên quốc lộ",
      "reason": "Xe tải chạy ban đêm không đèn hậu trên quốc lộ"
    },
    {
      "newCode": "7.67",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "086",
      "sourceKind": "handbook-120",
      "title": "Xe đối diện bật đèn pha chói mắt liên tục trên quốc lộ",
      "reason": "Xe đối diện bật pha chói liên tục trên quốc lộ"
    },
    {
      "newCode": "7.68",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "087",
      "sourceKind": "handbook-120",
      "title": "Qua đoạn đường sắt có rào chắn & chuông cảnh báo trên quốc lộ",
      "reason": "Qua đường sắt có rào chắn và chuông cảnh báo"
    },
    {
      "newCode": "7.69",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "088",
      "sourceKind": "handbook-120",
      "title": "Xe tải đi qua vũng nước lớn tạt sóng bùn sang kính lái",
      "reason": "Xe tải qua vũng nước lớn tạt bùn lên kính lái"
    },
    {
      "newCode": "7.70",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "090",
      "sourceKind": "handbook-120",
      "title": "Qua khu đông dân cư trên quốc lộ có chợ họp sát mép đường",
      "reason": "Khu đông dân cư có chợ họp sát mép quốc lộ"
    },
    {
      "newCode": "7.71",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "093",
      "sourceKind": "handbook-120",
      "title": "Xe ben chở đất cát rơi vãi/phủ bụi mù trước mũi trên quốc lộ",
      "reason": "Xe ben chở đất cát rơi vãi phủ bụi mù trước mũi"
    },
    {
      "newCode": "7.72",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "100",
      "sourceKind": "handbook-120",
      "title": "Đường quốc lộ gặp CSGT ra hiệu dừng kiểm tra hoặc điều tiết",
      "reason": "Gặp CSGT ra hiệu dừng kiểm tra hoặc điều tiết"
    },
    {
      "newCode": "7.73",
      "chapterNumber": 7,
      "chapterShortTitle": "Giao thông Việt Nam",
      "role": "situation",
      "legacyId": "103",
      "sourceKind": "handbook-120",
      "title": "Đường ngập sâu ngang nửa bánh xe sau mưa bão",
      "reason": "Đường ngập sâu ngang nửa bánh xe sau mưa bão"
    },
    {
      "newCode": "8.1",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "d-07",
      "sourceKind": "manual-ah",
      "title": "Tránh xe máy, người đi bộ & không đánh lái quá mức",
      "reason": "Tránh xe máy, người đi bộ và không đánh lái quá mức"
    },
    {
      "newCode": "8.2",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-01",
      "sourceKind": "manual-ah",
      "title": "Xe trước phanh gấp & xe bên cạnh tạt đầu bất ngờ",
      "reason": "Phản xạ khi xe trước phanh gấp và xe cạnh tạt đầu"
    },
    {
      "newCode": "8.3",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-02",
      "sourceKind": "manual-ah",
      "title": "Trẻ em chạy ra & người đi bộ qua vạch bất ngờ",
      "reason": "Xử lý trẻ em chạy ra và người đi bộ bất ngờ"
    },
    {
      "newCode": "8.4",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-05",
      "sourceKind": "manual-ah",
      "title": "Đường mưa trơn & hiện tượng trượt nước (mất lái tạm thời)",
      "reason": "Đường mưa trơn và hiện tượng trượt nước (mất lái tạm thời)"
    },
    {
      "newCode": "8.5",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-07",
      "sourceKind": "manual-ah",
      "title": "Chướng ngại vật rơi trên đường & gia súc băng ngang",
      "reason": "Vật cản rơi trên đường và gia súc băng ngang"
    },
    {
      "newCode": "8.6",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-08",
      "sourceKind": "manual-ah",
      "title": "Nổ lốp tốc độ cao & kiểm tra lốp phồng trước khi đi",
      "reason": "Xử lý nổ lốp tốc độ cao và phát hiện lốp phồng"
    },
    {
      "newCode": "8.7",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-09",
      "sourceKind": "manual-ah",
      "title": "Phanh bất thường / mất phanh & kẹt bàn đạp do thảm sàn",
      "reason": "Xử lý mất phanh và kẹt bàn đạp do thảm sàn"
    },
    {
      "newCode": "8.8",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-10",
      "sourceKind": "manual-ah",
      "title": "Động cơ quá nhiệt (bốc hơi nước từ nắp capo)",
      "reason": "Động cơ quá nhiệt bốc hơi nước từ nắp capo"
    },
    {
      "newCode": "8.9",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-11",
      "sourceKind": "manual-ah",
      "title": "Xe chết máy giữa giao lộ & xe hỏng / hết xăng giữa đường",
      "reason": "Xe chết máy giữa giao lộ và xe hỏng giữa đường"
    },
    {
      "newCode": "8.10",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "h-12",
      "sourceKind": "manual-ah",
      "title": "Mệt mỏi, buồn ngủ khi lái đường dài & ban đêm",
      "reason": "Phòng tránh mệt mỏi, buồn ngủ đường dài và ban đêm"
    },
    {
      "newCode": "8.11",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.04",
      "sourceKind": "mastery-k",
      "title": "Phanh khi xe máy bất ngờ cắt ngang đầu xe",
      "reason": "Phanh khẩn cấp khi xe máy cắt ngang đầu xe"
    },
    {
      "newCode": "8.12",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.05",
      "sourceKind": "mastery-k",
      "title": "Phanh khi có người đi bộ băng qua đường",
      "reason": "Phanh khẩn cấp khi người đi bộ băng qua đường"
    },
    {
      "newCode": "8.13",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.06",
      "sourceKind": "mastery-k",
      "title": "Phanh khi phát hiện chướng ngại vật ở khoảng cách vừa",
      "reason": "Phanh khi phát hiện chướng ngại vật khoảng cách vừa"
    },
    {
      "newCode": "8.14",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.07",
      "sourceKind": "mastery-k",
      "title": "Phanh khẩn cấp khi xe trước phanh gấp đột ngột",
      "reason": "Phanh khẩn cấp khi xe trước phanh gấp đột ngột"
    },
    {
      "newCode": "8.15",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.08",
      "sourceKind": "mastery-k",
      "title": "Phanh trên đường ướt hoặc trơn trượt",
      "reason": "Phanh an toàn trên mặt đường ướt hoặc trơn trượt"
    },
    {
      "newCode": "8.16",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.10",
      "sourceKind": "mastery-k",
      "title": "Phanh khi bắt buộc đang nằm trong khúc cua",
      "reason": "Phanh kiểm soát khi bắt buộc đang nằm trong khúc cua"
    },
    {
      "newCode": "8.17",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.11",
      "sourceKind": "mastery-k",
      "title": "Giữ xe cân bằng khi xe có dấu hiệu mất ổn định",
      "reason": "Giữ cân bằng khi xe có dấu hiệu văng đuôi/mất ổn định"
    },
    {
      "newCode": "8.18",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.12",
      "sourceKind": "mastery-k",
      "title": "Phanh khẩn cấp trên xe có ABS (không nhấp nhả)",
      "reason": "Phanh khẩn cấp trên xe CÓ ABS (giữ chặt không nhấp)"
    },
    {
      "newCode": "8.19",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K2.13",
      "sourceKind": "mastery-k",
      "title": "Phanh khẩn cấp trên xe KHÔNG có ABS",
      "reason": "Phanh khẩn cấp trên xe KHÔNG có ABS (phanh ngưỡng)"
    },
    {
      "newCode": "8.20",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "guide",
      "legacyId": "K6.14",
      "sourceKind": "mastery-k",
      "title": "Xử lý xe có nguy cơ hỏng hóc / nổ lốp đột ngột khi đang chạy",
      "reason": "Xử lý xe có dấu hiệu hỏng hóc/nổ lốp khi đang chạy"
    },
    {
      "newCode": "8.21",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "exercise",
      "legacyId": "K1.17",
      "sourceKind": "mastery-k",
      "title": "Đánh lái tránh chướng ngại vật rồi trả lại làn",
      "reason": "Đánh lái tránh chướng ngại vật rồi trả lại làn an toàn"
    },
    {
      "newCode": "8.22",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "rw-encroach-cutin",
      "sourceKind": "real-world",
      "title": "Xe máy / ô tô cùng chiều tạt đầu đột ngột",
      "reason": "Xe máy/ô tô cùng chiều tạt đầu đột ngột"
    },
    {
      "newCode": "8.23",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "004",
      "sourceKind": "handbook-120",
      "title": "Ô tô con từ nhánh ngõ bất ngờ lao ra ngã ba",
      "reason": "Ô tô từ nhánh ngõ bất ngờ lao ra ngã ba"
    },
    {
      "newCode": "8.24",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "005",
      "sourceKind": "handbook-120",
      "title": "Xe máy đột ngột lách từ làn trong ra trước đầu",
      "reason": "Xe máy đột ngột lách từ làn trong ra trước đầu"
    },
    {
      "newCode": "8.25",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "007",
      "sourceKind": "handbook-120",
      "title": "Xe phía trước phanh gấp đột ngột do xe máy cắt ngang",
      "reason": "Xe trước phanh gấp do xe máy cắt ngang"
    },
    {
      "newCode": "8.26",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "012",
      "sourceKind": "handbook-120",
      "title": "Trẻ em chạy đuổi theo quả bóng từ vỉa hè ra lòng đường",
      "reason": "Trẻ em đuổi bóng chạy từ vỉa hè ra lòng đường"
    },
    {
      "newCode": "8.27",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "021",
      "sourceKind": "handbook-120",
      "title": "Đàn gia súc bất ngờ băng ngang đường làng",
      "reason": "Đàn gia súc bất ngờ băng ngang đường làng"
    },
    {
      "newCode": "8.28",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "023",
      "sourceKind": "handbook-120",
      "title": "Chó băng ngang đường bất ngờ sát đầu xe",
      "reason": "Chó băng ngang đường bất ngờ sát đầu xe"
    },
    {
      "newCode": "8.29",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "036",
      "sourceKind": "handbook-120",
      "title": "Xe tải đi ngược chiều vượt mặt trong khúc cua đường làng",
      "reason": "Xe tải ngược chiều vượt mặt ngay trong khúc cua"
    },
    {
      "newCode": "8.30",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "045",
      "sourceKind": "handbook-120",
      "title": "Vật rơi từ thùng xe tải (lốp/gỗ/bạt) chắn giữa làn cao tốc",
      "reason": "Vật rơi từ thùng xe tải chắn giữa làn cao tốc"
    },
    {
      "newCode": "8.31",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "049",
      "sourceKind": "handbook-120",
      "title": "Mưa xối xả gây hiện tượng trượt nước (hydroplaning)",
      "reason": "Mưa xối xả gây hiện tượng trượt nước trên cao tốc"
    },
    {
      "newCode": "8.32",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "058",
      "sourceKind": "handbook-120",
      "title": "Trẻ em hoặc người dân bất ngờ băng ngang rào chắn cao tốc",
      "reason": "Trẻ em/người dân băng ngang rào chắn cao tốc"
    },
    {
      "newCode": "8.33",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "059",
      "sourceKind": "handbook-120",
      "title": "Nổ lốp bất ngờ trên cao tốc khi đang chạy nhanh",
      "reason": "Nổ lốp bất ngờ trên cao tốc khi đang chạy nhanh"
    },
    {
      "newCode": "8.34",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "060",
      "sourceKind": "handbook-120",
      "title": "Buồn ngủ và mất tập trung khi lái thẳng cao tốc ban đêm",
      "reason": "Buồn ngủ và mất tập trung trên cao tốc ban đêm"
    },
    {
      "newCode": "8.35",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "064",
      "sourceKind": "handbook-120",
      "title": "Đá rơi và sạt lở đất chắn nửa mặt đường sau cua đèo",
      "reason": "Đá rơi và sạt lở đất chắn đường sau cua đèo"
    },
    {
      "newCode": "8.36",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "067",
      "sourceKind": "handbook-120",
      "title": "Đoạn đèo hẹp có trâu bò nằm/đi giữa khúc cua",
      "reason": "Trâu bò nằm/đi giữa khúc cua đèo hẹp"
    },
    {
      "newCode": "8.37",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "070",
      "sourceKind": "handbook-120",
      "title": "Động cơ quá nhiệt bốc hơi nước khi leo đèo dài",
      "reason": "Động cơ quá nhiệt bốc hơi nước khi leo đèo dài"
    },
    {
      "newCode": "8.38",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "071",
      "sourceKind": "handbook-120",
      "title": "Đổ dốc gặp đèn phanh mùi khét / phanh giảm hiệu lực (mất phanh)",
      "reason": "Đổ dốc gặp mùi khét/giảm hiệu lực phanh"
    },
    {
      "newCode": "8.39",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "078",
      "sourceKind": "handbook-120",
      "title": "Đoạn đường đèo có vệt dầu loang trơn bóng sau tai nạn/xe tải",
      "reason": "Đường đèo có vệt dầu loang trơn bóng"
    },
    {
      "newCode": "8.40",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "079",
      "sourceKind": "handbook-120",
      "title": "Vào cua gấp bị góc khuất trụ A che kín xe máy leo dốc",
      "reason": "Trụ A che kín xe máy leo dốc trong khúc cua gấp"
    },
    {
      "newCode": "8.41",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "097",
      "sourceKind": "handbook-120",
      "title": "Đoạn quốc lộ thẳng có chó/gia súc băng từ ruộng ven đường",
      "reason": "Chó/gia súc băng từ ruộng ven quốc lộ thẳng"
    },
    {
      "newCode": "8.42",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "102",
      "sourceKind": "handbook-120",
      "title": "Xe chết máy ngay giữa giao lộ đông xe",
      "reason": "Xe chết máy ngay giữa giao lộ đông xe"
    },
    {
      "newCode": "8.43",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "104",
      "sourceKind": "handbook-120",
      "title": "Kẹt chân ga hoặc thảm sàn cuốn vào bàn đạp phanh",
      "reason": "Kẹt chân ga hoặc thảm sàn cuốn bàn đạp phanh"
    },
    {
      "newCode": "8.44",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "105",
      "sourceKind": "handbook-120",
      "title": "Đèn đỏ áp suất dầu / đèn ắc-quy đỏ bật sáng khi đang chạy",
      "reason": "Đèn áp suất dầu hoặc ắc-quy đỏ sáng khi đang chạy"
    },
    {
      "newCode": "8.45",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "106",
      "sourceKind": "handbook-120",
      "title": "Xe có mùi khét hoặc khói bốc từ nắp capo",
      "reason": "Xe có mùi khét hoặc khói bốc từ nắp capo"
    },
    {
      "newCode": "8.46",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "107",
      "sourceKind": "handbook-120",
      "title": "Trượt đuôi xe (oversteer) khi phanh hoặc đánh lái gấp đường trơn",
      "reason": "Trượt đuôi xe khi phanh hoặc đánh lái gấp đường trơn"
    },
    {
      "newCode": "8.47",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "108",
      "sourceKind": "handbook-120",
      "title": "Tránh va chạm góc chữ T khi xe khác vượt đèn đỏ lao ngang",
      "reason": "Tránh va chạm góc chữ T khi xe khác vượt đèn đỏ"
    },
    {
      "newCode": "8.48",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "109",
      "sourceKind": "handbook-120",
      "title": "Xe con dừng tránh tai nạn trong đêm trên đường không chiếu sáng",
      "reason": "Xe dừng tránh tai nạn trong đêm thiếu ánh sáng"
    },
    {
      "newCode": "8.49",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "110",
      "sourceKind": "handbook-120",
      "title": "Xe buýt/tải mất phanh hoặc trôi tự do ngược dốc",
      "reason": "Xe buýt/tải mất phanh hoặc trôi ngược dốc"
    },
    {
      "newCode": "8.50",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "111",
      "sourceKind": "handbook-120",
      "title": "Xe máy va quệt ngã ngay trước mũi ô tô trên phố mưa",
      "reason": "Xe máy va quệt ngã ngay trước mũi trên phố mưa"
    },
    {
      "newCode": "8.51",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "113",
      "sourceKind": "handbook-120",
      "title": "Xe đi trước bỗng mở cửa hoặc ném vật cản giữa phố đông",
      "reason": "Xe trước mở cửa hoặc ném vật cản giữa phố đông"
    },
    {
      "newCode": "8.52",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "114",
      "sourceKind": "handbook-120",
      "title": "Lái xe qua đoạn bùng phát cháy/khói rơm hoặc sự cố hóa chất trên đường",
      "reason": "Đoạn đường cháy khói rơm hoặc sự cố hóa chất"
    },
    {
      "newCode": "8.53",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "115",
      "sourceKind": "handbook-120",
      "title": "Xe trước bất ngờ rớt hàng rời (thùng phi, gạch, sắt thép) xuống mặt nhựa",
      "reason": "Xe trước rớt hàng rời xuống mặt nhựa"
    },
    {
      "newCode": "8.54",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "116",
      "sourceKind": "handbook-120",
      "title": "Xe bị trượt lướt trên mặt băng dầu loang/đá dăm trước giao lộ",
      "reason": "Xe trượt lướt trên dầu loang/đá dăm trước giao lộ"
    },
    {
      "newCode": "8.55",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "118",
      "sourceKind": "handbook-120",
      "title": "Xe con va chạm nhẹ ở phố — xử lý hiện trường an toàn không ùn tắc",
      "reason": "Va chạm nhẹ ở phố và xử lý hiện trường an toàn"
    },
    {
      "newCode": "8.56",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "119",
      "sourceKind": "handbook-120",
      "title": "Đường phố mưa ngập làm xe mất tầm nhìn & rơi bánh vào nắp cống mất",
      "reason": "Đường mưa ngập rơi bánh vào nắp cống bị mất"
    },
    {
      "newCode": "8.57",
      "chapterNumber": 8,
      "chapterShortTitle": "Xử lý nguy hiểm",
      "role": "situation",
      "legacyId": "120",
      "sourceKind": "handbook-120",
      "title": "Xe mất kiểm soát do kiệt sức sau chuyến đi dài xuyên đêm",
      "reason": "Mất kiểm soát do kiệt sức sau chuyến đi xuyên đêm"
    },
    {
      "newCode": "9.1",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "guide",
      "legacyId": "g-01",
      "sourceKind": "manual-ah",
      "title": "Nguyên tắc vàng khi lùi: chậm – đủ 3 gương – nghiêng đầu",
      "reason": "Nguyên tắc vàng khi lùi: chậm - đủ 3 gương - nghiêng đầu"
    },
    {
      "newCode": "9.2",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "guide",
      "legacyId": "g-06",
      "sourceKind": "manual-ah",
      "title": "Đỗ xe trên dốc, chèn bánh & khi nào phải xuống kiểm tra",
      "reason": "Đỗ xe trên dốc, chèn bánh và kiểm tra sau hành trình"
    },
    {
      "newCode": "9.3",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "guide",
      "legacyId": "K5.10",
      "sourceKind": "mastery-k",
      "title": "Căn đỗ song song sát lề phải đẹp 20–30 cm (không trầy mâm)",
      "reason": "Căn đỗ song song Vios sát lề 20-30 cm không trầy mâm"
    },
    {
      "newCode": "9.4",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "guide",
      "legacyId": "K5.11",
      "sourceKind": "mastery-k",
      "title": "Căn điểm mốc khi lùi chuồng vuông góc (ghép dọc)",
      "reason": "Căn điểm mốc lùi chuồng vuông góc cho Vios"
    },
    {
      "newCode": "9.5",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "exercise",
      "legacyId": "g-02",
      "sourceKind": "manual-ah",
      "title": "Lùi thẳng & cách chỉnh khi đuôi xe bị lệch",
      "reason": "Lùi thẳng và chỉnh lái khi đuôi xe bị lệch"
    },
    {
      "newCode": "9.6",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "exercise",
      "legacyId": "g-03",
      "sourceKind": "manual-ah",
      "title": "Lùi theo đường cong & lùi vào cổng nhà",
      "reason": "Lùi theo đường cong và lùi vào cổng nhà"
    },
    {
      "newCode": "9.7",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "exercise",
      "legacyId": "g-04",
      "sourceKind": "manual-ah",
      "title": "Lùi chuồng / ghép dọc vào ô đỗ vuông góc",
      "reason": "Lùi chuồng/ghép dọc vào ô đỗ vuông góc"
    },
    {
      "newCode": "9.8",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "exercise",
      "legacyId": "g-05",
      "sourceKind": "manual-ah",
      "title": "Ghép xe song song (ghép ngang) sát lề đường",
      "reason": "Ghép xe song song sát lề đường"
    },
    {
      "newCode": "9.9",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "exercise",
      "legacyId": "e-12",
      "sourceKind": "manual-ah",
      "title": "Liên hệ thực tế với sân thi sát hạch",
      "reason": "Liên hệ kỹ năng thực tế với bài thi sát hạch"
    },
    {
      "newCode": "9.10",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "situation",
      "legacyId": "rw-park-reverse-tight-moto",
      "sourceKind": "real-world",
      "title": "Lùi vào chỗ hẹp có xe máy chắn góc",
      "reason": "Lùi vào chỗ hẹp có xe máy chắn góc"
    },
    {
      "newCode": "9.11",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "situation",
      "legacyId": "rw-park-parallel-high-curb",
      "sourceKind": "real-world",
      "title": "Đỗ song song sát bó vỉa cao / rãnh thoát nước",
      "reason": "Đỗ song song sát bó vỉa cao và rãnh thoát nước"
    },
    {
      "newCode": "9.12",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "situation",
      "legacyId": "rw-park-exit-blind",
      "sourceKind": "real-world",
      "title": "Ra khỏi chuồng khi bị 2 xe che tầm nhìn",
      "reason": "Ra khỏi chuồng khi bị 2 xe che khuất tầm nhìn"
    },
    {
      "newCode": "9.13",
      "chapterNumber": 9,
      "chapterShortTitle": "Đỗ xe & hoàn thiện",
      "role": "situation",
      "legacyId": "016",
      "sourceKind": "handbook-120",
      "title": "Xe ô tô từ bãi đỗ lùi đột ngột ra lòng đường phố",
      "reason": "Ô tô từ bãi đỗ lùi đột ngột ra lòng đường phố"
    }
  ],
  "reclassificationNotes": [
    "Toàn bộ 120 tình huống giao thông đã được đọc và phân loại lại theo kỹ năng xử lý chính vào đúng từng chương (không dồn thành 1 chương riêng).",
    "Chương 1 nhận các tình huống cảnh báo khởi hành; Chương 3 nhận phanh giảm tốc & giữ khoảng cách; Chương 4 nhận rẽ/quay đầu/chuyển làn/vòng xuyến.",
    "Chương 5 gom toàn bộ kỹ năng căn xe Toyota Vios 2014–2018, 11 cách căn, độ cắt cua bánh sau (offtracking) và Phòng tự hiệu chỉnh tương tác.",
    "Chương 6 gom đề-pa, đổ đèo, hầm xoắn ốc, chéo gầm tránh cạ mũi, trạm ETC, cao tốc và quy trình vượt xe 5 bước.",
    "Chương 7 tập trung đặc thù giao thông Việt Nam (nhiều xe máy, xe buýt, điểm mù tải/container, mưa ngập, chói đèn và Luật 36/2024 + NĐ 168/2024).",
    "Chương 8 gom toàn bộ tình huống bất ngờ/khẩn cấp và tách bạch rạch ròi phanh khẩn cấp xe CÓ ABS vs KHÔNG ABS.",
    "Chương 9 gom lùi xe, ghép dọc, ghép song song sát bó vỉa cao, đỗ trên dốc, ra chuồng khuất tầm nhìn và liên hệ sát hạch."
  ]
};
