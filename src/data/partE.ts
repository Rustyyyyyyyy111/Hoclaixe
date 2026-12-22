import { Chapter } from '../types/textbook';

export const PART_E_CHAPTERS: Chapter[] = [
  {
    id: 'ch-e1',
    number: 37,
    displayNumber: 'E1',
    partCode: 'E',
    title: 'Khởi hành ngang dốc',
    shortTitle: 'Khởi hành ngang dốc',
    group: 'Phần E · Đèo dốc',
    recommendedWeek: 'Tuần 10 (Đèo dốc)',
    summary:
      'Làm chủ điểm bắt côn trên dốc, sử dụng phanh tay đúng trình tự, phối hợp côn–ga chống tụt dốc và ga quá mức, xử lý khi có xe bám sát sau đuôi và phân biệt xe có/không có hỗ trợ khởi hành ngang dốc (HSA).',
    objectives: [
      'Khởi hành ngang dốc mượt bằng phanh tay không tụt lùi, không tắt máy và không rú ga cháy côn.',
      'Chủ động xử lý tình huống phải dừng lại giữa chừng khi đang lên dốc có xe khác phía sau.',
    ],
    lessons: [
      {
        id: 'e1-1',
        number: 'E1.1',
        title: 'Quy trình khởi hành ngang dốc bằng phanh tay và xử lý khi có xe sau',
        basis: 'physics',
        objectives: [
          'Dùng phanh tay giữ xe đứng yên hoàn toàn để tách bạch việc tìm điểm bắt côn và nhả phanh.',
          'Tránh hai lỗi nguy hiểm: nhả phanh tay quá sớm (tụt dốc) và giữ côn quá lâu kèm ga to (cháy côn).',
        ],
        knowledge: [
          'Khi xe dừng trên dốc lên, trọng lực luôn kéo xe trôi ngược về sau. Vì vậy nguyên tắc vật lý cốt lõi là **lực kéo truyền từ động cơ qua ly hợp phải cân bằng và lớn hơn lực kéo ngược của trọng lực trước khi nhả phanh hoàn toàn**.',
          '**Dùng phanh tay** là phương pháp an toàn và ổn định nhất cho cả người mới lẫn tài xế lâu năm trên dốc cao hoặc khi có xe bám sát sau đuôi: phanh tay giữ cứng hai bánh sau, giúp chân phải rảnh để mớm ga ổn định (khoảng 1.500–2.000 vòng/phút tùy xe) trong lúc chân trái từ từ tìm điểm bắt côn (khi đầu xe hơi nhổm nhẹ, đuôi xe hơi xẹp xuống, tiếng máy trầm đi).',
          '**Phân biệt phanh tay truyền thống và hỗ trợ khởi hành ngang dốc (HSA)**: Xe đời mới có HSA tự giữ phanh chân thêm khoảng 1,5–2 giây sau khi bạn rời chân khỏi phanh chân — tạo cảm giác dễ hơn. Nhưng đa số xe tập lái và sedan số sàn đời cũ tại Việt Nam **không có HSA**, do đó tuyệt đối không ỷ lại vào tính năng điện tử mà phải thành thạo phanh tay cơ.',
          '**Khi có xe bám sát sau đuôi trên dốc**: càng phải bình tĩnh kéo chặt phanh tay, bật cảnh báo khẩn cấp nếu cần nhắc xe sau giữ khoảng cách, làm chậm và chắc từng nhịp. Tuyệt đối không nôn nóng buông phanh tay trước khi cảm nhận rõ xe đã có lực kéo bám.',
        ],
        principle:
          'Dùng phanh tay biến bài toán “3 chân trên 2 bàn đạp” thành chuỗi thao tác tuần tự có điểm dừng an toàn: Phanh tay giữ xe → Ga nhẹ → Côn chạm điểm bắt → Hạ phanh tay → Nhả hết côn.',
        whenToApply:
          'Mọi lần khởi hành trên dốc cầu, hầm gửi xe, dốc đèo, đường phố dốc bị kẹt xe hoặc dừng đèn đỏ trên dốc.',
        driverViewpoint:
          'Ngồi đúng tầm mắt nhìn thẳng về phía trước (Loại A), liếc gương chiếu hậu trong để ước lượng khoảng cách xe phía sau; không cúi xuống nhìn phanh tay.',
        observationGuide:
          'Nghe tiếng máy đổi trầm, nhìn kim vòng tua hơi hạ nhẹ (tầm 200–300 rpm), cảm nhận thân xe hơi nhổm đầu lên là xe đã bắt lực kéo.',
        realExample:
          'Tại dốc hầm trung tâm thương mại kẹt xe, xe sau bám cách chỉ chưa đầy 1 m. Dùng phanh tay giữ xe, mớm nhẹ ga giữ tua ~1.600 rpm, nhả côn tới khi đuôi xe hơi nhún rồi mới hạ phanh tay giúp xe tiến thẳng êm ái, không lùi dù chỉ 1 cm.',
        figureIds: ['fig-13-hill', 'fig-1-shifter'],
        steps: [
          'Giữ phanh chân, đạp hết côn, kéo chặt phanh tay hết cỡ cho xe đứng yên (đèn đỏ (!) sáng rõ).',
          'Về số 1 (kiểm tra chắc chắn không phải số 3), nhả chân phanh chuyển sang mớm nhẹ ga khoảng 1.500–2.000 rpm tùy tải và độ dốc.',
          'Giữ nguyên ga đó, từ từ nhả chân côn đến đúng điểm bắt (thấy đầu xe hơi nhổm nhẹ, tiếng máy trầm đi, vòng tua hơi tụt).',
          'Giữ nguyên vị trí chân côn ở điểm bắt, bấm nút và hạ dứt khoát phanh tay xuống hết hành trình.',
          'Khi xe bắt đầu lăn bánh ổn định lên dốc khoảng 1–2 thân xe, tiếp tục mớm ga nhẹ và nhả nốt phần côn còn lại.',
          'Nếu bị tụt hoặc có nguy cơ chết máy giữa dốc: lập tức đạp hết côn + đạp phanh chân + kéo lại phanh tay rồi làm lại bình tĩnh từ bước 1.',
        ],
        tips: [
          { text: 'Mớm ga trên dốc cao cần lớn hơn đường bằng một chút, nhưng không đạp rú trên 3.000 rpm rồi rà côn kéo dài gây mùi khét và mòn lá côn.', basis: 'physics' },
          { text: 'Khi dừng chờ lâu trên dốc, kéo phanh tay và về N cho chân trái nghỉ — chỉ vào số 1 và tìm điểm bắt trước khi xe phía trước bắt đầu di chuyển.', basis: 'experience' },
          { text: 'Vị trí điểm bắt côn và độ dốc khác nhau ở từng xe; xe chở đủ 4–5 người kèm điều hòa bật cần mớm ga sớm hơn xe đi một mình.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'Không giữ xe đứng yên trên dốc bằng cách rà nửa côn + ga (cháy lá côn rất nhanh).',
          'Không hạ phanh tay khi chưa cảm nhận được lực kéo bắt côn ở thân xe.',
          'Không hoảng loạn buông chân côn phựt ra khiến xe tắt máy trôi ngược vào xe sau.',
          'Không mặc định mọi xe số sàn đều có HSA giữ phanh tự động.',
        ],
        practiceExercise:
          'Trên dốc cầu sân tập kín cùng giáo viên: thực hiện 10 lần dừng – khởi hành ngang dốc bằng phanh tay (5 lần không tải, 5 lần giả định dừng cách vạch 20 cm).',
        recommendedReps: '15–20 lần cho đến khi 10 lần liên tiếp không tụt lùi và không tắt máy.',
        mistakes: [
          { mistake: 'Nhả phanh tay trước khi côn tới điểm bắt khiến xe tụt dốc', cause: 'Nôn nóng hoặc chưa phân biệt được cảm giác máy chùng xuống.', fix: 'Luôn chờ đủ 3 tín hiệu (máy trầm, vòng tua hơi hạ, đầu xe nhổm nhẹ) rồi mới bấm hạ phanh tay.' },
          { mistake: 'Xe tắt máy dù đã nhả côn đúng điểm', cause: 'Mớm ga quá yếu hoặc nhả tiếp côn quá nhanh sau khi hạ phanh tay.', fix: 'Giữ ga ổn định hơn một chút và giữ yên mũi chân côn thêm 1 giây sau khi xe bắt đầu lăn bánh.' },
          { mistake: 'Ngửi thấy mùi khét từ khoang máy', cause: 'Rà côn kèm ga to quá lâu trên dốc.', fix: 'Dừng lại vào N nghỉ, hạ nhiệt và không rà côn thay phanh.' },
        ],
        memoryTip: '“Kéo tay – Vào 1 – Ga nhẹ – Tìm rung – Hạ tay – Lăn đều”.',
        passCriteria: [
          'Khởi hành ngang dốc không tụt quá 5 cm, không chết máy, không rú ga quá 2.500 rpm.',
          'Giữ được bình tĩnh khi phải dừng lại giữa dốc và thực hiện lại đúng quy trình.',
        ],
        safetyNote: 'Chỉ tập dừng và khởi hành dốc có độ dốc cao trong sân tập kín hoặc dốc vắng có giáo viên kiểm soát.',
        quiz: [
          {
            id: 'qe1-1',
            category: 'Kỹ thuật',
            isCritical: true,
            question: 'Trong quy trình khởi hành ngang dốc bằng phanh tay, bạn chỉ nên hạ phanh tay ở thời điểm nào?',
            options: ['Ngay sau khi vào số 1 dù chưa nhả côn', 'Khi đã mớm ga nhẹ và cảm nhận rõ xe chạm điểm bắt côn (máy trầm, đầu xe hơi nhổm)', 'Sau khi đạp hết ga lên 4.000 rpm', 'Hạ phanh tay trước rồi mới đạp phanh chân'],
            correctIndex: 1,
            explanation: 'Phải có lực kéo giữ xe trước khi thả phanh tay; nếu hạ sớm xe sẽ lập tức tụt lùi.',
          },
          {
            id: 'qe1-2',
            category: 'Tình huống',
            question: 'Nếu xe có nguy cơ chết máy hoặc hơi tụt khi vừa bắt đầu khởi hành ngang dốc, thao tác đúng nhất là gì?',
            options: ['Cố giữ ga thật to cho xe vọt lên', 'Lập tức đạp hết côn, đạp phanh chân và kéo lại phanh tay để làm lại bình tĩnh', 'Xoay vô lăng sang lề đường', 'Đẩy về số 2'],
            correctIndex: 1,
            explanation: 'Khóa lại trạng thái an toàn trước, sau đó mới thực hiện lại trình tự sẽ tránh được va chạm với xe sau.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương E1',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu trước khi thực hành đường đèo hoặc hầm dốc đông xe.',
      remediationList: ['Luyện lại cảm nhận điểm bắt côn với phanh tay trên dốc sân tập.'],
      questions: [
        {
          id: 'cte1-1',
          category: 'Kỹ thuật',
          question: 'Dừng chờ đèn đỏ kéo dài 40 giây trên dốc cầu bằng cách rà nửa côn + mớm ga giữ xe đứng yên gây hậu quả gì?',
          options: ['Tiết kiệm xăng hơn', 'Làm nóng, mòn nhanh và cháy bộ ly hợp', 'Giúp động cơ bền hơn', 'Không ảnh hưởng gì'],
          correctIndex: 1,
          explanation: 'Đĩa côn phải trượt ma sát liên tục với lực cản lớn sẽ sinh nhiệt cao và cháy lá côn nhanh chóng.',
        },
        {
          id: 'cte1-2',
          category: 'Tình huống',
          question: 'Vì sao không nên ỷ lại vào hệ thống hỗ trợ khởi hành ngang dốc (HSA) khi học lái xe số sàn?',
          options: ['Vì HSA làm hỏng phanh tay', 'Vì nhiều xe số sàn đời cũ không có HSA và người lái phải tự chủ động bằng phanh tay', 'Vì HSA chỉ dùng cho số lùi', 'Vì HSA bị cấm ở Việt Nam'],
          correctIndex: 1,
          explanation: 'Kỹ năng phanh tay cơ khí dùng được trên mọi xe số sàn kể cả khi chở nặng trên dốc cao.',
        },
      ],
    },
  },
  {
    id: 'ch-e2',
    number: 38,
    displayNumber: 'E2',
    partCode: 'E',
    title: 'Kỹ thuật lên dốc',
    shortTitle: 'Lên dốc',
    group: 'Phần E · Đèo dốc',
    recommendedWeek: 'Tuần 10 (Đèo dốc)',
    summary:
      'Chọn đúng số trước khi vào dốc, đọc vòng tua máy để về số kịp lúc trước khi hụt đà, xử lý xe trước chạy chậm, tránh xe ngược chiều trên dốc hẹp và giữ nhiệt động cơ trên dốc dài.',
    objectives: [
      'Chọn cấp số đủ mô-men xoắn ngay từ chân dốc thay vì chờ xe ì mới cuống cuồng về số.',
      'Giữ được tốc độ ổn định khi gặp xe tải/khách đi chậm phía trước hoặc khi lên dốc dài.',
    ],
    lessons: [
      {
        id: 'e2-1',
        number: 'E2.1',
        title: 'Chọn số, về số khi mất đà và giữ an toàn trên dốc dài',
        basis: 'physics',
        objectives: [
          'Nhận biết sớm dấu hiệu động cơ đang “gồng” (số cao, vòng tua tụt, chân ga sâu nhưng xe không tăng tốc).',
          'Về số nhanh, dứt khoát mà không làm xe mất hết đà giữa dốc.',
        ],
        knowledge: [
          'Khi lên dốc, động cơ vừa phải thắng lực cản lăn và gió, vừa phải kéo cả khối lượng xe ngược chiều trọng lực. Vì vậy **số thấp hơn (số 2 hoặc số 3) giúp động cơ hoạt động trong vùng vòng tua khỏe hơn**, phản hồi ga tốt và ít bị quá tải hơn so với ép số 4–5.',
          '**Dấu hiệu phải về số sớm**: bạn đạp sâu ga nhưng tốc độ vẫn tụt dần, vòng tua rơi dưới khoảng 1.600–1.800 rpm (tùy dòng xe), tiếng máy nghe ồm rung gằn. Nếu chờ đến khi xe gần chết máy mới về số, xe sẽ mất sạch đà ngay khi bạn đạp côn.',
          '**Xe trước chạy chậm trên dốc**: giữ khoảng cách rộng hơn đường bằng (vì nếu xe trước tụt dốc hoặc tắt máy bạn còn khoảng trống để dừng hoặc tránh). Tuyệt đối không vượt xe ở đỉnh dốc hoặc khúc cua khuất tầm nhìn (Khoản 6 Điều 14 Luật TTATGTĐB 36/2024/QH15).',
          '**Dốc dài & tải nặng**: theo dõi kim nhiệt độ nước làm mát trên bảng đồng hồ; nếu nhiệt tăng bất thường vượt mức giữa hướng tới vạch đỏ, tìm vị trí phẳng rộng an toàn bên phải tấp vào dừng nghỉ, tắt điều hòa nhưng đừng tắt máy đột ngột nếu quạt làm mát đang chạy mạnh (tuyệt đối không mở nắp két nước).',
        ],
        principle:
          'Lên dốc cần mô-men xoắn ở số thấp vừa đủ — về số sớm khi xe còn đà nhẹ nhàng và an toàn hơn nhiều so với ép ga ở số cao.',
        whenToApply:
          'Dốc cầu vượt dài, dốc đèo miền núi, đường liên tỉnh nhiều con dốc nối tiếp nhau.',
        driverViewpoint:
          'Tầm mắt nhìn xa lên phía đỉnh dốc và đoạn đường ngay sau xe trước (Loại A), liếc nhanh kim vòng tua và kim nhiệt độ động cơ.',
        observationGuide:
          'Quan sát biển báo độ dốc (%), xe tải nặng có dấu hiệu rùa bò hoặc khói đen xả ra (báo hiệu sắp tụt tốc), mép đường phải và gương chiếu hậu.',
        realExample:
          'Lên dốc đèo dài 4 người trên xe sedan 1.5L: đi số 4 nhưng ga sâu xe vẫn lịm dần từ 50 về 40 km/h. Chủ động về số 3 sớm ở mức 42 km/h giúp vòng tua lên vùng khỏe (~2.600 rpm), xe leo êm và không rung máy.',
        figureIds: ['fig-5-pov-straight'],
        steps: [
          'Nhìn trước chân dốc và biển báo độ dốc; chủ động chọn số thấp phù hợp (số 2 hoặc 3 với dốc vừa/dài) trước khi xe vào phần dốc đứng.',
          'Giữ chân ga đều, giữ vòng tua trong vùng máy khỏe (thường ~2.200–3.200 rpm tùy xe xăng phổ thông).',
          'Nếu xe phía trước chậm hoặc vòng tua tụt dần, dứt khoát đạp côn → về thấp 1 số → nhả côn êm kèm mớm ga nhẹ giữ đà.',
          'Nếu buộc phải dừng hẳn giữa dốc do kẹt xe hoặc xe ngược chiều trên dốc hẹp: giữ phanh chân, kéo phanh tay, về số 1 chờ thực hiện khởi hành ngang dốc (Bài E1).',
          'Trên dốc dài, liếc kim nhiệt độ nước làm mát mỗi vài phút.',
        ],
        tips: [
          { text: 'Khi chở đủ tải leo đèo gắt bằng xe dung tích nhỏ, có thể tạm tắt điều hòa để giải phóng thêm công suất máy và giảm nguy cơ nóng máy.', basis: 'experience' },
          { text: 'Đường hẹp có dốc: theo quy tắc giao thông thực tế và pháp luật, xe xuống dốc thường phải nhường đường cho xe lên dốc khi hai xe tránh nhau tại đoạn dốc hẹp (tuy nhiên vẫn phải chủ động quan sát vì xe tải nặng xuống dốc khó dừng).', basis: 'law' },
          { text: 'Dải vòng tua tối ưu khi leo dốc thay đổi theo động cơ xăng hay diesel và tỷ số truyền từng đời xe.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'Không ép ga kịch sàn ở số 4–5 khi máy đang gằn rung trên dốc cao.',
          'Không vượt xe tải, xe khách gần đỉnh dốc hoặc trong đoạn cua không nhìn thấy xe ngược chiều.',
          'Không bám sát đuôi xe tải nặng khi leo dốc (nguy cơ xe trước tụt dốc hoặc rơi vật liệu).',
        ],
        practiceExercise:
          'Cùng giáo viên chạy thực tế trên đoạn dốc cầu hoặc đường đèo nhỏ có lưu lượng thấp: luyện chủ động về số từ 4→3→2 trước khi xe mất đà.',
        recommendedReps: 'Lặp lại 5–10 con dốc thực tế có độ dốc tăng dần.',
        mistakes: [
          { mistake: 'Chờ xe tụt xuống gần 20 km/h mới từ số 4 về số 2', cause: 'Thiếu quan sát độ dốc phía trước và vòng tua máy.', fix: 'Nghe tiếng máy và nhìn độ dốc trước 50–100 m để về số sớm hơn một nhịp.' },
          { mistake: 'Bám sát đuôi xe trước chỉ 3–4 m khi leo dốc', cause: 'Sợ bị xe khác chèn vào.', fix: 'Xe trước chỉ cần nhầm côn tụt nhẹ là va chạm; luôn giữ ít nhất 2–3 thân xe trên dốc.' },
        ],
        memoryTip: '“Thấy dốc chọn số trước – Máy hơi ồm về ngay – Xa đuôi xe tải”.',
        passCriteria: [
          'Về số mượt khi leo dốc mà không làm xe giật mạnh hoặc chết máy.',
          'Giữ đúng khoảng cách an toàn sau xe tải và không lấn làn ở đỉnh dốc.',
        ],
        legalNote: 'Luật TTATGTĐB 36/2024/QH15, Khoản 6 Điều 14: Cấm vượt xe tại nơi đường hai chiều có đỉnh dốc tầm nhìn hạn chế.',
        quiz: [
          {
            id: 'qe2-1',
            category: 'Kỹ thuật',
            question: 'Khi đang leo dốc dài ở số 4 mà bạn đạp thêm ga nhưng tốc độ xe vẫn giảm dần và máy rung ồm, bạn nên làm gì?',
            options: ['Đạp kịch sàn ga giữ nguyên số 4', 'Chủ động về số 3 nhanh và dứt khoát trước khi xe mất hết đà', 'Đạp côn thả trôi lên dốc', 'Lên số 5 cho nhẹ máy'],
            correctIndex: 1,
            explanation: 'Về số thấp đưa động cơ về vùng mô-men xoắn khỏe hơn, tránh ép máy và mất đà đột ngột.',
          },
          {
            id: 'qe2-2',
            category: 'Luật giao thông',
            isCritical: true,
            question: 'Vì sao pháp luật cấm vượt xe gần đỉnh dốc trên đường hai chiều?',
            options: ['Vì làm mòn lốp nhanh', 'Vì tầm nhìn bị đỉnh dốc che khuất hoàn toàn, không thấy xe đi ngược chiều đang lao lên', 'Vì tốn xăng', 'Vì vạch sơn luôn màu xanh'],
            correctIndex: 1,
            explanation: 'Đối đầu ở đỉnh dốc là một trong những tình huống tai nạn nghiêm trọng nhất do tốc độ cộng dồn và không kịp phản xạ.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương E2',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại dấu hiệu nhận biết vòng tua máy khi leo dốc.'],
      questions: [
        {
          id: 'cte2-1',
          category: 'Tình huống',
          question: 'Khi leo dốc phía sau một xe tải nặng đang chạy chậm, bạn nên giữ vị trí thế nào?',
          options: ['Bám sát đuôi để sẵn sàng lách vượt ngay', 'Giữ khoảng cách rộng hơn đường bằng phòng xe trước tụt dốc/mất đà, chỉ vượt khi tầm nhìn thông thoáng hợp lệ', 'Bấm còi liên tục ép xe tải tránh', 'Đạp côn trượt theo sau'],
          correctIndex: 1,
          explanation: 'Khoảng đệm rộng cho bạn đủ thời gian và không gian xử lý khi xe nặng phía trước gặp sự cố.',
        },
        {
          id: 'cte2-2',
          category: 'Kỹ thuật',
          question: 'Trên dốc dài, nếu kim nhiệt độ nước làm mát tăng bất thường sát vùng đỏ, bạn cần làm gì?',
          options: ['Cố chạy hết dốc thật nhanh', 'Tìm bãi phẳng rộng an toàn bên phải dừng xe nghỉ và kiểm tra (không mở nắp két nước khi nóng)', 'Mở nắp két nước đổ nước lạnh ngay', 'Tắt máy giữa dốc đang chạy'],
          correctIndex: 1,
          explanation: 'Giữ an toàn giao thông trước, dừng nơi bằng phẳng cho hệ thống làm mát hạ nhiệt tự nhiên.',
        },
      ],
    },
  },
  {
    id: 'ch-e3',
    number: 39,
    displayNumber: 'E3',
    partCode: 'E',
    title: 'Xuống dốc & đổ đèo',
    shortTitle: 'Xuống dốc & đổ đèo',
    group: 'Phần E · Đèo dốc',
    recommendedWeek: 'Tuần 10 (Đèo dốc)',
    summary:
      'Kỹ thuật sống còn khi đổ đèo: chọn số thấp trước dốc, phối hợp phanh động cơ + phanh chân ngắt quãng, tuyệt đối cấm rà phanh/về N/tắt máy/đạp côn thả trôi, nhận biết quá nhiệt mất phanh và điểm dừng kiểm tra.',
    objectives: [
      'Luôn hãm tốc chủ yếu bằng số thấp (phanh động cơ) trước khi xe trôi nhanh.',
      'Nhận diện sớm dấu hiệu phanh quá nhiệt (mùi khét, chân phanh mềm/dài hành trình) và biết phương án xử lý khẩn cấp.',
    ],
    lessons: [
      {
        id: 'e3-1',
        number: 'E3.1',
        title: 'Phanh động cơ bằng số thấp và phòng ngừa mất phanh trên đèo',
        basis: 'physics',
        objectives: [
          'Hiểu rõ vì sao rà phanh chân liên tục làm sôi dầu phanh, cháy má phanh và gây mất phanh hoàn toàn.',
          'Biết cách dùng phanh chân ngắt quãng dứt khoát thay vì giữ lì chân phanh.',
        ],
        knowledge: [
          'Khi đổ đèo, trọng lực liên tục chuyển thế năng thành động năng đẩy xe lao nhanh hơn. Nếu bạn **về số N hoặc đạp giữ côn thả trôi**, động cơ tách khỏi bánh xe nên không còn lực hãm nào — toàn bộ năng lượng đó dồn vào má phanh và đĩa phanh.',
          'Khi **rà phanh chân liên tục**, nhiệt độ má phanh tăng vọt lên hàng trăm độ C gây **mất tác dụng ma sát (brake fade)** và làm **sôi dầu phanh** (tạo bọt khí trong đường ống, đạp phanh thấy mềm lún xuống sàn không còn lực hãm).',
          '**Nguyên tắc vàng “lên số nào, xuống số đó”** (tài xế kinh nghiệm thường dùng làm mốc tham khảo ban đầu, không cứng nhắc cho mọi tình huống): xe đi số 2 hoặc 3 khi lên thì cũng về số 2 hoặc 3 khi xuống — **nhưng phải về từ trước khi vào dốc** và quan trọng nhất là tốc độ xe được ghìm ổn định mà ít phải chạm phanh chân.',
          '**Phanh chân ngắt quãng đúng cách**: nếu dốc gắt làm vòng tua máy dâng lên cao và xe tăng tốc, đạp phanh chân dứt khoát trong vài giây để giảm tốc xuống dưới ngưỡng an toàn (~10–15 km/h), sau đó **nhả hẳn chân phanh** để đĩa phanh đón gió tản nhiệt trước khi lặp lại.',
          '**Dấu hiệu quá nhiệt phanh & điểm dừng kiểm tra**: ngửi thấy mùi khét nồng, thấy khói nhẹ ở hốc bánh, chân phanh dài hành trình hơn hoặc phải đạp mạnh hơn mới ăn → lập tức giảm tốc độ, tấp vào khu vực đỗ/dừng khẩn cấp bằng phẳng bên phải để phanh nguội tự nhiên (không dội nước lạnh lên đĩa phanh nóng vì có thể cong vênh/nứt đĩa).',
        ],
        principle:
          'Số thấp + phanh động cơ gánh phần lớn tải hãm tốc; phanh chân chỉ hỗ trợ ngắt quãng để giảm tốc rồi nhả ra tản nhiệt.',
        whenToApply:
          'Tất cả các con dốc dài, đèo núi, đường xuống hầm dốc dài hoặc dốc cầu dài nối tiếp.',
        driverViewpoint:
          'Nhìn xa trước mũi xe 2–3 khúc cua, chú ý biển báo độ dốc, hốc lánh nạn (đường cứu nạn) dọc đèo và khoảng trống phía sau qua gương trong.',
        observationGuide:
          'Quan sát đồng hồ vòng tua (không để máy quá vạch đỏ), biển cảnh báo “Đi số thấp”, vị trí đường lánh nạn và đèn phanh xe trước.',
        realExample:
          'Trên đèo dốc 8–10% dài vài cây số, xe đi số 4 rồi rà phanh liên tục chỉ sau 10 phút là có mùi khét nặng và phanh mềm dần. Xe chạy số 2 kết hợp đạp phanh dứt khoát 2–3 giây rồi nhả giúp đi hết đèo êm, đĩa phanh mát và vòng tua ổn định.',
        figureIds: ['fig-5-pov-straight'],
        steps: [
          'Trước khi xe bắt đầu lao xuống dốc (ở đỉnh dốc), giảm tốc bằng phanh chân và chủ động về số thấp (số 2 hoặc số 3 tùy độ dốc).',
          'Nhả hết chân côn và buông chân ga để lực hãm của động cơ tự ghìm tốc độ xe.',
          'Nếu xe vẫn tăng tốc nhanh hơn mức an toàn, đạp phanh chân dứt khoát một nhịp để giảm hẳn tốc độ (ví dụ giảm 10–15 km/h), sau đó nhả hẳn phanh chân.',
          'Nếu vẫn phải chạm phanh chân quá thường xuyên (mỗi vài giây), tranh thủ lúc tốc độ đang thấp đạp côn → về thấp thêm 1 số (ví dụ từ 3 xuống 2) rồi nhả côn dứt khoát (tránh trượt côn lâu).',
          'Trên đèo dài, chủ động dừng ở điểm đỗ rộng an toàn mỗi chặng dài nếu chở nặng để kiểm tra mùi khét/lốp và cho phanh nghỉ.',
        ],
        tips: [
          { text: 'Mốc “lên số nào, xuống số đó” là kinh nghiệm tham khảo rất hữu ích nhưng hãy ưu tiên nguyên tắc thật: xe tự ghìm tốc được mà ít phải rà phanh là đúng số.', basis: 'experience' },
          { text: 'Cấm tuyệt đối về N hoặc tắt máy khi xe đang trôi dốc: tắt máy làm mất trợ lực phanh và trợ lực lái, thậm chí khóa cổ vô lăng cực kỳ nguy hiểm.', basis: 'physics' },
          { text: 'Một số xe đời mới có tính năng phanh hỗ trợ đổ đèo hoặc tỷ số truyền số 2 rất dài — luôn lắng nghe vòng tua và kiểm tra phản hồi phanh thực tế của chính xe mình.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'TUYỆT ĐỐI KHÔNG rà nhẹ chân phanh liên tục suốt đoạn đèo dài.',
          'TUYỆT ĐỐI KHÔNG về số N (mo) để “tiết kiệm xăng” khi xuống dốc.',
          'TUYỆT ĐỐI KHÔNG đạp giữ chân côn suốt đoạn dốc.',
          'TUYỆT ĐỐI KHÔNG tắt máy khi xe đang lăn bánh xuống dốc.',
          'Không tạt nước lạnh vào đĩa phanh/tang trống đang bốc khói nóng.',
        ],
        practiceExercise:
          'Cùng giáo viên thực hành xuống một con dốc an toàn ở số 2: bỏ hoàn toàn chân ga và chân phanh trong vài chục mét để cảm nhận rõ lực ghìm của động cơ, sau đó tập nhịp đạp phanh giảm tốc dứt khoát rồi nhả.',
        recommendedReps: 'Luyện tập thuần thục với giáo viên trên đèo thấp trước khi tự đi đèo cao.',
        mistakes: [
          { mistake: 'Chờ xe lao lên 60–70 km/h trên dốc đứng rồi mới cố ép về số 2', cause: 'Chọn sai số từ đỉnh dốc.', fix: 'Luôn giảm tốc bằng phanh chân về ngưỡng thấp trước khi về số thấp; ép số 2 ở tốc độ cao dễ phá hộp số/động cơ và khóa bánh.' },
          { mistake: 'Bị xe phía sau hối nên tăng tốc đổ đèo nhanh theo áp lực', cause: 'Tâm lý ngại bị bấm còi.', fix: 'Chủ động ép sát phải ở nơi rộng, bật xi nhan phải nhường xe quen đường vượt qua an toàn.' },
        ],
        memoryTip: '“Về số TRƯỚC dốc – Phanh ngắt quãng – Cấm mo, cấm côn, cấm rà phanh”.',
        passCriteria: [
          'Giải thích đúng cơ chế sôi dầu phanh và mất phanh do rà phanh liên tục.',
          'Xuống dốc ổn định bằng phanh động cơ, chỉ dùng phanh chân ngắn và dứt khoát.',
        ],
        safetyNote: 'Không tự đi đèo núi cao hiểm trở khi mới học lái; hãy có tài xế giàu kinh nghiệm hoặc giáo viên ngồi ghế phụ trong những chuyến đầu.',
        quiz: [
          {
            id: 'qe3-1',
            category: 'Kỹ thuật',
            isCritical: true,
            question: 'Hành vi nào sau đây gây nguy cơ mất phanh cao nhất khi đổ đèo dài?',
            options: ['Chủ động về số 2 từ đỉnh dốc', 'Về số N (hoặc đạp giữ côn) và rà nhẹ chân phanh liên tục', 'Phanh chân dứt khoát giảm tốc rồi nhả', 'Dừng nghỉ kiểm tra ở bãi phẳng'],
            correctIndex: 1,
            explanation: 'Về N/đạp côn làm mất hoàn toàn phanh động cơ, buộc má phanh chịu 100% tải trọng sinh nhiệt cao dẫn tới sôi dầu phanh và mất phanh.',
          },
          {
            id: 'qe3-2',
            category: 'Tình huống',
            question: 'Khi đang đổ đèo bỗng ngửi thấy mùi khét nồng và cảm giác chân phanh hơi mềm, dài hành trình hơn, bạn phải làm gì?',
            options: ['Chạy nhanh hơn cho gió thổi nguội', 'Chuyển số thấp hơn an toàn, giảm tốc từ từ và tấp vào điểm đỗ/hốc lánh nạn phẳng bên phải để phanh nguội tự nhiên', 'Đổ ngay nước đá vào mâm bánh xe', 'Tắt máy ngay khi đang chạy'],
            correctIndex: 1,
            explanation: 'Đó là dấu hiệu sớm phanh quá nhiệt. Dừng chờ nguội tự nhiên (không dội nước lạnh) để tránh mất phanh hoàn toàn.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương E3',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Bắt buộc đạt 2/2 câu vì đây là kỹ thuật sinh tử đường đèo.',
      remediationList: ['Đọc kỹ lại cơ chế phanh động cơ và các điều cấm tuyệt đối khi đổ đèo.'],
      questions: [
        {
          id: 'cte3-1',
          category: 'Kỹ thuật',
          isCritical: true,
          question: 'Vì sao tuyệt đối KHÔNG tắt máy khi xe đang trôi xuống dốc?',
          options: ['Vì tốn xăng hơn', 'Vì làm mất trợ lực phanh, mất trợ lực lái (vô lăng nặng cứng) và có nguy cơ khóa cổ lái', 'Vì đèn xi nhan không sáng', 'Vì điều hòa bị tắt'],
          correctIndex: 1,
          explanation: 'Mất trợ lực phanh và lái khi đang đổ dốc gần như chắc chắn dẫn đến mất kiểm soát.',
        },
        {
          id: 'cte3-2',
          category: 'Kỹ thuật',
          question: 'Cách dùng phanh chân đúng khi cần hỗ trợ phanh động cơ trên dốc dài là gì?',
          options: ['Đặt nhẹ chân lên phanh suốt cả đèo', 'Đạp phanh dứt khoát vài giây cho xe giảm hẳn tốc độ rồi nhả hẳn chân phanh để tản nhiệt', 'Kéo giật phanh tay ở 50 km/h', 'Đạp song song côn và phanh'],
          correctIndex: 1,
          explanation: 'Phanh ngắt quãng dứt khoát cho phép đĩa phanh có khoảng nghỉ để tỏa nhiệt ra không khí.',
        },
      ],
    },
  },
  {
    id: 'ch-e4',
    number: 40,
    displayNumber: 'E4',
    partCode: 'E',
    title: 'Cua đèo & đường quanh co',
    shortTitle: 'Cua đèo',
    group: 'Phần E · Đèo dốc',
    recommendedWeek: 'Tuần 10 (Đèo dốc)',
    summary:
      'Quy tắc vào cua đèo an toàn: giảm tốc và chọn số TRƯỚC cua, nhìn xa qua đỉnh cua, tuyệt đối không lấn làn cắt cua, tránh phanh/tăng ga gấp giữa cua và xử lý cua khuất gặp xe tải/xe khách.',
    objectives: [
      'Luôn giữ trọn phần đường bên phải của mình dù là cua trái hay cua phải trên đèo.',
      'Hoàn tất thao tác giảm tốc và sang số trước khi bắt đầu đánh lái vào cua.',
    ],
    lessons: [
      {
        id: 'e4-1',
        number: 'E4.1',
        title: 'Giảm tốc trước cua, giữ làn và phòng tránh xe ngược chiều lấn cua',
        basis: 'physics',
        objectives: [
          'Hiểu nguyên lý lực ly tâm và lý do không phanh/đánh lái/ga gấp ngay giữa khúc cua.',
          'Biết đọc gương cầu lồi đường đèo và đề phòng xe tải/khách phải mở rộng vòng cua.',
        ],
        knowledge: [
          'Khi xe vào cua, lực ly tâm có xu hướng đẩy thân xe văng ra phía ngoài đường cong. **Lốp xe chỉ có một lượng độ bám hữu hạn** — nếu bạn vừa đánh lái gắt vừa đạp phanh mạnh hoặc tăng ga đột ngột giữa cua, lốp vượt quá giới hạn bám gây trượt đầu (understeer) hoặc văng đuôi (oversteer).',
          '**Quy tắc vàng vào cua**: **Chậm trước cua → Đúng số trước cua → Vào cua êm đều → Thoát cua mới tăng ga nhẹ.** Tuyệt đối tránh sang số ngay giữa khúc cua tay áo vì khoảnh khắc cắt côn làm xe mất lực kéo cân bằng và khiến bạn lúng túng một tay.',
          '**Không cắt cua (lấn làn)**: Dù đường đèo trông rất vắng, bạn không bao giờ chắc chắn có xe máy hoặc xe khách đang lao tới phía sau vách đá khuất hay không. Luôn bám sát phần đường bên phải của mình, đặc biệt giảm tốc sâu hơn khi vào cua phải (sát taluy) hoặc cua trái (nguy cơ xe ngược chiều văng sang).',
          '**Đọc tín hiệu cua khuất & xe lớn**: nhìn **gương cầu lồi** gắn ở góc cua để phát hiện bóng xe ngược chiều; ban đêm chú ý ánh đèn pha hắt lên vách đá/tán cây trước khi thấy xe; trên cua tay áo hẹp, xe tải/xe khách dài buộc phải mở rộng vòng cua — hãy chủ động nhường sớm trước điểm cua thay vì cố chui vào sườn trong của họ.',
        ],
        principle:
          'Hoàn thành 100% việc giảm tốc và về số trên đoạn thẳng trước khúc cua; trong cua chỉ còn lái mượt và nhìn xa theo hướng thoát cua.',
        whenToApply:
          'Đường đèo dốc, cua tay áo, đường ven núi ven sông, đường nông thôn nhiều khúc quanh khuất tầm nhìn.',
        driverViewpoint:
          'Mắt hướng về phía xa theo đường cong của khúc cua (nơi bạn muốn xe đi tới), không nhìn chằm chằm vào rào chắn hay mép vực bên cạnh.',
        observationGuide:
          'Đọc biển báo hướng cua (nguy hiểm/gấp), gương cầu lồi, vạch tim đường (liền/đứt), vết dầu loang hoặc đá sạt lở sát mép đường.',
        realExample:
          'Gặp khúc cua trái tay áo bị vách đá che kín, nhìn gương cầu lồi thấy ánh đầu xe khách đang lao xuống nên chủ động giảm về 20 km/h và bám sát mép phải, tránh hoàn toàn tình huống đối đầu khi xe khách hơi chớm vạch giữa.',
        figureIds: ['fig-5-pov-straight', 'fig-5-mirror-left'],
        steps: [
          'Nhận diện sớm khúc cua qua biển báo, vạch đường và địa hình phía trước.',
          'Trên đoạn thẳng trước cua, rà phanh giảm tốc xuống mức an toàn (chậm hơn mức bạn nghĩ mình đi được) và về sẵn số thấp (thường số 2–3).',
          'Nhấp còi ngắn cảnh báo ban ngày (hoặc nháy nhẹ đèn ban đêm) trước các cua tay áo khuất tầm nhìn hoàn toàn.',
          'Đánh lái mượt theo đúng làn bên phải, mắt hướng xa về phía thoát cua.',
          'Khi vô lăng bắt đầu trả thẳng và tầm nhìn thoát cua thông thoáng, mới tăng ga nhẹ trở lại.',
        ],
        tips: [
          { text: 'Mắt nhìn vào đâu tay sẽ lái về đó — đừng dán mắt vào mép vực hay xe tải ngược chiều, hãy hướng tầm nhìn về làn đường trống phía trước của bạn.', basis: 'physics' },
          { text: 'Trên cua đèo hẹp có vách đá, buổi sáng sớm hoặc sau mưa có thể có đất đá sạt lở hoặc rêu trơn sát mép taluy dương — giữ biên độ an toàn hợp lý.', basis: 'experience' },
          { text: 'Cấm vượt xe trong đường cong có tầm nhìn hạn chế (Khoản 6 Điều 14 Luật TTATGTĐB 36/2024/QH15).', basis: 'law' },
        ],
        neverDo: [
          'Không lấn sang làn ngược chiều để “cắt góc cho êm”.',
          'Không phanh gấp hoặc sang số giữa lúc vô lăng đang đánh góc lớn.',
          'Không cố chui song song vào khe bên trong khi xe tải/xe khách đang mở rộng cua.',
          'Không dừng đỗ chụp ảnh ngay tại khúc cua khuất tầm nhìn.',
        ],
        practiceExercise:
          'Cùng giáo viên thực hành quy trình “Phanh thẳng – Về số thẳng – Vào cua êm – Nhìn xa” qua các đoạn đường cong an toàn ít xe.',
        recommendedReps: 'Luyện 10–15 khúc cua từ rộng đến hẹp trước khi tự đi đường đèo.',
        mistakes: [
          { mistake: 'Đang vào giữa cua mới thấy cua gắt hơn dự tính nên đạp cứng phanh', cause: 'Không giảm đủ tốc độ trước khi vào cua.', fix: 'Luôn giảm tốc dư ra khi chưa thấy rõ điểm thoát cua (“cua khuất thì chậm hơn một bậc”).' },
          { mistake: 'Vô thức đi lấn vạch vàng giữa đường khi ôm cua trái', cause: 'Ôm quá sát mép trong hoặc thiếu thói quen quan sát gương.', fix: 'Dùng mép vạch phải/cọc tiêu bên phải để giữ vững phần đường của mình.' },
        ],
        memoryTip: '“Chậm trước cua – Đúng số trước – Giữ làn phải – Mắt nhìn xa”.',
        passCriteria: [
          'Không cắt vạch tim đường khi vào cua trái hay cua phải.',
          'Hoàn tất giảm tốc và sang số trước khi bắt đầu đánh lái.',
        ],
        legalNote: 'Luật TTATGTĐB 36/2024/QH15, Khoản 6 Điều 14: Cấm vượt xe tại nơi đường cong có tầm nhìn hạn chế.',
        quiz: [
          {
            id: 'qe4-1',
            category: 'Kỹ thuật',
            question: 'Thời điểm nào là đúng nhất để giảm tốc và về số khi chuẩn bị vào khúc cua đèo gắt?',
            options: ['Khi đã đánh lái tới giữa khúc cua', 'Trên đoạn thẳng TRƯỚC khi bắt đầu đánh lái vào cua', 'Khi đang chuẩn bị thoát cua', 'Vừa đạp côn vừa đánh hết lái vào cua'],
            correctIndex: 1,
            explanation: 'Phanh và sang số khi xe đang thẳng giúp bảo toàn tối đa độ bám ngang của lốp trong cua.',
          },
          {
            id: 'qe4-2',
            category: 'Tình huống',
            isCritical: true,
            question: 'Gặp khúc cua tay áo khuất tầm nhìn có một xe khách dài đi ngược chiều chuẩn bị mở cua, bạn nên xử lý thế nào?',
            options: ['Giữ nguyên tốc độ chạy lấn lên giành đường trước', 'Giảm tốc sâu, giữ sát phần đường bên phải (hoặc dừng chờ ngắn ở vị trí rộng an toàn trước cua) để nhường xe lớn thoát cua', 'Nháy đèn pha liên tục và bấm còi kéo dài ép xe khách lùi', 'Rẽ sát vào sườn trong bên trái của xe khách'],
            correctIndex: 1,
            explanation: 'Xe dài có bán kính quay lớn và điểm mù rộng; nhường trước điểm cua đảm bảo an toàn cho cả hai xe.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương E4',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Ôn lại nguyên tắc nhìn xa và giữ làn trên đường cong.'],
      questions: [
        {
          id: 'cte4-1',
          category: 'Kỹ thuật',
          question: 'Khi vào cua trên đường đèo, mắt người lái nên tập trung nhìn vào đâu?',
          options: ['Nhìn chằm chằm xuống ngay trước mũi xe', 'Nhìn vào mép vực để tránh rơi', 'Nhìn xa về phía đường cong và hướng thoát cua trong làn đường của mình', 'Nhìn vào vô lăng'],
          correctIndex: 2,
          explanation: 'Nhìn xa giúp bạn ước lượng sớm độ cong và giữ vô lăng mượt theo đúng quỹ đạo làn đường.',
        },
        {
          id: 'cte4-2',
          category: 'Luật giao thông',
          question: 'Khi đi trên đường đèo ban ngày đến gần khúc cua tay áo khuất tầm nhìn, có nên lấn sang làn trái để cắt góc cho xe đỡ nghiêng không?',
          options: ['Có, nếu chưa thấy xe', 'Không, tuyệt đối giữ phần đường bên phải vì không thể biết có xe ngược chiều sau vách đá hay không', 'Chỉ cắt cua khi chạy nhanh', 'Chỉ cắt cua ở đường có vạch liền'],
          correctIndex: 1,
          explanation: 'Lấn làn ở cua khuất là nguyên nhân hàng đầu gây tai nạn đối đầu trên đèo.',
        },
      ],
    },
  },
];
