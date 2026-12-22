import { Chapter } from '../types/textbook';

export const PART_F_CHAPTERS: Chapter[] = [
  {
    id: 'ch-f1',
    number: 41,
    displayNumber: 'F1',
    partCode: 'F',
    title: 'Lái xe ban đêm',
    shortTitle: 'Lái xe ban đêm',
    group: 'Phần F · Đèn & Thời tiết',
    recommendedWeek: 'Tuần 11 (Đèn & Thời tiết)',
    summary:
      'Sử dụng đúng đèn chiếu gần/chiếu xa theo Điều 20 Luật TTATGTĐB 36/2024/QH15, xử lý khi bị pha ngược chiều làm lóa mắt, nhận diện người đi bộ/xe không đèn và kiểm soát tốc độ phù hợp tầm chiếu sáng.',
    objectives: [
      'Tuân thủ đúng khung giờ bật đèn (18h–06h) và quy tắc chuyển từ đèn pha sang đèn cốt.',
      'Biết phản xạ an toàn khi bị xe đối diện chiếu pha chói mắt không nhìn trực diện vào nguồn sáng.',
    ],
    lessons: [
      {
        id: 'f1-1',
        number: 'F1.1',
        title: 'Chiếu xa/gần (pha/cốt), chống chói mắt và kiểm soát tốc độ ban đêm',
        basis: 'law',
        objectives: [
          'Chủ động hạ cốt đúng luật khi vào khu đông dân cư có chiếu sáng, gặp xe ngược chiều hoặc người đi bộ qua đường.',
          'Không chạy nhanh vượt quá khoảng cách bạn nhìn rõ bằng ánh đèn (tự chặn tốc độ để còn kịp dừng).',
        ],
        knowledge: [
          '**Quy định pháp luật hiện hành (Điều 20 Luật TTATGTĐB 36/2024/QH15)**: Người lái xe phải bật đèn chiếu sáng phía trước trong thời gian từ **18 giờ ngày hôm trước đến 06 giờ ngày hôm sau**, hoặc khi có sương mù, khói, bụi, trời mưa, thời tiết xấu hạn chế tầm nhìn. Bắt buộc tắt đèn chiếu xa (pha) chuyển sang đèn chiếu gần (cốt) khi: gặp người đi bộ qua đường; đi trên đường qua khu đông dân cư có hệ thống chiếu sáng đang hoạt động; gặp xe đi ngược chiều (trừ trường hợp dải phân cách có khả năng chống chói); khi chuyển hướng tại nơi đường giao nhau.',
          '**Nguyên tắc vật lý về tốc độ ban đêm**: Với đèn cốt, tầm chiếu sáng hiệu quả thực tế thường chỉ khoảng 30–50 m. Nếu bạn chạy 80 km/h (hơn 22 m/s), chỉ riêng thời gian phản xạ cộng quãng đường phanh đã dễ vượt quá tầm sáng — nghĩa là bạn phát hiện chướng ngại vật (xe hỏng không đèn, gia súc, người đi bộ áo tối) thì đã không kịp dừng. Vì vậy ban đêm **hãy giảm tốc thấp hơn ban ngày**, đặc biệt ở đường không đèn.',
          '**Khi bị đèn pha ngược chiều làm lóa mắt**: Tuyệt đối không nhìn thẳng vào đèn xe đối diện; hãy **hướng tầm mắt chếch xuống mép vạch trắng/lề đường bên phải** để giữ đúng làn đường, buông nhẹ ga giảm tốc độ (đề phòng có xe máy/người đi bộ đứng trong vùng tối ngay sát lề phải), có thể nháy nhanh pha–cốt 1–2 lần ngắn để nhắc nhẹ lịch sự — tuyệt đối không bật pha trả đũa liên tục.',
        ],
        principle:
          'Ban đêm luôn lái trong phạm vi ánh đèn của chính mình — thấy tới đâu, tốc độ chỉ được phép dừng lại kịp trong khoảng đó.',
        whenToApply:
          'Mọi chuyến đi từ 18h đến 06h sáng hôm sau, khi vào hầm đường bộ hoặc đoạn trời âm u thiếu sáng.',
        driverViewpoint:
          'Ngồi đúng tầm mắt, hạ nhẹ độ sáng màn hình giải trí/đồng hồ nếu quá chói để mắt thích nghi tốt với bóng tối bên ngoài (Loại A).',
        observationGuide:
          'Quét liên tục mép phải đường (tìm người đi bộ, xe đạp, xe ba gác không đèn), chú ý bóng ánh sáng cắt qua phía trước và vạch phản quang ven đường.',
        realExample:
          'Đi quốc lộ tối trời ở 70 km/h, gặp xe ngược chiều chiếu pha sáng rực. Nhìn chếch theo vạch kẻ trắng bên phải và rà nhẹ giảm xuống ~45 km/h đã kịp phát hiện một xe đạp không có đèn phản quang chạy sát lề phải ngay sau điểm lóa.',
        figureIds: ['fig-5-pov-straight', 'fig-5-mirror-left'],
        steps: [
          'Bật đúng đèn chiếu sáng trước 18h (kiểm tra biểu tượng đèn trên đồng hồ: xanh lá = cốt, xanh dương = pha; cấm chỉ bật đèn định vị/DRL trời tối).',
          'Trong phố có đèn đường hoặc khi gặp xe đối diện/người đi bộ/giao lộ → gạt ngay về đèn cốt.',
          'Ngoài đường trường tối vắng không có xe trước/đối diện → có thể dùng đèn pha để mở rộng tầm nhìn, nhưng đặt ngón tay sẵn trên cần chuyển để hạ cốt ngay khi thấy ánh đèn xe khác xuất hiện.',
          'Khi bị chói pha ngược chiều: không nhìn vào đèn họ → liếc giữ vạch trắng mép phải → nhả ga giảm tốc độ.',
          'Tăng khoảng cách an toàn với xe trước và kiểm tra kính lái sạch bên trong lẫn bên ngoài (kính bẩn làm tán xạ ánh đèn gây lóa gấp nhiều lần).',
        ],
        tips: [
          { text: 'Mắt người mất vài giây để thích nghi lại sau khi bị lóa đèn pha; trong vài giây đó không được đánh lái gấp hay tăng ga.', basis: 'physics' },
          { text: 'Gương chiếu hậu trong xe đời cũ thường có lẫy gạt nhỏ phía dưới đáy gương để chuyển sang chế độ chống chói ban đêm khi bị xe sau chiếu pha.', basis: 'vehicle-specific' },
          { text: 'Hạn chế dùng còi trong khu đông dân cư từ 22h đến 05h sáng hôm sau theo Điều 21 Luật TTATGTĐB 36/2024/QH15.', basis: 'law' },
        ],
        neverDo: [
          'Không bật đèn pha (chiếu xa) đối đầu để “trả đũa” xe ngược chiều — cả hai cùng mù tạm thời nguy hiểm hơn gấp đôi.',
          'Không chỉ bật đèn daylight (ban ngày) khi trời đã tối (đèn hậu phía sau thường không sáng).',
          'Không đeo kính râm màu tối khi lái xe ban đêm.',
        ],
        practiceExercise:
          'Cùng giáo viên thực hành nhận biết lẫy/núm bật đèn cốt–pha–đèn sương mù–đèn cảnh báo và lẫy chống chói gương trong khi xe đỗ tại sân trước chuyến chạy tối đầu tiên.',
        recommendedReps: 'Luyện 1–2 buổi tối ngắn cùng giáo viên trước khi tự chạy đường trường ban đêm.',
        mistakes: [
          { mistake: 'Quên bật đèn pha suốt dọc phố sáng đèn', cause: 'Không để ý biểu tượng xanh dương sáng trên bảng đồng hồ.', fix: 'Tập thói quen nhìn cụm đèn báo đồng hồ mỗi khi lên xe buổi tối: xanh lá (cốt) là mặc định trong phố.' },
          { mistake: 'Vẫn chạy 80–90 km/h với đèn cốt trên đường tối', cause: 'Chưa cảm nhận hết tốc độ và khoảng nhìn hạn chế.', fix: 'Chủ động hạ tốc độ khi tầm nhìn bị thu hẹp lại.' },
        ],
        memoryTip: '“18h–06h bật đèn · Phố/ngược chiều/giao lộ về cốt · Bị chói nhìn vạch phải giảm ga”.',
        passCriteria: [
          'Thuộc rõ thời điểm chuyển pha/cốt đúng Điều 20 Luật 36/2024/QH15.',
          'Giữ được làn và giảm tốc đúng cách khi bị lóa đèn.',
        ],
        legalNote: 'Luật TTATGTĐB 36/2024/QH15, Điều 20 (Đèn chiếu sáng) & Điều 21 (Còi).',
        quiz: [
          {
            id: 'qf1-1',
            category: 'Luật giao thông',
            isCritical: true,
            question: 'Theo Điều 20 Luật TTATGTĐB 36/2024/QH15, khung giờ bắt buộc bật đèn chiếu sáng phía trước là khi nào (khi trời không có sương mù/mưa xấu)?',
            options: ['Từ 19h đến 05h', 'Từ 18h ngày hôm trước đến 06h ngày hôm sau', 'Từ 20h đến 05h', 'Chỉ khi đường không có đèn cao áp'],
            correctIndex: 1,
            explanation: 'Khung giờ luật định hiện hành là 18h hôm trước đến 06h hôm sau (và bất kể giờ nào nếu thời tiết hạn chế tầm nhìn).',
          },
          {
            id: 'qf1-2',
            category: 'Tình huống',
            question: 'Khi bị xe đối diện chiếu đèn pha làm lóa mắt vào ban đêm, phản xạ đúng nhất là gì?',
            options: ['Bật pha trả đũa để họ thấy khó chịu mà hạ cốt', 'Không nhìn thẳng vào đèn họ, chuyển ánh mắt giữ vạch/mép đường bên phải và giảm tốc độ', 'Nhắm mắt 2 giây chờ xe qua', 'Đánh lái sát sang bên trái'],
            correctIndex: 1,
            explanation: 'Nhìn chếch vạch phải giữ được phương hướng làn đường, giảm tốc tạo biên độ an toàn nếu có chướng ngại vật khuất sau ánh sáng chói.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương F1',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại Điều 20 Luật TTATGTĐB 36/2024/QH15.'],
      questions: [
        {
          id: 'ctf1-1',
          category: 'Luật giao thông',
          question: 'Trường hợp nào sau đây BẮT BUỘC phải tắt đèn chiếu xa (pha) chuyển sang chiếu gần (cốt)?',
          options: ['Đường quốc lộ tối không có xe nào', 'Đi qua khu đông dân cư có hệ thống chiếu sáng đang hoạt động, gặp người đi bộ qua đường, gặp xe ngược chiều hoặc chuyển hướng tại giao lộ', 'Chạy một mình giữa đồng trống ban đêm', 'Chỉ khi trời mưa'],
          correctIndex: 1,
          explanation: 'Điều 20 quy định rõ các trường hợp bắt buộc chuyển về đèn chiếu gần để không gây lóa nguy hiểm.',
        },
        {
          id: 'ctf1-2',
          category: 'Kỹ thuật',
          question: 'Vì sao không được để kính lái bẩn hoặc mờ hơi nước khi chạy xe ban đêm?',
          options: ['Chỉ làm xấu xe', 'Bụi dầu và hơi nước làm tán xạ mạnh ánh đèn xe đối diện, tạo mảng lóa che khuất hoàn toàn người đi đường', 'Làm hỏng cần gạt mưa', 'Tốn xăng'],
          correctIndex: 1,
          explanation: 'Một lớp màng mờ mỏng trên kính lái đủ để biến đèn cốt xe đối diện thành màn trắng che kín tầm nhìn.',
        },
      ],
    },
  },
  {
    id: 'ch-f2',
    number: 42,
    displayNumber: 'F2',
    partCode: 'F',
    title: 'Mưa, ngập & đường trơn',
    shortTitle: 'Mưa, ngập & trơn',
    group: 'Phần F · Đèn & Thời tiết',
    recommendedWeek: 'Tuần 11 (Đèn & Thời tiết)',
    summary:
      'Tăng khoảng cách an toàn trên đường ướt, dùng gạt mưa/đèn/sấy kính chống mờ, phòng hiện tượng trượt nước (aquaplaning), đánh giá khi nào tuyệt đối không lội ngập và quy tắc sống còn nếu xe chết máy (cấm đề nổ lại!).',
    objectives: [
      'Hiểu rõ độ bám đường giảm mạnh khi trời mưa và nguy cơ trượt nước (aquaplaning) ở tốc độ cao.',
      'Biết tiêu chí quyết định quay đầu thay vì cố vượt đoạn đường ngập và tránh làm thủy kích động cơ.',
    ],
    lessons: [
      {
        id: 'f2-1',
        number: 'F2.1',
        title: 'Lái xe trời mưa, xử lý trượt nước và nguyên tắc an toàn qua đường ngập',
        basis: 'physics',
        objectives: [
          'Điều chỉnh tốc độ, khoảng cách, đèn chiếu sáng và điều hòa sấy kính ngay khi trời bắt đầu mưa.',
          'Xử lý chuẩn xác khi gặp vùng nước đọng sâu trên đường phố Việt Nam.',
        ],
        knowledge: [
          '**Vật lý đường ướt & trượt nước (aquaplaning)**: Nước mưa tạo màng mỏng giảm hệ số ma sát giữa lốp và mặt đường — đặc biệt trong **10–15 phút đầu cơn mưa** khi bụi bẩn và dầu mỡ hòa thành lớp trơn nhất. Khi chạy nhanh qua vũng nước sâu, gai lốp không kịp thoát nước khiến bánh xe nổi lên khỏi mặt đường: vô lăng bỗng nhẹ bẫng, xe mất khả năng chuyển hướng và phanh.',
          '**Cách xử lý khi bị trượt nước**: Giữ chặt và thẳng vô lăng, **nhả nhẹ chân ga**, **không đạp phanh gấp hay đánh lái giật cục**, chờ xe giảm tốc để lốp tiếp đất bám đường trở lại.',
          '**Bật đèn & chống mờ kính**: Theo Điều 20 Luật 36/2024/QH15, trời mưa hạn chế tầm nhìn phải bật đèn chiếu gần (cốt) + gạt mưa tốc độ phù hợp. Khi kính lái bị hấp hơi mờ mù từ bên trong: bật điều hòa (A/C), chuyển hướng gió thổi lên kính lái (nút biểu tượng sấy kính trước) và dùng gió ngoài để làm khô nhanh.',
          '**Khi nào KHÔNG được vượt qua vùng ngập**: Nếu mặt nước dâng cao quá nửa bánh xe hoặc gần chạm mép dưới cửa xe/họng hút gió, có dòng chảy xiết ngang đường, trời tối không rõ hố ga mất nắp hoặc thấy nhiều xe gầm thấp cùng loại đã chết máy → **dừng lại hoặc quay đầu chọn đường khác**. Nhớ rằng vị trí họng hút gió và khả năng lội nước khác nhau ở từng dòng xe (không lấy xe SUV/xe bán tải đi trước làm chuẩn cho sedan gầm thấp).',
          '**Nếu buộc phải qua đoạn ngập nông an toàn**: tắt điều hòa (giảm tải và tránh quạt két nước hất nước vào khoang máy), đi số thấp (số 1 hoặc số 2), giữ ga đều thật chậm không tạo sóng lớn dội lên đầu xe, **không sang số hoặc dừng giữa vũng ngập**. Nếu **xe lỡ chết máy giữa vùng ngập**: **TUYỆT ĐỐI KHÔNG ĐỀ NỔ MÁY LẠI** (sẽ gây thủy kích cong tay biên, vỡ lốc máy thiệt hại cực lớn) → tắt khóa điện, bật đèn cảnh báo, gọi cứu hộ kéo lên nơi khô ráo kiểm tra.',
        ],
        principle:
          'Nước lấy đi độ bám lốp trước và phá hủy động cơ nếu tràn vào buồng đốt — tốc độ chậm, khoảng cách rộng và biết quay đầu đúng lúc là kỹ năng quan trọng nhất.',
        whenToApply:
          'Mọi lúc trời mưa vừa/to, mặt đường mới ướt, sình lầy hoặc đường phố/ngõ bị ngập nước sau mưa lớn.',
        driverViewpoint:
          'Giữ kính lái luôn trong suốt bằng gạt mưa + sấy kính; nhìn bánh xe phía trước (đặc biệt xe cùng loại sedan) để ước lượng độ sâu thực tế.',
        observationGuide:
          'Chú ý độ sâu nước so với bó vỉa, nắp cống, bánh xe máy và xe ô tô con đi trước; chú ý sóng nước và vệt nước sâu sát mép lề phải (đường Việt Nam thường trũng hơn ở sát lề).',
        realExample:
          'Sau cơn mưa lớn giờ tan tầm, đoạn đường trũng sát lề ngập gần quá nửa bánh xe máy trong khi làn giữa sát dải phân cách nước thấp hơn nhiều — giữ xe tránh làn trũng, chạy đều số 1 hoặc quay đầu kịp lúc đã giúp tránh hẳn rủi ro chết máy.',
        figureIds: ['fig-5-pov-straight', 'fig-5-align-right'],
        steps: [
          'Khi trời bắt đầu mưa: bật đèn cốt, bật gạt mưa, bật A/C chế độ hướng gió lên kính lái chống mờ, tăng khoảng cách lên gấp đôi so với trời khô.',
          'Giảm tốc độ trước các vũng nước lớn; giữ thẳng vô lăng nếu xe lướt nhẹ qua nước.',
          'Trước đoạn ngập: quan sát xe con cùng cỡ đi trước để đánh giá độ sâu; nếu quá nửa bánh xe hoặc không chắc chắn → chủ động quay đầu.',
          'Qua đoạn ngập nông: tắt A/C, đi số 1 đều ga chậm (không tạo sóng, không đạp phanh hay đổi số giữa chừng).',
          'Sau khi qua khỏi chỗ ngập: đi chậm một đoạn ngắn và **nhấp nhẹ phanh vài lần** để làm khô má phanh và khôi phục độ bám phanh.',
        ],
        tips: [
          { text: 'Mỗi dòng xe có chiều cao họng hút gió (cổ hút) khác nhau — xem trước vị trí trên xe của mình thay vì tin mẹo “đi qua được hết miễn ngang gầm”.', basis: 'vehicle-specific' },
          { text: 'Rà nhẹ phanh 1–2 nhịp sau khi lội qua nước giúp ép nước ra khỏi bề mặt đĩa/má phanh để tránh hụt phanh ở giao lộ kế tiếp.', basis: 'physics' },
          { text: 'Chờ mưa tạnh hoặc đi đường vòng xa hơn vài km luôn rẻ hơn nhiều lần so với sửa động cơ bị thủy kích.', basis: 'experience' },
        ],
        neverDo: [
          'TUYỆT ĐỐI KHÔNG đề nổ lại máy khi xe đã chết máy trong vùng ngập (nguy cơ thủy kích).',
          'Không phóng nhanh tạt sóng nước vào người đi xe máy hoặc người đi bộ bên cạnh.',
          'Không phanh gấp hay đánh lái giật khi xe đang bị trượt nước trên đường mưa.',
          'Không chạy bám theo xe SUV/xe tải lớn để vượt đoạn ngập sâu khi bạn lái sedan gầm thấp.',
        ],
        practiceExercise:
          'Làm quen trước vị trí các nút: gạt mưa (INT/LO/HI), rửa kính, sấy kính trước, sấy kính sau, nút gió trong/ngoài và tắt A/C khi xe đang đỗ yên.',
        recommendedReps: 'Luyện thao tác nút sấy kính và gạt mưa không cần nhìn trong lúc tập xe.',
        mistakes: [
          { mistake: 'Cố giữ ga thật mạnh lao qua vũng ngập để “nhanh xong”', cause: 'Lo sợ chết máy giữa đường.', fix: 'Lao nhanh tạo sóng nước cao trào thẳng vào cổ hút gió khiến xe chết máy nhanh hơn; phải đi thật chậm đều ga.' },
          { mistake: 'Lấy tay lau kính bị mờ trong khi đang lái', cause: 'Không biết bật A/C sấy kính trước.', fix: 'Dùng đúng nút điều hòa + thổi gió lên kính lái + gió ngoài để kính tự trong sau 10–20 giây.' },
        ],
        memoryTip: '“Mưa: chậm + xa + đèn cốt + sấy kính · Ngập: quá nửa bánh thì quay · Chết máy ngập: CẤM đề lại”.',
        passCriteria: [
          'Biết cách bật sấy kính lái nhanh khi bị mờ hơi nước.',
          'Nêu đúng các điều cấm khi qua ngập và xử lý khi xe bị trượt nước.',
        ],
        legalNote: 'Luật TTATGTĐB 36/2024/QH15, Điều 20: Bật đèn chiếu sáng phía trước khi trời mưa, thời tiết xấu hạn chế tầm nhìn.',
        quiz: [
          {
            id: 'qf2-1',
            category: 'Kỹ thuật',
            isCritical: true,
            question: 'Nếu xe ô tô của bạn lỡ bị chết máy giữa đoạn đường đang ngập nước sâu, việc nào TUYỆT ĐỐI KHÔNG được làm?',
            options: ['Bật đèn cảnh báo nguy hiểm', 'Cố đề nổ máy lại nhiều lần để thoát ra khỏi chỗ ngập', 'Tắt khóa điện và gọi cứu hộ kéo xe', 'Cảnh báo người đi đường phía sau'],
            correctIndex: 1,
            explanation: 'Nước có thể đã lọt vào buồng đốt; cố đề máy sẽ ép nước không nén được gây cong tay biên, vỡ lốc máy (thủy kích).',
          },
          {
            id: 'qf2-2',
            category: 'Tình huống',
            question: 'Khi chạy trời mưa tốc độ khá cao mà xe bỗng nhiên có cảm giác vô lăng nhẹ bẫng (hiện tượng trượt nước), bạn nên làm gì?',
            options: ['Đạp cứng phanh ngay lập tức', 'Giữ thẳng vô lăng, nhả nhẹ ga và không đánh lái gấp cho đến khi lốp bám đường trở lại', 'Đánh mạnh tay lái qua trái phải để tìm ma sát', 'Kéo phanh tay'],
            correctIndex: 1,
            explanation: 'Giảm tốc tự nhiên bằng cách nhả ga và giữ thẳng tay lái giúp gai lốp thoát nước và bám đường trở lại an toàn.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương F2',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại nguyên nhân thủy kích và quy tắc đi chậm rà khô phanh sau khi lội nước.'],
      questions: [
        {
          id: 'ctf2-1',
          category: 'Kỹ thuật',
          question: 'Ngay sau khi lái xe qua khỏi một đoạn nước ngập, thao tác đơn giản nào giúp phanh hoạt động an toàn trở lại?',
          options: ['Chạy thật nhanh gió thổi', 'Đi chậm một đoạn ngắn và nhấp nhẹ chân phanh vài lần để làm khô nước trên đĩa/má phanh', 'Về N thả trôi', 'Kéo phanh tay'],
          correctIndex: 1,
          explanation: 'Nhấp nhẹ phanh tạo ma sát vừa đủ để ép nước và sấy khô mặt tiếp xúc giữa má và đĩa phanh.',
        },
        {
          id: 'ctf2-2',
          category: 'Kỹ thuật',
          question: 'Cách xử lý nhanh và hiệu quả nhất khi kính chắn gió bị hấp hơi mờ mù từ bên trong lúc trời mưa là gì?',
          options: ['Đóng kín cửa, tắt điều hòa và lấy khăn tay lau liên tục khi đang lái', 'Bật điều hòa (A/C), chuyển hướng gió thổi lên kính lái (sấy kính trước) và lấy gió ngoài', 'Bật đèn pha lên', 'Tắt gạt mưa'],
          correctIndex: 1,
          explanation: 'Hệ thống điều hòa làm khô không khí ẩm giúp kính lái trong trở lại nhanh và an toàn.',
        },
      ],
    },
  },
  {
    id: 'ch-f3',
    number: 43,
    displayNumber: 'F3',
    partCode: 'F',
    title: 'Gió mạnh, sương mù & tầm nhìn kém',
    shortTitle: 'Sương mù & tầm nhìn kém',
    group: 'Phần F · Đèn & Thời tiết',
    recommendedWeek: 'Tuần 11 (Đèn & Thời tiết)',
    summary:
      'Kiểm soát xe khi gặp gió ngang lớn (trên cầu cao, vượt xe tải lớn), bật đèn đúng trong sương mù/bụi khói/đốt rơm rạ, tránh bám sát xe tải che tầm nhìn và biết khi nào phải dừng xe nơi an toàn.',
    objectives: [
      'Không bật đèn pha trong sương mù dày (vì ánh đèn phản xạ lại làm mù tầm nhìn).',
      'Biết xử lý khi bị gió ngang đẩy xe lệch làn hoặc khi tầm nhìn về gần bằng 0.',
    ],
    lessons: [
      {
        id: 'f3-1',
        number: 'F3.1',
        title: 'Lái xe trong sương mù, khói bụi, gió ngang và quyết định dừng chờ an toàn',
        basis: 'physics',
        objectives: [
          'Sử dụng đèn cốt + đèn sương mù đúng tình huống, giữ tốc độ thấp theo tầm nhìn thực tế.',
          'Phòng gió tạt ngang đột ngột trên cầu vượt biển, đường thoáng hoặc khi vượt ngang xe container.',
        ],
        knowledge: [
          '**Sương mù, khói bụi & đốt rơm rạ ven đường**: Các hạt nước/bụi li ti phản xạ trực tiếp chùm ánh sáng cao của **đèn pha**, tạo thành “bức tường trắng” ngay trước kính lái khiến bạn càng khó nhìn xa hơn. Do đó hãy **bật đèn cốt (chiếu gần)** và **đèn sương mù** (nếu xe có trang bị), giảm tốc sâu, mở nhẹ hé kính hoặc tắt nhạc để nghe thêm âm thanh xe xung quanh.',
          '**Dấu hiệu bám theo xe tải che khuất tầm nhìn**: Đừng bao giờ chạy bám sát sau đuôi xe tải/container vì bạn mất hoàn toàn thông tin phía trước (ổ gà, xe dừng đột ngột, người qua đường). Hãy giãn rộng khoảng cách để giữ góc nhìn sang hai bên hoặc chuyển làn hợp lệ.',
          '**Gió ngang mạnh**: Khi chạy trên cầu cao thoáng gió, qua khe núi hoặc ngay khoảnh khắc vượt ngang đầu xe tải/xe khách lớn, áp lực gió thay đổi đột ngột đẩy thân xe lắc ngang. Hãy **giữ chắc hai tay trên vô lăng ở vị trí 9h–3h**, giảm nhẹ tốc độ và chỉnh lái mượt giữ làn (không giật mạnh tay lái).',
          '**Khi nào phải dừng nơi an toàn**: Nếu sương mù/khói dày đến mức không thấy rõ vạch đường hay xe phía trước quá 5–10 m, tuyệt đối **không cố bò chậm ngay giữa làn đường** (dễ bị xe sau tông từ phía sau). Hãy bật xi nhan/cảnh báo khẩn cấp, tìm khoảng lề thật rộng hoặc cây xăng/trạm dừng tách hẳn khỏi phần đường xe chạy để dừng chờ.',
        ],
        principle:
          'Trong sương mù và khói bụi, ánh sáng mạnh hướng cao phản ngược lại mắt bạn — đèn thấp, tốc độ chậm, nhìn vạch kẻ đường và biết dừng hẳn ngoài làn xe chạy.',
        whenToApply:
          'Đường đèo sáng sớm nhiều sương mù, quốc lộ gặp khói đốt rơm rạ mùa gặt, bão gió lớn hoặc qua cầu dài thoáng gió.',
        driverViewpoint:
          'Tập trung bám vạch kẻ đường phản quang bên phải và đèn hậu đỏ của xe trước (giữ khoảng cách đủ dài để không lao vào khi xe trước phanh gấp).',
        observationGuide:
          'Nhìn cọc tiêu phản quang ven đường, chiều ngả của cây/cờ để đoán hướng gió ngang, khoảng sáng phía sau xe tải.',
        realExample:
          'Trên quốc lộ mùa gặt gặp cột khói đốt rơm đặc quánh che kín đường: thay vì phóng xuyên qua với đèn pha, bật đèn cốt + đèn sương mù + giảm tốc xuống 20–25 km/h sẵn sàng dừng trước vùng khói và quan sát rõ lề phải đã tránh được xe máy đang dừng ngay giữa màn khói.',
        figureIds: ['fig-5-pov-straight'],
        steps: [
          'Gặp sương mù/khói bụi: lập tức bật đèn cốt + đèn sương mù (nếu có), hạ tốc độ theo tầm nhìn thực tế.',
          'Gạt nhẹ kính lái định kỳ vì sương mù làm ẩm mặt kính liên tục; bật sấy kính nếu hơi nước bám trong.',
          'Khi đi vào vùng gió ngang hoặc chuẩn bị vượt ngang xe tải lớn: cầm chắc hai tay 9h–3h, giảm nhẹ ga sẵn sàng giữ vững hướng đi.',
          'Nếu tầm nhìn tụt xuống gần như không thấy gì: tìm ngay lề rộng/trạm dừng ngoài làn đường xe chạy để dừng chờ, bật đèn cảnh báo.',
        ],
        tips: [
          { text: 'Không nên lạm dụng đèn cảnh báo khẩn cấp (hazard) khi xe vẫn đang chạy bình thường trong sương mù vì dễ làm xe sau hiểu nhầm bạn đang đứng yên hoặc không thấy tín hiệu xi nhan chuyển hướng (chỉ dùng khi dừng khẩn cấp hoặc báo hiệu tình huống đặc biệt cực nguy hiểm).', basis: 'experience' },
          { text: 'Một số xe đời cũ không có đèn sương mù trước/sau riêng — hãy kiểm tra rõ nút trang bị trên cần gạt của chính xe mình.', basis: 'vehicle-specific' },
          { text: 'Luật TTATGTĐB 36/2024/QH15 Điều 20 bắt buộc bật đèn chiếu sáng phía trước khi có sương mù, khói, bụi hạn chế tầm nhìn.', basis: 'law' },
        ],
        neverDo: [
          'Không bật đèn pha (chiếu xa) giữa sương mù hoặc khói đặc.',
          'Không phóng nhanh xuyên qua màn khói đốt rơm khi không thấy bên trong có người/xe hay không.',
          'Không dừng xe chờ sương tan ngay trên làn xe chạy hoặc khúc cua.',
        ],
        practiceExercise:
          'Xác định vị trí công tắc đèn sương mù (nếu có), nút sấy kính và đèn cảnh báo khẩn cấp trên chiếc xe bạn thực hành.',
        recommendedReps: 'Luyện nhận biết công tắc không cần nhìn trước mỗi chuyến đi đường trường.',
        mistakes: [
          { mistake: 'Cố bám thật sát đèn hậu xe trước trong sương mù để “dẫn đường”', cause: 'Thiếu tự tin khi không thấy rõ vạch đường.', fix: 'Nếu xe trước phanh gấp hoặc chạy nhầm xuống lề, bạn sẽ va chạm theo; luôn giữ đủ khoảng đệm phanh dừng.' },
        ],
        memoryTip: '“Sương khói: Cốt + Đèn sương mù + Chậm · Gió ngang: Chắc tay 9–3 · Mù đặc: Dừng ngoài làn”.',
        passCriteria: [
          'Giải thích đúng vì sao đèn pha gây lóa ngược trong sương mù.',
          'Biết cách ứng phó khi gặp gió ngang mạnh và màn khói đốt rơm.',
        ],
        legalNote: 'Luật TTATGTĐB 36/2024/QH15, Điều 20 (bật đèn khi sương mù, khói, bụi).',
        quiz: [
          {
            id: 'qf3-1',
            category: 'Kỹ thuật',
            question: 'Khi chạy xe trong sương mù dày hoặc khói đặc ven đường, nên sử dụng loại đèn nào?',
            options: ['Bật đèn pha (chiếu xa) tối đa', 'Bật đèn cốt (chiếu gần) và đèn sương mù (nếu có)', 'Tắt hết đèn cho đỡ chói', 'Chỉ bật đèn trần trong xe'],
            correctIndex: 1,
            explanation: 'Ánh sáng pha chiếu cao bị hạt sương/khói phản xạ thẳng ngược vào mắt người lái làm mù tầm nhìn phía trước.',
          },
          {
            id: 'qf3-2',
            category: 'Tình huống',
            question: 'Nếu gặp màn khói dày đặc hoặc sương mù khiến bạn không nhìn thấy rõ vạch đường hay xe phía trước ngoài 5 m, phương án an toàn nhất là gì?',
            options: ['Phóng nhanh qua thật lẹ cho hết vùng khói', 'Dừng đứng yên ngay giữa làn đang đi', 'Giảm tốc sâu, chủ động đưa xe ra khoảng lề/trạm dừng tách hẳn khỏi phần đường xe chạy và bật đèn cảnh báo chờ tầm nhìn cải thiện', 'Bấm còi liên tục rồi vượt xe trước'],
            correctIndex: 2,
            explanation: 'Phóng xuyên vùng mù dễ đâm vào xe/người bên trong; dừng giữa làn dễ bị xe sau đâm phải.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương F3',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Đạt 2/2 câu.',
      remediationList: ['Xem lại nguyên tắc dùng đèn trong sương mù và dừng an toàn ngoài làn xe chạy.'],
      questions: [
        {
          id: 'ctf3-1',
          category: 'Kỹ thuật',
          question: 'Khi đi trên cầu cao gặp gió ngang thổi mạnh hoặc lúc vừa vượt ngang đầu một xe tải lớn, thao tác tay lái đúng là gì?',
          options: ['Buông một tay ra cho đỡ mỏi', 'Giữ chắc cả hai tay ở vị trí 9h–3h, giảm nhẹ tốc độ và chỉnh lái mượt giữ làn', 'Đánh lái giật mạnh ngược lại', 'Đạp phanh gấp'],
          correctIndex: 1,
          explanation: 'Cầm chắc 2 tay và giữ nhịp lái mượt giúp ổn định xe trước thay đổi luồng gió đột ngột.',
        },
        {
          id: 'ctf3-2',
          category: 'Tình huống',
          question: 'Vì sao không nên chạy bám sát ngay sau đuôi xe tải lớn che kín tầm nhìn phía trước?',
          options: ['Vì tốn xăng ít hơn', 'Vì bạn mất toàn bộ thông tin về mặt đường, ổ gà, chướng ngại vật và người qua đường phía trước', 'Vì xe tải không có gương', 'Vì không nghe thấy nhạc'],
          correctIndex: 1,
          explanation: 'Khi xe tải đánh lái tránh vật cản đột ngột vào phút chót, bạn không còn thời gian phản xạ nếu đang bám sát.',
        },
      ],
    },
  },
];
