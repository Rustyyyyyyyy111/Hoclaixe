import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import { IMAGE_ORIGIN_LABEL, TEXTBOOK_IMAGES, type TextbookImageKey } from '../src/data/assets';
import {
  AUDIT_METADATA,
  IMAGE_AUDIT_FINDINGS,
  OFFICIAL_LEGAL_SOURCES,
} from '../src/data/auditReport';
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
import { getLessonStoryboard } from '../src/data/storyboardManifest';
import {
  REAL_WORLD_CATEGORIES,
  getRealWorldScenariosByCategory,
  getRealWorldScenarioStats,
} from '../src/data/realWorldScenarios';
import type { RealWorldCategoryMeta, RealWorldScenario } from '../src/types/scenarios';
import { drawExtendedDiagramPdf } from './pdfDiagrams';
import { drawSpriteVector, drawStoryboardPdf } from './pdfStoryboard';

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
  const extendedY = drawExtendedDiagramPdf(doc, id, {
    marginX: MARGIN_X,
    contentW: CONTENT_W,
    cleanText,
    ensureSpace,
  });
  if (extendedY !== null) {
    return extendedY;
  }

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
    title = 'CHỈNH 3 GƯƠNG CHIẾU HẬU GIẢM ĐIỂM MÙ';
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
    title = 'VỊ TRÍ CẦM VÔ LĂNG CHUẨN 9–3';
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
    title = 'VÙNG KHUẤT MŨI XE NHÌN TỪ GHẾ LÁI';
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
    title = '4 VÙNG ĐIỂM MÙ QUANH XE';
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
        ? 'NHÌN XA GIỮ LÀN & CHỈNH LÁI NHỎ'
        : 'ĐÁNH LÁI KÉO-ĐẨY & ĐỠ TRẢ THẲNG';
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
    title = 'QUAY ĐẦU XE 3 ĐỎ (CHỮ K)';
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
    title = 'NHẬP LÀN & RA KHỎI CAO TỐC';
    caption = 'Dùng trọn làn tăng tốc khớp nhịp khi vào; tuyệt đối không dừng hay lùi khi lỡ lối ra cao tốc.';
    doc.rect(MARGIN_X + 18, startY + 42, CONTENT_W - 36, 70).fill(C.road);
    doc.moveTo(MARGIN_X + 18, startY + 77).lineTo(MARGIN_X + CONTENT_W - 18, startY + 77).lineWidth(1.5).dash(12, { space: 10 }).stroke(C.white);
    doc.undash();
    doc.moveTo(MARGIN_X + 35, startY + 136).lineTo(MARGIN_X + 165, startY + 104).lineTo(MARGIN_X + 250, startY + 90).lineWidth(3.5).stroke('#38BDF8');
    doc.moveTo(MARGIN_X + 290, startY + 90).lineTo(MARGIN_X + 375, startY + 104).lineTo(MARGIN_X + 490, startY + 136).lineWidth(3.5).stroke('#34D399');
    doc.font('Bold').fontSize(10).fillColor(C.white).text('CAO TỐC - CẤM DỪNG / LÙI / QUAY ĐẦU', MARGIN_X + 18, startY + 53, { width: CONTENT_W - 36, align: 'center' });
  } else if (id === 'reverse-curve-gate') {
    title = 'LÙI CONG VÀO CỔNG NHÀ';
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
    title = '4 BƯỚC GHÉP DỌC VÀO Ô VUÔNG GÓC';
    caption = 'Mở mũi chéo ~45 độ trước ô -> lùi số R canh đều hai gương -> lệch thì tiến thẳng lên cân lại.';
    doc.rect(cx - 115, startY + 34, 72, 72).fillAndStroke('#E2E8F0', C.subtle);
    doc.rect(cx - 36, startY + 34, 72, 72).fillAndStroke(C.passBg, C.pass);
    doc.rect(cx + 43, startY + 34, 72, 72).fillAndStroke('#E2E8F0', C.subtle);
    doc.font('Bold').fontSize(10).fillColor(C.pass).text('Ô ĐỖ', cx - 36, startY + 64, { width: 72, align: 'center' });
    doc.moveTo(cx - 150, startY + 130).lineTo(cx + 15, startY + 130).quadraticCurveTo(cx + 80, startY + 130, cx + 95, startY + 114).lineWidth(2.5).dash(5, { space: 4 }).stroke('#D95F02');
    doc.undash();
    doc.moveTo(cx + 95, startY + 114).quadraticCurveTo(cx + 22, startY + 114, cx, startY + 56).lineWidth(3.5).stroke('#0284C7');
  } else if (id === 'parallel-park-steps') {
    title = '4 BƯỚC GHÉP NGANG SONG SONG LỀ';
    caption = 'Song song xe trước -> lùi phải nghiêng ~45 độ -> trả thẳng lùi sâu -> đánh trái song song lề.';
    doc.rect(MARGIN_X + 20, startY + 32, CONTENT_W - 40, 18).fill('#CBD5E1');
    doc.font('Bold').fontSize(8.5).fillColor(C.muted).text('VỈA HÈ / LỀ ĐƯỜNG', MARGIN_X + 20, startY + 36, { width: CONTENT_W - 40, align: 'center' });
    drawTopDownCar(doc, MARGIN_X + 120, startY + 72, 72, 26, '#64748B', 'XE SAU', 'right');
    drawTopDownCar(doc, MARGIN_X + 380, startY + 72, 72, 26, '#64748B', 'XE TRƯỚC', 'right');
    doc.rect(MARGIN_X + 195, startY + 54, 120, 36).fillAndStroke(C.passBg, C.pass);
    doc.moveTo(MARGIN_X + 375, startY + 116).quadraticCurveTo(MARGIN_X + 305, startY + 116, MARGIN_X + 255, startY + 72).lineWidth(3.5).stroke('#0284C7');
    drawTopDownCar(doc, MARGIN_X + 380, startY + 116, 62, 24, '#0284C7', 'VỊ TRÍ 1', 'right');
  } else if (id === 'clutch-travel-guide') {
    title = '3 VÙNG HÀNH TRÌNH BÀN ĐẠP CÔN (CHÂN TRÁI)';
    caption = 'Độ cao điểm bắt phụ thuộc từng xe và độ mòn lá côn; không gác chân lên côn khi chạy đều.';
    const zones = [
      { x: MARGIN_X + 14, label: '1. ĐẠP SÁT SÀN', sub: 'Ngắt hoàn toàn (vào số)', bg: C.guideBg, bd: C.guide, tx: C.guide },
      { x: MARGIN_X + 182, label: '2. ĐIỂM BẮT CÔN', sub: 'Xe rung nhẹ, giữ 2-3 giây', bg: C.safetyBg, bd: C.safety, tx: C.safety },
      { x: MARGIN_X + 350, label: '3. NHẢ HẾT CÔN', sub: 'Cất chân sang bàn nghỉ', bg: C.passBg, bd: C.pass, tx: C.pass },
    ];
    zones.forEach((z) => {
      doc.roundedRect(z.x, startY + 40, 158, 56, 6).fillAndStroke(z.bg, z.bd);
      doc.font('Bold').fontSize(10.5).fillColor(z.tx).text(z.label, z.x + 6, startY + 54, { width: 146, align: 'center' });
      doc.font('Regular').fontSize(9.5).fillColor(C.muted).text(z.sub, z.x + 6, startY + 73, { width: 146, align: 'center' });
    });
    doc.moveTo(MARGIN_X + 30, startY + 108).lineTo(MARGIN_X + CONTENT_W - 42, startY + 108).lineWidth(2).stroke(C.navy);
    doc.polygon([MARGIN_X + CONTENT_W - 30, startY + 108], [MARGIN_X + CONTENT_W - 44, startY + 102], [MARGIN_X + CONTENT_W - 44, startY + 114]).fill(C.navy);
    doc.roundedRect(MARGIN_X + 14, startY + 120, CONTENT_W - 28, 30, 5).fillAndStroke(C.dangerBg, C.dangerBorder);
    doc.font('Bold').fontSize(9.5).fillColor(C.danger).text('PHỤ THUỘC LOẠI XE: Cảm nhận xe rung nhẹ là chuẩn nhất — không rà côn giữ xe trên dốc lâu.', MARGIN_X + 20, startY + 130, { width: CONTENT_W - 40, align: 'center' });
  } else if (id === 'clutch-bite-stages') {
    title = '4 NHỊP CHÂN TRÁI QUA ĐIỂM BẮT CÔN';
    caption = 'Đạp hết -> nâng tới điểm bắt -> giữ yên 2-3 giây -> nhả hết & cất chân sang bàn nghỉ trái.';
    const steps = [
      { n: 'NHỊP 1', t: 'Đạp sát sàn', d: 'Vào số 1 chắc', col: C.guide, bg: C.guideBg, py: 95 },
      { n: 'NHỊP 2', t: 'Tới điểm bắt', d: 'Xe rung nhẹ', col: C.safety, bg: C.safetyBg, py: 76 },
      { n: 'NHỊP 3', t: 'Giữ 2-3 giây', d: 'Không giật nhả', col: '#B45309', bg: '#FFFBEB', py: 73 },
      { n: 'NHỊP 4', t: 'Nhả & cất chân', d: 'Lên bàn nghỉ', col: C.pass, bg: C.passBg, py: 58 },
    ];
    steps.forEach((s, i) => {
      const bx = MARGIN_X + 14 + i * 126;
      doc.roundedRect(bx, startY + 34, 118, 112, 6).fillAndStroke(s.bg, s.col);
      doc.font('Bold').fontSize(8.5).fillColor(s.col).text(s.n, bx, startY + 42, { width: 118, align: 'center' });
      doc.font('Bold').fontSize(10.5).fillColor(C.navy).text(s.t, bx, startY + 55, { width: 118, align: 'center' });
      doc.roundedRect(bx + 44, startY + 73, 30, 42, 3).fillAndStroke('#E2E8F0', '#94A3B8');
      doc.roundedRect(bx + 48, startY + 20 + s.py, 22, 8, 2).fill(s.col);
      doc.font('Regular').fontSize(9.5).fillColor(C.muted).text(s.d, bx, startY + 123, { width: 118, align: 'center' });
    });
  } else if (id === 'right-mirror-curb') {
    title = 'ĐỌC ĐÚNG GƯƠNG PHẢI KHI CĂN BÓ VỈA';
    caption = 'Trong gương chiếu hậu bên PHẢI thật: thân xe luôn ở mép TRÁI, bó vỉa & vỉa hè luôn ở bên PHẢI.';
    // ĐÚNG (trái)
    const lx = MARGIN_X + 14;
    const rx = MARGIN_X + 269;
    doc.roundedRect(lx, startY + 32, 240, 118, 6).fillAndStroke(C.passBg, C.pass);
    doc.font('Bold').fontSize(10).fillColor(C.pass).text('[Đúng] Gương chiếu hậu bên PHẢI', lx + 8, startY + 40, { width: 224, align: 'center' });
    doc.roundedRect(lx + 24, startY + 56, 192, 68, 10).fillAndStroke('#BAE6FD', C.navy);
    doc.rect(lx + 28, startY + 88, 184, 32).fill('#475569');
    doc.polygon([lx + 150, startY + 88], [lx + 212, startY + 88], [lx + 212, startY + 120], [lx + 188, startY + 120]).fill('#CBD5E1');
    doc.moveTo(lx + 150, startY + 88).lineTo(lx + 188, startY + 120).lineWidth(2).stroke(C.yellow);
    doc.polygon([lx + 28, startY + 80], [lx + 68, startY + 84], [lx + 72, startY + 120], [lx + 28, startY + 120]).fill(C.navy);
    doc.font('Bold').fontSize(7.5).fillColor(C.white).text('1/5 xe', lx + 30, startY + 104, { width: 40, align: 'center' });
    doc.font('Bold').fontSize(8.5).fillColor(C.pass).text('Thân xe TRÁI - Bó vỉa PHẢI', lx + 8, startY + 130, { width: 224, align: 'center' });
    // SAI (phải)
    doc.roundedRect(rx, startY + 32, 240, 118, 6).fillAndStroke(C.dangerBg, C.danger);
    doc.font('Bold').fontSize(10).fillColor(C.danger).text('[Sai] Phản xạ ngược (gương trái)', rx + 8, startY + 40, { width: 224, align: 'center' });
    doc.roundedRect(rx + 24, startY + 56, 192, 68, 10).fillAndStroke('#FEE2E2', C.danger);
    doc.rect(rx + 28, startY + 88, 184, 32).fill('#64748B');
    doc.polygon([rx + 28, startY + 88], [rx + 90, startY + 88], [rx + 52, startY + 120], [rx + 28, startY + 120]).fill('#CBD5E1');
    doc.polygon([rx + 172, startY + 84], [rx + 212, startY + 80], [rx + 212, startY + 120], [rx + 168, startY + 120]).fill(C.road);
    doc.font('Bold').fontSize(8.5).fillColor(C.danger).text('Dễ khiến người mới đánh nhầm lái', rx + 8, startY + 130, { width: 224, align: 'center' });
  } else if (id === 'front-stop-distance') {
    title = 'KHOẢNG DỪNG SAU XE TRƯỚC (THẤY 2 BÁNH SAU)';
    caption = 'Dừng thấy rõ 2 bánh sau + dải mặt đường để đủ góc lách ra nếu xe trước chết máy hoặc trôi dốc.';
    const lx = MARGIN_X + 14;
    const rx = MARGIN_X + 269;
    doc.roundedRect(lx, startY + 32, 240, 118, 6).fillAndStroke(C.passBg, C.pass);
    doc.font('Bold').fontSize(10).fillColor(C.pass).text('[Đúng] Thấy 2 bánh sau + nhựa đường', lx + 8, startY + 40, { width: 224, align: 'center' });
    doc.rect(lx + 24, startY + 56, 192, 66).fillAndStroke('#E0F2FE', C.navy);
    doc.rect(lx + 24, startY + 90, 192, 32).fill('#475569');
    doc.roundedRect(lx + 78, startY + 66, 84, 34, 5).fillAndStroke('#64748B', C.navy);
    doc.rect(lx + 82, startY + 96, 14, 9).fill('#0F172A');
    doc.rect(lx + 144, startY + 96, 14, 9).fill('#0F172A');
    doc.moveTo(lx + 120, startY + 106).lineTo(lx + 120, startY + 118).lineWidth(2).stroke('#34D399');
    doc.rect(lx + 24, startY + 116, 192, 6).fill(C.navy);
    doc.font('Regular').fontSize(8.5).fillColor(C.pass).text('Đủ góc thoát khi xe trước chết máy', lx + 8, startY + 130, { width: 224, align: 'center' });

    doc.roundedRect(rx, startY + 32, 240, 118, 6).fillAndStroke(C.dangerBg, C.danger);
    doc.font('Bold').fontSize(10).fillColor(C.danger).text('[Sai] Dí sát mất bánh sau', rx + 8, startY + 40, { width: 224, align: 'center' });
    doc.rect(rx + 24, startY + 56, 192, 66).fillAndStroke('#E0F2FE', C.danger);
    doc.rect(rx + 24, startY + 90, 192, 32).fill('#475569');
    doc.roundedRect(rx + 54, startY + 58, 132, 58, 6).fillAndStroke('#64748B', C.navy);
    doc.rect(rx + 66, startY + 94, 22, 9).fill(C.danger);
    doc.rect(rx + 152, startY + 94, 22, 9).fill(C.danger);
    doc.rect(rx + 24, startY + 114, 192, 8).fill(C.navy);
    doc.font('Regular').fontSize(8.5).fillColor(C.danger).text('Dễ va khi xe trước tụt dốc/không thoát được', rx + 8, startY + 130, { width: 224, align: 'center' });
  } else if (id === 'roundabout-yield-vn') {
    title = 'VÒNG XUYẾN (ĐIỀU 22 LUẬT 36/2024/QH15)';
    caption = 'Có biển R.303 nhường TRÁI; không có biển nhường PHẢI; lỡ lối thoát cứ đi thêm 1 vòng.';
    doc.rect(cx - 106, startY + 32, 212, 118).fill('#475569');
    doc.circle(cx, startY + 91, 46).lineWidth(1.5).dash(5, { space: 4 }).stroke(C.white);
    doc.undash();
    doc.circle(cx, startY + 91, 20).fillAndStroke('#16A34A', '#DCFCE7');
    doc.font('Bold').fontSize(7).fillColor(C.white).text('ĐẢO', cx - 20, startY + 87, { width: 40, align: 'center' });
    drawTopDownCar(doc, cx - 35, startY + 105, 34, 16, '#DC2626', 'TRONG', 'right', 48);
    drawTopDownCar(doc, cx + 18, startY + 136, 34, 16, '#0284C7', 'BẠN', 'right', -90);
    doc.roundedRect(MARGIN_X + 14, startY + 34, 128, 52, 5).fillAndStroke(C.passBg, C.pass);
    doc.font('Bold').fontSize(9.5).fillColor(C.pass).text('CÓ R.303', MARGIN_X + 20, startY + 42, { width: 116, align: 'center' });
    doc.font('Bold').fontSize(9.5).fillColor(C.navy).text('Nhường BÊN TRÁI', MARGIN_X + 20, startY + 58, { width: 116, align: 'center' });
    doc.roundedRect(MARGIN_X + 14, startY + 96, 128, 52, 5).fillAndStroke(C.safetyBg, C.safety);
    doc.font('Bold').fontSize(9.5).fillColor(C.safety).text('KHÔNG R.303', MARGIN_X + 20, startY + 104, { width: 116, align: 'center' });
    doc.font('Bold').fontSize(9.5).fillColor(C.navy).text('Nhường BÊN PHẢI', MARGIN_X + 20, startY + 120, { width: 116, align: 'center' });
    doc.roundedRect(MARGIN_X + CONTENT_W - 142, startY + 34, 128, 114, 5).fillAndStroke(C.guideBg, C.guide);
    doc.font('Bold').fontSize(9.5).fillColor(C.guide).text('QUY TẮC THOÁT', MARGIN_X + CONTENT_W - 136, startY + 42, { width: 116, align: 'center' });
    doc.font('Regular').fontSize(8.8).fillColor(C.text).text('- Chọn làn sớm\n- Xi nhan phải + điểm mù\n- Không cắt chéo làn\n- Lỡ lối đi thêm 1 vòng', MARGIN_X + CONTENT_W - 134, startY + 62, { width: 114, lineGap: 4 });
  } else if (id === 'emergency-brake-straight') {
    title = 'PHANH KHẨN CẤP THẲNG LÁI VS GIẬT LÁI MÙ';
    caption = 'Giữ thẳng lái, phanh dứt khoát và đạp thêm côn sát lúc dừng hẳn để không chết máy.';
    const lx = MARGIN_X + 14;
    const rx = MARGIN_X + 269;
    doc.roundedRect(lx, startY + 32, 240, 118, 6).fillAndStroke(C.passBg, C.pass);
    doc.font('Bold').fontSize(10).fillColor(C.pass).text('[Đúng] Phanh thẳng + giữ làn', lx + 8, startY + 40, { width: 224, align: 'center' });
    doc.rect(lx + 18, startY + 58, 204, 62).fill(C.road);
    doc.moveTo(lx + 18, startY + 89).lineTo(lx + 222, startY + 89).lineWidth(1.5).dash(8, { space: 6 }).stroke(C.yellow);
    doc.undash();
    doc.moveTo(lx + 68, startY + 104).lineTo(lx + 132, startY + 104).lineWidth(3).stroke('#34D399');
    drawTopDownCar(doc, lx + 56, startY + 104, 42, 18, '#0284C7', 'BẠN', 'right');
    drawTopDownCar(doc, lx + 165, startY + 96, 40, 18, '#F97316', 'TẠT', 'left', -26);
    doc.font('Regular').fontSize(8.5).fillColor(C.pass).text('Đạp côn sát lúc dừng hẳn', lx + 8, startY + 129, { width: 224, align: 'center' });

    doc.roundedRect(rx, startY + 32, 240, 118, 6).fillAndStroke(C.dangerBg, C.danger);
    doc.font('Bold').fontSize(10).fillColor(C.danger).text('[Sai] Giật lái sang làn ngược', rx + 8, startY + 40, { width: 224, align: 'center' });
    doc.rect(rx + 18, startY + 58, 204, 62).fill(C.road);
    doc.moveTo(rx + 18, startY + 89).lineTo(rx + 222, startY + 89).lineWidth(1.5).dash(8, { space: 6 }).stroke(C.yellow);
    doc.undash();
    doc.moveTo(rx + 68, startY + 104).quadraticCurveTo(rx + 110, startY + 104, rx + 128, startY + 74).lineWidth(3).dash(5, { space: 3 }).stroke('#FCA5A5');
    doc.undash();
    drawTopDownCar(doc, rx + 58, startY + 104, 42, 18, '#0284C7', 'BẠN', 'right', -18);
    drawTopDownCar(doc, rx + 178, startY + 74, 42, 18, '#DC2626', 'NGƯỢC', 'left');
    doc.font('Regular').fontSize(8.5).fillColor(C.danger).text('Nguy cơ lật hoặc đâm đối diện', rx + 8, startY + 129, { width: 224, align: 'center' });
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
    .text(`Hình minh họa - ${cleanText(caption)}`, MARGIN_X + 12, startY + boxH - 36, {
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
    `Bài học: ${audit.totalLessons} | Tổng ảnh: ${audit.totalRegistryImages} (Đang dùng: ${audit.approvedCount}, Tạm loại: ${audit.heldOutCount}, Minh họa chưa xác minh: ${audit.unverifiedPhotoCount}, Mô phỏng AI: ${audit.aiSimulatedCount}) | Bài có sơ đồ vector: ${audit.diagramLessonCount}`,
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
      Title: 'Cẩm Nang Lái Xe Số Sàn',
      Author: 'Cẩm Nang Lái Xe Số Sàn',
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
    .text('LÁI XE SỐ SÀN', MARGIN_X + 10, 118, {
      width: CONTENT_W - 10,
      lineGap: 6,
    });

  doc
    .font('Regular')
    .fontSize(16)
    .fillColor('#E2E8F0')
    .text(
      'Đọc ngắn, dễ nhớ, nói đúng giọng giáo viên hướng dẫn.\nDễ xem nhanh trên điện thoại và máy tính bảng.',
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
    .text('Ảnh minh họa (chưa xác minh chụp thật) xe tập số sàn phổ thông trên sân tập tại Việt Nam.', MARGIN_X + 10, 606, {
      width: CONTENT_W - 10,
      align: 'center',
    });

  // 3 cam kết chất lượng ngắn ở đáy bìa
  const badges = [
    [`${audit.diagramLessonCount}/${audit.totalLessons} bài`, 'Có hình minh họa đi kèm'],
    [`${audit.usedImagesCount} ảnh`, 'Mỗi bài một ảnh riêng'],
    ['Dễ đọc', 'Xem rõ trên điện thoại'],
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
    doc.roundedRect(MARGIN_X, ty, CONTENT_W, 48, 6).fillAndStroke(C.white, C.border);
    doc.roundedRect(MARGIN_X, ty, 38, 48, 4).fill(C.navy);
    doc.font('Bold').fontSize(19).fillColor(C.white).text(g.id, MARGIN_X, ty + 13, { width: 38, align: 'center' });
    doc
      .font('Bold')
      .fontSize(14)
      .fillColor(C.navy)
      .text(cleanText(g.shortTitle), MARGIN_X + 50, ty + 8, { width: 350 });
    doc
      .font('Regular')
      .fontSize(11)
      .fillColor(C.subtle)
      .text(`${lessons.length} bài học`, MARGIN_X + 50, ty + 27, { width: 350 });
    ty += 54;
  }
  const rwStats = getRealWorldScenarioStats();
  tocLineY['RW'] = ty;
  doc.roundedRect(MARGIN_X, ty, CONTENT_W, 48, 6).fillAndStroke(C.safetyBg, C.safetyBorder);
  doc.roundedRect(MARGIN_X, ty, 38, 48, 4).fill(C.safety);
  doc.font('Bold').fontSize(15).fillColor(C.white).text('TH', MARGIN_X, ty + 15, { width: 38, align: 'center' });
  doc
    .font('Bold')
    .fontSize(14)
    .fillColor(C.navy)
    .text('6 nhóm tình huống thực tế Việt Nam', MARGIN_X + 50, ty + 8, { width: 350 });
  doc
    .font('Regular')
    .fontSize(11)
    .fillColor(C.safety)
    .text(`${rwStats.categories} chuyên mục · ${rwStats.scenarios} bài · ${rwStats.frames} khung`, MARGIN_X + 50, ty + 27, { width: 350 });
  ty += 54;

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

  // ==================== PHẦN MỞ RỘNG: 6 NHÓM TÌNH HUỐNG THỰC TẾ VIỆT NAM ====================
  doc.addPage();
  groupStartPage['RW'] = getCurrentPageIndex() + 1;
  doc.rect(0, 0, PAGE_W, 270).fill(C.navy);
  doc.rect(0, 270, PAGE_W, 6).fill('#D95F02');
  doc
    .font('Bold')
    .fontSize(13.5)
    .fillColor('#FDBA74')
    .text('PHẦN MỞ RỘNG · 6 CHUYÊN MỤC · 18 TÌNH HUỐNG', MARGIN_X, 64, {
      characterSpacing: 0.8,
    });
  doc
    .font('Bold')
    .fontSize(F.groupTitle - 2)
    .fillColor(C.white)
    .text('TÌNH HUỐNG LÁI XE\nTHỰC TẾ VIỆT NAM', MARGIN_X, 96, {
      width: CONTENT_W,
      lineGap: 5,
    });
  doc
    .font('Regular')
    .fontSize(14.5)
    .fillColor('#E2E8F0')
    .text(
      'Góc nhìn ghế lái, hình nhìn từ trên xuống, việc cần chuẩn bị trước, các bước thao tác và lỗi hay gặp kèm cách sửa nhanh.',
      MARGIN_X,
      192,
      { width: CONTENT_W, lineGap: 4 },
    );

  let rwMenuY = 304;
  for (const cat of REAL_WORLD_CATEGORIES) {
    const items = getRealWorldScenariosByCategory(cat.id);
    doc.roundedRect(MARGIN_X, rwMenuY, CONTENT_W, 70, 6).fillAndStroke(C.lightBg, C.border);
    doc.rect(MARGIN_X, rwMenuY, 5, 70).fill(C.safety);
    doc
      .font('Bold')
      .fontSize(12.5)
      .fillColor(C.navy)
      .text(`${cat.code}: ${cleanText(cat.title)}`, MARGIN_X + 14, rwMenuY + 10, {
        width: CONTENT_W - 28,
      });
    doc
      .font('Regular')
      .fontSize(10.5)
      .fillColor(C.muted)
      .text(cleanText(items.map((it) => `${cat.code}.${it.order} ${it.title}`).join('   |   ')), MARGIN_X + 14, rwMenuY + 30, {
        width: CONTENT_W - 28,
        lineGap: 2,
      });
    rwMenuY += 78;
  }

  for (const cat of REAL_WORLD_CATEGORIES) {
    const items = getRealWorldScenariosByCategory(cat.id);
    for (const sc of items) {
      renderRealWorldScenarioPage(doc, cat, sc, ensureSpace);
    }
  }

  // ==================== PHỤ LỤC KIỂM ĐỊNH & NGUỒN PHÁP LUẬT 2025 ====================
  doc.addPage();
  const appState = { y: MARGIN_TOP };
  doc
    .font('Bold')
    .fontSize(F.groupTitle - 4)
    .fillColor(C.navy)
    .text('PHỤ LỤC: KIỂM ĐỊNH & PHÁP LUẬT 2025', MARGIN_X, appState.y, { width: CONTENT_W });
  appState.y = doc.y + 8;
  doc.moveTo(MARGIN_X, appState.y).lineTo(PAGE_W - MARGIN_X, appState.y).lineWidth(2).stroke('#D95F02');
  appState.y += 14;

  appState.y = drawBoxSection(doc, appState.y, (n) => ensureSpace(n, appState), {
    label: `PHẠM VI & KẾT QUẢ KIỂM ĐỊNH (NGÀY ${AUDIT_METADATA.checkedDate})`,
    body: `Tổng ${AUDIT_METADATA.totalLessons} bài học (${AUDIT_METADATA.lessonsWithLegalBasis} bài có hộp căn cứ luật chính thức; ${AUDIT_METADATA.vectorDiagramsTotal}/${AUDIT_METADATA.totalLessons} bài có hình minh họa). Tổng kho ${AUDIT_METADATA.totalImages} ảnh: ${AUDIT_METADATA.approvedImages} ảnh đang sử dụng (${AUDIT_METADATA.aiSimulatedActive} mô phỏng AI + ${AUDIT_METADATA.unverifiedPhotoActive} ảnh minh họa chưa xác minh chụp thật) và ${AUDIT_METADATA.heldOutImages} ảnh tạm loại đã thay bằng hình minh họa. Đã mở kiểm tra trực quan ${AUDIT_METADATA.visuallyInspectedImages}/${AUDIT_METADATA.totalImages} ảnh (${AUDIT_METADATA.notIndividuallyInspectedImages} ảnh còn lại chưa mở xem lẻ từng tấm trong đợt này).`,
    bg: C.safetyBg,
    border: C.safetyBorder,
    accent: C.safety,
    fontSize: 13.5,
  });

  appState.y = ensureSpace(40, appState);
  doc.font('Bold').fontSize(13.5).fillColor(C.navy).text('1. NGUỒN PHÁP LUẬT VIỆT NAM CHÍNH THỨC (HIỆU LỰC 01/01/2025)', MARGIN_X, appState.y);
  appState.y += 22;
  for (const src of OFFICIAL_LEGAL_SOURCES) {
    appState.y = drawBoxSection(doc, appState.y, (n) => ensureSpace(n, appState), {
      label: `${src.document} (${src.articles})`,
      body: `${src.keyRules} [Cơ quan: ${src.authority} | Hiệu lực: ${src.effectiveDate} | Kiểm tra: ${src.checkedDate}]`,
      bg: C.guideBg,
      border: C.guideBorder,
      accent: C.guide,
      fontSize: 12.5,
    });
  }

  appState.y = ensureSpace(40, appState);
  doc.font('Bold').fontSize(13.5).fillColor(C.navy).text('2. HÌNH ẢNH TẠM LOẠI, LƯU Ý & ĐỔI NHÃN NGUỒN GỐC', MARGIN_X, appState.y);
  appState.y += 22;
  for (const img of IMAGE_AUDIT_FINDINGS) {
    const isHeld = img.verdict === 'Tạm loại (đã gỡ)';
    appState.y = drawBoxSection(doc, appState.y, (n) => ensureSpace(n, appState), {
      label: `${img.imageId} (Bài: ${img.previousLesson}) - ${img.verdict}`,
      body: `${img.detail} Khắc phục: ${img.replacement}`,
      bg: isHeld ? C.dangerBg : C.lightBg,
      border: isHeld ? C.dangerBorder : C.border,
      accent: isHeld ? C.danger : C.safety,
      fontSize: 12.5,
    });
  }

  // ==================== ĐIỀN SỐ TRANG THẬT VÀO MỤC LỤC ====================
  doc.switchToPage(tocPageIdx);
  for (const g of MANUAL_GROUPS) {
    const pg = groupStartPage[g.id];
    const rowY = tocLineY[g.id];
    if (pg !== undefined && rowY !== undefined) {
      doc
        .font('Bold')
        .fontSize(13.5)
        .fillColor(C.guide)
        .text(`Trang ${pg}`, MARGIN_X + CONTENT_W - 108, rowY + 15, {
          width: 96,
          align: 'right',
          lineBreak: false,
        });
    }
  }
  if (groupStartPage['RW'] !== undefined && tocLineY['RW'] !== undefined) {
    doc
      .font('Bold')
      .fontSize(13.5)
      .fillColor(C.safety)
      .text(`Trang ${groupStartPage['RW']}`, MARGIN_X + CONTENT_W - 108, tocLineY['RW'] + 15, {
        width: 96,
        align: 'right',
        lineBreak: false,
      });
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
      .text('Cẩm Nang Lái Xe Số Sàn', MARGIN_X, 20, {
        width: 320,
        lineBreak: false,
      });
    doc
      .font('Regular')
      .fontSize(F.headerFooter)
      .fillColor(C.subtle)
      .text('Tài liệu học lái xe', PAGE_W - MARGIN_X - 150, 20, {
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

  // HÌNH ẢNH 1–1 TO RÕ, NGUYÊN VẸN (bỏ qua mọi ảnh held-out nếu có)
  for (const imgId of lesson.imageIds) {
    const meta = getImageMeta(imgId);
    if (meta.auditStatus === 'held-out') continue;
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

  // STORYBOARD THAO TÁC 4–6 KHUNG (đồng bộ 1–1 với Web preview!)
  const storyboardSpec = getLessonStoryboard(lesson.id);
  if (storyboardSpec) {
    state.y = drawStoryboardPdf(doc, storyboardSpec, {
      marginX: MARGIN_X,
      contentW: CONTENT_W,
      cleanText,
      ensureSpace: (n) => ensureSpace(n, state),
    });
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

  // CĂN CỨ PHÁP LUẬT VIỆT NAM HIỆN HÀNH (nếu bài có)
  if (lesson.legalBasis) {
    const lb = lesson.legalBasis;
    const statusTxt = lb.status === 'verified' ? 'ĐÃ KIỂM CHỨNG' : 'CHƯA XÁC MINH';
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: `CĂN CỨ PHÁP LUẬT VIỆT NAM (${statusTxt})`,
      body: `Quy tắc: ${lb.rule} Hành động: ${lb.action} Nguồn chính thức: ${lb.source} (${lb.effectiveDate}).`,
      bg: C.guideBg,
      border: C.guideBorder,
      accent: C.guide,
      fontSize: F.body - 1,
    });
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

function renderRealWorldScenarioPage(
  doc: PDFKit.PDFDocument,
  cat: RealWorldCategoryMeta,
  sc: RealWorldScenario,
  ensureSpace: (needed: number, ref: { y: number }) => number,
) {
  doc.addPage();
  const state = { y: MARGIN_TOP };

  // Header chuyên mục + độ khó
  doc
    .font('Bold')
    .fontSize(11.5)
    .fillColor(C.guide)
    .text(`${cat.code} · ${cleanText(cat.shortTitle.toUpperCase())} · BÀI ${cat.code}.${sc.order}`, MARGIN_X, state.y, {
      width: 340,
    });
  const diffCol =
    sc.difficulty === 'cơ bản'
      ? C.pass
      : sc.difficulty === 'trung bình'
        ? C.guide
        : C.danger;
  doc
    .font('Bold')
    .fontSize(11.5)
    .fillColor(diffCol)
    .text(`[${sc.difficulty.toUpperCase()}]`, PAGE_W - MARGIN_X - 150, state.y, {
      width: 150,
      align: 'right',
    });
  state.y += 20;

  // Tiêu đề tình huống
  doc
    .font('Bold')
    .fontSize(20)
    .fillColor(C.navy)
    .text(cleanText(sc.title), MARGIN_X, state.y, {
      width: CONTENT_W,
      lineGap: 3,
    });
  state.y = doc.y + 8;
  doc
    .moveTo(MARGIN_X, state.y)
    .lineTo(PAGE_W - MARGIN_X, state.y)
    .lineWidth(2)
    .stroke(C.navy);
  state.y += 12;

  if (sc.safetyNote) {
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: 'CẢNH BÁO AN TOÀN',
      body: sc.safetyNote,
      bg: C.dangerBg,
      border: C.dangerBorder,
      accent: C.danger,
      fontSize: 11.5,
    });
  }

  // Split-view POV 3 gương + Top-down vector lớn
  const panelGap = 10;
  const panelW = (CONTENT_W - panelGap) / 2;
  const artW = panelW - 16;
  const artH = Math.round(artW * 0.72); // ~4:3 giữ đúng tỷ lệ gốc povCabinGeometry
  const splitBoxH = 22 + artH + 40;
  state.y = ensureSpace(splitBoxH + 10, state);

  // Trái: POV 3 gương
  doc.roundedRect(MARGIN_X, state.y, panelW, splitBoxH, 6).fillAndStroke(C.white, C.border);
  doc.rect(MARGIN_X, state.y, panelW, 20).fill(C.navyBg);
  doc.font('Bold').fontSize(9.5).fillColor(C.navy).text('GÓC NHÌN GHẾ LÁI', MARGIN_X + 8, state.y + 5.5, { width: panelW - 16, lineBreak: false });
  drawSpriteVector(doc, sc.mainPovSprite, MARGIN_X + 8, state.y + 24, artW, artH);
  doc.font('Regular').fontSize(8.8).fillColor(C.muted).text(cleanText(sc.povSummary), MARGIN_X + 8, state.y + 27 + artH, { width: artW, lineGap: 1.5 });

  // Phải: nhìn từ trên xuống
  const rx = MARGIN_X + panelW + panelGap;
  doc.roundedRect(rx, state.y, panelW, splitBoxH, 6).fillAndStroke(C.white, C.border);
  doc.rect(rx, state.y, panelW, 20).fill(C.navyBg);
  doc.font('Bold').fontSize(9.5).fillColor(C.navy).text('NHÌN TỪ TRÊN XUỐNG', rx + 8, state.y + 5.5, { width: panelW - 16, lineBreak: false });
  drawSpriteVector(doc, sc.mainTopSprite, rx + 8, state.y + 24, artW, artH);
  doc.font('Regular').fontSize(8.8).fillColor(C.muted).text(cleanText(sc.topDownSummary), rx + 8, state.y + 27 + artH, { width: artW, lineGap: 1.5 });

  state.y += splitBoxH + 10;

  // Bối cảnh & rủi ro chính
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: 'BỐI CẢNH & RỦI RO CHÍNH',
    body: `Loại đường: ${sc.contextAndRisks.roadType} Mật độ: ${sc.contextAndRisks.trafficDensity} Điểm mù: ${sc.contextAndRisks.blindSpots} Bẫy hay gặp: ${sc.contextAndRisks.commonTrap}`,
    bg: C.lightBg,
    border: C.border,
    accent: C.safety,
    fontSize: 11.5,
  });

  // Checklist
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: 'CHECKLIST TRƯỚC KHI VÀO TÌNH HUỐNG',
    body: `Tốc độ: ${sc.checklist.speed} | Cấp số: ${sc.checklist.gear} | Chân chờ: ${sc.checklist.footPosition} | Tín hiệu: ${sc.checklist.signal}`,
    bg: C.guideBg,
    border: C.guideBorder,
    accent: C.guide,
    fontSize: 11.5,
  });

  // Storyboard 5 khung (tái sử dụng 100% drawStoryboardPdf)
  state.y = drawStoryboardPdf(
    doc,
    {
      batch: 3,
      lessonId: sc.id,
      frames: sc.frames.map((f) => ({
        spriteId: f.spriteId,
        label: f.label,
        role: f.role,
        tone: f.tone,
      })),
    },
    {
      marginX: MARGIN_X,
      contentW: CONTENT_W,
      cleanText,
      ensureSpace: (n) => ensureSpace(n, state),
    },
  );

  // Tóm tắt đặc tả chân/số trong Storyboard (nếu có)
  const specLines = sc.frames
    .map((f, idx) => {
      const parts: string[] = [];
      if (f.leftFoot) parts.push(`Chân trái: ${f.leftFoot}`);
      if (f.rightFoot) parts.push(`Chân phải: ${f.rightFoot}`);
      if (f.shifter) parts.push(`Số: ${f.shifter}`);
      if (f.povSpec) parts.push(`Ghế lái: ${f.povSpec}`);
      if (f.topDownSpec) parts.push(`Từ trên xuống: ${f.topDownSpec}`);
      return parts.length > 0 ? `Khung ${idx + 1} (${f.label}): ${parts.join(', ')}` : null;
    })
    .filter((v): v is string => v !== null);
  if (specLines.length > 0) {
    state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
      label: 'CHI TIẾT QUAN SÁT, CHÂN & TAY SỐ',
      body: specLines.join(' | '),
      bg: C.white,
      border: C.border,
      accent: C.navy,
      fontSize: 10.5,
    });
  }

  // Cách làm từng bước
  state.y = ensureSpace(48, state);
  doc
    .font('Bold')
    .fontSize(F.label)
    .fillColor(C.navy)
    .text('CÁCH LÀM TỪNG BƯỚC', MARGIN_X, state.y);
  state.y += 18;
  for (let i = 0; i < sc.steps.length; i++) {
    const h = measureRichHeight(doc, sc.steps[i], CONTENT_W - 34, 12.5, 3.5) + 6;
    state.y = ensureSpace(h + 2, state);
    doc.roundedRect(MARGIN_X, state.y + 1, 20, 20, 4).fill(C.navy);
    doc.font('Bold').fontSize(11).fillColor(C.white).text(String(i + 1), MARGIN_X, state.y + 4, { width: 20, align: 'center' });
    const endY = renderActionRichText(doc, sc.steps[i], MARGIN_X + 28, state.y, CONTENT_W - 28, 12.5, C.text, 3.5);
    state.y = Math.max(state.y + 24, endY + 6);
  }
  state.y += 4;

  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: 'LƯU Ý THEO DÒNG XE & ĐỊA HÌNH',
    body: sc.vehicleTerrainNote,
    bg: C.safetyBg,
    border: C.safetyBorder,
    accent: C.safety,
    fontSize: 11.5,
  });

  // Lỗi sai phổ biến & cách sửa nhanh
  const pairText = sc.mistakesAndFixes
    .map((p, idx) => `(${idx + 1}) Lỗi: ${p.mistake} -> Sửa nhanh: ${p.quickFix}`)
    .join(' ');
  state.y = drawBoxSection(doc, state.y, (n) => ensureSpace(n, state), {
    label: 'LỖI SAI PHỔ BIẾN & CÁCH SỬA NHANH',
    body: pairText,
    bg: C.dangerBg,
    border: C.dangerBorder,
    accent: C.danger,
    fontSize: 11.5,
  });
}

generate().catch((err) => {
  console.error('Lỗi xuất PDF:', err);
  process.exit(1);
});
