import type {
  AlignmentMethodComparison,
  BrakingQA,
  MasteryModuleId,
  MasteryModuleMeta,
} from '../types/masteryK';

export const MASTERY_COMBINED_PDF_URL = '/cam-nang-chuyen-de-k1-k6.pdf';

export const MASTERY_MODULES: MasteryModuleMeta[] = [
  {
    id: 'K1',
    code: 'K1',
    shortTitle: 'Đánh lái & vào cua',
    title: 'Kỹ thuật đánh lái và vào cua an toàn',
    subtitle:
      '20 tình huống cua từ nhẹ đến gấp, đường đèo, đường hẹp, trời mưa và tầng hầm — trả lời đủ 9 câu hỏi thao tác.',
    goldenRule: 'Chậm trước khi đánh lái — mắt nhìn theo hướng muốn đi — trả lái dần khi mở góc.',
    pdfFilename: 'cam-nang-k1-vao-cua.pdf',
    pdfUrl: '/cam-nang-k1-vao-cua.pdf',
    lessonCount: 20,
  },
  {
    id: 'K2',
    code: 'K2',
    shortTitle: 'Phanh & ABS',
    title: 'Phanh êm, giảm tốc và phanh khẩn cấp',
    subtitle:
      '17 tình huống giảm tốc, dừng không chết máy, phanh trên đường trơn/xuống dốc/trong cua và phân biệt xe có ABS với không có ABS.',
    goldenRule: 'Phanh từ xa để xe êm — gặp nguy bất ngờ thì phanh thẳng dứt khoát, không nhìn chằm chằm vào vật cản.',
    pdfFilename: 'cam-nang-k2-phanh-abs.pdf',
    pdfUrl: '/cam-nang-k2-phanh-abs.pdf',
    lessonCount: 17,
  },
  {
    id: 'K3',
    code: 'K3',
    shortTitle: 'Số sàn & côn–ga–phanh',
    title: 'Kỹ thuật sang số và phối hợp côn – ga – phanh',
    subtitle:
      '22 bài hướng dẫn trọn vẹn cho xe số sàn: điểm bắt côn, lên/về số êm, bài mẫu rẽ phải từ số 3, chở nặng và giới thiệu kỹ thuật nâng cao.',
    goldenRule: 'Côn đạp dứt khoát, nhả có nhịp chờ ở điểm bắt — không áp cứng một tốc độ sang số cho mọi chiếc xe.',
    pdfFilename: 'cam-nang-k3-so-san.pdf',
    pdfUrl: '/cam-nang-k3-so-san.pdf',
    lessonCount: 22,
  },
  {
    id: 'K4',
    code: 'K4',
    shortTitle: 'Điều khiển xe êm',
    title: 'Kỹ thuật điều khiển xe êm và mượt',
    subtitle:
      '11 kỹ thuật giúp xe không giật khi khởi hành, không chúi đầu khi phanh, không lắc khi cua và bỏ hẳn thói quen xấu gây say xe.',
    goldenRule: 'Mọi thao tác chân ga, phanh, côn và vô lăng đều có đoạn bắt đầu mềm và kết thúc mềm.',
    pdfFilename: 'cam-nang-k4-lai-em.pdf',
    pdfUrl: '/cam-nang-k4-lai-em.pdf',
    lessonCount: 11,
  },
  {
    id: 'K5',
    code: 'K5',
    shortTitle: 'Căn xe Vios 2014–2018',
    title: 'Căn xe toàn diện trái – phải – trước – sau (Toyota Vios 2014–2018)',
    subtitle:
      '18 bài căn bánh xe, thân xe, đầu, đuôi và độ cắt cua trong theo thông số thật của Vios (tham chiếu người lái cao 1,75–1,78 m), kèm so sánh 11 phương pháp căn.',
    goldenRule: 'Hiểu nguyên lý chiếu từ mắt qua thân xe — mọi mốc kính lái đều là mốc ban đầu cần tự kiểm chứng bằng cọc mềm.',
    pdfFilename: 'cam-nang-k5-can-xe-vios.pdf',
    pdfUrl: '/cam-nang-k5-can-xe-vios.pdf',
    lessonCount: 18,
  },
  {
    id: 'K6',
    code: 'K6',
    shortTitle: 'Tình huống VN bổ sung',
    title: 'Tình huống giao thông Việt Nam còn thiếu & chuyên sâu',
    subtitle:
      '16 tình huống mới sau khi lọc trùng toàn bộ 67 bài A–H, 18 tình huống thực tế và 120 tình huống cẩm nang — dẫn chiếu Luật 36/2024/QH15 & NĐ 168/2024.',
    goldenRule: 'Đường phố Việt Nam thay đổi từng giây — luôn chừa biên thoát và đọc tín hiệu từ xa.',
    pdfFilename: 'cam-nang-k6-tinh-huong-vn.pdf',
    pdfUrl: '/cam-nang-k6-tinh-huong-vn.pdf',
    lessonCount: 16,
  },
];

export function getMasteryModuleMeta(id: MasteryModuleId): MasteryModuleMeta {
  return MASTERY_MODULES.find((m) => m.id === id) ?? MASTERY_MODULES[0];
}

/** 8 câu hỏi cốt lõi bắt buộc cho chuyên đề K2 (Phanh êm & khẩn cấp) */
export const BRAKING_CORE_QAS: BrakingQA[] = [
  {
    id: 'qa-1',
    question: 'Khi nào chỉ cần nhả ga là đủ?',
    shortAnswer: 'Khi chướng ngại còn xa, xe phía trước mới giảm nhẹ hoặc em đang vào trước khúc cua thoáng.',
    explanation:
      'Nhả hết ga trên xe số sàn đang cài số sẽ tạo lực phanh động cơ tự nhiên, giúp xe trôi chậm êm, không làm người ngồi sau giật người và giữ bàn đạp phanh mát.',
    commonTrap: 'Thấy xe trước hơi chậm đã đạp phanh gấp khiến xe sau giật mình.',
  },
  {
    id: 'qa-2',
    question: 'Khi nào cần đặt chân sang và đạp phanh?',
    shortAnswer: 'Ngay khi lực ghì của động cơ không đủ làm xe giảm tốc đúng khoảng cách em muốn.',
    explanation:
      'Đặt mũi chân phải sang phanh trước (tư thế chờ), chạm nhẹ lấy cảm giác rồi tăng lực mượt tùy khoảng cách. Nhờ vậy em có thêm gần nửa giây phản ứng quý giá.',
    commonTrap: 'Để chân phải lơ lửng trên chân ga tới tận lúc gần sát mới bật sang đạp phanh.',
  },
  {
    id: 'qa-3',
    question: 'Khi nào cần đạp côn lúc đang giảm tốc?',
    shortAnswer: 'Chỉ đạp sát côn khi xe sắp về gần tốc độ vòng tua cầm chừng (khoảng 10–15 km/h ở số 2 hoặc khi xe bắt đầu có dấu hiệu rung gằn) hoặc khi em cần về số.',
    explanation:
      'Đạp côn quá sớm ở tốc độ cao làm mất lực ghì an toàn của động cơ, xe trôi nhanh hơn và má phanh chịu toàn bộ tải. Hãy để số và phanh phối hợp trước, gần dừng mới cắt côn.',
    commonTrap: 'Vừa chạm phanh ở 50 km/h đã đạp tụt côn khiến xe có cảm giác "lao" tới trước.',
  },
  {
    id: 'qa-4',
    question: 'Khi nào được đạp phanh và côn cùng lúc?',
    shortAnswer: 'Khi phanh dừng khẩn cấp hoàn toàn (để xe không chết máy ngay khi đứng lại) hoặc khi xe đang bò rất chậm dưới 10–15 km/h.',
    explanation:
      'Ở tốc độ thấp hoặc trong tình huống phanh chết xe đột ngột, nhấn cả hai chân giúp bánh xe dừng đúng ý mà máy vẫn nổ để em còn đánh lái thoát hoặc đề-pa đi tiếp ngay.',
    commonTrap: 'Đạp côn trước phanh sau khi xe đang lao nhanh làm kéo dài quãng đường dừng.',
  },
  {
    id: 'qa-5',
    question: 'Có nên đạp côn ngay khi vừa bắt đầu phanh không?',
    shortAnswer: 'Không — trừ khi xe đang bò rất chậm trong hẻm hoặc kẹt xe.',
    explanation:
      'Ở tốc độ trên ~20–25 km/h, nối ly hợp giúp xe có thêm lực phanh động cơ ổn định, giữ trọng tâm xe đầm hơn. Phanh trước → cảm nhận xe chậm xuống → thấy tua hạ gần ngưỡng rung mới đạp côn.',
    commonTrap: 'Thói quen "côn–phanh đồng thời" ở mọi tốc độ khiến xe mất ổn định khi xuống dốc.',
  },
  {
    id: 'qa-6',
    question: 'Phanh giảm tốc thông thường khác phanh khẩn cấp thế nào?',
    shortAnswer: 'Phanh thường là 3 nhịp mượt (nhẹ → tăng dần → nhả nhẹ cuối); phanh khẩn cấp là dẫm mạnh, dứt khoát ngay từ nhịp đầu để rút ngắn tối đa quãng dừng.',
    explanation:
      'Phanh thường ưu tiên êm ái và báo đèn phanh sớm cho xe sau. Phanh khẩn cấp ưu tiên sống còn: không rà nhẹ chần chừ làm mất hàng mét đường quý giá.',
    commonTrap: 'Gặp nguy bất ngờ lại phanh rón rén vì sợ giật xe.',
  },
  {
    id: 'qa-7',
    question: 'Trên xe có ABS, tại sao KHÔNG được nhấp nhả phanh liên tục?',
    shortAnswer: 'Vì bơm thủy lực ABS đã tự động nhấp nhả hàng chục lần mỗi giây để bánh không bị khóa.',
    explanation:
      'Nếu em tự nhấp nhả bằng chân, em sẽ làm gián đoạn áp suất dầu và kéo dài quãng đường phanh đáng kể. Việc đúng duy nhất là đạp mạnh, giữ đều và đánh lái tránh nếu còn đường thoát.',
    commonTrap: 'Thấy bàn đạp rung khực khực dưới chân lại giật mình nhả ra.',
  },
  {
    id: 'qa-8',
    question: 'Vì sao không nên nhìn chằm chằm vào chướng ngại vật khi phanh tránh?',
    shortAnswer: 'Vì tay lái thường vô thức đánh theo hướng mắt đang nhìn (hiện tượng hút mắt).',
    explanation:
      'Nếu mắt dán cứng vào xe tải hay cột điện phía trước, bộ não sẽ kéo tay em lái thẳng vào chính vật đó. Hãy liếc nhanh xác định vật cản rồi chuyển mắt ngay về khe thoát an toàn.',
    commonTrap: 'Hoảng sợ nhìn thẳng vào đuôi xe trước hoặc ổ gà rồi đâm trúng chính nó.',
  },
];

/** Bảng so sánh đầy đủ 11 phương pháp căn xe trên Toyota Vios 2014–2018 */
export const VIOS_11_ALIGNMENT_METHODS: AlignmentMethodComparison[] = [
  {
    id: 'm01',
    name: '1. Căn bằng vị trí vô lăng (giữ thẳng tâm)',
    bestFor: 'Giữ xe giữa làn & căn sơ bộ bánh trái',
    howItWorks: 'Trên Vios, tâm và mép trái vô lăng lệch về bên phải so với lốp trước trái khoảng 25–30 cm khi nhìn chiếu ra mặt đường cách mũi xe 5–10 m.',
    initialCue: 'Đặt vai/tâm vô lăng ở nửa trái của làn đường thì cả thân xe nằm gọn trong làn.',
    calibrationNote: 'Không dịch theo vị trí ngồi quá nhiều, nhưng khi đường hẹp phải kiểm tra lại bằng gương.',
    blindSpotOrLimit: 'Chỉ đúng khi xe đi thẳng; khi đánh lái cua bánh sau cắt vào trong.',
    reliability: 'Cao',
  },
  {
    id: 'm02',
    name: '2. Căn bằng chân trụ A bên trái',
    bestFor: 'Xác định đường lăn bánh trước trái',
    howItWorks: 'Đường ngắm từ mắt người cao 1,75–1,78 m qua góc chân trụ A trái hướng chéo xuống gần vệt ngoài của lốp trước trái.',
    initialCue: 'Giữ vạch kẻ trái hoặc mép ổ gà nằm sát bên ngoài đường chiếu góc kính trái.',
    calibrationNote: 'Nâng ghế +3 cm hoặc tiến ghế +4 cm làm điểm chạm trên mặt đường dịch đáng kể.',
    blindSpotOrLimit: 'Bản thân trụ A che khuất người đi bộ/xe máy ở góc chéo 35–45°.',
    reliability: 'Trung bình',
  },
  {
    id: 'm03',
    name: '3. Căn bằng gương chiếu hậu ngoài (trái & phải)',
    bestFor: 'Căn lề, lùi xe, đi qua khe hẹp',
    howItWorks: 'Gương phản chiếu trực tiếp thân xe và lốp/lề phía sau theo đúng quang học (thân xe nằm mép trong gương, mặt đường bên ngoài).',
    initialCue: 'Chỉnh mặt gương thấy khoảng 1/4–1/5 hông xe và đường chân trời ở giữa gương.',
    calibrationNote: 'Mỗi khi đổi người lái phải chỉnh lại mặt gương điện.',
    blindSpotOrLimit: 'Gương phải có góc nhìn hẹp và chữ cảnh báo "vật gần hơn thực tế".',
    reliability: 'Cao',
  },
  {
    id: 'm04',
    name: '4. Căn bằng góc kính chắn gió bên phải',
    bestFor: 'Tránh cạ lề phải & xe đỗ ven đường',
    howItWorks: 'Tạo tia ngắm từ mắt người ngồi trái chéo qua góc dưới bên phải kính lái xuống dải ngoài bên phải xe.',
    initialCue: 'Khi đi thẳng, không để chân bó vỉa hay bánh xe máy lọt sâu vào phía trong góc kính.',
    calibrationNote: 'Phụ thuộc rất mạnh vào chiều cao ngồi — bắt buộc thử chai nước trên sân phẳng.',
    blindSpotOrLimit: 'Sai số tăng mạnh khi xe vào cua hoặc chạy lên/xuống dốc.',
    reliability: 'Trung bình',
  },
  {
    id: 'm05',
    name: '5. Căn bằng điểm trên cần gạt nước & chân kính',
    bestFor: 'Xác định sơ bộ vệt bánh phải (kiểu bài học sa hình)',
    howItWorks: 'Nhiều thầy dùng mốc gốc/đỉnh khớp cần gạt mưa bên phải thẳng hàng với vạch lề phải cách xe ~5–8 m.',
    initialCue: 'Trên Vios 2014–2018 (người 1,76 m), vùng giữa-phải chân kính thường ứng gần vệt ngoài bánh phải.',
    calibrationNote: 'Phải đánh dấu tạm bằng băng keo giấy khi tự tập sân vắng để chốt đúng mắt mình.',
    blindSpotOrLimit: 'Thay đổi ngay khi đổi đời xe, đổi cỡ lưỡi gạt hoặc ngồi lệch tư thế.',
    reliability: 'Tham khảo',
  },
  {
    id: 'm06',
    name: '6. Căn bằng vị trí bàn chân trái & bàn chân phải',
    bestFor: 'Cảm nhận trục lốp trước trái bằng cơ thể',
    howItWorks: 'Mép trái khoang để chân (gần bàn nghỉ chân) rất gần mặt phẳng lăn của bánh trước trái; chân ga nằm lệch vào gần tâm xe hơn nhiều.',
    initialCue: 'Hãy tưởng tượng em muốn "đạp" bàn chân trái vào giữa ổ gà → bánh trái sẽ lăn qua gần chỗ đó.',
    calibrationNote: 'Cảm nhận rất tự nhiên sau 2–3 buổi tập.',
    blindSpotOrLimit: 'Không giúp căn trực tiếp mép cản phải hoặc bánh phải.',
    reliability: 'Cao',
  },
  {
    id: 'm07',
    name: '7. Căn bằng mép nắp capo nhìn thấy được',
    bestFor: 'Ước lượng khoảng cách trước cản trước (dừng sau xe khác)',
    howItWorks: 'Khi mép capo vừa che khuất điểm tiếp đất của bánh sau xe trước, cản trước Vios còn cách xe trước khoảng 1,8–2,5 m.',
    initialCue: 'Đi phố: dừng ngay khi vẫn còn nhìn thấy vệt lốp sau xe trước chạm đất.',
    calibrationNote: 'Nâng ghế lên cao thấy thêm capo, thu ngắn khoảng cách ước lượng.',
    blindSpotOrLimit: 'Vios 2014–2018 có capo chúc thấp: nhiều người ngồi vừa không thấy hẳn mép mũi trước.',
    reliability: 'Trung bình',
  },
  {
    id: 'm08',
    name: '8. Căn bằng đường giao nhau tưởng tượng',
    bestFor: 'Giữ xe cân giữa làn hoặc bám đúng lề thẳng',
    howItWorks: 'Kéo dài hai mép làn đường hội tụ về điểm xa phía trước; nếu thân xe cân đúng tâm, hai vạch sẽ cắt chân kính đối xứng theo tỷ lệ mắt.',
    initialCue: 'Đừng nhìn xuống sát capo; hãy nhìn xa ~30–50 m để hai vạch tự cân bằng.',
    calibrationNote: 'Hiệu quả rõ rệt khi chạy quốc lộ/cao tốc tốc độ đều.',
    blindSpotOrLimit: 'Không áp dụng được trong ngõ nhỏ không có vạch kẻ.',
    reliability: 'Cao',
  },
  {
    id: 'm09',
    name: '9. Căn bằng hình chiếu & phối cảnh mặt đường',
    bestFor: 'Hiểu tại sao vật phía trước trông càng gần khi càng xuống thấp',
    howItWorks: 'Tất cả đường song song ngoài đời thật (mép đường, rãnh nước, vạch làn) đều nghiêng hội tụ về đường chân trời trước mặt người lái.',
    initialCue: 'Một điểm nằm ở góc dưới trái kính không song song với thành xe — phải nghĩ theo hình tam giác chiếu.',
    calibrationNote: 'Đọc kỹ hình chiếu ở bài K5.02 để không bị ảo giác thị giác.',
    blindSpotOrLimit: 'Dốc lên/xuống làm đường chân trời nhảy cao/thấp, gây sai lệch nếu máy móc.',
    reliability: 'Cao',
  },
  {
    id: 'm10',
    name: '10. Căn bằng hình ảnh bánh xe & tay nắm cửa trong gương',
    bestFor: 'Đỗ sát lề phải & lùi chuồng',
    howItWorks: 'Trong gương ngoài đã chỉnh chuẩn, tay nắm cửa sau nằm sát mép đường/bó vỉa cho thấy khoảng cách thân xe chỉ còn vài gang tay.',
    initialCue: 'Khi lùi sát lề, hạ tạm mặt gương phải nhìn thẳng điểm lốp sau chạm mép rãnh.',
    calibrationNote: 'Sau khi đỗ xong nhớ chỉnh mặt gương lên lại đúng tầm nhìn xa.',
    blindSpotOrLimit: 'Đường cong sát góc cột không thấy rõ nếu không liếc thêm vai.',
    reliability: 'Cao',
  },
  {
    id: 'm11',
    name: '11. Căn bằng vị trí vật cản so với thân xe & quy tắc "qua gương"',
    bestFor: 'Lách qua 2 xe đỗ, cổng hẹp hoặc chướng ngại ngang',
    howItWorks: 'Phủ bì 2 gương Vios (~1,96–1,99 m) rộng hơn thân xe (~1,70–1,73 m) mỗi bên khoảng 13 cm.',
    initialCue: 'Chỉ khi ĐI THẲNG: cả 2 gương qua lọt sạch khe thì thân xe cũng qua lọt.',
    calibrationNote: 'Nếu phải đánh lái cua giữa khe hẹp, quy tắc này hết hiệu lực vì bánh sau cắt cua trong.',
    blindSpotOrLimit: 'Vật cản thấp dưới tầm gương (bó vỉa, trụ bê tông lùn) không áp dụng được.',
    reliability: 'Cao',
  },
];
