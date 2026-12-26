import { Chapter } from '../types/textbook';

export const PART_D_CHAPTERS: Chapter[] = [
  {
    id: 'ch-d1',
    number: 32,
    displayNumber: 'D1',
    partCode: 'D',
    title: 'Đi qua chợ, trường học và khu dân cư',
    shortTitle: 'Chợ, trường học & khu dân cư',
    group: 'Phần D · Đô thị VN',
    recommendedWeek: 'Tuần 8 (Thực hành đường phố)',
    summary:
      'Phòng ngừa chủ động trước 12 nguy cơ đô thị đặc thù Việt Nam: chợ đông, tan trường, người đi bộ băng ngang, trẻ em chạy ra đường, xe máy dừng đột ngột, mở cửa xe, xe giao hàng, ngược chiều, nhiều ngõ nhỏ và vật nuôi.',
    objectives: [
      'Hình thành thói quen giảm tốc sớm và đặt chân hờ phanh tại mọi điểm đông người, khuất tầm nhìn.',
      'Đọc trước được ý định mở cửa xe, trẻ em lao ra hoặc xe máy đi ngược chiều ở khu dân cư.',
    ],
    lessons: [
      {
        id: 'd1-1',
        number: 'D1.1',
        title: 'Chiến lược phòng vệ qua chợ, cổng trường, ngõ nhỏ & nguy cơ mở cửa xe',
        basis: 'experience',
        objectives: [
          'Duy trì tốc độ phù hợp thực tế (thường 15–25 km/h ở chỗ đông) thay vì bám trần 50–60 km/h.',
          'Giữ biên hở mở cửa xe (≥1,0–1,2 m nếu có thể) khi đi dọc hàng ô tô đỗ ven đường.',
        ],
        knowledge: [
          '**Chợ đông & cổng trường giờ tan học**: người đi bộ, học sinh, xe đạp điện và xe máy có thể tách hướng bất ngờ không nhìn sau. Luôn chuyển về số 2 (hoặc số 1 nếu đông kẹt), **nhấc ga đặt chân hờ phanh**, giữ khoảng trống rộng hai bên và tuyệt đối không bấm còi liên hồi thúc giục.',
          '**Người mở cửa xe bên đường**: khi thấy ô tô vừa đỗ ven đường (nhất là taxi, xe công nghệ, xe còn sáng đèn phanh/đèn nội thất hoặc thấy người ngồi trong), hãy **giả định cánh cửa có thể bật mở bất cứ lúc nào**. Chừa biên hở ngang ≥1,0–1,2 m (khi an toàn không lấn làn đối diện) và giảm tốc sớm.',
          '**Ngõ nhỏ liên tiếp, xe giao hàng, xe ba gác & đi ngược chiều**: tại mỗi cửa ngõ khuất, hãy liếc sâu xuống mặt đường tìm bóng bánh xe máy/người đi bộ thò ra. Khi có xe giao hàng chắn giữa đường, không đánh lái vội lấn sang làn đối diện khi chưa nhìn thoáng hết đoạn đường bên kia.',
          '**Trẻ em và vật nuôi**: trẻ em có vóc dáng thấp (khuất dưới mép cửa ô tô đỗ) và phản xạ chạy băng qua đường đột ngột để đuổi bóng/gọi người thân. Khi thấy bóng trẻ nhỏ hoặc chó/mèo ven đường, giảm tốc sâu ngay từ xa vì chúng thường chạy tiếp hoặc đổi hướng ngược lại bất ngờ.',
        ],
        principle:
          'Ở đường đô thị đông đúc, sự an toàn đến từ **tốc độ đủ thấp để dừng ngay trong nửa quãng đường bạn nhìn thấy** — không phải từ khả năng đánh lái ngoạn mục.',
        whenToApply:
          'Chợ dân sinh, cổng trường, tuyến phố nhiều cửa hàng buôn bán, khu nhà ở và đường làng Việt Nam.',
        driverViewpoint:
          'Loại A quét rộng hai bên vỉa hè & gầm xe đỗ (tìm bàn chân người/bánh xe máy ló ra) thay vì chỉ nhìn thẳng giữa mặt đường.',
        observationGuide:
          'Bốn tín hiệu đỏ cần giảm tốc ngay: (1) Đèn phanh/đèn cảnh báo xe đỗ ven đường; (2) Có bóng người ngồi trong xe đỗ; (3) Biển cảnh báo trẻ em/trường học; (4) Đám đông tụ tập hai bên mép đường.',
        realExample:
          'Đi dọc phố đông lúc 16h30 ngang cổng trường tiểu học, tài xế giảm xuống 15–20 km/h số 2, giữ cách hàng xe ô tô đỗ ~1,2 m. Khi một phụ huynh mở cửa sau dắt trẻ bước xuống bất ngờ, xe vẫn phanh dừng êm nhẹ cách hơn 2 m.',
        figureIds: ['fig-5-pov-straight', 'fig-5-align-right'],
        steps: [
          'Nhận diện sớm biển khu dân cư/chợ/trường học → giảm ga về số 2 (đông kẹt về số 1).',
          'Đặt chân phải hờ bàn đạp phanh; lắc nhẹ đầu quan sát qua vùng khuất trụ A.',
          'Giữ biên hở mở cửa xe (≥1,0–1,2 m nếu điều kiện làn cho phép) khi qua hàng ô tô đỗ.',
          'Quét tìm chân người đi bộ dưới gầm xe đỗ và đầu xe máy nhô ra từ các ngõ nhỏ.',
          'Nhường đường bình tĩnh cho người đi bộ qua đường, xe đạp và xe máy ngược chiều tránh va chạm.',
        ],
        tips: [
          { text: 'Mẹo tài xế lâu năm: “Thấy bóng lăn ra đường, phía sau chắc chắn có trẻ em” — lập tức giảm tốc/dừng ngay.', basis: 'experience' },
          { text: 'Theo Luật 36/2024/QH15, không lạm dụng còi trong khu đông dân cư từ 22 giờ đêm đến 05 giờ sáng hôm sau.', basis: 'law' },
        ],
        neverDo: [
          'Không chạy 50–60 km/h qua chợ/cổng trường giờ tan học chỉ vì luật cho phép trần đó.',
          'Không luồn sát sạt cánh cửa của xe đang đỗ bật đèn xi nhan/đèn nội thất.',
          'Không bấm còi inh ỏi sau lưng người già, trẻ em hoặc xe chở hàng nặng.',
        ],
        practiceExercise:
          'Lái xe cùng giáo viên qua ít nhất 1 khu vực chợ/cổng trường giờ bình thường: gọi tên trước các nguy cơ tiềm ẩn (xe sắp mở cửa, ngõ khuất, người đi bộ) cách tối thiểu 30 m.',
        recommendedReps: '2 buổi thực tế đô thị có giáo viên.',
        mistakes: [
          { mistake: 'Nhìn thấy người đang đi dưới lòng đường nhưng vẫn giữ nguyên ga nghĩ họ sẽ tự tránh', cause: 'Chủ quan ỷ lại.', fix: 'Luôn giảm tốc sớm và sẵn sàng nhường — bảo vệ người yếu thế là ưu tiên số 1.' },
        ],
        memoryTip: '“Qua chợ về 2 · Hờ phanh tránh cửa mở · Thấy ngõ ngó bánh xe · Thấy bóng nghĩ trẻ em”.',
        passCriteria: [
          'Chủ động phát hiện sớm ít nhất 4 dấu hiệu nguy cơ trong khu dân cư trước khi tới ngang chúng.',
          'Giữ tốc độ êm và nhường đường điềm tĩnh.',
        ],
        quiz: [
          {
            id: 'qd1-1',
            category: 'Tình huống',
            question: 'Khi đi ngang qua một chiếc ô tô đang đỗ bên phải còn sáng đèn phanh và có người bên trong, nguy cơ trực tiếp nhất cần đề phòng là gì?',
            options: [
              'Xe đó hết xăng',
              'Cửa xe bất ngờ mở ra hoặc xe đột ngột đánh lái lao ra làn của bạn',
              'Xe đó không có gương',
              'Đèn đường sẽ tắt',
            ],
            correctIndex: 1,
            explanation: 'Phòng ngừa từ trước bằng cách giảm tốc, chừa khoảng hở ≥1 m (nếu an toàn) và đặt chân hờ phanh.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương D1',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại bài D1.1 về vùng mở cửa xe và nguy cơ trẻ em/ngõ nhỏ.'],
      questions: [
        {
          id: 'ctd1-1',
          category: 'Tình huống',
          question: 'Khi đi qua đoạn đường có xe giao hàng đang dừng chắn nửa làn phải, bạn nên làm gì?',
          options: [
            'Lập tức bẻ lái sang làn ngược chiều vượt qua luôn',
            'Giảm tốc, quan sát kỹ xem phía trước xe giao hàng có người đi bộ hay xe ngược chiều không rồi mới chuyển hướng nhẹ khi an toàn',
            'Bấm còi liên tục đến khi xe kia chạy mất',
            'Tăng ga lao sát lề phải',
          ],
          correctIndex: 1,
          explanation: 'Xe giao hàng che khuất người bước ra phía trước và xe ngược chiều — phải chậm lại xác nhận thoáng mới lách qua.',
        },
        {
          id: 'ctd1-2',
          category: 'Luật giao thông',
          question: 'Trong khu vực đông dân cư, khung giờ nào hạn chế sử dụng còi theo Luật Trật tự, an toàn giao thông đường bộ 36/2024/QH15?',
          options: ['12h–14h', '18h–20h', '22h đêm đến 05h sáng hôm sau', 'Không có khung giờ hạn chế'],
          correctIndex: 2,
          explanation: 'Không được bấm còi trong khu đông dân cư từ 22h đến 05h sáng hôm sau (trừ trường hợp khẩn cấp/xe ưu tiên).',
        },
      ],
    },
  },
  {
    id: 'ch-d2',
    number: 33,
    displayNumber: 'D2',
    partCode: 'D',
    title: 'Đèn đỏ, giao lộ và giao thông đông đúc',
    shortTitle: 'Đèn đỏ & giao lộ',
    group: 'Phần D · Đô thị VN',
    recommendedWeek: 'Tuần 8 (Thực hành đường phố)',
    summary:
      'Dừng trước vạch đèn đỏ, đèn xanh nhưng giao lộ tắc, đèn vàng, đèn hỏng, có CSGT điều khiển, xe sau bấm còi, xe máy len 2 bên, xe nhánh lao ra, rẽ trái/phải, quay đầu, bị chắn lối và nhường xe ưu tiên (Điều 27 Luật 36/2024/QH15).',
    objectives: [
      'Tuân thủ đúng thứ tự hiệu lệnh: Người điều khiển giao thông > Đèn tín hiệu > Biển báo > Vạch kẻ đường.',
      'Hiểu đúng quy tắc nhường 5 nhóm xe ưu tiên theo Điều 27 Luật 36/2024/QH15.',
    ],
    lessons: [
      {
        id: 'd2-1',
        number: 'D2.1',
        title: 'Quy tắc giao lộ, đèn vàng, CSGT điều khiển & nhường xe ưu tiên',
        basis: 'law',
        objectives: [
          'Không vượt đèn vàng khi còn đủ khả năng dừng an toàn trước vạch.',
          'Không tiến vào giao lộ dù đèn xanh nếu phía trước đang ùn tắc không thoát ra được.',
        ],
        knowledge: [
          '**Thứ tự ưu tiên hiệu lệnh** tại giao lộ: (1) Hiệu lệnh của **Cảnh sát giao thông / người điều khiển giao thông** → (2) **Đèn tín hiệu** → (3) **Biển báo hiệu** → (4) **Vạch kẻ đường**. Do đó nếu đèn đỏ nhưng CSGT vẫy tay cho đi, bạn đi theo CSGT.',
          '**Đèn xanh nhưng giao lộ tắc**: TUYỆT ĐỐI DỪNG trước vạch chờ dù đèn đang xanh — nếu cố tiến vào giữa giao lộ rồi kẹt lại, khi đèn bên kia chuyển xanh bạn sẽ chặn cứng toàn bộ luồng giao thông ngang và có thể bị xử phạt.',
          '**Đèn vàng & đèn hỏng**: Đèn vàng yêu cầu **dừng lại trước vạch dừng**; trường hợp đã đi sát hoặc vượt qua vạch dừng không thể phanh an toàn mà không gây nguy hiểm xe sau thì mới tiếp tục đi nhanh qua khỏi giao lộ. Khi đèn tín hiệu hỏng hoặc chớp vàng: giảm tốc, quan sát kỹ mọi hướng và nhường theo biển báo / quy tắc xe bên phải (không có báo hiệu vòng xuyến).',
          '**Xe ưu tiên (Điều 27 Luật 36/2024/QH15)**: Thứ tự ưu tiên: (1) Xe chữa cháy → (2) Quân sự, công an, kiểm sát làm nhiệm vụ khẩn cấp & đoàn có CSGT dẫn đường → (3) Xe cứu thương làm nhiệm vụ cấp cứu → (4) Xe hộ đê, cứu nạn cứu hộ, thiên tai, dịch bệnh khẩn cấp → (5) Đoàn xe tang. Khi nghe còi/thấy đèn ưu tiên: **giảm tốc, đi sát lề phải hoặc dừng lại nhường đường** (không chặn đầu hay bám theo đuôi xe ưu tiên).',
        ],
        principle:
          'Giao lộ là nơi xung đột nhiều luồng xe nhất. Trước khi đi qua dù đang ĐÈN XANH, vẫn phải quét nhanh 2 phía trái – phải đề phòng xe vượt đèn đỏ hoặc xe ưu tiên.',
        whenToApply:
          'Mọi ngã ba, ngã tư có đèn tín hiệu hoặc không đèn trong đô thị và đường liên tỉnh.',
        driverViewpoint:
          'Khi dừng đèn đỏ: thấy rõ vạch dừng hoặc bánh sau xe con phía trước. Khi sắp đi xanh: quét trái – phải – hai gương ngoài (xe máy len sườn).',
        observationGuide:
          'Đọc trước đồng hồ đếm giây đèn (nếu có) để không đạp ga đuổi đèn xanh cuối rồi phanh dúi khi chuyển vàng.',
        realExample:
          'Khi xe mình đang dừng hàng đầu đèn đỏ, phía sau có xe cứu thương rú còi. Không đứng cứng chặn làn — kiểm tra nhanh xung quanh, nhích gọn sang phải tạo lối trống (chỉ vượt nhẹ qua vạch nếu hoàn toàn an toàn không đâm xe cắt ngang để mở đường cho xe cứu thương).',
        figureIds: ['fig-5-front-car', 'fig-5-mirror-left'],
        steps: [
          'Tiến đến giao lộ: giảm ga từ sớm, đọc biển phân làn rẽ trái/đi thẳng/rẽ phải trước giao lộ ≥50 m.',
          'Dừng gọn trước vạch dừng (về N + kéo phanh tay nếu chờ lâu >15–20 giây).',
          'Trước khi đèn xanh: kiểm tra nhanh 2 gương (xe máy len hai bên) và quét luồng cắt ngang trước khi vào số 1 đi.',
          'Nếu bị xe sau bấm còi thúc giục: giữ bình tĩnh, tuyệt đối không phóng vội khi phía trước chưa an toàn.',
        ],
        tips: [
          { text: 'Theo Điều 27 Luật 36/2024/QH15, xe chữa cháy có thứ tự ưu tiên cao nhất, tiếp đến quân sự/công an/đoàn CSGT dẫn đường, cứu thương, hộ đê/cứu nạn và đoàn xe tang.', basis: 'law' },
          { text: 'Quy tắc 2 giây vàng: khi đèn chuyển xanh, đợi/quan sát thêm 1–2 giây quét trái–phải tránh xe máy hướng cắt ngang cố vượt đèn đỏ cuối.', basis: 'experience' },
        ],
        neverDo: [
          'Không bám theo sau đuôi xe cứu thương hay xe CSGT dẫn đường để “đi ké”.',
          'Không đứng chắn cứng giữa giao lộ khi phía trước đã kẹt xe.',
          'Không tăng ga cố đuổi kịp 2–3 giây đèn xanh cuối.',
        ],
        practiceExercise:
          'Thực hành cùng giáo viên qua 5 giao lộ có đèn tín hiệu: giữ đúng làn rẽ/đi thẳng, về N kéo phanh tay khi chờ lâu, quét 2 phía trước khi lăn bánh lúc đèn xanh.',
        recommendedReps: '5 giao lộ thực tế có giáo viên hướng dẫn.',
        mistakes: [
          { mistake: 'Nghe còi xe sau liền cuống cuồng nhả nhanh côn làm chết máy đúng lúc đèn xanh', cause: 'Để tâm lý bị dẫn dắt bởi người phía sau.', fix: 'Hít thở đều, làm đúng nhịp điểm bắt côn — mất 2 giây êm còn nhanh hơn chết máy mất 10 giây.' },
        ],
        memoryTip: '“CSGT > Đèn > Biển > Vạch · Xanh mà tắc thì dừng · Xanh mới quét 2 bên”.',
        passCriteria: [
          'Nhớ đúng thứ tự hiệu lệnh và thứ tự 5 nhóm xe ưu tiên.',
          'Không bao giờ dừng đè vạch hay chắn ngang giữa ngã tư.',
        ],
        legalNote: 'Đã đối chiếu Điều 27 Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15 (hiệu lực 01/01/2025).',
        quiz: [
          {
            id: 'qd2-1',
            category: 'Luật giao thông',
            isCritical: true,
            question: 'Tại ngã tư đang có đèn đỏ nhưng Cảnh sát giao thông trực tiếp ra hiệu lệnh cho phép hướng của bạn đi thẳng, bạn phải chấp hành theo tín hiệu nào?',
            options: ['Đứng yên chờ đèn xanh', 'Chấp hành hiệu lệnh của Cảnh sát giao thông', 'Đi theo biển báo', 'Tự quyết định'],
            correctIndex: 1,
            explanation: 'Hiệu lệnh của người điều khiển giao thông luôn có hiệu lực cao nhất, vượt trên đèn tín hiệu, biển báo và vạch kẻ đường.',
          },
          {
            id: 'qd2-2',
            category: 'Luật giao thông',
            question: 'Theo Điều 27 Luật 36/2024/QH15, nhóm xe ưu tiên nào được quyền đi trước khi cùng đến giao lộ phát tín hiệu khẩn cấp?',
            options: ['Xe cứu thương trước xe chữa cháy', 'Xe chữa cháy đi làm nhiệm vụ chữa cháy', 'Đoàn xe tang trước xe chữa cháy', 'Xe taxi chở người bệnh'],
            correctIndex: 1,
            explanation: 'Thứ tự ưu tiên: Chữa cháy → Quân sự/Công an/Kiểm sát khẩn cấp & đoàn CSGT dẫn đường → Cứu thương → Hộ đê/cứu nạn → Đoàn xe tang.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương D2',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại quy tắc giao lộ kẹt xe và thứ tự xe ưu tiên.'],
      questions: [
        {
          id: 'ctd2-1',
          category: 'Tình huống',
          question: 'Phía trước bạn đèn tín hiệu vừa chuyển sang XANH nhưng ngay bên kia ngã tư dòng xe đang ùn tắc đứng yên, bạn nên làm gì?',
          options: [
            'Cứ tiến vào giữa ngã tư chờ xe trước nhích',
            'Dừng lại trước vạch dừng chờ bên kia có đủ chỗ trống thoát xe mới đi qua',
            'Bấm còi thúc xe phía trước',
            'Quay đầu ngay tại giữa ngã tư',
          ],
          correctIndex: 1,
          explanation: 'Chặn giữa giao lộ làm kẹt toàn bộ luồng cắt ngang và tiềm ẩn nguy cơ va chạm khi đèn đổi pha.',
        },
        {
          id: 'ctd2-2',
          category: 'Tình huống',
          question: 'Khi có xe cứu thương đang bật còi đèn ưu tiên đi tới từ phía sau, trách nhiệm của bạn là gì?',
          options: [
            'Chạy nhanh hơn để đừng cản họ',
            'Giảm tốc, chủ động đi sát lề bên phải hoặc dừng lại nhường đường an toàn',
            'Bám sát ngay sau đuôi họ để hưởng ưu tiên',
            'Bấm còi đáp lại',
          ],
          correctIndex: 1,
          explanation: 'Luật quy định phải giảm tốc, đi sát lề phải hoặc dừng lại nhường đường cho xe ưu tiên.',
        },
      ],
    },
  },
  {
    id: 'ch-d3',
    number: 34,
    displayNumber: 'D3',
    partCode: 'D',
    title: 'Vòng xuyến và vòng xoay',
    shortTitle: 'Vòng xuyến & vòng xoay',
    group: 'Phần D · Đô thị VN',
    recommendedWeek: 'Tuần 8 (Thực hành đường phố)',
    summary:
      'Phân biệt vòng xuyến có báo hiệu (nhường bên trái), vòng xoay có đèn tín hiệu và nút giao không báo hiệu (nhường bên phải) theo Khoản 2 Điều 22 Luật 36/2024/QH15; chọn làn, bật xi nhan và xử lý khi lỡ lối ra.',
    objectives: [
      'Không áp dụng một quy tắc nhường đường máy móc cho mọi nút giao hình tròn.',
      'Chủ động đi thêm 1 vòng nếu lỡ lối ra thay vì cắt ngang ép xe khác.',
    ],
    lessons: [
      {
        id: 'd3-1',
        number: 'D3.1',
        title: 'Nhường đường, chọn làn vào/ra, xi nhan & xử lý khi lỡ lối ra vòng xuyến',
        basis: 'law',
        objectives: [
          'Đọc đúng biển báo R.303 (nơi giao nhau chạy theo vòng xuyến) để áp dụng đúng luật nhường.',
          'Bật xi nhan đúng thời điểm khi vào/ra vòng xuyến và thoát làn mượt mà.',
        ],
        knowledge: [
          '**Phân biệt 3 dạng nút giao vòng**: (1) **Có báo hiệu đi theo vòng xuyến (biển R.303)**: theo Khoản 2 Điều 22 Luật 36/2024/QH15, **nhường đường cho xe đi đến từ bên TRÁI** (xe đang lưu thông trong vòng xuyến). (2) **Nút giao thông thường KHÔNG có báo hiệu vòng xuyến** (dù ở giữa có bùng binh nhỏ): **nhường đường cho xe đi đến từ bên PHẢI**. (3) **Vòng xoay có đèn tín hiệu giao thông**: tuân theo đèn tín hiệu trước, vào trong vẫn phải quan sát và nhường xe đang thoát.',
          '**Chọn làn trước khi vào vòng xuyến** (khi có nhiều làn): Muốn **rẽ phải ngay nhánh đầu** → vào làn ngoài cùng bên phải, xi nhan phải. Muốn **đi thẳng** → chọn làn giữa (hoặc làn ngoài nếu 2 làn). Muốn **rẽ trái hoặc quay đầu** → chọn làn bên trong (trái), xi nhan trái để báo ý định ở trong vòng lâu hơn — nhưng khi gần đến lối muốn ra, **chuyển dần từng làn sang phải từ sớm (xi nhan phải + gương phải + điểm mù)**. *(Ghi chú thực tế: quy tắc xi nhan vào/ra vòng xuyến có thể khác nhau tùy hướng dẫn từng địa phương; luôn bật xi nhan PHẢI rõ ràng khi rời vòng xuyến).*',
          '**Nếu lỡ đi quá lối ra hoặc xe máy vây kín bên phải**: **CỨ ĐI TIẾP THÊM MỘT VÒNG** rồi ra lại an toàn! Không bao giờ dừng khựng giữa vòng xuyến hay bẻ lái cắt ngang nhiều làn ép xe máy để cố lao ra lối vừa lỡ.',
        ],
        principle:
          'Trong vòng xuyến Việt Nam, xe máy chạy song song rất dày ở làn ngoài phải — mỗi lần chuyển từ làn trong ra lối thoát phải liếc **Gương phải + Điểm mù phải qua vai**.',
        whenToApply:
          'Mọi bùng binh, vòng xoay ngã 5/ngã 6 và đảo giao thông đô thị.',
        driverViewpoint:
          'Trước khi vào: nhìn bên trái (với vòng xuyến có biển R.303) và quét người đi bộ vạch qua đường. Trong vòng: liếc gương phải trước mỗi nhịp thoát.',
        observationGuide:
          'Chú ý đặc biệt xe bên trong muốn cắt ngang ra lối thoát trước mặt bạn và xe máy ở điểm mù trụ B bên phải.',
        realExample:
          'Tài xế ở làn trong cùng sát bùng binh định rẽ ra nhánh thứ 3 nhưng có 2 xe máy chạy song song ngay bên sườn phải. Thay vì ép lái lao ra, tài xế giữ tốc độ chậm chạy thêm 1 vòng, chuyển dần ra làn ngoài và thoát êm ở lượt sau.',
        figureIds: ['fig-5-mirror-left', 'fig-5-right-mirror'],
        steps: [
          'Nhận diện sớm biển báo R.303 (hoặc đèn tín hiệu) trước vòng xuyến ≥50 m.',
          'Giảm tốc về số 2 (chân hờ phanh), chọn đúng làn phù hợp hướng định ra.',
          'Với vòng xuyến có báo hiệu: nhường xe đi từ bên trái đang trong vòng; trống mới tiến vào mượt.',
          'Quan sát xe máy song song hai bên, giữ tốc độ đều và tránh đứng dừng giữa vòng.',
          'Trước lối thoát 1 nhánh: bật xi nhan phải, soi gương phải + điểm mù phải rồi ra dần nhẹ nhàng.',
        ],
        tips: [
          { text: 'Khoản 2 Điều 22 Luật 36/2024/QH15: Có báo hiệu vòng xuyến → nhường bên TRÁI. Không có báo hiệu vòng xuyến → nhường bên PHẢI.', basis: 'law' },
          { text: 'Lỡ lối ra vòng xuyến chỉ tốn thêm 20 giây đi thêm 1 vòng — cắt ngang ép làn có thể gây va chạm nặng.', basis: 'experience' },
        ],
        neverDo: [
          'Không áp dụng máy móc “vào bùng binh là xe trong luôn nhường xe ngoài”.',
          'Không phanh dừng khựng rồi lùi xe lại giữa vòng xuyến vì lỡ lối rẽ.',
          'Không cắt chéo đột ngột từ làn trong cùng băng thẳng ra cửa thoát khi chưa kiểm tra điểm mù phải.',
        ],
        practiceExercise:
          'Cùng giáo viên đi qua 3 vòng xuyến (ít nhất 1 lần rẽ phải, 1 lần đi thẳng, 1 lần rẽ trái/quay đầu).',
        recommendedReps: '3 vòng xuyến thực tế có giáo viên hướng dẫn.',
        mistakes: [
          { mistake: 'Chuyển làn ra khỏi vòng xuyến chỉ nhìn gương mà không liếc vai phải', cause: 'Bỏ quên xe máy nằm lọt trong điểm mù bên phải.', fix: 'Luôn liếc nhanh vai phải trước khi nhích sang làn thoát.' },
        ],
        memoryTip: '“Biển R.303 nhường TRÁI · Không biển nhường PHẢI · Lỡ lối đi thêm 1 vòng”.',
        passCriteria: [
          'Phân biệt chính xác 3 dạng nút giao vòng.',
          'Biết cách bật xi nhan phải và liếc điểm mù phải khi thoát vòng xuyến.',
        ],
        legalNote: 'Đã đối chiếu Khoản 2 Điều 22 Luật Trật tự, an toàn giao thông đường bộ số 36/2024/QH15 (hiệu lực 01/01/2025).',
        quiz: [
          {
            id: 'qd3-1',
            category: 'Luật giao thông',
            question: 'Theo Khoản 2 Điều 22 Luật 36/2024/QH15, tại nơi đường giao nhau CÓ báo hiệu đi theo vòng xuyến, bạn phải nhường đường cho xe đi từ phía nào?',
            options: ['Bên phải', 'Bên trái', 'Xe chạy nhanh nhất', 'Không phải nhường ai'],
            correctIndex: 1,
            explanation: 'Có báo hiệu vòng xuyến (R.303) phải nhường đường cho xe đến từ bên trái (xe đang trong vòng xuyến).',
          },
          {
            id: 'qd3-2',
            category: 'Tình huống',
            question: 'Bạn đang chạy làn trong cùng của vòng xuyến thì phát hiện sắp lỡ mất lối ra và ngay bên phải có xe máy chạy sát song song — bạn làm gì?',
            options: [
              'Đánh lái cắt nhanh qua đầu xe máy để kịp rẽ ra',
              'Giữ tốc độ êm, tiếp tục đi thêm 1 vòng rồi chủ động chuyển dần sang phải từ sớm và thoát an toàn',
              'Dừng hẳn chờ xe máy đi hết',
              'Lùi lại vài mét',
            ],
            correctIndex: 1,
            explanation: 'Đi thêm 1 vòng tuyệt đối an toàn và văn minh hơn việc cắt ngang ép xe khác.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương D3',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại Khoản 2 Điều 22 Luật 36/2024/QH15 về vòng xuyến.'],
      questions: [
        {
          id: 'ctd3-1',
          category: 'Luật giao thông',
          question: 'Tại nơi đường giao nhau KHÔNG có báo hiệu đi theo vòng xuyến (chỉ là giao lộ thường), bạn phải nhường xe đến từ phía nào?',
          options: ['Bên trái', 'Bên phải', 'Xe nhỏ hơn', 'Không cần nhường'],
          correctIndex: 1,
          explanation: 'Không có báo hiệu đi theo vòng xuyến thì nhường đường cho xe đi đến từ bên phải.',
        },
        {
          id: 'ctd3-2',
          category: 'Kỹ thuật',
          question: 'Trước khi chuyển từ làn trong ra lối thoát bên phải của vòng xuyến, bạn bắt buộc phải kiểm tra gì ngoài gương phải?',
          options: ['Đồng hồ vòng tua', 'Liếc nhanh điểm mù bên phải (qua trụ B/vai phải)', 'Cần gạt mưa', 'Gương giữa thôi là đủ'],
          correctIndex: 1,
          explanation: 'Xe máy dễ chạy lọt ngay trong vùng điểm mù bên phải ô tô khi ôm vòng xuyến.',
        },
      ],
    },
  },
  {
    id: 'ch-d4',
    number: 35,
    displayNumber: 'D4',
    partCode: 'D',
    title: 'Kẹt xe và đi chậm bằng xe số sàn',
    shortTitle: 'Kẹt xe & đi chậm',
    group: 'Phần D · Đô thị VN',
    recommendedWeek: 'Tuần 8 (Thực hành đường phố)',
    summary:
      'Đi số 1–2 trong dòng xe chậm, khi nào dùng côn vs nhả hết côn, tránh rà nửa côn kéo dài gây cháy côn, giữ khoảng cách chống xe máy chen, dừng/khởi hành liên tục và khi nào nên giữ nguyên vị trí.',
    objectives: [
      'Đi chậm hàng km kẹt xe mà không cháy lá côn hay mỏi run chân trái.',
      'Chấm dứt thói quen nhích lên 50 cm rồi phanh liên tục.',
    ],
    lessons: [
      {
        id: 'd4-1',
        number: 'D4.1',
        title: 'Chiến thuật nhích chậm, bảo vệ lá côn & giữ bình tĩnh khi kẹt xe',
        basis: 'experience',
        objectives: [
          'Tạo khoảng trống đệm phía trước để xe bò đều êm ở số 1/2 mà không rà nửa côn kéo dài.',
          'Phối hợp nhịp về N khi dừng đứng quá ~10–15 giây để chân trái nghỉ hồi lực.',
        ],
        knowledge: [
          '**Quy tắc vàng khi kẹt xe số sàn**: đừng bao giờ bám sát xe trước rồi nhích 0,5 m lại phanh 1 lần! Hãy để xe trước nhích đủ **1 thân xe (~4–5 m)** rồi mới lăn mượt lên theo bằng số 1 (thậm chí nhả hết côn ở garanti ~7–10 km/h nếu dòng chảy đều). Cách này giảm tới hơn nửa số lần đạp côn và giữ lá côn mát.',
          '**Khi nào dùng côn vs khi nào nhả hết côn**: CHỈ dùng vùng điểm bắt côn trong vài giây khi khởi hành hoặc nhích cực ngắn qua khe rất hẹp. Ngay khi tốc độ đạt ~7–10 km/h (số 1) hoặc ~14–16 km/h (số 2), hãy **nhả hẳn chân côn và đặt chân trái sang bàn nghỉ**. Đứng yên lâu trên 10–15 giây → **về số N, kéo phanh tay/giữ phanh chân, nhả hẳn côn**. Nếu có mùi khét nhẹ từ côn (bị rà quá lâu trên dốc kẹt xe), phải ngừng rà côn ngay.',
          '**Tránh xe máy chen hai bên & khi nào giữ nguyên vị trí**: khi kẹt xe cứng, tuyệt đối đừng cố đánh lái luồn lách giữa hai làn — dễ kẹp xe máy hoặc quệt gương. Giữ thẳng xe trong làn, chấp nhận chờ đúng lượt thường nhanh hơn và an toàn hơn hẳn.',
        ],
        principle:
          'Mỗi lần giữ nửa côn + mớm ga là một lần đĩa côn cọ xát sinh nhiệt. Kẹt xe thông minh = **chậm đều bằng garanti với chân côn thả hết**, không phải liên tục nhích – giật – phanh.',
        whenToApply:
          'Giờ cao điểm nội đô, cầu vượt ùn tắc, đường dẫn trạm thu phí và đoạn kẹt xe trên dốc.',
        driverViewpoint:
          'Nhìn xa trước 3–4 xe để dự đoán lúc dòng xe thực sự bắt đầu di chuyển thay vì nhìn mỗi đèn phanh xe ngay trước.',
        observationGuide:
          'Để ý xe máy ở sát 2 góc cản trước — đừng vội nhấn ga tiến khi đầu xe máy còn đang chéo qua trước cản xe bạn.',
        realExample:
          'Trên cầu vượt giờ tan tầm kẹt dài 1 km, tài xế mới rà nửa côn giữ xe trôi liên tục 20 phút dẫn tới mùi khét bốc lên và chân trái mỏi run. Đổi sang phương pháp “đợi trống 1 thân xe → số 1 thả hết côn lăn garanti → dừng là về N kéo phanh tay”, hoàn toàn êm và nhẹ nhàng.',
        figureIds: ['fig-1-pedals', 'fig-5-front-car'],
        steps: [
          'Giữ tốc độ chậm bằng số 1 (hoặc số 2 nếu dòng chạy đều ~15–20 km/h).',
          'Chờ xe trước tiến khoảng 1 thân xe rồi mới nhích lên mượt, cố gắng nhả hết chân côn càng sớm càng tốt.',
          'Khi dừng chờ trên 10–15 giây: về N, giữ phanh (hoặc phanh tay) và nhả hoàn toàn chân côn nghỉ.',
          'Giữ thẳng xe đúng làn; không cố chen ngang khi cả hai làn đều tắc cứng.',
        ],
        tips: [
          { text: 'Mỗi xe có tốc độ garanti số 1 khác nhau (thường khoảng 6–9 km/h trên đường bằng) — hãy làm quen tốc độ đó để bò êm không cần ga trong kẹt xe.', basis: 'vehicle-specific' },
          { text: 'Mùi khét hăng như cao su cháy giữa lúc kẹt xe trên dốc có thể là cháy đĩa côn do rà quá lâu — cần chuyển về phanh chân/phanh tay ngay lập tức.', basis: 'physics' },
        ],
        neverDo: [
          'Không dùng côn nửa chừng + ga nhẹ để giữ xe đứng yên trên dốc khi kẹt xe.',
          'Không cố đánh lái đảo làn liên tục trong dòng xe máy ken đặc.',
          'Không để chân trái tì hờ lên bàn đạp côn suốt giờ cao điểm.',
        ],
        practiceExercise:
          'Thực hành bài “bò chậm không ga” trên sân bằng phẳng: nhích số 1, thả hết côn cho xe lăn ở garanti 30 m rồi dừng hẳn về N kéo phanh tay, lặp lại 10 lần không mỏi chân.',
        recommendedReps: '10 chu kỳ sân tập + 1 buổi kẹt xe nhẹ có giáo viên.',
        mistakes: [
          { mistake: 'Cố giữ xe đứng sát 30 cm sau xe trước nên phải nhả/đạp côn liên tục', cause: 'Lo xe máy chen vào khoảng trống.', fix: 'Chừa khoảng đệm hợp lý (1,5–2 m khi dừng, mở dần khi chạy) an toàn hơn và giữ côn bền hơn nhiều.' },
        ],
        memoryTip: '“Trống 1 thân xe mới lăn · Lăn rồi nhả hết côn · Dừng lâu về N nghỉ chân”.',
        passCriteria: [
          'Di chuyển mượt trong dòng xe chậm mà không giữ nửa côn kéo dài quá 3 giây mỗi nhịp khởi hành.',
          'Giữ bình tĩnh không đảo làn chen ép xe máy.',
        ],
        quiz: [
          {
            id: 'qd4-1',
            category: 'Kỹ thuật',
            question: 'Trong tình trạng kẹt xe kéo dài trên dốc cầu, thao tác nào gây hại và nhanh cháy lá côn nhất?',
            options: [
              'Về số N và giữ phanh tay chờ xe trước đi đủ xa mới đề-pa',
              'Cứ giữ số 1 rồi đạp nửa côn + mớm ga giữ xe đứng yên tại chỗ hàng phút',
              'Tăng khoảng cách đệm an toàn',
              'Nhả hết côn cho xe lăn chậm khi đường thoáng phía trước',
            ],
            correctIndex: 1,
            explanation: 'Giữ nửa côn kèm ga giữ xe trên dốc làm hai mặt ma sát cọ trượt liên tục sinh nhiệt cực lớn và cháy côn.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương D4',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại chiến thuật giữ khoảng cách đệm khi kẹt xe.'],
      questions: [
        {
          id: 'ctd4-1',
          category: 'Kỹ thuật',
          question: 'Khi dòng xe kẹt cứng phải dừng yên khoảng 30 giây trên đường bằng, thao tác nào giúp bảo vệ chân trái và ly hợp?',
          options: ['Giữ chặt côn số 1', 'Về số N, giữ phanh/phanh tay và nhả hẳn chân côn', 'Rà nửa côn giữ xe', 'Tắt máy ngay lập tức'],
          correctIndex: 1,
          explanation: 'Về N và nhả hoàn toàn chân côn tránh mỏi run chân và giảm mài mòn vòng bi tê.',
        },
        {
          id: 'ctd4-2',
          category: 'Tình huống',
          question: 'Khi đang kẹt xe đứng yên cả hai làn, việc liên tục đánh lái chen sang làn bên cạnh có nên không?',
          options: ['Nên để nhanh hơn', 'Không nên — dễ va quẹt gương/xe máy và càng làm ùn tắc hơn', 'Chỉ cần bấm còi liên tục là được', 'Cứ chen lên vỉa hè'],
          correctIndex: 1,
          explanation: 'Giữ thẳng xe đúng làn trong ùn tắc luôn an toàn và văn minh nhất.',
        },
      ],
    },
  },
  {
    id: 'ch-d5',
    number: 36,
    displayNumber: 'D5',
    partCode: 'D',
    title: 'Đường hẹp và không gian hạn chế',
    shortTitle: 'Đường hẹp & người phụ',
    group: 'Phần D · Đô thị VN',
    recommendedWeek: 'Tuần 8–9',
    summary:
      'Quy tắc qua đường có xe đỗ hai bên, cổng nhà, ngõ cụt, tường sát hai bên, cầu hẹp, lùi vào nhà, quay đầu trong ngõ và kỹ thuật sử dụng người hỗ trợ bên ngoài đúng tín hiệu an toàn.',
    objectives: [
      'Phối hợp an toàn với người hỗ trợ bên ngoài bằng quy ước tay rõ ràng.',
      'Chủ động dừng lại quan sát thay vì cố đi qua khoảng trống không chắc chắn.',
    ],
    lessons: [
      {
        id: 'd5-1',
        number: 'D5.1',
        title: 'Quy ước tín hiệu người hỗ trợ & xử lý khi không đủ khoảng trống',
        basis: 'experience',
        objectives: [
          'Thiết lập bộ 4 tín hiệu tay thống nhất (Trái · Phải · Chậm · Dừng) trước khi lùi/vào cổng hẹp.',
          'Loại bỏ tuyệt đối rủi ro người phụ đứng kẹp giữa xe với tường.',
        ],
        knowledge: [
          '**Quy tắc người phụ an toàn**: Trước khi lăn bánh vào ngõ hẹp/cổng hẹp, hãy hạ kính cửa lái, tắt nhạc/radio và thống nhất trước với người phụ 4 ký hiệu: **(1) Giơ bàn tay mở thẳng đứng / vỗ mạnh = DỪNG NGAY**; **(2) Vẫy đều chậm = ĐI TIẾP THẬT CHẬM**; **(3) Chỉ tay hướng nào = XOAY LÁI ĐỂ ĐUÔI/MŨI XE ĐI HƯỚNG ĐÓ**; **(4) Hai bàn tay khép gần = SẮP CHẠM**. Nếu mất tầm nhìn thấy người phụ trong gương hoặc cửa kính, **DỪNG HẲN NGAY LẬP TỨC**.',
          '**Vị trí đứng BẮT BUỘC của người phụ**: đứng chếch bên hông trước/sau NGOÀI quỹ đạo lăn của xe, luôn nằm trong tầm mắt/gương của người lái. **TUYỆT ĐỐI KHÔNG** đứng sát giữa đuôi xe và bức tường, trước đầu xe khi xe đang lên dốc hoặc ngồi xổm ngay sát lốp sau.',
          '**Khi không đủ khoảng trống**: đừng cố ép xe qua ngõ cụt hoặc cổng hẹp nếu còn nghi ngờ cạ thân/gương. Lựa chọn thông minh nhất là **dừng lại, xuống xe tự đo mắt bằng bước chân/gang tay**, hoặc lùi ra đường rộng đỗ gọn rồi đi bộ vào.',
        ],
        principle:
          'Không bao giờ được phép xấu hổ vì dừng lại quan sát hoặc lùi chậm nhiều nhịp. Một vết xước sơn hay va chạm trụ cổng luôn đắt hơn nhiều so với 1 phút xuống xe kiểm tra.',
        whenToApply:
          'Ngõ nhỏ dưới 2,6 m, cổng nhà có trụ bê tông, đường có tường sát hai bên, cầu nhỏ, bãi đỗ chật.',
        driverViewpoint:
          'Mắt quét liên tục 2 gương ngoài (đối chiếu độ hở với tường/trụ) và vị trí người phụ.',
        observationGuide:
          'Luôn kiểm tra đồng thời 2 phía trên/dưới (mái cổng thấp, ban công nhô, bậc thềm thấp, nắp cống) chứ không chỉ ngang tầm gương.',
        realExample:
          'Lùi vào hẻm chữ L tối có 2 trụ cổng hẹp, người lái hạ kính, thống nhất tín hiệu tay với người nhà đứng chếch bên hông trái nhìn được cả 2 góc cản. Xe lùi vào gọn trong 2 nhịp không cạ một vết.',
        figureIds: ['fig-5-narrow-gap', 'fig-5-gate-entry'],
        steps: [
          'Dừng hẳn trước khi vào ngõ/cổng hẹp, hạ kính lái và tắt nhạc để nghe tiếng nhắc.',
          'Thống nhất rõ tín hiệu tay và xác nhận người phụ đứng ngoài vùng kẹp xe.',
          'Đi số 1 hoặc R ở tốc độ đi bộ (≤5 km/h), sẵn sàng đạp phanh dừng bất cứ khi nào.',
          'Nếu nghe tiếng lạ hoặc mất tầm nhìn người phụ: đạp phanh DỪNG NGAY.',
        ],
        tips: [
          { text: 'Mỗi lần đi qua chỗ hẹp có trụ cổng hoặc bậc tam cấp, hãy hạ kính nghe âm thanh mặt đất — nếu lốp chạm nhẹ gờ hoặc có tiếng cảnh báo sẽ nhận ra sớm hơn.', basis: 'experience' },
          { text: 'Cần để ý cả chướng ngại ở tầm cao như mái tôn nhô, dây điện thấp hoặc cành cây khi chạy vào hẻm dân cư.', basis: 'physics' },
        ],
        neverDo: [
          'Không để người hỗ trợ đứng kẹp trực tiếp giữa đuôi/mũi xe và bức tường cứng.',
          'Không tiếp tục lùi khi không còn nhìn thấy người hỗ trợ qua gương hay kính lái.',
          'Không bật nhạc lớn, đóng kín kính khi đang cần giao tiếp với người xi-nhan ngoài xe.',
        ],
        practiceExercise:
          'Tập bài phối hợp cặp đôi (1 lái – 1 người phụ) lùi qua khe cổng cọc mềm hẹp bằng tín hiệu tay không lời nói to.',
        recommendedReps: '4 lượt phối hợp ăn ý cùng người phụ/giáo viên.',
        mistakes: [
          { mistake: 'Người phụ đứng ngay sau cốp xe rồi hô “tới/lùi” không rõ trái phải', cause: 'Thiếu thống nhất trước.', fix: 'Luôn đứng chếch bên hông ngoài quỹ đạo và chỉ tay dứt khoát hướng cần đưa xe tới.' },
        ],
        memoryTip: '“Hạ kính · Tắt nhạc · Thống nhất tay · Mất người phụ là dừng ngay”.',
        passCriteria: [
          'Thuộc và thực hiện đúng bộ quy ước an toàn với người hỗ trợ.',
          'Chủ động dừng xuống xem khi không chắc khoảng hở.',
        ],
        quiz: [
          {
            id: 'qd5-1',
            category: 'Tình huống',
            isCritical: true,
            question: 'Đang lùi chậm vào ngõ hẹp có người nhà xi-nhan phía sau, bất ngờ bạn không còn nhìn thấy người đó trong gương hoặc kính lái — phải làm gì?',
            options: [
              'Cứ tiếp tục lùi chậm cho tới khi nghe tiếng họ gọi',
              'Đạp phanh DỪNG HẲN ngay lập tức cho tới khi nhìn thấy lại họ ở vị trí an toàn',
              'Bấm còi liên tục rồi lùi tiếp',
              'Đạp ga nhanh qua luôn',
            ],
            correctIndex: 1,
            explanation: 'Mất tầm nhìn người phụ có thể họ đã bước vào điểm mù sát đuôi xe — dừng ngay lập tức để ngăn tai nạn.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương D5',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Ôn lại bài D5.1 về vị trí đứng an toàn của người phụ.'],
      questions: [
        {
          id: 'ctd5-1',
          category: 'Tình huống',
          question: 'Khi tiến vào một con ngõ hẹp dưới mái tôn thấp, ngoài khoảng hở hai bên gương cần kiểm tra thêm điều gì?',
          options: ['Chỉ cần nhìn bánh trước', 'Chiều cao vật cản phía trên (mái tôn, dây điện thấp, ban công) và bậc đá sát đất', 'Không cần kiểm tra gì', 'Chỉ cần nhìn gương giữa'],
          correctIndex: 1,
          explanation: 'Nhiều ngõ nhỏ Việt Nam có mái hiên, biển quảng cáo hoặc dây cáp sà thấp gây va quẹt nóc/gương.',
        },
        {
          id: 'ctd5-2',
          category: 'Kỹ thuật',
          question: 'Trước khi vào ngõ cực hẹp có người xi-nhan bên ngoài, việc nào nên làm đầu tiên?',
          options: ['Đóng kín kính bật nhạc lớn cho đỡ hồi hộp', 'Hạ kính lái, tắt nhạc và thống nhất rõ ký hiệu tay với người hỗ trợ', 'Tăng ga thật nhanh cho đỡ mất đà', 'Cụp sẵn cả hai gương trước khi rẽ'],
          correctIndex: 1,
          explanation: 'Hạ kính và tắt nhạc giúp nghe rõ cảnh báo bất thường và phối hợp chính xác với người xi-nhan.',
        },
      ],
    },
  },
];
