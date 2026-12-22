import {
  EvaluationCategory,
  EvaluationDimension,
  LearningLevel,
  PersonalCalibrationProfile,
} from '../types/textbook';

export const DEFAULT_CALIBRATION_PROFILE: PersonalCalibrationProfile = {
  carModel: 'Xe số sàn tập lái (chưa nhập dòng xe)',
  carYear: '',
  driverHeightCm: '175',
  seatSetting: 'Chỉnh vừa chân côn đạp hết gối hơi chùng (~120–130°), lưng thẳng tựa sát đệm',
  mirrorSetting: 'Thấy ~1/4–1/5 phần hông sau xe, đường chân trời gần giữa gương',
  updatedAt: '',
  entries: [
    {
      id: 'pm-1',
      markerName: 'Điểm mù mũi xe (đáy cọc dưới chân kính lái)',
      targetPart: 'Cản trước',
      visualPosition: 'Ghi vị trí sau khi đặt cọc kéo ra xa',
      measuredGapCm: '',
      note: 'Đo thực tế trên sân bằng với cọc mềm trước khi ghi',
    },
    {
      id: 'pm-2',
      markerName: 'Biên bánh trước trái',
      targetPart: 'Lốp trước trái',
      visualPosition: 'Vị trí vạch/cọc trên góc chữ A hoặc gạt mưa trái (nếu phù hợp)',
      measuredGapCm: '',
      note: 'Chỉ áp dụng cho đúng chiếc xe & tư thế ngồi này',
    },
    {
      id: 'pm-3',
      markerName: 'Biên bánh trước phải / sát lề phải',
      targetPart: 'Lốp trước phải',
      visualPosition: 'Mép phải trên chân kính (kèm đối chiếu gương phải)',
      measuredGapCm: '',
      note: 'Nếu không thấy capo phải, ghi rõ "Không thấy capo — căn bằng gương & làn"',
    },
    {
      id: 'pm-4',
      markerName: 'Khoảng song song lề phải trong gương',
      targetPart: 'Thân & bánh sau phải',
      visualPosition: 'Độ dày dải mặt đường giữa hông xe và vạch trắng trong gương phải',
      measuredGapCm: '25',
      note: 'Kiểm chứng đỗ cách lề ≤25 cm đúng quy định',
    },
  ],
};

/**
 * PHẦN J — LỘ TRÌNH THỰC HÀNH 8 CẤP TỪ NGƯỜI MỚI ĐẾN LÁI XE ĐỘC LẬP
 */
export const LEARNING_LEVELS_8: LearningLevel[] = [
  {
    level: 1,
    code: 'Cấp 1',
    title: 'Làm quen xe & cảm giác bàn đạp',
    goal: 'Điều khiển vô lăng tự nhiên, phân biệt chính xác Côn – Phanh – Ga và khởi hành/dừng xe êm không chết máy.',
    knowledgeFocus: [
      'Cấu tạo khoang lái, bảng đồng hồ, tư thế ghế – vô lăng – gương – dây an toàn.',
      'Hiểu vòng tua RPM, điểm bắt côn (B1, B3) và cách dừng xe không chúi đầu.',
    ],
    linkedChapterIds: ['ch-1', 'ch-2', 'ch-3', 'ch-b1', 'ch-b3'],
    exercises: [
      'Chỉnh ghế – vô lăng – 3 gương chuẩn dưới 60 giây.',
      'Bài “côn không ga” nhích tiến – dừng êm trên sân bằng phẳng.',
      'Chu kỳ khởi hành có ga nhẹ → dừng êm → về N kéo phanh tay.',
    ],
    recommendedReps: '20 lần nhích côn + 15 chu kỳ khởi hành/dừng',
    passCriteria: [
      '10 lần khởi hành liên tiếp không chết máy, không quên hạ phanh tay.',
      'Tự đặt chân trái sang bàn nghỉ sau khi nhả hết côn.',
    ],
    commonMistakes: [
      'Tì chân trái liên tục trên bàn đạp côn khi xe đã lăn.',
      'Nhấc gót chân trái lơ lửng gây giật mạnh khi nhả côn.',
    ],
    unlockCondition: 'Hoàn thành Chương 1–3, B1, B3 và tự đánh giá đạt ổn định hạng mục 1 (Côn – ga – phanh).',
    availableInBatch: 1,
  },
  {
    level: 2,
    code: 'Cấp 2',
    title: 'Điều khiển cơ bản & chuyển số mượt',
    goal: 'Chuyển số đúng theo tốc độ và tiếng máy, chạy thẳng ổn định giữa làn và rẽ trái/phải mượt mà.',
    knowledgeFocus: [
      'Nguyên lý chọn số theo 3 mức tốc độ (B2), chẩn đoán 10 lỗi giật/lắc (B4).',
      'Giữ thẳng lái 9h–3h nhìn xa (B5) và đánh/trả lái kéo–đẩy vs bắt chéo ngoài vành (B6).',
    ],
    linkedChapterIds: ['ch-4', 'ch-6', 'ch-7', 'ch-b2', 'ch-b4', 'ch-b5', 'ch-b6'],
    exercises: [
      'Tăng – giảm số 1 → 2 → 3 → 4 theo tiếng động cơ không nhìn cần số.',
      'Chạy thẳng 500 m nhìn xa điểm biến mất không lạng lách.',
      'Rẽ trái/phải vuông góc trả lái sớm đúng nhịp.',
    ],
    recommendedReps: '10 lượt tăng giảm số + 5 lượt chạy thẳng + 10 lượt rẽ',
    passCriteria: [
      'Chuyển số không giật, không nhầm cửa số, không gằn/ì máy.',
      'Không móc tay trong vành vô lăng và không buông tuột vô lăng khi trả lái.',
    ],
    commonMistakes: [
      'Nhìn sát mũi xe khiến xe chạy hình rắn bò.',
      'Chờ giữa khúc cua mới đạp côn mò về số.',
    ],
    unlockCondition: 'Hoàn thành Chương 4, 6, 7, B2, B4–B6 và đạt ổn định hạng mục 2 (Chuyển số) & 3 (Giữ làn).',
    availableInBatch: 1,
  },
  {
    level: 3,
    code: 'Cấp 3',
    title: 'Kiểm soát không gian, căn xe, lùi & đỗ',
    goal: 'Xây dựng bảng mốc căn cá nhân đáng tin cậy, lùi thẳng/chuồng/ghép ngang và qua khe đường hẹp an toàn.',
    knowledgeFocus: [
      'Hệ thống 13 mốc quan sát (A1), căn khoảng cách & kích thước (A2).',
      'Căn xe tình huống đặc biệt (A3), bảng mốc cá nhân (A4), lùi và đỗ xe (Chương 5, 9, 10).',
    ],
    linkedChapterIds: ['ch-5', 'ch-9', 'ch-10', 'ch-a1', 'ch-a2', 'ch-a3', 'ch-a4'],
    exercises: [
      'Hoàn thành 10 bài tập hiệu chuẩn cọc mềm sân tập & điền Bảng mốc căn cá nhân (A4).',
      'Qua khe cọc mềm rộng 2,5 m và cổng hẹp giả lập không chạm cọc.',
      'Lùi chuồng vuông góc & ghép ngang song song sát lề ≤25 cm.',
    ],
    recommendedReps: '10 bài hiệu chuẩn + 5 lần mỗi kiểu đỗ',
    passCriteria: [
      'Đỗ sát lề phải đo thật 15–25 cm, sai số ước lượng trái/phải <25 cm.',
      'Biết dừng và xuống xem / nhờ người phụ đúng vị trí khi không chắc khoảng hở.',
    ],
    commonMistakes: [
      'Cố rướn cổ tìm mép capo phải hoặc tin máy móc điểm gạt mưa của xe khác.',
      'Quên góc văng đầu xe khi lùi qua góc cua hẹp.',
    ],
    unlockCondition: 'Điền xong Bảng mốc căn cá nhân (A4) và đạt ổn định hạng mục 4 (Căn xe) & 5 (Lùi và đỗ).',
    availableInBatch: 1,
  },
  {
    level: 4,
    code: 'Cấp 4',
    title: 'Giao thông đô thị Việt Nam',
    goal: 'Điềm tĩnh xử lý đèn đỏ, giao lộ, vòng xuyến, kẹt xe, khu vực chợ và trường học đông xe máy.',
    knowledgeFocus: [
      'Quy tắc nhường đường vòng xuyến (Khoản 2 Điều 22 Luật 36/2024/QH15).',
      'Kỹ năng đọc hành vi xe máy, người đi bộ, xe buýt và kẹt xe số sàn (Chương 12 & Phần D: D1–D5).',
    ],
    linkedChapterIds: ['ch-12', 'ch-11', 'ch-d1', 'ch-d2', 'ch-d3', 'ch-d4', 'ch-d5'],
    exercises: [
      'Lái cùng giáo viên qua ít nhất 3 vòng xuyến thực tế.',
      'Thực hành dừng/khởi hành liên tục trong dòng xe chậm không chết máy.',
      'Đi chậm qua khu vực trường học/chợ có người băng qua đường.',
    ],
    recommendedReps: '3–5 buổi thực tế có giáo viên ngồi ghế phụ có phanh phụ',
    passCriteria: [
      'Không dừng đè vạch, không để chết máy giữa giao lộ, luôn liếc điểm mù trước khi rẽ/đổi làn.',
      'Giữ khoảng hở an toàn với xe máy và không bị cuốn theo tiếng còi thúc giục phía sau.',
    ],
    commonMistakes: [
      'Đạp giữ côn liên tục suốt lúc chờ đèn đỏ 60 giây.',
      'Cố chen qua giao lộ khi phía trước đã ùn tắc.',
    ],
    unlockCondition: 'Hoàn thành Chương 11–12, D1–D5 và đạt ổn định hạng mục 6 (Giao lộ) & 7 (Vòng xuyến).',
    availableInBatch: 1,
  },
  {
    level: 5,
    code: 'Cấp 5',
    title: 'Đường trường, chuyển làn & vượt xe an toàn',
    goal: 'Duy trì tốc độ ổn định, giữ khoảng cách đúng chuẩn Thông tư 38/2024/TT-BGTVT, chuyển làn và vượt xe có kiểm soát.',
    knowledgeFocus: [
      'Kiểm tra xe trước chuyến đi đường trường, tốc độ & cự ly tối thiểu 35–100 m.',
      'Quy trình vượt xe an toàn & khi nào tuyệt đối hủy bỏ ý định vượt (Chương 8 & Phần C: C1–C5).',
    ],
    linkedChapterIds: ['ch-8', 'ch-6', 'ch-c1', 'ch-c2', 'ch-c3', 'ch-c4', 'ch-c5'],
    exercises: [
      'Chạy quốc lộ/đường đôi có giáo viên ở tốc độ ổn định giữ khoảng cách 3 giây.',
      'Tập chuyển làn 5 bước (Gương → Xi nhan → Điểm mù → Nhẹ vô lăng → Ổn định).',
      'Thực hành nhận diện điểm cấm vượt & hủy vượt an toàn.',
    ],
    recommendedReps: 'Tối thiểu 100–150 km thực tế cùng giáo viên/người có kinh nghiệm',
    passCriteria: [
      'Tuân thủ tốc độ tối đa và biển báo, không bám đuôi xe trước.',
      'Không bao giờ vượt ở cầu hẹp, đỉnh dốc, khúc cua khuất tầm nhìn hay cắt đầu xe bị vượt.',
    ],
    commonMistakes: [
      'Cố vượt bằng số 5 đang ì thay vì về số tạo lực kéo.',
      'Chuyển làn chỉ nhìn gương mà không liếc kiểm tra điểm mù.',
    ],
    unlockCondition: 'Hoàn thành Chương 8, C1–C5 và đạt ổn định hạng mục 8 (Đường trường) & 9 (Vượt xe).',
    availableInBatch: 1,
  },
  {
    level: 6,
    code: 'Cấp 6',
    title: 'Địa hình khó, ban đêm & thời tiết xấu',
    goal: 'Làm chủ đề-pa/lên dốc/đổ đèo bằng phanh động cơ và xử lý an toàn khi chạy ban đêm, mưa ngập, sương mù.',
    knowledgeFocus: [
      'Quy định chuyển đèn chiếu xa/gần (Điều 20 Luật 36/2024/QH15).',
      'Phanh động cơ khi đổ đèo, trượt nước (aquaplaning) và giới hạn an toàn vùng ngập (Chương 13 & Phần E–F).',
    ],
    linkedChapterIds: ['ch-13', 'ch-e1', 'ch-e2', 'ch-e3', 'ch-e4', 'ch-f1', 'ch-f2', 'ch-f3'],
    exercises: [
      'Đề-pa ngang dốc bằng phanh tay không tụt lùi quá 15 cm.',
      'Lên/xuống dốc dài giữ đúng số thấp, không rà phanh liên tục.',
      'Tập quan sát và xử lý lóa đèn ban đêm / mưa nhỏ cùng giáo viên.',
    ],
    recommendedReps: '10 lượt đề-pa dốc + 2 buổi đường tối/mưa nhẹ có giáo viên',
    passCriteria: [
      'Không bao giờ về N (mo) hoặc đạp côn thả trôi khi xuống dốc.',
      'Biết dừng tìm đường khác thay vì cố lội qua đoạn ngập sâu không rõ mực nước.',
    ],
    commonMistakes: [
      'Nhìn trực diện vào đèn pha xe ngược chiều gây mù tạm thời.',
      'Chạy quá nhanh trên vũng nước dài khiến bánh mất độ bám.',
    ],
    unlockCondition: 'Hoàn thành Chương 13 và Phần E–F (E1–E4, F1–F3).',
    availableInBatch: 1,
  },
  {
    level: 7,
    code: 'Cấp 7',
    title: 'Xử lý tình huống nguy hiểm & phòng vệ',
    goal: 'Hình thành phản xạ phòng ngừa trước sự cố và bình tĩnh xử lý phanh khẩn cấp, nổ lốp, chết máy, xe hỏng.',
    knowledgeFocus: [
      'Phân biệt phanh ABS và không ABS, cách nhận biết sớm nguy cơ từ xa.',
      'Quy trình xử lý sự cố khẩn cấp (Chương 14, Phần G 30 tình huống nguy hiểm & Phần I 150 tình huống tương tác).',
    ],
    linkedChapterIds: ['ch-14'],
    exercises: [
      'Diễn tập phanh khẩn cấp trong sân tập đóng kín tốc độ tăng dần cùng giáo viên (KHÔNG tập trên đường công cộng).',
      'Diễn tập xử lý chết máy giữa giao lộ và đặt cảnh báo xe hỏng đúng cách.',
    ],
    recommendedReps: '3 lượt diễn tập khẩn cấp sân đóng + hoàn thành bài tình huống Phần G–I',
    passCriteria: [
      'Luôn đánh giá cả 2 phía trước khi quyết định phanh hay tránh.',
      'Không hoảng loạn giật vô lăng khi mất bám hoặc có tiếng nổ lốp.',
    ],
    commonMistakes: [
      'Bơm nhấp nhả phanh trên xe có ABS.',
      'Tự ý thử phanh gấp hay lạng tránh trên đường phố công cộng.',
    ],
    unlockCondition: 'Hoàn thành Chương 14, Phần G–I và đạt ổn định hạng mục 10 (Tình huống nguy hiểm).',
    availableInBatch: 1,
  },
  {
    level: 8,
    code: 'Cấp 8',
    title: 'Lái xe độc lập & tự chủ hành trình',
    goal: 'Tự kiểm tra xe, lập kế hoạch tuyến đường, tự đánh giá nguy cơ và lái xe an toàn ổn định trong nhiều điều kiện.',
    knowledgeFocus: [
      'Kiểm tra an toàn trước chuyến đi dài, nghỉ ngơi chống buồn ngủ, tâm lý điềm tĩnh.',
      'Tự đánh giá tổng thể cả 11 hạng mục ở Phần K trước khi tự cầm lái đường dài một mình.',
    ],
    linkedChapterIds: ['ch-15', 'ch-16'],
    exercises: [
      'Tự lập kế hoạch 1 chuyến đi thực tế 50–100 km (điểm dừng nghỉ, tuyến tránh, thời tiết).',
      'Thực hiện chuyến đi có người kèm im lặng quan sát để tự ra quyết định 100%.',
    ],
    recommendedReps: 'Tối thiểu 3 chuyến đi độc lập ngắn trước khi chạy đường dài ban đêm',
    passCriteria: [
      'Đạt mức “Đạt ổn định” trên ít nhất 10/11 hạng mục đánh giá ở Phần K (không có hạng mục nào Chưa đạt).',
      'Chủ động bỏ qua mọi cơ hội vượt/chen không chắc chắn.',
    ],
    commonMistakes: [
      'Chủ quan sau khi vừa có bằng, chạy quá tốc độ khi trời tối/mưa.',
      'Lái liên tục quá 2–3 giờ không dừng nghỉ khi mệt mỏi.',
    ],
    unlockCondition: 'Hoàn thành kiểm tra tổng hợp Chương 16 và đánh giá Phần K.',
    availableInBatch: 1,
  },
];

/**
 * PHẦN K — 5 TRỤC ĐÁNH GIÁ & 11 HẠNG MỤC TOÀN DIỆN
 * Không chỉ đếm số lần tập: đánh giá độ ổn định, quan sát, dự đoán nguy cơ, chọn hành động và tuân thủ luật.
 */
export const EVALUATION_DIMENSIONS_5: EvaluationDimension[] = [
  {
    id: 'stability',
    label: 'Độ ổn định thao tác',
    shortLabel: 'Ổn định',
    description: 'Làm đúng lặp lại nhiều lần không giật, không chết máy, không phụ thuộc may mắn.',
  },
  {
    id: 'observation',
    label: 'Khả năng quan sát',
    shortLabel: 'Quan sát',
    description: 'Nhìn xa, quét gương đúng nhịp, kiểm tra điểm mù và vùng khuất trụ A.',
  },
  {
    id: 'anticipation',
    label: 'Dự đoán nguy cơ',
    shortLabel: 'Dự đoán',
    description: 'Phát hiện sớm xe máy, trẻ em, xe tải che tầm nhìn, mặt đường trơn để phòng ngừa.',
  },
  {
    id: 'decision',
    label: 'Lựa chọn hành động',
    shortLabel: 'Quyết định',
    description: 'Giảm tốc sớm, chủ động nhường/hủy vượt an toàn, bình tĩnh trước áp lực bấm còi.',
  },
  {
    id: 'law',
    label: 'Tuân thủ luật',
    shortLabel: 'Luật GT',
    description: 'Đúng tốc độ, vạch kẻ, biển báo, đèn pha/cốt, xi nhan và quy tắc nhường đường.',
  },
];

export const EVALUATION_CATEGORIES_11: EvaluationCategory[] = [
  {
    id: 'ev-1',
    order: 1,
    title: 'Kỹ thuật côn – ga – phanh',
    levelRequired: 1,
    focus: 'Tìm điểm bắt côn, khởi hành mượt, dừng êm, không tì chân côn khi đang chạy.',
    criteriaNote: 'Đạt 10/10 lượt khởi hành/dừng không giật mạnh và không chết máy.',
    linkedChapterId: 'ch-b3',
  },
  {
    id: 'ev-2',
    order: 2,
    title: 'Chuyển số sàn',
    levelRequired: 2,
    focus: 'Chọn số theo tiếng máy và điều kiện đường, lên/xuống số không khựng giật.',
    criteriaNote: 'Về số đúng trước cua/dốc/gờ giảm tốc; không nhìn tay vào số.',
    linkedChapterId: 'ch-b2',
  },
  {
    id: 'ev-3',
    order: 3,
    title: 'Lái thẳng và giữ làn',
    levelRequired: 2,
    focus: 'Tay 9h–3h thả lỏng, nhìn xa, vi chỉnh 1–2° ổn định khi tốc độ thay đổi.',
    criteriaNote: 'Giữ xe cân đối giữa làn suốt 500 m liên tiếp không chạy lạng.',
    linkedChapterId: 'ch-b5',
  },
  {
    id: 'ev-4',
    order: 4,
    title: 'Căn xe & kích thước',
    levelRequired: 3,
    focus: 'Dùng mốc cá nhân đã kiểm chứng, gương 2 bên, hiểu độ lệch bánh sau khi cua.',
    criteriaNote: 'Hoàn tất bảng mốc A4; sai số ước lượng trái/phải dưới 25 cm.',
    linkedChapterId: 'ch-a1',
  },
  {
    id: 'ev-5',
    order: 5,
    title: 'Lùi xe và đỗ xe',
    levelRequired: 3,
    focus: 'Quét 3 gương, kiểm soát góc văng đầu xe, đỗ sát lề ≤25 cm, ghép ngang/dọc gọn.',
    criteriaNote: 'Không chạm cọc mềm, biết dừng xuống kiểm tra khi không chắc.',
    linkedChapterId: 'ch-10',
  },
  {
    id: 'ev-6',
    order: 6,
    title: 'Xử lý giao lộ & đèn đỏ',
    levelRequired: 4,
    focus: 'Dừng trước vạch, không chặn giao lộ khi kẹt, chú ý xe nhánh và xe máy hai bên.',
    criteriaNote: 'Luôn chuyển chân hờ phanh qua điểm khuất tầm nhìn và cổng trường.',
    linkedChapterId: 'ch-12',
  },
  {
    id: 'ev-7',
    order: 7,
    title: 'Xử lý vòng xuyến',
    levelRequired: 4,
    focus: 'Chọn đúng làn vào/ra, xi nhan chuẩn và nhường đường theo Khoản 2 Điều 22 Luật 36/2024.',
    criteriaNote: 'Không cắt ngang ép xe khác để cố thoát lối ra khi lỡ làn.',
    linkedChapterId: 'ch-12',
  },
  {
    id: 'ev-8',
    order: 8,
    title: 'Kỹ thuật đường trường',
    levelRequired: 5,
    focus: 'Giữ tốc độ hợp lý, khoảng cách an toàn theo Thông tư 38/2024, quét gương định kỳ.',
    criteriaNote: 'Không bám đuôi, không rà phanh liên tục, giữ tâm lý điềm tĩnh.',
    linkedChapterId: 'ch-6',
  },
  {
    id: 'ev-9',
    order: 9,
    title: 'Vượt xe an toàn',
    levelRequired: 5,
    focus: 'Kiểm tra tầm nhìn/cấm vượt/điểm mù, chọn đúng số, không cắt đầu xe bị vượt.',
    criteriaNote: 'Sẵn sàng hủy bỏ ý định vượt ngay khi không đủ điều kiện chắc chắn.',
    linkedChapterId: 'ch-8',
  },
  {
    id: 'ev-10',
    order: 10,
    title: 'Tình huống nguy hiểm & phòng vệ',
    levelRequired: 7,
    focus: 'Phòng ngừa sớm, phanh đúng nguyên lý (ABS/không ABS), xử lý chết máy/sự cố bình tĩnh.',
    criteriaNote: 'Biết đánh giá 2 bên trước khi tránh vật cản; không liều lĩnh trên đường công cộng.',
    linkedChapterId: 'ch-14',
  },
  {
    id: 'ev-11',
    order: 11,
    title: 'Tự lập kế hoạch hành trình',
    levelRequired: 8,
    focus: 'Kiểm tra xe trước chuyến đi, chọn tuyến/giờ phù hợp thời tiết, lịch nghỉ chống buồn ngủ.',
    criteriaNote: 'Chủ động hoãn/đổi lộ trình nếu sức khỏe hoặc điều kiện xe không bảo đảm.',
    linkedChapterId: 'ch-15',
  },
];

/**
 * Danh mục lộ trình mở rộng minh bạch cho Đợt 2 và Đợt 3 (hiển thị tại trang Tình huống)
 */
export interface ExpansionBatchItem {
  code: string;
  batch: 2 | 3;
  title: string;
  scope: string;
  fallbackChapterId?: string;
  fallbackLabel?: string;
}

export const EXPANSION_ROADMAP_ITEMS: ExpansionBatchItem[] = [
  {
    code: 'Phần C',
    batch: 2,
    title: 'Kỹ thuật đường trường chuyên sâu (C1–C5)',
    scope: 'Chuẩn bị chuyến đi, chạy đường trường, vượt xe chi tiết (kể cả hủy vượt), phanh/giảm tốc và phanh khẩn cấp ABS/không ABS.',
    fallbackChapterId: 'ch-8',
    fallbackLabel: 'Đọc tạm Chương 8 (Chuyển làn & vượt xe)',
  },
  {
    code: 'Phần D',
    batch: 2,
    title: 'Xử lý tình huống đường đô thị Việt Nam (D1–D5)',
    scope: 'Chợ/trường học/khu dân cư, đèn đỏ & giao lộ, vòng xuyến chuyên sâu, kẹt xe và đường hẹp nhiều không gian hạn chế.',
    fallbackChapterId: 'ch-12',
    fallbackLabel: 'Đọc tạm Chương 12 (Giao thông thực tế VN)',
  },
  {
    code: 'Phần E',
    batch: 2,
    title: 'Lên dốc, xuống dốc và đường đèo (E1–E4)',
    scope: 'Khởi hành ngang dốc, lên dốc chọn số, đổ đèo phanh động cơ chống quá nhiệt phanh và cua đèo khuất tầm nhìn.',
    fallbackChapterId: 'ch-13',
    fallbackLabel: 'Đọc tạm Chương 13 (Điều kiện khó)',
  },
  {
    code: 'Phần F',
    batch: 2,
    title: 'Đèn pha, thời tiết xấu và tầm nhìn (F1–F3)',
    scope: 'Lái xe ban đêm chống lóa, mưa lớn/trượt nước/vùng ngập nguy hiểm, gió ngang, sương mù và bụi khói.',
    fallbackChapterId: 'ch-13',
    fallbackLabel: 'Đọc tạm Chương 13 (Điều kiện khó)',
  },
  {
    code: 'Phần G',
    batch: 3,
    title: 'Ngân hàng 30 tình huống nguy hiểm & phòng vệ',
    scope: 'Đủ 30 tình huống từ xe máy cắt ngang, lấn làn, mở cửa bất ngờ, nổ lốp, quá nhiệt, chết máy đến buồn ngủ — đủ 8 mục phân tích chi tiết.',
    fallbackChapterId: 'ch-14',
    fallbackLabel: 'Đọc tạm Chương 14 (Tình huống khẩn cấp)',
  },
  {
    code: 'Phần H',
    batch: 3,
    title: 'Cẩm nang 29 chủ đề mẹo của tài xế kinh nghiệm',
    scope: 'Tổng hợp đầy đủ 29 mẹo hữu ích được phân loại rõ: Nguyên lý kỹ thuật · Kinh nghiệm tham khảo · Mốc riêng từng xe · Quy định pháp luật.',
    fallbackChapterId: 'ch-5',
    fallbackLabel: 'Xem tạm 24 mẹo căn xe ở Chương 5',
  },
  {
    code: 'Phần I',
    batch: 3,
    title: 'Chế độ học tương tác 150 tình huống thực tế (10 nhóm)',
    scope: '150 câu tình huống (Đô thị, Đường trường, Giao lộ, Vòng xuyến, Vượt xe, Đường hẹp, Dốc, Ban đêm, Mưa trơn, Khẩn cấp) kèm ảnh minh họa và nhãn nguồn rõ ràng (ảnh chụp thực tế / ảnh mô phỏng AI).',
  },
];

export const SCENARIO_CATEGORIES_10 = [
  'Đường đô thị',
  'Đường trường',
  'Giao lộ',
  'Vòng xuyến',
  'Vượt xe',
  'Đường hẹp',
  'Lên dốc, xuống dốc',
  'Ban đêm',
  'Mưa và đường trơn',
  'Tình huống khẩn cấp',
] as const;
