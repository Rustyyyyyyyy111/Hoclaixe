import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  ALL_HANDBOOK_SCENARIOS,
  HANDBOOK_CHAPTERS,
  getHandbookScenariosByChapter,
} from '../src/data/handbook120Index';
import { ACTION_KEYWORDS } from '../src/types/manual';
import {
  HANDBOOK_ACTION_LABELS,
  type HandbookChapterMeta,
  type HandbookScenario,
} from '../src/types/handbook120';
import { drawHandbook3DFramePdf, type PdfHandbookFrameMode } from './pdfHandbook3D';

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';

const OUTPUT_DIR = path.resolve('public');

// Đồng nhất 100% thông số trang, thang chữ & bảng màu với scripts/generate-pdf.ts
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 36;
const MARGIN_TOP = 46;
const MARGIN_BOTTOM = 44;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 523.28 pt
const MAX_Y = PAGE_H - MARGIN_BOTTOM;

const F = {
  groupTitle: 28,
  lessonTitle: 19.5,
  step: 12.5,
  body: 11.8,
  caption: 9.2,
  label: 9.5,
  headerFooter: 9,
};

const C = {
  navy: '#0F2942',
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
    .replace(/\s+/g, ' ')
    .trim();
}

function renderActionRichText(
  doc: PDFKit.PDFDocument,
  raw: string,
  x: number,
  y: number,
  width: number,
  fontSize: number,
  color: string,
  lineGap = 2.8,
): number {
  const text = cleanText(raw);
  const parts = text.split(KW_REGEX).filter((p) => p.length > 0);
  doc.x = x;
  doc.y = y;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const isKw = ACTION_KEYWORDS.includes(part);
    doc
      .font(isKw ? 'Bold' : 'Regular')
      .fontSize(fontSize)
      .fillColor(isKw ? C.navy : color)
      .text(part, { width, lineGap, continued: i < parts.length - 1 });
  }
  return doc.y;
}

function measureRichHeight(
  doc: PDFKit.PDFDocument,
  raw: string,
  width: number,
  fontSize: number,
  lineGap = 2.8,
): number {
  doc.font('Regular').fontSize(fontSize);
  return doc.heightOfString(cleanText(raw), { width, lineGap }) + 2;
}

function drawBoxSection(
  doc: PDFKit.PDFDocument,
  ensureSpace: (needed: number) => number,
  opts: {
    label: string;
    body: string;
    bg: string;
    border: string;
    accent: string;
    fontSize?: number;
  },
): number {
  const fontSize = opts.fontSize ?? F.body;
  const padX = 12;
  const padY = 7;
  const innerW = CONTENT_W - padX * 2;
  const textH = measureRichHeight(doc, opts.body, innerW, fontSize, 2.4);
  const totalH = padY * 2 + 13 + textH;
  const startY = ensureSpace(totalH + 7);

  doc.save();
  doc.roundedRect(MARGIN_X, startY, CONTENT_W, totalH, 5).fillAndStroke(opts.bg, opts.border);
  doc.rect(MARGIN_X, startY, 4.5, totalH).fill(opts.accent);
  doc.restore();

  doc
    .font('Bold')
    .fontSize(F.label)
    .fillColor(opts.accent)
    .text(cleanText(opts.label).toUpperCase(), MARGIN_X + padX, startY + padY, {
      width: innerW,
      characterSpacing: 0.35,
      lineBreak: false,
    });

  renderActionRichText(doc, opts.body, MARGIN_X + padX, startY + padY + 13, innerW, fontSize, C.text, 2.4);
  return startY + totalH + 7;
}

function renderScenarioPage(
  doc: PDFKit.PDFDocument,
  sc: HandbookScenario,
  ensureSpace: (needed: number, ref: { y: number }) => number,
) {
  doc.addPage();
  const state = { y: MARGIN_TOP };

  // Thanh định danh
  doc
    .font('Bold')
    .fontSize(10.5)
    .fillColor(C.guide)
    .text(`CHƯƠNG ${sc.chapter} · MÃ ${sc.code} · ${cleanText(sc.roadType).toUpperCase()}`, MARGIN_X, state.y, {
      width: CONTENT_W - 150,
      lineBreak: false,
    });
  doc
    .font('Bold')
    .fontSize(9.5)
    .fillColor(C.safety)
    .text(
      sc.primaryActions.map((a) => HANDBOOK_ACTION_LABELS[a].toUpperCase()).join(' · '),
      PAGE_W - MARGIN_X - 148,
      state.y,
      { width: 148, align: 'right', lineBreak: false },
    );
  state.y += 16;

  // Tiêu đề bài lớn
  doc
    .font('Bold')
    .fontSize(F.lessonTitle)
    .fillColor(C.navy)
    .text(cleanText(sc.title), MARGIN_X, state.y, { width: CONTENT_W, lineGap: 2.5 });
  state.y = doc.y + 6;
  doc.moveTo(MARGIN_X, state.y).lineTo(PAGE_W - MARGIN_X, state.y).lineWidth(1.8).stroke(C.navy);
  state.y += 9;

  // 1. Tín hiệu nhận diện sớm
  state.y = drawBoxSection(doc, (n) => ensureSpace(n, state), {
    label: '1. Tín hiệu nhận diện sớm',
    body: sc.earlyCues,
    bg: C.safetyBg,
    border: C.safetyBorder,
    accent: C.safety,
    fontSize: 10.8,
  });

  // 2. Dải 4 khung minh họa 3D phối cảnh vector (3 gương chuẩn)
  const gap = 8;
  const cardW = (CONTENT_W - gap * 3) / 4; // ~124.8 pt
  const artH = Math.round(cardW * 0.72); // ~90 pt (~4:3)
  const stripH = 15 + artH + 26;
  state.y = ensureSpace(stripH + 8, state);

  const modes: PdfHandbookFrameMode[] = ['pov-detect', 'controls', 'trajectory', 'stabilize'];
  const roles = ['1. NHẬN DIỆN', '2. THAO TÁC', '3. HƯỚNG ĐI', '4. ỔN ĐỊNH'];
  for (let i = 0; i < 4; i++) {
    const cx = MARGIN_X + i * (cardW + gap);
    doc.roundedRect(cx, state.y, cardW, stripH, 4).fillAndStroke(C.white, C.border);
    doc.rect(cx, state.y, cardW, 14).fill(C.navyBg);
    doc.font('Bold').fontSize(6.6).fillColor(C.navy).text(roles[i], cx + 3, state.y + 4, { width: cardW - 6, align: 'center', lineBreak: false });
    drawHandbook3DFramePdf(doc, sc.visual, modes[i], cx + 3, state.y + 16, cardW - 6, artH);
    doc.font('Bold').fontSize(7.6).fillColor(C.muted).text(cleanText(sc.frameLabels[i]), cx + 3, state.y + 19 + artH, { width: cardW - 6, align: 'center', lineGap: 1 });
  }
  state.y += stripH + 8;

  // 3. Bảng tham chiếu 5 thao tác trên xe
  const rows: [string, string][] = [
    ['Chân trái (Côn)', sc.controlsTable.clutchLeft],
    ['Chân phải (Ga / Phanh)', sc.controlsTable.rightFoot],
    ['Tay số sàn', sc.controlsTable.gear],
    ['Xi-nhan / Đèn / Còi', sc.controlsTable.signalLight],
    ['Góc lái & quan sát', sc.controlsTable.steering],
  ];
  const labelColW = 128;
  const valColW = CONTENT_W - labelColW - 14;
  let tableH = 16;
  const rowHs = rows.map(([, v]) => {
    const h = Math.max(16, measureRichHeight(doc, v, valColW, 9.8, 1.8) + 6);
    tableH += h;
    return h;
  });
  state.y = ensureSpace(tableH + 8, state);

  doc.roundedRect(MARGIN_X, state.y, CONTENT_W, tableH, 4).fillAndStroke(C.white, C.guideBorder);
  doc.rect(MARGIN_X, state.y, CONTENT_W, 16).fill(C.guide);
  doc.font('Bold').fontSize(8.2).fillColor(C.white).text('3. BẢNG THAO TÁC TRÊN XE (SỐ SÀN)', MARGIN_X + 8, state.y + 4, { width: CONTENT_W - 16, lineBreak: false });
  let ry = state.y + 16;
  rows.forEach(([k, v], idx) => {
    const rh = rowHs[idx];
    if (idx > 0) doc.moveTo(MARGIN_X, ry).lineTo(MARGIN_X + CONTENT_W, ry).lineWidth(0.5).stroke(C.guideBorder);
    doc.rect(MARGIN_X, ry, labelColW, rh).fill(C.guideBg);
    doc.font('Bold').fontSize(8.8).fillColor(C.navy).text(k, MARGIN_X + 8, ry + 4, { width: labelColW - 12, lineBreak: false });
    renderActionRichText(doc, v, MARGIN_X + labelColW + 8, ry + 3.5, valColW, 9.8, C.text, 1.8);
    ry += rh;
  });
  state.y += tableH + 8;

  // 4. Hướng xử lý chuẩn — Cách làm từng bước
  state.y = ensureSpace(32, state);
  doc.font('Bold').fontSize(F.label).fillColor(C.navy).text('4. CÁCH LÀM TỪNG BƯỚC', MARGIN_X, state.y, { lineBreak: false });
  state.y += 14;
  for (let i = 0; i < sc.handlingSteps.length; i++) {
    const sh = Math.max(19, measureRichHeight(doc, sc.handlingSteps[i], CONTENT_W - 26, 10.6, 2.2) + 4);
    state.y = ensureSpace(sh + 3, state);
    doc.roundedRect(MARGIN_X, state.y, 17, 17, 3).fill(C.navy);
    doc.font('Bold').fontSize(9.5).fillColor(C.white).text(String(i + 1), MARGIN_X, state.y + 3.2, { width: 17, align: 'center', lineBreak: false });
    renderActionRichText(doc, sc.handlingSteps[i], MARGIN_X + 24, state.y + 0.5, CONTENT_W - 24, 10.6, C.text, 2.2);
    state.y += sh + 3;
  }
  state.y += 4;

  // 5. Mẹo thực tế tài xế lâu năm
  const tipsText = sc.driverProTips.map((t, idx) => `(${idx + 1}) ${t}`).join(' ');
  state.y = drawBoxSection(doc, (n) => ensureSpace(n, state), {
    label: '5. Mẹo thực tế của tài xế lâu năm',
    body: tipsText,
    bg: C.passBg,
    border: C.passBorder,
    accent: C.pass,
    fontSize: 10.4,
  });

  // 6. Lỗi hay gặp & cách sửa
  const errText = sc.mistakesAndFixes
    .map((m, idx) => `(${idx + 1}) Lỗi: ${m.mistake} -> Sửa nhanh: ${m.quickFix}`)
    .join(' ');
  state.y = drawBoxSection(doc, (n) => ensureSpace(n, state), {
    label: '6. Lỗi thao tác hay gặp & cách sửa nhanh',
    body: errText,
    bg: C.dangerBg,
    border: C.dangerBorder,
    accent: C.danger,
    fontSize: 10.4,
  });

  // Dòng liên kết bài gốc & điểm khác biệt
  const refParts: string[] = [];
  if (sc.crossRef) refParts.push(`Liên kết bài gốc: ${sc.crossRef.label}`);
  if (sc.distinctFrom) refParts.push(`Điểm khác biệt: ${sc.distinctFrom}`);
  if (refParts.length > 0) {
    state.y = ensureSpace(22, state);
    doc.font('Italic').fontSize(8.8).fillColor(C.subtle).text(cleanText(refParts.join(' | ')), MARGIN_X, state.y, {
      width: CONTENT_W,
      lineGap: 1.8,
    });
  }
}

function finalizeHeadersFooters(doc: PDFKit.PDFDocument, docTitle: string) {
  const range = doc.bufferedPageRange();
  for (let i = range.start + 1; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const savedTop = doc.page.margins.top;
    const savedBottom = doc.page.margins.bottom;
    doc.page.margins.top = 0;
    doc.page.margins.bottom = 0;

    doc.font('Regular').fontSize(F.headerFooter).fillColor(C.subtle).text(cleanText(docTitle), MARGIN_X, 18, { width: 360, lineBreak: false });
    doc.font('Regular').fontSize(F.headerFooter).fillColor(C.subtle).text('Cẩm nang lái xe', PAGE_W - MARGIN_X - 150, 18, { width: 150, align: 'right', lineBreak: false });
    doc.moveTo(MARGIN_X, 33).lineTo(PAGE_W - MARGIN_X, 33).lineWidth(0.5).stroke('#E2E8F0');

    doc.moveTo(MARGIN_X, PAGE_H - 32).lineTo(PAGE_W - MARGIN_X, PAGE_H - 32).lineWidth(0.5).stroke('#E2E8F0');
    doc.font('Bold').fontSize(9.5).fillColor(C.navy).text(`Trang ${i + 1} / ${range.count}`, MARGIN_X, PAGE_H - 25, { width: CONTENT_W, align: 'center', lineBreak: false });

    doc.page.margins.top = savedTop;
    doc.page.margins.bottom = savedBottom;
  }
  return range.count;
}

async function generatePdf(opts: {
  outPath: string;
  coverKicker: string;
  coverTitle: string;
  coverSubtitle: string;
  goldenRule: string;
  scenarios: HandbookScenario[];
  headerTitle: string;
  tocChapters?: HandbookChapterMeta[];
}) {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
    bufferPages: true,
    info: { Title: opts.coverTitle, Author: 'Hoclaixe' },
  });
  doc.registerFont('Regular', FONT_REGULAR);
  doc.registerFont('Bold', FONT_BOLD);
  doc.registerFont('Italic', FONT_ITALIC);

  const outStream = fs.createWriteStream(opts.outPath);
  doc.pipe(outStream);

  // Trang bìa chuẩn Navy giống giáo trình gốc
  doc.rect(0, 0, PAGE_W, PAGE_H).fill(C.navy);
  doc.rect(0, PAGE_H - 12, PAGE_W, 12).fill(C.safety);
  doc.font('Bold').fontSize(13).fillColor(C.yellow).text(cleanText(opts.coverKicker).toUpperCase(), MARGIN_X + 12, 160, { width: CONTENT_W - 24, characterSpacing: 1.2 });
  doc.font('Bold').fontSize(34).fillColor(C.white).text(cleanText(opts.coverTitle), MARGIN_X + 12, 195, { width: CONTENT_W - 24, lineGap: 8 });
  doc.moveTo(MARGIN_X + 12, doc.y + 18).lineTo(MARGIN_X + 160, doc.y + 18).lineWidth(4).stroke('#D95F02');
  doc.font('Regular').fontSize(15).fillColor('#CBD5E1').text(cleanText(opts.coverSubtitle), MARGIN_X + 12, doc.y + 38, { width: CONTENT_W - 24, lineGap: 5 });

  doc.roundedRect(MARGIN_X + 12, PAGE_H - 210, CONTENT_W - 24, 92, 8).fill('#1E3A5F');
  doc.font('Bold').fontSize(11).fillColor(C.yellow).text('QUY TẮC VÀNG', MARGIN_X + 28, PAGE_H - 192, { width: CONTENT_W - 56 });
  doc.font('Regular').fontSize(13).fillColor(C.white).text(cleanText(opts.goldenRule), MARGIN_X + 28, PAGE_H - 172, { width: CONTENT_W - 56, lineGap: 4 });

  // Trang mục lục
  doc.addPage();
  const tocPageIdx = doc.bufferedPageRange().count - 1;
  doc.font('Bold').fontSize(22).fillColor(C.navy).text('MỤC LỤC', MARGIN_X, MARGIN_TOP);
  doc.moveTo(MARGIN_X, doc.y + 6).lineTo(PAGE_W - MARGIN_X, doc.y + 6).lineWidth(2).stroke(C.navy);
  let ty = doc.y + 16;

  const ensureSpace = (needed: number, ref: { y: number }) => {
    if (ref.y + needed > MAX_Y) {
      doc.addPage();
      ref.y = MARGIN_TOP;
    }
    return ref.y;
  };

  const pageMap: Record<string, number> = {};
  if (opts.tocChapters) {
    // Bản gộp: mục lục 6 chương
    for (const ch of opts.tocChapters) {
      doc.roundedRect(MARGIN_X, ty, CONTENT_W, 48, 5).fillAndStroke(C.lightBg, C.border);
      doc.font('Bold').fontSize(13).fillColor(C.navy).text(`Chương ${ch.chapter}: ${cleanText(ch.title)}`, MARGIN_X + 12, ty + 10, { width: CONTENT_W - 110, lineBreak: false });
      doc.font('Regular').fontSize(10.5).fillColor(C.subtle).text(`Mã ${ch.range} · 20 tình huống`, MARGIN_X + 12, ty + 28, { width: CONTENT_W - 110, lineBreak: false });
      pageMap[`CH-${ch.chapter}`] = ty;
      ty += 58;
    }
  } else {
    // Bản chương riêng: mục lục đủ 20 bài
    for (const sc of opts.scenarios) {
      doc.font('Bold').fontSize(10.2).fillColor(C.guide).text(sc.code, MARGIN_X, ty, { width: 28, lineBreak: false });
      doc.font('Regular').fontSize(10.2).fillColor(C.text).text(cleanText(sc.title), MARGIN_X + 32, ty, { width: CONTENT_W - 92, lineBreak: false });
      pageMap[sc.id] = ty;
      ty += 22;
      if (ty > MAX_Y - 24) break;
    }
  }

  const startPages: Record<string, number> = {};
  for (const sc of opts.scenarios) {
    const pNum = doc.bufferedPageRange().count + 1;
    startPages[sc.id] = pNum;
    if (opts.tocChapters && startPages[`CH-${sc.chapter}`] === undefined) {
      startPages[`CH-${sc.chapter}`] = pNum;
    }
    renderScenarioPage(doc, sc, ensureSpace);
  }

  // Điền số trang thật vào mục lục
  doc.switchToPage(tocPageIdx);
  for (const [k, rowY] of Object.entries(pageMap)) {
    const pg = startPages[k];
    if (!pg) continue;
    doc.font('Bold').fontSize(opts.tocChapters ? 12.5 : 10.2).fillColor(C.safety).text(`Trang ${pg}`, PAGE_W - MARGIN_X - 78, opts.tocChapters ? rowY + 17 : rowY, { width: 78, align: 'right', lineBreak: false });
  }

  const totalPages = finalizeHeadersFooters(doc, opts.headerTitle);
  doc.end();
  await new Promise<void>((resolve, reject) => {
    outStream.on('finish', resolve);
    outStream.on('error', reject);
  });

  const sizeMb = (fs.statSync(opts.outPath).size / (1024 * 1024)).toFixed(2);
  console.log(`OK ${path.basename(opts.outPath)} | ${totalPages} trang | ${sizeMb} MB`);
}

async function main() {
  const args = process.argv.slice(2);
  const onlyChapterArg = args.find((a) => a.startsWith('--chapter='));
  const wantCombined = args.includes('--combined') || args.includes('--all') || args.length === 0;
  const onlyCh = onlyChapterArg ? Number(onlyChapterArg.split('=')[1]) : null;

  for (const ch of HANDBOOK_CHAPTERS) {
    if (onlyCh && ch.chapter !== onlyCh) continue;
    const list = getHandbookScenariosByChapter(ch.chapter);
    await generatePdf({
      outPath: path.join(OUTPUT_DIR, ch.pdfFilename),
      coverKicker: `CẨM NANG XỬ LÝ TÌNH HUỐNG · CHƯƠNG ${ch.chapter} (MÃ ${ch.range})`,
      coverTitle: ch.title,
      coverSubtitle: `${list.length} tình huống thường gặp: dấu hiệu nhận diện sớm, 4 hình minh họa từng bước, bảng thao tác 5 mục, mẹo tài xế lâu năm và lỗi hay gặp.`,
      goldenRule: ch.goldenRule,
      scenarios: list,
      headerTitle: `Chương ${ch.chapter}: ${ch.shortTitle} (Mã ${ch.range})`,
    });
  }

  if (wantCombined && !onlyCh) {
    await generatePdf({
      outPath: path.join(OUTPUT_DIR, 'cam-nang-120-tinh-huong.pdf'),
      coverKicker: 'TRỌN BỘ 6 CHƯƠNG · MÃ 001–120',
      coverTitle: 'Cẩm Nang Xử Lý 120 Tình Huống Giao Thông',
      coverSubtitle:
        'Hướng dẫn thao tác trên xe và cách xử lý ngắn gọn cho người mới tại Việt Nam — đủ 120 tình huống, đi kèm hình minh họa từng bước.',
      goldenRule: 'Chậm trước điểm khuất — Đọc đủ 3 gương — Thao tác dứt khoát và giữ nhịp bình tĩnh.',
      scenarios: ALL_HANDBOOK_SCENARIOS,
      headerTitle: 'Cẩm Nang 120 Tình Huống (6 Chương)',
      tocChapters: HANDBOOK_CHAPTERS,
    });
  }
}

main().catch((err) => {
  console.error('Lỗi xuất PDF Cẩm nang:', err);
  process.exit(1);
});
