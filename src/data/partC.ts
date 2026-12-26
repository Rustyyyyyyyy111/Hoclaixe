import { Chapter } from '../types/textbook';

export const PART_C_CHAPTERS: Chapter[] = [
  {
    id: 'ch-c1',
    number: 27,
    displayNumber: 'C1',
    partCode: 'C',
    title: 'Chuẩn bị trước khi đi đường trường',
    shortTitle: 'Chuẩn bị đường trường',
    group: 'Phần C · Đường trường',
    recommendedWeek: 'Tuần 8 (Thực hành đường phố)',
    summary:
      'Kiểm tra lốp, phanh, dầu/nước làm mát, đèn/gạt mưa/kính, chỉnh ghế gương dây an toàn, xếp hành lý, lập lộ trình, xem thời tiết và nhận biết dấu hiệu xe không đủ điều kiện vận hành.',
    objectives: [
      'Thực hiện được quy trình kiểm tra an toàn 5 phút quanh xe và khoang máy trước mỗi chuyến đường trường.',
      'Chủ động từ chối hoặc hoãn khởi hành khi xe có dấu hiệu mất an toàn về lốp, phanh hay hệ thống làm mát.',
    ],
    lessons: [
      {
        id: 'c1-1',
        number: 'C1.1',
        title: 'Quy trình kiểm tra xe, hành lý, tuyến đường & điều kiện khởi hành',
        basis: 'physics',
        objectives: [
          'Phát hiện sớm lốp mòn/non/rách, thiếu dầu/nước làm mát, đèn hỏng trước khi lên đường tốc độ cao.',
          'Chuẩn bị lộ trình, điểm nghỉ và phương án dự phòng thời tiết.',
        ],
        knowledge: [
          'Trên đường trường, tốc độ 70–90 km/h khiến mọi hư hỏng nhỏ (lốp non hơi, gạt mưa rách, thiếu dầu phanh) nhân lên thành rủi ro nghiêm trọng. **Kiểm tra lốp**: xem độ sâu gai lốp (tránh chạy khi mòn sát vạch báo mòn), vết nứt/phồng thành lốp và áp suất theo tem dán khung cửa ghế lái (kể cả lốp dự phòng). **Kiểm tra phanh**: trước khi ra khỏi sân, đạp thử phanh thấy chắc chân, không lún sâu hay nghe tiếng cạ sắt ken két.',
          '**Kiểm tra chất lỏng** (khi máy nguội trên nền phẳng): rút que thăm dầu động cơ xem mức nằm giữa MIN–MAX; nhìn bình nước làm mát (không mở nắp khi máy nóng), bình dầu phanh và nước rửa kính. **Kiểm tra đèn, gạt mưa và kính**: bật xi nhan, phanh, đèn pha/cốt, gạt mưa và lau sạch cả 3 gương lẫn kính chắn gió.',
          '**Người & hành lý**: thắt dây an toàn cho cả ghế trước lẫn ghế sau (theo quy định pháp luật hiện hành); hành lý nặng đặt thấp, sát tựa lưng trong cốp — không chất đồ cứng trên kệ kính sau vì khi phanh gấp sẽ bay về phía đầu người ngồi. Lập trước tuyến đường, xem dự báo mưa/ngập, xác định điểm nghỉ mỗi 2 giờ lái liên tục.',
        ],
        principle:
          'Phần lớn sự cố nằm đường và tai nạn kỹ thuật trên đường trường đều có dấu hiệu báo trước khi xe còn đứng yên trong sân nhà. 5 phút kiểm tra trước khi đi rẻ hơn rất nhiều so với sự cố ở 80 km/h.',
        whenToApply:
          'Bắt buộc trước mọi chuyến đi liên tỉnh, đường trường dài trên 50 km, đường đèo hoặc sau khi xe đỗ lâu ngày không chạy.',
        driverViewpoint:
          'Quan sát quanh xe (Loại D), đối chiếu đèn báo trên đồng hồ khi bật khóa ON trước khi đề nổ máy.',
        observationGuide:
          'Nhìn dưới gầm xe xem có vết rò dầu/nước lạ không; nhìn 4 bánh xem có bánh nào xẹp khác thường; kiểm tra đèn báo đỏ trên táp-lô phải tắt sau khi nổ máy.',
        realExample:
          'Một chiếc sedan đi quốc lộ trời mưa nhưng lưỡi gạt mưa đã chai cứng để lại vệt mờ đặc kính lái. Chỉ cần thay cặp gạt mới trước chuyến đi đã giúp duy trì tầm nhìn rõ suốt 3 tiếng trời mưa.',
        figureIds: ['fig-1-cockpit'],
        steps: [
          'Đi vòng quanh kiểm tra 4 lốp, mặt kính, đèn ngoài và vết rò rỉ dưới gầm xe.',
          'Mở capo kiểm tra mức dầu máy, nước làm mát, dầu phanh, nước rửa kính (lúc máy nguội).',
          'Chỉnh ghế – vô lăng – 3 gương, thắt dây an toàn cho mọi người, xếp gọn hành lý nặng trong cốp.',
          'Bật khóa ON kiểm tra đèn cảnh báo, đề nổ máy, thử nhẹ phanh và đèn xi nhan trước khi ra khỏi cổng.',
          'Xem nhanh thời tiết, tuyến đường, trạm dừng nghỉ dự kiến và giữ sẵn giấy tờ xe/bằng lái hợp lệ.',
        ],
        tips: [
          { text: 'Mỗi xe có áp suất lốp tiêu chuẩn riêng ghi ở tem dán cột B cửa lái hoặc nắp bình xăng — không bơm đại theo cảm tính.', basis: 'vehicle-specific' },
          { text: 'Nên mang theo áo phản quang, tam giác cảnh báo, đèn pin nhỏ và bơm mini/bộ vá tạm trong cốp xe khi đi xa.', basis: 'experience' },
          { text: 'Đèn báo áp suất dầu đỏ, đèn nhiệt độ nước làm mát đỏ hoặc đèn phanh/ABS cảnh báo bất thường nghĩa là xe KHÔNG đủ điều kiện chạy đường trường.', basis: 'physics' },
        ],
        neverDo: [
          'Không mở nắp két nước làm mát khi động cơ còn đang nóng (hơi nước sôi gây bỏng nặng).',
          'Không tiếp tục chạy đường trường khi lốp bị phồng thành, rách hông hoặc phanh đạp lún hẫng.',
          'Không để vật cứng, chai thủy tinh lăn dưới sàn phía chân bàn đạp ghế lái (có thể kẹt dưới chân phanh).',
        ],
        practiceExercise:
          'Thực hiện kiểm tra xe đầy đủ 5 phút theo 5 bước trên bằng checklist cá nhân (không bỏ qua bước xem gầm và dầu/nước).',
        recommendedReps: 'Lặp lại trước mỗi chuyến đi đường dài.',
        mistakes: [
          { mistake: 'Chai nước lọc lăn từ ghế sau lên kẹt ngay dưới bàn đạp phanh', cause: 'Để đồ rời trên sàn xe phía ghế lái.', fix: 'Luôn cố định chai nước trong hộc cửa/hộc tì tay, giữ sàn chân lái trống tuyệt đối.' },
        ],
        memoryTip: '“Lốp – Phanh – Chất lỏng – Đèn kính – Dây an toàn – Lộ trình”.',
        passCriteria: [
          'Đọc đúng vị trí que thăm dầu, bình nước làm mát, bình dầu phanh và tem áp suất lốp.',
          'Biết ít nhất 3 dấu hiệu xe KHÔNG đủ điều kiện xuất phát.',
        ],
        quiz: [
          {
            id: 'qc1-1',
            category: 'Kỹ thuật',
            question: 'Khi nào tuyệt đối KHÔNG được mở nắp két nước làm mát trên ô tô?',
            options: ['Khi xe đã đỗ nguội qua đêm', 'Khi động cơ còn đang nóng hoặc vừa chạy về', 'Khi trời râm mát', 'Khi mới rửa xe'],
            correctIndex: 1,
            explanation: 'Nước làm mát đang chịu áp suất và nhiệt độ cao; mở nắp khi nóng sẽ phun hơi nước sôi gây bỏng nặng.',
          },
          {
            id: 'qc1-2',
            category: 'Tình huống',
            question: 'Vật nhỏ nào trên sàn xe phía người lái có thể gây tai nạn nghiêm trọng nhất nếu không dọn gọn?',
            options: ['Túi giấy rỗng trên ghế phụ', 'Chai nước nhựa lăn kẹt dưới bàn đạp phanh', 'Áo khoác trên ghế sau', 'Khăn lau trên táp-lô'],
            correctIndex: 1,
            explanation: 'Chai nước kẹt dưới bàn đạp phanh ngăn bạn đạp hết hành trình phanh khi cần dừng gấp.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương C1',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu để đảm bảo thói quen kiểm tra an toàn trước chuyến đi.',
      remediationList: ['Xem lại quy trình 5 bước kiểm tra xe trước khi đi xa.'],
      questions: [
        {
          id: 'ctc1-1',
          category: 'Kỹ thuật',
          question: 'Thông số áp suất lốp chuẩn nhất của chiếc xe bạn đang lái nên tra cứu ở đâu?',
          options: ['Hỏi ngẫu nhiên trên mạng', 'Tem thông số dán tại cột B khung cửa ghế lái hoặc sách hướng dẫn xe', 'Nhìn bằng mắt thấy hơi cứng là được', 'Cả mọi xe đều bơm 3,5 kg'],
          correctIndex: 1,
          explanation: 'Mỗi dòng xe và tải trọng có áp suất khuyến nghị riêng ghi chính xác ở khung cửa lái.',
        },
        {
          id: 'ctc1-2',
          category: 'Tình huống',
          question: 'Hành lý nặng khi đi đường trường nên xếp ở vị trí nào là an toàn nhất?',
          options: ['Đặt lên kệ sát kính sau cho gọn', 'Xếp thấp, sát tựa lưng trong cốp sau để hạ trọng tâm và không văng về trước khi phanh gấp', 'Chất cao che kín kính hậu', 'Để ở sàn chân ghế lái'],
          correctIndex: 1,
          explanation: 'Hành lý đặt cao/rời trong cabin có thể bay mạnh về trước gây chấn thương khi phanh gấp hoặc va chạm.',
        },
      ],
    },
  },
  {
    id: 'ch-c2',
    number: 28,
    displayNumber: 'C2',
    partCode: 'C',
    title: 'Kỹ thuật chạy đường trường',
    shortTitle: 'Chạy đường trường an toàn',
    group: 'Phần C · Đường trường',
    recommendedWeek: 'Tuần 8–9',
    summary:
      'Chọn tốc độ hợp lý, giữ khoảng cách theo Thông tư 38/2024/TT-BGTVT, nhìn xa, quét gương định kỳ, giữ làn, đều ga, nhận biết nguy cơ và chạy qua khu đông dân cư, đường xấu, mưa, ban đêm, tầm nhìn kém.',
    objectives: [
      'Áp dụng đúng bảng khoảng cách an toàn tối thiểu 35/55/70/100 m và quy tắc 3 giây.',
      'Duy trì ga đều, không rà phanh liên tục và dự đoán sớm nguy cơ từ ngõ nhánh, xe máy và xe đi bộ.',
    ],
    lessons: [
      {
        id: 'c2-1',
        number: 'C2.1',
        title: 'Giữ khoảng cách, đều ga, đọc nguy cơ & thích nghi điều kiện đường',
        basis: 'law',
        objectives: [
          'Nhớ và áp dụng khoảng cách an toàn theo Thông tư 38/2024/TT-BGTVT (cùng nguyên tắc tăng khoảng cách khi mưa/trơn/đèo).',
          'Chuyển trạng thái kịp thời khi từ quốc lộ vắng vào đoạn qua khu đông dân cư có xe máy và người đi bộ.',
        ],
        knowledge: [
          '**Khoảng cách an toàn tối thiểu (Thông tư 38/2024/TT-BGTVT — đường khô ráo, bằng phẳng, tầm nhìn tốt)**: Khi tốc độ **< 60 km/h**: chủ động giữ phù hợp mật độ thực tế. **= 60 km/h**: tối thiểu **35 m**. **60 < V ≤ 80 km/h**: **55 m**. **80 < V ≤ 100 km/h**: **70 m**. **100 < V ≤ 120 km/h**: **100 m**. Ngoài thực tế dễ áp dụng hơn bằng **quy tắc 3 giây** (đếm “một nghìn lẻ một, hai, ba” kể từ lúc đuôi xe trước qua cột mốc tới lúc đầu xe mình qua mốc đó); tăng lên **4–5 giây** khi mưa, đường trơn hoặc ban đêm.',
          '**Quan sát xa & quét gương định kỳ**: đẩy mắt xa 80–150 m để đọc biển báo khu đông dân cư, đèn phanh của xe thứ 2–3 phía trước (không chỉ nhìn mỗi đuôi xe ngay trước mặt), xe máy thò đầu ra khỏi ngõ. Cứ mỗi 5–8 giây liếc nhanh gương giữa và hai gương ngoài để nắm được xe nào đang bám đuôi hay định vượt.',
          '**Duy trì tốc độ ổn định & không rà phanh liên tục**: chạy đều ga bằng số phù hợp giúp người đi sau dễ dự đoán, tiết kiệm nhiên liệu và đỡ mệt. Khi cần giảm nhẹ tốc độ từ xa, hãy **nhấc nhẹ chân ga** thay vì cứ giẫm phanh liên tục. Khi vào đoạn khu dân cư, đường xấu hoặc tầm nhìn hạn chế, chủ động giảm tốc sớm về mức xử lý kịp mọi tình huống bất ngờ.',
        ],
        principle:
          'Khoảng cách càng lớn, bạn càng có nhiều thời gian nhìn, nghĩ và phản ứng êm mà không phải phanh gấp gây dồn xe liên hoàn.',
        whenToApply:
          'Trên mọi tuyến quốc lộ, tỉnh lộ, đường đôi ngoại thành và đường cao tốc.',
        driverViewpoint:
          'Loại A nhìn xa xuyên qua kính lái xe phía trước (nếu được) + Loại C quét đều 3 gương mỗi 5–8 giây.',
        observationGuide:
          'Tìm sớm 4 dấu hiệu nguy cơ trên đường trường Việt Nam: (1) Biển R.420 (bắt đầu khu đông dân cư); (2) Lối mở dải phân cách/ngã ba không đèn; (3) Xe khách/xe buýt bật đèn tấp lề đón trả khách; (4) Đám đông xe máy hoặc vật nuôi ven đường.',
        realExample:
          'Chạy sau một chiếc xe tải ở 70 km/h mà chỉ cách 15 m, khi xe tải đánh lái đột ngột tránh một ổ gà sâu hoặc xe máy ngã phía trước, xe bám đuôi gần như không còn thời gian phanh. Giữ đủ 55 m (hoặc ~3 giây) giúp bạn thấy rõ và phanh êm an toàn.',
        figureIds: ['fig-5-pov-straight', 'fig-5-mirror-left'],
        steps: [
          'Chọn tốc độ nằm dưới giới hạn biển báo VÀ phù hợp mặt đường/thời tiết.',
          'Đo thử khoảng cách bằng cột mốc ven đường theo quy tắc 3 giây (tăng lên 4–5 giây khi mưa/tối).',
          'Nhìn xa qua nhiều xe phía trước để phát hiện đèn phanh sáng sớm.',
          'Quét 3 gương mỗi 5–8 giây; tránh ở lâu trong điểm mù của xe tải, xe container.',
          'Vào khu dân cư hoặc đoạn có xe máy/người đi bộ: nhấc ga, giảm tốc sớm, chuyển chân hờ phanh.',
        ],
        tips: [
          { text: 'Theo Thông tư 38/2024/TT-BGTVT, cự ly tối thiểu ở 60 / 80 / 100 / 120 km/h lần lượt là 35 / 55 / 70 / 100 m trong điều kiện lý tưởng; nếu có biển báo cự ly riêng phải tuân thủ biển báo.', basis: 'law' },
          { text: 'Ở tốc độ 72 km/h xe đi được 20 m mỗi giây — chỉ mất 1 giây giật mình đã trôi hết 20 m chưa kịp đạp phanh.', basis: 'physics' },
          { text: 'Đừng chạy song song cạnh sườn xe tải lớn hay xe container trên đường trường; vượt dứt khoát khi đủ điều kiện hoặc giữ lùi hẳn phía sau.', basis: 'experience' },
        ],
        neverDo: [
          'Không bám sát đuôi xe trước (đặc biệt xe tải, xe khách) để “núp gió” hay sợ xe khác chen vào.',
          'Không sử dụng điện thoại cầm tay khi đang chạy đường trường.',
          'Không rà phanh liên tục chỉ vì đường hơi xuống dốc nhẹ hoặc thiếu tự tin.',
        ],
        practiceExercise:
          'Cùng giáo viên chạy tuyến ngoại thành 20 km: thực hành đếm cột mốc quy tắc 3 giây 10 lần và đọc to mọi biển báo R.420, ngã ba và khu dân cư từ cách ≥100 m.',
        recommendedReps: '1–2 chuyến đường trường 20–50 km có giáo viên hướng dẫn.',
        mistakes: [
          { mistake: 'Chỉ nhìn duy nhất biển số xe ngay phía trước', cause: 'Phản xạ nhìn gần khi căng thẳng.', fix: 'Luôn nâng tầm mắt qua nóc/hông xe trước để đọc tình huống 2–3 xe phía trước.' },
        ],
        memoryTip: '“3 giây khô · 5 giây mưa · Nhìn 3 xe trước · Quét 3 gương đều”.',
        passCriteria: [
          'Giữ ổn định khoảng cách tối thiểu theo tốc độ trong suốt hành trình.',
          'Chủ động giảm ga sớm trước biển khu đông dân cư và lối mở dải phân cách.',
        ],
        legalNote: 'Bảng khoảng cách 35/55/70/100 m theo Thông tư 38/2024/TT-BGTVT (hiệu lực 01/01/2025). Trong mưa, sương mù, đèo dốc bắt buộc tự tăng khoảng cách lớn hơn mức tiêu chuẩn.',
        quiz: [
          {
            id: 'qc2-1',
            category: 'Luật giao thông',
            question: 'Theo Thông tư 38/2024/TT-BGTVT, trong điều kiện mặt đường khô ráo bằng phẳng, khi chạy ở tốc độ 75 km/h bạn phải giữ khoảng cách an toàn tối thiểu bao nhiêu mét?',
            options: ['25 mét', '35 mét', '55 mét', '70 mét'],
            correctIndex: 2,
            explanation: 'Dải 60 km/h < V ≤ 80 km/h yêu cầu khoảng cách an toàn tối thiểu là 55 m.',
          },
          {
            id: 'qc2-2',
            category: 'Tình huống',
            question: 'Quy tắc 3 giây khi chạy đường trường nên được điều chỉnh thế nào khi trời mưa lớn và mặt đường trơn trượt?',
            options: ['Giảm xuống 1 giây', 'Giữ nguyên 3 giây', 'Tăng lên tối thiểu 4–5 giây (hoặc xa hơn)', 'Bám sát xe trước để dễ nhìn'],
            correctIndex: 2,
            explanation: 'Đường ướt làm quãng đường phanh tăng mạnh và tầm nhìn kém hơn nên phải nới rộng khoảng cách an toàn.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương C2',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Ôn lại bảng khoảng cách Thông tư 38/2024/TT-BGTVT.'],
      questions: [
        {
          id: 'ctc2-1',
          category: 'Luật giao thông',
          question: 'Khi chạy ở tốc độ đúng 60 km/h trong điều kiện bình thường, cự ly an toàn tối thiểu giữa hai xe theo Thông tư 38/2024/TT-BGTVT là bao nhiêu?',
          options: ['20 m', '35 m', '55 m', '70 m'],
          correctIndex: 1,
          explanation: 'Mốc V = 60 km/h yêu cầu khoảng cách tối thiểu 35 m.',
        },
        {
          id: 'ctc2-2',
          category: 'Kỹ thuật',
          question: 'Khi xe phía trước ở xa đang giảm tốc dần, cách làm nào mượt và ít hại phanh nhất?',
          options: [
            'Giữ nguyên ga sát tới nơi mới đạp phanh gấp',
            'Nhấc nhẹ chân ga từ xa tận dụng giảm tốc tự nhiên rồi mới rà nhẹ phanh nếu cần',
            'Đạp lút côn để xe trôi',
            'Kéo phanh tay',
          ],
          correctIndex: 1,
          explanation: 'Chủ động nhấc ga sớm giúp xe giảm tốc mượt, tiết kiệm má phanh và cảnh báo xe sau không bị bất ngờ.',
        },
      ],
    },
  },
  {
    id: 'ch-c3',
    number: 29,
    displayNumber: 'C3',
    partCode: 'C',
    title: 'Kỹ thuật vượt xe an toàn & hủy vượt',
    shortTitle: 'Vượt xe & hủy vượt',
    group: 'Phần C · Đường trường',
    recommendedWeek: 'Tuần 9',
    summary:
      'Đầy đủ điều kiện được vượt / cấm vượt (Khoản 6 Điều 14 Luật 36/2024/QH15), quan sát gương & điểm mù, ước lượng tốc độ/xe đối diện, về số tạo lực kéo, vượt xe tải/xe khách/xe máy, xử lý xe trước tăng tốc/xe đối diện xuất hiện và kỹ năng hủy vượt an toàn.',
    objectives: [
      'Thuộc lòng các trường hợp tuyệt đối cấm vượt theo Luật 36/2024/QH15.',
      'Thực hiện đúng trình tự vượt xe dứt khoát và dám HỦY BỎ ý định vượt khi thiếu bất kỳ điều kiện an toàn nào.',
    ],
    lessons: [
      {
        id: 'c3-1',
        number: 'C3.1',
        title: 'Quy trình vượt xe số sàn, các tình huống rủi ro & nguyên tắc hủy vượt',
        basis: 'law',
        objectives: [
          'Đánh giá đủ tầm nhìn, vạch kẻ, biển báo và tốc độ xe đối diện trước khi đánh lái vượt.',
          'Biết cách xử lý khi xe trước bất ngờ tăng tốc hoặc phát hiện không còn đủ khoảng trống vượt.',
        ],
        knowledge: [
          '**Các trường hợp CẤM vượt theo Khoản 6 Điều 14 Luật 36/2024/QH15**: khi không bảo đảm điều kiện an toàn (có chướng ngại vật, có xe ngược chiều trong đoạn vượt); trên **cầu hẹp có 1 làn đường**; tại **đường cong có tầm nhìn bị hạn chế**; trên đường hai chiều tại **đỉnh dốc có tầm nhìn bị hạn chế**; **trong hầm đường bộ**; nơi đường giao nhau, đường bộ giao cùng mức với đường sắt; khi thời tiết/đường không an toàn; khi gặp **xe ưu tiên**; tại **phần đường dành cho người đi bộ qua đường** hoặc có người đi bộ/xe lăn qua đường.',
          '**Trình tự vượt xe số sàn (không cố vượt bằng số 5 ì)**: (1) Giữ đủ khoảng cách nhìn xuyên phía trước (chớ áp sát đuôi xe tải bị che kín tầm nhìn); (2) Kiểm tra biển cấm vượt/vạch liền, gương trái và **liếc điểm mù** bảo đảm không có xe sau đang vượt mình; (3) Báo tín hiệu (xi nhan trái + nháy đèn hoặc còi theo quy định); (4) Về trước 1 cấp số (vd: 5→4 hoặc 4→3) khi còn đi sau để sẵn lực kéo bứt tốc; (5) Sang làn mượt, vượt dứt khoát giữ khoảng hở ngang an toàn; (6) **Chỉ nhập lại làn** khi nhìn thấy TRỌN cả hai đèn pha trước (toàn bộ đầu xe bị vượt) trong gương chiếu hậu giữa xe mình — tránh cắt đầu!',
          '**Vượt xe tải/xe khách**: chiều dài xe lớn gấp 3–4 lần xe con nên cần đoạn đường thoáng gấp đôi và cảnh giác luồng gió hút ngang. **Vượt xe máy**: giữ khoảng hở ngang rộng (ưu tiên ≥1,0–1,5 m) vì họ dễ loạng choạng tránh ổ gà. **Khi có xe sau xin vượt**: nếu đủ điều kiện an toàn, đi sát lề phải giảm nhẹ ga và bật xi nhan phải báo nhường (không ra hiệu tay xúi họ vượt khi phía trước khuất!).',
          '**Nguyên tắc sống còn — Từ bỏ ý định vượt**: Nếu xe trước bất ngờ tăng tốc, xuất hiện xe đối diện nhanh hơn dự tính hoặc có chướng ngại vật phía trước ngay khi mới chớm vượt — **NHẤC GA, RÀ NHẸ PHANH, XI NHAN PHẢI và lùi trở về làn cũ ngay lập tức**. Tuyệt đối KHÔNG cố rướn ga đánh cược mạng sống!',
        ],
        principle:
          'Không bao giờ vượt xe bằng niềm tin hay thói quen “liều một tí”. Thiếu dù chỉ 1 trong 4 yếu tố — **Luật cho phép · Tầm nhìn thoáng · Không xe sau/ngược chiều · Đủ lực kéo** — là KHÔNG vượt.',
        whenToApply:
          'Mỗi khi muốn vượt xe chậm trên quốc lộ hai chiều, đường đôi ngoại thành hoặc đường đèo thoáng.',
        driverViewpoint:
          'Giữ lùi một chút lệch nhẹ bên trái (vẫn trong làn mình) để nhìn thoáng đường ngược chiều — không bám sát đuôi xe tải.',
        observationGuide:
          'Kiểm tra liên hoàn: Đường phía trước (đoạn thoáng tối thiểu 200–300 m tùy tốc độ) → Vạch kẻ & biển báo → Gương trái & điểm mù → Xe bị vượt có xi nhan trái hay không → Gương giữa khi chuẩn bị nhập lại làn.',
        realExample:
          'Trên quốc lộ hai chiều, tài xế xe con mới chớm lấn làn vượt xe tải thì phát hiện ánh đèn xe khách lao tới ở phía trước nhanh hơn ước lượng. Thay vì cố ép ga vượt, tài xế lập tức nhấc ga, rà phanh nhẹ và rút lại về sau đuôi xe tải an toàn.',
        figureIds: ['fig-5-mirror-left', 'fig-5-pov-straight'],
        steps: [
          'Lùi đủ khoảng cách để quan sát xa qua làn ngược chiều và kiểm tra vạch kẻ đứt/biển báo.',
          'Kiểm tra gương trái + liếc vai kiểm tra điểm mù chắc chắn không có xe phía sau đang vượt.',
          'Bật xi nhan trái (kết hợp còi/đèn hợp lý — hạn chế còi 22h–05h khu đông dân cư).',
          'Về trước 1 cấp số để lấy mô-men xoắn khỏe, chuyển làn mượt và vượt dứt khoát.',
          'Thấy trọn đầu xe bị vượt trong gương giữa → bật xi nhan phải → nhập làn lại nhẹ nhàng không cắt đầu.',
          'Nếu bất kỳ lúc nào thấy không chắc đủ khoảng trống: lập tức nhấc ga, phanh nhẹ rút về làn cũ.',
        ],
        tips: [
          { text: 'Theo Khoản 6 Điều 14 Luật 36/2024/QH15, cấm vượt tại cầu hẹp 1 làn, đường cong/đỉnh dốc khuất tầm nhìn, trong hầm, nơi giao nhau, đường sắt, gặp xe ưu tiên và chỗ người đi bộ qua đường.', basis: 'law' },
          { text: 'Chỉ nhập lại làn khi thấy trọn 2 đèn pha xe bị vượt trong gương chiếu hậu giữa giúp loại bỏ hoàn toàn lỗi cắt đầu xe tải.', basis: 'experience' },
          { text: 'Xe tải nặng và xe số sàn nhỏ 1.0–1.2L chở đủ 5 người có quãng đường vượt dài hơn nhiều — cần về số sớm hơn và chừa đoạn thoáng xa hơn.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'Không cố vượt bằng mọi giá khi thấy xe đối diện đang tiến lại gần.',
          'Không bám sát đuôi xe trước rồi bất ngờ bẻ lái lao sang làn ngược chiều “thăm dò” mù.',
          'Không vượt khi xe phía trước đã bật xi nhan trái định vượt xe khác hoặc rẽ trái.',
        ],
        practiceExercise:
          'Ngồi ghế lái cùng giáo viên trên quốc lộ: thực hành đọc to 4 điều kiện “Luật – Tầm nhìn – Gương/điểm mù – Số xe” trước mỗi lần xin vượt và chủ động nói “Hủy vượt” ở các đoạn khuất tầm nhìn.',
        recommendedReps: 'Thực hành có giáo viên kèm ở ít nhất 5 lượt vượt hợp lệ + 5 lượt chủ động hủy/không vượt.',
        mistakes: [
          { mistake: 'Giữ nguyên số 5 vượt xe tải khiến xe tăng tốc rất chậm ở làn ngược chiều', cause: 'Quên về số tạo lực kéo.', fix: 'Về sẵn số 4 hoặc số 3 (theo tốc độ thực) trước khi chuyển làn vượt.' },
          { mistake: 'Cắt đầu xe vừa vượt quá sớm vì sợ xe đối diện', cause: 'Ước lượng sai khoảng trống và nóng vội.', fix: 'Đợi thấy rõ toàn bộ đầu xe đó trong gương giữa rồi mới xi nhan phải nhập làn êm.' },
        ],
        memoryTip: '“Luật – Nhìn – Gương mù – Về số · Nghi ngờ là HỦY NGAY”.',
        passCriteria: [
          'Liệt kê đúng ít nhất 6 trường hợp cấm vượt theo Luật 36/2024/QH15.',
          'Không bao giờ cố vượt khi xe đối diện xuất hiện hoặc tầm nhìn chưa thoáng.',
        ],
        legalNote: 'Đã đối chiếu Khoản 6 Điều 14 Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15 (hiệu lực 01/01/2025).',
        quiz: [
          {
            id: 'qc3-1',
            category: 'Luật giao thông',
            isCritical: true,
            question: 'Theo Khoản 6 Điều 14 Luật 36/2024/QH15, đoạn đường nào sau đây TUYỆT ĐỐI cấm vượt xe?',
            options: [
              'Đường đôi ngoài khu dân cư vạch đứt, tầm nhìn thoáng',
              'Cầu hẹp 1 làn, đường cong/đỉnh dốc tầm nhìn hạn chế, trong hầm đường bộ và nơi giao nhau',
              'Đường thẳng có biển cho phép vượt',
              'Mọi đoạn quốc lộ ban ngày',
            ],
            correctIndex: 1,
            explanation: 'Cầu hẹp 1 làn, đường cong/đỉnh dốc khuất tầm nhìn, hầm đường bộ và giao lộ đều bị cấm vượt tuyệt đối.',
          },
          {
            id: 'qc3-2',
            category: 'Tình huống',
            question: 'Đang chớm vượt một xe tải trên đường hai chiều thì phát hiện xe khách đối diện lao tới gần hơn dự tính — hành động an toàn nhất là gì?',
            options: [
              'Đạp lút ga cố lách qua đầu xe tải bằng mọi giá',
              'Nhấc ga, rà nhẹ phanh, bật xi nhan phải và rút lại về sau đuôi xe tải ngay',
              'Đánh lái sang lề trái ngược chiều',
              'Tắt đèn và bấm còi thật dài',
            ],
            correctIndex: 1,
            explanation: 'Từ bỏ ý định vượt sớm khi còn khả năng về lại làn cũ luôn an toàn hơn nhiều so với đối đầu trực diện.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương C3',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt tuyệt đối 2/2 câu (có câu an toàn nghiêm trọng).',
      remediationList: ['Ôn lại các trường hợp cấm vượt Điều 14 Luật 36/2024 và quy tắc hủy vượt.'],
      questions: [
        {
          id: 'ctc3-1',
          category: 'Kỹ thuật',
          question: 'Khi nào là thời điểm an toàn để bắt đầu nhập lại làn bên phải sau khi đã vượt qua một ô tô khác?',
          options: [
            'Ngay khi đầu xe mình vừa ngang đầu xe họ',
            'Khi nhìn qua gương chiếu hậu giữa thấy trọn toàn bộ đầu xe (hai đèn pha) của xe vừa vượt',
            'Đợi khi xe sau bấm còi',
            'Bất cứ lúc nào miễn nhanh tay',
          ],
          correctIndex: 1,
          explanation: 'Thấy trọn đầu xe bị vượt trong gương giữa bảo đảm đủ khoảng hở an toàn để không cắt đầu họ.',
        },
        {
          id: 'ctc3-2',
          category: 'Tình huống',
          isCritical: true,
          question: 'Nếu có xe phía sau đang nháy đèn xin vượt nhưng phía trước bạn là khúc cua khuất tầm nhìn, bạn nên làm gì?',
          options: [
            'Đánh lái ép sát lề rồi vẫy tay ra hiệu bảo họ vượt ngay',
            'Không ra hiệu xúi họ vượt ở chỗ cấm/khuất tầm nhìn; giữ ổn định tốc độ an toàn, khi qua hết cua tới đoạn thẳng thoáng mới nhường gọn',
            'Phanh đứng giữa đường',
            'Lạng qua trái chặn đầu xe sau',
          ],
          correctIndex: 1,
          explanation: 'Không được đẩy xe sau vào nguy hiểm ở đoạn khuất; chỉ chủ động nhường khi phía trước an toàn rõ ràng.',
        },
      ],
    },
  },
  {
    id: 'ch-c4',
    number: 30,
    displayNumber: 'C4',
    partCode: 'C',
    title: 'Phanh và giảm tốc an toàn',
    shortTitle: 'Phanh & giảm tốc',
    group: 'Phần C · Đường trường',
    recommendedWeek: 'Tuần 9',
    summary:
      'Làm chủ kỹ thuật phanh thường, phanh từ tốc độ cao, đường ướt, xe trước thắng gấp, người đi bộ/xe máy cắt ngang, vào cua, xuống dốc, phanh kết hợp về số và phân biệt phanh động cơ với phanh chân.',
    objectives: [
      'Phối hợp nhuần nhuyễn giữa nhấc ga, phanh chân tăng dần lực và về số để dùng phanh động cơ.',
      'Hiểu rõ cách giảm thiểu tối đa việc phải phanh gấp nhờ giữ khoảng cách và đọc nguy cơ sớm.',
    ],
    lessons: [
      {
        id: 'c4-1',
        number: 'C4.1',
        title: 'Nguyên lý phanh êm, phanh đường ướt, vào cua & phanh động cơ',
        basis: 'physics',
        objectives: [
          'Phân biệt chính xác tác dụng của phanh chân và phanh động cơ trên xe số sàn.',
          'Áp dụng đúng kỹ thuật phanh trong mưa trơn, trước cua và khi xuống dốc.',
        ],
        knowledge: [
          '**Phanh động cơ** (Engine Braking): là lực hãm tự nhiên sinh ra khi bạn nhấc chân ga trong khi vẫn đang để số và nhả côn — rất bền, không sinh nhiệt ở má phanh, đặc biệt quan trọng khi đổ đèo và đường trơn. **Phanh chân**: tác dụng ma sát má phanh vào đĩa/tang trống để dừng nhanh và chính xác hơn. Kết hợp cả hai (giảm tốc bằng nhấc ga/phanh chân → về số thấp hợp lý) cho độ kiểm soát cao nhất.',
          '**Phanh thông thường & tốc độ cao**: áp dụng kỹ thuật phanh tăng dần (chạm nhẹ lấy cảm giác → tăng lực đều → nới nhẹ ngay tích tắc xe ngừng hẳn). Ở tốc độ cao trên đường thẳng, **phanh TRƯỚC rồi mới đạp hết côn khi xe gần tốc độ garanti**, tuyệt đối không đạp côn trước rồi mới rà phanh.',
          '**Phanh đường ướt, vào cua & xuống dốc**: trên đường trơn, độ bám lốp giảm mạnh nên bắt buộc phanh sớm hơn, êm hơn và dài hơn. Vào cua: **phanh xong khi xe còn đang thẳng TRƯỚC cua**; nếu bất đắc dĩ phải giảm tốc giữa cua thì chỉ rà nhẹ phanh thật êm và tránh đánh thêm góc lái gắt cùng lúc. Xuống dốc: dùng số thấp kết hợp phanh ngắt quãng dứt khoát thay vì rà nhẹ phanh liên tục gây quá nhiệt.',
        ],
        principle:
          'Lốp xe chỉ có một tổng độ bám nhất định (vòng tròn ma sát): vừa đòi hỏi phanh tối đa vừa đòi hỏi đánh lái gắt cùng lúc sẽ khiến lốp mất bám và trượt.',
        whenToApply:
          'Áp dụng mỗi lần giảm tốc, gặp người đi bộ/xe máy cắt ngang, trời mưa và đường đèo.',
        driverViewpoint:
          'Luôn liếc nhanh gương giữa khi phải phanh mạnh để canh xe phía sau có kịp giảm tốc không.',
        observationGuide:
          'Chuyển chân hờ phanh (“cover the brake”) bất cứ khi nào thấy dấu hiệu nguy cơ: trẻ em ven đường, xe buýt đang dừng, xe máy ngoảnh đầu nhìn ngõ, vũng nước lớn.',
        realExample:
          'Đang chạy 60 km/h trên đường ướt, phía trước đèn vàng nhấp nháy ở giao lộ có vũng nước. Nhờ chủ động nhấc ga sớm và rà phanh êm từ xa trên đường thẳng, xe dừng êm trước vạch mà không trượt bánh hay giật ABS.',
        figureIds: ['fig-1-pedals'],
        steps: [
          'Nhận biết sớm cần giảm tốc → nhấc chân ga → liếc gương giữa kiểm tra xe sau.',
          'Đặt chân phải sang phanh, ép nhẹ lấy lực ban đầu rồi tăng dần đều theo khoảng trống.',
          'Về số thấp tương ứng nếu cần tiếp tục lăn chậm (đường cong, giao lộ, dốc).',
          'Khi dừng hẳn: đạp hết côn ngay trước khi máy rung yếu, nới nhẹ phanh đúng nhịp cuối.',
        ],
        tips: [
          { text: 'Mỗi khi thấy bất kỳ tình huống nào chưa rõ ràng (xe tải che khuất, hẻm nhỏ, cổng trường), chỉ cần nhấc ga đặt hờ chân trên phanh là tiết kiệm được 0,3–0,5 giây phản ứng (~5–8 m ở 60 km/h).', basis: 'physics' },
          { text: 'Đèn báo phanh phía sau chỉ sáng khi bạn đạp phanh chân — khi giảm tốc dài bằng phanh động cơ trên đường đông, có thể chạm cực nhẹ phanh cho đèn sáng báo hiệu xe sau.', basis: 'experience' },
        ],
        neverDo: [
          'Không đạp hết côn từ xa rồi mới rà phanh trong khi đổ dốc hoặc chạy tốc độ cao.',
          'Không rà chân phanh nhẹ liên tục suốt dốc dài gây sôi dầu và mất phanh (brake fade).',
          'Không phanh chết đột ngột giữa khúc cua trơn trượt nếu hoàn toàn tránh được bằng cách giảm tốc trước cua.',
        ],
        practiceExercise:
          'Trên sân tập vắng có giáo viên: tập chu kỳ giảm tốc từ 40 km/h về 0 êm ái không chúi đầu và tập giảm tốc trước cua về số 2 không rà côn.',
        recommendedReps: '10 lượt phanh êm có đo khoảng dừng.',
        mistakes: [
          { mistake: 'Đặt mũi chân rà phanh liên tục suốt khi đường không cần giảm tốc', cause: 'Thiếu tự tin.', fix: 'Giu khoảng cách hợp lý hơn và điều tốc chủ yếu bằng chân ga.' },
        ],
        memoryTip: '“Thấy nghi ngờ → Hờ phanh · Phanh trước cua · Phanh động cơ giữ dốc”.',
        passCriteria: [
          'Phân biệt rõ vai trò phanh động cơ và phanh chân.',
          'Phanh dừng êm từ 40 km/h không đạp côn sớm và không giật chúi đầu.',
        ],
        quiz: [
          {
            id: 'qc4-1',
            category: 'Kỹ thuật',
            question: 'Tại sao bạn nên hoàn thành phần lớn lực phanh khi xe vẫn đang đi THẲNG trước khi vào khúc cua?',
            options: [
              'Vì phanh giữa cua làm tốn xăng',
              'Vì khi vừa phanh gấp vừa đánh lái, lốp dễ vượt quá giới hạn độ bám gây trượt hoặc mất lái',
              'Vì đèn phanh không sáng trong cua',
              'Vì vào cua không thể đạp phanh được',
            ],
            correctIndex: 1,
            explanation: 'Độ bám lốp phải chia sẻ giữa lực phanh và lực ngang ôm cua; phanh thẳng trước cua giữ xe ổn định tối đa.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương C4',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại nguyên lý phanh động cơ và vòng tròn ma sát.'],
      questions: [
        {
          id: 'ctc4-1',
          category: 'Kỹ thuật',
          question: 'Phanh động cơ trên xe số sàn hoạt động nhờ yếu tố nào?',
          options: ['Má phanh tự kẹp', 'Nhấc ga khi vẫn đang cài số và nhả côn để lực cản động cơ ghì tốc độ xe', 'Kéo nhẹ phanh tay', 'Tắt điều hòa'],
          correctIndex: 1,
          explanation: 'Khi không cấp nhiên liệu và ly hợp vẫn nối, bánh xe phải kéo quay động cơ tạo lực hãm tự nhiên không nóng phanh.',
        },
        {
          id: 'ctc4-2',
          category: 'Kỹ thuật',
          question: 'Kỹ thuật “chuyển chân hờ phanh” nên thực hiện khi nào?',
          options: [
            'Mọi lúc suốt đường trường vắng',
            'Khi đi qua khuất tầm nhìn, cổng trường, ngõ nhánh, xe buýt dừng hoặc đường có dấu hiệu nguy cơ',
            'Chỉ khi đã đâm gần tới nơi',
            'Không bao giờ nên làm',
          ],
          correctIndex: 1,
          explanation: 'Đặt hờ phanh khi đọc thấy nguy cơ rút ngắn thời gian chuyển chân 0,3–0,5 giây quý giá.',
        },
      ],
    },
  },
  {
    id: 'ch-c5',
    number: 31,
    displayNumber: 'C5',
    partCode: 'C',
    title: 'Phanh khẩn cấp & tình huống bất ngờ',
    shortTitle: 'Phanh khẩn cấp (ABS)',
    group: 'Phần C · Đường trường',
    recommendedWeek: 'Tuần 9–10 (Sân tập đóng)',
    summary:
      'Phân biệt xe có ABS và không ABS, cách đạp phanh mạnh liên tục không bơm nhấp nhả trên xe ABS, phanh đường trơn, vừa phanh vừa giữ hướng và đánh giá khi nào KHÔNG nên đánh lái tránh vật cản.',
    objectives: [
      'Biết chính xác chiếc xe mình lái có trang bị ABS hay không và thao tác phanh khẩn cấp đúng cho từng loại.',
      'Hiểu rõ không được đánh lái né vật cản máy móc sang làn đối diện khi có nguy cơ đâm trực diện.',
    ],
    lessons: [
      {
        id: 'c5-1',
        number: 'C5.1',
        title: 'Phanh khẩn cấp ABS vs không ABS & quyết định phanh hay tránh',
        basis: 'physics',
        objectives: [
          'Không bơm nhấp nhả bàn đạp phanh theo thói quen cũ trên xe có ABS.',
          'Đánh giá rủi ro hai bên trước khi quyết định chỉ phanh thẳng hay tránh nhẹ trong làn.',
        ],
        knowledge: [
          '**Xe CÓ ABS (Chống bó cứng phanh — thường thấy trên đa số xe đời mới và một số sedan đời cũ bản đủ; cần kiểm tra đèn báo ABS trên táp-lô)**: Khi tình huống khẩn cấp buộc phải dừng ngắn nhất, **ĐẠP PHANH HẾT LỰC, DỨT KHOÁT VÀ GIỮ CHẶT LIÊN TỤC** (đồng thời đạp hết côn ngay sau đó hoặc gần dừng để máy không tắt kéo xe đi tiếp). Bạn sẽ cảm thấy bàn đạp rung mạnh dưới chân “rẹt rẹt” — **đó là ABS đang hoạt động đúng**, TUYỆT ĐỐI KHÔNG nhả chân vì giật mình và KHÔNG bơm nhấp nhả! ABS vẫn giữ khả năng đánh lái nhẹ né vật cản khi đang phanh.',
          '**Xe KHÔNG CÓ ABS (gặp trên một số xe tập lái thế hệ cũ)**: Nếu đạp chết cứng liên tục, 4 bánh có thể bị khóa trượt mất khả năng đánh lái. Kỹ thuật là **phanh mạnh sát ngưỡng khóa → nếu thấy bánh trượt/vô lăng không ăn thì nới nhẹ 1 nhịp rất ngắn để bánh lăn lại → đạp lại ngay (phanh nhấp ngưỡng — threshold/cadence braking)**.',
          '**Phanh hay đánh lái tránh?**: Nhiều tài nạn thảm khốc xảy ra vì tài xế hoảng sợ đánh lái tránh 1 vật nhỏ (con chó, thùng xốp, xe máy đâm ngang) và lao thẳng sang làn xe tải đối diện hoặc xuống vực! Nguyên tắc ưu tiên: **(1) Phanh thẳng giảm tốc tối đa ngay lập tức** (vì giảm từ 60 xuống 20 km/h giảm năng lượng va chạm đi gấp 9 lần); **(2) CHỈ đánh lái tránh nhẹ khi đã liếc xác nhận bên tránh TRỐNG hoàn toàn, không có xe ngược chiều/người đi bộ và còn đủ độ bám**. Nếu không chắc bên kia trống: giữ thẳng tay lái, phanh hết cỡ.',
        ],
        principle:
          'Năng lượng va chạm tỷ lệ thuận với **bình phương tốc độ**. Phanh thẳng hết lực luôn là phản xạ đầu tiên đáng tin cậy hơn một cú giật vô lăng mù quáng sang làn đối diện.',
        whenToApply:
          'Chỉ khi tình huống bất ngờ không thể dừng êm bằng phanh thường (trẻ em/người đi bộ băng ngang, xe trước dừng đột ngột, vật cản rơi sát đầu xe).',
        driverViewpoint:
          'Mắt hướng về khoảng trống thoát hiểm an toàn — không nhìn chằm chằm vào vật cản.',
        observationGuide:
          'Kiểm tra ngay từ lúc nhận xe xem bảng đồng hồ có đèn kiểm tra ABS lúc bật ON hay không để biết xe thuộc nhóm nào.',
        realExample:
          'Một tài xế đi xe đời cũ có ABS lần đầu phanh khẩn cấp tránh người băng ngang: thấy bàn đạp rung mạnh dưới chân nên hoảng sợ nhấc chân ra giữa chừng, kéo dài quãng phanh thêm gần 8 m. Biết trước cảm giác rung ABS giúp giữ chặt chân phanh cho tới khi dừng hẳn.',
        figureIds: ['fig-1-pedals'],
        steps: [
          'Nhận diện nguy hiểm khẩn cấp → nhấc bắn chân ga chuyển sang phanh.',
          'Với xe có ABS: ĐẠP MẠNH VÀ GIỮ CHẶT LIÊN TỤC (bỏ qua cảm giác rung bàn đạp), đạp hết côn tránh tắt máy.',
          'Với xe không có ABS: phanh mạnh gần ngưỡng khóa, nếu bánh trượt mất lái mới nới cực nhẹ rồi đạp lại ngay.',
          'Đánh giá hai bên: chỉ xoay lái tránh nhẹ nếu thấy chắc chắn có khoảng trống an toàn và không lao vào làn đối diện.',
          'Khi xe dừng hẳn: bật đèn cảnh báo nguy hiểm (hazard) và liếc gương sau đề phòng xe sau chưa phanh kịp.',
        ],
        tips: [
          { text: 'Bơm nhấp nhả phanh trên xe CÓ ABS làm gián đoạn tính toán áp suất thủy lực và kéo dài quãng đường phanh.', basis: 'physics' },
          { text: 'Bắt buộc kiểm tra xem chiếc xe tập/xe nhà có ABS hay không (bật khóa ON tìm đèn vàng chữ “ABS” hoặc tra sổ tay xe).', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'TUYỆT ĐỐI KHÔNG tự tập phanh khẩn cấp trên đường phố công cộng.',
          'Không nhả chân phanh vì giật mình khi bàn đạp rung “rẹt rẹt” trên xe ABS.',
          'Không giật vô lăng né tránh mù sang làn ngược chiều hay lề có người đi bộ.',
        ],
        practiceExercise:
          'Bài tập CHỈ TỔ CHỨC TRONG SÂN TẬP ĐÓNG KÍN, mặt đường phẳng không người/xe khác, tốc độ tăng dần (25 → 35 → 45 km/h) có giáo viên ngồi cạnh hướng dẫn cảm giác đạp phanh hết lực giữ thẳng lái.',
        recommendedReps: '3 lượt trong sân đóng kín cùng giáo viên (không tự thử ngoài đường).',
        mistakes: [
          { mistake: 'Ngại đạp hết lực phanh vì sợ hỏng xe', cause: 'Thói quen phanh nhẹ hàng ngày.', fix: 'Trong tình huống khẩn cấp sinh tử, phải đạp hết lực có kiểm soát để tận dụng tối đa hệ thống phanh.' },
        ],
        memoryTip: '“ABS: Đạp mạnh giữ chặt đừng nhả · Không đánh lái mù sang làn đối diện”.',
        passCriteria: [
          'Phân biệt chính xác cách phanh khẩn cấp xe có ABS vs không ABS.',
          'Hiểu rõ khi nào không nên đánh lái tránh vật cản.',
        ],
        safetyPracticeNote: 'BÀI TẬP BẮT BUỘC có giáo viên hướng dẫn tại khu vực sân tập đóng kín, xe bảo đảm lốp và phanh tốt. NGHIÊM CẤM tự thử nghiệm trên đường công cộng.',
        quiz: [
          {
            id: 'qc5-1',
            category: 'Kỹ thuật',
            isCritical: true,
            question: 'Khi đạp phanh khẩn cấp trên xe số sàn CÓ trang bị ABS và cảm thấy bàn đạp rung “rẹt rẹt” dưới chân, bạn phải làm gì?',
            options: [
              'Nhả ngay bàn đạp phanh vì tưởng phanh bị hỏng',
              'Bơm nhấp nhả liên tục nhanh nhất có thể',
              'Tiếp tục đạp mạnh và GIỮ CHẶT liên tục cho tới khi xe dừng hẳn (đạp thêm côn tránh tắt máy)',
              'Kéo phanh tay lên kịch',
            ],
            correctIndex: 2,
            explanation: 'Cảm giác rung là van ABS đang đóng mở nhiều lần mỗi giây chống bó cứng bánh — phải giữ chặt lực phanh liên tục.',
          },
          {
            id: 'qc5-2',
            category: 'Tình huống',
            isCritical: true,
            question: 'Đang chạy 70 km/h trên quốc lộ hai chiều có xe tải chạy sát bên làn ngược chiều, bất ngờ một con chó nhỏ chạy ngang sát mũi xe. Cách xử lý an toàn nhất là gì?',
            options: [
              'Đánh mạnh lái sang làn ngược chiều để tránh',
              'Giữ thẳng tay lái, phanh giảm tốc mạnh có kiểm soát — KHÔNG đánh lái lao sang làn đối diện có xe tải',
              'Buông cả hai tay khỏi vô lăng',
              'Tăng ga lao nhanh hơn',
            ],
            correctIndex: 1,
            explanation: 'Đánh lái sang làn ngược chiều gây tai nạn đối đầu thảm khốc nguy hiểm gấp nhiều lần.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương C5',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt tuyệt đối 2/2 câu an toàn nghiêm trọng.',
      remediationList: ['Xem lại bài C5.1 về ABS vs không ABS và quyết định không đánh lái mù.'],
      questions: [
        {
          id: 'ctc5-1',
          category: 'Kỹ thuật',
          question: 'Sự khác biệt chính khi phanh khẩn cấp giữa xe CÓ ABS và xe KHÔNG có ABS là gì?',
          options: [
            'Xe không ABS phanh tốt hơn trên đường trơn',
            'Xe có ABS phải đạp mạnh giữ chặt liên tục (tự nhả chống bó); xe không ABS cần phanh nhấp sát ngưỡng tránh khóa trượt bánh',
            'Cả hai đều bắt buộc kéo phanh tay',
            'Không có sự khác biệt nào',
          ],
          correctIndex: 1,
          explanation: 'ABS tự động điều áp thủy lực chống khóa bánh; xe không ABS dựa vào thao tác điều lực chân phanh người lái.',
        },
        {
          id: 'ctc5-2',
          category: 'Tình huống',
          isCritical: true,
          question: 'Bạn có nên tự tập bài phanh khẩn cấp ở tốc độ 70 km/h trên một đoạn đường tỉnh lộ vắng không?',
          options: [
            'Nên, càng vắng càng thoải mái',
            'TUYỆT ĐỐI KHÔNG — chỉ tập trong sân tập đóng kín an toàn, tốc độ tăng dần và có giáo viên hướng dẫn',
            'Nên thử vào ban đêm',
            'Chỉ cần bật đèn hazard là được',
          ],
          correctIndex: 1,
          explanation: 'Thử phanh gấp ngoài đường công cộng tiềm ẩn rủi ro xe sau đâm đuôi, trượt lề hoặc mất lái gây tai nạn.',
        },
      ],
    },
  },
];
