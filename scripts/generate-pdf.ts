import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import { IMAGE_ORIGIN_LABEL, TEXTBOOK_IMAGES, type TextbookImageKey } from '../src/data/assets';
import { getImageMeta } from '../src/data/imageRegistry';
import {
  ALL_MANUAL_LESSONS,
  MANUAL_GROUPS,
  getLessonsByGroup,
  runImageAudit,
} from '../src/data/manualIndex';
import {
  ACTION_KEYWORDS,
  CAMERA_ANGLE_LABEL,
  type ManualDiagramId,
  type ManualGroupMeta,
  type PracticalLesson,
} from '../src/types/manual';

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';

const OUTPUT_DIR = path.resolve('public');
const OUTPUT_PATH = path.join(OUTPUT_DIR, 'giao-trinh-lai-xe-so-san-pho-thong.pdf');

// A4 dọc (pt) — biên thoáng chuẩn đọc trên điện thoại & iPad
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 36;
const MARGIN_TOP = 48;
const MARGIN_BOTTOM = 48;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 523.28 pt
const MAX_Y = PAGE_H - MARGIN_BOTTOM; // 793.89 pt

// THANG CỠ CHỮ BẮT BUỘC (KHÔNG BAO GIỜ CO NHỎ ĐỂ NHỒI TRANG!)
const F = {
  groupTitle: 30, // chuẩn 28–34 pt
  lessonTitle: 24, // chuẩn 22–28 pt
  step: 15.5, // chuẩn 15–17 pt
  body: 14.5, // chuẩn 14–16 pt
  caption: 12.5, // chuẩn 12–14 pt
  label: 11.5, // nhãn mục in hoa nhỏ gọn
  headerFooter: 9.5,
};

const C = {
  navy: '#0F2942',
  navyLight: '#1E3A5F',
  navyBg: '#F1F5F9',
  safety: '#C2410C',
  safetyBg: '#FFF7ED',
  safetyBorder: '#FDBA74',
  pass: '#047857',
  passBg: '#ECFDF5',
  passBorder: '#6EE7B7',
  guide: '#0369A1',
  guideBg: '#F0F9FF',
  guideBorder: '#7DD3FC',
  danger: '#B91C1C',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FCA5A5',
  text: '#0F172A',
  muted: '#334155',
  subtle: '#64748B',
  border: '#CBD5E1',
  lightBg: '#F8FAFC',
  white: '#FFFFFF',
  yellow: '#FACC15',
  road: '#334155',
  grass: '#DCFCE7',
};

const KW_ESCAPED = ACTION_KEYWORDS.map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const KW_REGEX = new RegExp(`(${KW_ESCAPED})`, 'g');

function cleanText(s: string): string {
  return s
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/→/g, ' -> ')
    .replace(/↔/g, ' <-> ')
    .replace(/≈/g, '~')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/✓/g, '[Đúng]')
    .replace(/✕/g, '[Sai]')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveImgPath(id: TextbookImageKey): string {
  const rel = TEXTBOOK_IMAGES[id].replace(/^\//, '');
  return path.resolve(rel);
}

/**
 * In văn bản có in đậm tự động các từ khóa thao tác (ĐẠP CÔN, NHẢ CÔN, VÀO SỐ, HỦY VƯỢT...)
 */
function renderActionRichText(
  doc: PDFKit.PDFDocument,
  raw: string,
  x: number,
  y: number,
  width: number,
  fontSize: number,
  color: string,
  lineGap = 4.5,
): number {
  const text = cleanText(raw);
  const parts = text.split(KW_REGEX).filter((p) => p.length > 0);
  doc.x = x;
  doc.y = y;

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const isKw = ACTION_KEYWORDS.includes(part);
    const isLast = i === parts.length - 1;
    doc
      .font(isKw ? 'Bold' : 'Regular')
      .fontSize(fontSize)
      .fillColor(isKw ? C.navy : color)
      .text(part, {
        width,
        lineGap,
        continued: !isLast,
      });
  }
  return doc.y;
}

function measureRichHeight(
  doc: PDFKit.PDFDocument,
  raw: string,
  width: number,
  fontSize: number,
  lineGap = 4.5,
): number {
  const text = cleanText(raw);
  // Dùng Bold để ước lượng dư nhẹ, tránh tràn khung
  doc.font('Regular').fontSize(fontSize);
  return doc.heightOfString(text, { width, lineGap }) + 4;
}

function drawBoxSection(
  doc: PDFKit.PDFDocument,
  y: number,
  ensureSpace: (needed: number) => number,
  opts: {
    label: string;
    body: string;
    bg: string;
    border: string;
    accent: string;
    labelColor?: string;
    fontSize?: number;
    leftBarOnly?: boolean;
  },
): number {
  const fontSize = opts.fontSize ?? F.body;
  const padX = 14;
  const padY = 10;
  const innerW = CONTENT_W - padX * 2;
  const textH = measureRichHeight(doc, opts.body, innerW, fontSize, 4.5);
  const totalH = padY * 2 + 16 + textH;
  const startY = ensureSpace(totalH + 10);

  if (opts.leftBarOnly) {
    doc.save();
    doc.rect(MARGIN_X, startY, CONTENT_W, totalH).fill(opts.bg);
    doc.rect(MARGIN_X, startY, 5, totalH).fill(opts.accent);
    doc.restore();
  } else {
    doc.save();
    doc
      .roundedRect(MARGIN_X, startY, CONTENT_W, totalH, 6)
      .fillAndStroke(opts.bg, opts.border);
    doc.rect(MARGIN_X, startY, 5, totalH).fill(opts.accent);
    doc.restore();
  }

  doc
    .font('Bold')
    .fontSize(F.label)
    .fillColor(opts.labelColor ?? opts.accent)
    .text(cleanText(opts.label).toUpperCase(), MARGIN_X + padX, startY + padY, {
      width: innerW,
      characterSpacing: 0.4,
    });

  renderActionRichText(
    doc,
    opts.body,
    MARGIN_X + padX,
    startY + padY + 17,
    innerW,
    fontSize,
    C.text,
    4.5,
  );

  return startY + totalH + 10;
}

function drawTopDownCar(
  doc: PDFKit.PDFDocument,
  cx: number,
  cy: number,
  w: number,
  h: number,
  fill: string,
  label: string,
  dir: 'right' | 'left',
  angleDeg = 0,
) {
  doc.save();
  doc.translate(cx, cy);
  if (angleDeg !== 0) doc.rotate(angleDeg);
  doc.roundedRect(-w / 2, -h / 2, w, h, 5).fillAndStroke(fill, C.navy);
  if (dir === 'right') {
    doc.roundedRect(w / 2 - 12, -h / 2 + 4, 7, h - 8, 2).fill('#BAE6FD');
  } else {
    doc.roundedRect(-w / 2 + 5, -h / 2 + 4, 7, h - 8, 2).fill('#FECACA');
  }
  doc
    .font('Bold')
    .fontSize(7.5)
    .fillColor(C.white)
    .text(label, -w / 2, -4.5, { width: w, align: 'center' });
  doc.restore();
}

/**
 * Vẽ các sơ đồ kỹ thuật vector trực tiếp vào PDF — nét sắc ở mọi mức phóng to trên điện thoại!
 */
function drawVectorDiagramInPdf(
  doc: PDFKit.PDFDocument,
  id: ManualDiagramId,
  ensureSpace: (needed: number) => number,
  y: number,
): number {
  if (id === 'overtake-5-stage') {
    // Riêng sơ đồ vượt xe 5 giai đoạn vẽ 5 khung LỚN rõ ràng từng giai đoạn!
    const stages = [
      {
        title: 'Giai đoạn 1: Lùi nhẹ lấy tầm nhìn & VỀ SỐ THẤP',
        egoX: 70,
        egoY: 74,
        angle: 0,
        truckX: 195,
        oncX: 470,
        tag: 'QUAN SÁT',
        tagColor: C.safety,
        desc: 'Không bám sát đuôi xe tải bị che khuất. Xe đối diện cũng đang lao ngược lại về phía bạn.',
      },
      {
        title: 'Giai đoạn 2: BẬT XI NHAN trái, NHÌN GƯƠNG & NGOÁI VAI',
        egoX: 105,
        egoY: 64,
        angle: -10,
        truckX: 215,
        oncX: 440,
        tag: 'KIỂM TRA',
        tagColor: C.safety,
        desc: 'Xác nhận vạch đứt (được vượt), không có xe sau đang vượt bạn rồi mới mở lái sang làn trái.',
      },
      {
        title: 'Giai đoạn 3: Tăng tốc vượt dứt khoát (không đi rề rà)',
        egoX: 225,
        egoY: 36,
        angle: 0,
        truckX: 225,
        oncX: 410,
        tag: 'ĐANG VƯỢT',
        tagColor: C.guide,
        desc: 'Xe yếu/chở nặng cần về số từ trước. Nếu xuất hiện bất thường -> HỦY VƯỢT ngay!',
      },
      {
        title: 'Giai đoạn 4: Thấy trọn xe sau trong GƯƠNG GIỮA mới về làn',
        egoX: 335,
        egoY: 50,
        angle: 11,
        truckX: 230,
        oncX: 405,
        tag: 'VỀ LÀN',
        tagColor: C.pass,
        desc: 'Không cắt đầu xe bị vượt! Chỉ bật xi nhan phải chuyển về khi thấy cả 2 đèn xe sau trong gương giữa.',
      },
      {
        title: 'Giai đoạn 5: Ổn định thẳng làn & tắt xi nhan',
        egoX: 380,
        egoY: 74,
        angle: 0,
        truckX: 230,
        oncX: 385,
        tag: 'HOÀN TẤT',
        tagColor: C.pass,
        desc: 'Về đúng làn trước khi xe ngược chiều áp sát — không ép xe nào phải phanh gấp.',
      },
    ];

    let curY = ensureSpace(135);
    doc
      .font('Bold')
      .fontSize(F.label + 1)
      .fillColor(C.navy)
      .text('SƠ ĐỒ KỸ THUẬT VECTOR: 5 GIAI ĐOẠN VƯỢT XE TRÊN ĐƯỜNG HAI CHIỀU', MARGIN_X, curY, {
        width: CONTENT_W,
      });
    curY += 20;

    for (const st of stages) {
      const boxH = 152;
      curY = ensureSpace(boxH + 10);
      doc.roundedRect(MARGIN_X, curY, CONTENT_W, boxH, 6).fillAndStroke(C.lightBg, C.border);

      // Tiêu đề giai đoạn
      doc
        .font('Bold')
        .fontSize(F.caption)
        .fillColor(C.navy)
        .text(cleanText(st.title), MARGIN_X + 12, curY + 8, { width: CONTENT_W - 110 });
      doc
        .font('Bold')
        .fontSize(9.5)
        .fillColor(st.tagColor)
        .text(st.tag, MARGIN_X + CONTENT_W - 92, curY + 10, { width: 80, align: 'right' });

      // Khung đường nhựa vector
      const rx = MARGIN_X + 12;
      const ry = curY + 29;
      const rw = CONTENT_W - 24;
      const rh = 86;
      doc.save();
      doc.rect(rx, ry, rw, rh).fill(C.road);
      // Vạch biên
      doc.moveTo(rx, ry + 3).lineTo(rx + rw, ry + 3).lineWidth(1.5).stroke(C.white);
      doc.moveTo(rx, ry + rh - 3).lineTo(rx + rw, ry + rh - 3).lineWidth(1.5).stroke(C.white);
      // Tim vàng nét đứt
      doc
        .moveTo(rx, ry + rh / 2)
        .lineTo(rx + rw, ry + rh / 2)
        .lineWidth(2)
        .dash(12, { space: 8 })
        .stroke(C.yellow);
      doc.undash();

      // Vẽ xe tải, xe đối diện, xe bạn
      drawTopDownCar(doc, rx + st.truckX, ry + 64, 62, 22, '#64748B', 'XE TẢI', 'right');
      drawTopDownCar(doc, rx + st.oncX, ry + 22, 46, 20, '#DC2626', 'ĐỐI DIỆN', 'left');
      drawTopDownCar(doc, rx + st.egoX, ry + st.egoY - 12, 46, 20, '#0284C7', 'XE BẠN', 'right', st.angle);
      // Mũi tên xe đối diện chạy tới
      doc
        .moveTo(rx + st.oncX - 28, ry + 22)
        .lineTo(rx + st.oncX - 58, ry + 22)
        .lineWidth(2)
        .stroke('#FCA5A5');
      doc
        .polygon(
          [rx + st.oncX - 64, ry + 22],
          [rx + st.oncX - 55, ry + 17],
          [rx + st.oncX - 55, ry + 27],
        )
        .fill('#FCA5A5');
      doc.restore();

      // Mô tả dưới khung
      doc
        .font('Regular')
        .fontSize(F.caption - 0.5)
        .fillColor(C.muted)
        .text(cleanText(st.desc), MARGIN_X + 12, curY + 121, { width: CONTENT_W - 24, lineGap: 2 });

      curY += boxH + 10;
    }
    return curY;
  }

  // Các sơ đồ vector gọn rõ cho các bài còn lại
  const boxH = 192;
  const startY = ensureSpace(boxH + 14);
  doc.roundedRect(MARGIN_X, startY, CONTENT_W, boxH, 6).fillAndStroke(C.lightBg, C.border);

  const cx = MARGIN_X + CONTENT_W / 2;
  let title = 'SƠ ĐỒ KỸ THUẬT VECTOR';
  let caption = '';

  if (id === 'mirror-setup') {
    title = 'SƠ ĐỒ VECTOR: CHỈNH 3 GƯƠNG CHIẾU HẬU GIẢM ĐIỂM MÙ';
    caption = 'Chỉ thấy khoảng 1/5 hông xe mình để mở rộng tầm quan sát làn bên; nhớ kiểm điểm mù hai bên.';
    doc.save();
    doc.polygon([cx - 26, startY + 95], [cx - 165, startY + 34], [cx - 70, startY + 34]).fill('#E0F2FE');
    doc.polygon([cx + 26, startY + 95], [cx + 70, startY + 34], [cx + 165, startY + 34]).fill('#E0F2FE');
    doc.polygon([cx, startY + 86], [cx - 48, startY + 30], [cx + 48, startY + 30]).fill('#DCFCE7');
    doc.roundedRect(cx - 24, startY + 62, 48, 86, 8).fill(C.navy);
    doc.roundedRect(cx - 18, startY + 76, 36, 16, 3).fill('#BAE6FD');
    doc.font('Bold').fontSize(9.5).fillColor(C.guide).text('GƯƠNG TRÁI', cx - 185, startY + 42, { width: 110, align: 'center' });
    doc.font('Bold').fontSize(9.5).fillColor(C.guide).text('GƯƠNG PHẢI', cx + 75, startY + 42, { width: 110, align: 'center' });
    doc.font('Bold').fontSize(9.5).fillColor(C.pass).text('GƯƠNG GIỮA', cx - 50, startY + 36, { width: 100, align: 'center' });
    doc.polygon([cx - 24, startY + 115], [cx - 115, startY + 154], [cx - 50, startY + 154]).fill('#FEE2E2');
    doc.polygon([cx + 24, startY + 115], [cx + 50, startY + 154], [cx + 115, startY + 154]).fill('#FEE2E2');
    doc.font('Bold').fontSize(8.5).fillColor(C.danger).text('ĐIỂM MÙ', cx - 115, startY + 140, { width: 65, align: 'center' });
    doc.font('Bold').fontSize(8.5).fillColor(C.danger).text('ĐIỂM MÙ', cx + 50, startY + 140, { width: 65, align: 'center' });
    doc.restore();
  } else if (id === 'steering-hands') {
    title = 'SƠ ĐỒ VECTOR: VỊ TRÍ CẦM VÔ LĂNG CHUẨN 9–3';
    caption = 'Hai tay đối xứng 9 giờ – 3 giờ, ngón cái tỳ ngoài chấu; tuyệt đối không thò tay vào lòng vô lăng.';
    const wx = MARGIN_X + 125;
    const wy = startY + 95;
    doc.save();
    doc.circle(wx, wy, 48).lineWidth(12).stroke(C.navy);
    doc.moveTo(wx - 46, wy).lineTo(wx + 46, wy).lineWidth(8).stroke(C.navy);
    doc.moveTo(wx, wy).lineTo(wx, wy + 46).lineWidth(8).stroke(C.navy);
    doc.circle(wx, wy, 14).fill(C.navyLight);
    doc.circle(wx - 48, wy, 11).fill('#D95F02');
    doc.circle(wx + 48, wy, 11).fill('#D95F02');
    doc.font('Bold').fontSize(9).fillColor(C.white).text('9h', wx - 56, wy - 4, { width: 16, align: 'center' });
    doc.font('Bold').fontSize(9).fillColor(C.white).text('3h', wx + 40, wy - 4, { width: 16, align: 'center' });
    doc.font('Bold').fontSize(13).fillColor(C.navy).text('1. Hai tay đối xứng 9h – 3h', MARGIN_X + 225, startY + 56, { width: 270 });
    doc.font('Regular').fontSize(12.5).fillColor(C.muted).text('2. Vai thả lỏng, nắm vừa đủ chắc.', MARGIN_X + 225, startY + 84, { width: 270 });
    doc.font('Bold').fontSize(12.5).fillColor(C.danger).text('3. Cấm thò tay vào lòng chấu vô lăng.', MARGIN_X + 225, startY + 112, { width: 270 });
    doc.restore();
  } else if (id === 'clutch-gas-balance') {
    title = 'SƠ ĐỒ SO SÁNH: CHỈ DÙNG CÔN VS CÔN RA – GA VÀO';
    caption = 'Đường bằng tốc độ chậm chỉ cần côn nhẹ; tải nặng, dốc hoặc cần đi nhanh mới mớm ga.';
    doc.roundedRect(MARGIN_X + 14, startY + 34, 240, 112, 6).fillAndStroke(C.guideBg, C.guideBorder);
    doc.roundedRect(MARGIN_X + 268, startY + 34, 240, 112, 6).fillAndStroke(C.safetyBg, C.safetyBorder);
    doc.font('Bold').fontSize(12).fillColor(C.guide).text('CHỈ DÙNG CÔN (ít/không ga)', MARGIN_X + 26, startY + 46, { width: 216 });
    doc.font('Regular').fontSize(11.5).fillColor(C.text).text('- Khởi hành sân phẳng, vắng.\n- Bò từng mét đường kẹt số 1.\n- Lùi chậm vào cổng/chuồng.', MARGIN_X + 26, startY + 72, { width: 216, lineGap: 4 });
    doc.font('Bold').fontSize(12).fillColor(C.safety).text('CÔN RA + GA VÀO', MARGIN_X + 280, startY + 46, { width: 216 });
    doc.font('Regular').fontSize(11.5).fillColor(C.text).text('- Khởi hành nhanh ngã tư.\n- Xe chở nặng, bật điều hòa.\n- Lên dốc cầu / hầm chung cư.', MARGIN_X + 280, startY + 72, { width: 216, lineGap: 4 });
  } else if (id === 'stall-jerk-diagnosis') {
    title = 'QUY TRÌNH 3 GIÂY KHI XE CHẾT MÁY';
    caption = 'Bình tĩnh theo đúng thứ tự: Phanh + Côn -> Về N -> Đề lại máy -> Vào số 1 nhả côn chậm.';
    const items = [
      ['BƯỚC 1', 'PHANH + CÔN', 'Giữ đứng xe', C.danger, C.dangerBg],
      ['BƯỚC 2', 'VỀ SỐ N', 'Ngắt số kẹt', C.safety, C.safetyBg],
      ['BƯỚC 3', 'ĐỀ MÁY', 'Bình tĩnh đề', C.guide, C.guideBg],
      ['BƯỚC 4', 'SỐ 1 ĐI', 'Nhả côn chậm', C.pass, C.passBg],
    ];
    items.forEach(([b, t, d, col, bg], i) => {
      const bx = MARGIN_X + 14 + i * 126;
      doc.roundedRect(bx, startY + 42, 118, 102, 6).fillAndStroke(bg, col);
      doc.font('Bold').fontSize(9.5).fillColor(col).text(b, bx, startY + 58, { width: 118, align: 'center' });
      doc.font('Bold').fontSize(12.5).fillColor(C.navy).text(t, bx, startY + 82, { width: 118, align: 'center' });
      doc.font('Regular').fontSize(10.5).fillColor(C.muted).text(d, bx, startY + 108, { width: 118, align: 'center' });
    });
  } else if (id === 'gear-shift-guide') {
    title = 'BIỂU ĐỒ NGUYÊN LÝ: LỰC KÉO THEO CẤP SỐ';
    caption = 'Số thấp: lực kéo khỏe (đi chậm, dốc). Số cao: chạy êm, tiết kiệm (chỉ dùng khi xe đã đủ lực).';
    const bars = [
      ['Số 1', 90, C.danger, 'Khởi hành/dốc'],
      ['Số 2', 72, '#D95F02', 'Đông/cua hẹp'],
      ['Số 3', 56, '#0284C7', 'Phố thoáng'],
      ['Số 4', 42, C.guide, 'Ngoài phố'],
      ['Số 5', 30, C.pass, 'Đường trường'],
    ];
    bars.forEach(([g, h, col, desc], i) => {
      const bx = MARGIN_X + 26 + i * 98;
      const bh = Number(h);
      doc.roundedRect(bx, startY + 130 - bh, 72, bh, 4).fill(String(col));
      doc.font('Bold').fontSize(11).fillColor(C.navy).text(String(g), bx, startY + 114 - bh, { width: 72, align: 'center' });
      doc.font('Regular').fontSize(9.5).fillColor(C.muted).text(String(desc), bx - 6, startY + 136, { width: 84, align: 'center' });
    });
  } else if (id === 'car-footprint-calibration') {
    title = 'SƠ ĐỒ VECTOR: VÙNG KHUẤT MŨI XE NHÌN TỪ GHẾ LÁI';
    caption = 'Vùng khuất thay đổi tùy xe và chiều cao ghế — phải đặt cọc tiêu mềm xuống kiểm tra thực tế.';
    doc.save();
    doc.rect(MARGIN_X + 25, startY + 128, CONTENT_W - 50, 5).fill('#94A3B8');
    doc.roundedRect(MARGIN_X + 55, startY + 82, 165, 34, 6).fill(C.navy);
    doc.polygon([MARGIN_X + 90, startY + 82], [MARGIN_X + 115, startY + 56], [MARGIN_X + 185, startY + 56], [MARGIN_X + 205, startY + 82]).fill(C.navyLight);
    doc.circle(MARGIN_X + 92, startY + 120, 12).fill(C.road);
    doc.circle(MARGIN_X + 185, startY + 120, 12).fill(C.road);
    doc.circle(MARGIN_X + 150, startY + 69, 4.5).fill(C.yellow);
    doc.moveTo(MARGIN_X + 150, startY + 69).lineTo(MARGIN_X + 345, startY + 128).lineWidth(2).dash(5, { space: 4 }).stroke('#D95F02');
    doc.undash();
    doc.rect(MARGIN_X + 222, startY + 105, 118, 22).fill('#FEE2E2');
    doc.font('Bold').fontSize(9.5).fillColor(C.danger).text('VÙNG KHUẤT ĐẦU XE', MARGIN_X + 222, startY + 111, { width: 118, align: 'center' });
    doc.polygon([MARGIN_X + 385, startY + 128], [MARGIN_X + 394, startY + 95], [MARGIN_X + 403, startY + 128]).fill('#F97316');
    doc.font('Bold').fontSize(9.5).fillColor(C.safety).text('Cọc tiêu', MARGIN_X + 365, startY + 80, { width: 60, align: 'center' });
    doc.restore();
  } else if (id === 'blind-spot-zones') {
    title = 'SƠ ĐỒ VECTOR: 4 VÙNG ĐIỂM MÙ QUANH XE';
    caption = 'Khi rẽ: nghiêng đầu qua trụ A. Khi chuyển làn: ngoái nhanh qua vai kiểm tra góc 4–5h và 7–8h.';
    doc.save();
    doc.polygon([cx - 22, startY + 64], [cx - 115, startY + 34], [cx - 65, startY + 34]).fillAndStroke('#FEE2E2', C.danger);
    doc.polygon([cx + 22, startY + 64], [cx + 65, startY + 34], [cx + 115, startY + 34]).fillAndStroke('#FEE2E2', C.danger);
    doc.polygon([cx - 28, startY + 100], [cx - 135, startY + 145], [cx - 60, startY + 150]).fillAndStroke('#FEE2E2', C.danger);
    doc.polygon([cx + 28, startY + 100], [cx + 60, startY + 150], [cx + 135, startY + 145]).fillAndStroke('#FEE2E2', C.danger);
    doc.roundedRect(cx - 24, startY + 54, 48, 84, 8).fill(C.navy);
    doc.font('Bold').fontSize(9).fillColor(C.danger).text('TRỤ A TRÁI', cx - 155, startY + 42, { width: 85, align: 'center' });
    doc.font('Bold').fontSize(9).fillColor(C.danger).text('TRỤ A PHẢI', cx + 70, startY + 42, { width: 85, align: 'center' });
    doc.font('Bold').fontSize(9).fillColor(C.danger).text('ĐIỂM MÙ 7–8h', cx - 175, startY + 126, { width: 85, align: 'center' });
    doc.font('Bold').fontSize(9).fillColor(C.danger).text('ĐIỂM MÙ 4–5h', cx + 90, startY + 126, { width: 85, align: 'center' });
    doc.restore();
  } else if (id === 'overtake-abort-decision') {
    title = 'SƠ ĐỒ QUYẾT ĐỊNH: TIẾP TỤC HAY HỦY VƯỢT NGAY?';
    caption = 'Chỉ cần có 1 yếu tố không chắc chắn -> HỦY VƯỢT ngay, lùi về sau xe trước.';
    doc.roundedRect(MARGIN_X + 24, startY + 34, CONTENT_W - 48, 34, 6).fill(C.navy);
    doc.font('Bold').fontSize(11).fillColor(C.white).text('Có xe ngược chiều gần / xe trước tăng ga / chướng ngại bất ngờ?', MARGIN_X + 24, startY + 45, { width: CONTENT_W - 48, align: 'center' });
    doc.roundedRect(MARGIN_X + 24, startY + 78, 228, 72, 6).fillAndStroke(C.dangerBg, C.danger);
    doc.font('Bold').fontSize(11.5).fillColor(C.danger).text('CÓ (hoặc KHÔNG CHẮC)', MARGIN_X + 36, startY + 88, { width: 204 });
    doc.font('Regular').fontSize(11).fillColor(C.text).text('HỦY VƯỢT NGAY: nhả ga, phanh nhẹ, lùi trả lại khe sau xe trước.', MARGIN_X + 36, startY + 106, { width: 204, lineGap: 2 });
    doc.roundedRect(MARGIN_X + 271, startY + 78, 228, 72, 6).fillAndStroke(C.passBg, C.pass);
    doc.font('Bold').fontSize(11.5).fillColor(C.pass).text('KHÔNG - TRỐNG DƯ RÕ', MARGIN_X + 283, startY + 88, { width: 204 });
    doc.font('Regular').fontSize(11).fillColor(C.text).text('Tăng ga dứt khoát; thấy trọn đầu xe sau trong gương giữa mới về làn.', MARGIN_X + 283, startY + 106, { width: 204, lineGap: 2 });
  } else if (id === 'following-distance-matrix') {
    title = 'KHOẢNG CÁCH ĐỆM THEO ĐIỀU KIỆN (MINH HỌA NGUYÊN TẮC)';
    caption = 'Không dùng một số mét cứng nhắc cho mọi tốc độ: đường ướt, tải nặng hoặc chạy đêm phải nới xa rõ rệt.';
    const cols = [
      ['ĐƯỜNG KHÔ', 'Đệm tiêu chuẩn', 'Đếm mốc thời gian đủ rộng sau xe trước.', C.pass, C.passBg],
      ['MƯA / ƯỚT', 'Kéo giãn XA HƠN', 'Mặt đường trơn làm quãng phanh dài hơn.', C.safety, C.safetyBg],
      ['NẶNG / ĐÊM', 'Kéo giãn RẤT XA', 'Tầm nhìn ngắn và quán tính xe nặng lớn.', C.danger, C.dangerBg],
    ];
    cols.forEach(([h, m, n, col, bg], i) => {
      const bx = MARGIN_X + 14 + i * 168;
      doc.roundedRect(bx, startY + 38, 158, 108, 6).fillAndStroke(bg, col);
      doc.font('Bold').fontSize(10).fillColor(col).text(h, bx + 10, startY + 50, { width: 138 });
      doc.font('Bold').fontSize(13).fillColor(C.navy).text(m, bx + 10, startY + 70, { width: 138 });
      doc.font('Regular').fontSize(10.5).fillColor(C.muted).text(n, bx + 10, startY + 94, { width: 138, lineGap: 2 });
    });
  } else if (id === 'avoid-swerve-danger') {
    title = 'SO SÁNH PHẢN XẠ KHI GẶP VẬT CẢN BẤT NGỜ';
    caption = 'Phanh thẳng tay lái luôn an toàn hơn nhiều so với giật lái mù ở tốc độ cao.';
    doc.roundedRect(MARGIN_X + 16, startY + 38, 240, 108, 6).fillAndStroke(C.passBg, C.pass);
    doc.font('Bold').fontSize(12).fillColor(C.pass).text('NÊN LÀM: Phanh thẳng', MARGIN_X + 28, startY + 50, { width: 216 });
    doc.font('Regular').fontSize(11.5).fillColor(C.text).text('Giữ thẳng vô lăng, đạp phanh dứt khoát giảm tốc. Chỉ lách nhẹ khi thấy làn bên trống an toàn.', MARGIN_X + 28, startY + 74, { width: 216, lineGap: 3 });
    doc.roundedRect(MARGIN_X + 267, startY + 38, 240, 108, 6).fillAndStroke(C.dangerBg, C.danger);
    doc.font('Bold').fontSize(12).fillColor(C.danger).text('CẤM LÀM: Giật lái mù', MARGIN_X + 279, startY + 50, { width: 216 });
    doc.font('Regular').fontSize(11.5).fillColor(C.text).text('Bẻ lái gấp ở tốc độ cao không nhìn gương dễ gây mất lái, lật xe hoặc tông làn ngược.', MARGIN_X + 279, startY + 74, { width: 216, lineGap: 3 });
  } else if (id === 'steering-micro-adjust' || id === 'steering-turn-return') {
    title =
      id === 'steering-micro-adjust'
        ? 'SƠ ĐỒ VECTOR: NHÌN XA GIỮ LÀN & CHỈNH LÁI NHỎ'
        : 'SƠ ĐỒ VECTOR: ĐÁNH LÁI KÉO-ĐẨY & ĐỠ TRẢ THẲNG';
    caption =
      id === 'steering-micro-adjust'
        ? 'Đường xanh: nhìn xa + chỉnh nhỏ 5-10 độ. Đường đỏ: nhìn sát mũi nên xe lắc zig-zag.'
        : 'Một tay đẩy lên, một tay đón kéo xuống; thoát cua đỡ nhẹ vành cho vô lăng hồi thẳng.';
    doc.rect(MARGIN_X + 18, startY + 42, CONTENT_W - 36, 92).fill(C.road);
    doc.moveTo(MARGIN_X + 18, startY + 88).lineTo(MARGIN_X + CONTENT_W - 18, startY + 88).lineWidth(2).dash(14, { space: 10 }).stroke(C.yellow);
    doc.undash();
    doc.moveTo(MARGIN_X + 40, startY + 114).bezierCurveTo(MARGIN_X + 160, startY + 114, MARGIN_X + 220, startY + 106, MARGIN_X + CONTENT_W - 40, startY + 106).lineWidth(3.5).stroke('#34D399');
    if (id === 'steering-micro-adjust') {
      doc.moveTo(MARGIN_X + 40, startY + 114).quadraticCurveTo(MARGIN_X + 130, startY + 60, MARGIN_X + 220, startY + 116).quadraticCurveTo(MARGIN_X + 310, startY + 62, MARGIN_X + 430, startY + 116).lineWidth(2.5).dash(6, { space: 4 }).stroke('#FCA5A5');
      doc.undash();
    }
  } else if (id === 'u-turn-3-point') {
    title = 'SƠ ĐỒ VECTOR: QUAY ĐẦU XE 3 ĐỎ (CHỮ K)';
    caption = 'Dừng hẳn xe trước mỗi lần đổi số 1 <-> R: (1) Tiến hết trái -> (2) Lùi hết phải -> (3) Tiến thoát làn.';
    doc.rect(MARGIN_X + 18, startY + 38, CONTENT_W - 36, 102).fill(C.road);
    doc.moveTo(MARGIN_X + 18, startY + 89).lineTo(MARGIN_X + CONTENT_W - 18, startY + 89).lineWidth(2).dash(12, { space: 8 }).stroke(C.yellow);
    doc.undash();
    doc.moveTo(MARGIN_X + 80, startY + 118).quadraticCurveTo(MARGIN_X + 170, startY + 118, MARGIN_X + 220, startY + 56).lineWidth(3.5).stroke('#38BDF8');
    doc.moveTo(MARGIN_X + 220, startY + 56).quadraticCurveTo(MARGIN_X + 275, startY + 95, MARGIN_X + 345, startY + 118).lineWidth(3.5).dash(6, { space: 4 }).stroke('#FDBA74');
    doc.undash();
    doc.moveTo(MARGIN_X + 345, startY + 118).quadraticCurveTo(MARGIN_X + 235, startY + 68, MARGIN_X + 95, startY + 60).lineWidth(3.5).stroke('#34D399');
    doc.circle(MARGIN_X + 80, startY + 118, 9).fill('#0284C7');
    doc.circle(MARGIN_X + 220, startY + 56, 9).fill('#D95F02');
    doc.circle(MARGIN_X + 345, startY + 118, 9).fill(C.pass);
    doc.font('Bold').fontSize(9).fillColor(C.white).text('1', MARGIN_X + 75, startY + 114, { width: 10, align: 'center' });
    doc.font('Bold').fontSize(9).fillColor(C.white).text('2', MARGIN_X + 215, startY + 52, { width: 10, align: 'center' });
    doc.font('Bold').fontSize(9).fillColor(C.white).text('3', MARGIN_X + 340, startY + 114, { width: 10, align: 'center' });
  } else if (id === 'highway-merge-exit') {
    title = 'SƠ ĐỒ VECTOR: NHẬP LÀN & RA KHỎI CAO TỐC';
    caption = 'Dùng trọn làn tăng tốc khớp nhịp khi vào; tuyệt đối không dừng hay lùi khi lỡ lối ra cao tốc.';
    doc.rect(MARGIN_X + 18, startY + 42, CONTENT_W - 36, 70).fill(C.road);
    doc.moveTo(MARGIN_X + 18, startY + 77).lineTo(MARGIN_X + CONTENT_W - 18, startY + 77).lineWidth(1.5).dash(12, { space: 10 }).stroke(C.white);
    doc.undash();
    doc.moveTo(MARGIN_X + 35, startY + 136).lineTo(MARGIN_X + 165, startY + 104).lineTo(MARGIN_X + 250, startY + 90).lineWidth(3.5).stroke('#38BDF8');
    doc.moveTo(MARGIN_X + 290, startY + 90).lineTo(MARGIN_X + 375, startY + 104).lineTo(MARGIN_X + 490, startY + 136).lineWidth(3.5).stroke('#34D399');
    doc.font('Bold').fontSize(10).fillColor(C.white).text('CAO TỐC - CẤM DỪNG / LÙI / QUAY ĐẦU', MARGIN_X + 18, startY + 53, { width: CONTENT_W - 36, align: 'center' });
  } else if (id === 'reverse-curve-gate') {
    title = 'SƠ ĐỒ VECTOR: LÙI CONG VÀO CỔNG NHÀ';
    caption = 'Khi đánh lái lùi, đuôi xe tiến vào cổng còn mũi đầu xe văng rộng sang phía ngược lại.';
    doc.rect(MARGIN_X + 18, startY + 106, CONTENT_W - 36, 38).fill('#475569');
    doc.rect(cx - 56, startY + 34, 112, 72).fillAndStroke('#CBD5E1', C.navy);
    doc.rect(cx - 66, startY + 90, 14, 18).fill(C.navy);
    doc.rect(cx + 52, startY + 90, 14, 18).fill(C.navy);
    doc.moveTo(cx + 150, startY + 124).quadraticCurveTo(cx + 15, startY + 124, cx, startY + 52).lineWidth(3.5).dash(6, { space: 4 }).stroke('#38BDF8');
    doc.undash();
    drawTopDownCar(doc, cx + 80, startY + 120, 48, 22, '#0284C7', 'LÙI R', 'right', 15);
    doc.font('Bold').fontSize(10).fillColor(C.danger).text('Canh mũi xe văng ngoài!', MARGIN_X + 26, startY + 72, { width: 155 });
  } else if (id === 'perp-park-steps') {
    title = 'SƠ ĐỒ VECTOR: 4 BƯỚC GHÉP DỌC VÀO Ô VUÔNG GÓC';
    caption = 'Mở mũi chéo ~45 độ trước ô -> lùi số R canh đều hai gương -> lệch thì tiến thẳng lên cân lại.';
    doc.rect(cx - 115, startY + 34, 72, 72).fillAndStroke('#E2E8F0', C.subtle);
    doc.rect(cx - 36, startY + 34, 72, 72).fillAndStroke(C.passBg, C.pass);
    doc.rect(cx + 43, startY + 34, 72, 72).fillAndStroke('#E2E8F0', C.subtle);
    doc.font('Bold').fontSize(10).fillColor(C.pass).text('Ô ĐỖ', cx - 36, startY + 64, { width: 72, align: 'center' });
    doc.moveTo(cx - 150, startY + 130).lineTo(cx + 15, startY + 130).quadraticCurveTo(cx + 80, startY + 130, cx + 95, startY + 114).lineWidth(2.5).dash(5, { space: 4 }).stroke('#D95F02');
    doc.undash();
    doc.moveTo(cx + 95, startY + 114).quadraticCurveTo(cx + 22, startY + 114, cx, startY + 56).lineWidth(3.5).stroke('#0284C7');
  } else if (id === 'parallel-park-steps') {
    title = 'SƠ ĐỒ VECTOR: 4 BƯỚC GHÉP NGANG SONG SONG LỀ';
    caption = 'Song song xe trước -> lùi phải nghiêng ~45 độ -> trả thẳng lùi sâu -> đánh trái song song lề.';
    doc.rect(MARGIN_X + 20, startY + 32, CONTENT_W - 40, 18).fill('#CBD5E1');
    doc.font('Bold').fontSize(8.5).fillColor(C.muted).text('VỈA HÈ / LỀ ĐƯỜNG', MARGIN_X + 20, startY + 36, { width: CONTENT_W - 40, align: 'center' });
    drawTopDownCar(doc, MARGIN_X + 120, startY + 72, 72, 26, '#64748B', 'XE SAU', 'right');
    drawTopDownCar(doc, MARGIN_X + 380, startY + 72, 72, 26, '#64748B', 'XE TRƯỚC', 'right');
    doc.rect(MARGIN_X + 195, startY + 54, 120, 36).fillAndStroke(C.passBg, C.pass);
    doc.moveTo(MARGIN_X + 375, startY + 116).quadraticCurveTo(MARGIN_X + 305, startY + 116, MARGIN_X + 255, startY + 72).lineWidth(3.5).stroke('#0284C7');
    drawTopDownCar(doc, MARGIN_X + 380, startY + 116, 62, 24, '#0284C7', 'VỊ TRÍ 1', 'right');
  }

  doc
    .font('Bold')
    .fontSize(F.label)
    .fillColor(C.navy)
    .text(cleanText(title), MARGIN_X + 12, startY + 10, { width: CONTENT_W - 24 });

  doc
    .font('Regular')
    .fontSize(F.caption - 0.5)
    .fillColor(C.muted)
    .text(`Nguồn: Sơ đồ kỹ thuật vector - ${cleanText(caption)}`, MARGIN_X + 12, startY + boxH - 36, {
      width: CONTENT_W - 24,
      lineGap: 2,
    });

  return startY + boxH + 12;
}

async function generate() {
  // === CỔNG KIỂM DUYỆT ẢNH 1–1 TRƯỚC KHI SINH PDF ===
  const audit = runImageAudit();
  console.log('=== KIỂM DUYỆT SỔ ĐĂNG KÝ ẢNH 1–1 ===');
  console.log(
    `Bài học: ${audit.totalLessons} | Tổng ảnh: ${audit.totalRegistryImages} (Thật: ${audit.realPhotoCount}, Mô phỏng AI: ${audit.aiSimulatedCount}) | Bài có sơ đồ vector: ${audit.diagramLessonCount}`,
  );
  if (!audit.passed) {
    console.error('LỖI KIỂM DUYỆT ẢNH:', JSON.stringify(audit, null, 2));
    process.exit(1);
  }
  for (const key of Object.keys(TEXTBOOK_IMAGES) as TextbookImageKey[]) {
    const p = resolveImgPath(key);
    if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
      console.error(`THIẾU HOẶC RỖNG FILE ẢNH: ${key} -> ${p}`);
      process.exit(1);
    }
  }
  console.log('ĐẠT: 0 ảnh lặp · 0 sai lệch sổ đăng ký · 100% file ảnh tồn tại & nguyên vẹn.');

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
    bufferPages: true,
    info: {
      Title: 'Cẩm Nang Lái Xe Số Sàn Thực Chiến (Bản Chữ Lớn 14–16 pt)',
      Author: 'Cẩm Nang Thực Chiến Số Sàn',
      Subject: 'Hướng dẫn thực hành lái xe số sàn 8 nhóm A–H cho người mới bắt đầu tại Việt Nam',
    },
  });

  doc.registerFont('Regular', FONT_REGULAR);
  doc.registerFont('Bold', FONT_BOLD);
  doc.registerFont('Italic', FONT_ITALIC);

  const outStream = fs.createWriteStream(OUTPUT_PATH);
  doc.pipe(outStream);

  // Ghi nhớ số trang bắt đầu của từng nhóm A–H để điền chính xác vào Mục lục
  const groupStartPage: Partial<Record<string, number>> = {};

  const getCurrentPageIndex = (): number => doc.bufferedPageRange().count - 1;

  const ensureSpace = (needed: number, currentYRef: { y: number }): number => {
    if (currentYRef.y + needed > MAX_Y) {
      doc.addPage();
      currentYRef.y = MARGIN_TOP;
    }
    return currentYRef.y;
  };

  // ==================== TRANG 1: BÌA SÁCH ====================
  doc.rect(0, 0, PAGE_W, PAGE_H).fill(C.navy);
  doc.rect(0, 0, 14, PAGE_H).fill('#D95F02');
  doc.rect(MARGIN_X + 10, 58, CONTENT_W - 10, 3).fill('#D95F02');

  doc
    .font('Bold')
    .fontSize(13)
    .fillColor('#FDBA74')
    .text('CẨM NANG THỰC HÀNH CHO NGƯỜI MỚI BẮT ĐẦU', MARGIN_X + 10, 76, {
      width: CONTENT_W - 10,
      characterSpacing: 0.8,
    });

  doc
    .font('Bold')
    .fontSize(40)
    .fillColor(C.white)
    .text('LÁI XE SỐ SÀN\nTHỰC CHIẾN', MARGIN_X + 10, 118, {
      width: CONTENT_W - 10,
      lineGap: 6,
    });

  doc
    .font('Regular')
    .fontSize(16)
    .fillColor('#E2E8F0')
    .text(
      'Đọc ngắn, nói đúng giọng giáo viên hướng dẫn.\nBản chữ lớn 14–16 pt thoáng mắt, tối ưu đọc trên điện thoại và iPad.',
      MARGIN_X + 10,
      244,
      { width: CONTENT_W - 10, lineGap: 5 },
    );

  // Ảnh bìa thật (giữ đúng tỷ lệ gốc, không cắt)
  const coverPath = resolveImgPath('coverYard');
  doc.roundedRect(MARGIN_X + 10, 336, CONTENT_W - 10, 260, 10).fill(C.white);
  doc.image(coverPath, MARGIN_X + 18, 344, {
    fit: [CONTENT_W - 26, 244],
    align: 'center',
    valign: 'center',
  });
  doc
    .font('Italic')
    .fontSize(11)
    .fillColor('#CBD5E1')
    .text('Ảnh chụp thực tế xe tập số sàn phổ thông trên sân tập tại Việt Nam.', MARGIN_X + 10, 606, {
      width: CONTENT_W - 10,
      align: 'center',
    });

  // 3 cam kết chất lượng ngắn ở đáy bìa
  const badges = [
    ['8 nhóm A-H', 'Đi thẳng vào thực hành'],
    [`${audit.usedImagesCount} ảnh 1-1`, '0 ảnh lặp giữa các bài'],
    ['14.5-15.5 pt', 'Chữ lớn đọc trên điện thoại'],
  ];
  badges.forEach(([big, sub], i) => {
    const bx = MARGIN_X + 10 + i * 172;
    doc.roundedRect(bx, 668, 162, 68, 6).fill('#173A5E');
    doc.font('Bold').fontSize(17).fillColor('#FACC15').text(big, bx, 680, { width: 162, align: 'center' });
    doc.font('Regular').fontSize(11.5).fillColor('#E2E8F0').text(sub, bx, 706, { width: 162, align: 'center' });
  });

  doc
    .font('Regular')
    .fontSize(11)
    .fillColor('#94A3B8')
    .text(
      'Tách bạch rõ Luật - Kỹ thuật - Kinh nghiệm. Luôn tập các bài khó dưới sự giám sát của giáo viên.',
      MARGIN_X + 10,
      772,
      { width: CONTENT_W - 10, align: 'center' },
    );

  // ==================== TRANG 2: CÁCH DÙNG & MỤC LỤC (chừa ô số trang điền sau!) ====================
  doc.addPage();
  const tocPageIdx = getCurrentPageIndex();
  doc
    .font('Bold')
    .fontSize(F.groupTitle - 2)
    .fillColor(C.navy)
    .text('CÁCH ĐỌC NHANH & MỤC LỤC', MARGIN_X, MARGIN_TOP);

  doc
    .font('Regular')
    .fontSize(F.body)
    .fillColor(C.muted)
    .text(
      'Mỗi bài chỉ giữ đúng những gì giúp bạn cầm vô lăng tự tin hơn: Tình huống -> Cách làm từng bước -> Nhìn đâu -> Chân tay làm gì -> Dấu hiệu đúng -> Lỗi & cách sửa -> Mẹo nhớ nhanh.',
      MARGIN_X,
      MARGIN_TOP + 46,
      { width: CONTENT_W, lineGap: 4 },
    );

  const legendY = MARGIN_TOP + 132;
  doc.roundedRect(MARGIN_X, legendY, CONTENT_W, 68, 6).fillAndStroke(C.lightBg, C.border);
  doc
    .font('Bold')
    .fontSize(F.caption)
    .fillColor(C.navy)
    .text('QUY ƯỚC NHÃN TRONG CẨM NANG:', MARGIN_X + 14, legendY + 11);
  doc
    .font('Regular')
    .fontSize(F.caption)
    .fillColor(C.text)
    .text(
      'Luật: quy định bắt buộc   |   Kỹ thuật: thao tác vận hành xe   |   Kinh nghiệm: mẹo đường phố VN',
      MARGIN_X + 14,
      legendY + 34,
      { width: CONTENT_W - 28 },
    );

  // Vị trí Y cho từng dòng mục lục (ghi lại để sau khi sinh xong điền số trang chính xác)
  const tocLineY: Record<string, number> = {};
  let ty = legendY + 90;
  for (const g of MANUAL_GROUPS) {
    const lessons = getLessonsByGroup(g.id);
    tocLineY[g.id] = ty;
    doc.roundedRect(MARGIN_X, ty, CONTENT_W, 52, 6).fillAndStroke(C.white, C.border);
    doc.roundedRect(MARGIN_X, ty, 38, 52, 4).fill(C.navy);
    doc.font('Bold').fontSize(20).fillColor(C.white).text(g.id, MARGIN_X, ty + 14, { width: 38, align: 'center' });
    doc
      .font('Bold')
      .fontSize(14.5)
      .fillColor(C.navy)
      .text(cleanText(g.shortTitle), MARGIN_X + 50, ty + 9, { width: 350 });
    doc
      .font('Regular')
      .fontSize(11.5)
      .fillColor(C.subtle)
      .text(`${lessons.length} bài thực chiến`, MARGIN_X + 50, ty + 30, { width: 350 });
    ty += 60;
  }

  // ==================== NỘI DUNG 8 NHÓM A–H ====================
  for (const group of MANUAL_GROUPS) {
    doc.addPage();
    groupStartPage[group.id] = getCurrentPageIndex() + 1;

    // Trang mở đầu mỗi nhóm (chữ lớn 30 pt!)
    doc.rect(0, 0, PAGE_W, 290).fill(C.navy);
    doc.rect(0, 290, PAGE_W, 6).fill('#D95F02');
    doc
      .font('Bold')
      .fontSize(14)
      .fillColor('#FDBA74')
      .text(`NHÓM ${group.id} / 8`, MARGIN_X, 68, { characterSpacing: 1.2 });
    doc
      .font('Bold')
      .fontSize(F.groupTitle)
      .fillColor(C.white)
      .text(cleanText(group.shortTitle.toUpperCase()), MARGIN_X, 102, {
        width: CONTENT_W,
        lineGap: 5,
      });
    doc
      .font('Regular')
      .fontSize(16)
      .fillColor('#E2E8F0')
      .text(cleanText(group.subtitle), MARGIN_X, 178, {
        width: CONTENT_W,
        lineGap: 5,
      });

    // Quy tắc cốt lõi của nhóm
    doc.roundedRect(MARGIN_X, 326, CONTENT_W, 90, 8).fillAndStroke(C.safetyBg, C.safetyBorder);
    doc.rect(MARGIN_X, 326, 6, 90).fill(C.safety);
    doc.font('Bold').fontSize(F.label + 1).fillColor(C.safety).text('NGUYÊN TẮC SỐNG CÒN CỦA NHÓM ' + group.id, MARGIN_X + 18, 342);
    doc.font('Bold').fontSize(16).fillColor(C.navy).text(cleanText(group.focusRule), MARGIN_X + 18, 366, { width: CONTENT_W - 32, lineGap: 4 });

    // Danh sách bài trong nhóm ngay dưới
    const lessons = getLessonsByGroup(group.id);
    let ly = 446;
    doc.font('Bold').fontSize(13).fillColor(C.navy).text(`DANH SÁCH ${lessons.length} BÀI TRONG NHÓM ${group.id}`, MARGIN_X, ly);
    ly += 26;
    for (const l of lessons) {
      if (ly + 32 > MAX_Y) {
        doc.addPage();
        ly = MARGIN_TOP;
      }
      doc
        .font('Bold')
        .fontSize(13.5)
        .fillColor(C.guide)
        .text(`${group.id}.${l.order}`, MARGIN_X, ly, { width: 38 });
      doc
        .font('Regular')
        .fontSize(13.5)
        .fillColor(C.text)
        .text(cleanText(l.title), MARGIN_X + 42, ly, { width: CONTENT_W - 42 });
      ly = Math.max(ly + 24, doc.y + 8);
    }

    // In từng bài thực chiến bắt đầu ở trang mới thoáng mắt!
    for (const lesson of lessons) {
      renderLessonPage(doc, group, lesson, ensureSpace);
    }
  }

  // ==================== ĐIỀN SỐ TRANG THẬT VÀO MỤC LỤC ====================
  doc.switchToPage(tocPageIdx);
  for (const g of MANUAL_GROUPS) {
    const pg = groupStartPage[g.id];
    const rowY = tocLineY[g.id];
    if (pg !== undefined && rowY !== undefined) {
      doc
        .font('Bold')
        .fontSize(14)
        .fillColor(C.guide)
        .text(`Trang ${pg}`, MARGIN_X + CONTENT_W - 108, rowY + 17, {
          width: 96,
          align: 'right',
          lineBreak: false,
        });
    }
  }

  // ==================== ĐÁNH SỐ TRANG & HEADER/FOOTER (BỎ TRANG BÌA) ====================
  // Lưu ý quan trọng: tạm đặt margins.top/bottom = 0 + lineBreak: false để PDFKit KHÔNG tự sinh trang trắng!
  const range = doc.bufferedPageRange();
  for (let i = range.start + 1; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const savedTop = doc.page.margins.top;
    const savedBottom = doc.page.margins.bottom;
    doc.page.margins.top = 0;
    doc.page.margins.bottom = 0;

    // Header mảnh
    doc
      .font('Regular')
      .fontSize(F.headerFooter)
      .fillColor(C.subtle)
      .text('Cẩm Nang Lái Xe Số Sàn Thực Chiến', MARGIN_X, 20, {
        width: 320,
        lineBreak: false,
      });
    doc
      .font('Regular')
      .fontSize(F.headerFooter)
      .fillColor(C.subtle)
      .text('Bản chữ lớn 14-16 pt', PAGE_W - MARGIN_X - 150, 20, {
        width: 150,
        align: 'right',
        lineBreak: false,
      });
    doc
      .moveTo(MARGIN_X, 36)
      .lineTo(PAGE_W - MARGIN_X, 36)
      .lineWidth(0.5)
      .stroke('#E2E8F0');

    // Footer số trang rõ ràng
    doc
      .moveTo(MARGIN_X, PAGE_H - 36)
      .lineTo(PAGE_W - MARGIN_X, PAGE_H - 36)
      .lineWidth(0.5)
      .stroke('#E2E8F0');
    doc
      .font('Bold')
      .fontSize(10.5)
      .fillColor(C.navy)
      .text(`Trang ${i + 1} / ${range.count}`, MARGIN_X, PAGE_H - 28, {
        width: CONTENT_W,
        align: 'center',
        lineBreak: false,
      });

    doc.page.margins.top = savedTop;
    doc.page.margins.bottom = savedBottom;
  }

  doc.end();
  await new Promise<void>((resolve, reject) => {
    outStream.on('finish', resolve);
    outStream.on('error', reject);
  });

  const stat = fs.statSync(OUTPUT_PATH);
  console.log(
    `XUẤT PDF THÀNH CÔNG: ${OUTPUT_PATH}\nTổng trang: ${range.count} | Dung lượng: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`,
  );
}

function renderLessonPage(
  doc: PDFKit.PDFDocument,
  group: ManualGroupMeta,
  lesson: PracticalLesson,
  ensureSpace: (needed: number, ref: { y: number }) => number,
) {
  doc.addPage();
  const state = { y: MARGIN_TOP };

  // Thanh định danh bài + nhãn Luật / Kỹ thuật / Kinh nghiệm
  doc
    .font('Bold')
    .fontSize(12.5)
    .fillColor(C.guide)
    .text(`NHÓM ${group.id} · BÀI ${group.id}.${lesson.order}`, MARGIN_X, state.y, {
      width: 240,
    });
  const tagCol =
    lesson.knowledgeTag === 'Luật'
      ? C.danger
      : lesson.knowledgeTag === 'Kỹ thuật'
        ? C.guide
        : C.safety;
  doc
    .font('Bold')
    .fontSize(12)
    .fillColor(tagCol)
    .text(`[${lesson.knowledgeTag.toUpperCase()}]`, PAGE_W - MARGIN_X - 150, state.y, {
      width: 150,
      align: 'right',
    });
  state.y += 22;

  // Tiêu đề bài học lớn (24 pt — chuẩn 22–28 pt!)
  doc
    .font('Bold')
    .fontSize(F.lessonTitle)
    .fillColor(C.navy)
    .text(cleanText(lesson.title), MARGIN_X, state.y, {
      width: CONTENT_W,
      lineGap: 3.5,
    });
  state.y = doc.y + 10;
  doc
    .moveTo(MARGIN_X, state.y)
    .lineTo(PAGE_W - MARGIN_X, state.y)
    .lineWidth(2)
    .stroke(C.navy);
  state.y += 14;

  // Cảnh báo giám sát an toàn (nếu có)
  if (lesson.supervisionRequired) {
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: 'LƯU Ý AN TOÀN',
      body:
        lesson.supervisionNote ??
        'Thực hành bài này ở khu vực an toàn dưới sự giám sát trực tiếp của giáo viên.',
      bg: C.dangerBg,
      border: C.dangerBorder,
      accent: C.danger,
      fontSize: F.body - 0.5,
    });
  }

  if (lesson.safetyDisclaimer) {
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: 'PHẠM VI ÁP DỤNG',
      body: lesson.safetyDisclaimer,
      bg: C.safetyBg,
      border: C.safetyBorder,
      accent: C.safety,
      fontSize: F.body - 0.5,
    });
  }

  if (lesson.earlyWarning) {
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: 'DẤU HIỆU NHẬN BIẾT SỚM',
      body: lesson.earlyWarning,
      bg: C.safetyBg,
      border: C.safetyBorder,
      accent: C.safety,
    });
  }

  // 1. TÌNH HUỐNG
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '1. TÌNH HUỐNG · Khi nào gặp?',
    body: lesson.situation,
    bg: C.lightBg,
    border: C.border,
    accent: C.navy,
  });

  // HÌNH ẢNH 1–1 TO RÕ, NGUYÊN VẸN (không cắt mất ngữ cảnh!)
  for (const imgId of lesson.imageIds) {
    const meta = getImageMeta(imgId);
    const caption = lesson.imageCaptions?.[imgId] ?? meta.description;
    const capText = `${cleanText(caption)}\nNguồn: ${IMAGE_ORIGIN_LABEL[meta.source]}  |  ${CAMERA_ANGLE_LABEL[meta.cameraAngle]}  |  Mã: ${meta.id}`;
    doc.font('Regular').fontSize(F.caption);
    const capH = doc.heightOfString(capText, { width: CONTENT_W - 20, lineGap: 2.5 }) + 16;
    const imgMaxH = 265;
    const blockH = imgMaxH + capH + 12;

    state.y = ensureSpace(blockH + 8, state);
    doc.roundedRect(MARGIN_X, state.y, CONTENT_W, blockH, 6).fillAndStroke(C.white, C.border);
    doc.image(resolveImgPath(imgId), MARGIN_X + 6, state.y + 6, {
      fit: [CONTENT_W - 12, imgMaxH],
      align: 'center',
      valign: 'center',
    });
    doc
      .moveTo(MARGIN_X, state.y + imgMaxH + 10)
      .lineTo(MARGIN_X + CONTENT_W, state.y + imgMaxH + 10)
      .lineWidth(0.5)
      .stroke(C.border);
    doc
      .font('Regular')
      .fontSize(F.caption)
      .fillColor(C.muted)
      .text(capText, MARGIN_X + 10, state.y + imgMaxH + 16, {
        width: CONTENT_W - 20,
        lineGap: 2.5,
      });
    state.y += blockH + 12;
  }

  // SƠ ĐỒ VECTOR (nếu bài có)
  if (lesson.diagramId) {
    state.y = drawVectorDiagramInPdf(doc, lesson.diagramId, (n) => ensureSpace(n, state), state.y);
  }

  // 2. CÁCH LÀM — cỡ chữ 15.5 pt (chuẩn 15–17 pt!)
  state.y = ensureSpace(60, state);
  doc
    .font('Bold')
    .fontSize(F.label + 0.5)
    .fillColor(C.navy)
    .text('2. CÁCH LÀM · TỪNG BƯỚC RÕ RÀNG', MARGIN_X, state.y + 2);
  state.y += 22;

  for (let i = 0; i < lesson.steps.length; i++) {
    const stepText = lesson.steps[i];
    const h = measureRichHeight(doc, stepText, CONTENT_W - 38, F.step, 5) + 10;
    state.y = ensureSpace(h + 4, state);

    doc.roundedRect(MARGIN_X, state.y + 2, 24, 24, 4).fill(C.navy);
    doc
      .font('Bold')
      .fontSize(13)
      .fillColor(C.white)
      .text(String(i + 1), MARGIN_X, state.y + 5.5, { width: 24, align: 'center' });

    const endY = renderActionRichText(
      doc,
      stepText,
      MARGIN_X + 34,
      state.y,
      CONTENT_W - 34,
      F.step,
      C.text,
      5,
    );
    state.y = Math.max(state.y + 30, endY + 10);
  }
  state.y += 6;

  // Bảng tham khảo gọn nhẹ (nếu có)
  if (lesson.referenceTable) {
    const tbl = lesson.referenceTable;
    const rowH = 32;
    const totalH = 56 + (tbl.rows.length + 1) * rowH;
    state.y = ensureSpace(totalH + 10, state);
    doc.roundedRect(MARGIN_X, state.y, CONTENT_W, totalH, 6).fillAndStroke(C.white, C.border);
    doc.font('Bold').fontSize(13).fillColor(C.navy).text(cleanText(tbl.title), MARGIN_X + 12, state.y + 10, { width: CONTENT_W - 24 });
    doc.font('Italic').fontSize(11).fillColor(C.subtle).text(cleanText(tbl.note), MARGIN_X + 12, state.y + 30, { width: CONTENT_W - 24 });
    const colsW = [82, 290, CONTENT_W - 372];
    let ry = state.y + 52;
    doc.rect(MARGIN_X, ry, CONTENT_W, rowH).fill(C.navyBg);
    let cx = MARGIN_X;
    tbl.headers.forEach((h, i) => {
      doc.font('Bold').fontSize(12).fillColor(C.navy).text(cleanText(h), cx + 10, ry + 8, { width: colsW[i] - 16 });
      cx += colsW[i];
    });
    ry += rowH;
    for (const row of tbl.rows) {
      doc.moveTo(MARGIN_X, ry).lineTo(MARGIN_X + CONTENT_W, ry).lineWidth(0.5).stroke(C.border);
      cx = MARGIN_X;
      row.forEach((cell, i) => {
        doc
          .font(i === 0 ? 'Bold' : 'Regular')
          .fontSize(12)
          .fillColor(i === 0 ? C.navy : C.text)
          .text(cleanText(cell), cx + 10, ry + 8, { width: colsW[i] - 16 });
        cx += colsW[i];
      });
      ry += rowH;
    }
    state.y += totalH + 12;
  }

  // 3. NHÌN
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '3. NHÌN · Nhìn vào đâu?',
    body: lesson.lookAt,
    bg: C.guideBg,
    border: C.guideBorder,
    accent: C.guide,
  });

  // 4. CHÂN / TAY
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '4. CHÂN / TAY · Thao tác gì?',
    body: lesson.handsFeet,
    bg: C.lightBg,
    border: C.border,
    accent: C.navy,
  });

  // 5. DẤU HIỆU ĐÚNG
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '5. DẤU HIỆU ĐÚNG',
    body: lesson.rightSigns,
    bg: C.passBg,
    border: C.passBorder,
    accent: C.pass,
  });

  // 6. LỖI THƯỜNG GẶP
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '6. LỖI THƯỜNG GẶP',
    body: lesson.commonMistakes,
    bg: C.dangerBg,
    border: C.dangerBorder,
    accent: C.danger,
  });

  // 7. SỬA LỖI
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '7. SỬA LỖI',
    body: lesson.howToFix,
    bg: C.guideBg,
    border: C.guideBorder,
    accent: C.guide,
  });

  // Hành động cần tránh (Nhóm H)
  if (lesson.avoidAction) {
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: 'HÀNH ĐỘNG CẦN TRÁNH',
      body: lesson.avoidAction,
      bg: C.dangerBg,
      border: C.danger,
      accent: C.danger,
    });
  }

  // 8. MẸO NHỚ NHANH (hộp nổi bật navy!)
  const tipH = measureRichHeight(doc, lesson.quickTip, CONTENT_W - 28, F.step, 4) + 36;
  state.y = ensureSpace(tipH + 10, state);
  doc.roundedRect(MARGIN_X, state.y, CONTENT_W, tipH, 6).fill(C.navy);
  doc
    .font('Bold')
    .fontSize(F.label)
    .fillColor('#FACC15')
    .text('8. MẸO NHỚ NHANH', MARGIN_X + 14, state.y + 10);
  doc
    .font('Bold')
    .fontSize(F.step)
    .fillColor(C.white)
    .text(cleanText(lesson.quickTip), MARGIN_X + 14, state.y + 28, {
      width: CONTENT_W - 28,
      lineGap: 4,
    });
  state.y += tipH + 10;

  // 9. THỰC HÀNH
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: '9. THỰC HÀNH',
    body: lesson.practiceGuide,
    bg: C.lightBg,
    border: C.border,
    accent: C.navy,
  });
}

generate().catch((err) => {
  console.error('Lỗi xuất PDF:', err);
  process.exit(1);
});
