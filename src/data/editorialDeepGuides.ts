/**
 * Bộ dữ liệu hướng dẫn chuyên sâu biên tập mới:
 * - 9 phương pháp căn xe Toyota Vios 2014–2018 (đủ 8 tiêu chí/phương pháp)
 * - Quy trình 9 bước tự hiệu chỉnh căn xe an toàn trong sân vắng
 * - Chẩn đoán 6 triệu chứng khi khởi hành đường bằng
 * - Hướng dẫn riêng 9 điểm cho từng lần chuyển số (1→2, 2→3, 3→4, 4→5, leo dốc, xuống dốc, kẹt xe, giảm tốc nhanh)
 * - Ma trận 12 tình huống phối hợp côn – phanh (6 câu hỏi kỹ thuật)
 * - 8 kịch bản đánh lái và vào cua
 * - Bảng tra cứu nhanh thao tác thực tế
 */

export interface AlignmentMethod8 {
  id: string;
  name: string;
  principle: string;
  howToFindPoint: string;
  observationGuide: string;
  howToCalibrate: string;
  whenToUse: string;
  whenNotToUse: string;
  commonError: string;
  mirrorRecheckTip: string;
}

export const VIOS_9_ALIGNMENT_METHODS: AlignmentMethod8[] = [
  {
    id: 'm1-steering',
    name: '1. Căn theo vị trí vô lăng',
    principle:
      'Người lái ngồi lệch trái khoảng 36 cm so với tâm Vios. Tâm vô lăng tương ứng gần vùng tâm đùi/thân người lái, giúp tạo đường trục tham chiếu thẳng về phía trước.',
    howToFindPoint:
      'Giữ vô lăng thẳng đứng (đáy chấu ở vị trí 6 giờ), nhìn thẳng qua tâm logo Toyota chiếu xuống mặt đường cách đầu xe 5–8 m.',
    observationGuide:
      'Dùng điểm giữa vô lăng để ước lượng làn đường có đang nằm cân đối quanh thân mình không; tránh cúi sát hoặc nghiêng đầu khi đối chiếu.',
    howToCalibrate:
      'Đặt một sợi dây hoặc vạch phấn dài trên sân phẳng, chạy chậm thẳng sao cho hai bánh trước kẹp đúng hai bên vạch (vạch nằm giữa xe). Ghi nhận vị trí vạch cắt qua đỉnh vô lăng.',
    whenToUse: 'Chạy đường thẳng ổn định, giữ xe cân bằng giữa làn rộng và luyện cảm giác lái thẳng.',
    whenNotToUse: 'Đang ôm cua, đi qua khe hẹp sát tường, hoặc mới đánh lái chưa trả thẳng bánh.',
    commonError: 'Nghĩ rằng mép trái vô lăng luôn trùng đúng bánh trước trái ở mọi cự ly.',
    mirrorRecheckTip: 'Liếc nhanh gương trái và phải xem vạch kẻ hai bên làn có song song và cách thân xe đều không.',
  },
  {
    id: 'm2-left-foot',
    name: '2. Căn theo bàn chân trái & tư thế ngồi',
    principle:
      'Hốc bánh trước trái trên Vios nằm gần thẳng hàng với vùng ngoài của bàn chân trái khi đạp nghỉ hoặc đặt trên chỗ gác chân.',
    howToFindPoint:
      'Ngồi đúng tư thế tựa lưng ghế, cảm nhận vị trí gác chân trái rồi dóng thẳng tia nhìn lên mặt đường ngay trước mũi cản.',
    observationGuide:
      'Tạo cảm giác không gian dưới sàn thay vì nhìn xuống bàn chân; giữ mắt nhìn xa 10–15 m trên hướng bánh đi qua.',
    howToCalibrate:
      'Đặt chai nước rỗng hoặc cọc xốp trên sân vắng, lăn chậm số 1 và nhắm cho gót chân trái hướng thẳng qua chai. Dừng xe, kéo phanh tay rồi xuống xem bánh trước trái đè hay lệch bao nhiêu cm.',
    whenToUse: 'Tránh ổ gà, nắp cống, đinh, gờ giảm tốc nhỏ ở phía bên trái.',
    whenNotToUse: 'Khi em đang ngồi vặn người, đổi ghế chưa chỉnh hoặc căn bánh phải.',
    commonError: 'Cúi đầu nhìn bàn chân hoặc tưởng mũi xe trùng sát chỗ đặt chân (thực tế bánh nằm trước chân hơn 1 m).',
    mirrorRecheckTip: 'Sau khi qua chướng ngại hoặc sát vạch trái, nhìn gương trái để xác nhận bánh sau trái cũng đã qua sạch.',
  },
  {
    id: 'm3-apillar',
    name: '3. Căn theo trụ A trái và phải',
    principle:
      'Hai trụ A là khung biên của kính lái. Điểm giao giữa chân trụ A và mép táp-lô tạo thành mốc thị giác gần góc đầu xe.',
    howToFindPoint:
      'Quan sát góc nhọn dưới cùng bên trong của trụ A giao với đường viền chân kính.',
    observationGuide:
      'Không nhìn chằm chằm vào trụ A mà dùng nó để đối chiếu vị trí vạch kẻ đường cắt ngang góc kính. Khi vào cua trái, chủ động nghiêng nhẹ người để tránh điểm mù trụ A che khuất người đi bộ/xe máy.',
    howToCalibrate:
      'Dừng song song cách vạch biên trái 20–30 cm trong sân tập; đánh dấu vị trí vạch cắt vào chân trụ A theo đúng tầm mắt của em.',
    whenToUse: 'Định vị biên làn trái, ước lượng góc rẽ rộng và phát hiện vùng khuất tầm nhìn khi vào cua.',
    whenNotToUse: 'Dùng để khẳng định khoảng cách sát cột tường hay xe máy bên phải (dễ lệch 15–30 cm theo chiều cao ngồi).',
    commonError: 'Coi trụ A như đường thẳng đứng xuống đúng mép bánh xe — thực tế trụ A vát nghiêng và có bề rộng tạo góc khuất lớn.',
    mirrorRecheckTip: 'Luôn kiểm tra lại khoảng hở ngang bằng gương ngoài và ngoái nhẹ khi rẽ qua vạch người đi bộ.',
  },
  {
    id: 'm4-mirrors',
    name: '4. Căn theo gương chiếu hậu trái và phải',
    principle:
      'Gương ngoài nhìn trực tiếp dọc theo sườn xe, bánh sau và mép vạch kẻ dưới mặt đường nên không bị sai lệch phối cảnh nắp capo như khi nhìn thẳng.',
    howToFindPoint:
      'Chỉnh gương sao cho mép trong gương chỉ thấy khoảng 1/5 thân xe (vừa chạm tay nắm cửa sau), 4/5 còn lại mở ra làn kế bên.',
    observationGuide:
      'Dùng gương để đọc độ song song giữa thân xe với vạch đường/bó vỉa và kiểm tra khoảng trống ngang trước khi qua khe hẹp hoặc lùi đỗ.',
    howToCalibrate:
      'Đỗ xe cách vạch sơn 30 cm rồi ngồi vào ghế quan sát hình ảnh khoảng cách đó trong gương trái và phải để "lập chuẩn" mắt nhớ.',
    whenToUse: 'Tất cả tình huống căn hở ngang, lùi thẳng/ghép chuồng, đỗ song song sát vỉa cao, qua cổng hẹp.',
    whenNotToUse: 'Không thay thế quan sát phía trước cản và góc chéo điểm mù trụ C khi chuyển làn nhanh.',
    commonError: 'Lệ thuộc hoàn toàn vào gương cầu lồi gắn thêm làm ước lượng khoảng cách xa hơn thực tế.',
    mirrorRecheckTip: 'Khi đỗ sát vỉa cao, hạ nhẹ gương phải xuống thấy rõ mép bánh sau trước khi trả thẳng lái.',
  },
  {
    id: 'm5-hood-edge',
    name: '5. Căn theo đầu nắp capo (ước lượng cản trước)',
    principle:
      'Trên Toyota Vios 2014–2018 có phần mũi dốc xuống dưới nên người ngồi ghế lái không thấy trực tiếp cản trước. Ta ước lượng qua đường chân nắp capo che lấp vật cản phía trước.',
    howToFindPoint:
      'Ngồi tựa ghế thẳng lưng, xem mép dưới cùng của kính/capo vừa chạm đến phần nào của xe trước hoặc chân tường (ví dụ đáy lốp, cản sau hay biển số).',
    observationGuide:
      'Dùng khi tiến chậm dừng sau xe khác hoặc sát tường. Vẫn phải nhớ rằng mỗi độ cao ghế và độ dốc mặt đường làm thay đổi khoảng cách thực tế 30–60 cm.',
    howToCalibrate:
      'Trên sân phẳng, đặt thùng xốp hoặc vật mềm rồi tiến thật chậm tới khi thấy mép capo vừa chạm đáy vật. Kéo phanh tay, xuống đo khoảng cách thật từ cản trước Vios đến vật.',
    whenToUse: 'Dừng sau đuôi xe khác trong phố, tiến gần vạch dừng hoặc tường bãi đỗ ở tốc độ bò chậm.',
    whenNotToUse: 'Khi xe trước là xe gầm cao (SUV/xe tải) hoặc đang lên/xuống dốc gắt làm sai hoàn toàn góc che khuất.',
    commonError: 'Cố dừng sát theo "mẹo thấy nửa biển số" khi đi xe lạ hoặc người ngồi thấp hơn làm quẹt cản trước.',
    mirrorRecheckTip: 'Dừng ở khoảng an toàn: đường bằng phố đông nên thấy trọn đáy lốp sau xe trước chạm mặt nhựa (thường tầm 2,5–3 m tùy ghế).',
  },
  {
    id: 'm6-wiper-cowl',
    name: '6. Căn theo chân kính chắn gió & vị trí gạt mưa',
    principle:
      'Các chi tiết cố định trên chân kính (như khớp nối gạt mưa phải, tâm kính hoặc gân capo) tạo thành một điểm ngắm trên tia nhìn từ mắt lái xuống vệt bánh phải.',
    howToFindPoint:
      'Đứng thẳng lưng, dóng mắt từ chính giữa tầm mắt qua chân kính để tìm xem vị trí vệt bánh trước phải cắt qua gần vùng nào (thường lệch phải tâm kính, gần mốc gạt mưa phụ trên nhiều xe).',
    observationGuide:
      'Chỉ dùng làm "đường gợi ý ban đầu" để tập mắt quen khoảng cách bên phải. Mắt chính vẫn phải nhìn xa về phía làn đường, không dán xuống gạt mưa.',
    howToCalibrate:
      'Dán miếng băng keo giấy nhỏ tạm thời trên chân kính sau khi tự thử chai nước trên sân phẳng; đổi người lái hoặc đổi ghế phải gỡ ra hiệu chuẩn lại.',
    whenToUse: 'Tập làm quen cảm giác bánh trước phải trong tuần đầu thực hành trên sân vắng.',
    whenNotToUse: 'Không tin mù quáng vào mốc của người khác trên mạng hoặc khi đi qua đường cong/lên dốc.',
    commonError: 'Khẳng định "ốc gạt nước luôn đè đúng bánh phải" — thực tế lệch chiều cao mắt 10 cm có thể làm sai vị trí bánh 20–30 cm.',
    mirrorRecheckTip: 'Luôn kiểm tra lại bằng gương phải xem lề đường hay vạch kẻ cách mép hông xe bao nhiêu.',
  },
  {
    id: 'm7-horizon-lines',
    name: '7. Căn theo đường chân trời & vạch đường xa',
    principle:
      'Não người định hướng xe thẳng cực chính xác khi nhìn vào điểm tụ xa (nơi hai vạch làn thu hẹp lại) thay vì nhìn sát trước đầu xe.',
    howToFindPoint:
      'Nâng tầm mắt lên ngang đường chân trời, đặt tâm làn đường mình muốn đi thẳng vào phía trước người lái rồi chỉnh vô lăng cực nhỏ.',
    observationGuide:
      'Cách nhìn này giúp xe lướt êm thẳng tắp trên đường rộng, quốc lộ và cao tốc mà không bị lảo đảo qua lại.',
    howToCalibrate:
      'Chạy đường thẳng vắng ở tốc độ vừa, thử luân phiên nhìn sát capo (xe dễ đảo) so với nhìn xa 50–100 m (xe tự thẳng hơn).',
    whenToUse: 'Đi đường thẳng tốc độ vừa/cao, vào cua đường thoáng và giữ xe cân giữa làn.',
    whenNotToUse: 'Không đủ để căn chính xác khoảng cách từng centimet khi lọt cổng hẹp hay đỗ sát bó vỉa.',
    commonError: 'Sợ quẹt lề nên dán mắt xuống sát mép mũi xe khiến tay lái luôn giật giật và trôi sát lề phải.',
    mirrorRecheckTip: 'Cứ 5–7 giây quét nhanh một lượt gương trái, gương giữa, gương phải để xác nhận xe không trôi làn.',
  },
  {
    id: 'm8-body-edges',
    name: '8. Căn theo mép thân xe & bề rộng qua gương',
    principle:
      'Hai gương chiếu hậu ngoài của Vios nhô rộng hơn thân xe mỗi bên khoảng 10–12 cm, tổng bề ngang phủ gương tầm 1,92–1,96 m. Nếu hai gương đi qua gọn thì thân xe chắc chắn lọt.',
    howToFindPoint:
      'Nhìn đồng thời mép ngoài gương trái và mép ngoài gương phải khi tiến chậm vào khe hẹp giữa hai xe hoặc hai trụ cổng.',
    observationGuide:
      'Chỉ áp dụng khi xe đi thẳng qua khe đều hai bên; nhớ gập gương chỉ khi cực hẹp và đã có người đứng ngoài dẫn hướng.',
    howToCalibrate:
      'Tập trên sân với 2 cặp cọc mềm đặt rộng hơn gương khoảng 40 cm rồi thu dần xuống 20–25 cm ở tốc độ bò chậm.',
    whenToUse: 'Đi qua cổng nhà hẹp, ngõ có xe đỗ hai bên, trạm thu phí hẹp, khe tránh xe đối diện.',
    whenNotToUse: 'Khi đang đánh lái xoay thân xe — lúc này góc cản trước và hông sau có thể quét ra rộng hơn gương.',
    commonError: 'Quên tính độ quét đuôi/góc đầu khi rẽ vào cổng hẹp hoặc thấy gương lọt nên vội bẻ lái sớm.',
    mirrorRecheckTip: 'Luôn chậm về số 1 bò bằng côn; nếu không chắc lọt thì dừng hẳn, hạ kính hoặc nhờ người xuống xi-nhan.',
  },
  {
    id: 'm9-external-ref',
    name: '9. Căn theo vật chuẩn bên ngoài (cột, xe đỗ, vạch dừng)',
    principle:
      'Dùng các mốc cố định có vị trí thật ngoài xe (bó vỉa, tay nắm xe bên cạnh, cột bê tông, bóng đèn pha phản chiếu lên đuôi xe trước hoặc tường) để đối chiếu an toàn.',
    howToFindPoint:
      'Khi dừng gần tường ban đêm hoặc thiếu sáng, quan sát vệt sáng đèn cốt thu gọn dần và tăng cường độ trên mặt tường; kết hợp gương và vật đứng bên cạnh.',
    observationGuide:
      'Dùng cực hiệu quả khi đỗ song song (ngang gương/ngang trụ B với xe bên cạnh) và lùi chuồng vuông góc.',
    howToCalibrate:
      'Thử đỗ cạnh một vạch sơn/cọc mềm nhiều lần, xuống kiểm tra khoảng cách thật rồi ghi nhớ vị trí tương quan so với vai hoặc gương.',
    whenToUse: 'Đỗ xe trong bãi đông, ghép song song, ghép dọc, tiến sát tường hầm tối.',
    whenNotToUse: 'Vật chuẩn đang di chuyển (như xe máy dừng chờ bên cạnh) hoặc vạch sơn mờ dễ nhìn nhầm.',
    commonError: 'Chỉ dùng 1 vật chuẩn duy nhất mà quên kiểm tra góc còn lại của xe khi đang xoay thân.',
    mirrorRecheckTip: 'Nếu bãi đỗ chật hoặc có chướng ngại thấp (bồn hoa, cục chặn bê tông), hãy dừng hẳn kéo phanh tay rồi xuống nhìn 5 giây.',
  },
];

export const VIOS_CALIBRATION_9_STEPS = [
  {
    step: 1,
    title: 'Chỉnh ghế và tư thế lái cố định trước',
    detail: 'Chỉnh ghế sao cho đạp hết côn vẫn chùng gối nhẹ, cổ tay đặt thoải mái lên đỉnh vô lăng, tựa lưng giữ nguyên góc ngồi quen thuộc. Đây là mốc gốc; đổi ghế là phải hiệu chuẩn lại.',
  },
  {
    step: 2,
    title: 'Chọn vật chuẩn mềm trong sân tập vắng',
    detail: 'Dùng chai nước rỗng, cọc xốp hoặc dải phấn kẻ thẳng trên nền bằng phẳng. Tuyệt đối không dùng tường cứng hay xe thật khi mới thử lần đầu.',
  },
  {
    step: 3,
    title: 'Quan sát từ đúng tầm mắt ghế lái',
    detail: 'Ngồi thẳng lưng bình thường (không rướn cổ, không nghiêng sang phải), nhìn qua kính chắn gió xem vị trí vật chuẩn nằm ở đâu so với vô lăng và chân kính.',
  },
  {
    step: 4,
    title: 'Đánh dấu điểm căn tạm thời (an toàn)',
    detail: 'Có thể dán một mảnh băng dính giấy nhỏ ở mép dưới chân kính (nơi không che tầm nhìn) để ghi nhận vị trí mắt nhìn xuống vệt bánh trái và bánh phải.',
  },
  {
    step: 5,
    title: 'Di chuyển thật chậm để kiểm tra thực tế',
    detail: 'Chỉ đi số 1 tốc độ bò bằng côn, hướng mắt thẳng về phía trước để bánh xe lần lượt lăn qua gần chai nước. Tuyệt đối không cúi xuống nhìn điện thoại hay rời mắt khỏi hướng đi.',
  },
  {
    step: 6,
    title: 'Dừng hẳn xe, kéo phanh tay rồi mới xuống kiểm tra',
    detail: 'Về mo (N), kéo phanh tay chắc chắn rồi mở cửa nhìn gương bước xuống đo khoảng cách thật từ mép lốp trước trái/phải và cản trước đến vật chuẩn.',
  },
  {
    step: 7,
    title: 'Điều chỉnh điểm căn theo sai số đo được',
    detail: 'Nếu bánh lệch trái hoặc phải 15 cm so với dự đoán, dời nhẹ mảnh băng dính giấy ngược hướng lệch rồi làm lại để thấy sự khác biệt.',
  },
  {
    step: 8,
    title: 'Lặp lại ở khoảng cách & tư thế khác nhau',
    detail: 'Thử lại cả khi dừng cách vạch 3 m, 1 m, 50 cm và khi lên/xuống dốc nhẹ để cảm nhận góc nhìn thay đổi ra sao.',
  },
  {
    step: 9,
    title: 'Ghi nhớ mốc đã hiệu chuẩn cho riêng xe và người lái đó',
    detail: 'Sau 15–20 phút là em đã có mốc thật đáng tin cậy. Nhớ tháo băng dính giấy nếu cần và không áp cứng mốc này khi mượn xe khác.',
  },
];

export interface LaunchSymptomDiag {
  symptom: string;
  likelyCause: string;
  immediateFix: string;
  prevention: string;
}

export const LAUNCH_6_SYMPTOMS: LaunchSymptomDiag[] = [
  {
    symptom: '1. Xe rung nhẹ nhưng chưa chịu lăn bánh',
    likelyCause: 'Chân trái đang ở đầu điểm bắt côn nhưng xe hơi nặng tải/lên dốc nhẹ, hoặc vẫn còn quên hạ phanh tay.',
    immediateFix: 'Kiểm tra đèn phanh tay đã tắt chưa; nếu đã hạ, giữ nguyên chân trái rồi mớm thêm một chút ga (vòng tua nhích nhẹ ~1.100–1.400 vòng/phút tùy xe).',
    prevention: 'Luôn kiểm tra phanh tay trước khi nhả côn và phối hợp ga sớm hơn khi chở đủ người.',
  },
  {
    symptom: '2. Xe nhích lên được nửa mét rồi chết máy',
    likelyCause: 'Nhả chân trái quá nhanh vượt qua vùng bắt côn khi động cơ chưa đủ lực kéo.',
    immediateFix: 'Đạp hết côn + giữ phanh ngay, về số 1 (hoặc N), đề nổ lại trong 3 giây rồi bình tĩnh nhả côn chậm hơn.',
    prevention: 'Dừng giữ chân trái lại 1–2 giây ở ngay điểm bắt cho xe lăn đủ đà rồi mới nhả nốt.',
  },
  {
    symptom: '3. Xe vọt mạnh về phía trước',
    likelyCause: 'Mớm ga quá sâu trong lúc nhả côn nhanh hoặc chân phải gồng cứng chưa tựa gót làm trụ.',
    immediateFix: 'Nhả bớt ga ngay, giữ bình tĩnh đạp nhẹ côn nếu cần để hãm lực vọt và sẵn sàng rà phanh.',
    prevention: 'Đặt gót chân phải chắc xuống sàn làm bản lề, chỉ ấn mũi chân rất nhẹ khi khởi hành.',
  },
  {
    symptom: '4. Xe giật cục liên hồi khi đang bò đi',
    likelyCause: 'Chân trái nhả–đạp bất ổn ở vùng bắt côn hoặc ga dao động bập bênh.',
    immediateFix: 'Giữ tĩnh cả hai bàn chân lại nửa giây (đạp nhẹ côn thêm 1 chút nếu sắp tắt máy) để triệt tiêu độ rung rồi mở đều.',
    prevention: 'Giữ cổ chân mềm và nhả côn liên tục một chiều, không giật lùi mũi chân.',
  },
  {
    symptom: '5. Vòng tua gào cao nhưng xe không tăng tốc tương ứng',
    likelyCause: 'Đang đạp ga trong khi chân trái vẫn giữ lơ lửng ở nửa hành trình côn (đang rà trượt côn) — hoặc trường hợp xe mòn lá côn.',
    immediateFix: 'Giảm bớt ga ngay và nhả nốt chân côn mượt mà khi xe đã lăn ổn định; nếu đã nhả hết côn mà vẫn trượt tua thì cần kiểm tra gara.',
    prevention: 'Không giữ côn ở điểm bắt quá vài giây và tuyệt đối không tì chân trái lên côn sau khi đã nhả hết.',
  },
  {
    symptom: '6. Khởi hành êm nhưng bị giật khựng khi lên số 2',
    likelyCause: 'Tỉ số truyền từ 1 lên 2 thay đổi rất lớn; nếu nhả côn quá nhanh hoặc chưa nhả hết ga khi cắt côn sẽ gây khựng.',
    immediateFix: 'Ở lần lên tiếp theo, giữ chậm chân trái hơn nửa nhịp khi đi qua điểm bắt số 2 và phối hợp ga thật nhẹ.',
    prevention: 'Lên số 2 luôn nhả côn mềm hơn các số 3–4–5 và tránh ép lên số 2 khi xe còn quá chậm hoặc đang leo dốc gắt.',
  },
];

export interface GearShift9Guide {
  id: string;
  title: string;
  isAdvanced?: boolean;
  whenToShift: string;
  speedAndRpm: string;
  releaseGas: string;
  pressClutch: string;
  shifterAction: string;
  releaseClutch: string;
  reapplyGas: string;
  rightFeel: string;
  whyJerks: string;
}

export const GEAR_SHIFT_PAIR_GUIDES: GearShift9Guide[] = [
  {
    id: 'shift-1-2',
    title: 'Lên số 1 → số 2',
    whenToShift: 'Ngay khi xe đã lăn ổn định thoát khỏi quán tính ban đầu và có đà tiến thoáng.',
    speedAndRpm: 'Tham khảo trên xe xăng Vios đường bằng: thường khi vòng tua khoảng 1.800–2.400 vòng/phút (xe chở nặng hoặc dốc nhẹ có thể giữ cao hơn). Không áp mốc km/h cứng.',
    releaseGas: 'Nhả ga mượt ngay trước khi đạp côn để máy không vọt tua.',
    pressClutch: 'Đạp côn dứt khoát hết hành trình xuống sát sàn.',
    shifterAction: 'Ép nhẹ lòng bàn tay sang trái rồi kéo thẳng xuống cửa số 2 qua vị trí giữa.',
    releaseClutch: 'Nhả từ từ, dừng lại mềm nửa giây ở điểm bắt vì tỉ số truyền số 1 và số 2 chênh nhau lớn nhất.',
    reapplyGas: 'Mớm ga nhẹ đồng nhịp khi côn bắt đầu nối truyền động.',
    rightFeel: 'Xe lướt tiếp êm mượt, đầu xe không cúi khựng và không nghe tiếng máy gằn.',
    whyJerks: 'Nhả côn quá nhanh ở điểm bắt hoặc chưa kịp nhả ga khi đạp côn.',
  },
  {
    id: 'shift-2-3',
    title: 'Lên số 2 → số 3',
    whenToShift: 'Khi đường phía trước thông thoáng, xe tăng tốc ổn định và máy bắt đầu hơi ồn ở số 2.',
    speedAndRpm: 'Tham khảo khoảng vòng tua êm ~2.000–2.600 vòng/phút tùy độ dốc và số người trên xe.',
    releaseGas: 'Nhả ga gọn gàng, không thả chân quá thô.',
    pressClutch: 'Đạp hết côn chạm sàn.',
    shifterAction: 'Đẩy nhẹ lên vị trí N để lò xo tự trả về chính giữa rồi đẩy thẳng lên số 3 bằng lòng bàn tay mở.',
    releaseClutch: 'Nhả côn đều tay, mượt hơn số 1→2 một chút nhưng vẫn không bật nhanh.',
    reapplyGas: 'Ấn ga tăng dần nhẹ ngay sau điểm bắt.',
    rightFeel: 'Tốc độ duy trì liền mạch, người ngồi cạnh không bị gật đầu.',
    whyJerks: 'Gạt tay quá mạnh sang phải dễ nhầm sang cửa số 5 gây hụt lực rung máy.',
  },
  {
    id: 'shift-3-4',
    title: 'Lên số 3 → số 4',
    whenToShift: 'Khi đã đạt tốc độ đều trên đường thoáng, quốc lộ hoặc đại lộ.',
    speedAndRpm: 'Tham khảo khoảng vòng tua mượt ~2.000–2.700 vòng/phút; xem tải xe và giới hạn tốc độ đường.',
    releaseGas: 'Nhả ga êm.',
    pressClutch: 'Đạp côn hết hành trình.',
    shifterAction: 'Từ cửa số 3 kéo thẳng một đường xuống số 4 (nhớ thả nhẹ qua N để không bị xéo).',
    releaseClutch: 'Nhả mượt, tốc độ nhả tự nhiên khi xe đang có đà tốt.',
    reapplyGas: 'Giữ ga nhẹ để duy trì đà tốc độ ổn định.',
    rightFeel: 'Tiếng máy dịu xuống rõ rệt, xe trôi nhẹ nhàng và tiết kiệm nhiên liệu.',
    whyJerks: 'Chuyển quá sớm khi tốc độ còn quá thấp làm máy rung ì (ép số).',
  },
  {
    id: 'shift-4-5',
    title: 'Lên số 4 → số 5 (nếu xe trang bị 5 số)',
    whenToShift: 'Khi chạy ổn định trên đường trường, cao tốc hoặc quốc lộ bằng phẳng ít cần giảm tốc.',
    speedAndRpm: 'Tham khảo trên đường phẳng thoáng khi vòng tua ở số 4 đã ổn định ~2.200–2.800 vòng/phút (xe yếu tải nặng không nên vội lên 5).',
    releaseGas: 'Nhả ga mượt.',
    pressClutch: 'Đạp hết côn.',
    shifterAction: 'Qua N, ép lòng bàn tay sang phải rồi đẩy thẳng lên số 5.',
    releaseClutch: 'Nhả mượt đều, không giật chân.',
    reapplyGas: 'Mớm ga nhẹ giữ tốc độ đều theo giới hạn tuyến đường.',
    rightFeel: 'Khoang xe êm, vòng tua hạ thấp và xe lướt rất thoải mái.',
    whyJerks: 'Kéo nhầm vào số 3 thay vì số 5 làm vòng tua vọt cao và đầu xe ghì mạnh.',
  },
  {
    id: 'shift-uphill',
    title: 'Chuyển số khi đang leo dốc',
    whenToShift: 'Chỉ lên số khi dốc thoai thoải và xe đang tăng tốc khỏe; nếu thấy vòng tua giảm dần dù đã thêm ga thì phải VỀ số thấp sớm.',
    speedAndRpm: 'Cho phép vòng tua cao hơn đường bằng (tầm 2.500–3.200 vòng/phút tùy xe và độ dốc) để đủ lực kéo.',
    releaseGas: 'Nhả ga nhanh gọn nhưng không kéo dài thời gian ngắt côn vì xe rất nhanh mất đà trên dốc.',
    pressClutch: 'Đạp hết côn nhanh, chắc.',
    shifterAction: 'Đổi số gọn và chính xác (không để kẹt lâu ở mo N).',
    releaseClutch: 'Nhả côn mượt nhưng dứt khoát hơn đường bằng để nối lực kéo sớm.',
    reapplyGas: 'Phối hợp ga sớm và sâu hơn một chút để giữ xe không khựng đà.',
    rightFeel: 'Xe leo dốc khỏe, không rung ù máy và không trượt tụt tốc.',
    whyJerks: 'Cắt côn quá lâu làm xe tụt nhanh tốc độ rồi nhả côn khiến máy bị giật gằn.',
  },
  {
    id: 'shift-downhill',
    title: 'Chuyển số khi đang xuống dốc (phanh động cơ)',
    whenToShift: 'Chọn số thấp NGAY TRƯỚC khi đổ dốc hoặc sau khi đã phanh giảm đủ chậm để không vượt giới hạn vòng tua.',
    speedAndRpm: 'Chỉ về số thấp khi tốc độ hiện tại nằm trong vùng an toàn của số đó (theo hướng dẫn hãng xe và giới hạn đỏ vòng tua).',
    releaseGas: 'Nhả hết ga hoàn toàn.',
    pressClutch: 'Đạp hết côn.',
    shifterAction: 'Chọn đúng số thấp (như số 2 hoặc số 3 cho đèo dốc dài). Tuyệt đối không về mo N.',
    releaseClutch: 'Nhả côn từ từ có kiểm soát để lực hãm động cơ vào êm (không bật nhanh).',
    reapplyGas: 'Không cần ga; dùng phanh chân từng nhịp ngắn để hỗ trợ nếu xe vẫn trôi nhanh dần.',
    rightFeel: 'Xe tự ghìm tốc đều đặn, ít phải dùng phanh chân và không nghe mùi khét má phanh.',
    whyJerks: 'Ép về số thấp khi tốc độ quá cao khiến vòng tua vọt gắt, dễ khóa trượt bánh dẫn động.',
  },
  {
    id: 'shift-traffic',
    title: 'Chuyển số trong giao thông đông / ùn tắc',
    whenToShift: 'Khi dòng xe chỉ nhích từng đoạn ngắn, ưu tiên giữ ổn định số 1 hoặc số 2 tùy tốc độ thay vì lên–xuống liên tục.',
    speedAndRpm: 'Dựa vào độ êm và tiếng máy; tuyệt đối không ép số 3 khi tốc độ bò rất thấp.',
    releaseGas: 'Nhả ga từ xa ngay khi thấy đèn phanh xe trước sáng.',
    pressClutch: 'Đạp côn sớm vừa đủ khi xe sắp tụt xuống ngưỡng rung máy muốn tắt.',
    shifterAction: 'Chủ động về số 1 hoặc về N kéo phanh/giữ phanh khi dừng chờ lâu.',
    releaseClutch: 'Nhả nhẹ đúng vùng bắt để bò đều rồi cắt côn dừng êm.',
    reapplyGas: 'Chỉ mớm rất nhẹ hoặc không cần ga khi xe đang trôi chậm bằng lực không tải.',
    rightFeel: 'Đi qua đoạn tắc không mỏi chân, không giật đầu và không làm nóng côn.',
    whyJerks: 'Rà côn kéo dài vừa đạp ga vừa đệm phanh làm xe chồm giật và nhanh cháy lá côn.',
  },
  {
    id: 'shift-rev-match',
    title: 'Hạ số nhanh & bù ga (Rev Matching)',
    isAdvanced: true,
    whenToShift: 'Khi đã giảm tốc chuẩn bị vào cua, vượt xe an toàn (nơi được phép) hoặc cần hạ từ số cao (5→4, 4→3, 3→2) mà muốn xe êm tuyệt đối.',
    speedAndRpm: 'Trước tiên luôn phanh giảm tốc xuống vùng tốc độ phù hợp của số thấp; mức vòng tua bù thêm tùy tỉ số truyền từng xe (thường nhích nhẹ ~500–900 vòng/phút).',
    releaseGas: 'Nhả ga, đạp phanh giảm tốc trước khi cắt côn.',
    pressClutch: 'Đạp hết côn nhanh.',
    shifterAction: 'Gạt cần vào đúng số thấp cần chọn (chỉ chọn trong dải tốc độ an toàn, không ép số quá thấp).',
    releaseClutch: 'Trong lúc côn đang cắt, vẩy nhẹ chân ga 1 nhịp ngắn (blip) để vòng tua máy khớp với tốc độ trục hộp số rồi mới nhả côn mượt.',
    reapplyGas: 'Giữ ga nhẹ hoặc chuyển sang tăng tốc/rẽ mượt mà.',
    rightFeel: 'Không có cú giật ghì mũi xe, không làm xe mất cân bằng khi hạ số.',
    whyJerks: 'Nếu không bù ga và nhả côn nhanh, chênh lệch vòng tua khiến bánh xe kéo ngược động cơ gây giật chúi mạnh. Lưu ý: người mới chỉ nên tập ở sân vắng, ưu tiên phanh trước rồi nhả côn từ từ.',
  },
];

export interface ClutchBrakeRow {
  situation: string;
  pressClutchNow: string;
  gasOrBrakeFirst: string;
  whenClutchToAvoidStall: string;
  canKeepGearBrake: string;
  needDownshift: string;
  holdClutchEntireTime: string;
}

export const CLUTCH_BRAKE_12_MATRIX: ClutchBrakeRow[] = [
  {
    situation: '1. Giảm tốc bình thường (số cao)',
    pressClutchNow: 'Không',
    gasOrBrakeFirst: 'Nhả ga trước → đạp phanh tăng dần',
    whenClutchToAvoidStall: 'Chỉ khi tốc độ tụt gần ngưỡng rung máy (~1.000 vòng/phút)',
    canKeepGearBrake: 'Có (tận dụng phanh động cơ)',
    needDownshift: 'Chỉ khi muốn tăng tốc lại ở tốc độ thấp hơn',
    holdClutchEntireTime: 'Không',
  },
  {
    situation: '2. Dừng đèn đỏ',
    pressClutchNow: 'Không (nếu còn đang nhanh)',
    gasOrBrakeFirst: 'Nhả ga từ xa → phanh êm đều',
    whenClutchToAvoidStall: 'Khi xe gần dừng hẳn trước vạch',
    canKeepGearBrake: 'Có ở đoạn đầu',
    needDownshift: 'Về N khi dừng chờ; về số 1 trước lúc đèn xanh',
    holdClutchEntireTime: 'Không (đừng đạp giữ côn suốt 60 giây đèn đỏ)',
  },
  {
    situation: '3. Dừng trong giao thông đông',
    pressClutchNow: 'Tùy tốc độ (bò chậm thì sẵn sàng)',
    gasOrBrakeFirst: 'Nhả ga sớm → đệm phanh nhẹ',
    whenClutchToAvoidStall: 'Ngay khi xe chậm sắp rung gằn',
    canKeepGearBrake: 'Không nếu đang đi số 1 tốc độ quá thấp',
    needDownshift: 'Giữ số 1 hoặc về N kéo phanh nếu tắc đứng yên',
    holdClutchEntireTime: 'Không',
  },
  {
    situation: '4. Dừng xe khẩn cấp (nguy hiểm)',
    pressClutchNow: 'KHÔNG trì hoãn phanh để đạp côn',
    gasOrBrakeFirst: 'Đạp PHANH MẠNH NGAY (chân phải trước)',
    whenClutchToAvoidStall: 'Đạp côn bồi thêm khi có thể/khi xe sắp dừng để tránh chết máy',
    canKeepGearBrake: 'Có (ưu tiên lực phanh & lái tránh ABS)',
    needDownshift: 'Không tập trung sang số lúc nguy cấp',
    holdClutchEntireTime: 'Không để côn cản trở lực phanh',
  },
  {
    situation: '5. Đi rất chậm (bò dưới 10 km/h)',
    pressClutchNow: 'Có, kiểm soát quanh điểm bắt',
    gasOrBrakeFirst: 'Thường chỉ dùng côn (không ga hoặc mớm cực nhẹ)',
    whenClutchToAvoidStall: 'Cắt côn nhẹ trước khi xe chững lại',
    canKeepGearBrake: 'Không khuyến khích vì dễ chết máy',
    needDownshift: 'Bắt buộc số 1',
    holdClutchEntireTime: 'Chỉ giữ ngắn nhịp, tránh rà liên tục lâu',
  },
  {
    situation: '6. Khởi hành lại sau khi dừng',
    pressClutchNow: 'Có (đạp hết côn để vào số 1)',
    gasOrBrakeFirst: 'Giữ phanh → nhả dần côn tới điểm bắt → chuyển qua ga',
    whenClutchToAvoidStall: 'Dừng giữ 1–2 giây ở điểm bắt',
    canKeepGearBrake: 'Không',
    needDownshift: 'Luôn kiểm tra đúng số 1',
    holdClutchEntireTime: 'Không (rời chân khỏi côn khi đã lăn đều)',
  },
  {
    situation: '7. Xuống dốc dài',
    pressClutchNow: 'Tuyệt đối không',
    gasOrBrakeFirst: 'Nhả ga → dùng số thấp + phanh từng nhịp ngắn',
    whenClutchToAvoidStall: 'Chỉ khi tới chân dốc muốn dừng hẳn',
    canKeepGearBrake: 'Bắt buộc giữ số để phanh động cơ',
    needDownshift: 'Chọn số thấp trước khi vào dốc',
    holdClutchEntireTime: 'KHÔNG BAO GIỜ (mất lực hãm máy)',
  },
  {
    situation: '8. Lên dốc',
    pressClutchNow: 'Không (trừ lúc đổi số hoặc dừng)',
    gasOrBrakeFirst: 'Duy trì ga đều; dừng thì giữ phanh chân/phanh tay',
    whenClutchToAvoidStall: 'Khi sắp dừng hẳn mới cắt côn',
    canKeepGearBrake: 'Không cần phanh khi đang leo ổn định',
    needDownshift: 'Về số thấp hơn nếu máy tụt tua rung ì',
    holdClutchEntireTime: 'Không (tránh trượt nóng côn)',
  },
  {
    situation: '9. Quay đầu tốc độ thấp',
    pressClutchNow: 'Có thể kiểm soát nhẹ bằng côn ở tốc độ bò',
    gasOrBrakeFirst: 'Giảm tốc bằng phanh trước khi bẻ lái',
    whenClutchToAvoidStall: 'Cắt côn nhẹ khi chuyển hướng sát lề hoặc đổi tiến↔lùi',
    canKeepGearBrake: 'Có ở pha tiếp cận',
    needDownshift: 'Về số 1 (hoặc R khi lùi)',
    holdClutchEntireTime: 'Không âm côn khi xe đã thẳng lại đủ đà',
  },
  {
    situation: '10. Lùi xe / ghép chuồng',
    pressClutchNow: 'Có, điều tiết cực chậm quanh điểm bắt',
    gasOrBrakeFirst: 'Chân phải sẵn sàng đặt nhẹ trên bàn đạp phanh',
    whenClutchToAvoidStall: 'Cắt côn mỗi lần cần dừng quan sát gương',
    canKeepGearBrake: 'Không dùng phanh cứng khi chưa cắt côn',
    needDownshift: 'Dừng hẳn mới vào số R',
    holdClutchEntireTime: 'Ngắt/nhả ngắn có kiểm soát ở tốc độ bò',
  },
  {
    situation: '11. Vào cua thông thường',
    pressClutchNow: 'Không',
    gasOrBrakeFirst: 'Nhả ga & phanh giảm tốc TRƯỚC khi xoay vô lăng',
    whenClutchToAvoidStall: 'Chỉ nếu phải dừng đột ngột trong cua',
    canKeepGearBrake: 'Giữ nguyên số, hạn chế phanh gắt giữa cua',
    needDownshift: 'Chọn đúng số TRƯỚC cua (thường số 2 cho ngã tư)',
    holdClutchEntireTime: 'Không (mất độ bám kéo ổn định thân xe)',
  },
  {
    situation: '12. Gặp vật cản bất ngờ',
    pressClutchNow: 'Không đạp côn trước',
    gasOrBrakeFirst: 'Phanh dứt khoát ngay (chân phải) & giữ vững tay lái',
    whenClutchToAvoidStall: 'Đạp côn khi tốc độ gần dừng hoặc sau khi kiểm soát xong hướng',
    canKeepGearBrake: 'Có, ưu tiên tránh va chạm',
    needDownshift: 'Không cần đổi số',
    holdClutchEntireTime: 'Không',
  },
];

export interface QuickActionRow {
  situation: string;
  gas: string;
  clutch: string;
  brake: string;
  gear: string;
  note: string;
}

export const QUICK_ACTION_TABLE: QuickActionRow[] = [
  {
    situation: 'Khởi hành đường bằng',
    gas: 'Phối hợp nhẹ theo tải',
    clutch: 'Nhả có kiểm soát, giữ ở điểm bắt',
    brake: 'Nhả khi côn bắt lực',
    gear: 'Số 1',
    note: 'Tránh nhả côn đột ngột; rời chân trái sau khi xe chạy đều.',
  },
  {
    situation: 'Giảm tốc bình thường',
    gas: 'Nhả hoàn toàn',
    clutch: 'Chưa cần đạp ngay khi còn nhanh',
    brake: 'Tăng lực dần rồi nới mét cuối',
    gear: 'Giữ số hoặc hạ số phù hợp',
    note: 'Không đạp côn sớm khi đang chạy nhanh trên đường bằng/dốc.',
  },
  {
    situation: 'Dừng hẳn trước vạch',
    gas: 'Nhả',
    clutch: 'Đạp hết khi tốc độ thấp',
    brake: 'Giữ phanh tới khi đứng yên',
    gear: 'Về N khi chờ lâu',
    note: 'Kéo phanh tay nếu dốc hoặc dừng lâu; tránh để xe trôi.',
  },
  {
    situation: 'Phanh khẩn cấp (có ABS)',
    gas: 'Nhả ngay',
    clutch: 'Không trì hoãn phanh để đạp côn',
    brake: 'Đạp mạnh, giữ chặt dù bàn đạp rung',
    gear: 'Không lo chuyển số',
    note: 'Vẫn đánh lái tránh vật cản nhẹ nhàng nếu có lối thoát.',
  },
  {
    situation: 'Hạ số từ tốc độ cao',
    gas: 'Có thể vẩy bù ga nhẹ (nâng cao)',
    clutch: 'Đạp hết khi chuyển số',
    brake: 'Giảm tốc trước nếu còn quá nhanh',
    gear: 'Chọn số khớp tốc độ hiện tại',
    note: 'Không ép số thấp vượt giới hạn vòng tua cho phép.',
  },
  {
    situation: 'Đề-pa ngang dốc gắt',
    gas: 'Mớm đều đủ lực kéo',
    clutch: 'Nhả đến điểm bắt rõ máy trầm',
    brake: 'Giữ phanh tay rồi hạ mượt',
    gear: 'Số 1',
    note: 'Không giữ xe đứng yên trên dốc lâu bằng cách rà trượt côn.',
  },
  {
    situation: 'Lùi vào ô đỗ hẹp',
    gas: 'Thường không cần ga',
    clutch: 'Kiểm soát chậm quanh điểm bắt',
    brake: 'Đặt chờ sẵn trên bàn đạp',
    gear: 'Số R (dừng hẳn mới vào)',
    note: 'Lùi càng chậm càng dư thời gian chỉnh góc.',
  },
];

export interface SteeringScenario8 {
  id: string;
  title: string;
  gearChoice: string;
  speedNote: string;
  steeringAction: string;
  lookWhere: string;
  bodyControl: string;
}

export const STEERING_8_SCENARIOS: SteeringScenario8[] = [
  {
    id: 'st-1',
    title: '1. Vào cua thông thường (đường cong thoáng)',
    gearChoice: 'Giữ nguyên số phù hợp đã chọn trước cua (không đổi số giữa cua).',
    speedNote: 'Giảm ga và phanh nhẹ trên đoạn thẳng trước cua; giữ tốc độ ổn định trong cua.',
    steeringAction: 'Đánh lái một cung mượt liên tục, không nhích giật cục nhiều lần.',
    lookWhere: 'Nhìn xa về lối thoát cua thay vì nhìn sát mũi capo.',
    bodyControl: 'Chỉ mở thêm ga nhẹ khi mũi xe bắt đầu duỗi thẳng.',
  },
  {
    id: 'st-2',
    title: '2. Rẽ trái và rẽ phải ở giao lộ 90°',
    gearChoice: 'Thường về số 2 trước khi rẽ (chỉ về số 1 nếu phải dừng hẳn hoặc đường quá đông).',
    speedNote: 'Đi chậm đủ kiểm soát xe máy hai bên và người qua vạch đi bộ.',
    steeringAction: 'Rẽ phải: chờ gương ngang góc rẽ mới xoay gọn để tránh bánh sau leo lề. Rẽ trái: tiến gần tâm giao lộ mới ôm cua.',
    lookWhere: 'Gương phía rẽ + ngoái vai nhanh + mắt nhìn vào làn đường mới.',
    bodyControl: 'Trả lái dần ngay khi mũi xe hướng đúng làn mới, không để vọt ra ngoài.',
  },
  {
    id: 'st-3',
    title: '3. Quay đầu trong đường rộng (1 nhịp chữ U)',
    gearChoice: 'Về số 1 trước khi mở góc.',
    speedNote: 'Rất chậm để kịp xử lý xe ngược chiều bất ngờ.',
    steeringAction: 'Đánh hết lái trái mượt, tránh ghì cứng kịch vô lăng quá lâu ở cuối vòng.',
    lookWhere: 'Kiểm tra cả hai chiều đường và xe máy chạy vượt bên hông trái.',
    bodyControl: 'Trả lái sớm từ nửa cuối vòng cua để xe không lao sang lề đối diện.',
  },
  {
    id: 'st-4',
    title: '4. Quay đầu trong đường hẹp (3 nhịp chữ K)',
    gearChoice: 'Luân phiên số 1 và số R (chỉ đổi khi xe dừng hẳn 1 giây).',
    speedNote: 'Bò chậm bằng côn, chân phải sẵn sàng bên bàn đạp phanh.',
    steeringAction: 'Đánh lái hết bên trước khi lăn hoặc lúc xe vừa bò chậm để không cào mòn lốp tại chỗ quá mức.',
    lookWhere: 'Gương ngoài hai bên, gương trong và ngoái vai kiểm tra góc đầu–đuôi sát lề.',
    bodyControl: 'Dự phòng khoảng cắt cua trong bánh sau và góc cản trước quét rộng.',
  },
  {
    id: 'st-5',
    title: '5. Đánh lái khi lùi xe',
    gearChoice: 'Số R (tuyệt đối dừng hẳn xe rồi mới gạt số).',
    speedNote: 'Tốc độ đi bộ rất chậm bằng cách điều tiết côn ngắn.',
    steeringAction: 'Muốn đuôi xe đi hướng nào thì xoay vô lăng hướng đó; chỉnh sớm bằng góc nhỏ 1/4 vòng khi lùi thẳng.',
    lookWhere: 'Quét đều 3 gương và quay đầu nhìn trực tiếp sau lưng khi khuất tầm nhìn.',
    bodyControl: 'Chú ý mũi xe sẽ quét ngược chiều sang phía ngoài khi đánh lái lùi gắt.',
  },
  {
    id: 'st-6',
    title: '6. Đánh lái khi tiến chậm qua khe/cổng hẹp',
    gearChoice: 'Số 1.',
    speedNote: 'Bò cực chậm để quan sát kịp cả gương trái lẫn gương phải.',
    steeringAction: 'Vô lăng thẳng khi qua khe song song; chỉ chỉnh rất nhỏ nếu lệch bên.',
    lookWhere: 'So sánh khe hở đều hai bên gương ngoài và theo dõi vật cản thấp.',
    bodyControl: 'Không rướn người bẻ lái vội khi thân xe chưa đi hết qua cột cổng.',
  },
  {
    id: 'st-7',
    title: '7. Vào và thoát vòng xuyến nhiều làn',
    gearChoice: 'Số 2 (hoặc số 1 khi tắc sát nhau).',
    speedNote: 'Nhường xe đang đi trong vòng theo quy tắc hiện hành và giữ đều tốc độ.',
    steeringAction: 'Ôm cua mượt đúng làn đã chọn; không đổi làn gấp cắt đầu xe máy bên phải.',
    lookWhere: 'Quan sát xe trong vòng bên trái, rồi kiểm tra gương phải + điểm mù trước khi tách ra.',
    bodyControl: 'Bật xi-nhan phải từ sớm khi chuẩn bị rời khỏi vòng xuyến.',
  },
  {
    id: 'st-8',
    title: '8. Chuyển làn và nhập làn đường nhanh',
    gearChoice: 'Giữ số phù hợp tốc độ làn đang hòa vào (không âm côn khi chuyển làn).',
    speedNote: 'Tăng/giảm nhẹ để đồng nhịp với dòng xe bên làn mới trước khi nhập.',
    steeringAction: 'Nghiêng vô lăng rất nhỏ (tầm 5–10°) kéo dài êm ái 3–4 giây để không giật ngang xe.',
    lookWhere: 'Gương chiếu hậu bên định chuyển + ngoái vai nhanh kiểm tra điểm mù.',
    bodyControl: 'Tắt xi-nhan ngay sau khi xe đã ổn định giữa làn mới.',
  },
];
