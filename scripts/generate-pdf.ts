import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  ALL_CHAPTERS,
  CHECKLIST_GROUPS,
  COMMON_BEGINNER_MISTAKES,
  DASHBOARD_LAMPS,
  LEGAL_REFERENCES,
  LIGHT_TYPES_TABLE,
  QUICK_PROCEDURES,
  STUDY_PLAN_10_WEEKS,
  TRAFFIC_SIGNS,
} from '../src/data/curriculum';
import { FIGURES, FIGURES_LIST } from '../src/data/figures';
import {
  HAZARD_FALLBACK_IMAGE_BY_ID,
  IMAGE_ORIGIN_BY_KEY,
  IMAGE_ORIGIN_LABEL,
  SCENARIO_CATEGORY_FALLBACK_IMAGE,
  TEXTBOOK_IMAGES,
  TextbookImageKey,
} from '../src/data/assets';
import { REFERENCE_MARKER_METHODS_13 } from '../src/data/partA';
import { GEAR_RPM_REFERENCE_TABLE } from '../src/data/partB';
import { HAZARD_SCENARIOS_30 } from '../src/data/partG';
import { EXPERIENCED_DRIVER_TIPS_29 } from '../src/data/partH';
import { INTERACTIVE_SCENARIOS_150 } from '../src/data/scenariosIndex';
import {
  ALIGNMENT_TIPS_GROUPS,
  CALIBRATION_DRILLS_10,
  NO_HOOD_SIX_STEPS,
} from '../src/data/alignmentRealData';
import {
  DEFAULT_CALIBRATION_PROFILE,
  EVALUATION_CATEGORIES_11,
  EVALUATION_DIMENSIONS_5,
  LEARNING_LEVELS_8,
} from '../src/data/masteryFramework';
import {
  Chapter,
  FIGURE_VIEW_TYPE_LABEL,
  KNOWLEDGE_BASIS_LABEL,
  Lesson,
  TopDownDiagramId,
  VISUAL_SOURCE_LABEL,
  VISUAL_VIEWPOINT_LABEL,
  VisualSequence,
  VisualStepFrame,
} from '../src/types/textbook';
import {
  MANDATORY_SITUATIONS_33,
  VISUAL_SEQUENCES,
  getSequencesForChapter,
} from '../src/data/visualSequences';

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';
const FONT_BOLD_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-BoldItalic.ttf';

const OUTPUT_DIR = path.resolve('public');
const OUTPUT_PATH = path.join(OUTPUT_DIR, 'giao-trinh-lai-xe-so-san-pho-thong.pdf');

// A4 portrait dimensions (pt)
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 40;
const MARGIN_TOP = 46;
const MARGIN_BOTTOM = 46;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const MAX_Y = PAGE_H - MARGIN_BOTTOM;

// Bảng màu thống nhất theo giao diện sách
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
  text: '#1E293B',
  muted: '#475569',
  subtle: '#64748B',
  border: '#CBD5E1',
  lightBg: '#F8FAFC',
  white: '#FFFFFF',
};

const LETTERS = ['A', 'B', 'C', 'D'];

// Loại bỏ dấu **markdown** và chuẩn hóa ký tự mũi tên không có trong font NotoSans
function cleanMd(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/→/g, ' -> ')
    .replace(/↔/g, ' <-> ')
    .replace(/≈/g, '~')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveImagePath(publicUrl: string): string {
  // TEXTBOOK_IMAGES dùng dạng '/src/assets/images/...'
  const rel = publicUrl.replace(/^\//, '');
  return path.resolve(rel);
}

async function generate() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
    bufferPages: true,
    autoFirstPage: true,
    info: {
      Title: 'Giáo trình Học Lái Ô Tô Số Sàn Phổ Thông',
      Author: 'Giáo trình Đào tạo Lái xe Hạng B Việt Nam',
      Subject: '43 chương lý thuyết & thực hành, Phần G (30 tình huống nguy hiểm), Phần H (29 mẹo), Phần I (150 tình huống tương tác), Lộ trình 8 cấp, Đánh giá 11 hạng mục.',
      Keywords: 'lái xe số sàn, học lái ô tô, hạng B, Việt Nam, giáo trình, PDF',
    },
  });

  const stream = fs.createWriteStream(OUTPUT_PATH);
  doc.pipe(stream);

  doc.registerFont('R', FONT_REGULAR);
  doc.registerFont('B', FONT_BOLD);
  doc.registerFont('I', FONT_ITALIC);
  doc.registerFont('BI', FONT_BOLD_ITALIC);

  // Cache đối tượng ảnh để mỗi file ảnh thật chỉ nhúng 1 lần duy nhất trong PDF
  interface OpenedPdfImage {
    width: number;
    height: number;
  }
  const docWithOpenImage = doc as unknown as { openImage: (src: string) => OpenedPdfImage };
  const imageCache = new Map<string, OpenedPdfImage>();
  const getImg = (key: keyof typeof TEXTBOOK_IMAGES): OpenedPdfImage | null => {
    const abs = resolveImagePath(TEXTBOOK_IMAGES[key]);
    if (!fs.existsSync(abs)) return null;
    if (!imageCache.has(abs)) {
      imageCache.set(abs, docWithOpenImage.openImage(abs));
    }
    return imageCache.get(abs)!;
  };

  const ensureSpace = (neededHeight: number) => {
    if (doc.y + neededHeight > MAX_Y) {
      doc.addPage();
    }
  };

  const drawRule = (y = doc.y, color = C.border, width = 0.6) => {
    doc.save().strokeColor(color).lineWidth(width).moveTo(MARGIN_X, y).lineTo(PAGE_W - MARGIN_X, y).stroke().restore();
  };

  const drawBoxText = (
    title: string,
    body: string,
    opts: { bg?: string; border?: string; titleColor?: string; textColor?: string; fontSize?: number; pad?: number } = {}
  ) => {
    const bg = opts.bg ?? C.lightBg;
    const border = opts.border ?? C.border;
    const titleColor = opts.titleColor ?? C.navy;
    const textColor = opts.textColor ?? C.text;
    const fontSize = opts.fontSize ?? 8.2;
    const pad = opts.pad ?? 8;
    const innerW = CONTENT_W - pad * 2;

    doc.font('B').fontSize(fontSize);
    const titleH = title ? doc.heightOfString(title, { width: innerW, lineGap: 1.5 }) + 2 : 0;
    doc.font('R').fontSize(fontSize);
    const bodyH = doc.heightOfString(cleanMd(body), { width: innerW, lineGap: 1.8 });
    const totalH = titleH + bodyH + pad * 2;

    ensureSpace(Math.min(totalH, 240));
    const startY = doc.y;
    doc.roundedRect(MARGIN_X, startY, CONTENT_W, totalH, 3).fillAndStroke(bg, border);

    let ty = startY + pad;
    if (title) {
      doc.font('B').fontSize(fontSize).fillColor(titleColor).text(title, MARGIN_X + pad, ty, { width: innerW, lineGap: 1.5 });
      ty += titleH;
    }
    doc.font('R').fontSize(fontSize).fillColor(textColor).text(cleanMd(body), MARGIN_X + pad, ty, { width: innerW, lineGap: 1.8 });
    doc.y = startY + totalH + 6;
  };

  const drawCardWithThumb = (
    title: string,
    body: string,
    imageKey: TextbookImageKey,
    captionTag: string,
    opts: { bg?: string; border?: string; titleColor?: string; textColor?: string; badgeColor?: string; fontSize?: number; pad?: number; thumbW?: number; thumbH?: number } = {}
  ) => {
    const bg = opts.bg ?? C.white;
    const border = opts.border ?? C.border;
    const titleColor = opts.titleColor ?? C.navy;
    const textColor = opts.textColor ?? C.text;
    const badgeColor = opts.badgeColor ?? C.guide;
    const fontSize = opts.fontSize ?? 7.3;
    const pad = opts.pad ?? 6;
    const thumbW = opts.thumbW ?? 96;
    const thumbH = opts.thumbH ?? 58;
    const gap = 8;
    const img = getImg(imageKey);
    const hasImg = Boolean(img);
    const textX = hasImg ? MARGIN_X + pad + thumbW + gap : MARGIN_X + pad;
    const textW = hasImg ? CONTENT_W - pad * 2 - thumbW - gap : CONTENT_W - pad * 2;

    doc.font('B').fontSize(fontSize);
    const titleH = title ? doc.heightOfString(title, { width: textW, lineGap: 1.4 }) + 2 : 0;
    doc.font('R').fontSize(fontSize);
    const bodyH = doc.heightOfString(cleanMd(body), { width: textW, lineGap: 1.6 });
    doc.font('R').fontSize(5.9);
    const capH = hasImg ? doc.heightOfString(captionTag, { width: thumbW, lineGap: 1.1 }) + 3 : 0;
    const leftH = hasImg ? thumbH + capH : 0;
    const rightH = titleH + bodyH;
    const totalH = Math.max(leftH, rightH) + pad * 2;

    ensureSpace(Math.min(totalH, 240));
    const startY = doc.y;
    doc.roundedRect(MARGIN_X, startY, CONTENT_W, totalH, 3).fillAndStroke(bg, border);

    if (img) {
      const ix = MARGIN_X + pad;
      const iy = startY + pad;
      // Vẽ ảnh cover gọn gàng trong khung thumbW x thumbH
      doc.save();
      doc.roundedRect(ix, iy, thumbW, thumbH, 2).clip();
      const imgRatio = img.width / img.height;
      const boxRatio = thumbW / thumbH;
      let dw = thumbW;
      let dh = thumbH;
      let ox = ix;
      let oy = iy;
      if (imgRatio > boxRatio) {
        dw = thumbH * imgRatio;
        ox = ix - (dw - thumbW) / 2;
      } else {
        dh = thumbW / imgRatio;
        oy = iy - (dh - thumbH) / 2;
      }
      doc.image(img as unknown as Parameters<typeof doc.image>[0], ox, oy, { width: dw, height: dh });
      doc.restore();
      doc.roundedRect(ix, iy, thumbW, thumbH, 2).lineWidth(0.5).strokeColor(C.border).stroke();
      doc.font('B').fontSize(5.9).fillColor(badgeColor).text(captionTag, ix, iy + thumbH + 2.5, {
        width: thumbW,
        align: 'center',
        lineGap: 1.1,
      });
    }

    let ty = startY + pad;
    if (title) {
      doc.font('B').fontSize(fontSize).fillColor(titleColor).text(title, textX, ty, { width: textW, lineGap: 1.4 });
      ty += titleH;
    }
    doc.font('R').fontSize(fontSize).fillColor(textColor).text(cleanMd(body), textX, ty, { width: textW, lineGap: 1.6 });
    doc.y = startY + totalH + 5.5;
  };

  const drawListBox = (
    title: string,
    items: string[],
    opts: { bg?: string; border?: string; titleColor?: string; textColor?: string; numbered?: boolean; fontSize?: number } = {}
  ) => {
    const bg = opts.bg ?? C.lightBg;
    const border = opts.border ?? C.border;
    const titleColor = opts.titleColor ?? C.navy;
    const textColor = opts.textColor ?? C.text;
    const fontSize = opts.fontSize ?? 8.1;
    const pad = 8;
    const innerW = CONTENT_W - pad * 2;

    const lines = items.map((it, i) => (opts.numbered ? `${i + 1}. ${cleanMd(it)}` : `• ${cleanMd(it)}`));
    doc.font('B').fontSize(fontSize + 0.2);
    const titleH = doc.heightOfString(title, { width: innerW }) + 3;
    doc.font('R').fontSize(fontSize);
    const itemsH = lines.reduce((sum, l) => sum + doc.heightOfString(l, { width: innerW, lineGap: 1.5 }) + 2, 0);
    const totalH = pad * 2 + titleH + itemsH;

    // Nếu hộp quá cao (>340pt), in trực tiếp theo dòng để tránh để trống trang
    if (totalH > 340) {
      ensureSpace(26);
      doc.font('B').fontSize(fontSize + 0.5).fillColor(titleColor).text(title, MARGIN_X, doc.y, { width: CONTENT_W });
      doc.moveDown(0.25);
      for (const l of lines) {
        doc.font('R').fontSize(fontSize);
        const lh = doc.heightOfString(l, { width: CONTENT_W - 8, lineGap: 1.5 });
        ensureSpace(lh + 4);
        doc.fillColor(textColor).text(l, MARGIN_X + 6, doc.y, { width: CONTENT_W - 8, lineGap: 1.5 });
        doc.moveDown(0.15);
      }
      doc.moveDown(0.35);
      return;
    }

    ensureSpace(totalH + 4);
    const startY = doc.y;
    doc.save().roundedRect(MARGIN_X, startY, CONTENT_W, totalH, 3).fillAndStroke(bg, border).restore();

    let ty = startY + pad;
    doc.font('B').fontSize(fontSize + 0.2).fillColor(titleColor).text(title, MARGIN_X + pad, ty, { width: innerW });
    ty += titleH;
    doc.font('R').fontSize(fontSize).fillColor(textColor);
    for (const l of lines) {
      const lh = doc.heightOfString(l, { width: innerW, lineGap: 1.5 });
      doc.text(l, MARGIN_X + pad, ty, { width: innerW, lineGap: 1.5 });
      ty += lh + 2;
    }
    doc.y = startY + totalH + 6;
  };

  const drawSectionHeader = (kicker: string, title: string, subtitle?: string, startNewPage = true) => {
    if (startNewPage) {
      doc.addPage();
    } else {
      ensureSpace(64);
    }
    if (kicker) {
      doc.font('B').fontSize(8.2).fillColor(C.safety).text(kicker, MARGIN_X, doc.y, { width: CONTENT_W });
      doc.moveDown(0.15);
    }
    doc.font('B').fontSize(17.5).fillColor(C.navy).text(title, MARGIN_X, doc.y, { width: CONTENT_W, lineGap: 1.5 });
    if (subtitle) {
      doc.moveDown(0.2);
      doc.font('R').fontSize(8.6).fillColor(C.muted).text(cleanMd(subtitle), MARGIN_X, doc.y, { width: CONTENT_W, lineGap: 1.7 });
    }
    doc.moveDown(0.35);
    drawRule(doc.y, C.navy, 1.4);
    doc.y += 10;
  };

  const drawFigure = (figureId: string) => {
    const fig = FIGURES[figureId];
    if (!fig) return;
    const viewLabel = FIGURE_VIEW_TYPE_LABEL[fig.viewType];

    if (fig.status === 'photo' && fig.photoKey) {
      const img = getImg(fig.photoKey);
      if (img) {
        const boxW = CONTENT_W;
        const maxImgH = 190;
        const ratio = img.width / img.height;
        let drawW = boxW - 12;
        let drawH = drawW / ratio;
        if (drawH > maxImgH) {
          drawH = maxImgH;
          drawW = drawH * ratio;
        }
        const caption = `${fig.code} [${viewLabel}] — ${fig.title}\nBối cảnh: ${fig.situation} · Góc chụp: ${fig.cameraAngle}\nĐiểm quan sát: ${fig.observePoints}`;
        doc.font('R').fontSize(7.4);
        const capH = doc.heightOfString(caption, { width: boxW - 16, lineGap: 1.3 });
        const totalH = drawH + capH + 18;

        ensureSpace(totalH + 6);
        const startY = doc.y;
        doc.save().roundedRect(MARGIN_X, startY, boxW, totalH, 3).fillAndStroke(C.lightBg, C.border).restore();
        const imgX = MARGIN_X + (boxW - drawW) / 2;
        doc.image(img as unknown as Parameters<typeof doc.image>[0], imgX, startY + 6, { width: drawW, height: drawH });
        doc.font('R').fontSize(7.4).fillColor(C.muted).text(caption, MARGIN_X + 8, startY + drawH + 11, {
          width: boxW - 16,
          lineGap: 1.3,
        });
        doc.y = startY + totalH + 7;
        return;
      }
    }

    // Ô chờ ảnh trung thực (không vẽ SVG giả)
    const note = `${fig.code} [${viewLabel}] — ${fig.title}\nTrạng thái: Chờ bổ sung ảnh chụp thực tế (không dùng hình vẽ giả).\nGóc chụp gợi ý: ${fig.shotBrief || fig.cameraAngle}`;
    drawBoxText('', note, { bg: '#F8FAFC', border: '#94A3B8', textColor: C.muted, fontSize: 7.5, pad: 7 });
  };

  // Vector sơ đồ từ trên cao (Góc 4) sắc nét trực tiếp trong PDF
  const drawPdfTopDown = (id: TopDownDiagramId, x: number, y: number, w: number, h: number) => {
    doc.save();
    doc.roundedRect(x, y, w, h, 3).fillAndStroke('#CBD5E1', C.border);
    doc.rect(x, y, w, h).clip();

    const car = (cx: number, cy: number, cw: number, ch: number, col: string, lbl?: string) => {
      doc.roundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 4).fillAndStroke(col, '#FFFFFF');
      if (lbl) {
        doc.font('B').fontSize(6.5).fillColor('#FFFFFF').text(lbl, cx - cw / 2, cy - 3.5, { width: cw, align: 'center' });
      }
    };

    const midX = x + w / 2;
    const midY = y + h / 2;

    if (id === 'rightTurn' || id === 'leftTurn' || id === 'intersectionGiveWay') {
      doc.rect(midX - 58, y, 116, h).fill('#475569');
      doc.rect(x, midY - 46, w, 92).fill('#475569');
      doc.strokeColor('#F8FAFC').lineWidth(1.1).dash(6, { space: 5 });
      doc.moveTo(midX, y).lineTo(midX, h + y).stroke();
      doc.moveTo(x, midY).lineTo(x + w, midY).stroke();
      doc.undash();
      if (id === 'rightTurn') {
        doc.strokeColor('#047857').lineWidth(2.6).moveTo(midX + 28, y + h - 18).lineTo(midX + 28, midY + 10).quadraticCurveTo(midX + 28, midY - 12, midX + 75, midY - 12).lineTo(x + w - 24, midY - 12).stroke();
        doc.strokeColor('#B91C1C').lineWidth(1.5).dash(4, { space: 3 }).moveTo(midX + 42, y + h - 22).quadraticCurveTo(midX + 50, midY + 24, midX + 86, midY + 18).stroke().undash();
        car(midX + 28, y + h - 30, 20, 34, C.navy, 'TA');
        doc.font('B').fontSize(6.9).fillColor('#047857').text('Tiến đủ xa rồi mới đánh lái', midX + 66, y + 10);
        doc.font('B').fontSize(6.9).fillColor('#B91C1C').text('Bánh sau cắt góc cua', midX + 66, y + h - 16);
      } else if (id === 'leftTurn') {
        doc.circle(midX, midY, 5).fill('#FACC15');
        doc.strokeColor('#047857').lineWidth(2.6).moveTo(midX + 26, y + h - 18).lineTo(midX + 26, midY + 4).quadraticCurveTo(midX + 24, midY - 22, midX - 24, midY - 22).lineTo(x + 28, midY - 22).stroke();
        doc.strokeColor('#B91C1C').lineWidth(1.5).dash(4, { space: 3 }).moveTo(midX + 26, y + h - 20).lineTo(x + 48, midY + 10).stroke().undash();
        car(midX + 26, y + h - 30, 20, 34, C.navy, 'TA');
        car(midX - 26, y + 26, 18, 30, '#64748B', 'ĐỐI');
        doc.font('B').fontSize(6.9).fillColor('#047857').text('Vòng qua tâm giao lộ', x + 12, y + 10);
        doc.font('B').fontSize(6.9).fillColor('#B91C1C').text('Tránh cắt góc sớm', x + 12, y + h - 16);
      } else {
        car(midX + 26, y + h - 28, 20, 32, C.navy, 'TA');
        car(x + w - 58, midY - 22, 34, 18, '#D95F02', 'PHẢI');
        doc.strokeColor('#D95F02').lineWidth(2.2).moveTo(x + w - 78, midY - 22).lineTo(midX - 24, midY - 22).stroke();
        doc.font('B').fontSize(6.9).fillColor('#0369A1').text('Rà phanh - quét trái / phải / trái', x + 12, y + 10);
        doc.font('B').fontSize(6.9).fillColor('#D95F02').text('Nhường xe bên phải (đồng cấp)', midX + 64, y + 10);
      }
    } else if (id === 'roundabout') {
      doc.rect(midX - 52, y, 104, h).fill('#475569');
      doc.rect(x, midY - 46, w, 92).fill('#475569');
      doc.circle(midX, midY, 58).fillAndStroke('#475569', '#F8FAFC');
      doc.circle(midX, midY, 24).fillAndStroke('#64748B', '#FACC15');
      doc.strokeColor('#047857').lineWidth(2).circle(midX, midY, 42).stroke();
      car(midX - 38, midY + 18, 16, 26, '#D95F02', 'TR');
      car(midX + 22, y + h - 18, 18, 28, C.navy, 'TA');
      doc.font('B').fontSize(6.9).fillColor('#D95F02').text('Nhường xe trong đảo (bên trái)', x + 12, y + 10);
      doc.font('B').fontSize(6.9).fillColor('#047857').text('Xi-nhan phải trước khi thoát', midX + 68, y + h - 16);
    } else if (id === 'overtakeAbort') {
      doc.rect(x, midY - 46, w, 92).fill('#475569');
      doc.strokeColor('#F8FAFC').lineWidth(1.2).dash(8, { space: 6 }).moveTo(x, midY).lineTo(x + w, midY).stroke().undash();
      car(midX - 10, midY + 22, 66, 26, '#64748B', 'XE TẢI');
      car(x + w - 42, midY - 22, 34, 20, '#B91C1C', 'ĐỐI');
      car(x + 56, midY + 22, 32, 18, C.navy, 'TA');
      doc.strokeColor('#0369A1').lineWidth(2.2).moveTo(x + 74, midY + 22).quadraticCurveTo(x + 110, midY + 22, x + 135, midY - 20).lineTo(midX - 42, midY - 22).stroke();
      doc.strokeColor('#047857').lineWidth(2).dash(4, { space: 3 }).moveTo(midX - 42, midY - 18).quadraticCurveTo(midX - 75, midY + 16, x + 98, midY + 22).stroke().undash();
      doc.font('B').fontSize(6.9).fillColor('#B91C1C').text('Thấy xe ngược: hủy vượt ngay', x + 12, y + 6);
      doc.font('B').fontSize(6.9).fillColor('#047857').text('Nhẹ phanh lùi về sau xe tải', x + w - 148, y + h - 14);
    } else if (id === 'narrowOncoming') {
      doc.rect(x, midY - 42, w, 84).fill('#475569');
      doc.strokeColor('#F8FAFC').lineWidth(1).dash(6, { space: 5 }).moveTo(x, midY).lineTo(x + w, midY).stroke().undash();
      car(midX + 6, midY + 22, 38, 20, '#94A3B8', 'ĐỖ');
      car(x + 86, midY + 22, 34, 20, C.navy, 'TA');
      car(x + w - 62, midY - 20, 34, 20, '#047857', 'ĐỐI');
      doc.strokeColor('#047857').lineWidth(2.2).moveTo(x + w - 82, midY - 20).lineTo(x + 42, midY - 20).stroke();
      doc.font('B').fontSize(6.9).fillColor('#B91C1C').text('Bên có xe đỗ chủ động dừng nhường', x + 12, y + 8);
    } else if (id === 'perpendicularPark' || id === 'parallelPark' || id === 'reverseStraight') {
      doc.rect(x, y + 18, w, h - 36).fill('#475569');
      if (id === 'perpendicularPark') {
        doc.rect(midX - 28, midY + 4, 56, h / 2 - 22).fillAndStroke('#334155', '#FACC15');
        car(midX - 66, midY + 34, 24, 40, '#64748B', 'XE');
        car(midX + 66, midY + 34, 24, 40, '#64748B', 'XE');
        car(midX, midY + 34, 24, 40, C.navy, 'ĐỖ');
        doc.strokeColor('#047857').lineWidth(2.2).moveTo(x + 48, y + 36).lineTo(midX + 48, y + 36).quadraticCurveTo(midX + 76, y + 36, midX, midY + 20).stroke();
        doc.font('B').fontSize(6.9).fillColor(C.navy).text('Pha 1 song song > Pha 2 mở 45° > Pha 3-4 lùi chậm trả thẳng', x + 12, y + h - 13);
      } else if (id === 'parallelPark') {
        doc.rect(midX - 48, midY + 8, 96, 32).fillAndStroke('#334155', '#FACC15');
        car(x + 62, midY + 24, 44, 22, '#64748B', 'TR');
        car(x + w - 62, midY + 24, 44, 22, '#64748B', 'SAU');
        car(midX, midY + 24, 44, 22, C.navy, 'ĐỖ');
        doc.strokeColor('#047857').lineWidth(2.2).moveTo(x + w - 62, y + 38).quadraticCurveTo(midX + 36, y + 40, midX, midY + 20).stroke();
        doc.font('B').fontSize(6.9).fillColor(C.navy).text('1. Song song ~60cm > 2. Lùi phải 45° > 3. Trả thẳng > 4. Ép trái ~20cm', x + 12, y + h - 13);
      } else {
        car(midX, y + 34, 24, 42, C.navy, 'TA');
        doc.strokeColor('#047857').lineWidth(2.4).moveTo(midX, y + 58).lineTo(midX, y + h - 22).stroke();
        doc.strokeColor('#0369A1').lineWidth(1.6).dash(4, { space: 3 }).moveTo(midX, y + 58).quadraticCurveTo(midX + 26, midY + 12, midX + 58, y + h - 24).stroke().undash();
        doc.font('B').fontSize(6.9).fillColor(C.navy).text('Đánh lái phải: đuôi sang phải · đầu xe văng ngược sang trái', x + 12, y + h - 13);
      }
    } else if (id === 'narrowGate') {
      doc.rect(x, midY, w, h / 2 - 12).fill('#475569');
      doc.rect(midX - 34, y, 68, midY).fill('#64748B');
      doc.rect(midX - 42, midY - 12, 10, 14).fill('#B91C1C');
      doc.rect(midX + 32, midY - 12, 10, 14).fill('#B91C1C');
      doc.strokeColor('#047857').lineWidth(2.4).moveTo(x + 36, midY + 34).quadraticCurveTo(midX - 8, midY + 34, midX, y + 18).stroke();
      car(x + 56, midY + 34, 34, 20, C.navy, 'TA');
      doc.font('B').fontSize(6.9).fillColor('#047857').text('Mở góc rộng trước khi vào trụ cổng', x + 12, y + 10);
    } else if (id === 'tightUTurn') {
      doc.rect(x, y + 18, w, h - 36).fill('#475569');
      doc.strokeColor('#F8FAFC').lineWidth(1).dash(6, { space: 5 }).moveTo(x, midY).lineTo(x + w, midY).stroke().undash();
      doc.strokeColor('#0369A1').lineWidth(2.2).moveTo(x + 42, midY + 26).quadraticCurveTo(x + 120, midY + 24, x + 150, y + 34).stroke();
      doc.strokeColor('#D95F02').lineWidth(1.8).dash(4, { space: 3 }).moveTo(x + 150, y + 34).lineTo(x + 210, midY + 24).stroke().undash();
      doc.strokeColor('#047857').lineWidth(2.2).moveTo(x + 210, midY + 24).quadraticCurveTo(x + 140, midY - 22, x + 42, midY - 22).stroke();
      car(x + 58, midY + 26, 32, 18, C.navy, '1');
      doc.font('B').fontSize(6.9).fillColor(C.navy).text('Nhịp 1: tiến hết trái · Nhịp 2: lùi hết phải · Nhịp 3: tiến trả thẳng', x + 12, y + h - 13);
    } else if (id === 'laneChangeBlindSpot') {
      doc.rect(x + 70, y, w - 140, h).fill('#475569');
      doc.strokeColor('#F8FAFC').lineWidth(1).dash(6, { space: 5 });
      doc.moveTo(midX - 42, y).lineTo(midX - 42, y + h).stroke();
      doc.moveTo(midX + 42, y).lineTo(midX + 42, y + h).stroke().undash();
      doc.fillOpacity(0.28).fillColor('#B91C1C').rect(midX - 96, midY - 10, 72, 42).fill().rect(midX + 24, midY - 10, 72, 42).fill().fillOpacity(1);
      car(midX, midY + 4, 24, 42, C.navy, 'TA');
      doc.font('B').fontSize(6.8).fillColor('#B91C1C').text('Vùng điểm mù hai hông', x + 10, y + 10);
      doc.font('B').fontSize(6.8).fillColor('#047857').text('Xi-nhan -> Gương -> Liếc vai -> Chuyển làn', midX - 40, y + h - 13);
    } else if (id === 'mountainHairpin') {
      doc.rect(x, y + 16, w, h - 32).fill('#475569');
      doc.strokeColor('#FACC15').lineWidth(2).moveTo(x + 12, y + 36).lineTo(x + w - 40, y + 36).moveTo(x + 12, y + h - 36).lineTo(x + w - 40, y + h - 36).stroke();
      doc.strokeColor('#047857').lineWidth(2.4).moveTo(x + 28, y + h - 24).lineTo(x + w - 34, y + h - 24).quadraticCurveTo(x + w - 12, midY, x + w - 34, y + 24).lineTo(x + 30, y + 24).stroke();
      doc.strokeColor('#B91C1C').lineWidth(1.5).dash(4, { space: 3 }).moveTo(x + 90, y + h - 26).quadraticCurveTo(x + w - 60, midY, x + 140, y + 38).stroke().undash();
      car(x + 70, y + h - 24, 30, 16, C.navy, 'TA');
      doc.font('B').fontSize(6.8).fillColor('#047857').text('Bám làn phải, số thấp (lên số nào xuống số đó)', x + 12, y + 6);
    } else if (id === 'wetBrakingDistance') {
      doc.rect(x + 12, y + 18, w - 24, 36).fill('#475569');
      doc.rect(x + 12, y + 72, w - 24, 36).fill('#334155');
      car(x + 42, y + 36, 28, 16, C.navy, '60');
      car(x + 42, y + 90, 28, 16, C.navy, '60');
      doc.strokeColor('#047857').lineWidth(3.5).moveTo(x + 62, y + 36).lineTo(x + 215, y + 36).stroke();
      doc.strokeColor('#B91C1C').lineWidth(3.5).dash(6, { space: 3 }).moveTo(x + 62, y + 90).lineTo(x + w - 42, y + 90).stroke().undash();
      doc.font('B').fontSize(6.8).fillColor('#047857').text('Đường khô 60 km/h: ~30-35 m', x + 14, y + 6);
      doc.font('B').fontSize(6.8).fillColor('#B91C1C').text('Đường mưa trơn: tăng 1,5-2 lần (~50-65 m) — giữ cách >= 4 giây', x + 14, y + 60);
    } else if (id === 'floodedRoadAvoid') {
      doc.rect(x, y + h - 34, w, 34).fill('#475569');
      doc.fillOpacity(0.45).fillColor('#0EA5E9').rect(x, y + h - 54, w / 2, 20).fill().fillOpacity(0.65).fillColor('#0284C7').rect(midX, y + h - 78, w / 2, 44).fill().fillOpacity(1);
      doc.strokeColor('#B91C1C').lineWidth(2).moveTo(midX, y + h - 78).lineTo(x + w, y + h - 78).stroke();
      car(x + 110, y + h - 62, 68, 22, C.navy, 'DƯỚI 1/2');
      car(midX + 110, y + h - 62, 68, 22, '#64748B', 'QUÁ 1/2');
      doc.font('B').fontSize(6.8).fillColor('#047857').text('Dưới nửa bánh: số 1 ga đều', x + 16, y + 10);
      doc.font('B').fontSize(6.8).fillColor('#B91C1C').text('Quá nửa bánh: QUAY ĐẦU (cấm đề lại nếu chết máy)', midX + 8, y + 10);
    } else if (id === 'emergencyPullOver') {
      doc.rect(x, y + 20, w, h - 46).fill('#475569');
      doc.rect(x, y + h - 56, w, 30).fill('#334155');
      doc.strokeColor('#F8FAFC').lineWidth(1.5).moveTo(x, y + h - 56).lineTo(x + w, y + h - 56).stroke();
      doc.strokeColor('#047857').lineWidth(2.4).moveTo(x + 48, midY - 4).quadraticCurveTo(x + 120, midY, x + 170, y + h - 41).lineTo(x + w - 95, y + h - 41).stroke();
      car(x + w - 68, y + h - 41, 36, 18, C.navy, 'H');
      doc.polygon([x + 218, y + h - 50], [x + 228, y + h - 32], [x + 208, y + h - 32]).fill('#D95F02');
      doc.font('B').fontSize(6.8).fillColor('#047857').text('1. Bật đèn khẩn cấp -> 2. Tấp gọn lề phải -> 3. Đặt cảnh báo sau 30-100 m', x + 12, y + 7);
    } else if (id === 'trafficLightStop') {
      doc.rect(x, y + 22, w, h - 44).fill('#475569');
      doc.strokeColor('#F8FAFC').lineWidth(3.5).moveTo(x + w - 120, y + 22).lineTo(x + w - 120, y + h - 22).stroke();
      doc.roundedRect(x + w - 74, midY - 26, 22, 52, 4).fill('#0F172A');
      doc.circle(x + w - 63, midY, 6).fill('#FACC15');
      car(x + 68, midY, 34, 18, C.navy, 'TA');
      doc.strokeColor('#047857').lineWidth(2.8).moveTo(x + 92, midY).lineTo(x + w - 140, midY).stroke();
      doc.font('B').fontSize(6.8).fillColor('#D95F02').text('Đèn vàng: dừng an toàn trước vạch trắng', x + 12, y + 8);
    } else if (id === 'parkedDoorHazard') {
      doc.rect(x, y + 18, w, h - 36).fill('#475569');
      car(x + 120, y + 32, 34, 18, '#64748B', 'ĐỖ');
      car(midX + 20, y + h - 32, 34, 18, '#64748B', 'ĐỖ');
      doc.strokeColor('#B91C1C').lineWidth(2.8).moveTo(midX + 22, y + h - 42).lineTo(midX + 12, y + h - 58).stroke();
      car(x + 62, midY, 34, 18, C.navy, 'TA');
      doc.strokeColor('#047857').lineWidth(2.5).moveTo(x + 86, midY).lineTo(x + w - 42, midY).stroke();
      doc.font('B').fontSize(6.8).fillColor('#B91C1C').text('Giữ cách hàng xe đỗ >= 1 m · Cảnh giác mở cửa đột ngột', x + 12, y + 6);
    } else if (id === 'motorbikeSandwich') {
      doc.rect(x + 70, y, w - 140, h).fill('#475569');
      car(midX, midY + 4, 24, 42, C.navy, 'TA');
      doc.fillColor('#D95F02').rect(midX - 30, midY - 4, 8, 16).fill().rect(midX + 22, midY - 4, 8, 16).fill();
      doc.strokeColor('#047857').lineWidth(2.6).moveTo(midX, midY - 22).lineTo(midX, y + 14).stroke();
      doc.font('B').fontSize(6.8).fillColor('#047857').text('Giữ thẳng tốc độ, rà phanh — không giật lái', x + 12, y + 8);
    } else {
      // creepTrafficQueue
      doc.rect(x, y + 22, w, h - 44).fill('#475569');
      car(x + 70, midY + 12, 32, 16, C.navy, 'TA');
      car(x + 210, midY + 12, 32, 16, '#64748B', 'TR');
      car(x + 320, midY + 12, 32, 16, '#64748B', 'XE');
      doc.strokeColor('#047857').lineWidth(1.5).dash(4, { space: 3 }).rect(x + 96, midY + 2, 88, 20).stroke().undash();
      doc.font('B').fontSize(6.8).fillColor('#0369A1').text('Kẹt xe: giữ đệm ~2 m · Dừng lâu về N nghỉ chân trái', x + 12, y + 8);
    }
    doc.restore();
  };

  const drawStepFrame = (frame: VisualStepFrame, totalFrames: number) => {
    const boxW = CONTENT_W;
    const headerStr = `Bước ${frame.stepNumber}/${totalFrames}  ·  ${VISUAL_VIEWPOINT_LABEL[frame.viewpoint]}  ·  ${VISUAL_SOURCE_LABEL[frame.sourceKind]}`;
    const sevenRows: Array<[string, string]> = [
      ['Đang làm', cleanMd(frame.actionSummary)],
      ['Chân trái', cleanMd(frame.leftFoot)],
      ['Chân phải', cleanMd(frame.rightFoot)],
      ['Tay lái / số', cleanMd(frame.hands)],
      ['Mắt nhìn', cleanMd(frame.eyes)],
      ['Tốc độ', cleanMd(frame.tempo)],
      ['Lỗi hay gặp', cleanMd(frame.commonError)],
    ];

    const colW = (boxW - 22) / 2;
    let mediaH = 44;
    let imgObj: OpenedPdfImage | null = null;
    let drawW = boxW - 16;
    let drawH = 128;

    const hasDualMedia =
      (frame.sourceKind === 'real-photo' || frame.sourceKind === 'ai-simulated') &&
      Boolean(frame.imageKey) &&
      Boolean(frame.diagramId);

    if ((frame.sourceKind === 'real-photo' || frame.sourceKind === 'ai-simulated') && frame.imageKey) {
      imgObj = getImg(frame.imageKey);
      if (imgObj) {
        if (hasDualMedia) {
          drawW = colW;
          drawH = 128;
          mediaH = drawH + 6;
        } else {
          const ratio = imgObj.width / imgObj.height;
          drawH = Math.min(182, drawW / ratio);
          drawW = drawH * ratio;
          mediaH = drawH + 6;
        }
      }
    } else if (frame.sourceKind === 'top-down-diagram' && frame.diagramId) {
      drawH = 132;
      mediaH = drawH + 6;
    }

    const safeCap = cleanMd(frame.shortCaption);
    doc.font('B').fontSize(7.1);
    const captionH = doc.heightOfString(safeCap, { width: boxW - 16, lineGap: 1.2 }) + 6;
    let gridH = 0;
    for (let i = 0; i < 6; i += 2) {
      doc.font('R').fontSize(6.95);
      const lh = doc.heightOfString(`${sevenRows[i][0]}: ${sevenRows[i][1]}`, { width: colW, lineGap: 1.2 });
      const rh = doc.heightOfString(`${sevenRows[i + 1][0]}: ${sevenRows[i + 1][1]}`, { width: colW, lineGap: 1.2 });
      gridH += Math.max(lh, rh) + 5;
    }
    const errH = doc.heightOfString(`${sevenRows[6][0]}: ${sevenRows[6][1]}`, { width: boxW - 16, lineGap: 1.2 }) + 8;
    const totalH = 34 + mediaH + captionH + gridH + errH + 16;

    ensureSpace(totalH + 6);
    const startY = doc.y;
    const sourceCol =
      frame.sourceKind === 'real-photo'
        ? C.pass
        : frame.sourceKind === 'ai-simulated'
          ? C.safety
          : frame.sourceKind === 'top-down-diagram'
            ? C.guide
            : C.subtle;

    doc.save().roundedRect(MARGIN_X, startY, boxW, totalH, 3).fillAndStroke(C.lightBg, C.border).restore();
    doc.font('B').fontSize(7.0).fillColor(sourceCol).text(headerStr, MARGIN_X + 8, startY + 6, { width: boxW - 16 });
    doc.font('B').fontSize(9.2).fillColor(C.navy).text(cleanMd(frame.title), MARGIN_X + 8, startY + 17, { width: boxW - 16 });

    let cy = startY + 32;
    if (imgObj && frame.diagramId) {
      const ix = MARGIN_X + 8;
      const ratio = imgObj.width / imgObj.height;
      const fitW = Math.min(colW, drawH * ratio);
      const fitH = fitW / ratio;
      const iy = cy + (drawH - fitH) / 2;
      const boxIx = ix + (colW - fitW) / 2;
      doc.save().roundedRect(ix, cy, colW, drawH, 2).fill('#0F172A').restore();
      doc.image(imgObj as unknown as Parameters<typeof doc.image>[0], boxIx, iy, { width: fitW, height: fitH });
      doc.save().roundedRect(ix + 5, cy + 5, frame.sourceKind === 'ai-simulated' ? 88 : 82, 13, 2).fill(C.navy).restore();
      doc.font('B').fontSize(6.2).fillColor('#FFFFFF').text(VISUAL_SOURCE_LABEL[frame.sourceKind], ix + 7, cy + 8.3, { width: 84, align: 'center' });
      drawPdfTopDown(frame.diagramId, ix + colW + 6, cy, colW, drawH);
      cy += drawH + 8;
    } else if (imgObj) {
      const ix = MARGIN_X + (boxW - drawW) / 2;
      doc.image(imgObj as unknown as Parameters<typeof doc.image>[0], ix, cy, { width: drawW, height: drawH });
      // Nhãn nguồn minh bạch góc ảnh
      doc.save().roundedRect(ix + 6, cy + 6, frame.sourceKind === 'ai-simulated' ? 92 : 86, 14, 2).fill(C.navy).restore();
      doc.font('B').fontSize(6.5).fillColor('#FFFFFF').text(VISUAL_SOURCE_LABEL[frame.sourceKind], ix + 9, cy + 9.5, { width: 86, align: 'center' });
      cy += drawH + 8;
    } else if (frame.sourceKind === 'top-down-diagram' && frame.diagramId) {
      drawPdfTopDown(frame.diagramId, MARGIN_X + 8, cy, boxW - 16, drawH);
      cy += drawH + 8;
    } else {
      doc.save().roundedRect(MARGIN_X + 8, cy, boxW - 16, 36, 2).dash(3, { space: 2 }).strokeColor('#94A3B8').stroke().undash().restore();
      doc.font('I').fontSize(7.2).fillColor(C.muted).text(`Ô chờ bổ sung ảnh: ${cleanMd(frame.shotBrief || frame.actionSummary)}`, MARGIN_X + 14, cy + 7, { width: boxW - 28 });
      cy += 44;
    }

    doc.font('B').fontSize(7.3).fillColor(C.navy).text(safeCap, MARGIN_X + 8, cy, { width: boxW - 16, lineGap: 1.2 });
    cy += captionH + 2;
    doc.strokeColor('#E2E8F0').lineWidth(0.5).moveTo(MARGIN_X + 8, cy - 2).lineTo(MARGIN_X + boxW - 8, cy - 2).stroke();

    for (let i = 0; i < 6; i += 2) {
      const [lLbl, lVal] = sevenRows[i];
      const [rLbl, rVal] = sevenRows[i + 1];
      doc.font('R').fontSize(6.95);
      const lh = doc.heightOfString(`${lLbl}: ${lVal}`, { width: colW, lineGap: 1.2 });
      const rh = doc.heightOfString(`${rLbl}: ${rVal}`, { width: colW, lineGap: 1.2 });
      doc.font('B').fontSize(6.9).fillColor(C.navy).text(`${lLbl}: `, MARGIN_X + 8, cy, { continued: true, width: colW, lineGap: 1.2 });
      doc.font('R').fillColor(C.text).text(lVal, { width: colW, lineGap: 1.2 });
      doc.font('B').fontSize(6.9).fillColor(C.navy).text(`${rLbl}: `, MARGIN_X + 14 + colW, cy, { continued: true, width: colW, lineGap: 1.2 });
      doc.font('R').fillColor(C.text).text(rVal, { width: colW, lineGap: 1.2 });
      cy += Math.max(lh, rh) + 5;
    }
    doc.font('B').fontSize(6.9).fillColor(C.safety).text(`${sevenRows[6][0]}: `, MARGIN_X + 8, cy + 2, { continued: true, width: boxW - 16, lineGap: 1.2 });
    doc.font('R').fillColor(C.text).text(sevenRows[6][1], { width: boxW - 16, lineGap: 1.2 });
    doc.y = startY + totalH + 7;
  };

  const drawVisualSequence = (seq: VisualSequence) => {
    ensureSpace(58);
    doc.font('B').fontSize(7.6).fillColor(C.safety).text(`${seq.code}  ·  Nhóm ${seq.groupOrder}: ${seq.groupName}`, MARGIN_X, doc.y, { width: CONTENT_W });
    doc.font('B').fontSize(12).fillColor(C.navy).text(seq.title, MARGIN_X, doc.y + 1, { width: CONTENT_W });
    doc.font('I').fontSize(7.5).fillColor(C.muted).text(`${seq.goal} (${seq.statusNote})`, MARGIN_X, doc.y + 1, { width: CONTENT_W, lineGap: 1.4 });
    doc.moveDown(0.35);
    for (const f of seq.frames) {
      drawStepFrame(f, seq.frames.length);
    }
  };

  // ===================== 1. TRANG BÌA =====================
  doc.rect(0, 0, PAGE_W, 12).fill(C.navy);
  doc.y = 58;
  doc.font('B').fontSize(9.2).fillColor(C.safety).text('TÀI LIỆU ĐÀO TẠO LÁI XE HẠNG B  ·  PHIÊN BẢN ĐẦY ĐỦ 2025–2026', MARGIN_X, doc.y, {
    width: CONTENT_W,
  });
  doc.moveDown(0.7);
  doc.rect(MARGIN_X, doc.y, 70, 3).fill(C.navy);
  doc.y += 18;

  doc.font('B').fontSize(26).fillColor(C.navy).text('GIÁO TRÌNH HỌC LÁI\nÔ TÔ SỐ SÀN PHỔ THÔNG', MARGIN_X, doc.y, {
    width: CONTENT_W,
    lineGap: 3,
  });
  doc.moveDown(0.6);
  doc.font('R').fontSize(11.5).fillColor(C.muted).text(
    'Dành cho người mới (tham chiếu nam cao 1,75 m) thực hành trên xe số sàn phổ thông và xe sedan đời cũ tại Việt Nam — từ làm quen xe đến tự tin lái xe độc lập và an toàn.',
    MARGIN_X,
    doc.y,
    { width: CONTENT_W - 20, lineGap: 2.5 }
  );
  doc.moveDown(1.2);

  const coverImg = getImg('coverYard');
  if (coverImg) {
    const imgW = CONTENT_W;
    const imgH = Math.min(310, (imgW * coverImg.height) / coverImg.width);
    const iy = doc.y;
    doc.save().roundedRect(MARGIN_X, iy, imgW, imgH, 4).clip();
    doc.image(coverImg as unknown as Parameters<typeof doc.image>[0], MARGIN_X, iy, { width: imgW, height: imgH });
    doc.restore();
    doc.save().roundedRect(MARGIN_X, iy, imgW, imgH, 4).strokeColor(C.border).lineWidth(0.8).stroke().restore();
    doc.y = iy + imgH + 10;
    doc.font('I').fontSize(7.6).fillColor(C.subtle).text(
      'Ảnh chụp thực tế xe sedan số sàn đời cũ tại sân tập lái Việt Nam.',
      MARGIN_X,
      doc.y,
      { width: CONTENT_W }
    );
  }

  // Khối tóm tắt cuối bìa
  const footerBoxY = PAGE_H - 135;
  drawRule(footerBoxY, C.border, 1);
  doc.y = footerBoxY + 12;
  doc.font('B').fontSize(9.5).fillColor(C.navy).text(
    '43 chương (16 chương gốc + Phần A–F)  ·  30 tình huống nguy hiểm (Phần G)  ·  29 mẹo tài xế (Phần H)  ·  150 tình huống tương tác (Phần I)  ·  Lộ trình 8 cấp (J)  ·  Đánh giá 11 hạng mục (K)',
    MARGIN_X,
    doc.y,
    { width: CONTENT_W, lineGap: 2.2 }
  );
  doc.moveDown(0.5);
  doc.font('R').fontSize(8.2).fillColor(C.muted).text(
    'Cập nhật theo Luật TTATGTĐB 36/2024/QH15 · Thông tư 38/2024/TT-BGTVT · Thông tư 12/2025/TT-BCA · QCVN 41:2024/BGTVT.\nBản xuất PDF trọn bộ khổ A4 dọc — 100% tiếng Việt, kèm đáp án & giải thích chi tiết.',
    MARGIN_X,
    doc.y,
    { width: CONTENT_W, lineGap: 2 }
  );

  // ===================== 2. LỜI GIỚI THIỆU & MỤC LỤC =====================
  const allImgKeys = Object.keys(TEXTBOOK_IMAGES) as TextbookImageKey[];
  const realPhotoCount = allImgKeys.filter((k) => IMAGE_ORIGIN_BY_KEY[k] === 'real-photo').length;
  const aiSimCount = allImgKeys.filter((k) => IMAGE_ORIGIN_BY_KEY[k] === 'ai-simulated').length;

  drawSectionHeader('MỞ ĐẦU', 'Lời giới thiệu & Hướng dẫn sử dụng giáo trình', undefined, true);
  doc.font('R').fontSize(9.2).fillColor(C.text).text(
    `Bộ giáo trình này được biên soạn dành riêng cho người trưởng thành mới bắt đầu (tham chiếu vóc dáng nam cao khoảng 1,75 m) học trên xe ô tô số sàn phổ thông — thường là xe sedan đời cũ tại các trung tâm sát hạch Việt Nam. Phiên bản trực quan mới kết hợp ${realPhotoCount} ảnh chụp thực tế đã kiểm duyệt, ${aiSimCount} ảnh mô phỏng AI đã kiểm duyệt cấu tạo (luôn ghi rõ nhãn nguồn “Ảnh chụp thực tế” hoặc “Ảnh mô phỏng AI”), 20 sơ đồ kỹ thuật từ trên cao (Góc 4) bao phủ toàn bộ 43/43 chương, 33/33 tình huống bắt buộc, 30 tình huống nguy hiểm (Phần G) và 150 tình huống luyện tập (Phần I).`,
    MARGIN_X,
    doc.y,
    { width: CONTENT_W, lineGap: 2.5 }
  );
  doc.moveDown(0.6);
  drawBoxText(
    'Lưu ý an toàn bắt buộc',
    'Tuyệt đối không tự lái xe trên đường công cộng khi chưa có giấy phép lái xe hạng B hợp lệ. Không tự thử nghiệm các bài tập nguy hiểm (phanh khẩn cấp, trượt nước, nổ lốp giả định, đường đèo gắt) trên đường phố; mọi bài khó phải tập ở sân kín cùng giáo viên hướng dẫn.',
    { bg: C.safetyBg, border: C.safetyBorder, titleColor: C.safety, textColor: C.safety, fontSize: 8.5 }
  );
  drawBoxText(
    'Phân biệt 4 nhãn căn cứ kiến thức',
    '1) Nguyên lý kỹ thuật (cơ học, vật lý ô tô) · 2) Kinh nghiệm tham khảo (mẹo tài xế, không tuyệt đối hóa) · 3) Mốc riêng từng xe (phải tự hiệu chuẩn trên đúng chiếc xe đang lái) · 4) Quy định pháp luật (văn bản hiện hành tại Việt Nam).',
    { bg: C.guideBg, border: '#BAE6FD', titleColor: C.guide, textColor: C.text, fontSize: 8.3 }
  );

  doc.moveDown(0.5);
  doc.font('B').fontSize(13).fillColor(C.navy).text(`Mục lục (${ALL_CHAPTERS.length} chương & các phần bổ sung G–K)`, MARGIN_X, doc.y);
  doc.moveDown(0.3);
  drawRule(doc.y, C.border, 0.8);
  doc.y += 6;

  for (const ch of ALL_CHAPTERS) {
    const label = ch.displayNumber ? `Chương ${ch.displayNumber}` : `Chương ${ch.number}`;
    doc.font('R').fontSize(7.9);
    const titleH = doc.heightOfString(ch.title, { width: CONTENT_W - 200 });
    doc.font('R').fontSize(7.2);
    const weekH = doc.heightOfString(ch.recommendedWeek, { width: 132 });
    const rowH = Math.max(12, titleH + 2, weekH + 2);
    ensureSpace(rowH + 2);
    const y = doc.y;
    doc.font('B').fontSize(7.9).fillColor(C.navy).text(`${label}:`, MARGIN_X, y, { width: 62 });
    doc.font('R').fontSize(7.9).fillColor(C.text).text(ch.title, MARGIN_X + 60, y, { width: CONTENT_W - 200 });
    doc.font('R').fontSize(7.2).fillColor(C.subtle).text(ch.recommendedWeek, PAGE_W - MARGIN_X - 132, y, { width: 132, align: 'right' });
    doc.y = y + rowH;
  }

  const extraToc = [
    ['Phần G:', '30 tình huống nguy hiểm & lái xe phòng thủ (đủ 8 mục bắt buộc)', 'Thực chiến'],
    ['Phần H:', '29 mẹo & kinh nghiệm tài xế lâu năm (4 nhãn căn cứ)', 'Cẩm nang'],
    ['Phần I:', 'Bộ 150 tình huống luyện tập thực tế (10 nhóm × 15 câu kèm đáp án)', 'Ôn luyện'],
    ['Phần J:', 'Lộ trình thực hành 8 cấp từ người mới đến lái độc lập', 'Lộ trình'],
    ['Phần K:', 'Khung đánh giá 11 hạng mục × 5 trục năng lực', 'Chấm điểm'],
    ['Kế hoạch:', 'Kế hoạch đào tạo 10 tuần gợi ý', 'Lịch học'],
    ['Phụ lục:', 'Quy trình nhanh, biển báo, đèn táp-lô, checklist & nguồn pháp lý', 'Tra cứu'],
  ];
  doc.moveDown(0.3);
  drawRule(doc.y, C.border, 0.6);
  doc.y += 5;
  for (const [k, v, tag] of extraToc) {
    ensureSpace(14);
    const y = doc.y;
    doc.font('B').fontSize(7.9).fillColor(C.safety).text(k, MARGIN_X, y, { width: 62 });
    doc.font('B').fontSize(7.9).fillColor(C.navy).text(v, MARGIN_X + 60, y, { width: CONTENT_W - 155 });
    doc.font('R').fontSize(7.2).fillColor(C.subtle).text(tag, PAGE_W - MARGIN_X - 92, y, { width: 92, align: 'right' });
    doc.y = y + 12.8;
  }

  // Danh mục hình ảnh minh họa giáo trình (phân rõ ảnh chụp thực tế vs ảnh mô phỏng AI)
  drawSectionHeader('DANH MỤC HÌNH', `Danh mục hình ảnh minh họa giáo trình (${FIGURES_LIST.length} mục)`, 'Phân biệt rõ Loại A (mắt người lái) · B (vùng nhìn & khuất) · C (qua gương) · D (bên ngoài / chi tiết) và nguồn ảnh thật / ảnh mô phỏng AI.', true);
  for (const f of FIGURES_LIST) {
    ensureSpace(15);
    const y = doc.y;
    const origin = f.photoKey ? IMAGE_ORIGIN_BY_KEY[f.photoKey] : null;
    const statusTxt = origin ? IMAGE_ORIGIN_LABEL[origin] : 'Chưa có ảnh';
    const statusColor = origin === 'real-photo' ? C.pass : origin === 'ai-simulated' ? C.guide : C.subtle;
    doc.font('B').fontSize(7.4).fillColor(statusColor).text(f.code, MARGIN_X, y, { width: 58 });
    doc.font('R').fontSize(7.5).fillColor(C.text).text(f.title, MARGIN_X + 58, y, { width: CONTENT_W - 200 });
    doc.font('R').fontSize(7.0).fillColor(statusColor).text(`Loại ${f.viewType} · ${statusTxt} · Ch.${f.chapterNumber}`, PAGE_W - MARGIN_X - 140, y, { width: 140, align: 'right' });
    doc.y = Math.max(doc.y, y + 12.2);
  }

  // CHUYÊN MỤC TRỰC QUAN TỪNG BƯỚC (NHÓM 1–6) — 60-70% HÌNH ẢNH & SƠ ĐỒ TỪ TRÊN CAO
  drawSectionHeader(
    'CẨM NANG TRỰC QUAN TỪNG BƯỚC',
    'Chuỗi hình ảnh thao tác (Nhóm 1–6) & Sơ đồ từ trên cao',
    'Mỗi khung hình ghi rõ nguồn minh bạch (Ảnh chụp thực tế / Ảnh mô phỏng AI / Sơ đồ từ trên cao) và tách rời 7 thông tin giải thích ngay dưới ảnh — giữ liền mạch trên cùng một trang.',
    true
  );
  for (const seq of VISUAL_SEQUENCES) {
    drawVisualSequence(seq);
  }

  // ===================== 3. NỘI DUNG 43 CHƯƠNG =====================
  const renderLesson = (lesson: Lesson) => {
    ensureSpace(48);
    doc.font('B').fontSize(11.6).fillColor(C.navy).text(`${lesson.number}  ${lesson.title}`, MARGIN_X, doc.y, {
      width: CONTENT_W,
      lineGap: 1.5,
    });
    if (lesson.basis) {
      doc.font('I').fontSize(7.5).fillColor(C.guide).text(`Nhãn căn cứ: ${KNOWLEDGE_BASIS_LABEL[lesson.basis]}`, MARGIN_X, doc.y + 1);
      doc.moveDown(0.2);
    }
    doc.moveDown(0.15);

    if (lesson.objectives.length > 0) {
      doc.font('B').fontSize(8.1).fillColor(C.navy).text('Mục tiêu: ', MARGIN_X, doc.y, { continued: true, width: CONTENT_W });
      doc.font('R').fillColor(C.muted).text(lesson.objectives.map(cleanMd).join(' · '), { width: CONTENT_W, lineGap: 1.5 });
      doc.moveDown(0.3);
    }

    for (const para of lesson.knowledge) {
      const txt = cleanMd(para);
      doc.font('R').fontSize(8.4);
      const h = doc.heightOfString(txt, { width: CONTENT_W, lineGap: 1.8 });
      ensureSpace(Math.min(h, 120) + 4);
      doc.fillColor(C.text).text(txt, MARGIN_X, doc.y, { width: CONTENT_W, lineGap: 1.8 });
      doc.moveDown(0.32);
    }

    drawBoxText('Nguyên lý cốt lõi', lesson.principle, { bg: C.navyBg, border: C.border, titleColor: C.navy, fontSize: 8.1 });

    if (lesson.whenToApply) {
      drawBoxText('Khi nào áp dụng', lesson.whenToApply, { bg: C.white, border: C.border, fontSize: 8.0, pad: 6 });
    }

    for (const fid of lesson.figureIds) {
      drawFigure(fid);
    }

    // Bảng 13 phương pháp mốc căn xe trong Bài A1.1
    if (lesson.id === 'a1-1') {
      ensureSpace(32);
      doc.font('B').fontSize(10).fillColor(C.navy).text('Bảng 13 phương pháp xây dựng mốc căn xe từ ghế lái', MARGIN_X, doc.y);
      doc.moveDown(0.3);
      for (const m of REFERENCE_MARKER_METHODS_13) {
        drawBoxText(
          `${m.order}. ${m.name}  [${KNOWLEDGE_BASIS_LABEL[m.basis]}]`,
          `Vị trí: ${m.locationInView}\nÝ nghĩa: ${m.meaningWhenAligned}\nDùng khi: ${m.bestUseCase}\nDễ nhầm: ${m.confusionRisk} (${m.universalOrCalibrate})\nKiểm chứng: ${m.verifyMethod}`,
          { bg: C.lightBg, border: C.border, fontSize: 7.5, pad: 6 }
        );
      }
    }

    // Bảng tốc độ – RPM – cấp số trong Bài B1.1
    if (lesson.id === 'b1-1') {
      ensureSpace(30);
      doc.font('B').fontSize(10).fillColor(C.navy).text('Bảng tham khảo tốc độ – vòng tua (RPM) – cấp số (xe xăng phổ thông)', MARGIN_X, doc.y);
      doc.font('I').fontSize(7.4).fillColor(C.safety).text('Chỉ mang tính tham khảo; thay đổi tùy tỷ số truyền, dung tích máy, tải trọng và độ dốc.', MARGIN_X, doc.y + 1);
      doc.moveDown(0.3);
      for (const r of GEAR_RPM_REFERENCE_TABLE) {
        drawBoxText(
          `Số ${r.gear}  ·  ${r.speedRangeKmH}  ·  ${r.rpmRange}`,
          `Vai trò: ${r.role}\nKhi dùng: ${r.whenToUse}\nCảnh báo: ${r.warning}`,
          { bg: C.lightBg, border: C.border, fontSize: 7.6, pad: 5.5 }
        );
      }
    }

    if (lesson.steps.length > 0) {
      drawListBox('Các bước thực hiện', lesson.steps, { bg: C.white, border: C.border, numbered: true, fontSize: 8.0 });
    }

    if (lesson.driverViewpoint || lesson.observationGuide) {
      const combined = [
        lesson.driverViewpoint ? `Góc nhìn tài xế: ${cleanMd(lesson.driverViewpoint)}` : '',
        lesson.observationGuide ? `Quan sát & căn xe: ${cleanMd(lesson.observationGuide)}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      drawBoxText('Hướng dẫn quan sát từ ghế lái', combined, { bg: C.lightBg, border: C.border, fontSize: 7.9, pad: 6 });
    }

    if (lesson.realExample) {
      drawBoxText('Ví dụ thực tế', lesson.realExample, { bg: C.white, border: C.border, fontSize: 7.9, pad: 6 });
    }

    if (lesson.tips && lesson.tips.length > 0) {
      drawListBox(
        'Mẹo tài xế (phân loại rõ căn cứ)',
        lesson.tips.map((t) => `[${KNOWLEDGE_BASIS_LABEL[t.basis]}] ${t.text}${t.note ? ` (${t.note})` : ''}`),
        { bg: C.guideBg, border: '#BAE6FD', titleColor: C.guide, fontSize: 7.8 }
      );
    }

    if (lesson.neverDo && lesson.neverDo.length > 0) {
      drawListBox('Những điều tuyệt đối không nên làm', lesson.neverDo, {
        bg: C.safetyBg,
        border: C.safetyBorder,
        titleColor: C.safety,
        textColor: C.safety,
        fontSize: 7.9,
      });
    }

    // Phiếu mẫu Bảng mốc căn cá nhân trong Bài A4.1
    if (lesson.id === 'a4-1') {
      ensureSpace(90);
      doc.font('B').fontSize(9.6).fillColor(C.navy).text('Phiếu tự điền: Bảng mốc căn cá nhân (in ra mang theo sân tập)', MARGIN_X, doc.y);
      doc.font('R').fontSize(7.6).fillColor(C.muted).text(
        `Xe thực hành: ______________________   Đời xe: ________   Chiều cao lái: ${DEFAULT_CALIBRATION_PROFILE.driverHeightCm} cm\nThiết lập ghế: ${DEFAULT_CALIBRATION_PROFILE.seatSetting}\nThiết lập gương: ${DEFAULT_CALIBRATION_PROFILE.mirrorSetting}`,
        MARGIN_X,
        doc.y + 2,
        { width: CONTENT_W, lineGap: 2 }
      );
      doc.moveDown(0.35);
      for (const e of DEFAULT_CALIBRATION_PROFILE.entries) {
        drawBoxText(
          `${e.markerName}  (${e.targetPart})`,
          `Vị trí nhìn thấy: ........................................................  Đo thật (cm): ________\nGhi chú: ${e.note}`,
          { bg: C.white, border: C.border, fontSize: 7.5, pad: 5.5 }
        );
      }
    }

    if (lesson.safetyNote) {
      drawBoxText('Cảnh báo an toàn', lesson.safetyNote, {
        bg: C.safetyBg,
        border: C.safetyBorder,
        titleColor: C.safety,
        textColor: C.safety,
        fontSize: 7.9,
        pad: 6,
      });
    }

    if (lesson.legalNote) {
      drawBoxText('Quy định pháp luật', lesson.legalNote, {
        bg: C.guideBg,
        border: '#BAE6FD',
        titleColor: C.guide,
        textColor: C.text,
        fontSize: 7.9,
        pad: 6,
      });
    }

    drawBoxText(
      `Bài tập thực hành (Số lần đề xuất: ${lesson.recommendedReps})`,
      lesson.practiceExercise,
      { bg: C.lightBg, border: C.border, fontSize: 7.9, pad: 6 }
    );

    if (lesson.mistakes.length > 0) {
      drawListBox(
        'Lỗi thường gặp — Nguyên nhân — Cách sửa',
        lesson.mistakes.map((m) => `${m.mistake} | Nguyên nhân: ${m.cause} | Cách sửa: ${m.fix}`),
        { bg: C.white, border: C.border, fontSize: 7.7 }
      );
    }

    drawBoxText(
      'Mẹo ghi nhớ & Tiêu chí đạt',
      `Mẹo nhớ: ${cleanMd(lesson.memoryTip)}\nTiêu chí đạt: ${lesson.passCriteria.map(cleanMd).join('; ')}`,
      { bg: C.passBg, border: C.passBorder, titleColor: C.pass, textColor: C.text, fontSize: 7.8, pad: 6 }
    );

    if (lesson.quiz.length > 0) {
      ensureSpace(32);
      doc.font('B').fontSize(8.2).fillColor(C.navy).text('Câu hỏi ôn tập cuối bài:', MARGIN_X, doc.y);
      doc.moveDown(0.2);
      lesson.quiz.forEach((q, qi) => {
        const optsText = q.options.map((o, oi) => `${LETTERS[oi]}. ${o}`).join('   |   ');
        const body = `${optsText}\nĐáp án ${LETTERS[q.correctIndex]}: ${q.explanation}`;
        drawBoxText(`Câu ${qi + 1}: ${q.question}`, body, { bg: C.white, border: C.border, fontSize: 7.4, pad: 5 });
      });
    }

    doc.moveDown(0.35);
    drawRule(doc.y, '#E2E8F0', 0.6);
    doc.y += 8;
  };

  for (const ch of ALL_CHAPTERS as Chapter[]) {
    const chLabel = ch.displayNumber ? `CHƯƠNG ${ch.displayNumber}` : `CHƯƠNG ${ch.number}`;
    drawSectionHeader(`${chLabel}  ·  ${ch.group}  ·  ${ch.recommendedWeek}`, ch.title, ch.summary, true);
    if (ch.legalNote) {
      drawBoxText('Cơ sở pháp lý chương', ch.legalNote, { bg: C.guideBg, border: '#BAE6FD', titleColor: C.guide, fontSize: 7.8, pad: 6 });
    }
    const chSeqs = getSequencesForChapter(ch.id);
    if (chSeqs.length > 0) {
      drawBoxText(
        `Mục lục hình ảnh trực quan (${chLabel})`,
        chSeqs.map((s) => `${s.code}: ${s.title} (${s.frames.length} khung — xem đầy đủ ở phần Cẩm nang trực quan từng bước đầu sách)`).join('\n'),
        { bg: C.lightBg, border: C.guide, titleColor: C.guide, fontSize: 7.6, pad: 5.5 }
      );
    }
    for (const lesson of ch.lessons) {
      renderLesson(lesson);
    }

    // Phụ lục thực hành riêng cho Chương 5 (6 bước + 10 bài hiệu chuẩn + Mẹo căn xe)
    if (ch.number === 5) {
      drawSectionHeader('PHỤ LỤC THỰC HÀNH CHƯƠNG 5', '6 bước căn xe khi không thấy capo & 10 bài hiệu chuẩn sân tập', undefined, true);
      drawListBox(
        '6 bước căn xe khi không nhìn thấy mép phải capo',
        NO_HOOD_SIX_STEPS.map((s) => `${s.title}: ${s.detail}`),
        { bg: C.navyBg, border: C.border, numbered: true, fontSize: 7.9 }
      );
      for (const drill of CALIBRATION_DRILLS_10) {
        drawBoxText(
          `Bài hiệu chuẩn ${drill.number}: ${drill.title}`,
          `Mục tiêu: ${drill.goal}\nChuẩn bị: ${drill.setup}\nThực hiện: ${drill.steps.join(' → ')}\nKiểm chứng: ${drill.measureCheck}\nĐạt khi: ${drill.passCriteria}`,
          { bg: C.white, border: C.border, fontSize: 7.5, pad: 6 }
        );
      }
      doc.moveDown(0.3);
      doc.font('B').fontSize(11).fillColor(C.navy).text('Cẩm nang mẹo căn xe thực tế', MARGIN_X, doc.y);
      doc.moveDown(0.25);
      for (const grp of ALIGNMENT_TIPS_GROUPS) {
        drawListBox(
          `${grp.title} — ${grp.summary}`,
          grp.tips.map((t) => `${t.title}: ${t.tip} (Dùng khi: ${t.whenToUse})`),
          { bg: C.lightBg, border: C.border, fontSize: 7.5 }
        );
      }
    }

    // Kiểm tra cuối chương
    ensureSpace(44);
    doc.font('B').fontSize(10.5).fillColor(C.navy).text(ch.chapterTest.title, MARGIN_X, doc.y);
    doc.font('R').fontSize(7.6).fillColor(C.muted).text(ch.chapterTest.criteriaNote, MARGIN_X, doc.y + 1);
    doc.moveDown(0.3);
    ch.chapterTest.questions.forEach((q, qi) => {
      const optsText = q.options.map((o, oi) => `${LETTERS[oi]}. ${o}`).join('   |   ');
      drawBoxText(
        `Câu ${qi + 1}: ${q.question}`,
        `${optsText}\nĐáp án ${LETTERS[q.correctIndex]}: ${q.explanation}`,
        { bg: C.lightBg, border: C.border, fontSize: 7.5, pad: 5.5 }
      );
    });
  }

  // ===================== 4. PHẦN G — 30 TÌNH HUỐNG NGUY HIỂM =====================
  drawSectionHeader(
    'PHẦN G',
    '30 tình huống nguy hiểm & lái xe phòng thủ',
    'Mỗi tình huống gồm đủ 8 mục: bối cảnh, dấu hiệu sớm, rủi ro chính, xử lý ngay, điều cấm, bảo vệ người xung quanh, phòng ngừa và cách luyện an toàn cùng giáo viên.',
    true
  );
  for (const h of HAZARD_SCENARIOS_30) {
    const figKey = h.relatedFigureId ? FIGURES[h.relatedFigureId]?.photoKey : undefined;
    const isDedicated = Boolean(h.imageKey || figKey);
    const resolvedKey: TextbookImageKey = h.imageKey || figKey || HAZARD_FALLBACK_IMAGE_BY_ID[h.id] || 'seqEmergencyPullover';
    const origin = IMAGE_ORIGIN_BY_KEY[resolvedKey];
    const badge = `${IMAGE_ORIGIN_LABEL[origin]}${isDedicated ? '' : ' (chủ đề)'}`;
    const noteLine = h.imageNote ? `\nLưu ý ảnh: ${h.imageNote}` : '';
    drawCardWithThumb(
      `G.${String(h.order).padStart(2, '0')} — ${h.title}`,
      `1. Bối cảnh: ${h.context}\n2. Dấu hiệu sớm: ${h.earlySigns.join('; ')}\n3. Rủi ro chính: ${h.mainRisk}\n4. Xử lý ngay: ${h.immediateActions.join(' -> ')}\n5. Không được làm: ${h.neverDo.join('; ')}\n6. Bảo vệ người xung quanh: ${h.protectOthers}\n7. Phòng ngừa trước: ${h.prevention}\n8. Luyện an toàn cùng giáo viên: ${h.safeDrillWithInstructor}${noteLine}`,
      resolvedKey,
      badge,
      {
        bg: C.white,
        border: C.border,
        badgeColor: origin === 'real-photo' ? C.pass : C.guide,
        fontSize: 7.25,
        pad: 6,
        thumbW: 104,
        thumbH: 62,
      }
    );
  }

  // Bảng kiểm soát 33 chuỗi tình huống giao thông bắt buộc (Nhóm 6)
  drawSectionHeader(
    'TIẾN ĐỘ TRỰC QUAN NHÓM 6',
    'Bảng kiểm soát 33 tình huống giao thông bắt buộc',
    'Tổng hợp tình trạng hình ảnh và sơ đồ quỹ đạo từ trên cao (Góc 4) của 33 tình huống giao thông cốt lõi.',
    true
  );
  for (const sit of MANDATORY_SITUATIONS_33) {
    const stText = sit.status === 'diagram-ready' ? 'Đã có ảnh & sơ đồ' : 'Đang bổ sung';
    drawBoxText(
      `${String(sit.order).padStart(2, '0')}. ${sit.title}  [${stText}]`,
      `Nhóm: ${sit.group} · Dự kiến: ${sit.frameCountPlanned} ảnh · Liên kết: ${sit.linkedScenarioHint}\nHành động cốt lõi: ${sit.keyAction}`,
      { bg: sit.status === 'diagram-ready' ? C.guideBg : C.lightBg, border: C.border, fontSize: 7.4, pad: 5 }
    );
  }

  // ===================== 5. PHẦN H — 29 MẸO TÀI XẾ KINH NGHIỆM =====================
  drawSectionHeader(
    'PHẦN H',
    '29 mẹo & kinh nghiệm tài xế lâu năm',
    'Phân loại rõ theo 4 nhãn căn cứ: Nguyên lý kỹ thuật · Kinh nghiệm tham khảo · Mốc riêng từng xe · Quy định pháp luật.',
    true
  );
  for (const tip of EXPERIENCED_DRIVER_TIPS_29) {
    drawBoxText(
      `Mẹo ${String(tip.order).padStart(2, '0')}: ${tip.title}  [${KNOWLEDGE_BASIS_LABEL[tip.basis]}]`,
      `${cleanMd(tip.tip)}\nVì sao & khi dùng: ${tip.whyAndWhen}\nTránh nhầm lẫn: ${tip.avoidMistake}`,
      { bg: C.lightBg, border: C.border, fontSize: 7.6, pad: 6 }
    );
  }

  // ===================== 6. PHẦN I — 150 TÌNH HUỐNG TƯƠNG TÁC =====================
  drawSectionHeader(
    'PHẦN I',
    'Bộ 150 tình huống luyện tập thực tế (10 nhóm × 15 câu)',
    'Kèm đáp án đúng, giải thích chi tiết, hậu quả khi xử lý sai và mẹo ghi nhớ nhanh.',
    true
  );
  let lastCat = '';
  for (const sc of INTERACTIVE_SCENARIOS_150) {
    if (sc.category !== lastCat) {
      lastCat = sc.category;
      ensureSpace(30);
      doc.moveDown(0.25);
      doc.font('B').fontSize(11).fillColor(C.navy).text(`Nhóm: ${sc.category}`, MARGIN_X, doc.y);
      drawRule(doc.y + 1, C.navy, 0.8);
      doc.y += 7;
    }
    const opts = sc.options.map((o, i) => `${LETTERS[i]}. ${o}`).join('\n');
    const figKey = sc.figureId ? FIGURES[sc.figureId]?.photoKey : undefined;
    const isDedicated = Boolean(sc.imageKey || figKey);
    const resolvedKey: TextbookImageKey = sc.imageKey || figKey || SCENARIO_CATEGORY_FALLBACK_IMAGE[sc.category] || 'eyeStraight';
    const origin = IMAGE_ORIGIN_BY_KEY[resolvedKey];
    const badge = `${IMAGE_ORIGIN_LABEL[origin]}${isDedicated ? '' : ' (chủ đề)'}`;
    drawCardWithThumb(
      `#${String(sc.order).padStart(3, '0')} [${sc.difficulty}] ${sc.title}`,
      `${sc.egoPosition} ${sc.surroundings}\nCâu hỏi: ${sc.question}\n${opts}\nĐáp án ${LETTERS[sc.correctIndex]}: ${sc.explanation}\nHậu quả nếu sai: ${sc.wrongConsequences}  ·  Mẹo nhớ: ${sc.memoryTip}`,
      resolvedKey,
      badge,
      {
        bg: C.white,
        border: C.border,
        badgeColor: origin === 'real-photo' ? C.pass : C.guide,
        fontSize: 7.05,
        pad: 5,
        thumbW: 84,
        thumbH: 50,
      }
    );
  }

  // ===================== 7. PHẦN J — LỘ TRÌNH 8 CẤP =====================
  drawSectionHeader(
    'PHẦN J',
    'Lộ trình thực hành 8 cấp (từ người mới đến lái độc lập)',
    'Học và tự đánh giá tuần tự từ Cấp 1 đến Cấp 8 trước khi tự cầm lái đường dài một mình.',
    true
  );
  for (const lv of LEARNING_LEVELS_8) {
    drawBoxText(
      `${lv.code}: ${lv.title}`,
      `Mục tiêu: ${lv.goal}\nKiến thức trọng tâm: ${lv.knowledgeFocus.join('; ')}\nBài tập: ${lv.exercises.join('; ')} (${lv.recommendedReps})\nTiêu chí đạt: ${lv.passCriteria.join('; ')}\nLỗi hay gặp: ${lv.commonMistakes.join('; ')}\nĐiều kiện mở cấp tiếp: ${lv.unlockCondition}`,
      { bg: C.lightBg, border: C.border, fontSize: 7.7, pad: 6.5 }
    );
  }

  // ===================== 8. PHẦN K — ĐÁNH GIÁ 11 HẠNG MỤC =====================
  drawSectionHeader(
    'PHẦN K',
    'Khung đánh giá năng lực toàn diện (11 hạng mục × 5 trục)',
    'Tự chấm hoặc để giáo viên chấm theo 3 mức: Chưa đạt / Đang luyện / Đạt ổn định.',
    true
  );
  drawListBox(
    '5 trục năng lực đánh giá',
    EVALUATION_DIMENSIONS_5.map((d) => `${d.label}: ${d.description}`),
    { bg: C.navyBg, border: C.border, fontSize: 7.8 }
  );
  for (const ev of EVALUATION_CATEGORIES_11) {
    drawBoxText(
      `${ev.order}. ${ev.title} (Cấp yêu cầu: ${ev.levelRequired})`,
      `Trọng tâm: ${ev.focus}\nTiêu chí: ${ev.criteriaNote}\nChấm 5 trục:  Ổn định [  ]   Quan sát [  ]   Dự đoán [  ]   Quyết định [  ]   Luật GT [  ]`,
      { bg: C.white, border: C.border, fontSize: 7.6, pad: 5.5 }
    );
  }

  // ===================== 9. KẾ HOẠCH 10 TUẦN =====================
  drawSectionHeader('KẾ HOẠCH HỌC', 'Kế hoạch đào tạo 10 tuần gợi ý', undefined, true);
  for (const w of STUDY_PLAN_10_WEEKS) {
    drawBoxText(
      `Tuần ${w.week}: ${w.title}  (Chương ${w.chapterNumbers.join(', ')})  ·  ${w.recommendedHours}`,
      `Mục tiêu: ${w.goal}\nLý thuyết: ${w.theoryFocus}\nThực hành: ${w.practiceFocus}\nTiêu chí đạt: ${w.passCriteria}`,
      { bg: C.white, border: C.border, fontSize: 7.7, pad: 6 }
    );
  }

  // ===================== 10. PHỤ LỤC & CHECKLIST =====================
  drawSectionHeader('PHỤ LỤC', 'Tra cứu nhanh: Quy trình, Biển báo, Đèn táp-lô, Checklist & Nguồn pháp lý', undefined, true);

  doc.font('B').fontSize(11).fillColor(C.navy).text('A. Quy trình thao tác chuẩn', MARGIN_X, doc.y);
  doc.moveDown(0.25);
  for (const p of QUICK_PROCEDURES) {
    drawListBox(`${p.title} — ${p.whenToUse}`, p.steps, { bg: C.lightBg, border: C.border, numbered: true, fontSize: 7.7 });
  }

  doc.moveDown(0.3);
  doc.font('B').fontSize(11).fillColor(C.navy).text('B. Biển báo thường gặp (QCVN 41:2024/BGTVT)', MARGIN_X, doc.y);
  doc.moveDown(0.25);
  for (const s of TRAFFIC_SIGNS) {
    drawBoxText(`${s.code} — ${s.name} (${s.group})`, `${s.meaning}  ·  Xử lý: ${s.actionTip}`, { bg: C.white, border: C.border, fontSize: 7.6, pad: 5 });
  }

  doc.moveDown(0.3);
  doc.font('B').fontSize(11).fillColor(C.navy).text('C. Đèn cảnh báo bảng đồng hồ & Các loại đèn xe', MARGIN_X, doc.y);
  doc.moveDown(0.25);
  for (const l of DASHBOARD_LAMPS) {
    drawBoxText(`${l.name} (${l.color.toUpperCase()})`, `${l.meaning}  ·  Hành động: ${l.action}`, { bg: C.white, border: C.border, fontSize: 7.5, pad: 5 });
  }
  drawListBox(
    'Các loại đèn xe phổ thông',
    LIGHT_TYPES_TABLE.map((r) => `${r.type} (${r.icon}): ${r.usage}`),
    { bg: C.lightBg, border: C.border, fontSize: 7.6 }
  );

  doc.moveDown(0.3);
  doc.font('B').fontSize(11).fillColor(C.navy).text('D. Tổng hợp lỗi người mới thường gặp', MARGIN_X, doc.y);
  doc.moveDown(0.25);
  drawListBox(
    '10 lỗi phổ biến & cách khắc phục',
    COMMON_BEGINNER_MISTAKES.map((m) => `${m.mistake} → ${m.solution}`),
    { bg: C.white, border: C.border, fontSize: 7.7 }
  );

  doc.moveDown(0.3);
  doc.font('B').fontSize(11).fillColor(C.navy).text('E. Bảng danh mục kiểm tra thực hành (Checklist học viên)', MARGIN_X, doc.y);
  doc.moveDown(0.25);
  for (const g of CHECKLIST_GROUPS) {
    drawListBox(
      `${g.title} — ${g.description}`,
      g.items.map((it) => `☐  ${it.text}${it.detail ? ` (${it.detail})` : ''}`),
      { bg: C.white, border: C.border, fontSize: 7.6 }
    );
  }

  doc.moveDown(0.3);
  doc.font('B').fontSize(11).fillColor(C.navy).text('F. Tài liệu tham khảo & Nguồn pháp lý', MARGIN_X, doc.y);
  doc.moveDown(0.25);
  for (const ref of LEGAL_REFERENCES) {
    drawBoxText(
      `${ref.title} (${ref.documentCode})`,
      `Cơ quan ban hành: ${ref.issuer} · Hiệu lực: ${ref.effectiveDate} · Rà soát: ${ref.checkedDate}\n${ref.summary}`,
      { bg: C.lightBg, border: C.border, fontSize: 7.6, pad: 5.5 }
    );
  }

  // ===================== ĐÁNH SỐ TRANG & HEADER/FOOTER =====================
  const range = doc.bufferedPageRange();
  const totalPages = range.count;
  for (let i = 0; i < totalPages; i++) {
    doc.switchToPage(range.start + i);
    if (i === 0) continue; // Không đánh số trang lên bìa

    const prevTop = doc.page.margins.top;
    const prevBottom = doc.page.margins.bottom;
    doc.page.margins.top = 0;
    doc.page.margins.bottom = 0;

    // Header mảnh
    doc.font('R').fontSize(7.2).fillColor(C.subtle).text(
      'Giáo trình Học Lái Ô Tô Số Sàn Phổ Thông  ·  Bản đầy đủ 43 chương & Phần G–K',
      MARGIN_X,
      20,
      { width: CONTENT_W, align: 'left', lineBreak: false }
    );
    doc.strokeColor('#E2E8F0').lineWidth(0.5).moveTo(MARGIN_X, 32).lineTo(PAGE_W - MARGIN_X, 32).stroke();

    // Footer mảnh
    doc.strokeColor('#E2E8F0').lineWidth(0.5).moveTo(MARGIN_X, PAGE_H - 34).lineTo(PAGE_W - MARGIN_X, PAGE_H - 34).stroke();
    doc.font('R').fontSize(7.2).fillColor(C.subtle).text(
      'Luật 36/2024/QH15 · Thông tư 38/2024/TT-BGTVT · Thông tư 12/2025/TT-BCA',
      MARGIN_X,
      PAGE_H - 27,
      { width: CONTENT_W - 80, align: 'left', lineBreak: false }
    );
    doc.font('B').fontSize(7.4).fillColor(C.navy).text(
      `Trang ${i + 1} / ${totalPages}`,
      PAGE_W - MARGIN_X - 80,
      PAGE_H - 27,
      { width: 80, align: 'right', lineBreak: false }
    );

    doc.page.margins.top = prevTop;
    doc.page.margins.bottom = prevBottom;
  }

  doc.end();

  await new Promise<void>((resolve, reject) => {
    stream.on('finish', () => resolve());
    stream.on('error', reject);
  });

  const stat = fs.statSync(OUTPUT_PATH);
  console.log(`PDF generated: ${OUTPUT_PATH}`);
  console.log(`Pages: ${totalPages}`);
  console.log(`Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
