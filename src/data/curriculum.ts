import {
  Chapter,
  ChecklistGroup,
  DashboardLampRef,
  LegalReference,
  Lesson,
  QuickProcedure,
  TrafficSignRef,
  WeekPlan,
} from '../types/textbook';
import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTER_5 } from './chapter5';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_PART_3 } from './chaptersPart3';
import { PART_A_CHAPTERS } from './partA';
import { PART_B_CHAPTERS } from './partB';
import { PART_C_CHAPTERS } from './partC';
import { PART_D_CHAPTERS } from './partD';
import { PART_E_CHAPTERS } from './partE';
import { PART_F_CHAPTERS } from './partF';

export const CORE_CHAPTERS: Chapter[] = [
  ...CHAPTERS_PART_1,
  CHAPTER_5,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
].sort((a, b) => a.number - b.number);

export const EXTENSION_CHAPTERS: Chapter[] = [
  ...PART_A_CHAPTERS,
  ...PART_B_CHAPTERS,
  ...PART_C_CHAPTERS,
  ...PART_D_CHAPTERS,
  ...PART_E_CHAPTERS,
  ...PART_F_CHAPTERS,
];

export const ALL_CHAPTERS: Chapter[] = [
  ...CORE_CHAPTERS,
  ...EXTENSION_CHAPTERS,
];

export const ALL_LESSONS: Array<{ chapter: Chapter; lesson: Lesson }> = ALL_CHAPTERS.flatMap(
  (chapter) => chapter.lessons.map((lesson) => ({ chapter, lesson }))
);

export const TOTAL_LESSON_COUNT = ALL_LESSONS.length;

export const STUDY_PLAN_10_WEEKS: WeekPlan[] = [
  {
    week: 1,
    title: 'Làm quen xe số sàn phổ thông & cảm giác chân côn',
    goal: 'Chỉnh đúng ghế, gương, dây an toàn và cảm nhận chính xác điểm bắt côn trên sân bằng.',
    chapterNumbers: [1, 2],
    theoryFocus: 'Cấu tạo xe, bảng đồng hồ, đèn cảnh báo, nguyên lý ly hợp và 3 mức phanh.',
    practiceFocus: 'Đi vòng kiểm tra xe, chỉnh ghế dưới 60 giây, bài “côn không ga” nhích tiến – dừng êm 20 lần.',
    recommendedHours: '4–5 giờ',
    passCriteria: '10 lần nhích bằng côn liên tiếp không chết máy và phân biệt đúng Côn – Phanh – Ga.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 1 và Chương 2 (≥80%).',
  },
  {
    week: 2,
    title: 'Khởi hành, dừng xe & chuyển số sàn mượt',
    goal: 'Làm chủ trình tự khởi hành 6 bước, xử lý chết máy và chuyển số 1→2→3→4→5 êm.',
    chapterNumbers: [3, 4],
    theoryFocus: 'Trình tự khởi hành/dừng, nguyên lý cửa số chữ H, chọn số theo tải và nguyên tắc lên/xuống dốc.',
    practiceFocus: '15 lượt khởi hành – dừng vạch êm, diễn tập chết máy dưới 8 giây, chuyển số không nhìn tay.',
    recommendedHours: '5–6 giờ',
    passCriteria: 'Khởi hành không quên phanh tay, tăng số 1→2→3 không giật khựng.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 3 và Chương 4 (≥80%).',
  },
  {
    week: 3,
    title: 'Kỹ thuật căn xe trọng tâm (Phần 1)',
    goal: 'Xác định đúng vị trí bánh trước trái, bánh trước phải, bánh sau, đầu/đuôi xe và giữa làn.',
    chapterNumbers: [5],
    theoryFocus: 'Bài 5.1 đến 5.10, bộ 7 ảnh thực tế góc nhìn ghế lái, cẩm nang 24 mẹo căn xe và ảnh thực tế Loại A, C, D.',
    practiceFocus: 'Đặt chai nhựa mềm/vạch phấn, chạy chậm và xuống xe đo trực tiếp khoảng hở thật 10 lần.',
    recommendedHours: '6 giờ',
    passCriteria: 'Ước lượng sai số trái/phải dưới 30 cm, đỗ sát lề phải 15–25 cm.',
    weeklyCheck: 'Chấm đạt thực hành bài 5.1–5.4 và 5.10.',
  },
  {
    week: 4,
    title: 'Căn khe hẹp, vào cua & đi đường thẳng',
    goal: 'Qua đường hẹp/cổng an toàn, hiểu lệch vết bánh sau và giữ xe ổn định giữa làn thẳng.',
    chapterNumbers: [5, 6],
    theoryFocus: 'Bài 5.11 đến 5.19, 10 bài tập hiệu chuẩn sân tập bằng cọc mềm và Chương 6 (nhìn xa, quét gương, giữ khoảng cách 3 giây).',
    practiceFocus: 'Qua hàng cọc rộng 2,4 m, đường vòng quanh co, đường thẳng 500 m quét gương đều nhịp.',
    recommendedHours: '6 giờ',
    passCriteria: 'Không chạm cọc tiêu mềm, giữ xe cân đối giữa làn đường thẳng.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 5 và Chương 6 (≥80%).',
  },
  {
    week: 5,
    title: 'Rẽ trái/phải, quay đầu, chuyển làn & vượt xe',
    goal: 'Bo cua chuẩn không cắt góc, quay đầu nhiều nhịp và chuyển làn đủ 3 bước quan sát.',
    chapterNumbers: [7, 8],
    theoryFocus: 'Quỹ đạo rẽ giao lộ, nơi cấm quay đầu, quy trình 5 bước chuyển làn và điều kiện cấm vượt.',
    practiceFocus: 'Rẽ trái/phải tại ngã tư giả định trên sân tập, quay đầu chữ Y trong sân 7 m, tập chuyển làn vạch đứt.',
    recommendedHours: '5–6 giờ',
    passCriteria: 'Không cắt góc làn đối diện, luôn liếc điểm mù trước khi đổi làn.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 7 và Chương 8 (≥80%).',
  },
  {
    week: 6,
    title: 'Làm chủ lùi xe và đỗ xe thực tế',
    goal: 'Lùi thẳng chuẩn, lùi chuồng vuông góc, ghép song song và biết khóa bánh trên đường dốc.',
    chapterNumbers: [9, 10],
    theoryFocus: 'Quy tắc đuôi đi bên nào lái bên đó, góc văng đầu xe, 4 pha đỗ vuông góc/ngang.',
    practiceFocus: 'Lùi thẳng 20 m, 5 lần lùi chuồng vuông góc, 5 lần ghép ngang cách lề ≤25 cm.',
    recommendedHours: '6 giờ',
    passCriteria: 'Vào ô đỗ gọn gàng tối đa 2 nhịp sửa, không va cọc mềm.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 9 và Chương 10 (≥80%).',
  },
  {
    week: 7,
    title: 'Ôn thi sát hạch GPLX hạng B (Quy định 2025)',
    goal: 'Nắm vững cấu trúc lý thuyết 600 câu, 60 câu điểm liệt, 11 bài sa hình và đường trường.',
    chapterNumbers: [11],
    theoryFocus: 'Luật 36/2024/QH15, Thông tư 12/2025/TT-BCA, biển báo QCVN 41:2024 và lỗi truất quyền thi.',
    practiceFocus: 'Chạy thử sân cảm biến 3–5 vòng hoàn chỉnh, tập kỹ bài Đề-pa và Tình huống nguy hiểm.',
    recommendedHours: '6–7 giờ',
    passCriteria: 'Lý thuyết thử đạt ≥27/30 (0 sai điểm liệt), sa hình đạt ≥80/100 điểm trong 18 phút.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 11 và ghi chép 3 bài dễ mất điểm nhất.',
  },
  {
    week: 8,
    title: 'Thực chiến giao thông đô thị Việt Nam',
    goal: 'Di chuyển điềm tĩnh, an toàn trong đường đông xe máy, vòng xuyến và giao lộ phức tạp.',
    chapterNumbers: [12],
    theoryFocus: 'Quy tắc nhường vòng xuyến, đọc dấu hiệu xe máy tạt đầu, điểm mù xe buýt và xe tải.',
    practiceFocus: 'Lái cùng giáo viên qua ít nhất 3 vòng xuyến, đường đông giờ cao điểm và tuyến có xe buýt.',
    recommendedHours: '5–6 giờ',
    passCriteria: 'Không giật phanh/lái gấp, chủ động chuyển chân hờ phanh tại cổng trường & hẻm khuất.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 12 (≥80%).',
  },
  {
    week: 9,
    title: 'Điều kiện khó & xử lý tình huống khẩn cấp',
    goal: 'Làm chủ khởi hành ngang dốc, ứng phó mưa ngập/đêm tối và nhớ phản xạ sự cố kỹ thuật.',
    chapterNumbers: [13, 14],
    theoryFocus: 'Đổ dốc bằng phanh động cơ, chống thủy kích đường ngập, nổ lốp, mất phanh, quá nhiệt, 113–114–115.',
    practiceFocus: '10 lần đề-pa phanh tay trên dốc thực, tập bật sấy kính và chuẩn bị bộ cảnh báo trong cốp.',
    recommendedHours: '4–5 giờ',
    passCriteria: 'Đề-pa không tụt quá 15 cm, đọc đúng quy trình 4 tình huống khẩn cấp.',
    weeklyCheck: 'Hoàn thành kiểm tra cuối Chương 13 và Chương 14 (≥80%).',
  },
  {
    week: 10,
    title: 'Lái xe độc lập & tổng duyệt đầu ra toàn khóa',
    goal: 'Tự tin lên kế hoạch chuyến đi an toàn và hoàn thành bài kiểm tra tổng hợp 7 hạng mục.',
    chapterNumbers: [15, 16],
    theoryFocus: 'Dùng bản đồ an toàn, nghỉ ngơi đường dài, giấy tờ bắt buộc và khung đánh giá 7 năng lực.',
    practiceFocus: '1 chuyến tổng duyệt 45 phút cùng giáo viên (phố, dốc, vòng xuyến, lùi chuồng, ghép ngang).',
    recommendedHours: '4–5 giờ',
    passCriteria: 'Đạt ≥85% bài kiểm tra tổng hợp Chương 16 và đánh dấu hoàn tất danh mục kiểm tra.',
    weeklyCheck: 'Sẵn sàng dự thi sát hạch và lên kế hoạch 5 chuyến ngắn đầu tiên sau khi nhận bằng.',
  },
];

export const QUICK_PROCEDURES: QuickProcedure[] = [
  {
    id: 'proc-start',
    title: 'Quy trình khởi hành đường bằng',
    whenToUse: 'Mỗi lần bắt đầu lăn bánh trên sân tập hoặc đường phố phẳng.',
    steps: [
      'Đạp hết côn + giữ phanh chân, kiểm tra số N.',
      'Đề nổ máy (nhả tay ngay khi máy nổ).',
      'Đạp hết côn, gài số 1.',
      'Bật xi nhan trái, quan sát gương giữa – trái – điểm mù.',
      'Hạ hết phanh tay (xác nhận đèn đỏ trên bảng đồng hồ tắt).',
      'Nhả côn chậm đến điểm bắt (giữ 1–2 giây), đệm nhẹ ga rồi nhả hết côn.',
    ],
    warning: 'Không gào ga trên 2.000 vòng/phút; luôn kiểm tra phanh tay đã hạ hết.',
  },
  {
    id: 'proc-stop',
    title: 'Quy trình dừng xe an toàn',
    whenToUse: 'Dừng đèn đỏ lâu, dừng đón khách hoặc kết thúc chuyến đi.',
    steps: [
      'Bật xi nhan phải từ xa và quan sát xe máy phía sau.',
      'Nhả ga, rà phanh đều đưa xe song song lề phải (15–25 cm).',
      'Khi xe sắp dừng hẳn, đạp hết chân côn.',
      'Nới nhẹ phanh mét cuối để xe đứng êm.',
      'Đưa cần số về N và kéo chặt phanh tay rồi mới nhả hai chân.',
    ],
    warning: 'Nếu tắt máy rời xe: nhớ tắt đèn chiếu sáng, điều hòa và mở cửa bằng tay phải.',
  },
  {
    id: 'proc-lane',
    title: 'Quy trình chuyển làn',
    whenToUse: 'Trên đường nhiều làn có vạch kẻ nét đứt.',
    steps: [
      'Xác nhận vạch đứt cho phép chuyển làn.',
      'Nhìn gương giữa → nhìn gương bên định chuyển.',
      'Bật xi nhan báo trước tối thiểu 3–5 giây.',
      'Liếc nhanh qua vai kiểm tra điểm mù.',
      'Lướt chéo mượt giữ đều ga, trả thẳng xe rồi tắt xi nhan.',
    ],
    warning: 'Không cắt một mạch qua 2 làn và không phanh đột ngột khi nhập làn.',
  },
  {
    id: 'proc-turn',
    title: 'Quy trình rẽ trái / rẽ phải',
    whenToUse: 'Tại ngã ba, ngã tư hoặc cổng ngõ.',
    steps: [
      'Bật xi nhan sớm trước 30–50 m.',
      'Rà phanh giảm tốc độ (về số 2 ở ngã tư hẹp).',
      'Quan sát gương bên rẽ, điểm mù và né trụ A.',
      'Nhường người đi bộ và xe đi thẳng (khi rẽ trái).',
      'Rẽ phải: vai ngang mép cua mới lái · Rẽ trái: gần tâm giao lộ mới lái.',
      'Trả lái mượt khi mũi xe thẳng về làn mới.',
    ],
    warning: 'Rẽ phải phải cảnh giác xe máy luồn trong; rẽ trái tránh cắt góc làn ngược chiều.',
  },
  {
    id: 'proc-reverse',
    title: 'Quy trình lùi xe',
    whenToUse: 'Ra khỏi ngõ, bãi đỗ hoặc quay đầu nhiều nhịp.',
    steps: [
      'Dừng hẳn xe hoàn toàn, bật đèn khẩn cấp nếu nơi đông người.',
      'Quan sát sau đuôi, hạ kính nghe xung quanh.',
      'Đạp hết côn, gài số R.',
      'Rà côn cực chậm (chân phải hờ phanh, KHÔNG đạp ga).',
      'Nhớ: đuôi đi bên nào xoay vô lăng bên đó, luôn canh góc đầu văng ngược.',
    ],
    warning: 'Thấy hẹp hoặc nghi ngờ phải dừng hẳn để tiến lên sửa hoặc xuống kiểm tra.',
  },
  {
    id: 'proc-park',
    title: 'Quy trình đỗ xe & ghép ngang',
    whenToUse: 'Đỗ vuông góc tại bãi xe hoặc song song ven đường.',
    steps: [
      'Chọn ô trống hợp pháp (không có biển P.130/P.131a), bật đèn báo.',
      'Vuông góc: mở góc 45° → lùi chậm soi đều 2 gương → song song thì trả thẳng lùi sâu.',
      'Ghép ngang: đỗ ngang xe trước → hết lái phải lùi tạo góc ~45° → trả thẳng lùi sâu → hết lái trái ép song song.',
      'Chỉnh thẳng bánh, giữ đủ khoảng mở cửa và cốp sau.',
      'Về N, kéo chặt phanh tay, tắt đèn và khóa xe.',
    ],
    warning: 'Đỗ trên đường dốc: sau khi tắt máy gài thêm số 1 (lên dốc) hoặc số R (xuống dốc).',
  },
];

export const TRAFFIC_SIGNS: TrafficSignRef[] = [
  { id: 's1', code: 'P.102', name: 'Cấm đi ngược chiều', group: 'Cấm', meaning: 'Cấm các loại xe đi vào theo chiều đặt biển (trừ xe ưu tiên).', actionTip: 'Tuyệt đối không rẽ vào; dễ mất an toàn nghiêm trọng.' },
  { id: 's2', code: 'P.123a', name: 'Cấm rẽ trái', group: 'Cấm', meaning: 'Cấm các loại xe rẽ trái tại nơi giao nhau.', actionTip: 'Chú ý kiểm tra có kèm biển cấm quay đầu riêng hay không (theo QCVN 41:2024).' },
  { id: 's3', code: 'P.124a', name: 'Cấm quay đầu xe', group: 'Cấm', meaning: 'Cấm xe cơ giới quay đầu theo kiểu chữ U.', actionTip: 'Đi tiếp đến nơi được phép quay đầu hợp lệ.' },
  { id: 's4', code: 'P.130', name: 'Cấm dừng xe và đỗ xe', group: 'Cấm', meaning: 'Không được dừng lẫn đỗ ở phía đặt biển.', actionTip: 'Nhớ mẹo: hai vạch chéo X là cấm CẢ HAI (dừng và đỗ).' },
  { id: 's5', code: 'P.131a', name: 'Cấm đỗ xe', group: 'Cấm', meaning: 'Được dừng tạm thời theo quy định, nhưng cấm đỗ xe.', actionTip: 'Một vạch chéo / chỉ cấm đỗ, không cấm dừng nhanh.' },
  { id: 's6', code: 'P.127', name: 'Tốc độ tối đa cho phép', group: 'Cấm', meaning: 'Không được chạy vượt quá con số ghi trên biển (km/h).', actionTip: 'Giảm tốc trước khi đi ngang qua biển.' },
  { id: 's7', code: 'W.207', name: 'Giao nhau với đường không ưu tiên', group: 'Nguy hiểm', meaning: 'Đường bạn đang đi là đường ưu tiên tại giao lộ phía trước.', actionTip: 'Vẫn giảm tốc rà phanh đề phòng xe từ đường nhánh lao ra.' },
  { id: 's8', code: 'W.208', name: 'Giao nhau với đường ưu tiên', group: 'Nguy hiểm', meaning: 'Tam giác lộn ngược: phải nhường đường cho xe trên đường ưu tiên.', actionTip: 'Chủ động chậm lại hoặc dừng nhường trước giao lộ.' },
  { id: 's9', code: 'W.224', name: 'Đường người đi bộ cắt ngang', group: 'Nguy hiểm', meaning: 'Báo trước vạch sang đường cho người đi bộ.', actionTip: 'Giảm tốc độ, nhường người đang đi qua vạch.' },
  { id: 's10', code: 'W.210', name: 'Giao nhau với đường sắt có rào chắn', group: 'Nguy hiểm', meaning: 'Sắp tới đường sắt cắt ngang có thanh chắn.', actionTip: 'Chú ý chuông/đèn đỏ và không dừng đỗ trên đường ray.' },
  { id: 's11', code: 'R.303', name: 'Nơi giao nhau chạy theo vòng xuyến', group: 'Hiệu lệnh', meaning: 'Các xe phải chạy vòng quanh đảo an toàn theo mũi tên.', actionTip: 'Có biển này: nhường xe đi từ bên TRÁI trong vòng.' },
  { id: 's12', code: 'I.408', name: 'Nơi đỗ xe', group: 'Chỉ dẫn', meaning: 'Chỉ dẫn khu vực được phép đỗ xe.', actionTip: 'Quan sát thêm biển phụ về giờ đỗ và hướng đỗ.' },
];

export const DASHBOARD_LAMPS: DashboardLampRef[] = [
  { id: 'brake', name: 'Cảnh báo phanh / Phanh tay', color: 'red', meaning: 'Phanh tay chưa hạ hết hoặc hệ thống phanh thiếu dầu/lỗi.', action: 'Hạ hết phanh tay; nếu vẫn sáng đỏ thì dừng an toàn gọi kỹ thuật.' },
  { id: 'oil', name: 'Áp suất dầu động cơ', color: 'red', meaning: 'Áp suất dầu bôi trơn quá thấp, nguy cơ hỏng/bó máy.', action: 'Tấp lề tắt máy ngay và gọi cứu hộ.' },
  { id: 'temp', name: 'Nhiệt độ nước làm mát cao', color: 'red', meaning: 'Động cơ bị quá nhiệt.', action: 'Dừng tắt máy, tuyệt đối KHÔNG mở nắp két nước khi đang nóng.' },
  { id: 'battery', name: 'Hệ thống sạc / Ắc quy', color: 'red', meaning: 'Ắc quy không được sạc khi máy đang nổ.', action: 'Tắt bớt phụ tải điện và sớm đưa xe vào xưởng kiểm tra.' },
  { id: 'seatbelt', name: 'Chưa thắt dây an toàn', color: 'red', meaning: 'Người lái (hoặc ghế phụ) chưa cài khóa dây an toàn.', action: 'Thắt dây an toàn đúng chuẩn trước khi di chuyển.' },
  { id: 'engine', name: 'Cảnh báo lỗi động cơ', color: 'amber', meaning: 'Cảm biến động cơ/khí thải phát hiện bất thường.', action: 'Đi chậm nhẹ nhàng đến gara/đại lý để đọc lỗi (nếu đèn nhấp nháy phải dừng).' },
  { id: 'fuel', name: 'Sắp hết nhiên liệu', color: 'amber', meaning: 'Lượng xăng trong bình chỉ còn ít.', action: 'Chủ động tìm trạm xăng gần nhất để đổ.' },
  { id: 'abs', name: 'Lỗi chống bó cứng phanh (ABS)', color: 'amber', meaning: 'Chức năng ABS tạm mất tác dụng (phanh thường vẫn dùng được).', action: 'Đi chậm tăng khoảng cách và sớm kiểm tra hệ thống phanh.' },
  { id: 'highbeam', name: 'Đèn chiếu xa (pha)', color: 'blue', meaning: 'Đèn pha đang chiếu thẳng tầm xa.', action: 'Chuyển về chiếu gần (cốt) khi đi phố hoặc có xe đối diện.' },
  { id: 'turn', name: 'Đèn báo rẽ (xi nhan)', color: 'green', meaning: 'Đang bật tín hiệu rẽ trái, rẽ phải hoặc đèn khẩn cấp.', action: 'Đảm bảo tắt xi nhan ngay sau khi đã rẽ/nhập làn xong.' },
];

export const LIGHT_TYPES_TABLE = [
  { type: 'Đèn định vị ban ngày / Đèn téc', icon: 'Nấc 1 trên cần trái', usage: 'Trời chạng vạng sớm, hầm gửi xe sáng rõ, giúp xe dễ nhận diện.' },
  { type: 'Đèn chiếu gần (Cốt)', icon: 'Nấc 2 trên cần trái', usage: 'Dùng thường xuyên khi đi trong khu dân cư ban đêm, trời mưa, sương mù nhẹ.' },
  { type: 'Đèn chiếu xa (Pha)', icon: 'Đẩy cần trái ra trước', usage: 'Chỉ dùng ngoài khu dân cư vắng bóng xe ngược chiều; phải hạ về cốt ngay khi thấy xe khác.' },
  { type: 'Nháy đèn pha (Xin đường)', icon: 'Kéo nhẹ cần trái về phía mình', usage: 'Cảnh báo ngắn gọn ban đêm ở ngã tư khuất hoặc khi xin vượt.' },
  { type: 'Đèn xi nhan trái / phải', icon: 'Gạt xuống (trái) / Gạt lên (phải)', usage: 'Báo trước khi rẽ, chuyển làn, tấp lề, xuất phát hoặc kết thúc bài thi.' },
  { type: 'Đèn cảnh báo nguy hiểm', icon: 'Nút tam giác đỏ giữa bảng', usage: 'Xe hỏng giữa đường, dừng khẩn cấp, tình huống nguy hiểm khi thi sa hình.' },
  { type: 'Đèn sương mù (tùy phiên bản)', icon: 'Vòng xoay phụ trên cần trái', usage: 'Trời mưa dày hoặc sương mù vùng núi để chiếu thấp bám mặt đường.' },
];

export const COMMON_BEGINNER_MISTAKES = [
  { mistake: 'Nhả côn vụt qua điểm bắt côn → chết máy', solution: 'Giữ yên chân trái 1–2 giây đúng lúc xe hơi rung trầm nhích lên.' },
  { mistake: 'Gác chân trái hờ lên bàn đạp côn liên tục', solution: 'Sau khi sang số xong, đặt hẳn chân trái xuống bệ nghỉ bên trái.' },
  { mistake: 'Nhìn sát mũi xe khi đi thẳng', solution: 'Kéo tầm mắt xa 30–50 m để giữ xe cân giữa làn như đường ray.' },
  { mistake: 'Ngồi lệch thẳng lên tim làn đường', solution: 'Nhớ tay lái bên trái — người lái ngồi hơi lệch trái tim làn thì xe mới ở giữa.' },
  { mistake: 'Đánh lái chuyển làn/rẽ trước rồi mới nhìn gương', solution: 'Tuân thủ: Gương giữa → Gương bên → Điểm mù → Xi nhan → Đánh lái.' },
  { mistake: 'Quên hạ phanh tay khi khởi hành', solution: 'Nhìn bảng đồng hồ xác nhận đèn đỏ phanh tay đã tắt hẳn.' },
  { mistake: 'Về số N thả trôi khi xuống dốc', solution: 'Giữ số thấp (1 hoặc 2) để động cơ tự hãm tốc, tránh cháy mất phanh.' },
  { mistake: 'Chỉ nhìn màn hình camera khi lùi', solution: 'Phối hợp gương hai bên + kính sau + canh góc đầu văng ngược.' },
  { mistake: 'Mở cửa trái bằng tay trái không nhìn sau', solution: 'Tập mở cửa bằng tay phải để thân người tự xoay kiểm tra xe máy.' },
  { mistake: 'Tâm lý cuống cuồng khi xe sau bấm còi', solution: 'An toàn của bạn và người xung quanh là trên hết — chậm mà chắc.' },
];

export const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: 'chk-before',
    title: '1. Danh mục kiểm tra trước khi lái xe',
    description: 'Thực hiện trong khoảng 2 phút trước mỗi chuyến đi thực tế hoặc buổi tập.',
    items: [
      { id: 'b1', text: 'Đi 1 vòng quanh xe kiểm tra lốp, vết rách/đinh, đèn, kính và vật cản dưới gầm', critical: true },
      { id: 'b2', text: 'Kiểm tra đủ giấy tờ bắt buộc: GPLX phù hợp, đăng ký, đăng kiểm, bảo hiểm' },
      { id: 'b3', text: 'Kiểm tra kính lái, gương hai bên sạch sẽ và gạt mưa còn tốt (khi trời mưa)' },
      { id: 'b4', text: 'Chỉnh ghế trượt tiến–lùi sao cho đạp hết côn chân trái vẫn hơi chùng', critical: true },
      { id: 'b5', text: 'Chỉnh 3 gương chiếu hậu mở rộng hợp lý (chỉ thấy khoảng 1/5 thân xe)' },
      { id: 'b6', text: 'Thắt dây an toàn đúng chuẩn vai – xương chậu cho mọi người trên xe', critical: true },
      { id: 'b7', text: 'Kiểm tra cần số ở N, phanh tay đang kéo trước khi đề nổ máy' },
      { id: 'b8', text: 'Liếc bảng đồng hồ: không còn đèn cảnh báo ĐỎ bất thường sau khi nổ máy', critical: true },
      { id: 'b9', text: 'Cài sẵn bản đồ định vị trên giá đỡ cố định (không cầm tay khi chạy)' },
    ],
  },
  {
    id: 'chk-after',
    title: '2. Danh mục kết thúc chuyến đi',
    description: 'Bảo đảm xe đứng yên an toàn, không hết bình ắc quy và không bỏ sót đồ.',
    items: [
      { id: 'a1', text: 'Đỗ đúng nơi hợp pháp, cách lề phải ≤25 cm, không chắn cổng/ngõ' },
      { id: 'a2', text: 'Trả thẳng bánh trước (trừ khi đỗ dốc có bó vỉa cần xoay khóa bánh)' },
      { id: 'a3', text: 'Đưa cần số về N và kéo chặt phanh tay cơ khí', critical: true },
      { id: 'a4', text: 'Tắt điều hòa, quạt gió, tắt công tắc đèn chiếu sáng và đèn trần', critical: true },
      { id: 'a5', text: 'Tắt động cơ (nếu đỗ dốc gài thêm số 1 khi lên dốc hoặc R khi xuống dốc)' },
      { id: 'a6', text: 'Kiểm tra kính cửa đã kéo kín hết' },
      { id: 'a7', text: 'Dùng tay phải mở hé cửa nhìn gương kiểm tra xe máy trước khi bước xuống', critical: true },
      { id: 'a8', text: 'Khóa cửa và kiểm tra chắc chắn không bỏ quên trẻ em/đồ giá trị trong xe', critical: true },
    ],
  },
  {
    id: 'chk-exam',
    title: '3. Danh mục chuẩn bị trước ngày thi sát hạch hạng B',
    description: 'Rà soát từ tối hôm trước đến lúc ngồi vào xe thi.',
    items: [
      { id: 'e1', text: 'Chuẩn bị giấy tờ tùy thân hợp lệ theo thông báo của trung tâm sát hạch', critical: true },
      { id: 'e2', text: 'Ngủ đủ giấc tối hôm trước, ăn sáng nhẹ, tuyệt đối không dùng rượu bia', critical: true },
      { id: 'e3', text: 'Chọn giày đế mỏng, ôm chân, không đi dép lê hoặc giày cao gót' },
      { id: 'e4', text: 'Để điện thoại/thiết bị truyền tin ngoài phòng thi theo đúng quy định' },
      { id: 'e5', text: 'Ôn lại 60 câu điểm liệt và 11 bài sa hình (lỗi trừ điểm vs lỗi truất quyền)' },
      { id: 'e6', text: 'Khi lên xe thi: chỉnh ghế – gương – dây an toàn – thử nhẹ điểm bắt côn' },
      { id: 'e7', text: 'Ghi nhớ: chờ hết tiếng báo tình huống nguy hiểm mới tắt nút tam giác đỏ', critical: true },
    ],
  },
  {
    id: 'chk-solo',
    title: '4. Phiếu tự đánh giá khả năng lái độc lập (7 hạng mục)',
    description: 'Chỉ tự lái ra đường đông khi bạn đánh dấu trung thực đạt cả 7 năng lực dưới đây.',
    items: [
      { id: 's1', text: 'Kiến thức: Hiểu vững biển báo QCVN 41:2024 và quy tắc nhường đường' },
      { id: 's2', text: 'Điều khiển: Khởi hành 10/10 êm, phanh mượt, xử lý chết máy dưới 8 giây' },
      { id: 's3', text: 'Căn xe: Căn chuẩn bánh trái/phải, khe hẹp và đỗ sát lề ≤25 cm' },
      { id: 's4', text: 'Chuyển số: Sang số 1–5 êm không nhìn tay, lên/xuống dốc đúng số' },
      { id: 's5', text: 'Lùi và đỗ: Lùi thẳng, lùi chuồng và ghép ngang gọn tối đa 2 nhịp sửa' },
      { id: 's6', text: 'Giao thông VN: Điềm tĩnh trước xe máy, ngã tư, vòng xuyến, xe buýt/tải' },
      { id: 's7', text: 'Khẩn cấp: Thuộc lòng quy trình nổ lốp, mất phanh, quá nhiệt và đường ngập' },
    ],
  },
];

export const LEGAL_REFERENCES: LegalReference[] = [
  {
    title: 'Luật Trật tự, an toàn giao thông đường bộ',
    documentCode: '36/2024/QH15',
    effectiveDate: '01/01/2025',
    issuer: 'Quốc hội nước CHXHCN Việt Nam',
    summary: 'Quy định phân hạng giấy phép lái xe mới (hạng B), quy tắc giao thông đường bộ, cấm tuyệt đối nồng độ cồn, dừng/đỗ xe sát lề phải ≤0,25 m và các điều kiện an toàn.',
    url: 'https://chinhphu.vn',
    checkedDate: 'Tháng 12/2026',
  },
  {
    title: 'Thông tư quy định về sát hạch, cấp giấy phép lái xe',
    documentCode: '12/2025/TT-BCA',
    effectiveDate: '01/03/2025',
    issuer: 'Bộ Công an',
    summary: 'Chuyển giao quản lý sát hạch, cấp GPLX sang Bộ Công an; quy chuẩn bộ 600 câu hỏi lý thuyết, 60 câu điểm liệt, cấu trúc bài thi và kỷ luật phòng thi.',
    url: 'https://bocongan.gov.vn',
    checkedDate: 'Tháng 12/2026',
  },
  {
    title: 'Thông tư quy định về tốc độ và khoảng cách an toàn của xe cơ giới',
    documentCode: '38/2024/TT-BGTVT',
    effectiveDate: '01/01/2025',
    issuer: 'Bộ Giao thông vận tải',
    summary: 'Quy định tốc độ tối đa ô tô con trong khu đông dân cư (50/60 km/h), ngoài khu đông dân cư (80/90 km/h) và khoảng cách an toàn tối thiểu (35/55/70/100 m theo dải tốc độ trong điều kiện khô ráo, bằng phẳng).',
    url: 'https://thuvienphapluat.vn',
    checkedDate: 'Tháng 12/2026',
  },
  {
    title: 'Quy chuẩn kỹ thuật quốc gia về báo hiệu đường bộ',
    documentCode: 'QCVN 41:2024/BGTVT',
    effectiveDate: '01/01/2025',
    issuer: 'Bộ Giao thông vận tải',
    summary: 'Hệ thống biển báo hiệu đường bộ, vạch kẻ đường, đèn tín hiệu và quy định cập nhật về ý nghĩa các biển cấm rẽ/quay đầu.',
    checkedDate: 'Tháng 12/2026',
  },
  {
    title: 'Sổ tay hướng dẫn sử dụng xe số sàn phổ thông (theo đúng đời xe)',
    documentCode: 'Tài liệu kỹ thuật nhà sản xuất',
    effectiveDate: 'Theo phiên bản xe',
    issuer: 'Hãng sản xuất từng dòng xe',
    summary: 'Thông số kích thước thân xe, áp suất lốp tiêu chuẩn, dung tích dầu/nước làm mát, lịch bảo dưỡng và cách vận hành chi tiết các nút điều khiển.',
    checkedDate: 'Đối chiếu trực tiếp trên xe bạn sử dụng',
  },
];
