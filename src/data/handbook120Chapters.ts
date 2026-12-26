import type { HandbookChapterMeta, HandbookChapterNumber } from '../types/handbook120';

export const HANDBOOK_COMBINED_PDF_URL = '/cam-nang-120-tinh-huong.pdf';

export const HANDBOOK_CHAPTERS: HandbookChapterMeta[] = [
  {
    chapter: 1,
    range: '001–020',
    title: 'Giao thông trên đường phố',
    shortTitle: 'Đường phố',
    description:
      'Xử lý tình huống mật độ cao trong đô thị: người đi bộ, xe máy chen làn, xe buýt, mở cửa xe, đèn giao thông và ngõ giao nhau khuất tầm nhìn.',
    goldenRule: 'Chủ động rà phanh trước điểm khuất — luôn quét đủ 3 gương vì xe máy có thể xuất hiện ở cả hai bên hông.',
    env: 'urban',
    pdfFilename: 'cam-nang-chuong-1.pdf',
    pdfUrl: '/cam-nang-chuong-1.pdf',
  },
  {
    chapter: 2,
    range: '021–040',
    title: 'Giao thông trên đường nông thôn',
    shortTitle: 'Đường nông thôn',
    description:
      'Làm chủ đường làng, đường đê, ngã ba không biển báo, xe nông nghiệp chậm, gia súc thả rông, cầu cống hẹp và thời tiết nắng chói / mưa trơn.',
    goldenRule: 'Giảm tốc sớm khi qua khu dân cư, cổng nhà, bụi rậm — còi ngắn báo hiệu và luôn để dư biên né phía phải.',
    env: 'rural',
    pdfFilename: 'cam-nang-chuong-2.pdf',
    pdfUrl: '/cam-nang-chuong-2.pdf',
  },
  {
    chapter: 3,
    range: '041–060',
    title: 'Giao thông trên đường cao tốc',
    shortTitle: 'Đường cao tốc',
    description:
      'Kỹ năng tốc độ cao: giữ khoảng cách, nhập/tách làn, tránh xe dừng khẩn cấp, xe đi ngược chiều hiếm gặp, chướng ngại rơi và mưa trượt nước.',
    goldenRule: 'Thao tác lái mượt nhỏ góc, giữ khoảng cách tối thiểu 3–4 giây và nhìn xa ít nhất 200–300 m phía trước.',
    env: 'highway',
    pdfFilename: 'cam-nang-chuong-3.pdf',
    pdfUrl: '/cam-nang-chuong-3.pdf',
  },
  {
    chapter: 4,
    range: '061–080',
    title: 'Giao thông trên đường núi',
    shortTitle: 'Đường núi',
    description:
      'Xử lý cua tay áo khuất tầm nhìn, lên/xuống dốc dài bằng số thấp, sạt lở đá rơi, sương mù đặc, tránh xe đầu kéo và dừng xe trên đèo.',
    goldenRule: 'Lên dốc số nào xuống dốc số đó — phanh động cơ là chính, tuyệt đối không rà phanh chân liên tục.',
    env: 'mountain',
    pdfFilename: 'cam-nang-chuong-4.pdf',
    pdfUrl: '/cam-nang-chuong-4.pdf',
  },
  {
    chapter: 5,
    range: '081–100',
    title: 'Giao thông trên quốc lộ',
    shortTitle: 'Quốc lộ',
    description:
      'Tình huống tốc độ trung bình–cao với dòng xe hỗn hợp: vượt xe tải/container, giao cắt đường sắt, đường dẫn khu công nghiệp và ban đêm chói đèn pha.',
    goldenRule: 'Không vượt khi tầm nhìn chưa thông thoáng hết đoạn an toàn; nhường xe lớn ở nút giao và luôn phòng xe máy băng ngang.',
    env: 'national',
    pdfFilename: 'cam-nang-chuong-5.pdf',
    pdfUrl: '/cam-nang-chuong-5.pdf',
  },
  {
    chapter: 6,
    range: '101–120',
    title: 'Tình huống nguy hiểm & va chạm điển hình',
    shortTitle: 'Tình huống nguy hiểm',
    description:
      'Phòng vệ trước các kịch bản dẫn đến va chạm nghiêm trọng: tai nạn dây chuyền, nổ lốp, ngập sâu, xe mất kiểm soát, sương mù/khói và sự cố kỹ thuật trên đường.',
    goldenRule: 'Giữ bình tĩnh giữ chắc vô lăng thẳng — giảm tốc có kiểm soát, bật cảnh báo nguy hiểm và ưu tiên bảo vệ người trên xe.',
    env: 'accident',
    pdfFilename: 'cam-nang-chuong-6.pdf',
    pdfUrl: '/cam-nang-chuong-6.pdf',
  },
];

export function getHandbookChapterMeta(chapter: HandbookChapterNumber): HandbookChapterMeta {
  return HANDBOOK_CHAPTERS.find((c) => c.chapter === chapter) ?? HANDBOOK_CHAPTERS[0];
}
