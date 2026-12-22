import { Chapter, GearReferenceRow } from '../types/textbook';

/**
 * Bảng tham khảo tốc độ – vòng tua – cấp số cho ô tô số sàn phổ thông (máy xăng 1.2L–1.6L).
 * LƯU Ý BẮT BUỘC: Chỉ mang tính THAM KHẢO. Tốc độ phù hợp thay đổi tùy tỷ số truyền,
 * dung tích động cơ, tải trọng, độ dốc và điều kiện đường thực tế.
 */
export const GEAR_RPM_REFERENCE_TABLE: GearReferenceRow[] = [
  {
    gear: 'Số 1',
    speedRangeKmH: '0 – 15 km/h',
    rpmRange: '1.000 – 2.200 vòng/phút',
    role: 'Lực kéo lớn nhất · Tốc độ thấp',
    whenToUse: 'Khởi hành, nhích kẹt xe, leo dốc rất gắt, đổ dốc rất gắt, qua khe cổng hẹp.',
    warning: 'Không kéo số 1 quá cao gây gằn và tốn xăng; dễ giật khi buông ga đột ngột.',
  },
  {
    gear: 'Số 2',
    speedRangeKmH: '15 – 30 km/h',
    rpmRange: '1.300 – 2.400 vòng/phút',
    role: 'Lực kéo khỏe · Linh hoạt đô thị',
    whenToUse: 'Chạy chậm trong ngõ, qua chợ, gờ giảm tốc, rẽ giao lộ, leo/đổ dốc vừa.',
    warning: 'Đi số 2 dưới ~8–10 km/h không có đà dễ rung máy và có nguy cơ chết máy.',
  },
  {
    gear: 'Số 3',
    speedRangeKmH: '30 – 45 km/h',
    rpmRange: '1.500 – 2.500 vòng/phút',
    role: 'Cân bằng lực kéo & độ êm',
    whenToUse: 'Đường phố thông thoáng, tăng tốc khi vượt ngắn ở tốc độ trung bình, dốc thoai thoải.',
    warning: 'Nếu xe chở nặng hoặc giảm xuống dưới ~20 km/h nên về số 2 sớm.',
  },
  {
    gear: 'Số 4',
    speedRangeKmH: '45 – 65 km/h',
    rpmRange: '1.600 – 2.600 vòng/phút',
    role: 'Chạy ổn định · Ít tiếng ồn',
    whenToUse: 'Đường đô thị đường đôi thông thoáng, ngoại thành bằng phẳng, duy trì tốc độ đều.',
    warning: 'Lực kéo yếu hơn số 3; không cố dùng số 4 để vượt xe hoặc leo dốc dài.',
  },
  {
    gear: 'Số 5',
    speedRangeKmH: 'Từ ~60–65 km/h trở lên',
    rpmRange: '1.800 – 2.800 vòng/phút',
    role: 'Tiết kiệm nhiên liệu · Đường trường',
    whenToUse: 'Quốc lộ bằng phẳng, cao tốc (trong giới hạn biển báo) khi giữ ga ổn định.',
    warning: 'Động cơ yếu khi cần tăng tốc gấp hoặc lên dốc; muốn vượt dứt khoát hãy về số 4 hoặc 3 phù hợp.',
  },
  {
    gear: 'Số R (Lùi)',
    speedRangeKmH: '0 – 10 km/h',
    rpmRange: 'Garanti – 1.500 vòng/phút',
    role: 'Lùi chậm · Kiểm soát bằng côn/phanh',
    whenToUse: 'Lùi chuồng, ghép xe, quay đầu nhiều nhịp sau khi đã dừng hẳn xe.',
    warning: 'Tuyệt đối không vào số R khi xe còn lăn tới; luôn giữ chân hờ phanh.',
  },
];

export const PART_B_CHAPTERS: Chapter[] = [
  {
    id: 'ch-b1',
    number: 21,
    displayNumber: 'B1',
    partCode: 'B',
    title: 'Hiểu động cơ, vòng tua (RPM) và hộp số',
    shortTitle: 'Động cơ, RPM & hộp số',
    group: 'Phần B · Kỹ thuật số sàn',
    recommendedWeek: 'Tuần 1–2 (Chuyên sâu)',
    summary:
      'Giải thích dễ hiểu cách động cơ tạo lực kéo, ý nghĩa vòng tua RPM, mô-men xoắn, tỷ số truyền, vùng vòng tua lái êm, nhận biết ì/gằn máy và nghe tiếng động cơ để chọn đúng thời điểm lên/về số.',
    objectives: [
      'Hiểu vì sao số thấp khỏe nhưng chậm, số cao tiết kiệm nhưng yếu lực kéo.',
      'Nhận diện ngay qua tai nghe và cảm giác vô lăng khi máy bị ì, gằn hoặc sắp chết máy.',
    ],
    lessons: [
      {
        id: 'b1-1',
        number: 'B1.1',
        title: 'Nguyên lý lực kéo, RPM, mô-men xoắn và tỷ số truyền hộp số',
        basis: 'physics',
        objectives: [
          'Đọc đúng đồng hồ vòng tua (RPM) trên bảng đồng hồ.',
          'Hiểu mối liên hệ giữa tốc độ, vòng tua và cấp số — biết khi nào máy ì, gằn hay sắp tắt.',
        ],
        knowledge: [
          'Động cơ đốt trong tạo lực quay liên tục (đo bằng vòng tua máy **RPM** — số vòng quay trục khuỷu mỗi phút, ký hiệu ×1000 trên đồng hồ). Khi đứng yên nổ không tải (garanti), động cơ thường ở khoảng 700–900 vòng/phút. **Mô-men xoắn** hiểu nôm na là “sức khỏe kéo” giúp xe bứt tốc, chở nặng hoặc leo dốc.',
          'Hộp số đóng vai trò như líp xe đạp: **Số thấp (1, 2)** có tỷ số truyền lớn — động cơ quay nhiều vòng bánh xe mới quay 1 vòng nên lực kéo rất khỏe (dễ đề-pa, leo dốc) nhưng tốc độ tối đa thấp. **Số cao (4, 5)** cho bánh xe quay nhanh hơn với ít vòng quay động cơ hơn — êm và tiết kiệm xăng, nhưng lực kéo yếu khi chạy chậm hoặc lên dốc.',
          'Vùng vòng tua lái xe thông thường trên ô tô xăng số sàn phổ thông thường dễ chịu nhất khoảng **1.500 – 2.500 vòng/phút** (một số xe dung tích nhỏ cần 2.000–2.800 khi chở nặng hoặc lên dốc). **Động cơ bị ì**: đi số quá cao so với tốc độ (vd: 15 km/h ở số 4), máy rung khựng, đạp ga không vọt, rất hại hộp số và tốn xăng. **Động cơ bị gằn**: kéo số quá thấp ở vòng tua cao (vd: số 1 chạy 30 km/h), máy gào to, giật mạnh khi nhả ga. **Nguy cơ chết máy**: vòng tua rơi xuống dưới mức garanti (<700–800 RPM) khi còn đang bắt côn.',
          'Cách nghe tiếng máy để chuyển số không cần nhìn đồng hồ: tiếng máy trầm đều và êm là đúng số; tiếng máy rít cao hơn rõ rệt báo hiệu đến lúc lên số; tiếng máy rung “ục ục” dưới sàn hoặc đạp ga ì là báo hiệu phải về số ngay (hoặc đạp hết côn tránh tắt máy).',
        ],
        principle:
          'Đúng số = vòng tua nằm trong vùng khỏe và êm (~1.500–2.500 RPM khi đi đều) mà KHÔNG phải ép ga. Lắng nghe tiếng động cơ + cảm nhận độ rung sàn xe là cảm biến chính xác hơn việc cứ dán mắt xuống bảng đồng hồ.',
        whenToApply:
          'Áp dụng xuyên suốt mọi hành trình chạy xe số sàn, đặc biệt khi mới đổi sang một mẫu xe khác (máy 1.0L, 1.2L, 1.5L hay máy dầu).',
        driverViewpoint:
          'Mắt giữ chính trên mặt đường phía trước; chỉ liếc nhanh 0,5 giây xuống đồng hồ vòng tua (nếu xe có) khi đang làm quen xe mới ở sân tập.',
        observationGuide:
          'Kết hợp 3 tín hiệu: (1) Âm thanh máy; (2) Độ rung ở vô lăng/cần số/sàn chân; (3) Độ thoát của xe khi nhích nhẹ chân ga.',
        realExample:
          'Lên dốc cầu vượt với 4 người lớn trên xe ở số 4 tốc độ 40 km/h: đạp ga sâu nhưng xe không tăng tốc, máy rung “ục ục”. Chỉ cần đạp côn về dứt khoát số 3 (hoặc số 2 nếu dốc gắt), vòng tua lên vùng khỏe ~2.200–2.500 RPM và xe thoát dốc nhẹ nhàng.',
        figureIds: ['fig-1-shifter', 'fig-1-pedals'],
        steps: [
          'Đỗ xe an toàn nổ garanti: đọc chỉ số vòng tua không tải trên đồng hồ và ghi nhớ tiếng máy êm.',
          'Khi lái ở sân tập/đường vắng cùng giáo viên: thử nhích số 1 lên 2.500 RPM để nghe tiếng máy “đòi lên số”.',
          'Chuyển lên số 2 và cảm nhận tiếng máy dịu hẳn xuống vùng êm ~1.500–1.800 RPM.',
          'Tập rời mắt khỏi đồng hồ: nghe tiếng máy báo chuyển số, sau đó mới liếc xác nhận nhanh.',
        ],
        tips: [
          { text: 'Cùng 1 chiếc xe nhưng chở 5 người + bật điều hòa sẽ cần lên số muộn hơn một chút và về số sớm hơn so với đi 1 mình.', basis: 'physics' },
          { text: 'Xe số sàn máy dầu (diesel) có vòng tua cực đại thấp hơn và lực kéo ở tua thấp khỏe hơn xe máy xăng.', basis: 'physics' },
          { text: 'Kinh nghiệm nhanh: khi xe hơi rung gằn dưới chân dù chưa muốn dừng hẳn, hãy ưu tiên về 1 cấp số trước khi đạp thêm ga.', basis: 'experience' },
        ],
        neverDo: [
          'Không dán mắt vào đồng hồ vòng tua trong khi đang đi giữa giao thông đông người.',
          'Không cố đạp lút ga ở số cao khi máy đang rung ì dưới 1.200 RPM — rất hại động cơ và ly hợp.',
        ],
        practiceExercise:
          'Trên đường thẳng vắng có giáo viên ngồi cạnh, thực hành tăng số 1 → 2 → 3 → 4 ở 2 chế độ: (a) chỉ dựa vào nghe tiếng máy; (b) so sánh chênh lệch tốc độ với bảng tham khảo dưới đây.',
        recommendedReps: '5 lượt tăng – giảm số nghe tiếng máy.',
        mistakes: [
          { mistake: 'Học thuộc tốc độ cố định (vd: cứ đúng 20 km/h là số 2) bất kể dốc hay tải', cause: 'Bỏ qua mô-men xoắn, độ dốc và tải trọng.', fix: 'Kết hợp tốc độ + tiếng máy + độ dốc mặt đường để chọn cấp số.' },
        ],
        memoryTip: '“Máy gào → Lên số · Máy rung ì → Về số · Tiếng êm đều → Giữ nguyên”.',
        passCriteria: [
          'Nhận biết đúng lúc nào động cơ đang ì, gằn hoặc có nguy cơ chết máy.',
          'Giải thích được vì sao bảng tốc độ–cấp số chỉ mang tính tham khảo giữa các xe.',
        ],
        verificationNote: 'Tốc độ/vòng tua tham khảo trong bảng B1 xây dựng cho ô tô xăng phổ thông (1.2L–1.6L); xe dung tích nhỏ hơn, xe turbo hoặc xe máy dầu sẽ có dải khác — kiểm tra thêm sách hướng dẫn sử dụng xe thực tế.',
        quiz: [
          {
            id: 'qb1-1',
            category: 'Kỹ thuật',
            question: 'Hiện tượng động cơ rung “ục ục”, đạp ga xe không tăng tốc được khi đi chậm ở số 4 gọi là gì và cần xử lý thế nào?',
            options: [
              'Động cơ bị gằn — cần lên ngay số 5',
              'Động cơ bị ì (thiếu lực kéo ở số cao) — cần về số thấp hơn phù hợp (số 3 hoặc số 2)',
              'Xe hết nước rửa kính — cần bật gạt mưa',
              'Bình thường — cứ giữ số 4 đạp lút ga',
            ],
            correctIndex: 1,
            explanation: 'Ở số cao với tốc độ thấp, mô-men xoắn tại bánh không đủ thắng lực cản gây ì máy và hại hệ truyền động.',
          },
          {
            id: 'qb1-2',
            category: 'Kỹ thuật',
            question: 'Bảng tốc độ tham khảo cho các cấp số 1–5 trên xe số sàn có áp dụng cứng nhắc giống hệt nhau cho mọi ô tô không?',
            options: [
              'Có, mọi xe trên thế giới giống hệt nhau',
              'Không — mỗi xe có tỷ số truyền, dung tích máy, tải trọng và điều kiện dốc khác nhau nên chỉ mang tính tham khảo',
              'Chỉ khác nhau theo màu sơn xe',
              'Chỉ khác nhau khi chạy ban đêm',
            ],
            correctIndex: 1,
            explanation: 'Tỷ số truyền hộp số, mô-men xoắn, số người chở và độ dốc đều làm thay đổi thời điểm lên/về số tối ưu.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương B1',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 2/2 câu để nắm vững nền tảng lực kéo và vòng tua.',
      remediationList: ['Đọc lại phần phân biệt ì máy / gằn máy và bảng tham khảo RPM theo cấp số.'],
      questions: [
        {
          id: 'ctb1-1',
          category: 'Kỹ thuật',
          question: 'Khi chạy số 1 ở tốc độ 30 km/h trên đường bằng, động cơ đang rơi vào trạng thái nào?',
          options: ['Hoạt động tiết kiệm tối ưu', 'Bị gằn (vòng tua cao, ồn, giật mạnh khi nhả ga)', 'Bị ì', 'Tự chuyển sang số 2'],
          correctIndex: 1,
          explanation: 'Số 1 chỉ dùng lực kéo lớn tốc độ thấp; kéo lên 30 km/h làm vòng tua vọt cao, ồn và hao nhiên liệu.',
        },
        {
          id: 'ctb1-2',
          category: 'Kỹ thuật',
          question: 'Khi nào xe số sàn có nguy cơ cao nhất bị chết máy?',
          options: [
            'Khi chạy số 5 ở 80 km/h',
            'Khi vòng tua rơi xuống dưới mức garanti trong lúc chân côn vẫn đang bám',
            'Khi dừng hẳn đã về số N và kéo phanh tay',
            'Khi tắt điều hòa',
          ],
          correctIndex: 1,
          explanation: 'Khi động cơ không còn đủ tốc độ quay tối thiểu để thắng lực cản bánh xe mà côn vẫn nối cứng thì máy sẽ tắt ngay.',
        },
      ],
    },
  },
  {
    id: 'ch-b2',
    number: 22,
    displayNumber: 'B2',
    partCode: 'B',
    title: 'Vào số đúng với tốc độ và điều kiện đường',
    shortTitle: 'Chọn số theo đường',
    group: 'Phần B · Kỹ thuật số sàn',
    recommendedWeek: 'Tuần 2 (Chuyên sâu)',
    summary:
      'Làm chủ việc chuyển số 1→2→3→4→5, về số đúng nhịp và chọn cấp số chuẩn trong 10 tình huống thực tế Việt Nam (phố chậm, chợ/khu dân cư, gờ giảm tốc, giao lộ, leo dốc, đổ đèo, cua, vượt, đường trường, chở nặng).',
    objectives: [
      'Phân biệt rạch ròi 3 khái niệm: Tốc độ tối đa theo luật · Tốc độ phù hợp điều kiện đường · Tốc độ êm của động cơ.',
      'Chọn đúng cấp số TRƯỚC khi bước vào chướng ngại, khúc cua hoặc con dốc.',
    ],
    lessons: [
      {
        id: 'b2-1',
        number: 'B2.1',
        title: 'Quy tắc lên/về số trong 10 điều kiện đường thực tế & 3 mức tốc độ',
        basis: 'physics',
        objectives: [
          'Không nhầm tốc độ tối đa cho phép theo luật với tốc độ an toàn bắt buộc phải đi.',
          'Chủ động chọn đúng số cho chợ, gờ giảm tốc, giao lộ, cua, leo dốc, đổ đèo, vượt xe và chở nặng.',
        ],
        knowledge: [
          'Rất nhiều tài xế mới lẫn lộn 3 mức tốc độ: **(1) Tốc độ tối đa theo luật** (ví dụ theo Thông tư 38/2024/TT-BGTVT: ô tô con trong khu đông dân cư tối đa 50 km/h với đường hai chiều / 1 làn và 60 km/h với đường đôi / ≥2 làn cùng chiều; ngoài khu đông dân cư tương ứng 80 và 90 km/h) — đó là TRẦN KHÔNG ĐƯỢC VƯỢT, không phải tốc độ bắt buộc phải đi. **(2) Tốc độ phù hợp điều kiện đường** (qua chợ đông, trời mưa, cổng trường có thể chỉ nên đi 15–25 km/h). **(3) Tốc độ êm của động cơ** (chọn số nào giúp máy không ì, không gằn tại tốc độ phù hợp đó).',
          'Cách chọn số chuẩn theo bối cảnh thực tế Việt Nam: **Khởi hành**: luôn bắt đầu bằng số 1 (trên đường rất dốc xuống thuận chiều vẫn nên khởi hành số 1 cho an toàn kiểm soát). **Chợ & khu dân cư đông**: ưu tiên số 2 (15–25 km/h), đông kín người nhích chậm thì về số 1. **Gờ giảm tốc**: giảm tốc TRƯỚC gờ → về số 2 (gờ cao/sắc về số 1) → buông phanh ngay trước khi bánh trước chạm gờ để giảm xóc êm → qua gờ rồi mới tăng ga. **Giao lộ & khúc cua**: giảm tốc và về số 2 (hoặc 3 nếu cua rất rộng) khi xe còn đang đi thẳng TRƯỚC vạch vào cua.',
          '**Leo dốc**: chọn số thấp TRƯỚC chân dốc; xe chở nặng phải đi thấp hơn 1 cấp số so với đi 1 mình (ví dụ dốc thường số 3 thì chở 5 người đi số 2). **Đổ đèo**: chọn số thấp tương đương hoặc thấp hơn số dùng để leo chính con dốc đó (“Lên số nào, xuống số đó”) để dùng phanh động cơ ghì xe. **Vượt xe**: không cố vượt bằng số 5 đang ì — nếu an toàn và đủ tầm nhìn, về số 4 hoặc số 3 để có lực kéo dứt khoát rồi lên số lại khi đã hoàn tất.',
        ],
        principle:
          'Luôn giảm tốc độ và chọn cấp số PHÙ HỢP TRƯỚC khi vào chướng ngại, khúc cua hay con dốc — đừng đợi vào giữa cua hoặc mất đà giữa dốc mới cuống cuồng mò cần số.',
        whenToApply:
          'Mọi chuyến đi từ nội thành đông đúc tới quốc lộ và đường đèo.',
        driverViewpoint:
          'Nhìn xa đọc biển báo tốc độ, gờ giảm tốc, mặt dốc, mật độ xe máy từ 50–100 m để chuẩn bị thao tác số từ sớm.',
        observationGuide:
          'Đọc biển tốc độ khu đông dân cư (Biển R.420/R.421), vạch kẻ đường, độ dốc dọc, mật độ người đi bộ hai bên đường.',
        realExample:
          'Trên đường đôi khu đông dân cư (tốc độ tối đa luật cho phép 60 km/h), nhưng đúng giờ học sinh tan trường trước cổng trường đông nghịt. Tài xế kinh nghiệm hạ về 20–25 km/h số 2, đặt chân hờ phanh thay vì chạy đúng 60 km/h.',
        figureIds: ['fig-1-shifter', 'fig-5-pov-straight'],
        steps: [
          'Đánh giá điều kiện đường thực tế (mưa, đông, dốc, tầm nhìn) → quyết định tốc độ an toàn.',
          'Kiểm tra tốc độ đó có nằm dưới trần quy định pháp luật hiện hành (Thông tư 38/2024/TT-BGTVT / biển báo tại chỗ) hay không.',
          'Chọn cấp số sao cho tại tốc độ đó động cơ chạy êm (~1.500–2.500 RPM) và có sẵn lực kéo khi cần thoát tình huống.',
          'Hoàn tất về số khi xe đang đi thẳng, trước cua / trước dốc / trước gờ giảm tốc.',
        ],
        tips: [
          { text: 'Theo Thông tư 38/2024/TT-BGTVT (hiệu lực 01/01/2025), tốc độ tối đa ô tô con trong khu đông dân cư là 50/60 km/h; ngoài khu đông dân cư là 80/90 km/h tùy đường hai chiều hay đường đôi.', basis: 'law', note: 'Luôn ưu tiên biển báo tốc độ cắm thực tế tại đoạn đường đó.' },
          { text: 'Quy tắc “Lên số nào, xuống số đó” giúp hạn chế tối đa việc rà phanh liên tục gây sôi dầu phanh khi đổ đèo.', basis: 'physics' },
          { text: 'Tập chuyển số theo trình tự không bỏ bước khi mới học; sau khi thành thạo bạn vẫn có thể về thẳng 4→2 khi đã phanh giảm tốc xuống đúng dải số 2.', basis: 'experience' },
        ],
        neverDo: [
          'Không giữ số 5 hay về số N (mo) khi đang đổ đèo dốc dài.',
          'Không đợi tới giữa khúc cua gắt mới đạp hết côn để mò về số.',
          'Không chạy kịch tốc độ tối đa 60 km/h qua chợ, cổng trường hay trong mưa ngập.',
        ],
        practiceExercise:
          'Lập kế hoạch 1 vòng chạy sân tập giả lập 5 bối cảnh: (1) Khởi hành số 1 → 2 → 3; (2) Gặp gờ giảm tốc về 2; (3) Vào cua vuông về 2 trước cua; (4) Tăng tốc giả định đường trường 3 → 4; (5) Dừng êm.',
        recommendedReps: '5 vòng liên tiếp mượt mà không khựng giật.',
        mistakes: [
          { mistake: 'Đang chạy 40 km/h gặp gờ giảm tốc cứ đạp lút côn lướt qua gờ ở số 3', cause: 'Ngại về số vì sợ thao tác nhiều.', fix: 'Phanh giảm tốc về ~15 km/h trước gờ → về số 2 → thả phanh trước khi lốp chạm gờ.' },
        ],
        memoryTip: '“Luật đặt trần · Đường chọn tốc · Máy chọn số · Chọn trước cua và trước dốc”.',
        passCriteria: [
          'Phân biệt chính xác 3 khái niệm tốc độ trong bài kiểm tra.',
          'Thực hiện về số trước khi vào cua / qua gờ giảm tốc 5/5 lần không mất kiểm soát.',
        ],
        legalNote: 'Mức tốc độ tối đa tham chiếu theo Thông tư 38/2024/TT-BGTVT (áp dụng từ 01/01/2025). Trường hợp có biển báo tốc độ riêng trên đường, bắt buộc tuân thủ biển báo.',
        quiz: [
          {
            id: 'qb2-1',
            category: 'Luật giao thông',
            question: 'Theo Thông tư 38/2024/TT-BGTVT, tốc độ tối đa của ô tô con trên đường hai chiều (không có dải phân cách giữa) TRONG khu vực đông dân cư là bao nhiêu?',
            options: ['40 km/h', '50 km/h', '60 km/h', '80 km/h'],
            correctIndex: 1,
            explanation: 'Trong khu đông dân cư, đường hai chiều hoặc đường một chiều có 1 làn xe cơ giới tối đa là 50 km/h; đường đôi hoặc ≥2 làn cơ giới cùng chiều tối đa là 60 km/h.',
          },
          {
            id: 'qb2-2',
            category: 'Kỹ thuật',
            question: 'Khi chở đủ 5 người cùng hành lý nặng chuẩn bị đi qua một con dốc dài, bạn nên chọn cấp số như thế nào?',
            options: [
              'Cứ giữ số 5 lấy đà từ xa',
              'Chủ động chọn số thấp hơn so với khi đi 1 mình trước khi vào dốc để giữ lực kéo ổn định',
              'Về số N thả trôi',
              'Chỉ cần bật điều hòa mạnh hơn',
            ],
            correctIndex: 1,
            explanation: 'Tải nặng làm tăng lực cản leo dốc; về số thấp trước khi vào dốc giúp máy không ì và giữ tốc độ an toàn.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương B2',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 2/2 câu (≥80%).',
      remediationList: ['Xem lại bảng tốc độ Thông tư 38/2024/TT-BGTVT và quy tắc về số trước cua/gờ/dốc.'],
      questions: [
        {
          id: 'ctb2-1',
          category: 'Kỹ thuật',
          question: 'Khi đang đi đường thẳng 45 km/h ở số 4 và phía trước là gờ giảm tốc lớn tại khu trường học, trình tự đúng là gì?',
          options: [
            'Giữ nguyên tốc độ và số 4 lao qua gờ',
            'Giảm tốc bằng phanh TRƯỚC gờ → về số 2 (hoặc 1 nếu gờ rất cao) → buông phanh ngay khi lốp chạm gờ → qua gờ rồi mới tăng ga',
            'Đạp lút côn giữ yên cho xe lao tự do qua gờ rồi thắng gấp',
            'Về số R',
          ],
          correctIndex: 1,
          explanation: 'Giảm tốc và chọn đúng số trước gờ bảo vệ hệ thống treo, giúp kiểm soát xe êm và sẵn sàng xử lý học sinh băng qua.',
        },
        {
          id: 'ctb2-2',
          category: 'Luật giao thông',
          question: 'Trên đường đôi ngoài khu vực đông dân cư (biển báo không ghi hạn chế riêng), tốc độ tối đa của ô tô con theo Thông tư 38/2024/TT-BGTVT là bao nhiêu?',
          options: ['70 km/h', '80 km/h', '90 km/h', '120 km/h'],
          correctIndex: 2,
          explanation: 'Ngoài khu đông dân cư (trừ cao tốc), đường đôi hoặc đường một chiều ≥2 làn cơ giới có tốc độ tối đa 90 km/h với ô tô con.',
        },
      ],
    },
  },
  {
    id: 'ch-b3',
    number: 23,
    displayNumber: 'B3',
    partCode: 'B',
    title: 'Kỹ thuật phối hợp côn – ga – phanh',
    shortTitle: 'Phối hợp côn – ga – phanh',
    group: 'Phần B · Kỹ thuật số sàn',
    recommendedWeek: 'Tuần 1–2 (Cốt lõi)',
    summary:
      'Làm chủ nhịp chân trái (côn) và chân phải (ga/phanh): tìm điểm bắt côn, khởi hành không giật, xe đang đỗ, có xe sau, dừng lâu, lên/xuống số mượt, tốc độ nhả côn, dừng êm và bỏ thói quen rà côn/tì chân côn.',
    objectives: [
      'Phối hợp nhịp nhàng côn – ga khi khởi hành và chuyển số không giật khựng.',
      'Dừng xe êm không chúi đầu, không chết máy và loại bỏ hoàn toàn thói quen tì chân lên côn.',
    ],
    lessons: [
      {
        id: 'b3-1',
        number: 'B3.1',
        title: 'Điểm bắt côn, khởi hành mượt, chuyển số êm & bỏ thói quen hại côn',
        basis: 'physics',
        objectives: [
          'Cảm nhận chính xác điểm bắt côn của xe trong vòng 3 giây.',
          'Khởi hành, lên số, xuống số và dừng xe êm ái như tài xế lâu năm.',
        ],
        knowledge: [
          '**Điểm bắt côn (Biting Point)**: là khoảng hành trình nơi hai lá côn bắt đầu chạm vào nhau để truyền lực từ động cơ xuống bánh xe. Dấu hiệu nhận biết trên mọi xe số sàn: (1) Vòng tua máy giảm nhẹ ~100–200 RPM; (2) Đầu xe hơi nhổm/khẽ rung tiến; (3) Âm thanh động cơ trầm hơn rõ rệt.',
          '**Khởi hành không giật (đường bằng)**: đạp hết côn → vào số 1 → giữ gót trái làm điểm tựa, nhả chậm côn tới điểm bắt côn → giữ yên chân côn ~0,5–1 giây cho xe tự lăn đều (hoặc nhích thêm ga cực nhẹ ~1.200–1.500 RPM nếu muốn bứt nhanh hơn khi có xe phía sau) → sau khi xe đã lăn mượt mới nhả hẳn côn và đặt chân trái sang bàn nghỉ bên trái.',
          '**Khi xe đang đỗ hoặc dừng lâu**: kéo phanh tay và về số N (mo), nhả hoàn toàn chân côn để giảm tải cho vòng bi tê (bạc đạn cắt côn) và giúp chân trái đỡ mỏi. Khi chuẩn bị đi lại trước khoảng 2 giây (ví dụ đèn bên cạnh chuyển vàng), mới đạp côn → vào số 1 → hạ phanh tay → khởi hành nhịp nhàng.',
          '**Tốc độ nhả côn khác nhau theo từng số**: số 1 → nhả CHẬM nhất quanh điểm bắt côn (tránh giật/chết máy). Số 2 → nhả đều trung bình trong ~1 giây. Số 3 → 4 → 5 → có thể nhả dứt khoát hơn (0,5–0,7 giây) nhưng vẫn mượt mà, không bật tung chân. **Nguyên tắc bảo vệ côn**: KHÔNG giữ côn nửa chừng kéo dài khi đang chạy nhanh hoặc leo dốc để “hãm xe”, và TUYỆT ĐỐI KHÔNG tì nhẹ chân trái lên bàn đạp côn khi đang đi đều (bàn chân phải rời khỏi bàn đạp côn sang chỗ để chân nghỉ).',
        ],
        principle:
          'Bí quyết của đôi chân mượt mà: Chân trái giữ gót chạm sàn khi điều tiết côn quanh điểm bắt; chân phải luôn chuyển đổi gót hình chữ V giữa phanh và ga — không bao giờ nhầm hai bàn đạp.',
        whenToApply:
          'Áp dụng cho mọi lần khởi hành, chuyển số, đi chậm qua kẹt xe và dừng đèn đỏ.',
        driverViewpoint:
          'Tập không nhìn xuống chân bàn đạp — giữ mắt hướng phía trước, cảm nhận qua lòng bàn chân, gót chân và độ rung thân xe.',
        observationGuide:
          'Trong lúc dừng lâu hoặc nhích chậm: mắt quét gương sau (đề phòng xe sau bám sát), mũi xe (khoảng cách xe trước) và tín hiệu đèn giao thông.',
        realExample:
          'Khi dừng đèn đỏ 60 giây giữa trời nắng nóng, nhiều học viên vẫn đạp chặt côn giữ số 1 suốt phút. Kết quả chân trái mỏi run, lúc đèn xanh nhả hụt chân gây chết máy ngay giữa ngã tư. Hãy về N, kéo phanh tay, thả lỏng chân côn nghỉ hoàn toàn.',
        figureIds: ['fig-1-pedals', 'fig-1-shifter'],
        steps: [
          'Đường bằng yên tĩnh: luyện “Côn không ga” — nhả chậm đến điểm bắt côn, giữ yên 2 giây cho xe trôi êm rồi nhả hết.',
          'Khởi hành có xe phía sau: nhả tới điểm bắt côn đồng thời mớm ga nhẹ (~1.200–1.500 RPM) → giữ côn êm 1 giây → thả hết côn.',
          'Lên số mượt: nhấc hẳn ga → đạp hết côn → sang số dứt khoát → nhả côn êm + mớm nhẹ ga đón tua.',
          'Dừng xe không giật: giảm tốc bằng phanh trước → khi xe chậm còn ~10–15 km/h (vòng tua sắp xuống garanti) mới đạp hết côn → nới nhẹ lực phanh ngay tích tắc xe sắp dừng hẳn để thân xe không chúi giật.',
        ],
        tips: [
          { text: 'Bỏ thói quen tì hờ mũi chân trái lên bàn đạp côn khi đang chạy — chỉ 1–2 kg lực tì cũng làm đĩa côn trượt ngầm, nhanh mòn cháy.', basis: 'physics' },
          { text: 'Nới nhẹ phanh đúng 0,5 giây cuối trước khi bánh xe ngừng hẳn (“kỹ thuật phanh champagne”) giúp người ngồi sau không bị dập người về trước.', basis: 'experience' },
          { text: 'Độ cao điểm bắt côn (thấp/vừa/cao) khác nhau tùy độ mòn lá côn của từng chiếc xe tập — luôn thử trước ở số 1 lúc mới lên xe.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'Không đạp côn trước rồi mới rà phanh từ tốc độ cao (làm mất lực phanh động cơ và quãng đường phanh dài hơn).',
          'Không dùng côn nửa chừng giữ xe đứng yên trên dốc thay cho phanh tay hoặc phanh chân.',
          'Không nhấc gót chân trái lơ lửng trên không khi đang tìm điểm bắt côn khiến chân run giật.',
        ],
        practiceExercise:
          'Bài “Dừng đèn đỏ giả lập” 10 lần liên tiếp: Đang số 2 giảm tốc → phanh êm → gần dừng đạp côn → dừng hẳn không chúi đầu → về N kéo phanh tay nghỉ 5 giây → khởi hành lại thật êm.',
        recommendedReps: '10 chu kỳ hoàn chỉnh liên tiếp không chết máy, không giật.',
        mistakes: [
          { mistake: 'Nhả côn quá nhanh ngay sau khi vào số 1–2', cause: 'Thiếu kiên nhẫn giữ lại ~0,5–1 giây ở điểm bắt côn.', fix: 'Đếm thầm “một” ngay tại điểm bắt côn khi xe bắt đầu lăn rồi mới nhấc hết chân.' },
          { mistake: 'Cứ giảm tốc là đạp côn thật sớm từ 50 km/h', cause: 'Sợ chết máy.', fix: 'Rà phanh giảm tốc trước, chỉ đạp hết côn khi xe sắp về gần tốc độ garanti của cấp số đang chạy.' },
        ],
        memoryTip: '“Tìm điểm bắt → Giữ một nhịp → Nhả hết nghỉ chân · Dừng lâu về N kéo phanh tay”.',
        passCriteria: [
          '10/10 lần khởi hành không giật, không chết máy.',
          'Tự động đặt chân trái sang bàn nghỉ sau mỗi lần nhả hết côn.',
        ],
        quiz: [
          {
            id: 'qb3-1',
            category: 'Kỹ thuật',
            question: 'Khi đang dừng chờ đèn đỏ kéo dài 60 giây trên đường bằng, thao tác nào tốt nhất cho cả người lái lẫn bộ ly hợp?',
            options: [
              'Đạp giữ cứng chân côn và giữ số 1 suốt 60 giây',
              'Về số N (mo), kéo phanh tay (hoặc giữ phanh chân) và nhả hoàn toàn chân côn để nghỉ',
              'Giữ xe đứng yên bằng cách rà nửa côn + mớm ga nhẹ',
              'Tắt máy ngay giữa ngã tư nếu đèn chỉ 30 giây',
            ],
            correctIndex: 1,
            explanation: 'Về N và nhả côn giúp chân trái không mỏi run và tránh mài mòn vòng bi cắt côn.',
          },
          {
            id: 'qb3-2',
            category: 'Kỹ thuật',
            question: 'Khi đang chạy đều 60 km/h ở số 4 trên đường trường, bàn chân trái của bạn phải đặt ở đâu?',
            options: [
              'Đặt nhẹ hờ lên bàn đạp côn để phản ứng cho nhanh',
              'Đặt hoàn toàn sang bàn để chân nghỉ bên trái, rời hẳn bàn đạp côn',
              'Để dưới sàn ngay dưới bàn đạp ga',
              'Gác lên hông cửa',
            ],
            correctIndex: 1,
            explanation: 'Tì chân lên bàn đạp côn gây trượt nhẹ lá côn liên tục, sinh nhiệt, mòn nhanh và tốn nhiên liệu.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương B3',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 2/2 câu và hoàn thành bài thực hành dừng/khởi hành êm.',
      remediationList: ['Tập lại nhịp giữ 1 giây tại điểm bắt côn và nới nhẹ phanh cuối trước khi xe dừng hẳn.'],
      questions: [
        {
          id: 'ctb3-1',
          category: 'Kỹ thuật',
          question: 'Khi đang chạy ở tốc độ 50 km/h và cần giảm tốc nhẹ để đi qua giao lộ đông, thao tác nào đúng nhất?',
          options: [
            'Đạp lút côn trước rồi mới rà phanh',
            'Nhấc ga và rà phanh chân trước để giảm tốc; chỉ đạp hết côn khi tốc độ hạ thấp sắp rung/chết máy hoặc cần về số',
            'Kéo phanh tay nhẹ',
            'Đạp đồng thời cả phanh và ga',
          ],
          correctIndex: 1,
          explanation: 'Giữ côn bám trong giai đoạn đầu phanh giúp tận dụng phanh động cơ và ổn định độ bám xe.',
        },
        {
          id: 'ctb3-2',
          category: 'Kỹ thuật',
          question: 'Thao tác nào giúp xe dừng hẳn êm ái mà hành khách không bị chúi đầu mạnh về phía trước?',
          options: [
            'Đạp mạnh phanh giữ cứng đến tận khi xe bật ngược lại',
            'Nới nhẹ bớt lực phanh ngay tích tắc xe sắp ngừng hẳn để giảm xóc hồi êm',
            'Nhả phanh rồi giật phanh tay thật mạnh',
            'Đạp lút ga trước khi dừng',
          ],
          correctIndex: 1,
          explanation: 'Giảm nhẹ lực phanh đúng nhịp cuối triệt tiêu cú bật ngược quán tính do giảm xóc trước đàn hồi lại.',
        },
      ],
    },
  },
  {
    id: 'ch-b4',
    number: 24,
    displayNumber: 'B4',
    partCode: 'B',
    title: 'Kỹ thuật lái xe không giật, không lắc',
    shortTitle: 'Chẩn đoán lỗi giật & lắc',
    group: 'Phần B · Kỹ thuật số sàn',
    recommendedWeek: 'Tuần 2–4 (Sửa lỗi)',
    summary:
      'Bảng chẩn đoán và quy trình luyện sửa triệt để cho 10 lỗi khiến xe mất êm ái: giật khởi hành, giật lên/về số, giật giảm tốc, rung tốc độ thấp, gằn máy, hụt ga, chết máy, chúi đầu phanh và lắc ngang khi chuyển làn.',
    objectives: [
      'Tự xác định đúng nguyên nhân gốc khi xe bị giật, rung, chúi đầu hoặc lắc ngang.',
      'Biết áp dụng đúng bài tập khắc phục từng lỗi ngay trong buổi thực hành kế tiếp.',
    ],
    lessons: [
      {
        id: 'b4-1',
        number: 'B4.1',
        title: 'Chẩn đoán & sửa 10 lỗi giật, rung, chúi đầu và lắc ngang thường gặp',
        basis: 'physics',
        objectives: [
          'Nhớ đúng cách khắc phục cho cả 10 triệu chứng mất êm của xe số sàn.',
          'Biết phân biệt lỗi do thao tác người lái với dấu hiệu bất thường kỹ thuật cần đưa đi kiểm tra xưởng.',
        ],
        knowledge: [
          'Một chuyến xe êm là thước đo rõ ràng nhất cho kỹ thuật làm chủ xe số sàn — êm cũng đồng nghĩa với an toàn hơn vì lốp giữ độ bám đều và hành khách không bị say xe.',
          '10 lỗi phổ biến nhất cần chẩn đoán: (1) **Giật khi khởi hành** — nhả côn bật nhanh qua điểm bắt hoặc ga quá lớn; (2) **Giật khi lên số** — chưa nhấc hết ga đã đạp côn hoặc buông côn sớm trước khi đồng tốc; (3) **Giật khi giảm tốc** — buông phựt chân ga đột ngột ở số thấp (1–2); (4) **Giật khi về số** — về số thấp khi tốc độ xe vẫn quá cao so với số mới mà không mớm ga nhẹ hoặc nhả côn quá nhanh.',
          '(5) **Rung ở tốc độ thấp** — đi số cao hơn dải tốc độ (ì máy) hoặc nhả côn chưa qua vùng rung; (6) **Gằn máy** — quên lên số khi tua cao; (7) **Hụt ga** — nhả côn nhanh trong khi chân ga chưa kịp bù lực, hoặc đạp ga mạnh đột ngột ở số cao; (8) **Chết máy** — nhả côn quá nhanh/cao khi thiếu ga, quên đạp côn lúc dừng hẳn, hoặc vào nhầm số 3 thay vì số 1 khi khởi hành.',
          '(9) **Chúi đầu khi phanh** — phanh trễ rồi dậm đột ngột hoặc không nới nhẹ lực phanh cuối; (10) **Lắc ngang khi chuyển làn** — bẻ lái gắt góc quá lớn ở tốc độ cao hoặc không nhìn xa dẫn tới trả lái giật ngược.',
        ],
        principle:
          'Mọi cú giật trên xe số sàn đều sinh ra từ **chênh lệch tốc độ đột ngột** (giữa động cơ và bánh xe khi nối côn, giữa ga và trọng lượng xe, hoặc giữa góc lái và quán tính thân xe). Chậm lại 0,5 giây ở điểm chuyển tiếp là hết giật.',
        whenToApply:
          'Dùng như cẩm nang tự kiểm điểm sau mỗi buổi tập xe hoặc khi hành khách than xe giật, say xe.',
        driverViewpoint:
          'Cảm nhận cơ thể ở lưng ghế (giật dọc), đầu/cổ (chúi phanh), vai (lắc ngang khi chuyển làn) và âm thanh máy.',
        observationGuide:
          'Nếu đã thao tác rất mượt mà xe vẫn giật, rung máy hoặc lệch lái bất thường — cần kiểm tra kỹ thuật (côn, bugi/lọc gió, cao su chân máy, cân bằng động/độ chụm lốp) tại gara uy tín.',
        realExample:
          'Khi về từ số 4 xuống số 2 ở 35 km/h rồi bật nhả côn nhanh, cả xe khựng mạnh hất người về trước. Giải pháp: phanh giảm tốc xuống ~20–25 km/h trước rồi mới về số 2 và nhả côn chậm đều (~1 giây).',
        figureIds: ['fig-1-pedals', 'fig-5-pov-straight'],
        steps: [
          'Ghi nhận chính xác triệu chứng nào xuất hiện (trước/trong/sau khi nhả côn, khi phanh hay khi xoay vô lăng).',
          'So đối chiếu với bảng 10 lỗi ở mục “Lỗi thường gặp” phía dưới.',
          'Tách riêng 1 bài tập chậm trên sân vắng tập trung sửa DUY NHẤT 1 lỗi mỗi lượt (không sửa cả 5 lỗi cùng lúc).',
          'Thử lại ở mức êm ái: tưởng tượng có một ly nước đầy đặt trên táp-lô không được sóng sánh tràn ra.',
        ],
        tips: [
          { text: 'Khi mới học, cứ mỗi lần về số thấp hãy ưu tiên giảm tốc bằng phanh trước rồi mới về số — an toàn và dễ mượt hơn nhiều so với kỹ thuật vê ga bù tua (rev-match).', basis: 'experience' },
          { text: 'Để tránh lắc ngang khi chuyển làn trên đường trường: chỉ nghiêng nhẹ vô lăng 3–5° để xe trôi chéo dần sang làn mới trong 3–4 giây.', basis: 'physics' },
        ],
        neverDo: [
          'Không đổ lỗi cho xe cũ ngay khi chưa tự kiểm tra nhịp nhả côn và phanh của mình.',
          'Không tiếp tục lái đi xa nếu xe rung giật bất thường kèm đèn Check Engine nhấp nháy — cần tấp nơi an toàn và kiểm tra kỹ thuật.',
        ],
        practiceExercise:
          '“Bài thử ly nước”: đặt một chai nước mở nửa (đậy nắp kín) trong hộc giữa xe, nhờ giáo viên quan sát độ sóng sánh của mặt nước qua 3 chu kỳ tăng số 1→2→3, chuyển làn nhẹ và dừng hẳn.',
        recommendedReps: '3 lượt đánh giá + ghi lại 2 lỗi cần sửa nhất trong buổi sau.',
        mistakes: [
          { mistake: 'Giật khi khởi hành', cause: 'Bật chân côn nhanh qua điểm bắt hoặc ga quá tay.', fix: 'Dừng gót sàn, giữ nhịp 1 giây ở điểm bắt côn, chỉ mớm ga ~1.200–1.500 RPM.' },
          { mistake: 'Giật khi lên số', cause: 'Đạp côn khi chưa nhấc ga hoặc bật côn đột ngột.', fix: 'Nhấc ga hoàn toàn → đạp hết côn → đổi số → nhả côn êm + đón ga nhẹ.' },
          { mistake: 'Giật khi giảm tốc ở số 1–2', cause: 'Buông phựt chân ga đột ngột khiến phanh động cơ hãm gắt.', fix: 'Nới ga từ từ dần đều thay vì nhấc bắn chân ga.' },
          { mistake: 'Giật khi về số', cause: 'Về số thấp khi tốc độ xe vẫn quá cao hoặc nhả côn bật.', fix: 'Phanh giảm tốc về đúng dải số mới trước rồi nhả côn chậm đều.' },
          { mistake: 'Rung ở tốc độ thấp / ì máy', cause: 'Đi số quá cao so với tốc độ (vd: 15 km/h số 4).', fix: 'Về sớm 1–2 cấp số cho vòng tua trở lại vùng khỏe.' },
          { mistake: 'Gằn máy', cause: 'Kéo số thấp quá lâu ở vòng tua cao.', fix: 'Lắng nghe tiếng máy rít để chủ động lên số đúng lúc.' },
          { mistake: 'Hụt ga', cause: 'Nhả côn nhanh khi chưa có ga hoặc ép ga lớn ở số cao.', fix: 'Bổ sung ga mượt nhẹ song song nhịp cuối nhả côn hoặc về số thấp.' },
          { mistake: 'Chết máy', cause: 'Quên côn khi dừng, nhầm số 3 thay số 1, hoặc bật côn.', fix: 'Quy trình 5 bước bình tĩnh: Đạp phanh + côn → về N → khởi động lại → số 1 đi lại.' },
          { mistake: 'Chúi đầu khi phanh', cause: 'Phanh muộn và đạp cứng tới tận lúc dừng hẳn.', fix: 'Giữ khoảng cách sớm để phanh dài mượt hơn và nới nhẹ phanh đúng nhịp cuối.' },
          { mistake: 'Lắc ngang khi chuyển làn', cause: 'Bẻ vô lăng gắt ở tốc độ cao rồi trả ngược gấp.', fix: 'Nhìn xa, xoay vô lăng cực nhỏ (vài độ) để xe đổi làn êm trong 3–4 giây.' },
        ],
        memoryTip: '“Ly nước không sánh · Côn mượt ga đều · Về số chậm trước · Chuyển làn vài độ”.',
        passCriteria: [
          'Tự gọi đúng tên ít nhất 4 lỗi giật/lắc và nguyên nhân kỹ thuật gốc.',
          'Hoàn thành 3 chu kỳ tăng số → giảm tốc → dừng mà người ngồi cạnh không bị giật chúi.',
        ],
        quiz: [
          {
            id: 'qb4-1',
            category: 'Kỹ thuật',
            question: 'Xe bị khựng giật mạnh lao người về trước mỗi khi bạn về từ số 4 xuống số 2 — nguyên nhân phổ biến nhất là gì?',
            options: [
              'Đổ thiếu nước làm mát',
              'Tốc độ xe vẫn còn quá cao so với số 2 và/hoặc nhả côn quá nhanh',
              'Đánh lái quá chậm',
              'Bật đèn pha chưa đúng',
            ],
            correctIndex: 1,
            explanation: 'Về số thấp khi tốc độ cao ép động cơ nhảy vọt vòng tua tạo phanh động cơ cực gắt.',
          },
          {
            id: 'qb4-2',
            category: 'Kỹ thuật',
            question: 'Khi chạy số 1 hoặc số 2 trong ngõ đông, làm sao để giảm tốc mà xe không giật khựng?',
            options: [
              'Nhấc bắn chân ga lên thật nhanh',
              'Nới ga từ từ dần đều kết hợp rà nhẹ phanh chân (nếu cần)',
              'Kéo phanh tay đột ngột',
              'Đạp ga mạnh rồi mới tắt máy',
            ],
            correctIndex: 1,
            explanation: 'Ở số thấp lực phanh động cơ rất mạnh; nhả ga từ từ giúp lực hãm tăng dần êm ái.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương B4',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 2/2 câu để hoàn tất bước chẩn đoán giật – lắc.',
      remediationList: ['Xem lại bảng chẩn đoán 10 lỗi ở bài B4.1.'],
      questions: [
        {
          id: 'ctb4-1',
          category: 'Kỹ thuật',
          question: 'Cách tốt nhất để tránh làm xe bị lắc ngang khi chuyển làn ở tốc độ 60–80 km/h là gì?',
          options: [
            'Bẻ vô lăng thật nhanh sang làn mới rồi giật thẳng lại',
            'Nhìn xa vào làn mới và chỉ xoay nhẹ vô lăng một góc nhỏ để xe chuyển làn êm trong 3–4 giây',
            'Đạp lút côn khi đang đánh lái chuyển làn',
            'Nhắm mắt tập trung cảm giác',
          ],
          correctIndex: 1,
          explanation: 'Quán tính ngang ở tốc độ cao rất lớn; góc lái nhỏ và nhìn xa giữ thân xe ổn định, không mất bám.',
        },
        {
          id: 'ctb4-2',
          category: 'Kỹ thuật',
          question: 'Nếu người lái mới bị chết máy khi khởi hành vì nhầm số 3 thay vì số 1, bước đầu tiên trong quy trình xử lý an toàn là gì?',
          options: [
            'Lập tức đạp ga thật mạnh',
            'Đạp phanh + đạp hết côn → về số N → đề nổ lại → vào lại số 1 chắc chắn và khởi hành bình tĩnh',
            'Mở cửa chạy ra khỏi xe',
            'Để nguyên số 3 đề nổ máy',
          ],
          correctIndex: 1,
          explanation: 'Đạp phanh & côn ngăn xe trôi/chồm bất ngờ; về N đảm bảo đề nổ an toàn rồi kiểm tra đúng cửa số 1.',
        },
      ],
    },
  },
  {
    id: 'ch-b5',
    number: 25,
    displayNumber: 'B5',
    partCode: 'B',
    title: 'Kỹ thuật giữ thẳng lái',
    shortTitle: 'Giữ thẳng lái ổn định',
    group: 'Phần B · Kỹ thuật số sàn',
    recommendedWeek: 'Tuần 4 (Chuyên sâu)',
    summary:
      'Làm chủ tư thế tay 9h–3h, nhận biết vô lăng thẳng, nhìn xa thay vì nhìn gần, kỹ thuật vi chỉnh nhỏ, xử lý mặt đường nghiêng/gió ngang/lệch độ chụm và tránh ghì cứng hay giật vô lăng.',
    objectives: [
      'Giữ xe đi thẳng mượt giữa làn mà không lạng lách qua lại ở cả tốc độ phố lẫn đường trường.',
      'Phân biệt lệch hướng do người lái nhìn gần với lệch do đường nghiêng, gió ngang hoặc độ chụm bánh xe.',
    ],
    lessons: [
      {
        id: 'b5-1',
        number: 'B5.1',
        title: 'Tay 9h–3h, nhìn xa vi chỉnh nhỏ & xử lý lệch hướng khi chạy thẳng',
        basis: 'physics',
        objectives: [
          'Cầm vô lăng thả lỏng đúng vị trí 9h–3h để có khả năng phản xạ cân bằng cả hai hướng.',
          'Hiểu rõ vì sao nhìn gần đầu xe gây hiệu ứng lạng lách “rắn bò”.',
        ],
        knowledge: [
          'Tư thế cầm vô lăng tiêu chuẩn an toàn nhất trên ô tô có túi khí là **9 giờ – 3 giờ** (hoặc hơi hạ nhẹ 10–2 trên đường rất thoáng nếu xe đời cũ không có bệ tì 9–3; ưu tiên 9h–3h). Hai ngón cái đặt dọc nhẹ trên vành, vai và khuỷu tay thả lỏng hơi chùng (~120–135°). **Không ghì chặt vô lăng** — nắm cứng khiến rung tay và truyền cả động tác gồng vai sang bánh xe.',
          'Cách nhận biết vô lăng đang thẳng: (1) Hai thanh ngang vô lăng cân đối, logo giữa nằm ngang; (2) Nếu xe mới khởi hành hoặc sau khi quay đầu không chắc bánh có thẳng không, hãy lăn cực chậm nửa mét trên sân vắng để cảm nhận hướng mũi xe (tránh đánh chết lái tại chỗ quá nhiều). Không chỉ nhìn logo mà quên thực tế bánh xe có thể quay thừa trọn 1 vòng (360°)!',
          'Tại sao nhìn sát đầu xe khiến xe chạy lạng? Khi nhìn cách mũi xe chỉ 5 m, bạn chỉ phát hiện xe bị lệch khi nó đã trượt ra sát vạch rồi — phản xạ là đánh lái sửa gấp quá tay, xe lại văng sang bên kia tạo hình chữ chi (rắn bò). Ngược lại, **nhìn xa 30–100 m** giúp não thấy xu hướng lệch sớm từ 1–2 độ và chỉ cần một vi chỉnh rất nhẹ ở vành vô lăng.',
          'Các yếu tố khách quan làm xe hơi kéo lệch khi chạy thẳng: **mặt đường nghiêng** (đường Việt Nam thường thiết kế cao giữa thấp hai bên để thoát nước nên xe tự xu hướng trôi nhẹ phải); **gió ngang** (khi qua cầu cao, cánh đồng trống hoặc vượt xe tải lớn); **lốp non một bên** hoặc **lệch độ chụm / góc đặt bánh xe**. Nếu vô lăng hơi lệch góc dù xe chạy thẳng hoặc buông nhẹ tay 1 giây trên đường phẳng xe lao nhanh sang một bên, hãy giữ nhẹ ổn định hướng xe (không giật chống lại) và sớm đưa xe đi kiểm tra áp suất lốp / cân chỉnh thước lái.',
        ],
        principle:
          'Muốn xe đi thẳng êm ở tốc độ cao: Thả lỏng vai và tay ở vị trí 9h–3h · Đặt ánh mắt thật xa ở điểm biến mất · Chỉ vi chỉnh vô lăng 1–2° nhẹ nhàng như đặt tay dẫn đường.',
        whenToApply:
          'Xuyên suốt khi chạy đường thẳng, đường trường, cầu vượt gió mạnh và ngay sau mỗi lần thoát cua.',
        driverViewpoint:
          'Loại A nhìn thẳng điểm hội tụ hai vạch làn ở xa 30–100 m, không dán mắt vào chân kính hay gạt mưa.',
        observationGuide:
          'Cảm nhận lực phản hồi nhẹ ở vành vô lăng; nếu xe bị đẩy lệch bởi gió ngang hoặc mặt đường nghiêng, giữ bù một góc cố định cực nhỏ rồi thả lỏng lại khi hết gió.',
        realExample:
          'Trên cầu vượt dài gió tạt ngang, một tài xế mới hoảng sợ siết chặt vô lăng và giật ngược lại khi xe hơi dạt trái. Kết quả xe lắc mạnh nguy hiểm hơn. Chỉ cần thả lỏng cổ tay, giảm nhẹ ga và giữ bù một góc lái thật nhỏ đều đặn.',
        figureIds: ['fig-5-pov-straight', 'fig-1-cockpit'],
        steps: [
          'Chỉnh ghế đúng chuẩn, đặt hai tay nhẹ ở vị trí 9 giờ – 3 giờ, khuỷu tay hơi gập tự nhiên.',
          'Khi bắt đầu lăn bánh, kiểm tra hướng bánh thẳng bằng chuyển động thực của xe trong 1–2 m đầu (không chỉ nhìn logo).',
          'Đưa tầm nhìn ra xa tối thiểu 30–50 m trong phố và 80–100 m trên đường trường.',
          'Khi thấy xe hơi trôi nhẹ khỏi tâm làn, nghiêng vô lăng 1–2° rồi trả lại ngay khi hướng xe cân bằng — tuyệt đối không lắc tay liên tục.',
        ],
        tips: [
          { text: 'Mặt đường Việt Nam thường hơi dốc về lề phải để thoát nước — xu hướng hơi kéo nhẹ phải là vật lý bình thường.', basis: 'physics' },
          { text: 'Cầm vô lăng quá thấp ở 1 tay phía 6 giờ dễ mỏi và không thể phản xạ tránh nguy hiểm kịp thời khi có tình huống bất ngờ.', basis: 'experience' },
        ],
        neverDo: [
          'Không buông cả hai tay khỏi vô lăng để “thử xe có thẳng không” trên đường công cộng.',
          'Không nắm cứng ghì chặt vô lăng hoặc đánh giật ngược lại mạnh khi xe bị gió ngang đẩy nhẹ.',
          'Không nhìn chăm chú xuống vạch kẻ ngay sát mũi xe.',
        ],
        practiceExercise:
          'Trên đường thẳng vắng có giáo viên: chạy ổn định 40–50 km/h trong 1 phút, giữ lỏng tay 9h–3h và mắt cố định ở điểm biến mất xa, cảm nhận độ ổn định mà hầu như không phải xoay vô lăng.',
        recommendedReps: '2 lượt × 500 m (kiểm chứng độ êm thẳng).',
        mistakes: [
          { mistake: 'Đặt tay lên vô lăng đánh lái qua lại liên tục từng chút dù xe đang thẳng', cause: 'Nhìn quá gần đầu xe và tâm lý căng thẳng nắm chặt.', fix: 'Thả lỏng 2 ngón nắm nhẹ hơn và đẩy tầm nhìn ra xa 50 m.' },
        ],
        memoryTip: '“9h–3h lỏng tay · Mắt nhìn thật xa · Vi chỉnh 1–2 độ · Không ghì không giật”.',
        passCriteria: [
          'Giữ xe đi thẳng giữa làn ổn định 500 m không lạng lách trái – phải.',
          'Biết phân biệt bánh thẳng thật với việc logo thẳng nhưng đang quay thừa 1 vòng.',
        ],
        quiz: [
          {
            id: 'qb5-1',
            category: 'Kỹ thuật',
            question: 'Tại sao việc chăm chú nhìn mặt đường ngay sát mũi xe lại làm người lái mới dễ chạy xe lạng lách qua lại (kiểu rắn bò)?',
            options: [
              'Vì kính lái bị cong ở phía dưới',
              'Vì phát hiện lệch hướng quá muộn nên luôn sửa lái gấp và quá tay sang bên kia',
              'Vì mắt bị mờ khi nhìn gần',
              'Vì vô lăng tự xoay nhanh hơn',
            ],
            correctIndex: 1,
            explanation: 'Nhìn gần rút ngắn thời gian phản ứng nên người lái liên tục sửa trễ – quá tay – rồi lại giật ngược.',
          },
          {
            id: 'qb5-2',
            category: 'Kỹ thuật',
            question: 'Nếu xe chạy trên mặt đường phẳng ngang không gió nhưng cứ có xu hướng kéo mạnh sang một bên và vô lăng lệch góc rõ, bạn nên làm gì?',
            options: [
              'Tiếp tục chạy nhanh và giật ngược vô lăng liên tục để chống lại',
              'Giữ lái ổn định nhẹ nhàng để an toàn về đến nơi rồi sớm kiểm tra áp suất lốp, góc đặt bánh xe / độ chụm thước lái',
              'Xì bớt hơi lốp bên còn lại cho đều',
              'Kệ không cần kiểm tra',
            ],
            correctIndex: 1,
            explanation: 'Lệch mạnh trên đường bằng thường do lốp non không đều hoặc lệch độ chụm/hệ thống treo cần xử lý kỹ thuật.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương B5',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 2/2 câu.',
      remediationList: ['Xem lại tư thế 9h–3h và nguyên nhân gây lệch lái khách quan.'],
      questions: [
        {
          id: 'ctb5-1',
          category: 'Kỹ thuật',
          question: 'Vị trí đặt hai tay chuẩn và an toàn nhất trên vô lăng ô tô hiện đại khi lái xe bình thường là gì?',
          options: ['12 giờ (một tay ở đỉnh)', '9 giờ và 3 giờ, ngón cái dọc vành, vai thả lỏng', '6 giờ (hai tay dưới đáy)', 'Buông một tay tì cửa liên tục'],
          correctIndex: 1,
          explanation: '9h–3h giúp kiểm soát cân bằng cả hai hướng đánh lái và tránh chấn thương mặt/tay nếu túi khí nổ.',
        },
        {
          id: 'ctb5-2',
          category: 'Kỹ thuật',
          question: 'Sau khi quay đầu xong, làm sao biết chắc chắn bánh trước đã trả thẳng mà không bị quay thừa 1 vòng vô lăng?',
          options: [
            'Chỉ cần nhìn logo ở giữa đứng thẳng',
            'Nhớ số vòng đã đánh và lăn chậm nửa mét để cảm nhận hướng thực của mũi xe',
            'Rút chìa khóa xem vô lăng có khóa không',
            'Đạp hết phanh',
          ],
          correctIndex: 1,
          explanation: 'Vô lăng xe phổ thông thường xoay được ~1,5 vòng mỗi bên nên logo vẫn đứng thẳng dù bánh đang đánh chéo trọn 1 vòng.',
        },
      ],
    },
  },
  {
    id: 'ch-b6',
    number: 26,
    displayNumber: 'B6',
    partCode: 'B',
    title: 'Kỹ thuật đánh lái và trả lái',
    shortTitle: 'Đánh lái & trả lái mượt',
    group: 'Phần B · Kỹ thuật số sàn',
    recommendedWeek: 'Tuần 4–5 (Chuyên sâu)',
    summary:
      'Làm chủ kỹ thuật rẽ trái/phải, trả lái thoát cua mượt, so sánh đúng lúc nên dùng Kéo–Đẩy hay Bắt chéo tay, tránh đánh thừa lái, xoay vô lăng không gian hẹp và ổn định hướng ngay sau khi đổi làn.',
    objectives: [
      'Thao tác vô lăng nhịp nhàng không vắt chéo lộn xộn và không để vô lăng bật tự do không kiểm soát.',
      'Chủ động trả lái sớm đúng thời điểm thoát cua để xe lướt thẳng mượt không cắt làn.',
    ],
    lessons: [
      {
        id: 'b6-1',
        number: 'B6.1',
        title: 'Kéo – đẩy, bắt chéo tay, trả lái thoát cua & kiểm soát không gian hẹp',
        basis: 'physics',
        objectives: [
          'Chọn đúng kỹ thuật cầm xoay vô lăng phù hợp với từng góc cua và tốc độ.',
          'Khắc phục triệt để lỗi đánh thừa lái (phải sửa lại giữa cua) và lỗi trả lái muộn (xe lao sang lề đối diện).',
        ],
        knowledge: [
          '**Kỹ thuật Kéo – Đẩy (Push–Pull)**: hai tay luôn giữ hai nửa trái – phải vành vô lăng (không vượt qua trục giữa 12h–6h). Khi rẽ trái: tay trái kéo xuống, tay phải đẩy lên trượt nhẹ theo vành rồi đón lại. Ưu điểm: an toàn tuyệt đối với túi khí, dễ chỉnh cực mượt ở cua rộng tốc độ trung bình–cao, chuyển làn và đường đèo.',
          '**Kỹ thuật Bắt chéo tay (Hand-over-Hand)**: khi cần quay vô lăng nhiều vòng liên tục nhanh (rẽ vuông góc 90°, quay đầu hẹp, lùi chuồng, ghép xe tốc độ rất chậm ≤15–20 km/h). Tay đẩy vượt qua vị trí 12h rồi tay kia đón lấy xoay tiếp có kiểm soát. Lưu ý: tuyệt đối không luồn tay từ TRONG vành vô lăng ra (rất nguy hiểm khi lốp vấp gờ đá làm vô lăng bật ngược bẻ chấn thương cổ tay).',
          '**Trả lái thoát cua**: trên đường phẳng có trợ lực lái, khi xe đang lăn ra khỏi cua và mắt nhìn thẳng hướng thoát, vô lăng có lực tự hồi nhẹ về thẳng. Tuy nhiên người lái phải **luôn đặt tay kiểm soát tốc độ hồi và trợ lực trả sớm ngay khi đầu xe gần thẳng (còn cách hướng thẳng ~15–20°)** — tuyệt đối không buông tuột hai tay để vô lăng quay vù vù.',
          '**Tránh đánh lái quá nhiều (thừa lái) & ổn định sau đổi làn**: nguyên nhân chính khiến người mới đánh thừa lái là nhìn sát ngay đầu cua thay vì nhìn sang lối thoát phía trước. Nhìn về hướng muốn xe tới giúp xoay đúng 1 góc mượt duy nhất rồi giữ yên cho tới lúc trả lái thoát cua.',
        ],
        principle:
          'Mắt đi trước tay lái: nhìn sớm vào lối thoát cua để chọn góc lái vừa đủ → giữ ổn định góc tay giữa cua → bắt đầu trả lái trước khi mũi xe thẳng hẳn để tránh văng sang làn đối diện.',
        whenToApply:
          'Rẽ trái/phải giao lộ, đường vòng quanh co, lùi chuồng, quay đầu ngõ hẹp và chuyển làn đường trường.',
        driverViewpoint:
          'Khi rẽ luôn lắc nhẹ đầu kiểm tra qua trụ A (mù góc chéo) và liếc gương phía trong cua kiểm tra bánh sau cắt góc.',
        observationGuide:
          'Trước cua: nhìn xa sang hướng lối ra, kiểm tra gương + điểm mù xe máy cắt trong. Giữa cua: giữ đều mắt theo dải làn thoát. Thoát cua: trả lái đều + kiểm tra gương sau.',
        realExample:
          'Một học viên rẽ phải góc vuông, đợi xe thẳng hoàn toàn rồi mới xoay vô lăng trả lại khiến xe trượt chéo hẳn sang làn ngược chiều. Khi tập lại thói quen “thoát 3/4 cua đã bắt đầu trả dần”, xe bám chuẩn đúng làn phải ngay lập tức.',
        figureIds: ['fig-5-pov-cones', 'fig-5-gate-entry'],
        steps: [
          'Trước khi vào cua: giảm tốc + về số phù hợp + nhìn qua lối thoát cua + kiểm tra điểm mù.',
          'Rẽ rộng / tốc độ trung bình: dùng kỹ thuật **Kéo – Đẩy** êm mượt.',
          'Rẽ góc vuông / không gian hẹp chậm: dùng **Bắt chéo tay** dứt khoát từ ngoài vành, nắm chắc từng nhịp.',
          'Khi mũi xe còn cách hướng thẳng ~15–20°, chủ động trả lái đều (hai tay kiểm soát vành, không buông thả tự do) và tăng ga nhẹ mượt.',
        ],
        tips: [
          { text: 'Khi đỗ xe tại chỗ, hạn chế vặn hết lái và giữ kịch chốt (full lock) quá lâu để bảo vệ bơm trợ lực lái/mô-tơ trợ lực điện.', basis: 'physics' },
          { text: 'Tập rẽ không gian hẹp ở sân vắng bằng cách vặn lái ngay khi xe vừa chớm lăn cực chậm giúp nhẹ tay lái và dễ định lượng góc quay hơn.', basis: 'experience' },
        ],
        neverDo: [
          'Không luồn bàn tay vào bên trong vòng vành vô lăng để xoay (kiểu “móc trong”).',
          'Không buông rời hẳn hai tay khỏi vô lăng cho nó tự xoay ngược sau khi rẽ.',
          'Không vừa đánh hết lái gấp vừa phanh cứng giữa cua trên đường trơn.',
        ],
        practiceExercise:
          'Tập xen kẽ trong sân rộng: (1) 5 vòng rẽ cua rộng bằng Kéo–Đẩy; (2) 5 vòng rẽ góc vuông hẹp & ghép số bằng Bắt chéo tay có kiểm soát, không luồn trong vành, trả lái đúng điểm.',
        recommendedReps: '5 lượt Kéo–Đẩy + 5 lượt Bắt chéo tay + 5 lượt kiểm tra điểm trả sớm.',
        mistakes: [
          { mistake: 'Móc tay từ trong vành vô lăng khi quay đầu/lùi chuồng', cause: 'Thói quen quay nhanh theo cảm tính.', fix: 'Luôn nắm từ mép NGOÀI vành vô lăng để giữ an toàn cổ tay và làm chủ góc đánh.' },
          { mistake: 'Đánh lái giật từng nấc nhỏ (“cưa lái”) giữa khúc cua', cause: 'Chưa nhìn xuyên tới lối thoát cua và vào cua hơi nhanh.', fix: 'Giảm tốc trước cua, nhìn xa tới lối ra rồi xoay 1 góc mượt duy nhất giữ ổn định.' },
        ],
        memoryTip: '“Cua rộng kéo – đẩy · Góc hẹp bắt chéo ngoài vành · Chớ móc trong · Trả sớm giữ tay”.',
        passCriteria: [
          'Rẽ trái/phải 5/5 lần mượt mà một góc ổn định, không lao sang làn đối diện khi thoát cua.',
          'Tuyệt đối không dùng thao tác móc trong vành hay buông tuột vô lăng.',
        ],
        quiz: [
          {
            id: 'qb6-1',
            category: 'Kỹ thuật',
            question: 'Thao tác cầm vô lăng nào TUYỆT ĐỐI KHÔNG nên sử dụng khi rẽ hoặc quay đầu xe?',
            options: [
              'Kéo – đẩy hai tay ở ngoài vành',
              'Bắt chéo tay có kiểm soát từ mép ngoài vành',
              'Luồn tay móc từ phía TRONG vành vô lăng để quay nhanh',
              'Đặt hai tay vị trí 9h–3h',
            ],
            correctIndex: 2,
            explanation: 'Nếu lốp vấp ổ gà/bó vỉa làm vô lăng bật ngược, móc tay trong vành dễ gây chấn thương cổ tay nghiêm trọng và mất lái.',
          },
          {
            id: 'qb6-2',
            category: 'Kỹ thuật',
            question: 'Thời điểm hợp lý để bắt đầu trả lái khi xe đang thoát khỏi một khúc cua vuông góc là khi nào?',
            options: [
              'Đợi xe đi thẳng hẳn vượt sang làn bên kia rồi mới trả',
              'Bắt đầu trả dần đều khi mũi xe gần thẳng hướng lối ra (còn cách ~15–20°), giữ hai tay kiểm soát vành',
              'Buông cả hai tay ngay khi mới vào giữa cua',
              'Dừng hẳn giữa ngã tư để trả lái',
            ],
            correctIndex: 1,
            explanation: 'Trả lái sớm đúng nhịp giúp xe duỗi thẳng mượt đúng giữa làn thoát mà không cắt sang làn đối diện.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương B6',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 2/2 câu để hoàn tất toàn bộ Phần B.',
      remediationList: ['Ôn lại sự khác biệt giữa Kéo–Đẩy, Bắt chéo tay và cách trả lái có kiểm soát.'],
      questions: [
        {
          id: 'ctb6-1',
          category: 'Kỹ thuật',
          question: 'Khi chạy đường đèo quanh co tốc độ trung bình (35–50 km/h), kỹ thuật xoay vô lăng nào an toàn và mượt nhất?',
          options: ['Móc một tay trong vành', 'Kỹ thuật Kéo – Đẩy hai tay ngoài vành', 'Quay bằng lòng bàn tay hờ', 'Buông hai tay theo tự nhiên'],
          correctIndex: 1,
          explanation: 'Kéo–Đẩy giúp giữ hai tay đúng vị trí kiểm soát 9h–3h, góc lái mượt mà và an toàn với túi khí.',
        },
        {
          id: 'ctb6-2',
          category: 'Kỹ thuật',
          question: 'Khi trả lái thoát cua, vì sao bạn vẫn phải giữ tay trên vành thay vì buông tuột cho vô lăng tự xoay?',
          options: [
            'Để kiểm soát tốc độ hồi lái chính xác và sẵn sàng xử lý nếu gặp chướng ngại bất ngờ ngay sau cua',
            'Vì vô lăng xe số sàn không bao giờ tự hồi',
            'Để đỡ tốn xăng',
            'Không có lý do gì',
          ],
          correctIndex: 0,
          explanation: 'Buông tuột vô lăng khiến bạn mất hoàn toàn quyền kiểm soát xe nếu có ổ gà, người đi bộ hoặc xe máy cắt ngang sau cua.',
        },
      ],
    },
  },
];
