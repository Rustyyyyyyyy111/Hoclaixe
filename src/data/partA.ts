import { Chapter, ReferenceMarkerMethod } from '../types/textbook';

/**
 * 13 phương pháp xây dựng hệ thống mốc căn xe từ ghế lái (Chương A1)
 * Lưu ý bắt buộc: Mọi mốc gắn trên kính lái, trụ A hay cần gạt mưa chỉ mang tính
 * THAM KHẢO và phải tự hiệu chỉnh lại theo từng dòng xe, đời xe và tư thế ngồi.
 */
export const REFERENCE_MARKER_METHODS_13: ReferenceMarkerMethod[] = [
  {
    id: 'm1',
    order: 1,
    name: 'Căn xe bên trái bằng góc chữ A bên trái',
    basis: 'vehicle-specific',
    locationInView: 'Góc dưới cùng bên trái nơi trụ A trái giao với mép trái mặt táp-lô và chân kính chắn gió.',
    meaningWhenAligned: 'Khi vạch kẻ đường hoặc mép vật thấp trượt gần góc chữ A trái, phần lốp trước trái và góc cản trước trái đang ở vùng rất gần vạch đó (thường lệch khoảng 20–50 cm tùy đời xe và độ cao ghế).',
    bestUseCase: 'Giữ xe đi song song vạch liền/vạch đứt bên trái, ôm sát dải phân cách hoặc căn đường hẹp một chiều.',
    confusionRisk: 'Tưởng rằng vạch đè vào góc chữ A là bánh đúng nằm lên vạch; quên rằng thân xe và gương trái còn nhô ra ngoài vệt bánh.',
    universalOrCalibrate: 'Phải hiệu chỉnh riêng cho từng xe — độ dày trụ A và độ nghiêng kính lái khác nhau rất lớn giữa sedan đời cũ và xe đời mới.',
    verifyMethod: 'Đặt 1 cọc tiêu mềm sát mép vạch phấn thẳng, chạy chậm sao cho vạch chạm góc chữ A trái rồi kéo phanh tay xuống đo khoảng cách từ má ngoài lốp trước trái đến vạch. Lặp lại 3 lần ở cùng tư thế ghế.',
  },
  {
    id: 'm2',
    order: 2,
    name: 'Căn xe bên phải bằng góc chữ A bên phải',
    basis: 'vehicle-specific',
    locationInView: 'Góc dưới bên phải nơi trụ A phải nối với chân kính chắn gió phía trước ghế phụ.',
    meaningWhenAligned: 'Khi mép vỉa hè hoặc vạch lề phải đi sát góc chữ A phải, bên phải xe đang tiến rất gần chướng ngại; trên nhiều xe sedan, góc này có thể gần sát góc cản phải hoặc lùi vào phía trong thân gương.',
    bestUseCase: 'Ước lượng sơ bộ khoảng hở bên phải khi tránh xe ngược chiều, rẽ phải hẹp hoặc kiểm tra xem xe có bị trôi dạt sang phải không.',
    confusionRisk: 'Ngồi lệch trái nhìn chéo sang phải bị sai lệch thị sai mạnh; nếu đầu hơi nghiêng hoặc hạ/nâng ghế thì điểm chiếu lệch tới 30–50 cm.',
    universalOrCalibrate: 'Bắt buộc hiệu chỉnh riêng. Không bao giờ dùng góc chữ A phải như thước đo tuyệt đối khi sát xe máy hoặc cột cứng.',
    verifyMethod: 'Dựng 2 cọc mềm cách vạch lề 30 cm và 60 cm. Ngồi thẳng đúng tư thế lái, quan sát vị trí cọc trên kính lái rồi bước xuống đo bằng thước dây để ghi vào bảng mốc cá nhân (Chương A4).',
  },
  {
    id: 'm3',
    order: 3,
    name: 'Căn theo trụ A và mép kính chắn gió',
    basis: 'physics',
    locationInView: 'Hai cột thép nghiêng ở hai cạnh trái – phải của kính chắn gió (thường che khuất góc nhìn chéo 15–30° hai bên).',
    meaningWhenAligned: 'Trụ A là vùng mù cấu tạo — bất kỳ xe máy, người đi bộ hay trụ cổng nào rơi vào sau trụ A đều biến mất hoàn toàn trong tầm nhìn thẳng.',
    bestUseCase: 'Nhắc người lái lắc nhẹ đầu để “nhìn vòng qua trụ A” tại giao lộ, đường vòng xuyến, cua đèo và cổng hẹp.',
    confusionRisk: 'Chỉ nhìn thẳng thấy đường trống nhưng thực chất có xe máy đang đi đồng tốc đúng phía sau trụ A.',
    universalOrCalibrate: 'Nguyên lý vùng mù đúng với mọi ô tô; độ dày trụ A cụ thể thay đổi theo từng mẫu xe (xe có túi khí rèm hoặc kết cấu dày che khuất rộng hơn).',
    verifyMethod: 'Nhờ giáo viên hoặc người phụ đứng/di chuyển ngang trước góc 45° phía trước trái và phải ở khoảng cách 5 m, xác định bề rộng vùng bị trụ A che khuất.',
  },
  {
    id: 'm4',
    order: 4,
    name: 'Căn theo cần gạt nước bên trái',
    basis: 'vehicle-specific',
    locationInView: 'Khớp nối hoặc điểm uốn của cần gạt mưa bên lái nằm sát mép dưới kính chắn gió.',
    meaningWhenAligned: 'Trên một số mẫu xe, một điểm cụ thể trên tay gạt trái có thể nằm gần thẳng hàng với đường chiếu của bánh trước trái ra phía trước xe.',
    bestUseCase: 'Gợi ý sơ bộ vị trí vệt bánh trước trái khi mới tập bài qua vệt bánh xe hoặc đi chậm trên vạch thẳng trong sân tập.',
    confusionRisk: 'Cần gạt mưa có độ dài và góc đỗ khác nhau trên từng xe; thậm chí khi gạt xong không về đúng vị trí cũ hoặc đổi tư thế ngồi là sai hoàn toàn.',
    universalOrCalibrate: 'Chỉ đúng cục bộ trên đúng chiếc xe đã đo kiểm chứng — tuyệt đối không coi là quy chuẩn chung cho mọi xe.',
    verifyMethod: 'Đặt chai nhựa rỗng đúng phía trước tâm lốp trước trái cách mũi xe 3 m. Ngồi yên đúng tư thế, ghi xem điểm nào trên cần gạt trùng chai; đổi sang xe khác phải đo lại từ đầu.',
  },
  {
    id: 'm5',
    order: 5,
    name: 'Căn theo cần gạt nước bên phải',
    basis: 'vehicle-specific',
    locationInView: 'Phần gốc hoặc điểm gồ lên của cần gạt mưa bên phụ trên chân kính chắn gió.',
    meaningWhenAligned: 'Một số học viên thấy điểm gốc cần gạt phải gần trùng với mép phải hoặc vùng giữa–phải thân xe khi vạch lề tiến lại gần.',
    bestUseCase: 'Tham khảo phụ khi mới tập đỗ xe sát lề phải ở tốc độ rất chậm trong sân tập bằng phẳng.',
    confusionRisk: 'Sai lệch cực lớn nếu chỉ cần thay đổi vị trí đầu 5 cm, nghiêng người khi đánh lái hoặc chuyển từ sedan nhỏ sang hatchback/SUV.',
    universalOrCalibrate: 'Bắt buộc tự đo hiệu chỉnh và luôn phải đối chiếu chéo bằng gương chiếu hậu phải, không được nhắm mắt chạy theo điểm gạt mưa.',
    verifyMethod: 'Kẻ đường phấn dài 10 m, lái chậm giữ mép phải sao cho người lái nghĩ đã cách lề 25 cm. Ghi lại vị trí đường phấn cắt cần gạt phải, rồi xuống đo thực tế.',
  },
  {
    id: 'm6',
    order: 6,
    name: 'Căn theo chân kính chắn gió',
    basis: 'vehicle-specific',
    locationInView: 'Đường giao nhau giữa mép dưới kính lái, nẹp cao su và mặt trên bảng táp-lô (vùng giới hạn tầm nhìn gần nhất phía trước xe).',
    meaningWhenAligned: 'Vật thể hoặc vạch dừng khi bắt đầu biến mất dưới chân kính lái đang ở khoảng cách mũi xe còn chừng vài mét (tùy chiều cao mắt và độ dài capo).',
    bestUseCase: 'Ước lượng khoảng dừng an toàn trước vạch dừng đèn đỏ, chân tường hoặc mép bánh sau xe phía trước.',
    confusionRisk: 'Đường chân kính che khuất toàn bộ vùng sát mũi xe; người mới dễ tưởng biến mất dưới kính là sát cản trước nên dừng quá sớm hoặc quá sát.',
    universalOrCalibrate: 'Phải đo khoảng mù phía trước cho đúng chiều cao người lái (vd: 1,75 m) và đúng chiếc xe đang cầm lái.',
    verifyMethod: 'Đặt 1 cọc tiêu mềm sát trước mũi xe, ngồi trong xe nhờ giáo viên kéo cọc ra xa dần đến khi mắt vừa nhìn thấy đáy cọc trên chân kính lái; đo khoảng cách đó chính là “điểm mù mũi xe”.',
  },
  {
    id: 'm7',
    order: 7,
    name: 'Căn theo mép capo nếu thực sự nhìn thấy',
    basis: 'vehicle-specific',
    locationInView: 'Đường viền trước hoặc hai mép bên nắp capo — CHỈ áp dụng nếu ở tư thế ngồi chuẩn tự nhiên mắt vẫn nhìn thấy rõ.',
    meaningWhenAligned: 'Nếu nhìn thấy mép capo rõ (thường gặp trên xe gầm cao/capo phẳng hoặc xe đời cũ capo vuông), hai mép capo gợi ý trực quan hơn biên rộng thân xe.',
    bestUseCase: 'Hỗ trợ ước lượng chiều ngang thân xe ở tốc độ thấp khi qua cổng hoặc đường hẹp.',
    confusionRisk: 'Nhiều xe sedan phổ thông không cho thấy mép phải hoặc toàn bộ capo từ ghế lái chuẩn. Ép nâng ghế tối đa hoặc rướn cổ tìm capo gây sai tư thế, mỏi và mất kiểm soát chân côn.',
    universalOrCalibrate: 'Không áp dụng cho mọi xe. Nếu không thấy capo ở tư thế ngồi chuẩn, bỏ hẳn phương pháp này và chuyển sang căn theo làn đường + hai gương.',
    verifyMethod: 'Ngồi đúng tư thế chuẩn (cổ tay gác đỉnh vô lăng, chân côn đạp hết thoải mái). Nhìn thẳng: nếu không thấy capo thì ghi rõ “Không thấy capo” vào bảng mốc cá nhân.',
  },
  {
    id: 'm8',
    order: 8,
    name: 'Căn theo tâm vô lăng',
    basis: 'physics',
    locationInView: 'Điểm chính giữa logo vô lăng (nằm thẳng phía trước ngực người ngồi ghế lái — lệch sang trái so với trục giữa xe).',
    meaningWhenAligned: 'Vì người lái ngồi lệch trái, khi tâm vô lăng đi thẳng phía trước vạch tim hoặc giữa hai vệt bánh xe trong làn, khoảng cách lệch sang phải luôn lớn hơn phía trái.',
    bestUseCase: 'Giữ xe cân đối tương đối khi chạy đường thẳng, căn lọt khe giữa hai hàng cọc hoặc đi qua gờ giảm tốc/ổ gà hẹp.',
    confusionRisk: 'Cứ tưởng tâm vô lăng ở giữa xe nên tự động đặt tâm vô lăng vào đúng giữa làn — khiến xe luôn dạt lệch sang phải và có nguy cơ cạ lề hoặc xe máy bên phải.',
    universalOrCalibrate: 'Nguyên lý lệch ghế lái đúng với mọi xe tay lái thuận (ghế trái); mức độ lệch cụ thể phụ thuộc chiều rộng thân xe.',
    verifyMethod: 'Chạy thẳng qua 2 vạch làn rộng 3 m sao cho tâm vô lăng hướng lệch trái một chút so với tâm làn, dừng xe xuống đo khoảng cách hở trái – phải và ghi nhớ cảm giác mắt.',
  },
  {
    id: 'm9',
    order: 9,
    name: 'Căn theo logo hoặc tâm bảng điều khiển',
    basis: 'vehicle-specific',
    locationInView: 'Điểm chính giữa táp-lô (thường trùng tâm khe gió trung tâm hoặc màn hình/đài giữa trên bảng điều khiển).',
    meaningWhenAligned: 'Đường tưởng tượng kéo dài từ mắt qua điểm giữa táp-lô giúp người mới hình dung gần đúng trục dọc giữa thân xe hoặc vùng lân cận mép phải làn đường.',
    bestUseCase: 'Kiểm tra xe có đang chạy cân đối trong làn đường thẳng và hỗ trợ ước lượng biên phải khi chạy chậm trên đường vắng.',
    confusionRisk: 'Không phải xe nào cụm giải trí/cửa gió cũng đặt đúng trục đối xứng giữa thân xe; góc nhìn chéo từ mắt trái vẫn tạo sai số thị sai.',
    universalOrCalibrate: 'Phải kiểm chứng riêng trên từng xe trước khi tin dùng làm mốc căn.',
    verifyMethod: 'Dựng 1 cọc tiêu đúng giữa 2 bánh trước (cách mũi xe 4 m). Ngồi ở ghế lái xem cọc nằm gần chi tiết nào nhất trên táp-lô và lưu lại.',
  },
  {
    id: 'm10',
    order: 10,
    name: 'Căn theo gương chiếu hậu hai bên',
    basis: 'physics',
    locationInView: 'Hai gương ngoài trái – phải (chỉnh thấy khoảng 1/4–1/5 phần hông sau xe và mặt đường phía sau).',
    meaningWhenAligned: 'Gương chiếu hậu cho thấy chính xác khoảng hở song song THẬT giữa thân xe, bánh sau và vạch kẻ/lề đường — thứ mà nhìn qua kính lái trước không bao giờ thấy chính xác được.',
    bestUseCase: 'Chuẩn xác nhất để xác nhận xe có đang giữa làn hay không, kiểm tra khoảng cách sát lề phải ≤25 cm, lùi thẳng, lùi chuồng và ghép ngang.',
    confusionRisk: 'Gương chiếu hậu lồi (gương phụ) làm vật thể trông xa hơn thực tế; nhìn gương quá lâu (>1–1,5 giây) dễ bị lệch hướng phía trước; gương không thay thế kiểm tra điểm mù.',
    universalOrCalibrate: 'Nguyên lý đáng tin cậy trên MỌI ô tô. Tuy nhiên mỗi người phải chỉnh lại góc gương đúng tầm mắt của mình trước khi chạy.',
    verifyMethod: 'Đỗ xe song song vạch trắng ở khoảng cách đo thật 25 cm. Quan sát trong gương trái rồi gương phải xem độ dày dải mặt đường giữa hông xe và vạch trắng trông như thế nào.',
  },
  {
    id: 'm11',
    order: 11,
    name: 'Căn theo mép cửa và thân xe',
    basis: 'experience',
    locationInView: 'Mép dưới kính cửa sổ bên trái/phải, tay nắm cửa nhìn qua gương và đường gân dọc thân xe.',
    meaningWhenAligned: 'Giúp cảm nhận vị trí tương đối của phần hông, bánh sau và độ song song của xe so với lề đường, tường hoặc xe bên cạnh khi đi chậm trong hẻm/bãi đỗ.',
    bestUseCase: 'Lách qua xe đỗ dọc đường, căn khi song song vỉa hè, xác định thời điểm bẻ lái khi lùi vào ô đỗ vuông góc.',
    confusionRisk: 'Người mới thường ngồi cao hoặc cúi ra cửa sổ gây mất tập trung và có thể va chạm đầu/tay với vật cứng bên ngoài.',
    universalOrCalibrate: 'Mang tính kinh nghiệm cảm nhận không gian, phải kết hợp gương chiếu hậu và đối chiếu thực tế nhiều lần.',
    verifyMethod: 'Thực hành đỗ song song bên vạch phấn dài, so sánh cảm giác độ song song của mép cửa với đường phấn nhìn qua gương và đo kiểm tra lại.',
  },
  {
    id: 'm12',
    order: 12,
    name: 'Căn theo vị trí đường kẻ làn trên mặt đường',
    basis: 'physics',
    locationInView: 'Hai dải vạch kẻ làn trắng/vàng hai bên chạy về phía chân kính chắn gió và hai bên sườn xe.',
    meaningWhenAligned: 'Tạo thành hình thang hội tụ trước mặt người lái; khi góc chéo hai vạch nhìn tự nhiên (vạch trái dốc hơn do người lái ngồi lệch trái), xe đang đi đúng giữa làn.',
    bestUseCase: 'Phương pháp chuẩn mực và bền vững nhất trên mọi loại ô tô — đặc biệt hữu ích khi KHÔNG nhìn thấy nắp capo.',
    confusionRisk: 'Ở đường không có vạch kẻ hoặc đường bị mờ vạch dưới trời mưa đêm, cần chuyển sang bám tương đối theo mép nhựa đường và ánh sáng phía trước.',
    universalOrCalibrate: 'Áp dụng được trên MỌI ô tô khi người lái đã quen nhìn xa 30–50 m thay vì nhìn sát cản trước.',
    verifyMethod: 'Lái qua 100 m đường có vạch rõ, chọn điểm mắt thấy “đúng giữa làn”, dừng xe kéo phanh tay rồi bước xuống đo 2 bên để não bộ tự ghi nhớ hình thang hội tụ chuẩn.',
  },
  {
    id: 'm13',
    order: 13,
    name: 'Căn theo điểm biến mất của đường chân trời',
    basis: 'physics',
    locationInView: 'Điểm xa nhất phía trước nơi hai mép đường và vạch làn hội tụ lại (thường cách mũi xe 30–100 m tùy tốc độ và địa hình).',
    meaningWhenAligned: 'Đặt hướng nhìn tự nhiên tới điểm biến mất giúp não bộ tự động căn chỉnh vô lăng mượt mà bằng những vi chỉnh rất nhỏ, giữ xe ổn định giữa làn mà không lạng lách.',
    bestUseCase: 'Chạy đường thẳng, đường trường, giữ tốc độ ổn định và giảm mệt mỏi mắt khi lái đường dài.',
    confusionRisk: 'Không áp dụng khi đang lùi, ghép xe, qua cổng hẹp dưới 10 km/h hoặc khi đỉnh dốc/khúc cua che khuất tầm nhìn (lúc này phải giảm tốc và nhìn gần hơn).',
    universalOrCalibrate: 'Nguyên lý thị giác – điều khiển học áp dụng đúng với mọi ô tô và mọi người lái.',
    verifyMethod: 'Tập trên sân/đường thẳng vắng: thử nhìn cách đầu xe 5 m trong 10 giây rồi chuyển sang nhìn xa 50 m; cảm nhận rõ sự khác biệt về độ thẳng của xe và tần suất phải sửa vô lăng.',
  },
];

export const PART_A_CHAPTERS: Chapter[] = [
  {
    id: 'ch-a1',
    number: 17,
    displayNumber: 'A1',
    partCode: 'A',
    title: 'Xây dựng hệ thống mốc căn xe từ ghế lái',
    shortTitle: 'Hệ thống mốc căn xe',
    group: 'Phần A · Căn xe nâng cao',
    recommendedWeek: 'Tuần 3–4 (Chuyên sâu)',
    summary:
      'Giải mã 13 phương pháp xác định vị trí xe trên mặt đường từ ghế lái (trụ A, gạt mưa, chân kính, mép capo nếu thấy, tâm vô lăng, gương, đường kẻ làn, điểm biến mất) kèm quy tắc tự kiểm chứng không rập khuôn.',
    objectives: [
      'Phân biệt rõ mốc mang tính nguyên lý vật lý áp dụng mọi xe với mốc riêng phải tự hiệu chỉnh theo từng xe.',
      'Hiểu đúng vì sao không được khẳng định cố định một vị trí gạt mưa hay trụ A luôn trùng bánh xe.',
      'Ước lượng đáng tin cậy vị trí bánh trước trái, bánh trước phải và bánh sau bằng cách kiểm chứng chéo với gương.',
    ],
    lessons: [
      {
        id: 'a1-1',
        number: 'A1.1',
        title: 'Nguyên lý hình chiếu từ mắt người lái & 13 mốc quan sát chuẩn',
        basis: 'physics',
        objectives: [
          'Hiểu bản chất thị sai khi người lái ngồi lệch trái.',
          'Nắm được 13 mốc tham chiếu phổ biến, phạm vi dùng được và rủi ro nhầm lẫn của từng mốc.',
        ],
        knowledge: [
          'Người lái xe ở Việt Nam ngồi lệch về bên trái trục giữa thân xe. Mọi đường thẳng bạn nhìn qua kính chắn gió đều xuất phát từ vị trí hai mắt (lệch trái), đi qua một điểm trên kính lái rồi chiếu xuống mặt đường. Chỉ cần thay đổi chiều cao ghế 3 cm, lùi lưng 5 cm hoặc đổi sang mẫu sedan có độ nghiêng kính lái khác, điểm giao trên mặt đường có thể lệch ngay từ 20 đến 50 cm.',
          'Vì vậy, một hệ thống căn xe vững chắc không dựa vào “một điểm thần thánh trên kính lái” mà dựa vào 3 lớp kiểm chứng: (1) Nhìn xa theo hình thang hội tụ vạch làn và điểm biến mất; (2) Mốc tham khảo riêng đã tự đo trên đúng chiếc xe đang cầm lái; (3) Kiểm chứng song song bằng hai gương chiếu hậu.',
          'Bảng 13 phương pháp chi tiết dưới đây phân tích đầy đủ vị trí, ý nghĩa, tình huống sử dụng, lỗi nhầm lẫn và cách tự kiểm chứng cho từng mốc quan sát.',
        ],
        principle:
          'Mọi mốc gắn trên kính lái, táp-lô hay cần gạt mưa chỉ là điểm chiếu phụ thuộc vào hình học tam giác giữa Mắt người lái – Vật mốc – Mặt đường. Chỉ có hai gương chiếu hậu và phép đo thực tế mới xác nhận vị trí thật của bánh xe.',
        whenToApply:
          'Áp dụng ngay từ những buổi đầu làm quen khoang lái và lặp lại mỗi khi chuyển sang cầm lái một chiếc xe khác (xe tập, xe thi sát hạch, xe gia đình).',
        driverViewpoint:
          'Loại A — Ngồi thẳng lưng, hai tay ở vị trí 9h–3h, mắt nhìn tự nhiên qua kính lái lệch trái. Chấp nhận vùng che khuất dưới chân kính lái và sau hai trụ A.',
        observationGuide:
          'Luôn đọc phối hợp: nhìn xa giữ hướng bằng vạch làn (Mốc 12–13) → tham khảo góc chữ A/tâm vô lăng (Mốc 1–2, 8) → liếc nhanh gương hai bên (Mốc 10) để xác nhận.',
        realExample:
          'Khi chuyển từ một chiếc sedan đời cũ capo hơi vuông sang sedan thế hệ mới mũi dốc, học viên vẫn dùng mốc gạt mưa cũ để căn lề phải nên liên tục ép sát vỉa hè hơn 30 cm. Sau khi tự đo lại bằng 2 cọc mềm, sai số giảm còn dưới 10 cm.',
        figureIds: ['fig-5-pov-straight', 'fig-5-mirror-left'],
        steps: [
          'Ngồi đúng tư thế lái chuẩn trước khi xác định bất kỳ mốc nào.',
          'Ghi nhận rõ có nhìn thấy mép capo trái/phải hay không; nếu không thấy, tuyệt đối không rướn cổ tìm.',
          'Chọn tối đa 2 mốc tham khảo gần (trái và phải) kết hợp nhìn xa 30–50 m theo vạch kẻ làn.',
          'Đối chiếu vị trí bánh xe bằng gương chiếu hậu hai bên sau mỗi lần chỉnh lái.',
          'Dùng cọc tiêu mềm trong sân tập kiểm chứng lại từng mốc theo bảng 13 phương pháp dưới đây.',
        ],
        tips: [
          { text: 'Mốc vạch kẻ làn, gương chiếu hậu và điểm biến mất là nền tảng dùng được trên MỌI ô tô.', basis: 'physics' },
          { text: 'Góc chữ A, cần gạt mưa và logo táp-lô chỉ có giá trị trên đúng chiếc xe và tư thế ngồi đã đo.', basis: 'vehicle-specific' },
          { text: 'Nhiều tài xế mới quen lấy tâm vô lăng để căn qua gờ/ổ gà nhỏ — nhưng phải nhớ lệch trái so với tim xe.', basis: 'experience', note: 'Chỉ áp dụng sau khi đã thử thực tế bằng chai nhựa rỗng.' },
        ],
        neverDo: [
          'Không áp nguyên công thức “gạt mưa trùng vạch là bánh đè vạch” từ video trên mạng sang mọi xe khác nhau.',
          'Không nâng ghế kịch trần hoặc cúi người ra trước chỉ để nhìn thấy mép capo.',
          'Không tin vào góc chữ A phải mà bỏ qua bước kiểm tra gương chiếu hậu phải khi đi sát lề.',
        ],
        practiceExercise:
          'Lập danh sách 4 mốc chính của riêng bạn (mốc trái, mốc phải, mốc điểm mù mũi xe, mốc song song trong gương) và kiểm chứng bằng 3 cọc tiêu mềm trên sân tập phẳng.',
        recommendedReps: '3 lượt đo thật cho mỗi mốc, tổng ~15 phút có giáo viên hỗ trợ.',
        mistakes: [
          {
            mistake: 'Học thuộc lòng điểm cố định trên cần gạt mưa cho mọi xe',
            cause: 'Bỏ qua khác biệt hình học kính lái, chiều cao ghế và thị sai từng người.',
            fix: 'Luôn xem đó là mốc riêng cần tự kiểm chứng lại bằng cọc mềm khi đổi xe.',
          },
          {
            mistake: 'Chỉ nhìn kính lái phía trước mà quên gương chiếu hậu',
            cause: 'Căng thẳng dồn toàn bộ sự chú ý về phía đầu xe.',
            fix: 'Tạo phản xạ mỗi 5–8 giây liếc gương trái/phải khoảng 1 giây để xác nhận độ lệch làn.',
          },
        ],
        memoryTip: '“Vạch làn giữ hướng · Mốc kính gợi ý · Gương chiếu hậu xác nhận · Cọc mềm kiểm chứng”.',
        passCriteria: [
          'Phân biệt đúng ít nhất 3 mốc vật lý dùng chung và 3 mốc riêng từng xe.',
          'Đọc đúng vị trí vùng mù trụ A và lý do không được dùng một công thức gạt mưa cho mọi xe.',
        ],
        safetyPracticeNote: 'Toàn bộ bài đo mốc bằng cọc tiêu mềm phải thực hiện trong sân tập vắng, có giáo viên hoặc người phụ đứng ngoài vị trí quỹ đạo xe.',
        quiz: [
          {
            id: 'qa1-1',
            category: 'Căn xe',
            question: 'Trong 13 phương pháp căn xe, nhóm mốc nào đáng tin cậy trên MỌI dòng ô tô mà không phụ thuộc vị trí cần gạt mưa?',
            options: [
              'Chấm cố định trên gạt mưa bên phải',
              'Hình thang vạch kẻ làn, điểm biến mất xa và gương chiếu hậu hai bên',
              'Vị trí góc trên bên phải của bảng táp-lô',
              'Mép trên của nắp capo dù phải rướn cổ mới thấy',
            ],
            correctIndex: 1,
            explanation: 'Vạch kẻ làn, điểm biến mất và gương chiếu hậu tuân theo nguyên lý hình học – quang học nhất quán trên mọi xe.',
          },
          {
            id: 'qa1-2',
            category: 'Căn xe',
            question: 'Tại sao cùng một chiếc xe nhưng hai người lái có chiều cao khác nhau lại thấy mốc cần gạt mưa khác nhau?',
            options: [
              'Vì cần gạt mưa tự dịch chuyển theo cân nặng',
              'Vì vị trí mắt thay đổi làm lệch đường chiếu thị sai qua kính chắn gió xuống mặt đường',
              'Vì thước lái tự mở rộng góc quay',
              'Vì lốp xe thay đổi kích thước theo chiều cao người lái',
            ],
            correctIndex: 1,
            explanation: 'Thay đổi độ cao mắt và khoảng cách ghế làm đổi góc tia nhìn qua kính lái, dẫn tới điểm cắt trên mặt đường lệch đi hàng chục cm.',
          },
        ],
      },
      {
        id: 'a1-2',
        number: 'A1.2',
        title: 'Ước lượng vị trí bánh trước trái, bánh trước phải và bánh sau',
        basis: 'physics',
        objectives: [
          'Phân biệt chính xác vị trí hai bánh trước và hai bánh sau khi xe đi thẳng lẫn khi đánh lái.',
          'Không nhầm mép bánh xe với mép ngoài cùng của gương chiếu hậu và cản xe.',
        ],
        knowledge: [
          'Bánh trước trái nằm phía dưới khoảng chân trái người lái (lệch nhẹ ra ngoài so với bàn đạp côn) và nằm phía sau mép cản trước từ 60–90 cm tùy mẫu xe. Vì thế khi mũi xe qua vạch, bánh trước chưa chắc đã tới vạch.',
          'Bánh trước phải nằm ở phía xa tầm nhìn nhất từ ghế lái. Để không ước lượng sai, hãy kết hợp hai dữ liệu: (1) khoảng cách từ thân xe đến lề phải nhìn qua gương chiếu hậu phải; (2) hình dung bề rộng xe cộng thêm phần gương hai bên (mỗi bên gương nhô thêm khoảng 15–20 cm).',
          'Bánh sau luôn chạy thẳng phía sau bánh trước khi đi thẳng, nhưng khi đánh lái vào cua, **bánh sau cắt về phía trong vòng cua** so với vết bánh trước (lệch tâm bánh sau). Đó là lý do nhiều tài xế mới qua được đầu xe ở cổng hẹp hoặc vỉa hè nhưng lại cạ hông sau và lốp sau.',
        ],
        principle:
          'Ba trục tham chiếu phải tách bạch trong đầu: (1) Cản trước (nhô trước bánh trước), (2) Vệt bánh trước/sau (quyết định leo lề hay đè vạch), (3) Bề rộng phủ bì gồm cả gương (quyết định va quẹt khi qua khe hẹp).',
        whenToApply:
          'Áp dụng khi đi qua đường vệt bánh xe trong sân sát hạch, tránh ổ gà/nắp cống, rẽ sát vỉa hè hoặc lách qua cổng/cột hẹp.',
        driverViewpoint:
          'Kết hợp ảnh Loại A (qua kính lái) với Loại C (hai gương nhìn thẳng dọc thân xuống lốp sau) và Loại D (xuống xe nhìn thực tế bên ngoài).',
        observationGuide:
          'Khi đi thẳng: kiểm tra vết hở song song từ hông xe tới vạch qua hai gương. Khi vào cua: liếc gương phía BÊN TRONG khúc cua để canh khoảng hở của lốp sau.',
        realExample:
          'Một học viên rẽ phải từ đường lớn vào ngõ hẹp: đầu xe lọt thoải mái, nhưng do bẻ lái sớm khi gương phải còn ngang trụ cổng nên lốp sau phải leo lên bó vỉa và cánh cửa sau sượt sát trụ tường.',
        figureIds: ['fig-5-wheel-ext', 'fig-5-right-mirror'],
        steps: [
          'Nhận biết nhanh bề rộng thật xe đang tập: phổ biến xe sedan hạng B rộng ~1,7 m thân xe, tính cả 2 gương khoảng ~2,0–2,1 m (cần đo/tra đúng thông số xe thực tế).',
          'Đặt chai nhựa rỗng trước bánh trước trái và chạy thẳng từ từ để cảm nhận đúng vị trí lốp cán qua.',
          'Lặp lại với bánh trước phải (lùi chậm hoặc có người báo ngoài xe) để xóa cảm giác “bên phải luôn xa hơn thực tế”.',
          'Khi rẽ ở sân tập, dừng giữa cua xuống xem vết bánh sau nằm cách vạch trong bao xa so với bánh trước.',
        ],
        tips: [
          { text: 'Mép ngoài gương chiếu hậu luôn nhô ra hơn má lốp khoảng 15–20 cm mỗi bên.', basis: 'physics' },
          { text: 'Bánh sau luôn đi hẹp vào phía trong khi xe vào cua — càng đánh lái gắt, độ lệch càng lớn.', basis: 'physics' },
          { text: 'Tâm chân trái gần bàn đạp côn là gợi ý khá dễ nhớ vị trí bên trong của vệt lốp trước trái.', basis: 'experience', note: 'Chỉ đúng gần đúng, cần kiểm chứng bằng chai nhựa rỗng.' },
        ],
        neverDo: [
          'Không đánh lái rẽ gắt ngay khi đầu xe vừa ngang mép trụ cổng hoặc góc vỉa hè.',
          'Không chỉ nhìn bánh trước qua được ổ gà mà bỏ mặc phần cản trước hoặc gương.',
        ],
        practiceExercise:
          'Đặt 2 chai nhựa rỗng thành hàng ngang mô phỏng vệt bánh trái/phải. Tập chạy chậm cho lốp trái cán trúng chai trái, rồi đổi sang lốp phải cán chai phải mà không nhìn xuống sàn xe.',
        recommendedReps: '5 lượt cho bánh trái + 5 lượt cho bánh phải + 3 lượt rẽ qua góc vạch.',
        mistakes: [
          {
            mistake: 'Đánh giá sai bề rộng xe khi có xe máy đi song song bên phải',
            cause: 'Quên tính thêm phần gương chiếu hậu nhô ra ngoài lốp.',
            fix: 'Luôn chừa thêm biên tối thiểu ≥50 cm tính từ mép ngoài gương phải khi lách qua xe máy.',
          },
          {
            mistake: 'Cạ bánh sau vào vỉa hè khi rẽ phải gắt',
            cause: 'Đánh lái quá sớm trước khi vai/trụ B qua góc cua.',
            fix: 'Tiến thêm một nhịp ngắn đến khi gương/vai ngang góc vỉa rồi mới xoay lái dần và kiểm tra gương phải.',
          },
        ],
        memoryTip: '“Cản trước đi trước bánh · Gương rộng hơn thân · Cua gắt bánh sau cắt trong”.',
        passCriteria: [
          'Giải thích đúng độ lệch vết bánh sau khi rẽ trái/phải.',
          'Ước lượng trúng chai nhựa rỗng bằng cả bánh trước trái và bánh trước phải ít nhất 3/5 lần.',
        ],
        safetyPracticeNote: 'Chỉ dùng vật mềm (chai nhựa rỗng, cọc cao su) trong sân tập bằng phẳng, tốc độ ≤10 km/h.',
        quiz: [
          {
            id: 'qa1-3',
            category: 'Căn xe',
            question: 'Khi ô tô bẻ lái rẽ phải ở giao lộ hẹp, bánh xe nào có nguy cơ cắt sát và leo lên vỉa hè bên phải nhất?',
            options: [
              'Bánh trước trái',
              'Bánh trước phải',
              'Bánh sau phải',
              'Cả 4 bánh luôn đi trên cùng một đường cong giống nhau',
            ],
            correctIndex: 2,
            explanation: 'Khi vào cua, quỹ đạo bánh sau bên trong vòng cua (bánh sau phải khi rẽ phải) luôn cắt vào sâu hơn vết bánh trước.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương A1',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 4/5 câu (≥80%) và nắm vững sự khác biệt giữa mốc vật lý dùng chung với mốc riêng từng xe.',
      remediationList: [
        'Xem lại bảng 13 phương pháp mốc căn xe trong bài A1.1.',
        'Thực hành bài chai nhựa rỗng để kiểm chứng lại bánh trước trái/phải và lệch vết bánh sau.',
      ],
      questions: [
        {
          id: 'cta1-1',
          category: 'Căn xe',
          question: 'Phát biểu nào sau đây đúng nhất về việc dùng cần gạt mưa để căn bánh xe?',
          options: [
            'Mọi ô tô ở Việt Nam đều có điểm gạt mưa trùng bánh trước phải',
            'Cần gạt mưa chỉ là mốc tham khảo tạm thời trên đúng chiếc xe và tư thế ngồi đã tự đo kiểm chứng',
            'Chỉ cần chỉnh gương lại là điểm gạt mưa tự chuẩn cho mọi dòng xe',
            'Gạt mưa thay thế hoàn toàn gương chiếu hậu khi đỗ sát lề',
          ],
          correctIndex: 1,
          explanation: 'Độ dài, vị trí nghỉ của cần gạt và thị sai mắt người lái thay đổi theo từng xe và tư thế ghế.',
        },
        {
          id: 'cta1-2',
          category: 'Căn xe',
          question: 'Vùng mù cấu tạo nào dễ che khuất hoàn toàn một chiếc xe máy đi chéo ở giao lộ?',
          options: ['Kính chắn gió phía trên', 'Hai trụ A trái và phải', 'Đồng hồ tốc độ', 'Cần số'],
          correctIndex: 1,
          explanation: 'Trụ A chịu lực chắn chéo phía trước trái/phải tạo góc khuất đủ che trọn một xe máy hoặc người đi bộ.',
        },
        {
          id: 'cta1-3',
          category: 'Căn xe',
          question: 'Khi chạy đường thẳng ở tốc độ 50–70 km/h, bạn nên đặt ánh mắt ở đâu để xe chạy thẳng ổn định nhất?',
          options: ['Sát mép chân kính chắn gió', 'Điểm biến mất xa 30–100 m theo hình thang vạch làn', 'Ngay trên đầu cần gạt nước', 'Chăm chú nhìn liên tục vào gương phải'],
          correctIndex: 1,
          explanation: 'Nhìn xa giúp não bộ phát hiện độ lệch sớm và chỉ vi chỉnh vô lăng rất nhỏ, xe không bị lạng.',
        },
        {
          id: 'cta1-4',
          category: 'Căn xe',
          question: 'Khi đi qua khe hẹp giữa hai cột cổng, kích thước nào quyết định xe có lọt hay không?',
          options: ['Khoảng cách giữa hai vệt lốp', 'Chiều rộng phủ bì tính cả hai gương chiếu hậu đang mở', 'Chiều dài nắp capo', 'Chiều cao ăng-ten'],
          correctIndex: 1,
          explanation: 'Hai gương chiếu hậu nhô ra rộng nhất trên hầu hết xe du lịch nên là phần dễ va quẹt cột nhất.',
        },
        {
          id: 'cta1-5',
          category: 'Căn xe',
          question: 'Vì sao khi ngồi ghế trái và đặt tâm vô lăng đúng giữa làn đường, xe lại có xu hướng lệch sang bên phải?',
          options: [
            'Vì đường luôn nghiêng mạnh về bên phải',
            'Vì tâm vô lăng nằm lệch về bên trái thân xe, nên khoảng thân xe bên phải dài hơn bên trái',
            'Vì bánh xe phải quay chậm hơn',
            'Vì tay phải yếu hơn tay trái',
          ],
          correctIndex: 1,
          explanation: 'Người lái ngồi ở ghế trái; nếu mắt/vô lăng nằm ở trục giữa làn thì phần lớn chiều rộng xe bị đẩy sang nửa phải làn đường.',
        },
      ],
    },
  },
  {
    id: 'ch-a2',
    number: 18,
    displayNumber: 'A2',
    partCode: 'A',
    title: 'Căn khoảng cách và kích thước xe',
    shortTitle: 'Căn khoảng cách & kích thước',
    group: 'Phần A · Căn xe nâng cao',
    recommendedWeek: 'Tuần 3–4 (Chuyên sâu)',
    summary:
      'Làm chủ toàn diện việc ước lượng khoảng cách đầu, đuôi, trái, phải, giữa làn, đường hẹp, hai xe tránh nhau, sát xe máy, vào cổng, cột/hàng rào và bánh trước – bánh sau qua góc cua.',
    objectives: [
      'Biết cách xác định khoảng hở an toàn phía trước, phía sau và hai bên hông xe.',
      'Ước lượng thực tế chiều rộng xe và chừa biên an toàn cho gương, góc cản trước và đuôi xe.',
      'Nhận diện sớm nguy cơ bánh sau cắt góc vào phía trong khi ôm cua hẹp.',
    ],
    lessons: [
      {
        id: 'a2-1',
        number: 'A2.1',
        title: 'Căn đầu xe, đuôi xe, bên trái, bên phải và giữ giữa làn',
        basis: 'physics',
        objectives: [
          'Dừng cách tường/xe phía trước đúng khoảng an toàn mà không chạm cản trước.',
          'Ước lượng chính xác khoảng lùi đuôi xe khi không có camera lùi (hoặc khi camera bẩn/lệch).',
          'Giữ xe cân đối giữa làn bằng nguyên tắc nhìn xa và kiểm tra gương.',
        ],
        knowledge: [
          'Căn ĐẦU xe tiến sát xe phía trước: không có con số mét chung cho mọi xe vì chiều cao cản sau xe trước (xe máy, sedan, bán tải, xe tải) khác hẳn nhau. Tham chiếu phổ biến trên sedan là dừng khi còn nhìn thấy toàn bộ mép dưới lốp sau xe con phía trước (thường chừa đủ khoảng 1,5–2 m để đủ vòng tránh nếu xe trước chết máy). Khi tiến sát tường thấp hoặc cột bê tông bị che dưới chân kính lái, phải dừng sớm và xuống kiểm tra nếu chưa chắc.',
          'Căn ĐUÔI xe khi lùi: khoảng nhìn qua kính hậu bên trong luôn bỏ sót 3–6 m sát mặt đất ngay sau cốp xe đời cũ. Không được lùi nhanh chỉ dựa vào kính trong; luôn hạ kính nghe âm thanh nếu chỗ chật, quan sát cả hai gương ngoài, kết hợp camera/cảm biến (nếu xe có trang bị) và sẵn sàng xuống xe kiểm tra trực tiếp.',
          'Căn TRÁI – PHẢI – GIỮA LÀN: luôn ưu tiên giữ khoảng hở phía TRÁI nhỏ hơn phía phải một chút khi đi đường hai chiều không dải phân cách? KHÔNG — hãy giữ xe cân đối gần giữa làn và chừa biên an toàn cho CẢ xe đối diện bên trái lẫn xe máy/cửa xe mở bất ngờ bên phải. Khi chạy nhanh, nhìn xa 30–50 m để giữ hình thang hai vạch cân đối; khi cần xác nhận, liếc nhanh hai gương ngoài.',
        ],
        principle:
          'Khoảng cách an toàn không phải là dừng sát nhất có thể để “khoe căn giỏi”, mà là khoảng trống đủ để bạn xử lý nếu xe trước tụt dốc, chết máy, người đi bộ chen ngang hoặc chính mình nhả nhầm côn.',
        whenToApply:
          'Áp dụng hàng ngày khi dừng đèn đỏ, đỗ xe trước tường, lùi trong sân/hầm, chạy trên đường nhiều làn và đường quốc lộ hai chiều.',
        driverViewpoint:
          'Mắt nhìn tự nhiên Loại A qua kính lái kết hợp Loại C ở cả 3 gương (trái, phải, giữa).',
        observationGuide:
          'Phía trước: quan sát điểm tiếp đất bánh sau xe con phía trước. Hai bên: so bề rộng dải đường giữa hông xe và vạch qua hai gương ngoài. Phía sau: quét gương giữa + hai gương ngoài trước và trong khi lùi.',
        realExample:
          'Dừng sau một chiếc bán tải gầm cao ở đèn đỏ: người lái thấy mép cản sau bán tải nằm ngang tầm mắt nên tưởng còn xa, nhưng thực tế mũi sedan đã chui rất gần dưới thanh cản sắt. Cần dừng xa hơn khi đứng sau xe gầm cao/xe tải.',
        figureIds: ['fig-5-front-car', 'fig-5-pov-straight', 'fig-5-right-mirror'],
        steps: [
          'Tiến sát xe trước: giảm tốc từ sớm, chuyển chân hờ phanh, dừng khi mắt còn thấy mép dưới bánh sau xe con phía trước (xe tải/bán tải chừa thêm tối thiểu 1 m).',
          'Tiến sát tường: chậm tốc độ tối đa bằng côn/phanh, bật đèn pha (buổi tối) để quan sát độ thu hẹp của hai vệt sáng trên tường — khi chưa quen hãy kéo phanh tay xuống xem.',
          'Lùi sát vật cản: dừng hẳn → quan sát sau và 2 bên → vào số R → nhả côn cực chậm → nếu còn nghi ngờ, dừng và bước xuống xem hoặc nhờ người phụ đứng ngoài bên hông.',
          'Giữ giữa làn: nhìn xa 30–50 m, để tâm người lái hơi lệch về nửa trái làn một chút, kiểm tra chéo hai gương.',
        ],
        tips: [
          { text: 'Mẹo thấy mép dưới lốp sau xe trước chỉ là kinh nghiệm tham khảo với xe con gầm thấp — phải tăng khoảng cách khi sau xe tải/bán tải/xe buýt.', basis: 'experience' },
          { text: 'Đuôi xe luôn có vùng mù sát đất rộng; không bao giờ tin rằng nhìn gương trong trống là ngay sau cản sau không có trẻ nhỏ hay cột thấp.', basis: 'physics' },
        ],
        neverDo: [
          'Không dừng sát cản xe trước đến mức không nhìn thấy vạch dừng hay bánh sau xe trước (không đủ chỗ vòng tránh nếu xe trước hỏng).',
          'Không cố lùi hết cữ khi chưa nhìn rõ khoảng phía sau.',
        ],
        practiceExercise:
          'Đặt tường giả bằng thùng carton rỗng. Tập tiến dừng cách thùng 50–80 cm (5 lần) rồi lùi dừng cách thùng 50–80 cm (5 lần), mỗi lần xuống đo bằng thước dây.',
        recommendedReps: '5 lần tiến + 5 lần lùi có đo kiểm chứng.',
        mistakes: [
          { mistake: 'Đứng sát sau xe tải/xe ben dốc cầu', cause: 'Áp dụng máy móc mẹo căn xe con và quên xe tải có thể tụt dốc.', fix: 'Luôn chừa tối thiểu 1–2 thân xe khi dừng phía sau xe tải nặng trên đường dốc.' },
        ],
        memoryTip: '“Thấy bánh xe con mới dừng · Xe tải chừa xa hơn · Lùi nghi ngờ thì xuống xem”.',
        passCriteria: [
          'Dừng tiến trước vật cản mềm ở mức 50–100 cm ổn định 4/5 lần.',
          'Lùi dừng không chạm vật mềm và biết quét đủ 3 gương trước khi lùi.',
        ],
        safetyPracticeNote: 'Dùng thùng carton hoặc cọc mềm ở sân tập rộng, tuyệt đối không tập thử sát tường bê tông hay xe người khác.',
        quiz: [
          {
            id: 'qa2-1',
            category: 'Căn xe',
            question: 'Khi dừng đèn đỏ phía sau một chiếc xe tải thùng gầm cao, bạn cần xử lý khoảng cách đầu xe như thế nào?',
            options: [
              'Tiến sát hơn xe con vì xe tải có khoảng gầm thoáng',
              'Giữ khoảng cách xa hơn đáng kể so với khi sau xe con vì điểm khuất dưới gầm và nguy cơ tụt dốc',
              'Áp sát cho tới khi chạm bóng cản sau xe tải',
              'Cứ nhả phanh trôi tự do sát vào đuôi xe tải',
            ],
            correctIndex: 1,
            explanation: 'Xe tải gầm cao dễ gây đánh lừa thị giác về khoảng cách và có nguy cơ tụt dốc/chết máy nguy hiểm hơn xe con.',
          },
        ],
      },
      {
        id: 'a2-2',
        number: 'A2.2',
        title: 'Qua đường hẹp, tránh xe, đi sát xe máy, vào cổng & qua góc cua',
        basis: 'physics',
        objectives: [
          'Ước lượng nhanh khe hở an toàn tối thiểu khi qua đường hẹp, cổng nhà, cột trụ và hàng rào.',
          'Xử lý tự tin khi hai xe tránh nhau hoặc đi sát xe máy đông đúc ở Việt Nam.',
          'Phán đoán chính xác quỹ đạo bánh trước và bánh sau khi bẻ lái qua góc cua hẹp.',
        ],
        knowledge: [
          'Quy tắc chiều rộng phủ bì: chiều rộng xe con phổ thông khoảng 1,7–1,8 m thân xe, cộng thêm hai gương chiếu hậu là ~2,0–2,1 m. Để đi qua êm ở tốc độ chậm, mỗi bên gương cần ít nhất 20–30 cm biên an toàn (tức khe rộng ~2,5–2,7 m). Dưới mức này phải đi thật chậm, cụp gương khi cần (chỉ khi đường thẳng rất ngắn, còn người hỗ trợ bên ngoài) và sẵn sàng dừng nếu không chắc lọt.',
          'Nguyên tắc “Căn bên gần – Kiểm tra bên kia – Ưu tiên bên trái khi lái ngồi trái”: người ngồi ghế trái dễ căn chính xác khoảng cách phía TRÁI nhất vì ngồi sát bên đó. Khi lách qua khe hẹp hoặc tránh xe ngược chiều, giảm tốc, giữ xe thẳng rồi bám an toàn theo biên dễ kiểm soát hơn (nhưng luôn chừa khoảng cho xe máy phía phải).',
          'Đi sát xe máy: người lái xe máy ở Việt Nam có thể loạng choạng tránh ổ gà, mang áo mưa/hàng cồng kềnh hoặc đổi hướng bất ngờ. Khoảng hở tối thiểu mong muốn với xe máy đang chạy cùng chiều là ≥1,0 m (nếu buộc phải đi hẹp hơn thì giảm mạnh tốc độ xuống ~15–20 km/h, chân hờ phanh và tuyệt đối không bóp còi gắt ngay sát sau lưng làm họ giật mình đánh lái).',
          'Vào cổng nhà & cột trụ: căn theo góc mở rộng trước khi rẽ vào cổng (tránh ép sát trụ bên trong). Trước khi quay mũi vào cổng, đưa xe hơi lệch xa phía trụ cùng chiều rẽ để mở bán kính cua, giúp cả bánh trước lẫn bánh sau không cắt vào trụ cổng.',
        ],
        principle:
          'Trong không gian hẹp: GIẢM TỐC ĐỘ làm tăng độ chính xác thị giác gấp nhiều lần. Xe càng gần chướng ngại vật cứng (cột, tường, xe khác), tốc độ càng phải tiến gần về mức đi bộ (≤5–10 km/h).',
        whenToApply:
          'Khi đi vào hẻm dân cư, đường làng, cổng nhà riêng, cầu nhỏ, bãi xe cột bê tông và đường đô thị hẹp nhiều xe máy.',
        driverViewpoint:
          'Loại A nhìn thẳng qua khe trống giữa hai vật cản → Loại C quét liên tục hai gương ngoài khi gương ngang cột/xe khác.',
        observationGuide:
          'Nhìn TRƯỚC khi vào khe: ước lượng bề rộng trống bằng 1,5 lần bề rộng đầu xe. Trong lúc đi qua khe: tập trung vào góc cản trước và mép gương ngoài hai bên. Sau khi gương qua cột: kiểm tra thân sau/lốp sau trong gương.',
        realExample:
          'Đi qua đoạn đường có 2 hàng ô tô đỗ đối xứng, khe hở chỉ còn khoảng 2,4 m. Tài xế hạ tốc xuống số 1 (5–8 km/h), canh mép trái cách xe đỗ bên trái ~20 cm rồi liếc gương phải thấy dư ~20 cm nên đi qua gọn gàng không va chạm.',
        figureIds: ['fig-5-narrow-gap', 'fig-5-gate-entry', 'fig-5-gate-entry'],
        steps: [
          'Dừng hoặc giảm tốc sâu trước khi lọt vào khe hẹp/cổng.',
          'Ước lượng trực quan xem khe trống có lớn hơn bề rộng xe kèm 2 gương tối thiểu 40–50 cm không.',
          'Nếu vào cổng từ góc vuông: mở rộng cua sang phía đối diện (chỉ khi an toàn, không lấn làn xe đang lao tới) để bánh sau không cắt trụ.',
          'Đi thật chậm bằng số 1 (chân hờ phanh), quét liên tục gương trái – gương phải khi gương đi ngang chướng ngại.',
          'Nếu hai xe đối diện không cùng lọt: chủ động dừng sớm ở chỗ rộng hơn và nhường xe kia qua trước.',
        ],
        tips: [
          { text: 'Mắt người lái ngồi trái luôn cảm nhận biên TRÁI chính xác hơn biên phải.', basis: 'physics' },
          { text: 'Chớ bấm còi lớn ngay sát cạnh người đi xe máy già, phụ nữ hoặc xe chở hàng — dễ làm họ giật mình ngã vào hông xe bạn.', basis: 'experience' },
          { text: 'Bán kính quay vòng và độ nhô cản trước/sau khác nhau ở từng dòng xe, nên cổng hẹp phải thử mở rộng dần với người phụ quan sát.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'Không cố lách qua khe hẹp khi tốc độ trên 15 km/h.',
          'Không tranh đường với xe đối diện tại cổng cầu hẹp hay chỗ có xe đỗ.',
          'Không cụp gương vội trong khi đang rẽ qua nhiều chướng ngại dài vì bạn sẽ mất hoàn toàn tầm nhìn sườn sau.',
        ],
        practiceExercise:
          'Dựng 2 hàng cọc mềm rộng 2,5 m dài 8 m. Chạy qua thẳng 5 lần rồi thu hẹp còn 2,3 m (tốc độ ≤5 km/h), có người phụ đếm khoảng hở hai bên gương.',
        recommendedReps: '5 lượt thẳng khe 2,5 m + 3 lượt khe 2,3 m + 3 lượt rẽ vào cổng giả lập.',
        mistakes: [
          { mistake: 'Nhìn chăm chăm vào cột sắt sát xe', cause: 'Phản xạ tâm lý sợ va chạm khiến tay vô thức bẻ lái về đúng chỗ mắt đang nhìn (hiệu ứng hút mắt).', fix: 'Nhìn vào khoảng TRỐNG an toàn ở giữa khe đường mà bạn muốn thân xe đi qua.' },
        ],
        memoryTip: '“Chậm như đi bộ · Nhìn khoảng trống · Mở rộng góc cổng · Gương qua mới an tâm”.',
        passCriteria: [
          'Qua khe cọc mềm rộng 2,5 m liên tiếp 5/5 lần không chạm cọc.',
          'Không bị hiện tượng “nhìn cột lái vào cột” và biết chủ động nhường khi không đủ rộng.',
        ],
        safetyPracticeNote: 'Bài tập cổng hẹp và khe 2,3 m chỉ luyện bằng cọc tiêu mềm, tuyệt đối không tập bằng trụ cổng bê tông khi mới học.',
        quiz: [
          {
            id: 'qa2-2',
            category: 'Tình huống',
            question: 'Khi chạy vào khe hẹp giữa một hàng xe đỗ bên trái và một cột tường bên phải, bạn nên tập trung mắt vào đâu?',
            options: [
              'Nhìn chằm chằm vào cột tường bên phải',
              'Nhìn vào khoảng trống an toàn ở giữa khe để định hướng, đồng thời liếc nhanh hai gương kiểm tra khoảng hở',
              'Nhìn xuống cần số',
              'Nhìn qua vai ra phía sau',
            ],
            correctIndex: 1,
            explanation: 'Tay lái có xu hướng đi theo hướng mắt nhìn; nhìn vào khe trống an toàn và liếc chéo hai gương giúp giữ xe cân đối nhất.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương A2',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 3/4 câu (≥80%) trước khi sang bài căn xe đặc biệt A3.',
      remediationList: [
        'Xem lại quy tắc chiều rộng phủ bì (thân xe + 2 gương) và hiệu ứng nhìn cột đâm cột.',
        'Thực hành lại bài lùi/tiến với thùng carton rỗng có đo thước.',
      ],
      questions: [
        {
          id: 'cta2-1',
          category: 'Căn xe',
          question: 'Khi ước lượng khe đường hẹp cho xe sedan rộng thân ~1,75 m (tính cả gương ~2,05 m), độ rộng khe nào cho phép người mới qua êm ở tốc độ chậm?',
          options: ['1,8 m', '2,0 m', 'Từ 2,5 m trở lên', 'Không cần quan tâm đến độ rộng'],
          correctIndex: 2,
          explanation: 'Cần tối thiểu 20–30 cm biên an toàn mỗi bên ngoài mép gương (tức khe ~2,5–2,65 m) để đi qua không quá rủi ro.',
        },
        {
          id: 'cta2-2',
          category: 'Tình huống',
          question: 'Khi xe bạn vượt song song qua một xe máy đang đi cùng chiều ở đường phố hẹp, thao tác an toàn nhất là gì?',
          options: [
            'Tăng tốc lướt thật nhanh sát cạnh xe máy',
            'Bóp còi thật dài sát sau lưng xe máy',
            'Giảm tốc hợp lý, chừa khoảng hở rộng nhất có thể và đặt chân hờ phanh sẵn sàng',
            'Cụp gương phải để xe nhỏ lại',
          ],
          correctIndex: 2,
          explanation: 'Người đi xe máy dễ tránh ổ gà hoặc giật mình lệch lái; giảm tốc và chừa khoảng hở là phòng vệ tốt nhất.',
        },
        {
          id: 'cta2-3',
          category: 'Căn xe',
          question: 'Vì sao không thể chỉ nhìn qua gương chiếu hậu trong xe để khẳng định phía sau cản sau không có chướng ngại thấp?',
          options: [
            'Vì gương trong làm vật thể lộn ngược',
            'Vì kính hậu và cốp xe tạo vùng mù sát mặt đất kéo dài 3–6 m ngay phía sau xe',
            'Vì gương trong chỉ để nhìn trời',
            'Vì gương trong chỉ hoạt động ban đêm',
          ],
          correctIndex: 1,
          explanation: 'Trẻ nhỏ, cọc thấp hoặc bậc đá nằm sát mặt đất ngay sau đuôi xe hoàn toàn khuất khỏi gương giữa.',
        },
        {
          id: 'cta2-4',
          category: 'Căn xe',
          question: 'Nguyên tắc “Mở rộng cua” khi rẽ vào cổng nhà hẹp nhằm mục đích chính là gì?',
          options: [
            'Giúp xe chạy nhanh hơn khi qua cổng',
            'Tránh để bánh sau và hông xe bên trong vòng cua cắt sát vào trụ cổng',
            'Giúp đèn xe chiếu sáng hơn',
            'Giúp tiết kiệm xăng',
          ],
          correctIndex: 1,
          explanation: 'Bánh sau luôn cắt vào phía trong vòng cua; mở rộng góc tiếp cận giúp cả đầu lẫn đuôi xe lọt qua thẳng hơn.',
        },
      ],
    },
  },
  {
    id: 'ch-a3',
    number: 19,
    displayNumber: 'A3',
    partCode: 'A',
    title: 'Căn xe trong các tình huống đặc biệt',
    shortTitle: 'Căn xe tình huống đặc biệt',
    group: 'Phần A · Căn xe nâng cao',
    recommendedWeek: 'Tuần 4 (Chuyên sâu)',
    summary:
      'Xử lý chuẩn xác 10 bối cảnh căn xe khó thường gặp tại Việt Nam: sát lề phải không leo vỉa, sát dải phân cách, xe đỗ hai bên, cầu/cổng hẹp, ngõ nhỏ, chướng ngại vật, tránh xe ngược chiều, lùi qua góc cua và quay đầu không gian hẹp.',
    objectives: [
      'Đỗ sát lề phải 15–25 cm đúng quy định mà không cạ la-zăng hay leo vỉa hè.',
      'Biết chủ động dừng, nhờ người phụ báo tín hiệu chuẩn và xử lý lùi qua góc cua/quay đầu trong ngõ.',
    ],
    lessons: [
      {
        id: 'a3-1',
        number: 'A3.1',
        title: 'Sát lề phải, dải phân cách, cầu/cổng hẹp, ngõ nhỏ & quay đầu hẹp',
        basis: 'experience',
        objectives: [
          'Áp dụng đúng quy trình tiếp cận sát lề phải, dải phân cách và đường xe đỗ hai bên.',
          'Phối hợp nhịp nhàng với người hỗ trợ bên ngoài trong ngõ hẹp, lùi qua góc cua và quay đầu nhiều nhịp.',
        ],
        knowledge: [
          'Đi sát lề phải không leo vỉa hè: giảm tốc sớm, xi nhan phải, hơi chếch đầu vào lề ở góc rất nhỏ (5–10°), liếc gương chiếu hậu phải theo dõi dải mặt đường giữa hông xe và bó vỉa. Khi dải đường trong gương thu còn nhỏ đều (~15–25 cm thực tế tùy chỉnh gương đã hiệu chuẩn), trả lái thẳng từ từ. Nếu nghe/cảm thấy lốp cạ nhẹ mép vỉa hè thì lập tức đánh lái nhẹ RA ngoài rồi dừng, không cố rướn gas leo lên.',
          'Đi sát dải phân cách cứng: dải phân cách bên trái sát ghế lái nhưng có bó vỉa bê tông nhô thấp hoặc vũng cát/đá. Không nên chạy ép sát ≤20 cm ở tốc độ cao — giữ tối thiểu 40–50 cm biên hở để tránh vặt lốp hoặc chạm gương khi mặt đường mấp mô.',
          'Cầu hẹp, cổng hẹp, ngõ nhỏ và tránh xe đối diện: nếu cầu hẹp chỉ đủ 1 xe, nhường xe đã lên cầu trước hoặc theo biển báo nhường/ưu tiên qua đường hẹp. Trong ngõ nhỏ có xe đỗ hai bên, luôn quan sát trước xem điểm tránh rộng gần nhất ở đâu; nếu buộc phải lùi để nhường, thực hiện lùi chậm qua từng gương. Khi lùi qua góc cua, nhớ quy tắc ĐUÔI xe đi hướng nào xoay lái hướng đó và luôn đề phòng **đầu xe văng ngược ra phía ngoài** quệt vào tường đối diện.',
          'Quay đầu trong không gian hạn chế (kiểu chữ Y / 3 nhịp trở lên): chia nhỏ thành nhiều nhịp tiến – lùi ngắn thay vì cố đánh chết lái 1 lần làm cạ tường hoặc leo vỉa. Giữ tốc độ cực thấp, hết lái trước khi dừng hoàn toàn (hoặc đánh nhẹ lúc xe lăn cực chậm để bảo vệ trợ lực lái), trước mỗi lần đổi số 1↔R phải ĐẠP DỪNG HẲN XE.',
        ],
        principle:
          'Mọi không gian đặc biệt đều giải được bằng 3 nguyên tắc: Chậm hơn nữa · Chia nhỏ nhiều nhịp · Sẵn sàng dừng lại quan sát hoặc nhờ người phụ đúng vị trí an toàn.',
        whenToApply:
          'Khi đỗ sát vỉa hè phố, đi qua dải phân cách cầu vượt, đường làng có xe đỗ kín hai bên, lùi ra/vào hẻm chữ L hoặc quay đầu trong ngõ cụt.',
        driverViewpoint:
          'Loại C là chủ đạo (gương phải khi sát lề, gương trái/phải đổi liên tục khi lùi cua).',
        observationGuide:
          'Gương phải để chỉnh song song bó vỉa; góc gương trước để kiểm tra đầu xe khi quay đầu/lùi cua văng đầu; tín hiệu tay rõ ràng từ người phụ đứng chếch bên hông trước/sau (không đứng kẹp giữa xe và tường).',
        realExample:
          'Khi lùi ra khỏi ngõ chữ L hẹp, tài xế mải nhìn gương phải tránh góc tường phía sau mà quên đầu xe bên trái đang văng rộng quẹt thẳng vào hàng rào nhà đối diện. Luôn luân phiên kiểm tra: Đuôi (gương bên trong cua) → Đầu (góc cản phía ngoài cua).',
        figureIds: ['fig-5-align-right', 'fig-5-right-mirror', 'fig-5-gate-entry'],
        steps: [
          'Sát lề phải: bật xi nhan phải → giảm tốc → đưa xe chếch nhẹ → soi gương phải chỉnh song song (≤25 cm theo luật đỗ xe nơi cho phép) → trả thẳng lái và dừng.',
          'Tránh xe đối diện đường hẹp: phát hiện sớm vị trí rộng → chủ động dừng nhường nếu xe mình gần điểm rộng hơn hoặc xe kia đã tiến sâu vào đoạn hẹp.',
          'Lùi qua góc cua: dừng hẳn → quan sát toàn cảnh → vào R → lùi cực chậm → bắt đầu xoay lái khi bánh sau ngang góc cua → luân phiên liếc đuôi trong và góc đầu xe ngoài.',
          'Quay đầu nhiều nhịp: kéo/đẩy vô lăng sang trái tiến sát biên (chừa tối thiểu 0,5 m) → dừng hẳn → hết lái phải lùi chậm (canh gương sau & góc đầu trước) → dừng hẳn → vào số 1 tiến thoát.',
        ],
        tips: [
          { text: 'Quy tắc vàng lùi xe với người phụ: hạ kính lái, tắt nhạc, thống nhất trước ký hiệu tay (Trái · Phải · Chậm · Dừng) và người phụ KHÔNG đứng trực tiếp giữa xe với tường.', basis: 'physics' },
          { text: 'Nếu nghe tiếng “két/cộp” bất thường khi qua chỗ hẹp, DỪNG HẲN ngay lập tức — đừng cố rướn thêm ga.', basis: 'experience' },
          { text: 'Theo quy định pháp luật hiện hành (Luật 36/2024/QH15), khi dừng/đỗ sát lề phải nơi được phép, bánh xe gần nhất không được cách xa lề đường, vỉa hè quá 0,25 m.', basis: 'law', note: 'Kiểm tra biển cấm dừng/đỗ và vạch kẻ tại từng tuyến phố trước khi đỗ.' },
        ],
        neverDo: [
          'Không để người hỗ trợ đứng sau đuôi xe sát tường hoặc trước mũi xe khi đang đề-pa/lùi.',
          'Không chuyển số tiến (1) sang lùi (R) hoặc ngược lại khi bánh xe còn đang lăn.',
          'Không cố rướn ga leo vỉa hè khi bánh xe đã cạ nhẹ vào bó vỉa.',
        ],
        practiceExercise:
          'Dựng 2 bài sân tập bằng cọc mềm: (1) Đỗ song song sát vạch lề 15–25 cm; (2) Quay đầu chữ Y trong sân giả lập rộng 6,5–7 m không chạm cọc.',
        recommendedReps: '5 lượt đỗ sát lề + 4 lượt quay đầu nhiều nhịp + 3 lượt lùi qua góc cua.',
        mistakes: [
          { mistake: 'Cố quay đầu 1 nhịp trong đường hẹp rồi kẹt mũi xe vào hàng rào', cause: 'Ngại phiền xe sau hoặc nóng vội.', fix: 'Chấp nhận thực hiện 3–5 nhịp gọn gàng an toàn — tài xế kinh nghiệm luôn chọn cách ít rủi ro nhất.' },
          { mistake: 'Văng đầu xe khi lùi qua góc cua', cause: 'Chỉ nhìn phía sau nơi đuôi xe tiến vào mà bỏ quên biên văng của đầu xe ngược hướng.', fix: 'Cứ mỗi 1–2 giây liếc kiểm tra cả góc cản trước phía đối diện hướng rẽ.' },
        ],
        memoryTip: '“Sát lề soi gương phải · Lùi cua coi đầu văng · Quay đầu hẹp chia nhiều nhịp · Không chắc thì xuống xem”.',
        passCriteria: [
          'Đỗ sát vạch lề trong khoảng 15–25 cm (đo thật) mà không đè vạch.',
          'Quay đầu và lùi qua góc cua mềm không va chạm cọc, biết đạp dừng hẳn trước mỗi lần đổi số 1↔R.',
        ],
        safetyPracticeNote: 'Chỉ tập quay đầu sát tường hoặc lùi qua ngõ hẹp thực tế khi đã có giáo viên hoặc người phụ lành nghề hỗ trợ tín hiệu.',
        quiz: [
          {
            id: 'qa3-1',
            category: 'Căn xe',
            question: 'Khi bạn đánh hết lái phải để lùi đuôi xe sang phải qua góc cua hẹp, góc đầu xe phía nào sẽ văng rộng ra ngoài dễ va quẹt nhất?',
            options: ['Góc đầu xe bên phải', 'Góc đầu xe bên trái', 'Đuôi xe bên trái', 'Đầu xe không dịch chuyển sang ngang'],
            correctIndex: 1,
            explanation: 'Khi quay quanh trục bánh sau về bên phải, mũi xe văng rộng sang bên ngược lại (bên trái).',
          },
          {
            id: 'qa3-2',
            category: 'Luật giao thông',
            question: 'Khi đỗ xe ô tô sát lề đường, vỉa hè bên phải theo chiều đi của mình ở nơi được phép đỗ, khoảng cách tối đa từ bánh xe gần nhất tới lề là bao nhiêu?',
            options: ['Không quá 0,25 m (25 cm)', 'Không quá 0,50 m (50 cm)', 'Không quá 1,0 m', 'Không có quy định cụ thể'],
            correctIndex: 0,
            explanation: 'Luật Trật tự, an toàn giao thông đường bộ quy định bánh xe gần nhất không cách xa lề đường, vỉa hè quá 0,25 m.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương A3',
      totalPoints: 100,
      passScore: 80,
      criteriaNote: 'Đạt tối thiểu 3/3 câu (≥80%) để nắm chắc các quy tắc an toàn không gian đặc biệt.',
      remediationList: ['Ôn lại bài A3.1 về người phụ an toàn, quay đầu nhiều nhịp và văng đầu xe khi lùi cua.'],
      questions: [
        {
          id: 'cta3-1',
          category: 'Tình huống',
          question: 'Vị trí đứng nào AN TOÀN cho người phụ đang xi-nhan hướng dẫn bạn lùi vào ngõ hẹp?',
          options: [
            'Đứng sát giữa đuôi xe và bức tường phía sau',
            'Đứng chếch bên hông ngoài quỹ đạo xe và luôn nằm trong tầm mắt/gương của người lái',
            'Ngồi xổm ngay sau bánh sau để nhìn rõ hơn',
            'Đứng chắn ngang trước đầu xe trong khi xe lùi rồi chạy theo',
          ],
          correctIndex: 1,
          explanation: 'Tuyệt đối không để người phụ đứng trong vùng kẹp giữa xe và tường/xe khác hoặc ở vị trí tài xế không nhìn thấy.',
        },
        {
          id: 'cta3-2',
          category: 'Kỹ thuật',
          question: 'Trước khi chuyển từ số 1 sang số R (hoặc từ R về 1) trong khi quay đầu xe nhiều nhịp, bắt buộc phải làm gì?',
          options: ['Rà nhẹ côn trong lúc xe vẫn đang lăn chậm', 'Đạp phanh cho xe DỪNG HẲN hoàn toàn', 'Bấm còi 2 tiếng', 'Kéo phanh tay khi xe chạy 10 km/h'],
          correctIndex: 1,
          explanation: 'Vào số ngược chiều khi xe còn lăn sẽ gây va đập hộp số/đồng tốc, giật mạnh và dễ mất kiểm soát trong ngõ hẹp.',
        },
        {
          id: 'cta3-3',
          category: 'Căn xe',
          question: 'Khi chạy trên đường có dải phân cách cứng ở tốc độ 50–60 km/h, có nên bám sát bó vỉa ≤15 cm để tránh xe máy bên phải không?',
          options: [
            'Có, càng sát dải phân cách càng tốt',
            'Không, cần giữ khoảng hở hợp lý (tối thiểu ~40–50 cm) để tránh sập gờ, chạm đá hay quệt gương khi mặt đường xấu',
            'Chạy bánh trái đè hẳn lên vạch/bó vỉa',
            'Không cần quan sát bên trái',
          ],
          correctIndex: 1,
          explanation: 'Ép quá sát dải phân cách cứng tạo nguy cơ nổ lốp, quẹt mâm và không còn biên xử lý nếu phải tránh bất ngờ.',
        },
      ],
    },
  },
  {
    id: 'ch-a4',
    number: 20,
    displayNumber: 'A4',
    partCode: 'A',
    title: 'Hiệu chỉnh mốc căn trên xe tập lái',
    shortTitle: 'Hiệu chỉnh mốc cá nhân',
    group: 'Phần A · Căn xe nâng cao',
    recommendedWeek: 'Tuần 3–4 (Bài thực hành bắt buộc)',
    summary:
      'Quy trình thực hành chuẩn để tạo Bảng mốc căn cá nhân riêng cho từng chiếc xe tập lái (chỉnh ghế → vô lăng → gương → vị trí mắt → cọc tiêu → đối chiếu trong/ngoài). Không dùng bảng mốc cố định chung cho mọi xe.',
    objectives: [
      'Tự hoàn thiện thiết lập ghế – vô lăng – gương cố định để góc nhìn lặp lại giống hệt nhau mỗi buổi học.',
      'Xây dựng và lưu lại Bảng mốc căn cá nhân thực tế có đo bằng thước dây cho chính chiếc xe đang lái.',
    ],
    lessons: [
      {
        id: 'a4-1',
        number: 'A4.1',
        title: 'Bài thực hành xây dựng bảng mốc căn cá nhân cho từng chiếc xe',
        basis: 'vehicle-specific',
        objectives: [
          'Chuẩn hóa vị trí mắt trước khi ghi mốc.',
          'Đối chiếu trực tiếp góc nhìn trong khoang lái với vị trí cọc tiêu thật bên ngoài ở nhiều khoảng cách.',
        ],
        knowledge: [
          'Bí quyết của tài xế kinh nghiệm không phải là thuộc nhiều mẹo kính lái, mà là **mỗi khi đổi xe mới họ luôn dành 10–15 phút làm quen để hiệu chỉnh lại cảm giác mắt**. Với người mới học, việc ghi rõ ra Bảng mốc căn cá nhân (ngay phía dưới bài học này) giúp tiết kiệm rất nhiều buổi tập và loại bỏ hoàn toàn thói quen đoán mò.',
          'Thứ tự hiệu chỉnh luôn bắt buộc: (1) Ghế lái trước – sau theo chân côn; (2) Độ ngả lưng và cao ghế (vừa tầm quan sát, không ép kịch trần); (3) Vô lăng; (4) Ba gương chiếu hậu; (5) Thắt dây an toàn rồi giữ nguyên tư thế mắt mới bắt đầu đặt cọc tiêu đo.',
        ],
        principle:
          'Mọi con số ghi trong Bảng mốc căn cá nhân chỉ có hiệu lực với đúng CẶP (Người lái + Tư thế ghế + Chiếc xe) đó. Khi đổi xe, đổi giày đế dày khác hoặc chỉnh lại độ cao ghế, phải kiểm tra nhanh lại ngay.',
        whenToApply:
          'Làm ngay buổi đầu với xe tập lái mới, làm lại trước ngày thi trên xe sát hạch (nếu được phép tập sân) và khi nhận xe gia đình đầu tiên.',
        driverViewpoint:
          'Loại A (ngồi yên chụp/ghi lại mốc trên kính lái) đối chiếu trực tiếp với Loại D (ra ngoài đo bằng thước dây).',
        observationGuide:
          'Đánh dấu vị trí cọc ở ít nhất 3 cự ly bên phải (0 cm trùng lốp, +30 cm, +60 cm) và 2 cự ly phía trước (mũi xe biến mất dưới chân kính lái, cách 2 m).',
        realExample:
          'Học viên cao 1,75 m lưu sẵn bảng mốc của chiếc sedan tập lái số 12. Khi sang thi trên xe khác đời mới hơn, chỉ cần lặp lại bước đặt 1 cọc ở góc vạch trước buổi chạy thử là hiệu chỉnh lại xong trong 5 phút.',
        figureIds: ['fig-1-cockpit', 'fig-5-pov-cones', 'fig-5-wheel-ext'],
        steps: [
          'Chỉnh ghế: đạp hết bàn đạp côn sao cho gối vẫn hơi chùng (~120–130°), lưng tựa sát đệm ghế.',
          'Chỉnh vô lăng: đưa 2 tay thẳng tự nhiên, cổ tay gác thoải mái lên đỉnh vành vô lăng (vị trí 12 giờ).',
          'Chỉnh 3 gương chiếu hậu: gương trái/phải thấy 1/4–1/5 phần hông sau xe và đường chân trời ở gần giữa chiều cao gương; gương giữa nhìn trọn kính sau.',
          'Thắt dây an toàn và ghi nhận vị trí mắt chuẩn (ví dụ: mắt cách trần xe ~1 nắm tay, KHÔNG thấy mép capo phải).',
          'Đặt cọc tiêu mềm tại vị trí: (a) Trước tâm lốp trái cách 3 m; (b) Trước tâm lốp phải cách 3 m; (c) Cách lề phải 25 cm và 50 cm; (d) Sát trước mũi xe rồi kéo ra xa đến khi vừa thấy đáy cọc trên chân kính lái.',
          'Ngồi lại ghế đúng tư thế, ghi lại từng mốc quan sát thực tế và khoảng cách đo bằng thước vào **Bảng mốc căn cá nhân** bên dưới.',
        ],
        tips: [
          { text: 'Nên ghi rõ số nấc trượt ghế / mốc độ ngả lưng để mỗi lần lên xe tập chỉnh lại nhanh và lặp lại y hệt góc nhìn cũ.', basis: 'experience' },
          { text: 'Có thể dùng nút “Xuất PDF” để in Bảng mốc căn cá nhân mang theo kẹp trong sổ học lái.', basis: 'vehicle-specific' },
        ],
        neverDo: [
          'Không dán băng keo hoặc viết bút dạ dày đặc lên kính chắn gió che khuất tầm nhìn (vừa nguy hiểm vừa phạm quy khi thi sát hạch).',
          'Không dùng chung bảng mốc của bạn cùng lớp có chiều cao khác mình.',
        ],
        practiceExercise:
          'Điền đầy đủ tối thiểu 4 dòng vào Bảng mốc căn cá nhân ngay dưới bài học này sau khi đã tự đo cọc tiêu mềm trên xe thực tế.',
        recommendedReps: '1 buổi hiệu chỉnh kỹ 20 phút cho mỗi chiếc xe bạn cầm lái.',
        mistakes: [
          { mistake: 'Đặt cọc đo xong rồi mới nhớ chỉnh lại độ cao ghế', cause: 'Bỏ qua bước chuẩn hóa tư thế trước.', fix: 'Chỉnh ghế – vô lăng – gương – thắt dây an toàn XONG hẳn mới bắt đầu đặt cọc và ghi mốc.' },
        ],
        memoryTip: '“Ghế chuẩn · Gương chuẩn · Mắt yên · Đo cọc thật · Ghi bảng riêng”.',
        passCriteria: [
          'Lưu hoàn chỉnh thông tin xe và ít nhất 4 mốc đo thật vào Bảng mốc căn cá nhân.',
          'Kiểm chứng lại sau 1 tuần: dừng xe vẫn sai số dưới 20 cm so với ghi chép.',
        ],
        safetyPracticeNote: 'Chỉ thực hiện trong sân tập phẳng, vắng người, xe kéo phanh tay chắc chắn khi bước xuống đo.',
        quiz: [
          {
            id: 'qa4-1',
            category: 'Căn xe',
            question: 'Thứ tự nào đúng nhất khi bắt đầu bài thực hành hiệu chỉnh mốc căn cá nhân trên một chiếc xe tập mới?',
            options: [
              'Đặt cọc đo mốc ngay rồi mới chỉnh ghế sau',
              'Chỉnh ghế → Vô lăng → 3 gương → Thắt dây an toàn → Đặt cọc đo và ghi mốc',
              'Chỉ cần mở gương phải là đủ',
              'Xin bảng mốc của học viên khác chép lại',
            ],
            correctIndex: 1,
            explanation: 'Ghế, vô lăng và gương cố định vị trí mắt rồi mới đo được các mốc lặp lại chính xác.',
          },
        ],
      },
    ],
    chapterTest: {
      title: 'Kiểm tra tổng hợp Chương A4',
      totalPoints: 100,
      passScore: 100,
      criteriaNote: 'Hoàn thành câu hỏi và tự điền Bảng mốc căn cá nhân cho xe đang học.',
      remediationList: ['Hoàn thiện 4 bước chỉnh ghế – vô lăng – gương và đo lại cọc tiêu mềm với giáo viên.'],
      questions: [
        {
          id: 'cta4-1',
          category: 'Căn xe',
          question: 'Khi đổi từ xe tập lái sedan đời cũ sang một mẫu xe khác để chuẩn bị lái độc lập, bạn cần làm gì với Bảng mốc căn cá nhân cũ?',
          options: [
            'Áp dụng nguyên xi không cần kiểm tra',
            'Coi bảng cũ là tham khảo cách làm, và dành 10–15 phút đo hiệu chỉnh lại mốc mới cho đúng chiếc xe mới',
            'Chỉ cần tăng tốc độ nhanh hơn để quen xe',
            'Dán băng keo kín kính chắn gió',
          ],
          correctIndex: 1,
          explanation: 'Mỗi xe có chiều dài đầu xe, góc nghiêng kính và vị trí ghế khác nhau nên bắt buộc hiệu chỉnh lại.',
        },
      ],
    },
  },
];
