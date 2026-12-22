import { CalibrationDrill, FigureViewType } from '../types/textbook';
import { TextbookImageKey } from './assets';

export type RealAlignmentSceneId =
  | 'eye-straight'
  | 'eye-cones'
  | 'align-right'
  | 'front-car'
  | 'mirror-left'
  | 'right-mirror'
  | 'wheel-ext';

export interface RealAlignmentScene {
  id: RealAlignmentSceneId;
  shortLabel: string;
  code: string;
  title: string;
  viewType: FigureViewType;
  photoKey: TextbookImageKey;
  statusTone: 'guide' | 'warning';
  statusLabel: string;
  /** 5 trường chú thích bắt buộc */
  situation: string;
  cameraAngle: string;
  observePoints: string;
  lessonLink: string;
  verifyMethod: string;
  commonMistake: string;
  relatedLessonId: string;
  relatedLessonLabel: string;
}

export const REAL_ALIGNMENT_SCENES: RealAlignmentScene[] = [
  {
    id: 'eye-straight',
    shortLabel: 'Giữa làn (A)',
    code: 'Ảnh 5.1',
    viewType: 'A',
    title: 'Mắt người lái nam 1m75 nhìn thẳng giữ giữa làn trên phố Việt Nam',
    photoKey: 'eyeStraight',
    statusTone: 'guide',
    statusLabel: 'Ẩn hoàn toàn capo — Phối cảnh thật 100%',
    situation: 'Xe sedan số sàn đời cũ đi thẳng trên đường đô thị ngoại thành Việt Nam có vạch đứt và xe máy phía trước.',
    cameraAngle: 'Đặt đúng tầm mắt nam cao 1,75 m ở ghế trái, ống kính tự nhiên, không đặt cao hay chính giữa xe (Loại A).',
    observePoints: 'Vô lăng cũ và táp-lô tiền cảnh, vùng bị che bởi trụ A trái, dải che khuất capo phía dưới gạt mưa, vạch đứt bên trái và khoảng trống làn đường xa.',
    lessonLink: 'Minh họa nguyên lý bài 5.1 & 5.8: không thấy mép capo vẫn giữ thẳng xe chính xác bằng tầm nhìn xa 30–50 m và kiểm tra chéo hai gương.',
    verifyMethod: 'Trên sân thẳng có hai vạch song song rộng ~3 m, dừng xe theo cảm giác “ở giữa làn”, kéo phanh tay rồi bước xuống đo khoảng hở từ hai bánh tới vạch hai bên.',
    commonMistake: 'Cố nâng ghế thật cao hoặc rướn cổ tìm mép capo phải khiến mỏi lưng, lệch góc nhìn và đẩy xe dạt sát sang phải.',
    relatedLessonId: '5-vision',
    relatedLessonLabel: 'Bài 5.1: Tầm nhìn thực tế từ ghế lái',
  },
  {
    id: 'eye-cones',
    shortLabel: 'Hàng cọc (A)',
    code: 'Ảnh 5.2',
    viewType: 'A',
    title: 'Mắt người lái nam 1m75 tiến vào giữa hai hàng cọc mềm sân tập',
    photoKey: 'eyeYardCones',
    statusTone: 'guide',
    statusLabel: 'Chuẩn bài hiệu chuẩn sân tập (Loại A)',
    situation: 'Xe tập lái tiến thẳng vào hành lang hai hàng cọc tiêu mềm màu cam trên sân sát hạch Việt Nam.',
    cameraAngle: 'Đúng tầm mắt người ngồi lái bên trái cao 1,75 m, thấy rõ vô lăng cũ và táp-lô che kín cản trước (Loại A).',
    observePoints: 'Độ hội tụ của hai hàng cọc mềm về phía xa, góc khuất lớn phía dưới cần gạt mưa nơi cản trước và khoảng trống hai bên thân xe.',
    lessonLink: 'Dùng trực tiếp cho Bài thực hành hiệu chuẩn số 3 (đi qua hai hàng cọc) và số 6 (căn giữa hai hàng cọc).',
    verifyMethod: 'Sau khi lái qua chậm ở số 1, dừng giữa hành lang cọc và xuống đo thật bằng thước dây/bước chân khoảng hở từ hai gương tới mỗi hàng cọc (sai lệch mục tiêu ≤ 15 cm).',
    commonMistake: 'Nhìn chằm chằm vào 1 cọc gần nhất ngay sát mũi xe khiến tay lái đánh lạng liên tục và chạm hàng cọc đối diện.',
    relatedLessonId: '5-calibrate',
    relatedLessonLabel: 'Bài 5.2: Hiệu chuẩn mốc theo từng xe',
  },
  {
    id: 'align-right',
    shortLabel: 'Lề phải (A+C)',
    code: 'Ảnh 5.3',
    viewType: 'A',
    title: 'Mắt người lái bám lề phải kết hợp soi gương chiếu hậu phụ',
    photoKey: 'alignRight',
    statusTone: 'guide',
    statusLabel: 'Không lộ mép phải capo — Đối chiếu gương phụ',
    situation: 'Xe sedan đời cũ chạy chậm dọc bó vỉa bê tông bên phải đường phố Việt Nam.',
    cameraAngle: 'Ngang tầm mắt ghế lái lệch trái nhìn chếch phải qua kính lái và gương chiếu hậu ngoài bên phải (Loại A + C).',
    observePoints: 'Mép phải nắp capo bị che khuất hoàn toàn; phần gương phụ bên phải cho thấy sườn xe song song và cách đá vỉa hè khoảng 20 cm.',
    lessonLink: 'Minh họa thao tác chuẩn cho bài 5.4 (bánh trước phải) & 5.10 (căn sát lề phải): dùng gương phụ và cảm nhận vị trí xe trong làn thay vì tìm mép capo.',
    verifyMethod: 'Bò chậm dừng sát lề sân tập, kéo phanh tay, bước xuống đo thật khoảng cách từ má lốp trước phải và sau phải tới bó vỉa (đạt chuẩn 15–25 cm).',
    commonMistake: 'Chỉ ước lượng xiên qua kính lái bên phải và nghĩ “còn rất xa” dẫn đến cạ lốp hoặc quẹt mâm vào đá vỉa.',
    relatedLessonId: '5-2',
    relatedLessonLabel: 'Bài 5.4: Xác định bánh trước phải',
  },
  {
    id: 'front-car',
    shortLabel: 'Dừng sát (A)',
    code: 'Ảnh 5.4',
    viewType: 'A',
    title: 'Tình huống dừng đèn đỏ HƠI SÁT đuôi xe con phía trước',
    photoKey: 'frontCar',
    statusTone: 'warning',
    statusLabel: 'Cảnh báo: Ảnh minh họa lỗi dừng quá gần',
    situation: 'Xe số sàn đời cũ dừng chờ đèn đỏ ngay phía sau một chiếc sedan trắng tại giao lộ đô thị Việt Nam.',
    cameraAngle: 'Đặt đúng tầm mắt ghế lái bên trái, vô lăng và táp-lô tiền cảnh, không lộ capo (Loại A).',
    observePoints: 'Mép cần gạt mưa đã che khuất hoàn toàn đáy hai lốp sau của xe trước — không còn thấy dải mặt đường đệm bên dưới bánh sau (~0,8–1,0 m).',
    lessonLink: 'Dùng để cảnh báo lỗi phổ biến và luyện Bài thực hành hiệu chuẩn số 7: dừng sớm hơn để luôn thấy rõ mặt đường dưới hai lốp sau xe trước (~1,5–2,5 m).',
    verifyMethod: 'Trên sân vắng có cọc mềm hoặc xe đỗ sẵn, dừng theo cảm giác rồi bước xuống đo khoảng cách từ biển số trước tới vật cản (tùy dòng xe và độ cao ghế sẽ khác nhau).',
    commonMistake: 'Học vẹt một mốc cứng trên cần gạt mưa rồi áp dụng máy móc cho cả xe gầm cao (SUV, bán tải) hoặc xe tải lớn.',
    relatedLessonId: '5-8',
    relatedLessonLabel: 'Bài 5.10: Căn khoảng cách đầu xe',
  },
  {
    id: 'mirror-left',
    shortLabel: 'Gương trái (C)',
    code: 'Ảnh 5.5',
    viewType: 'C',
    title: 'Góc nhìn qua gương chiếu hậu trái kiểm tra vạch làn & xe máy',
    photoKey: 'mirrorLeft',
    statusTone: 'guide',
    statusLabel: 'Ảnh thật qua gương bên trái (Loại C)',
    situation: 'Xe lưu thông trên phố đô thị Việt Nam, người lái liếc nhìn vào mặt gương chiếu hậu bên trái.',
    cameraAngle: 'Chụp từ vị trí ghế lái hướng trực diện sang mặt gương ngoài bên trái (Loại C).',
    observePoints: 'Sườn xe, tay nắm cửa sau, khe hở song song với vạch sơn trắng (~30 cm) và xe máy đang tiến tới phía sau.',
    lessonLink: 'Phối hợp với Ảnh 5.6 (gương phải) để xác nhận thân xe đang song song với làn, tránh bị lệch sang trái hoặc phải khi đi thẳng.',
    verifyMethod: 'Hạ/chỉnh gương trái sao cho thấy khoảng 1/4–1/5 phần sườn xe phía sau và 3/4 phần đường bên hông; dừng thẳng cạnh vạch sơn và xuống đo thật.',
    commonMistake: 'Chỉnh gương trái chĩa quá xa ra ngoài làm mất hẳn mốc sườn xe hoặc chĩa quá vào trong chỉ thấy thân xe mình.',
    relatedLessonId: '5-1',
    relatedLessonLabel: 'Bài 5.3: Xác định bánh trước trái',
  },
  {
    id: 'right-mirror',
    shortLabel: 'Gương phải (C)',
    code: 'Ảnh 5.6',
    viewType: 'C',
    title: 'Góc nhìn qua gương chiếu hậu phải căn lề 15–25 cm & tay nắm sau',
    photoKey: 'rightMirror',
    statusTone: 'guide',
    statusLabel: 'Ảnh thật qua gương phụ (Loại C)',
    situation: 'Xe sedan dừng thẳng song song sát bó vỉa bê tông bên phải đường phố Việt Nam.',
    cameraAngle: 'Chụp từ bên trong khoang lái hướng trực tiếp sang gương chiếu hậu phụ bên phải (Loại C).',
    observePoints: 'Khe hở đều đặn ~15–25 cm giữa thân xe và mép bó vỉa; vị trí tay nắm cửa sau gần vùng thẳng đứng của trục bánh sau.',
    lessonLink: 'Dùng trực tiếp cho bài 5.5 (bánh sau), đỗ sát lề phải đúng luật (≤ 25 cm) và bài lùi chuồng / ghép xe ngang.',
    verifyMethod: 'Khi mới tập đỗ chậm, có thể hơi hạ mặt gương phụ để thấy rõ tiếp đất bánh sau, sau đó BẮT BUỘC chỉnh lại vị trí nhìn xa trước khi chạy ra phố.',
    commonMistake: 'Quên chỉnh lại gương phụ sau khi rời chỗ đỗ làm mất tầm nhìn xe máy đi sát sườn phải.',
    relatedLessonId: '5-3',
    relatedLessonLabel: 'Bài 5.5: Xác định vị trí bánh sau',
  },
  {
    id: 'wheel-ext',
    shortLabel: 'Đo lốp phải (D)',
    code: 'Ảnh 5.7',
    viewType: 'D',
    title: 'Đối chiếu bên ngoài: vị trí BÁNH TRƯỚC PHẢI sát vạch sơn & cọc mềm',
    photoKey: 'wheelRightExt',
    statusTone: 'guide',
    statusLabel: 'Ảnh chụp ngoài xe để đối chiếu (Loại D)',
    situation: 'Xe tập lái dừng trên sân vắng để học viên xuống kiểm chứng khoảng cách thật giữa lốp trước phải với vạch sơn và cọc tiêu mềm.',
    cameraAngle: 'Đặt máy thấp ngang đầu gối ở bên ngoài góc trước bên phải xe nhìn dọc theo mặt ngoài bánh trước phải (Loại D).',
    observePoints: 'Vết lăn thật của lốp trước phải, phần cản trước nhô dài qua trục bánh, khoảng hở tính bằng centimet từ má lốp tới vạch sơn và cọc cam.',
    lessonLink: 'KHÔNG dùng thay cho góc nhìn mắt người lái — ghép cặp cùng Ảnh 5.3 (Loại A) trong Bài hiệu chuẩn số 2 để chỉnh lại cảm nhận không gian thực.',
    verifyMethod: 'Mỗi lần tập xong một lượt trên sân, kéo phanh tay, bước xuống đo đúng tại điểm tiếp đất của lốp trước phải và ghi nhớ cảm giác trong khoang lái.',
    commonMistake: 'Lầm tưởng góc cản trước và tâm bánh trước nằm cùng một điểm — trên thực tế cản trước luôn nhô dài hơn trục bánh trước khoảng 70–95 cm.',
    relatedLessonId: '5-2',
    relatedLessonLabel: 'Bài 5.4: Xác định bánh trước phải',
  },
];

export const NO_HOOD_SIX_STEPS = [
  {
    step: 1,
    title: 'Căn cứ vào vị trí toàn bộ xe trong làn đường',
    detail: 'Đừng tìm mép phải capo. Nhìn xa 30–50 m về hướng đường đi và đặt trục thân xe nằm gọn giữa hai mép làn hoặc giữa hai hàng cọc.',
  },
  {
    step: 2,
    title: 'Quan sát đối xứng hai gương chiếu hậu',
    detail: 'Cứ 8–10 giây liếc nhanh gương trái và gương phải: thấy khoảng hở từ hai sườn xe ra vạch sơn bằng nhau nghĩa là xe đang đi thẳng giữa làn.',
  },
  {
    step: 3,
    title: 'Xác định quỹ đạo bánh xe bằng bài tập thực tế',
    detail: 'Chạy số 1 cực chậm trên sân tập, cho xe đi gần vạch sơn/vật mốc mềm để não ghi nhận mối liên hệ giữa hướng vô lăng và vệt bánh thực.',
  },
  {
    step: 4,
    title: 'Ước lượng khoảng cách bằng cọc tiêu mềm',
    detail: 'Dùng cọc cao su mềm hoặc chai nhựa rỗng không làm xước xe để tập ép sát 20–30 cm mà không sợ va chạm thực tế.',
  },
  {
    step: 5,
    title: 'Bước xuống xe kiểm tra sau mỗi lần thực hành',
    detail: 'Mỗi lượt dừng đều về N, kéo phanh tay, xuống nhìn và đo thật (bằng gang tay/thước dây) rồi quay lại ghế lái ghi nhớ lại cảm giác.',
  },
  {
    step: 6,
    title: 'Tự xây dựng mốc quan sát riêng cho từng chiếc xe',
    detail: 'Đổi sang bất kỳ xe số sàn khác nào (khác đời, khác dáng ghế, khác độ dốc táp-lô) đều lặp lại 2–3 lượt kiểm chứng trong 5 phút đầu.',
  },
];

export const CALIBRATION_DRILLS_10: CalibrationDrill[] = [
  {
    id: 'drill-1',
    number: 1,
    title: 'Xác định vị trí bánh trái',
    goal: 'Cảm nhận chính xác vệt lăn bánh trước trái so với vùng chân trái khi đi thẳng chậm.',
    setup: 'Kẻ 1 vạch phấn thẳng dài 10 m trên sân bằng phẳng, đặt 3 cọc tiêu mềm nằm dọc sát bên trái vạch cách nhau 3 m.',
    steps: [
      'Chỉnh ghế đúng tư thế tự nhiên (nam 1m75 kiểm tra gối hơi chùng khi đạp hết côn), không nâng ghế quá cao.',
      'Cho xe bò số 1 thật chậm, căn bánh trước trái đi song song cách vạch khoảng 20–30 cm.',
      'Dừng xe ngang cọc giữa, về N, kéo phanh tay rồi bước xuống đo khoảng hở thật.',
      'Lặp lại 3 lượt và ghi nhớ cảm giác riêng cho đúng chiếc xe này.',
    ],
    measureCheck: 'Đo khoảng cách ngang từ má ngoài lốp trước trái tới mép vạch phấn bằng gang tay (~20 cm) hoặc thước dây.',
    passCriteria: 'Đạt khoảng hở 15–35 cm trong 3/3 lượt liên tiếp mà không cán vạch hay chạm cọc mềm.',
  },
  {
    id: 'drill-2',
    number: 2,
    title: 'Xác định vị trí bánh phải',
    goal: 'Khắc phục sai số nhìn chéo bên phải khi hoàn toàn không thấy mép phải capo.',
    setup: 'Dùng vạch phấn thẳng dài 10 m và 3 cọc mềm đặt dọc phía bên phải xe.',
    steps: [
      'Giữ nguyên tư thế ngồi chuẩn, không cúi người hay nghiêng đầu sang phải tìm mép capo.',
      'Lái chậm số 1, phối hợp hướng đi phía trước và liếc gương phụ bên phải giữ khoảng hở đều.',
      'Dừng ngang cọc giữa, về N, kéo phanh tay và xuống kiểm tra bánh trước phải (đối chiếu Ảnh 5.7).',
    ],
    measureCheck: 'Đo cả khoảng cách từ lốp trước phải và lốp sau phải tới vạch sơn.',
    passCriteria: 'Cả bánh trước và sau phải cách vạch 20–40 cm, không chạm cọc trong 3/3 lượt liên tiếp.',
  },
  {
    id: 'drill-3',
    number: 3,
    title: 'Đi qua hai hàng cọc',
    goal: 'Nhận thức chính xác bề rộng phủ bì tính cả hai gương chiếu hậu của chiếc xe đang học.',
    setup: 'Đặt 2 hàng cọc mềm song song dài 12 m, cách nhau rộng hơn khoảng cách hai gương xe khoảng 40–50 cm (thường tổng rộng 2,4–2,5 m).',
    steps: [
      'Đưa thân xe thẳng trục trước khi đi vào đầu hành lang cọc (đối chiếu Ảnh 5.2).',
      'Giữ tốc độ bò côn chậm ở số 1, mắt nhìn thẳng cuối hành lang và liếc luân phiên 2 gương.',
      'Khi thấy hai gương vừa ngang qua hàng cọc cuối mới kết thúc lượt.',
    ],
    measureCheck: 'Giáo viên đứng phía sau kiểm tra khoảng trống hai bên gương khi xe đi qua giữa hành lang.',
    passCriteria: 'Đi lọt thẳng 3/3 lượt không quẹt hoặc làm đổ bất kỳ cọc tiêu nào.',
    safetyNote: 'Không gập gương chiếu hậu khi tập qua cọc — phải căn theo đúng trạng thái lái xe thực tế.',
  },
  {
    id: 'drill-4',
    number: 4,
    title: 'Đi sát vạch trái',
    goal: 'Duy trì quỹ đạo song song ổn định bám sát biên trái mà không lấn vạch.',
    setup: 'Đoạn vạch sơn thẳng dài 20 m trên sân tập vắng.',
    steps: [
      'Đưa xe đi thẳng tốc độ chậm số 1–2, giữ sườn xe song song cách vạch trái khoảng 20–30 cm.',
      'Liếc gương trái kiểm tra khoảng hở đều từ đầu tới cuối đoạn vạch.',
      'Dừng ở cuối đoạn, kéo phanh tay và xuống kiểm tra độ thẳng của cả 2 bánh trái.',
    ],
    measureCheck: 'Đo khoảng cách từ lốp trước trái và lốp sau trái tới vạch (chênh lệch ≤ 10 cm chứng tỏ xe thẳng song song).',
    passCriteria: 'Không đè vạch, giữ khoảng hở 15–30 cm đều đặn trong 2 lượt liên tiếp.',
  },
  {
    id: 'drill-5',
    number: 5,
    title: 'Đi sát vạch phải',
    goal: 'Giữ xe đi sát và song song lề phải đạt chuẩn dừng đỗ theo luật giao thông.',
    setup: 'Đoạn vạch sơn hoặc bó vỉa phẳng dài 20 m bên phải xe.',
    steps: [
      'Bò chậm số 1, sử dụng gương chiếu hậu phải theo dõi đường thẳng sườn xe song song vạch (Ảnh 5.6).',
      'Giữ thân xe thẳng dần trước khi dừng êm cạnh vạch.',
      'Hạ nhẹ kính hoặc bước xuống kiểm tra cả lốp trước phải lẫn lốp sau phải.',
    ],
    measureCheck: 'Đo khoảng cách hai lốp bên phải tới mép bó vỉa/vạch sơn.',
    passCriteria: 'Hai lốp phải cách lề 15–25 cm (chênh lệch trước/sau ≤ 10 cm), không cạ đá vỉa hè.',
  },
  {
    id: 'drill-6',
    number: 6,
    title: 'Căn xe giữa hai hàng cọc',
    goal: 'Trị dứt điểm thói quen ngồi thẳng tim làn khiến toàn bộ xe lệch sát sang phải.',
    setup: '2 hàng cọc tiêu mềm rộng 2,8–3,0 m, dài 12 m trên sân phẳng.',
    steps: [
      'Đi thẳng vào giữa hành lang, chấp nhận cảm giác bản thân người lái ngồi hơi LỆCH TRÁI so với tim giữa 2 hàng cọc.',
      'Dừng lại ở chính giữa đoạn cọc, về N, kéo phanh tay.',
      'Ghi lại chênh lệch trong gương trái vs gương phải rồi bước xuống đo thật.',
    ],
    measureCheck: 'Đo khoảng cách từ gương trái ra cọc trái (A) và gương phải ra cọc phải (B). Tính |A − B|.',
    passCriteria: 'Chênh lệch giữa hai bên |A − B| ≤ 15 cm trong 3 lượt liên tiếp.',
  },
  {
    id: 'drill-7',
    number: 7,
    title: 'Xác định khoảng cách đầu xe',
    goal: 'Nhận biết chính xác vùng che khuất ngay phía trước cản trước và dừng an toàn sau vật cản.',
    setup: 'Đặt 1 cọc tiêu cao hoặc vạch dừng nằm ngang trên sân vắng.',
    steps: [
      'Tiến cực chậm tới trước cọc, dừng ngay tại thời điểm bạn ước lượng mũi xe cách cọc ~1,5 m.',
      'Về N, kéo phanh tay, bước xuống đo thật khoảng cách từ biển số trước tới cọc.',
      'Lặp lại ở 2 mức khoảng cách: ~1,5 m và ~0,5 m để hiểu rõ vùng mù sát mũi xe.',
    ],
    measureCheck: 'Dùng thước dây hoặc bước chân đo khoảng cách thực từ mặt trước cản trước tới cọc.',
    passCriteria: 'Sai số ước lượng ở mức 1,5 m không quá ±30 cm và không chạm cọc trong 3/3 lượt.',
    safetyNote: 'Chỉ dùng cọc mềm/thùng carton nhẹ; tuyệt đối không dùng xe thật hoặc người đứng phía trước cản.',
  },
  {
    id: 'drill-8',
    number: 8,
    title: 'Xác định khoảng cách đuôi xe',
    goal: 'Cảm nhận phần cốp sau nhô ra ngoài trục bánh sau khi lùi dừng.',
    setup: 'Đặt 1 cọc tiêu cao mềm (dễ thấy qua kính sau và gương) ở phía sau xe.',
    steps: [
      'Cài số lùi R, bò thật chậm bằng côn, quan sát cả 2 gương chiếu hậu bên và kính sau.',
      'Dừng khi ước lượng cản sau cách cọc khoảng 1,0 m.',
      'Về N, kéo phanh tay, bước xuống đo thật khoảng cách còn lại.',
    ],
    measureCheck: 'Đo khoảng cách từ mép ngoài cản sau tới cọc tiêu.',
    passCriteria: 'Dừng cách cọc từ 0,7–1,3 m an toàn, không chạm đổ cọc trong 3/3 lượt.',
  },
  {
    id: 'drill-9',
    number: 9,
    title: 'Đánh lái và quan sát quỹ đạo bánh xe',
    goal: 'Chứng kiến trực quan hiện tượng bánh sau bên trong cắt cua gần mép hơn bánh trước.',
    setup: 'Đặt 1 cọc mềm làm góc cua chữ L ở bên phải xe trên sân rộng.',
    steps: [
      'Đứng ngang góc cua cách cọc 1,0 m, đánh hết lái phải tiến chậm.',
      'Quan sát qua gương phụ bên phải khoảnh khắc bánh sau lại gần cọc nhất và dừng lại kiểm tra.',
      'Lặp lại với lượt đánh lái muộn hơn (sau khi vai ngang qua cọc) để tự so sánh sự khác biệt.',
    ],
    measureCheck: 'Đo khoảng cách ngắn nhất từ sườn/lốp sau phải tới cọc góc cua ở hai cách đánh lái.',
    passCriteria: 'Chỉ rõ được thời điểm đánh lái an toàn để lốp sau cách góc cua ≥ 30 cm trong 2/2 lượt.',
  },
  {
    id: 'drill-10',
    number: 10,
    title: 'Lùi xe và quan sát hai gương',
    goal: 'Lùi thẳng và lùi chuyển hướng chậm chỉ bằng hai gương bên, kính sau và kiểm soát góc văng đầu.',
    setup: 'Đoạn hành lang 2 hàng cọc mềm rộng 2,6 m, dài 12 m trên sân bằng.',
    steps: [
      'Đưa xe đi thẳng vượt qua hết hành lang rồi dừng lại cài số lùi R.',
      'Lùi cực chậm bằng côn, giữ tốc độ dưới 5 km/h; liếc luân phiên gương trái, gương phải và kính sau.',
      'Chỉnh lái thật nhỏ (1/8 vòng vô lăng mỗi nhịp) ngay khi thấy khoảng hở một bên hơi hẹp lại.',
    ],
    measureCheck: 'Kiểm tra khoảng cách hai bên gương/đuôi xe không cọ cọc và thân xe dừng thẳng song song khi hết hành lang.',
    passCriteria: 'Lùi lọt thẳng 2/2 lượt không chạm cọc, chênh lệch khoảng hở hai bên cuối bài ≤ 20 cm.',
    safetyNote: 'Nếu thấy nghi ngờ sắp chạm cọc hoặc mất dấu đầu xe văng ra ngoài, bắt buộc DỪNG HẲN rồi mới điều chỉnh.',
  },
];

export type AlignmentTipCategoryId =
  | 'all'
  | 'vision-no-hood'
  | 'wheels'
  | 'front-gap'
  | 'curb-line'
  | 'narrow-gate'
  | 'mirror-reverse';

export interface AlignmentTipItem {
  title: string;
  tip: string;
  whenToUse: string;
  verifyNote: string;
  warning?: string;
}

export interface AlignmentTipGroup {
  id: Exclude<AlignmentTipCategoryId, 'all'>;
  title: string;
  shortLabel: string;
  summary: string;
  tips: AlignmentTipItem[];
}

export const ALIGNMENT_TIPS_GROUPS: AlignmentTipGroup[] = [
  {
    id: 'vision-no-hood',
    title: 'Căn xe khi KHÔNG nhìn thấy nắp capo (đời cũ / ghế thấp)',
    shortLabel: 'Khuất capo',
    summary: 'Nguyên tắc cốt lõi cho người lái nam cao 1,75 m ngồi tư thế tự nhiên trên xe số sàn phổ thông.',
    tips: [
      {
        title: 'Bỏ ngay thói quen tìm mép phải nắp capo',
        tip: 'Trên phần lớn xe sedan số sàn đời cũ tại trung tâm sát hạch Việt Nam, mép phải capo bị táp-lô che khuất hoàn toàn khi ngồi chuẩn. Căn xe đúng dựa vào vị trí toàn bộ xe trong làn và gương chiếu hậu, không dựa vào mép capo.',
        whenToUse: 'Mọi lúc lái xe hàng ngày hoặc khi đổi sang chiếc xe tập lái lạ.',
        verifyNote: 'Xem lại Ảnh 5.1 & 5.2: hoàn toàn không lộ capo nhưng vẫn định hướng rõ ràng giữa làn.',
      },
      {
        title: 'Không nâng ghế quá cao hoặc cúi người tìm đầu xe',
        tip: 'Nâng ghế sát trần hoặc rướn cổ về phía trước làm thay đổi góc chiếu bàn đạp côn, giảm tầm nhìn xa và gây mỏi lưng nhanh. Hãy giữ đầu và vai tựa tự nhiên để nhìn thoáng về phía trước 30–50 m.',
        whenToUse: 'Thiết lập ghế trước khi bắt đầu buổi học hoặc kỳ thi sát hạch.',
        verifyNote: 'Chỉ chỉnh ghế đủ thoải mái sao cho đạp hết côn đầu gối hơi chùng và nhìn qua kính rõ ràng.',
      },
      {
        title: 'Không áp dụng một điểm cứng trên cần gạt nước làm chuẩn chung',
        tip: 'Vị trí cần gạt mưa, độ cao táp-lô và chiều dài cản trước khác nhau ở từng mẫu xe (Vios, Lanos, Gentra, Cruze, Accent, Verna…). Chỉ dùng điểm quan sát tự kiểm chứng trên đúng chiếc xe bạn đang cầm lái.',
        whenToUse: 'Khi đọc hoặc nghe kinh nghiệm truyền miệng trên mạng.',
        verifyNote: 'Thực hiện Bài thực hành hiệu chuẩn số 1, 2 và 7 để lấy số liệu thật cho riêng xe của bạn.',
      },
      {
        title: 'Dành 5 phút hiệu chuẩn mỗi khi đổi xe khác',
        tip: 'Trước khi ra đường với xe lạ hoặc nhận xe thi sát hạch, hãy chạy chậm qua vạch thẳng và dừng thử trước vật mềm 2–3 lần để mắt tự đồng bộ kích thước thân xe mới.',
        whenToUse: 'Đổi xe tập lái, nhận xe sát hạch, mượn xe gia đình.',
        verifyNote: 'Quy trình 6 bước căn xe khi khuất capo nằm ngay phía trên phần cẩm nang này.',
      },
    ],
  },
  {
    id: 'wheels',
    title: 'Căn bánh trước trái & bánh trước phải',
    shortLabel: 'Bánh trái / phải',
    summary: 'Phương pháp xác định vệt lăn thực tế hai bánh trước không phụ thuộc vào một hãng xe cố định.',
    tips: [
      {
        title: 'Liên hệ vệt bánh trước trái với vùng chân trái',
        tip: 'Trên các xe tay lái trái phổ thông, vệt lăn bánh trước trái thường chạy thẳng phía trước vùng chân trái (hơi chếch trái hơn bàn đạp côn). Khi né nắp cống nhỏ, ước lượng đường đi của chân trái lệch khỏi vật cản một gang tay.',
        whenToUse: 'Đi qua ổ gà nhỏ, gờ hố ga hoặc bài vệt bánh xe sân tập.',
        verifyNote: 'Mốc cảm nhận gần đúng — kiểm chứng bằng Bài thực hành hiệu chuẩn số 1.',
      },
      {
        title: 'Phối hợp hướng đường phía xa và gương trái',
        tip: 'Giữ xe đi thẳng rồi liếc gương chiếu hậu bên trái: thấy sườn xe song song và cách vạch sơn khoảng 20–30 cm là biết bánh trái đang đi chuẩn dọc theo vạch.',
        whenToUse: 'Chạy bám làn đường thẳng hoặc đường nhiều làn xe.',
        verifyNote: 'Đối chiếu thực tế qua Ảnh 5.5 (Loại C).',
      },
      {
        title: 'Khắc phục cảm giác “bên phải còn xa”',
        tip: 'Do ngồi lệch trái, não người mới thường ước lượng khoảng hở bên phải rộng hơn thực tế. Khi chưa chắc, chủ động chừa dư bên phải thêm 15–20 cm và kiểm tra gương phụ.',
        whenToUse: 'Đi phố đông xe máy hoặc cạnh bó vỉa bê tông bên phải.',
        verifyNote: 'Thực hành cặp Ảnh 5.3 (Loại A) + Ảnh 5.7 (Loại D) ở Bài hiệu chuẩn số 2.',
      },
      {
        title: 'Kiểm chứng bằng 3 cọc mềm / chai nhựa rỗng',
        tip: 'Đặt 3 cọc mềm cách nhau 3 m trên sân bằng, chạy cực chậm ở số 1 qua sát hai bên. Mỗi lượt dừng lại xuống đo khoảng hở thật giữa lốp và cọc để rèn mắt chuẩn xác.',
        whenToUse: 'Buổi đầu làm quen xe mới hoặc khi thường xuyên cán vạch phải.',
        verifyNote: 'Phương pháp an toàn và khách quan nhất cho mọi dòng xe số sàn đời cũ.',
      },
    ],
  },
  {
    id: 'front-gap',
    title: 'Căn khoảng cách dừng sau từng loại xe phía trước',
    shortLabel: 'Dừng sau xe',
    summary: 'Không dùng một vạch gạt mưa cố định cho mọi xe trước vì chiều cao gầm xe rất khác nhau.',
    tips: [
      {
        title: 'Dừng sau xe con / sedan phổ thông',
        tip: 'Dừng sớm sao cho qua kính lái vẫn nhìn thấy MỘT DẢI MẶT ĐƯỜNG NGAY DƯỚI HAI LỐP SAU của xe trước (~1,5–2,5 m). Đủ khoảng trống đánh lái vòng ra nếu xe trước chết máy.',
        whenToUse: 'Dừng đèn đỏ hoặc kẹt xe trên đường bằng đô thị.',
        verifyNote: 'Xem Ảnh 5.4: khi gạt mưa che mất đáy hai lốp sau tức là đã dừng quá sát (~0,8–1,0 m).',
      },
      {
        title: 'Dừng sau SUV, MPV hoặc xe bán tải gầm cao',
        tip: 'Do gầm xe trước cao nên phải dừng xa hơn so với xe con — giữ rõ khoảng mặt đường rộng dưới hai lốp sau để tối thiểu cách 2,5–3 m và không bị che mất tầm nhìn phía trước.',
        whenToUse: 'Đèn đỏ sau bán tải, xe khách 16 chỗ hoặc xe đa dụng gầm cao.',
        verifyNote: 'Tránh bám sát khiến xe trước lùi nhẹ hoặc nhả phanh dốc chạm ngay vào cản trước.',
      },
      {
        title: 'Dừng sau xe buýt, xe tải nặng, xe container',
        tip: 'Luôn chừa khoảng cách ít nhất 3–5 m để nằm ngoài điểm mù phía sau họ và vẫn thấy rõ đèn tín hiệu giao lộ phía trên.',
        whenToUse: 'Đường quốc lộ, vành đai hoặc trước cầu vượt.',
        verifyNote: 'Quy tắc an toàn: nếu bạn không thấy gương xe tải, tài xế xe tải không thấy xe bạn.',
        warning: 'Không dừng sát đuôi xe tải trên dốc cầu để phòng rủi ro tụt dốc khi đề-pa.',
      },
      {
        title: 'Dừng sau xe máy & dừng trên dốc cầu',
        tip: 'Với xe máy, dừng khi thấy rõ bánh sau chạm đất và chừa ~1,5–2 m. Khi dừng trên dốc cầu hoặc hầm chung cư, nới thêm 1–1,5 m và kéo phanh tay chờ đèn.',
        whenToUse: 'Giao lộ phố đông và dốc cầu giờ cao điểm.',
        verifyNote: 'Nếu xe máy len vào sát mũi xe khi đang chờ, nhẫn nại đợi họ lăn bánh thoát rồi mới nhả côn.',
      },
    ],
  },
  {
    id: 'curb-line',
    title: 'Căn lề phải & vạch dừng sa hình',
    shortLabel: 'Lề & vạch dừng',
    summary: 'Dừng đỗ sát lề gọn gàng theo luật Việt Nam và cách căn vạch dừng an toàn trong sân thi.',
    tips: [
      {
        title: 'Đỗ sát lề phải 15–25 cm theo Luật 36/2024',
        tip: 'Quan sát gương phụ bên phải thấy sườn xe song song và cách mép bó vỉa khoảng một gang tay (≤ 25 cm). Không cạ lốp vào đá vỉa hè sắc nhọn.',
        whenToUse: 'Dừng đón/trả khách hoặc đỗ xe đúng nơi cho phép trên phố.',
        verifyNote: 'Đối chiếu Ảnh 5.6 và Bài hiệu chuẩn số 5.',
      },
      {
        title: 'Hạ nhẹ gương phụ khi mới tập đỗ sát lề cao',
        tip: 'Khi xe trang bị gương chỉnh điện, có thể hạ nhẹ mặt gương phải xuống thấp ở tốc độ bò chậm để thấy trực tiếp lốp sau tiếp đất với vỉa hè.',
        whenToUse: 'Ghép song song sát lề đá cao hoặc sân tập.',
        verifyNote: 'BẮT BUỘC chỉnh trả gương về vị trí bình thường ngay sau khi rời điểm đỗ!',
      },
      {
        title: 'Dừng dốc cầu đề-pa: “Thà non 5 điểm hơn quá bị loại”',
        tip: 'Trong sát hạch hạng B, dừng hơi non trước vạch chỉ bị trừ 5 điểm nhưng vượt quá vạch sẽ bị loại trực tiếp. Khi mới học, chủ động dừng sớm hơn vạch khoảng 15–20 cm cho chắc chắn.',
        whenToUse: 'Bài dừng và khởi hành ngang dốc tại sân sát hạch.',
        verifyNote: 'Ghi nhận cảm giác trên đúng chiếc xe thi khi chạy thử buổi ôn xe chip.',
      },
      {
        title: 'Dừng trước đường sắt tối thiểu 5 m',
        tip: 'Chủ động dừng cách ray đường sắt gần nhất ít nhất 5 m theo quy định và tuyệt đối không dừng hay chuyển số giữa đường ray.',
        whenToUse: 'Qua đường ngang giao cắt đường sắt.',
        verifyNote: 'Hạ nhẹ kính nghe âm thanh và quan sát cả hai chiều ray trước khi qua chậm dứt khoát.',
      },
    ],
  },
  {
    id: 'narrow-gate',
    title: 'Căn khe hẹp, hẻm nhỏ & cổng nhà phố Việt Nam',
    shortLabel: 'Hẻm & cổng',
    summary: 'Nguyên tắc an toàn khi qua ngõ chật, chợ dân sinh và cổng nhà ống.',
    tips: [
      {
        title: 'Lấy bề rộng phủ bì HAI GƯƠNG làm chuẩn',
        tip: 'Thân xe sedan phổ thông rộng khoảng 1,68–1,78 m, nhưng tính cả hai gương mở ra có thể đạt 2,0–2,1 m. Khe đi an toàn tối thiểu cần rộng hơn khoảng 2,3–2,4 m.',
        whenToUse: 'Hẻm nhỏ, rào thi công hoặc khoảng trống giữa hai ô tô đỗ.',
        verifyNote: 'Tập quen kích thước gương xe đang học qua Bài hiệu chuẩn số 3.',
      },
      {
        title: 'Căn chắc bên trái trước – kiểm tra bên phải sau',
        tip: 'Vì ngồi lệch trái, hãy đưa sườn trái đi gọn sát vật cản trái ở biên an toàn (~15–20 cm) để nhường tối đa khoảng trống còn lại cho bên phải.',
        whenToUse: 'Luồn qua khe hẹp một chiều ở tốc độ bò côn cực chậm.',
        verifyNote: 'Không chắc chắn khoảng hở bên phải thì dừng hẳn hoặc nhờ người xi nhan.',
      },
      {
        title: 'Mở góc rộng trước khi vào cổng vuông góc',
        tip: 'Từ đường phố hẹp rẽ phải vào cổng nhà, cho xe dạt nhẹ sang trái (khi an toàn) để mở góc rộng rồi mới bẻ lái vào thẳng giữa hai trụ cổng.',
        whenToUse: 'Vào cổng nhà phố, ngõ cụt, ram hầm có khúc cua gắt.',
        verifyNote: 'Chỉ đánh lái sâu khi vai/gương đã ngang qua hẳn trụ cổng trong (Bài hiệu chuẩn số 9).',
      },
      {
        title: 'Phòng mở cửa bất ngờ khi đi cạnh hàng xe đỗ lề',
        tip: 'Cố gắng chừa khoảng cách ngang 70–90 cm với dãy ô tô đỗ dọc lề; nếu đường quá hẹp bắt buộc đi gần thì rà chậm chân phanh đề phòng cánh cửa bật mở hoặc người bước ra.',
        whenToUse: 'Đường phố có quán ăn, trường học hoặc bãi xe đỗ lề.',
        verifyNote: 'Nhìn xuyên kính xe phía trước để dự đoán xem có người đang ngồi bên trong không.',
      },
    ],
  },
  {
    id: 'mirror-reverse',
    title: 'Căn gương chiếu hậu khi lùi chuồng & ghép ngang',
    shortLabel: 'Lùi & ghép xe',
    summary: 'Phối hợp gương trái, gương phải, kính sau và kiểm soát góc văng đầu xe.',
    tips: [
      {
        title: 'Tay nắm cửa sau làm mốc gần trục bánh sau trong gương',
        tip: 'Trên hầu hết xe sedan 4 cửa, tay nắm cửa sau nằm gần vùng thẳng đứng của trục bánh sau trong gương bên. Quan sát nó giúp bạn ước lượng chính xác thời điểm bánh sau tới góc chuồng hoặc bó vỉa.',
        whenToUse: 'Lùi chuồng vuông góc, ghép song song, lùi vào cổng.',
        verifyNote: 'Xem rõ trên cả hai ảnh gương thật: Ảnh 5.5 và Ảnh 5.6.',
      },
      {
        title: 'Canh góc đầu xe văng ngược chiều khi lùi đánh lái',
        tip: 'Khi lùi và đánh lái phải mạnh để đuôi vào ô bên phải, góc cản trước BÊN TRÁI sẽ quét rộng ra ngoài. Trước khi đánh hết lái, bắt buộc kiểm tra phía trước đối diện có vướng cột hay xe khác không.',
        whenToUse: 'Bãi đỗ chật, ngõ hẹp quay đầu lùi.',
        verifyNote: 'Tránh thói quen chỉ dán mắt vào 2 gương sau mà quên mũi xe phía trước.',
      },
      {
        title: 'Trả thẳng lái ngay khi thân xe vừa song song vạch',
        tip: 'Nhìn đồng thời hai gương thấy sườn xe song song với hai vạch dọc là dừng chậm hoặc trả thẳng vô lăng ngay (~1,5 vòng từ hết lái trên đa số sedan số sàn).',
        whenToUse: 'Pha căn thẳng khi lùi chuồng và ghép ngang.',
        verifyNote: 'Nếu quên số vòng vô lăng, nhích thử chậm 10 cm để cảm nhận xe đi thẳng hay chéo.',
      },
      {
        title: 'Không ỷ lại hoàn toàn vào camera lùi',
        tip: 'Nhiều xe tập lái đời cũ không có camera lùi; nếu xe có lắp cũng chỉ hỗ trợ nhìn vật thấp sát cản sau, không thay được việc quét hai gương bên và quay đầu kiểm tra vùng khuất.',
        whenToUse: 'Mọi tình huống lùi xe, đặc biệt trời mưa mờ ống kính hoặc ban đêm.',
        verifyNote: 'Rèn kỹ năng lùi thuần gương qua Bài thực hành hiệu chuẩn số 10.',
      },
    ],
  },
];
