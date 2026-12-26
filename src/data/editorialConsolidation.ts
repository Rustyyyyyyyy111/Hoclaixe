import type { UnifiedChapterNumber, UnifiedItemRole } from '../types/unifiedCurriculum';

export interface RemovedLegacyRef {
  legacyId: string;
  reason: string;
}

export interface EditorialGroupDef {
  /** ID bài chính đại diện (mã nguồn gốc, hoặc 'ed-new-*' nếu là bài bổ sung mới) */
  primaryId: string;
  chapterNumber: UnifiedChapterNumber;
  role: UnifiedItemRole;
  /** Tiêu đề đã biên tập gọn, rõ, đúng kỹ thuật (không chứa mã cũ) */
  title?: string;
  /** Các bài nguồn được hợp nhất (giữ lại chi tiết đặc thù/biến thể/hình ảnh, bỏ lặp) */
  mergedIds?: string[];
  /** Các bài nguồn bị loại bỏ vì trùng lặp gần như hoàn toàn về nguyên lý và thao tác */
  removedIds?: RemovedLegacyRef[];
  /** Ghi chú biên tập về lý do giữ hoặc hợp nhất */
  editorialReason: string;
  /** Đánh dấu kỹ thuật nâng cao */
  isAdvanced?: boolean;
  /** Đánh dấu bài chuyên sâu mới bổ sung */
  isNewDeepLesson?: boolean;
  /** Nội dung trực tiếp cho bài mới bổ sung */
  newLessonContent?: {
    summary: string;
    steps: string[];
    lookAt: string;
    handsFeet: string;
    rightSigns: string;
    commonMistake: string;
    quickFix: string;
    tips: string[];
    safetyNote?: string;
    topicTag?: string;
  };
}

/**
 * Bản đồ biên tập chuyên sâu toàn bộ 309 mục gốc -> 142 bài học sâu, không trùng lặp:
 * - Giữ nguyên & nâng cấp: 139 bài chính từ 309 mục gốc
 * - Bổ sung mới: 3 bài chuyên sâu còn thiếu
 * - Hợp nhất (merged): các bài có chi tiết biến thể/hình ảnh riêng được gộp vào bài chính
 * - Loại bỏ trùng (removed): các bài diễn đạt lại cùng kỹ năng/nguyên lý, kèm lý do rõ ràng
 *
 * Mọi mã cũ (cả merged và removed) vẫn tra cứu được trong mục "Tra cứu mã cũ" & trang Đối chiếu web.
 */
export const EDITORIAL_GROUPS: EditorialGroupDef[] = [
  // =========================================================================
  // CHƯƠNG 1: Làm quen với xe và vị trí người lái (11 gốc -> 8 bài sâu)
  // =========================================================================
  {
    primaryId: 'a-01',
    chapterNumber: 1,
    role: 'guide',
    title: 'Kiểm tra an toàn quanh xe 60 giây trước khi lên lái',
    editorialReason: 'Quy trình nền tảng không trùng lặp trước mỗi chuyến đi.',
  },
  {
    primaryId: 'a-02',
    chapterNumber: 1,
    role: 'guide',
    title: 'Chỉnh ghế lái đúng tầm đạp côn, lực phanh và góc nhìn căn xe',
    mergedIds: ['K4.09'],
    editorialReason: 'Hợp nhất bài chỉnh ghế cơ bản với bài tối ưu tư thế chống mỏi và lực phanh khẩn cấp.',
  },
  {
    primaryId: 'a-03',
    chapterNumber: 1,
    role: 'guide',
    title: 'Chỉnh 3 gương chiếu hậu giảm tối đa điểm mù',
    editorialReason: 'Kỹ năng độc lập quyết định khả năng quan sát và căn hở ngang.',
  },
  {
    primaryId: 'a-04',
    chapterNumber: 1,
    role: 'guide',
    title: 'Tư thế cầm vô lăng 9–3 giờ và vị trí túi khí an toàn',
    editorialReason: 'Nền tảng cơ học trước khi học đánh lái ở Chương 4.',
  },
  {
    primaryId: 'a-05',
    chapterNumber: 1,
    role: 'guide',
    title: 'Làm quen 3 bàn đạp Côn – Phanh – Ga và vị trí đặt gót chân',
    editorialReason: 'Tách bạch chức năng chân trái và chân phải.',
  },
  {
    primaryId: 'a-06',
    chapterNumber: 1,
    role: 'guide',
    title: 'Sơ đồ cần số sàn 5 cấp chữ H và số lùi R',
    editorialReason: 'Ghi nhớ hành trình lò xo về cửa mo (N) trước khi lăn bánh.',
  },
  {
    primaryId: 'a-07',
    chapterNumber: 1,
    role: 'guide',
    title: 'Cần xi-nhan, đèn, còi, gạt mưa, điều hòa và nhận biết đèn báo đỏ',
    mergedIds: ['K4.10', '117'],
    editorialReason: 'Gộp các công tắc phụ không phân tâm và tình huống đèn cảnh báo túi khí/ABS bật sáng lúc khởi hành.',
  },
  {
    primaryId: 'c-08',
    chapterNumber: 1,
    role: 'guide',
    title: 'Nhận diện trụ A, góc khuất gương và các vùng điểm mù quanh xe',
    editorialReason: 'Bản đồ điểm mù bắt buộc trước khi vào phố đông.',
  },

  // =========================================================================
  // CHƯƠNG 2: Điều khiển xe cơ bản (24 gốc + 1 mới -> 18 bài sâu)
  // =========================================================================
  {
    primaryId: 'b-01',
    chapterNumber: 2,
    role: 'guide',
    title: 'Cấu tạo, hành trình bàn đạp côn và kỹ thuật đạp – nhả đúng',
    mergedIds: ['K3.01'],
    editorialReason: 'Hợp nhất thao tác cơ bản với giải thích cơ học hành trình tự do, vùng bắt và đáy côn.',
  },
  {
    primaryId: 'b-02',
    chapterNumber: 2,
    role: 'exercise',
    title: 'Cảm nhận điểm bắt côn và nhả côn mượt theo vùng bắt',
    removedIds: [
      {
        legacyId: 'K3.02',
        reason: 'Lặp lại cùng nguyên lý dừng giữ 1–2 giây ở điểm bắt như b-02; đã giữ phần cảm nhận sâu trong b-02.',
      },
    ],
    editorialReason: 'Bài tập cốt lõi để tìm điểm bắt côn bằng mũi chân trái.',
  },
  {
    primaryId: 'b-03',
    chapterNumber: 2,
    role: 'guide',
    title: 'Khởi hành êm trên đường bằng: chỉ nhả côn vs kết hợp mớm ga',
    mergedIds: ['b-04'],
    editorialReason: 'Gộp bài khởi hành phẳng với quy tắc phân biệt lúc chỉ dùng côn và lúc thêm ga nhẹ.',
  },
  {
    primaryId: 'b-05',
    chapterNumber: 2,
    role: 'situation',
    title: 'Xử lý xe chết máy và giật cục trong 3 giây bình tĩnh',
    editorialReason: 'Quy trình phản xạ an toàn khi người mới bị tắt máy đột ngột.',
  },
  {
    primaryId: 'b-06',
    chapterNumber: 2,
    role: 'guide',
    title: 'Lên số 1→2→3→4→5 êm ái theo vòng tua và nhịp đỡ côn',
    mergedIds: ['K3.03', 'K3.04'],
    editorialReason: 'Gộp 3 bài lên số rời rạc thành 1 khung hướng dẫn liền mạch từng cặp số (kèm bảng 9 tiêu chí).',
  },
  {
    primaryId: 'K3.05',
    chapterNumber: 2,
    role: 'guide',
    title: 'Chọn số theo tốc độ, vòng tua, độ dốc, tải trọng và điều hòa',
    mergedIds: ['K3.13'],
    editorialReason: 'Hợp nhất quy tắc chọn số linh hoạt theo thực tế tải người và bật điều hòa trên Vios.',
  },
  {
    primaryId: 'b-07',
    chapterNumber: 2,
    role: 'guide',
    title: 'Về số êm không giật ghì xe, tránh ép số và thả trôi mo',
    mergedIds: ['K3.06'],
    editorialReason: 'Hợp nhất hướng dẫn thời điểm về số và kỹ thuật nhả côn chậm tránh giật khựng.',
  },
  {
    primaryId: 'K3.07',
    chapterNumber: 2,
    role: 'guide',
    title: 'Phanh động cơ bằng cách về số đúng lúc',
    editorialReason: 'Nguyên lý riêng biệt giúp hãm tốc an toàn và bảo vệ má phanh.',
  },
  {
    primaryId: 'ed-new-downshift-highspeed',
    chapterNumber: 2,
    role: 'guide',
    isNewDeepLesson: true,
    title: 'Giảm tốc từ tốc độ cao & về số liên tiếp (5→4→3→2): phòng tụt số quá thấp',
    editorialReason: 'Bài biên tập mới giải thích sâu chênh lệch vòng tua khi về số ở tốc độ cao và cách kiểm tra bằng đồng hồ RPM.',
    newLessonContent: {
      topicTag: 'Kỹ thuật cốt lõi số sàn',
      summary:
        'Khi đang chạy nhanh ở số 4 hoặc 5 và cần giảm tốc, nhiều người mới hoặc giữ lì số cao đến khi xe rung ì, hoặc về thẳng xuống số 2 khi xe còn quá nhanh làm vòng tua vọt đỏ, xe giật mạnh và bánh dẫn động trượt nhẹ.',
      steps: [
        'Nhả chân ga hoàn toàn, rà nhẹ bàn đạp phanh để giảm tốc độ thực tế của xe xuống trước — không đạp côn ngay từ giây đầu.',
        'Theo dõi đồng hồ vòng tua và tốc độ: khi xe đã chậm xuống đúng dải phù hợp mới đạp hết côn.',
        'Chọn số khớp với tốc độ hiện tại (từ 5 về 4 rồi 3 khi cần đà vượt/đổ dốc, hoặc về 2 nếu đã giảm hẳn xuống dưới tốc độ bò cua).',
        'Khi chưa dùng kỹ thuật vẩy ga nâng cao, hãy nhả côn chậm có kiểm soát qua vùng bắt trong khoảng 0,5–1 giây để đồng bộ mềm, tránh buông côn đột ngột.',
        'Nếu nghe máy gào vọt bất thường hoặc xe khựng đầu mạnh ngay lúc nhả côn: đạp lại côn ngay lập tức và lên lại 1 số cao hơn.',
      ],
      lookAt: 'Đọc biển báo, đèn đỏ hoặc khúc cua xa trước 10–12 giây để bắt đầu giảm ga sớm, đồng thời liếc nhanh kim vòng tua nếu cần.',
      handsFeet: 'Phanh giảm tốc trước → đạp hết côn → sang cửa số phù hợp qua vị trí mo (N) → nhả côn chậm qua điểm bắt.',
      rightSigns: 'Kim vòng tua tăng nhẹ trong vùng làm việc êm (không vượt quá 4.000–4.500 v/p với xe dân dụng), thân xe hãm đều không dúi đầu.',
      commonMistake: 'Về thẳng từ số 5 xuống số 2 ở tốc độ 60–70 km/h rồi thả bật chân côn (quá vòng tua, dễ hỏng hộp số/côn và mất ổn định cầu trước).',
      quickFix: 'Luôn để phanh chân kéo tốc độ xe xuống trước khi cắt côn chọn số thấp hơn.',
      tips: [
        'Mở ngay đồ thị "So sánh vòng tua khi về số: không bù ga vs có Rev Matching" ở mục hình minh họa phía trên để thấy rõ vùng an toàn.',
        'Trên đường thẳng dân dụng, cứ nhả ga và rà phanh trước rồi mới về số 1 lần là gọn và bền xe nhất.',
      ],
      safetyNote: 'Không bao giờ thử về số quá thấp để test giới hạn vòng tua trên đường công cộng.',
    },
  },
  {
    primaryId: 'K3.08',
    chapterNumber: 2,
    role: 'exercise',
    title: 'Bài mẫu 6 bước: đang chạy số 3, giảm tốc và rẽ phải',
    editorialReason: 'Kịch bản phối hợp chuẩn côn – phanh – số – vô lăng cho người mới.',
  },
  {
    primaryId: 'K3.09',
    chapterNumber: 2,
    role: 'exercise',
    title: 'Đang chạy số 4 giảm tốc nhanh về số 2 trước đèn đỏ',
    editorialReason: 'Bài tập nhảy số có kiểm soát tốc độ.',
  },
  {
    primaryId: 'K3.15',
    chapterNumber: 2,
    role: 'guide',
    title: 'Thao tác sang số lùi R an toàn tránh mẻ răng số',
    editorialReason: 'Quy tắc bắt buộc dừng hẳn 1 giây trước khi gài R.',
  },
  {
    primaryId: 'K3.16',
    chapterNumber: 2,
    role: 'situation',
    title: 'Xử lý ngay khi lỡ gài nhầm số cao hoặc số thấp',
    editorialReason: 'Tình huống lỗi thực chiến cần phản xạ đạp côn tức thì.',
  },
  {
    primaryId: 'K3.17',
    chapterNumber: 2,
    role: 'guide',
    title: '6 thói quen gây nhanh mòn lá côn và hộp số',
    editorialReason: 'Phòng ngừa hư hỏng cơ khí (tì chân côn, giữ dốc bằng côn, kéo tay cần số).',
  },
  {
    primaryId: 'K3.19',
    chapterNumber: 2,
    role: 'guide',
    title: 'Khởi hành xe khi máy nguội buổi sáng',
    editorialReason: 'Khác biệt vòng tua không tải cao khi mới nổ máy.',
  },
  {
    primaryId: 'K3.20',
    chapterNumber: 2,
    role: 'guide',
    title: 'Khi nào về mo (N) và khi nào tuyệt đối không',
    editorialReason: 'Ranh giới an toàn giữa dừng đèn đỏ và thả trôi khi đang chạy.',
  },
  {
    primaryId: 'K3.21',
    chapterNumber: 2,
    role: 'exercise',
    isAdvanced: true,
    title: 'Kỹ thuật nâng cao: Rev Matching (đồng bộ vòng tua khi về số)',
    editorialReason: 'Giữ riêng và gắn nhãn Kỹ thuật nâng cao theo yêu cầu biên tập sâu.',
  },
  {
    primaryId: 'K3.22',
    chapterNumber: 2,
    role: 'exercise',
    isAdvanced: true,
    title: 'Kỹ thuật nâng cao: Heel-and-Toe (vừa phanh vừa vẩy ga)',
    editorialReason: 'Giữ riêng và gắn nhãn Kỹ thuật nâng cao, kèm khuyến cáo không bắt buộc cho người mới.',
  },

  // =========================================================================
  // CHƯƠNG 3: Điều khiển xe mượt mà & kiểm soát tốc độ (24 gốc + 1 mới -> 14 bài sâu)
  // =========================================================================
  {
    primaryId: 'b-08',
    chapterNumber: 3,
    role: 'guide',
    title: 'Phanh êm 3 nhịp và nới phanh mét cuối không chúi đầu',
    mergedIds: ['K2.01', 'K4.02'],
    editorialReason: 'Gộp 3 bài cùng kỹ thuật phanh dừng mượt thông thường thành 1 bài sâu hoàn chỉnh.',
  },
  {
    primaryId: 'K2.02',
    chapterNumber: 3,
    role: 'guide',
    title: 'Giảm tốc từ xa trước giao lộ và dừng đèn đỏ/đèn vàng an toàn',
    mergedIds: ['K2.03', '013'],
    editorialReason: 'Hợp nhất thao tác nhìn xa trước ngã tư, dừng đèn đỏ và xử lý đèn xanh chuyển vàng.',
  },
  {
    primaryId: 'K2.14',
    chapterNumber: 3,
    role: 'guide',
    title: 'Thứ tự phối hợp côn – phanh khi giảm tốc và dừng xe số sàn',
    removedIds: [
      {
        legacyId: 'K2.15',
        reason: 'Trùng lặp trực tiếp quy trình phanh trước rồi cắt côn tránh chết máy đã nêu trọn trong K2.14.',
      },
    ],
    editorialReason: 'Nguyên tắc cốt lõi không cắt côn sớm khi phanh ở tốc độ trung bình/cao.',
  },
  {
    primaryId: 'f-05',
    chapterNumber: 3,
    role: 'guide',
    title: 'Giữ khoảng cách an toàn theo quy tắc 2–3–4 giây',
    mergedIds: ['K2.16'],
    editorialReason: 'Hợp nhất lý thuyết cự ly an toàn theo tốc độ/mặt đường với cách đếm giây thực tế.',
  },
  {
    primaryId: 'b-09',
    chapterNumber: 3,
    role: 'exercise',
    title: 'Đi chậm trong kẹt xe bằng côn mượt, không giật cục',
    mergedIds: ['K3.12'],
    editorialReason: 'Gộp hướng dẫn đi chậm phố đông với bài tập bò đều dưới 10 km/h bằng vùng bắt côn.',
  },
  {
    primaryId: 'K2.17',
    chapterNumber: 3,
    role: 'guide',
    title: 'Tránh rà phanh liên tục và phanh gấp lặp lại',
    editorialReason: 'Bảo vệ hiệu suất phanh và giữ sự dễ chịu cho hành khách.',
  },
  {
    primaryId: 'K4.01',
    chapterNumber: 3,
    role: 'guide',
    title: 'Điều khiển chân ga mềm bằng trụ gót chân phải',
    editorialReason: 'Cảm giác mũi chân kiểm soát tốc độ tinh tế.',
  },
  {
    primaryId: 'ed-new-pedal-error',
    chapterNumber: 3,
    role: 'guide',
    isNewDeepLesson: true,
    title: 'Phòng tránh nhầm chân ga – chân phanh và phản xạ thoát lỗi trong 1 giây',
    editorialReason: 'Bài biên tập mới quan trọng bậc nhất cho người mới lái xe số sàn tại Việt Nam.',
    newLessonContent: {
      topicTag: 'An toàn bàn đạp',
      summary:
        'Đa số vụ nhầm chân ga xảy ra khi tài xế nhấc rời cả gót chân khỏi sàn lúc lùi, quay đầu, qua trạm thu phí hoặc bị giật mình khi xe máy cắt ngang rồi đạp mạnh xuống theo phản xạ.',
      steps: [
        'Luôn đặt gót chân phải làm bản lề cố định trên sàn thẳng trước bàn đạp phanh; chỉ xoay mũi chân sang phải một góc nhỏ để bấm ga.',
        'Mỗi khi không còn cần tăng tốc (qua ngã tư, sát người đi bộ, vào bãi xe, lùi chậm), tự động chuyển mũi chân về đặt hờ trên bàn đạp phanh.',
        'Nếu lỡ đạp nhầm khiến xe vọt lên đột ngột: lập tức nhấc hẳn mũi chân phải sang trái vào bàn đạp phanh VÀ đạp hết côn bằng chân trái để ngắt hoàn toàn lực truyền từ máy.',
        'Tránh mang dép lê, giày cao gót hoặc đế quá dày dễ vướng mép bàn đạp và làm trượt gót khi chuyển chân.',
      ],
      lookAt: 'Nhìn thoáng hướng thoát và giữ gót cố định thay vì cúi đầu nhìn xuống sàn xe.',
      handsFeet: 'Gót phải cố định trước phanh · Chân trái sẵn sàng cắt côn khi thấy xe lao bất thường.',
      rightSigns: 'Chuyển từ ga sang phanh chỉ cần xoay nhẹ cổ chân, không mất thời gian tìm bàn đạp trong tình huống bất ngờ.',
      commonMistake: 'Đặt gót chân ngay trước bàn đạp ga rồi mỗi lần phanh phải nhấc toàn bộ bàn chân sang trái, rất dễ đạp trượt hoặc ấn nhầm ga lúc hoảng.',
      quickFix: 'Tập 2 phút khi xe tắt máy: nhắm mắt chạm phanh – chạm ga theo trụ gót thẳng trước bàn đạp phanh.',
      tips: [
        'Với xe số sàn, thói quen đạp hết côn đồng thời khi giật mình đạp phanh sẽ cắt luôn lực kéo động cơ kể cả trong tích tắc chuyển chân.',
      ],
      safetyNote: 'Luôn kiểm tra thảm lót sàn đã cố định chắc chắn vào chốt móc, không xô lệch cuộn dưới bàn đạp.',
    },
  },
  {
    primaryId: 'K4.04',
    chapterNumber: 3,
    role: 'guide',
    title: 'Giữ ga đều, bỏ kiểu lái bập bênh ga – phanh',
    editorialReason: 'Khắc phục thói quen hay gặp nhất của người mới.',
  },
  {
    primaryId: 'K4.06',
    chapterNumber: 3,
    role: 'guide',
    title: 'Đọc đường xa 10–12 giây để chủ động giảm tốc sớm',
    editorialReason: 'Tư duy quan sát chủ động thay vì phản ứng muộn.',
  },
  {
    primaryId: 'K4.08',
    chapterNumber: 3,
    role: 'guide',
    title: 'Điều hòa nhịp thở và giữ điềm tĩnh khi tắc đường',
    editorialReason: 'Kỹ năng tâm lý chống căng cứng chân ga và vai.',
  },
  {
    primaryId: 'K4.11',
    chapterNumber: 3,
    role: 'guide',
    title: '7 thói quen gây giật xe, say xe và cách đánh/trả lái êm',
    removedIds: [
      {
        legacyId: 'K4.03',
        reason: 'Nguyên lý đánh và trả lái êm không giật vai đã được gộp gọn trong d-02 (Chương 4) và K4.11.',
      },
    ],
    editorialReason: 'Tổng hợp chuẩn chỉnh giúp người ngồi sau đi đường xa không bị mệt.',
  },
  {
    primaryId: '003',
    chapterNumber: 3,
    role: 'situation',
    title: 'Xe trước phanh gấp đột ngột và phòng va chạm dây chuyền',
    mergedIds: ['041', '101'],
    editorialReason: 'Hợp nhất 3 tình huống cùng bản chất giảm tốc bất ngờ từ xe phía trước (vạch người đi bộ, cao tốc, đường đông).',
  },
  {
    primaryId: '050',
    chapterNumber: 3,
    role: 'situation',
    title: 'Xe sau bám sát đuôi, nháy pha ép nhường trên đường nhanh',
    editorialReason: 'Tình huống áp lực tâm lý từ phía sau cần cách xử lý nhường an toàn riêng biệt.',
  },

  // =========================================================================
  // CHƯƠNG 4: Kỹ thuật đánh lái và chuyển hướng (37 gốc -> 17 bài sâu)
  // =========================================================================
  {
    primaryId: 'd-01',
    chapterNumber: 4,
    role: 'guide',
    title: 'Giữ vô lăng thẳng và chỉnh hướng nhỏ chính xác',
    editorialReason: 'Tránh lắc vô lăng liên tục khi chạy tốc độ cao.',
  },
  {
    primaryId: 'd-02',
    chapterNumber: 4,
    role: 'guide',
    title: 'Kỹ thuật đánh lái, trả lái đúng nhịp và giữ xe không nghiêng lắc',
    mergedIds: ['K4.07'],
    editorialReason: 'Gộp cơ học xoay–trả vô lăng với kiểm soát tốc độ vào/thoát cua êm.',
  },
  {
    primaryId: 'K1.01',
    chapterNumber: 4,
    role: 'guide',
    title: 'Cua trái và cua phải nhẹ trên đường rộng (đủ 9 câu hỏi thao tác)',
    mergedIds: ['K1.02'],
    editorialReason: 'Hợp nhất cặp bài cua trái/phải nhẹ cùng nguyên lý, chỉ rõ khác biệt điểm nhìn bên trong và bán kính.',
  },
  {
    primaryId: 'd-03',
    chapterNumber: 4,
    role: 'guide',
    title: 'Rẽ phải vuông góc 90° không để bánh sau leo bó vỉa',
    mergedIds: ['K1.04'],
    editorialReason: 'Gộp hướng dẫn rẽ phải cơ bản với bảng 9 câu hỏi đánh lái chi tiết.',
  },
  {
    primaryId: 'd-04',
    chapterNumber: 4,
    role: 'guide',
    title: 'Rẽ trái vuông góc 90° qua gần tâm giao lộ không cắt đầu xe',
    mergedIds: ['K1.03'],
    editorialReason: 'Gộp hướng dẫn rẽ trái cơ bản với bảng 9 câu hỏi đánh lái chi tiết.',
  },
  {
    primaryId: 'd-05',
    chapterNumber: 4,
    role: 'guide',
    title: 'Rẽ vào đường nhánh hoặc cổng hẹp không cọ hông',
    mergedIds: ['K1.09'],
    editorialReason: 'Gộp hai bài cùng tình huống mở góc rộng trước khi bẻ lái vào ngõ nhỏ.',
  },
  {
    primaryId: 'K1.07',
    chapterNumber: 4,
    role: 'exercise',
    title: 'Vào cua chữ S hai khúc liên tiếp ngược chiều',
    editorialReason: 'Bài tập chuyển trọng tâm và trả lái trung gian qua điểm đảo hướng.',
  },
  {
    primaryId: 'K1.08',
    chapterNumber: 4,
    role: 'guide',
    title: 'Vào cua đường hẹp có xe ngược chiều',
    editorialReason: 'Kiểm soát biên phải và tốc độ thấp khi hai xe tránh nhau trong cua.',
  },
  {
    primaryId: 'K1.10',
    chapterNumber: 4,
    role: 'guide',
    title: 'Rẽ tại giao lộ đông đúc và khi có xe máy bám sát bên trong',
    mergedIds: ['K1.11'],
    editorialReason: 'Hợp nhất kỹ năng kiểm tra gương và điểm mù trụ C khi rẽ trong dòng xe máy Việt Nam.',
  },
  {
    primaryId: 'K1.15',
    chapterNumber: 4,
    role: 'guide',
    title: 'Vào cua khuất tầm nhìn chưa thấy cuối cua',
    editorialReason: 'Nguyên tắc giữ tốc độ phù hợp tầm nhìn dừng xe.',
  },
  {
    primaryId: 'd-06',
    chapterNumber: 4,
    role: 'exercise',
    title: 'Quay đầu xe 1 đỏ (chữ U) và 3 đỏ (chữ K) trên đường hẹp',
    mergedIds: ['K1.06'],
    removedIds: [
      {
        legacyId: 'K1.05',
        reason: 'Lặp lại đúng kỹ thuật quay đầu chữ U 1 nhịp đã hướng dẫn đầy đủ trong d-06.',
      },
    ],
    editorialReason: 'Tập trung toàn bộ quy trình quay đầu chữ U và chữ K trong 1 bài chuẩn.',
  },
  {
    primaryId: 'rw-uturn-median',
    chapterNumber: 4,
    role: 'situation',
    title: 'Quay đầu thực tế: chỗ mở dải phân cách, ngõ hẹp và gần giao lộ khuất',
    mergedIds: ['rw-uturn-narrow-alley', 'rw-uturn-blind-intersection'],
    editorialReason: 'Hợp nhất 3 kịch bản quay đầu thực tế thành 1 bài phân biệt rõ từng biến thể rủi ro.',
  },
  {
    primaryId: 'e-05',
    chapterNumber: 4,
    role: 'guide',
    title: 'Chọn làn, nhường đường, ôm cua và thoát vòng xuyến đúng luật',
    mergedIds: ['K1.18', '017'],
    editorialReason: 'Gộp hướng dẫn cơ bản, 9 câu hỏi đánh lái vòng xuyến và tình huống xe máy kẹp phải.',
  },
  {
    primaryId: 'rw-blind-multilane-merge',
    chapterNumber: 4,
    role: 'situation',
    title: 'Chuyển làn êm 3–4 giây, nhập làn nhiều lớp và phòng xe vượt ẩu',
    mergedIds: ['K4.05', '042', '052'],
    editorialReason: 'Hợp nhất chuyển làn góc nhỏ với kịch bản nhập làn nhiều lớp và bẫy xe vượt ẩu kẹp giữa.',
  },
  {
    primaryId: '015',
    chapterNumber: 4,
    role: 'situation',
    title: 'Xử lý xe khác quay đầu đột ngột (xe con, ba gác, xe máy, container)',
    mergedIds: ['040', '089', '091'],
    editorialReason: 'Gộp 4 tình huống khác phương tiện nhưng cùng nguyên lý đọc dấu hiệu quay đầu và tạo hành lang thoát.',
  },
  {
    primaryId: '048',
    chapterNumber: 4,
    role: 'situation',
    title: 'Xe khác chuyển làn cắt ngang không xi-nhan, rẽ đột ngột và bẫy xi-nhan sai',
    mergedIds: ['096', '099'],
    editorialReason: 'Hợp nhất 3 tình huống đọc hướng bánh trước thay vì chỉ tin đèn xi-nhan.',
  },
  {
    primaryId: '080',
    chapterNumber: 4,
    role: 'situation',
    title: 'Quay đầu xe trên đường đèo hẹp có taluy âm',
    editorialReason: 'Tình huống rủi ro cao riêng biệt trên đèo núi, không gộp chung với đường bằng.',
  },

  // =========================================================================
  // CHƯƠNG 5: Căn xe & vị trí Toyota Vios 2014–2018 (32 gốc + 1 mới -> 19 bài sâu)
  // =========================================================================
  {
    primaryId: 'K5.01',
    chapterNumber: 5,
    role: 'guide',
    title: 'Thông số kích thước thật Toyota Vios 2014–2018',
    editorialReason: 'Nền tảng kích thước thật (rộng 1,70–1,73 m, L = 2,55 m, sáng gầm ~133 mm).',
  },
  {
    primaryId: 'K5.02',
    chapterNumber: 5,
    role: 'guide',
    title: 'Hình học vì sao ngồi ghế trái vẫn căn chính xác được bánh phải',
    editorialReason: 'Giải thích trực quan bằng tia nhìn từ mắt người lái qua kính lái.',
  },
  {
    primaryId: 'c-02',
    chapterNumber: 5,
    role: 'guide',
    title: 'Căn bánh trước bên trái, giữ làn và tránh ổ gà/nắp cống',
    mergedIds: ['K5.03'],
    editorialReason: 'Tách bạch rõ căn bánh trái với bánh phải; gộp bài thực hành và bài Vios.',
  },
  {
    primaryId: 'c-03',
    chapterNumber: 5,
    role: 'guide',
    title: 'Căn bánh trước bên phải, tránh hố ga và leo/xuống lề chéo',
    mergedIds: ['K5.04'],
    editorialReason: 'Hợp nhất căn bánh phải kèm thông số mốc hiệu chỉnh theo Vios.',
  },
  {
    primaryId: 'c-04',
    chapterNumber: 5,
    role: 'guide',
    title: 'Căn tâm xe và giữ thân xe cân đối giữa làn bằng gương',
    mergedIds: ['K5.07'],
    editorialReason: 'Gộp cảm giác tâm xe đường thẳng và quy tắc đọc vạch song song qua 2 gương ngoài.',
  },
  {
    primaryId: 'c-05',
    chapterNumber: 5,
    role: 'guide',
    title: 'Căn khoảng cách cản trước và đầu xe Vios khi dừng sau xe khác',
    mergedIds: ['K5.05'],
    editorialReason: 'Hợp nhất cách ước lượng đầu xe (thấy đáy lốp xe trước vs sát tường).',
  },
  {
    primaryId: 'K5.06',
    chapterNumber: 5,
    role: 'guide',
    title: 'Căn khoảng cách đuôi xe qua tay nắm cửa sau và gương trong',
    editorialReason: 'Tách riêng khỏi cản trước vì dùng hệ tham chiếu gương ngược hoàn toàn.',
  },
  {
    primaryId: 'ed-new-vios-rear-front-corner',
    chapterNumber: 5,
    role: 'guide',
    isNewDeepLesson: true,
    title: 'Phân biệt 4 góc cản & phần văng thân xe Toyota Vios khi vào chỗ hẹp',
    editorialReason: 'Bài biên tập mới lấp khoảng trống quan trọng: tách bạch góc trước trái/phải và góc sau trái/phải.',
    newLessonContent: {
      topicTag: 'Hình học 4 góc Vios',
      summary:
        'Rất nhiều vết trầy sơn của người mới không nằm ở đầu chính giữa hay đuôi chính giữa, mà nằm ở 2 góc cản trước khi đánh lái sát tường và 2 góc hông/bánh sau khi bo cua gắt.',
      steps: [
        'Góc trước trái (gần người lái nhất): dễ ước lượng qua chân trụ A trái và mép gương ngoài; vẫn chừa biên 15–20 cm vì cản bo tròn thấp hơn tầm mắt.',
        'Góc trước phải (xa nhất, dễ quẹt nhất): là điểm khuất lớn nhất trên Vios; luôn lấy biên rộng thêm và đi chậm khi rẽ sát cột, gốc cây hoặc xe đỗ.',
        'Góc sau trái và sau phải (khi tiến vào cua): bị ảnh hưởng bởi độ cắt cua trong bánh sau (offtracking 25–45 cm), phải nhìn trực tiếp gương ngoài bên trong cua.',
        'Góc sau bên ngoài khi lùi hết lái: đuôi xe quét lệch theo hướng đánh lái còn đầu xe quét ngược sang phía đối diện (hiện tượng quét đầu khi lùi) — liếc cả góc đầu trước đối diện.',
      ],
      lookAt: 'Đọc lần lượt theo thứ tự: góc cản phía định rẽ → gương trong cua cho bánh sau → gương ngoài đối diện khi lùi hết lái.',
      handsFeet: 'Chỉ bò tốc độ đi bộ ở số 1/số R bằng chân côn – phanh; tuyệt đối không mớm ga khi chưa chắc hở 4 góc.',
      rightSigns: 'Bánh sau trong đi cách mép lề/cột ít nhất 15–20 cm và mũi xe không chém vào vật cản bên ngoài.',
      commonMistake: 'Mới lọt được gương ngoài qua cột liền đánh hết lái ngay, dẫn đến cọ dài từ cánh cửa sau đến góc cản sau.',
      quickFix: 'Chờ đến khi gương ngoài vượt qua điểm cản hoặc ngang vai cửa sau (tùy bán kính) mới xoay hết lái.',
      tips: [
        'Khi xoay đầu trong ngõ hẹp hoặc hầm gửi xe, hạ kính bên phía sát tường xuống 1 nửa để nghe rõ khoảng không và quan sát trực tiếp nếu cần.',
      ],
    },
  },
  {
    primaryId: 'K5.08',
    chapterNumber: 5,
    role: 'guide',
    title: 'Độ cắt cua trong của bánh sau (Offtracking) trên trục cơ sở 2,55 m',
    editorialReason: 'Cơ chế vật lý riêng biệt giải thích lỗi leo lề và cọ hông khi rẽ.',
  },
  {
    primaryId: 'K5.09',
    chapterNumber: 5,
    role: 'guide',
    title: 'Nguyên tắc chọn phương pháp căn xe phù hợp (kèm bảng 9 cách chuẩn)',
    editorialReason: 'Khung chọn phương pháp tối ưu kết nối trực tiếp bảng 9 phương pháp × 8 tiêu chí bên trên.',
  },
  {
    primaryId: 'c-01',
    chapterNumber: 5,
    role: 'exercise',
    title: 'Thực hành tự hiệu chỉnh mốc xe Vios bằng chai nước trong sân vắng',
    removedIds: [
      {
        legacyId: 'K5.16',
        reason: 'Trùng mục tiêu bài tập chai nước hiệu chỉnh bánh trái/phải với c-01; quy trình 9 bước chuẩn đã tích hợp ngay ở Chương 5.',
      },
    ],
    editorialReason: 'Bài tập cốt lõi bắt buộc để không tin mù mẹo trên mạng.',
  },
  {
    primaryId: 'K5.14',
    chapterNumber: 5,
    role: 'guide',
    title: 'Sai số căn xe khi đổi người lái, độ cao ghế, dốc, lốp và tải trọng',
    mergedIds: ['K5.15'],
    editorialReason: 'Hợp nhất toàn bộ yếu tố cơ học và góc nhìn làm xê dịch mốc căn.',
  },
  {
    primaryId: 'K5.18',
    chapterNumber: 5,
    role: 'guide',
    title: 'Sai lầm quá tin mẹo kính và quên liếc gương thực tế',
    editorialReason: 'Cảnh báo trực diện thói quen phụ thuộc cứng nhắc vào mẹo.',
  },
  {
    primaryId: 'c-06',
    chapterNumber: 5,
    role: 'exercise',
    title: 'Đi qua cổng nhà hẹp, tường sát góc cua và đường có xe đỗ hai bên',
    mergedIds: ['K5.17'],
    editorialReason: 'Gộp kỹ năng lọt khe hẹp thẳng và cổng nhà có góc bẻ sát tường.',
  },
  {
    primaryId: 'K5.12',
    chapterNumber: 5,
    role: 'guide',
    title: 'Căn khe hở khi đi giữa 2 hàng xe và vượt xe máy/xe đạp',
    mergedIds: ['K5.13'],
    editorialReason: 'Hợp nhất quy tắc chia biên an toàn hai bên hông.',
  },
  {
    primaryId: 'c-07',
    chapterNumber: 5,
    role: 'situation',
    title: 'Tránh xe đối diện ở đường 2 chiều hẹp sát lề',
    mergedIds: ['rw-oncoming-narrow-2way', '025'],
    editorialReason: 'Gộp hướng dẫn cơ bản, kịch bản thực tế và tình huống tránh xe khách/tải đường bê tông hẹp.',
  },
  {
    primaryId: 'rw-terrain-bridge-pothole',
    chapterNumber: 5,
    role: 'situation',
    title: 'Căn bánh qua cầu hẹp, cầu ván rung, ổ gà và xe máy kẹp phải',
    mergedIds: ['027', '077', '098'],
    editorialReason: 'Hợp nhất 4 tình huống mặt đường hẹp/cầu yếu cần căn vệt bánh chuẩn.',
  },
  {
    primaryId: '053',
    chapterNumber: 5,
    role: 'situation',
    title: 'Thu hẹp làn khi thi công và quốc lộ có ổ gà/gờ chênh làn',
    mergedIds: ['095'],
    editorialReason: 'Gộp kỹ năng đọc biến thiên bề rộng làn và mặt nhựa chênh gờ.',
  },
  {
    primaryId: '112',
    chapterNumber: 5,
    role: 'situation',
    title: 'Chệch bánh phải xuống mép đường thấp rồi lên lại an toàn',
    editorialReason: 'Tình huống nguy hiểm mất cân bằng rất dễ lật/văng nếu đánh lái gắt.',
  },

  // =========================================================================
  // CHƯƠNG 6: Các thao tác lái xe thực tế (38 gốc -> 18 bài sâu)
  // =========================================================================
  {
    primaryId: 'b-10',
    chapterNumber: 6,
    role: 'exercise',
    title: 'Đề-pa ngang dốc bằng phanh tay và bằng chân phanh (không tụt ngược)',
    mergedIds: ['K3.10', 'K3.11'],
    editorialReason: 'Gộp thành 1 bài đầy đủ phân biệt rõ: dốc gắt/có xe sau (phanh tay) vs dốc thoai thoải (chân phanh) và xe có HSA.',
  },
  {
    primaryId: 'rw-terrain-hill-tailgate',
    chapterNumber: 6,
    role: 'situation',
    title: 'Đề-pa dốc cao có xe bám đuôi và xe trước tụt số đứng khựng',
    mergedIds: ['063', '076'],
    editorialReason: 'Hợp nhất kịch bản áp lực trên dốc đèo hẹp có xe kẹp sát trước và sau.',
  },
  {
    primaryId: 'K1.12',
    chapterNumber: 6,
    role: 'guide',
    title: 'Vào cua trên đoạn đường đang lên dốc',
    editorialReason: 'Khác biệt chọn số thấp trước cua và duy trì lực kéo ổn định.',
  },
  {
    primaryId: 'K1.13',
    chapterNumber: 6,
    role: 'guide',
    title: 'Vào cua khi đường đang xuống dốc và cua tay áo đường đèo',
    mergedIds: ['K1.14'],
    editorialReason: 'Hợp nhất nguyên lý giảm tốc sớm trước đỉnh cua xuống dốc và mở góc cua tay áo.',
  },
  {
    primaryId: 'K1.19',
    chapterNumber: 6,
    role: 'exercise',
    title: 'Cua xoắn ốc lên/xuống hầm gửi xe chung cư',
    editorialReason: 'Tình huống thực chiến rất hay trầy mâm và cọ hông trên xe Vios.',
  },
  {
    primaryId: 'K1.20',
    chapterNumber: 6,
    role: 'exercise',
    title: 'Đánh lái chéo 20–30° lên dốc cao tránh cạ gầm mũi Vios (133 mm)',
    editorialReason: 'Kỹ thuật bảo vệ cản trước đặc thù cho sedan gầm thấp.',
  },
  {
    primaryId: 'K2.09',
    chapterNumber: 6,
    role: 'guide',
    title: 'Đổ đèo dốc dài bằng số thấp (phanh động cơ) và phanh từng nhịp',
    mergedIds: ['061', '066'],
    editorialReason: 'Hợp nhất kỹ thuật đổ đèo, cấm về mo và phòng xe nặng mất đà phía trước.',
  },
  {
    primaryId: 'K3.18',
    chapterNumber: 6,
    role: 'guide',
    title: 'Kiểm soát côn và phanh qua gờ giảm tốc, dốc cầu',
    editorialReason: 'Tránh giật gầm và chọn đúng nhịp nhả côn sau gờ.',
  },
  {
    primaryId: 'e-09',
    chapterNumber: 6,
    role: 'guide',
    title: 'Đi đúng mũi tên làn đường và quy tắc vạch vàng liền',
    editorialReason: 'Kỹ năng định hướng làn đường cơ bản khi đi phố và quốc lộ.',
  },
  {
    primaryId: 'e-10',
    chapterNumber: 6,
    role: 'guide',
    title: 'Đi đường quốc lộ hỗn hợp và phòng xe thiếu đèn ban đêm',
    editorialReason: 'Nhịp tốc độ và quan sát đường trường ban ngày/ban đêm.',
  },
  {
    primaryId: 'e-11',
    chapterNumber: 6,
    role: 'guide',
    title: 'Nhập làn cao tốc đồng tốc từ đường dẫn tăng tốc',
    mergedIds: ['K6.06', '043'],
    editorialReason: 'Gộp 3 bài nhập làn cao tốc cùng một nguyên lý tăng tốc đủ nhịp trên đường dẫn.',
  },
  {
    primaryId: 'K6.07',
    chapterNumber: 6,
    role: 'guide',
    title: 'Thoát cao tốc đúng lối ra và nguyên tắc cấm dừng/lùi',
    mergedIds: ['051'],
    editorialReason: 'Hợp nhất hướng dẫn chuyển làn ra sớm từ làn trong cùng.',
  },
  {
    primaryId: 'K6.01',
    chapterNumber: 6,
    role: 'guide',
    title: 'Qua trạm thu phí không dừng (ETC) đúng làn và cự ly 8–10 m',
    mergedIds: ['054'],
    editorialReason: 'Gộp hướng dẫn ETC với tình huống xe trước bật đèn phanh sát barie.',
  },
  {
    primaryId: 'f-01',
    chapterNumber: 6,
    role: 'guide',
    title: 'Điều kiện được vượt, cấm vượt và đánh giá khoảng trống xe ngược chiều',
    mergedIds: ['f-02', '092'],
    editorialReason: 'Hợp nhất đánh giá an toàn trước khi quyết định vượt (vạch liền, đỉnh dốc, cầu hẹp).',
  },
  {
    primaryId: 'f-03',
    chapterNumber: 6,
    role: 'guide',
    title: 'Quy trình 5 bước vượt xe tải/container an toàn trên quốc lộ 2 chiều',
    mergedIds: ['K3.14', '081'],
    editorialReason: 'Gộp quy trình vượt 5 bước, kỹ thuật về số lấy đà trước khi vượt và vượt xe dài.',
  },
  {
    primaryId: 'f-04',
    chapterNumber: 6,
    role: 'situation',
    title: 'Khi nào bắt buộc hủy vượt khẩn cấp và trở về làn',
    mergedIds: ['082'],
    editorialReason: 'Gộp hướng dẫn và tình huống thực tế đối đầu khi không đủ khoảng trống.',
  },
  {
    primaryId: 'rw-oncoming-cut-corner',
    chapterNumber: 6,
    role: 'situation',
    title: 'Tránh xe ngược chiều cắt cua hoặc vượt ẩu lấn thẳng làn mình',
    mergedIds: ['rw-encroach-headon-overtake', '009', '062', '094'],
    editorialReason: 'Hợp nhất 5 tình huống đối đầu làn do xe kia lấn vạch (gồm cả vượt ẩu tại giao lộ đông).',
  },
  {
    primaryId: '046',
    chapterNumber: 6,
    role: 'situation',
    title: 'Xe đi ngược chiều/lùi trên cao tốc và đỗ nghỉ tạm trên đường đèo',
    mergedIds: ['047', '075'],
    editorialReason: 'Gộp các tình huống sai lệch hướng/dừng đỗ nguy hiểm trên tuyến tốc độ cao và đèo.',
  },

  // =========================================================================
  // CHƯƠNG 7: Tham gia giao thông tại Việt Nam (73 gốc -> 23 bài sâu)
  // =========================================================================
  {
    primaryId: 'e-01',
    chapterNumber: 7,
    role: 'guide',
    title: 'Đi phố đông và phòng xe máy chen hai bên khi vào cua/vòng xuyến',
    mergedIds: ['rw-blind-motorbike-roundabout'],
    editorialReason: 'Gộp kỹ năng giữ làn ổn định giữa dòng xe máy Việt Nam.',
  },
  {
    primaryId: 'e-02',
    chapterNumber: 7,
    role: 'guide',
    title: 'Đi qua chợ cóc, cổng trường giờ tan tầm và học sinh đi xe đạp điện',
    mergedIds: ['K6.11', '031', '090'],
    editorialReason: 'Hợp nhất 4 mục cùng bối cảnh mật độ người đi bộ/học sinh tràn xuống lòng đường.',
  },
  {
    primaryId: 'e-03',
    chapterNumber: 7,
    role: 'guide',
    title: 'Qua giao lộ không đèn, ngã ba khuất tầm nhìn và quy tắc nhường bên phải',
    mergedIds: ['008', '024'],
    editorialReason: 'Gộp nguyên tắc rà phanh qua giao lộ không đèn với tình huống xe đạp/ngã ba bị che khuất.',
  },
  {
    primaryId: 'e-04',
    chapterNumber: 7,
    role: 'guide',
    title: 'Văn hóa đèn đỏ, đèn vàng và không cố tiến gây khóa cứng ngã tư',
    editorialReason: 'Quy tắc thực tế giúp không bị kẹt giữa giao lộ giờ cao điểm.',
  },
  {
    primaryId: 'e-06',
    chapterNumber: 7,
    role: 'guide',
    title: 'Chấp hành hiệu lệnh CSGT và qua đường ngang đường sắt',
    mergedIds: ['K6.10', '039', '087', '100'],
    editorialReason: 'Hợp nhất hiệu lệnh điều tiết với cả đường sắt có rào chắn và không rào chắn.',
  },
  {
    primaryId: 'e-07',
    chapterNumber: 7,
    role: 'guide',
    title: 'Xe buýt/xe khách ra vào trạm và trả khách bất ngờ ven đường',
    mergedIds: ['K6.08', '006', '084'],
    editorialReason: 'Hợp nhất 4 mục cùng hành vi đặc trưng của xe buýt và xe khách Việt Nam.',
  },
  {
    primaryId: 'e-08',
    chapterNumber: 7,
    role: 'guide',
    title: 'Nhường đường đúng cách cho xe ưu tiên và xe cấp cứu',
    mergedIds: ['014'],
    editorialReason: 'Gộp nguyên tắc pháp luật với thao tác tấp gọn an toàn khi nghe còi hú.',
  },
  {
    primaryId: 'K6.12',
    chapterNumber: 7,
    role: 'guide',
    title: 'Phòng tránh xe đỗ ven đường bất ngờ mở tung cửa',
    mergedIds: ['010'],
    editorialReason: 'Gộp hướng dẫn biên hở 1–1,2 m với tình huống mở cửa sát làn chạy.',
  },
  {
    primaryId: 'K6.13',
    chapterNumber: 7,
    role: 'guide',
    title: 'Tránh bẫy xi-nhan giả và tạt đầu xe phía trước',
    editorialReason: 'Nhấn mạnh đọc bánh trước và quán tính thân xe thay vì tin tuyệt đối đèn xi-nhan.',
  },
  {
    primaryId: 'K6.15',
    chapterNumber: 7,
    role: 'guide',
    title: 'Tránh xe chở hàng cồng kềnh, ba gác và máy cày từ nhánh đường đất',
    mergedIds: ['022', '026', '037'],
    editorialReason: 'Hợp nhất các phương tiện chở hàng khuất tầm nhìn/lảo đảo thường gặp.',
  },
  {
    primaryId: 'K6.16',
    chapterNumber: 7,
    role: 'guide',
    title: 'Tóm tắt biển báo, đèn tín hiệu & nhường đường theo Luật 36/2024 & NĐ 168/2024',
    editorialReason: 'Tách bạch rõ cơ sở pháp lý hiện hành (hiệu lực 01/01/2025) khỏi mẹo thao tác lái.',
  },
  {
    primaryId: 'K6.02',
    chapterNumber: 7,
    role: 'situation',
    title: 'Xe máy đi ngược chiều sát dải phân cách và người đi bộ mép đèo',
    mergedIds: ['020', '069', '074'],
    editorialReason: 'Gộp các tình huống bất ngờ ngược hướng sát biên trái/phải.',
  },
  {
    primaryId: 'K6.03',
    chapterNumber: 7,
    role: 'situation',
    title: 'Qua công trình thi công, làn bị chắn, rào tôn và xe hư dừng khẩn cấp',
    mergedIds: ['rw-encroach-blocked-lane', '018', '044'],
    editorialReason: 'Hợp nhất 4 tình huống chướng ngại cố định buộc đổi hướng/nhường làn.',
  },
  {
    primaryId: '001',
    chapterNumber: 7,
    role: 'situation',
    title: 'Người đi bộ bước ra từ sau xe tải/xe buýt và góc cua đường làng khuất',
    mergedIds: ['002', '032'],
    editorialReason: 'Hợp nhất kỹ năng dòm gầm xe lớn để phát hiện sớm bàn chân người băng qua.',
  },
  {
    primaryId: 'rw-blind-truck-parallel',
    chapterNumber: 7,
    role: 'situation',
    title: 'Thoát vùng điểm mù xe tải/container và phòng đuôi xe lớn quét rộng',
    mergedIds: ['011'],
    removedIds: [
      {
        legacyId: 'K6.09',
        reason: 'Lặp lại cùng 4 vùng điểm mù và nguyên tắc "thấy gương tài xế" đã trình bày sâu kèm hình 3D trong rw-blind-truck-parallel.',
      },
    ],
    editorialReason: 'Quy tắc sống còn khi đi chung đường với xe tải nặng tại Việt Nam.',
  },
  {
    primaryId: 'rw-oncoming-truck-wind',
    chapterNumber: 7,
    role: 'situation',
    title: 'Gió ngang cầu cạn, luồng gió xe tải và bị tạt bùn nước lên kính lái',
    mergedIds: ['056', '088'],
    editorialReason: 'Hợp nhất các tác động khí động học và mù kính tức thời từ xe lớn.',
  },
  {
    primaryId: 'h-03',
    chapterNumber: 7,
    role: 'guide',
    title: 'Đối phó đèn pha đối diện chói mắt ban đêm và nắng xiên chạng vạng',
    mergedIds: ['038', '072', '086'],
    removedIds: [
      {
        legacyId: 'K6.05',
        reason: 'Lặp lại đúng cách dời mắt nhìn vạch biên phải khi bị chói đèn pha đã có trong h-03.',
      },
    ],
    editorialReason: 'Giữ 1 bài toàn diện về giảm tầm nhìn do ánh sáng ngược chiều.',
  },
  {
    primaryId: 'h-04',
    chapterNumber: 7,
    role: 'guide',
    title: 'Tầm nhìn kém: sương mù dày, khói rơm, bụi đất xe ben và vào hầm đường bộ',
    mergedIds: ['029', '055', '057', '065', '093'],
    editorialReason: 'Hợp nhất 6 tình huống cùng nguyên lý bật đèn chiếu gần/sương mù và giữ tốc độ theo tầm nhìn.',
  },
  {
    primaryId: 'h-06',
    chapterNumber: 7,
    role: 'guide',
    title: 'Đánh giá đường ngập sâu, vũng nước che ổ gà và phòng thủy kích Vios',
    mergedIds: ['030', '103', 'rw-terrain-rain-flood-glare'],
    removedIds: [
      {
        legacyId: 'K6.04',
        reason: 'Trùng lặp ngưỡng ngập nửa bánh xe và cấm đề máy lại khi chết máy trong nước với h-06.',
      },
    ],
    editorialReason: 'Gộp toàn bộ hướng dẫn đánh giá độ sâu và kỹ thuật lội nước an toàn.',
  },
  {
    primaryId: 'K1.16',
    chapterNumber: 7,
    role: 'situation',
    title: 'Lái xe trời mưa lớn, vào cua mặt đường trơn bùn đất và nước xiết qua đèo',
    mergedIds: ['019', '035', '068', '073'],
    editorialReason: 'Hợp nhất 5 tình huống giảm độ bám lốp do mưa, bùn và nước chảy ngang.',
  },
  {
    primaryId: '028',
    chapterNumber: 7,
    role: 'situation',
    title: 'Đường nông thôn phơi rơm rạ chiếm mặt đường',
    editorialReason: 'Rủi ro quấn gầm nóng bô và trượt bánh đặc thù đường làng Việt Nam.',
  },
  {
    primaryId: '033',
    chapterNumber: 7,
    role: 'situation',
    title: 'Phòng xe đạp và xe tải chạy ban đêm không đèn phản quang/đèn hậu',
    mergedIds: ['085'],
    editorialReason: 'Hợp nhất rủi ro vật cản tối màu không tự phát sáng.',
  },
  {
    primaryId: '034',
    chapterNumber: 7,
    role: 'situation',
    title: 'Xe máy lao ra bất ngờ từ nhánh đường đê hoặc cổng khu công nghiệp',
    mergedIds: ['083'],
    editorialReason: 'Hợp nhất kịch bản luồng xe nhánh lao nhập không quan sát.',
  },

  // =========================================================================
  // CHƯƠNG 8: Xử lý nguy hiểm & tình huống bất ngờ (57 gốc -> 17 bài sâu)
  // =========================================================================
  {
    primaryId: 'K2.12',
    chapterNumber: 8,
    role: 'guide',
    title: 'Phanh khẩn cấp trên xe CÓ ABS: đạp giữ cứng và đánh lái tránh',
    editorialReason: 'Tách bạch bắt buộc khỏi xe không ABS để không đạp nhấp nhả sai kỹ thuật.',
  },
  {
    primaryId: 'K2.13',
    chapterNumber: 8,
    role: 'guide',
    title: 'Phanh khẩn cấp trên xe KHÔNG có ABS: kỹ thuật phanh ngưỡng tránh khóa bánh',
    editorialReason: 'Tách bạch rõ cơ chế mất khả năng đánh lái khi khóa bánh.',
  },
  {
    primaryId: 'h-01',
    chapterNumber: 8,
    role: 'situation',
    title: 'Phản xạ khẩn khi xe trước phanh gấp, xe máy tạt đầu và xe từ ngõ lao ra',
    mergedIds: ['K2.04', 'rw-encroach-cutin', '005', '004'],
    removedIds: [
      {
        legacyId: 'K2.07',
        reason: 'Lặp lại cùng phản xạ phanh khẩn cấp khi xe trước phanh gấp như h-01.',
      },
      {
        legacyId: '007',
        reason: 'Kịch bản xe trước phanh gấp do xe máy cắt ngang trùng trực tiếp nhóm h-01/K2.04.',
      },
    ],
    editorialReason: '1 bài xử lý hoàn chỉnh không chia nhỏ máy móc theo cùng phản xạ phanh khẩn.',
  },
  {
    primaryId: 'h-02',
    chapterNumber: 8,
    role: 'situation',
    title: 'Xử lý trẻ em đuổi bóng và người đi bộ lao ngang bất ngờ',
    mergedIds: ['K2.05', '012', '058'],
    editorialReason: 'Hợp nhất 4 tình huống ưu tiên tuyệt đối sinh mạng người đi bộ/trẻ nhỏ.',
  },
  {
    primaryId: 'd-07',
    chapterNumber: 8,
    role: 'exercise',
    title: 'Đánh lái tránh chướng ngại vật gấp, trả lại làn và tránh va chạm chữ T',
    mergedIds: ['K1.17', 'K2.06', '108'],
    editorialReason: 'Gộp kỹ năng kiểm soát đánh lái kép và tránh xe vượt đèn đỏ góc chữ T.',
  },
  {
    primaryId: 'K2.08',
    chapterNumber: 8,
    role: 'guide',
    title: 'Phanh kiểm soát trên đường ướt và khi bắt buộc phải phanh trong khúc cua',
    mergedIds: ['K2.10'],
    editorialReason: 'Gộp hai giới hạn vật lý độ bám thấp và lực ngang khi cua.',
  },
  {
    primaryId: 'h-05',
    chapterNumber: 8,
    role: 'situation',
    title: 'Trượt nước (hydroplaning), văng đuôi xe và trượt trên dầu loang/đá dăm',
    mergedIds: ['K2.11', '049', '107', '116'],
    editorialReason: 'Hợp nhất các tình huống mất bám lốp đột ngột (nhả ga, giữ thẳng lái, cấm phanh chết).',
  },
  {
    primaryId: 'h-07',
    chapterNumber: 8,
    role: 'situation',
    title: 'Gia súc, chó băng ngang đường và nằm giữa khúc cua đèo',
    mergedIds: ['021', '067'],
    removedIds: [
      {
        legacyId: '023',
        reason: 'Lặp lại cùng nguyên tắc giữ thẳng lái, giảm tốc và cấm đánh lái gấp văng lề như h-07.',
      },
      {
        legacyId: '097',
        reason: 'Cùng tình huống chó/gia súc băng ngang từ ruộng ven đường như h-07.',
      },
    ],
    editorialReason: 'Giữ rõ thông điệp an toàn: ưu tiên giữ thẳng lái, tránh văng sang làn đối diện.',
  },
  {
    primaryId: '045',
    chapterNumber: 8,
    role: 'situation',
    title: 'Vật rơi từ thùng xe tải, đá sạt lở sau cua đèo và vật cản đột ngột giữa phố',
    mergedIds: ['064', '113', '115'],
    editorialReason: 'Hợp nhất các tình huống vật thể lạ xuất hiện bất ngờ trên mặt đường.',
  },
  {
    primaryId: 'h-08',
    chapterNumber: 8,
    role: 'situation',
    title: 'Xử lý nổ lốp tốc độ cao và dấu hiệu phát hiện sớm lốp phồng',
    removedIds: [
      {
        legacyId: 'K6.14',
        reason: 'Nội dung xử lý nổ lốp/hỏng hóc cơ bản trùng trực tiếp quy trình chi tiết của h-08.',
      },
      {
        legacyId: '059',
        reason: 'Tình huống nổ lốp cao tốc lặp lại quy trình giữ chặt vô lăng và nhả ga từ từ của h-08.',
      },
    ],
    editorialReason: 'Tập trung 1 quy trình chuẩn xác: giữ vô lăng thẳng, không phanh chết, giảm ga từ từ.',
  },
  {
    primaryId: 'h-09',
    chapterNumber: 8,
    role: 'situation',
    title: 'Xử lý kẹt chân ga hoặc thảm sàn cuốn bàn đạp phanh',
    mergedIds: ['104'],
    editorialReason: 'Tách bạch rõ khỏi sự cố mất/sôi dầu phanh để không xử lý nhầm.',
  },
  {
    primaryId: '071',
    chapterNumber: 8,
    role: 'situation',
    title: 'Đổ dốc gặp mùi khét/giảm hiệu lực phanh và xe lớn mất phanh trôi ngược',
    mergedIds: ['110'],
    editorialReason: 'Tình huống nhiệt phanh (brake fade) độc lập với kẹt bàn đạp.',
  },
  {
    primaryId: 'h-10',
    chapterNumber: 8,
    role: 'situation',
    title: 'Động cơ quá nhiệt bốc hơi nước, mùi khét hoặc khói dưới nắp capo',
    mergedIds: ['106'],
    removedIds: [
      {
        legacyId: '070',
        reason: 'Cùng quy trình tấp lề an toàn, tắt máy và không mở nắp két nước nóng như h-10.',
      },
    ],
    editorialReason: 'Gộp dấu hiệu khói/mùi khét với cảnh báo bỏng hơi nước két làm mát.',
  },
  {
    primaryId: 'h-11',
    chapterNumber: 8,
    role: 'situation',
    title: 'Xe chết máy giữa giao lộ đông và đèn áp suất dầu/ắc-quy đỏ sáng',
    mergedIds: ['105'],
    removedIds: [
      {
        legacyId: '102',
        reason: 'Trùng trực tiếp tình huống xe chết máy giữa giao lộ đông của h-11.',
      },
    ],
    editorialReason: '1 bài xử lý gọn khi xe tắt máy hoặc báo lỗi nguồn/dầu giữa đường.',
  },
  {
    primaryId: 'h-12',
    chapterNumber: 8,
    role: 'guide',
    title: 'Phòng tránh mệt mỏi, buồn ngủ đường dài và kiệt sức xuyên đêm',
    removedIds: [
      {
        legacyId: '060',
        reason: 'Cùng khuyến cáo nghỉ chợp mắt 15–20 phút khi buồn ngủ trên cao tốc như h-12.',
      },
      {
        legacyId: '120',
        reason: 'Cùng nguyên lý phòng kiệt sức lái đêm như h-12.',
      },
    ],
    editorialReason: 'Nhấn mạnh giải pháp duy nhất là dừng nghỉ an toàn, không chống đỡ bằng cà phê/mở kính.',
  },
  {
    primaryId: '036',
    chapterNumber: 8,
    role: 'situation',
    title: 'Nguy hiểm bất ngờ đặc thù: tải vượt trong cua, dầu đèo, trụ A khuất, xe máy ngã, khói hóa chất',
    mergedIds: ['078', '079', '111', '114'],
    editorialReason: 'Gộp thành nhóm tham khảo nhanh các tình huống hiếm nhưng hậu quả nghiêm trọng.',
  },
  {
    primaryId: '109',
    chapterNumber: 8,
    role: 'situation',
    title: 'Dừng tránh tai nạn ban đêm, xử lý va chạm nhẹ và sụp nắp cống đường ngập',
    mergedIds: ['118', '119'],
    editorialReason: 'Quy trình bảo vệ hiện trường, bật đèn cảnh báo và giữ an toàn bản thân.',
  },

  // =========================================================================
  // CHƯƠNG 9: Đỗ xe & hoàn thiện kỹ năng (13 gốc -> 8 bài sâu)
  // =========================================================================
  {
    primaryId: 'g-01',
    chapterNumber: 9,
    role: 'guide',
    title: 'Nguyên tắc vàng khi lùi: chậm – đủ 3 gương – nghiêng đầu kiểm tra',
    editorialReason: 'Nền tảng bắt buộc trước mọi bài lùi chuồng và ghép ngang.',
  },
  {
    primaryId: 'g-02',
    chapterNumber: 9,
    role: 'exercise',
    title: 'Lùi thẳng, chỉnh lệch đuôi và lùi cong vào cổng nhà',
    mergedIds: ['g-03'],
    editorialReason: 'Hợp nhất bài lùi thẳng và lùi theo cung cong trong 1 bài luyện nối tiếp.',
  },
  {
    primaryId: 'g-04',
    chapterNumber: 9,
    role: 'exercise',
    title: 'Lùi chuồng/ghép dọc vào ô đỗ vuông góc (mốc chuẩn Vios)',
    mergedIds: ['K5.11'],
    editorialReason: 'Gộp thao tác lùi dọc cơ bản với mốc kính/gương thực tế trên Toyota Vios.',
  },
  {
    primaryId: 'rw-park-reverse-tight-moto',
    chapterNumber: 9,
    role: 'situation',
    title: 'Lùi vào chỗ hẹp có xe máy chắn góc',
    editorialReason: 'Tình huống thực tế rất phổ biến ở bãi xe quán ăn/chung cư Việt Nam.',
  },
  {
    primaryId: 'g-05',
    chapterNumber: 9,
    role: 'exercise',
    title: 'Ghép xe song song sát lề 20–30 cm và tránh trầy mâm ở bó vỉa cao',
    mergedIds: ['K5.10', 'rw-park-parallel-high-curb'],
    editorialReason: 'Hợp nhất ghép song song chuẩn, mốc Vios 20–30 cm và lưu ý bó vỉa cao/rãnh thoát nước.',
  },
  {
    primaryId: 'rw-park-exit-blind',
    chapterNumber: 9,
    role: 'situation',
    title: 'Ra khỏi chuồng khuất tầm nhìn và đề phòng xe khác lùi đột ngột',
    mergedIds: ['016'],
    editorialReason: 'Gộp cả hai chiều quan sát: xe mình rời chuồng và xe khác lùi từ bãi ra phố.',
  },
  {
    primaryId: 'g-06',
    chapterNumber: 9,
    role: 'guide',
    title: 'Đỗ xe trên dốc, đánh lái chèn bánh và kiểm tra sau hành trình',
    editorialReason: 'Quy tắc an toàn cơ khí khi dừng xe lâu trên đường nghiêng.',
  },
  {
    primaryId: 'e-12',
    chapterNumber: 9,
    role: 'exercise',
    title: 'Liên hệ kỹ năng lái thực chiến với các bài thi sát hạch',
    editorialReason: 'Khép lại giáo trình bằng sự kết nối rõ ràng giữa mẹo thi và lái thực tế.',
  },
];
