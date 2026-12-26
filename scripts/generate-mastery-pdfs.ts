import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  ALL_MASTERY_LESSONS,
  BRAKING_CORE_QAS,
  MASTERY_LESSONS_BY_MODULE,
  MASTERY_MODULES,
  VIOS_11_ALIGNMENT_METHODS,
} from '../src/data/masteryKIndex';
import { VIOS_SPECS } from '../src/data/viosGeometry';
import { MASTERY_AUDIT_REPORT } from '../src/data/masteryKAudit';
import type { MasteryLesson, MasteryModuleMeta } from '../src/types/masteryK';
import { drawMasteryKVisualPdf } from './pdfMasteryKVisual';

const FONT_REGULAR = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';
const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const FONT_ITALIC = '/usr/share/fonts/truetype/noto/NotoSans-Italic.ttf';

const OUTPUT_DIR = path.resolve('public');

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MX = 36;
const CW = PAGE_W - MX * 2; // 523.28 pt
const FOOTER_Y = PAGE_H - 28;
const MAX_Y = PAGE_H - 42;

const C = {
  navy: '#0F2942',
  guide: '#0369A1',
  guideBg: '#F0F9FF',
  guideBorder: '#BAE6FD',
  safety: '#C2410C',
  safetyBg: '#FFF7ED',
  safetyBorder: '#FDBA74',
  pass: '#047857',
  passBg: '#ECFDF5',
  passBorder: '#A7F3D0',
  danger: '#B91C1C',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FECACA',
  text: '#0F172A',
  muted: '#334155',
  subtle: '#64748B',
  border: '#CBD5E1',
  bg: '#F8FAFC',
};

type PDFDoc = PDFKit.PDFDocument;

/** Thay ký tự mũi tên không có trong font Noto Sans tối giản để tránh ô vuông lỗi */
function safePdf(text: string | undefined): string {
  if (!text) return '';
  return text
    .replace(/→/g, '=>')
    .replace(/↔/g, '<=>')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/≈/g, '~');
}

function createDoc(): PDFDoc {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 0, bottom: 0, left: 0, right: 0 },
    autoFirstPage: false,
    bufferPages: true,
    info: {
      Title: 'Cẩm nang học lái xe ô tô — Chuyên đề K1–K6',
      Author: 'Cẩm nang Lái Xe Số Sàn Việt Nam',
    },
  });
  doc.registerFont('R', FONT_REGULAR);
  doc.registerFont('B', FONT_BOLD);
  doc.registerFont('I', FONT_ITALIC);
  return doc;
}

function drawChrome(doc: PDFDoc, headerText: string, pageNum: number, totalPages: number) {
  doc.save();
  // Header hairline
  doc.font('R').fontSize(8).fillColor(C.subtle).text(headerText, MX, 18, {
    width: CW - 60,
    lineBreak: false,
  });
  doc.moveTo(MX, 31).lineTo(PAGE_W - MX, 31).strokeColor(C.border).lineWidth(0.5).stroke();
  // Footer hairline
  doc.moveTo(MX, FOOTER_Y - 6).lineTo(PAGE_W - MX, FOOTER_Y - 6).strokeColor(C.border).lineWidth(0.5).stroke();
  doc.font('R').fontSize(8).fillColor(C.subtle).text(
    'Tài liệu học lái xe số sàn thực tế tại Việt Nam · Toyota Vios 2014–2018',
    MX,
    FOOTER_Y,
    { width: CW - 60, lineBreak: false }
  );
  doc.font('B').fontSize(8).fillColor(C.navy).text(
    `Trang ${pageNum}/${totalPages}`,
    PAGE_W - MX - 70,
    FOOTER_Y,
    { width: 70, align: 'right', lineBreak: false }
  );
  doc.restore();
}

function drawCoverPage(doc: PDFDoc, title: string, subtitle: string, metaLine: string, rule: string) {
  doc.addPage();
  // Mảng đầu trang navy
  doc.rect(0, 0, PAGE_W, 240).fill(C.navy);
  doc.rect(0, 236, PAGE_W, 6).fill('#D95F02');
  doc.font('B').fontSize(10.5).fillColor('#FDBA74').text('GIÁO TRÌNH HỌC LÁI XE SỐ SÀN VIỆT NAM', MX, 66, {
    width: CW,
    lineBreak: false,
  });
  doc.font('B').fontSize(26).fillColor('#FFFFFF').text(title, MX, 92, {
    width: CW,
    lineGap: 4,
  });
  doc.font('R').fontSize(12).fillColor('#CBD5E1').text(subtitle, MX, 178, {
    width: CW,
    lineGap: 3,
  });

  // Tóm tắt quy tắc nhớ nhanh
  doc.roundedRect(MX, 286, CW, 76, 8).fillAndStroke(C.safetyBg, C.safetyBorder);
  doc.font('B').fontSize(9.5).fillColor(C.safety).text('QUY TẮC NHỚ NHANH', MX + 16, 302, {
    lineBreak: false,
  });
  doc.font('B').fontSize(13).fillColor(C.navy).text(rule, MX + 16, 320, {
    width: CW - 32,
    lineGap: 3,
  });

  // Hộp thông số Toyota Vios 2014–2018
  const v1 = VIOS_SPECS['vios-2014-2017'];
  const v2 = VIOS_SPECS['vios-2018'];
  doc.roundedRect(MX, 392, CW, 128, 8).fillAndStroke('#FFFFFF', C.border);
  doc.font('B').fontSize(11).fillColor(C.navy).text(
    'Thông số xe tham chiếu — Toyota Vios tại Việt Nam',
    MX + 16,
    408,
    { lineBreak: false }
  );
  const rows = [
    ['Đời xe', 'Vios 2014–2017 (1.5E MT)', 'Vios 2018 (bản nâng cấp)'],
    ['Dài × Rộng × Cao', `${v1.lengthMm} × ${v1.widthMm} × ${v1.heightMm} mm`, `${v2.lengthMm} × ${v2.widthMm} × ${v2.heightMm} mm`],
    ['Trục cơ sở / Gầm', `${v1.wheelbaseMm} mm / ${v1.groundClearanceMm} mm`, `${v2.wheelbaseMm} mm / ${v2.groundClearanceMm} mm`],
    ['Bán kính quay / Phủ bì gương', `${v1.minTurningRadiusM} m / ~${v1.widthWithMirrorsMm} mm`, `${v2.minTurningRadiusM} m / ~${v2.widthWithMirrorsMm} mm`],
  ];
  let ry = 432;
  rows.forEach((r, idx) => {
    if (idx === 0) {
      doc.rect(MX + 14, ry - 3, CW - 28, 18).fill('#F1F5F9');
      doc.font('B').fontSize(8.5).fillColor(C.muted);
    } else {
      doc.font('R').fontSize(8.8).fillColor(C.text);
    }
    doc.text(r[0], MX + 18, ry, { width: 155, lineBreak: false });
    doc.text(r[1], MX + 178, ry, { width: 162, lineBreak: false });
    doc.text(r[2], MX + 346, ry, { width: 162, lineBreak: false });
    ry += 21;
  });

  // Lưu ý phạm vi
  doc.roundedRect(MX, 548, CW, 62, 8).fillAndStroke(C.guideBg, C.guideBorder);
  doc.font('R').fontSize(9.5).fillColor(C.navy).text(
    'Ghi chú sử dụng: Các mốc căn trên kính lái được tính tham chiếu cho người cao 1,75–1,78 m ngồi đúng tư thế và luôn là "mốc ban đầu". Hãy ra bãi đất trống kiểm chứng bằng chai nhựa rỗng hoặc cọc mềm trước khi áp dụng ngoài phố.',
    MX + 14,
    562,
    { width: CW - 28, lineGap: 3 }
  );

  doc.font('R').fontSize(9.5).fillColor(C.subtle).text(metaLine, MX, PAGE_H - 60, {
    width: CW,
    lineBreak: false,
  });
}

function drawModuleDivider(doc: PDFDoc, mod: MasteryModuleMeta) {
  doc.addPage();
  doc.rect(0, 0, PAGE_W, 194).fill(C.navy);
  doc.rect(0, 191, PAGE_W, 5).fill('#D95F02');
  doc.font('B').fontSize(11.5).fillColor('#FDBA74').text(`CHUYÊN ĐỀ ${mod.code}`, MX, 46, { lineBreak: false });
  doc.font('B').fontSize(20).fillColor('#FFFFFF').text(safePdf(mod.title), MX, 68, { width: CW, lineGap: 3 });
  const subY = Math.max(122, doc.y + 8);
  doc.font('R').fontSize(10.2).fillColor('#CBD5E1').text(safePdf(mod.subtitle), MX, subY, { width: CW, lineGap: 2 });

  let y = 214;
  doc.roundedRect(MX, y, CW, 52, 6).fillAndStroke(C.safetyBg, C.safetyBorder);
  doc.font('B').fontSize(8.2).fillColor(C.safety).text('QUY TẮC NHỚ NHANH', MX + 12, y + 9, { lineBreak: false });
  doc.font('B').fontSize(10.5).fillColor(C.navy).text(safePdf(mod.goldenRule), MX + 12, y + 23, { width: CW - 24, lineGap: 2 });
  y += 68;

  // Nội dung đặc thù mở đầu từng chuyên đề
  if (mod.id === 'K2') {
    doc.font('B').fontSize(11.5).fillColor(C.navy).text('8 câu hỏi cốt lõi về phanh, côn và ABS', MX, y, { lineBreak: false });
    y += 18;
    BRAKING_CORE_QAS.forEach((qa) => {
      const qH = doc.font('B').fontSize(8.5).heightOfString(safePdf(qa.question), { width: CW - 20 });
      const aH = doc.font('B').fontSize(8.1).heightOfString(safePdf(qa.shortAnswer), { width: CW - 20 });
      const tH = doc.font('I').fontSize(7.5).heightOfString(safePdf(`Hay vướng: ${qa.commonTrap}`), { width: CW - 20 });
      const boxH = Math.max(46, qH + aH + tH + 16);
      if (y + boxH > MAX_Y) return;
      doc.roundedRect(MX, y, CW, boxH, 5).fillAndStroke('#FFFFFF', C.border);
      let iy = y + 6;
      doc.font('B').fontSize(8.5).fillColor(C.navy).text(safePdf(qa.question), MX + 10, iy, { width: CW - 20 });
      iy += qH + 2;
      doc.font('B').fontSize(8.1).fillColor(C.pass).text(safePdf(qa.shortAnswer), MX + 10, iy, { width: CW - 20 });
      iy += aH + 2;
      doc.font('I').fontSize(7.5).fillColor(C.danger).text(safePdf(`Hay vướng: ${qa.commonTrap}`), MX + 10, iy, { width: CW - 20 });
      y += boxH + 5;
    });
  } else if (mod.id === 'K5') {
    doc.font('B').fontSize(11.5).fillColor(C.navy).text('So sánh 11 phương pháp căn xe Toyota Vios 2014–2018', MX, y, { lineBreak: false });
    y += 17;
    VIOS_11_ALIGNMENT_METHODS.forEach((m) => {
      const h1 = doc.font('B').fontSize(8).heightOfString(safePdf(`${m.name} [${m.reliability}]`), { width: CW - 16 });
      const h2 = doc.font('R').fontSize(7.3).heightOfString(safePdf(`Mốc đầu: ${m.initialCue}`), { width: CW - 16 });
      const h3 = doc.font('R').fontSize(7.2).heightOfString(safePdf(`Giới hạn: ${m.blindSpotOrLimit}`), { width: CW - 16 });
      const boxH = Math.max(36, h1 + h2 + h3 + 11);
      if (y + boxH > MAX_Y) return;
      doc.roundedRect(MX, y, CW, boxH, 4).fillAndStroke('#FFFFFF', C.border);
      let iy = y + 4;
      doc.font('B').fontSize(8).fillColor(C.navy).text(safePdf(`${m.name} [${m.reliability}]`), MX + 8, iy, { width: CW - 16 });
      iy += h1 + 1.5;
      doc.font('R').fontSize(7.3).fillColor(C.muted).text(safePdf(`Mốc đầu: ${m.initialCue}`), MX + 8, iy, { width: CW - 16 });
      iy += h2 + 1.5;
      doc.font('R').fontSize(7.2).fillColor(C.danger).text(safePdf(`Giới hạn: ${m.blindSpotOrLimit}`), MX + 8, iy, { width: CW - 16 });
      y += boxH + 3.5;
    });
  } else {
    doc.font('B').fontSize(11).fillColor(C.navy).text(`Danh mục ${mod.lessonCount} bài trong chuyên đề ${mod.code}`, MX, y, { lineBreak: false });
    y += 20;
    const lessons = MASTERY_LESSONS_BY_MODULE[mod.id];
    lessons.forEach((l) => {
      doc.font('B').fontSize(8.8).fillColor(C.guide).text(l.id, MX, y, { width: 42, lineBreak: false });
      doc.font('R').fontSize(8.8).fillColor(C.text).text(safePdf(l.title), MX + 44, y, { width: CW - 150, lineBreak: false, ellipsis: true });
      doc.font('I').fontSize(7.8).fillColor(C.subtle).text(l.evidenceBasis, MX + CW - 102, y, { width: 102, align: 'right', lineBreak: false });
      y += 18.5;
    });
  }
}

function drawLessonPage(doc: PDFDoc, lesson: MasteryLesson) {
  doc.addPage();
  let y = 42;

  // Nhãn mã bài + căn cứ pháp lý
  const metaLine = [lesson.id, lesson.evidenceBasis, lesson.legalSource].filter(Boolean).join('  ·  ');
  doc.font('B').fontSize(8.2).fillColor(C.guide).text(safePdf(metaLine), MX, y, { width: CW, lineBreak: false });
  y += 13;

  // Tiêu đề bài
  doc.font('B').fontSize(15.5).fillColor(C.navy).text(safePdf(lesson.title), MX, y, { width: CW, lineGap: 1.5 });
  y = doc.y + 5;

  // Bối cảnh
  doc.font('R').fontSize(8.8).fillColor(C.muted).text(safePdf(lesson.context), MX, y, { width: CW, lineGap: 1.5 });
  y = doc.y + 7;

  // Hình minh họa chính
  if (lesson.visuals.length > 0) {
    const vH = lesson.visuals[0].kind === 'compare' || lesson.visuals[0].kind === 'step-strip' ? 86 : 124;
    drawMasteryKVisualPdf(doc, lesson.visuals[0], MX, y, CW, vH);
    y += vH + 7;
  }

  // Lỗi người mới thường gặp (tự động giãn chiều cao, không cắt chữ)
  if (lesson.beginnerProblem) {
    const probH = doc.font('R').fontSize(8).heightOfString(safePdf(lesson.beginnerProblem), { width: CW - 20 });
    const probBoxH = probH + 19;
    doc.roundedRect(MX, y, CW, probBoxH, 4).fillAndStroke(C.bg, C.border);
    doc.font('B').fontSize(7.2).fillColor(C.subtle).text('NGƯỜI MỚI HAY GẶP CHUYỆN GÌ?', MX + 10, y + 5, { lineBreak: false });
    doc.font('R').fontSize(8).fillColor(C.text).text(safePdf(lesson.beginnerProblem), MX + 10, y + 14.5, { width: CW - 20 });
    y += probBoxH + 6;
  }

  // Khối Quan sát / Chân bàn đạp / Số / Vô lăng (tự động giãn từng hàng)
  const controls = [
    lesson.observation ? ['Mắt quan sát', lesson.observation] : null,
    lesson.pedals ? ['Chân ga · phanh · côn', lesson.pedals] : null,
    lesson.gearUsage ? ['Sử dụng số', lesson.gearUsage] : null,
    lesson.steering ? ['Vô lăng', lesson.steering] : null,
  ].filter(Boolean) as [string, string][];

  const colW = (CW - 8) / 2;
  for (let i = 0; i < controls.length; i += 2) {
    const rowItems = controls.slice(i, i + 2);
    const heights = rowItems.map((it) =>
      doc.font('R').fontSize(7.5).heightOfString(safePdf(it[1]), { width: colW - 16, lineGap: 1 })
    );
    const boxH = Math.max(...heights) + 20;
    rowItems.forEach((it, j) => {
      const cx = MX + j * (colW + 8);
      doc.roundedRect(cx, y, colW, boxH, 4).fillAndStroke('#FFFFFF', C.border);
      doc.font('B').fontSize(6.9).fillColor(C.guide).text(it[0].toUpperCase(), cx + 8, y + 5, { lineBreak: false });
      doc.font('R').fontSize(7.5).fillColor(C.text).text(safePdf(it[1]), cx + 8, y + 14.5, { width: colW - 16, lineGap: 1 });
    });
    y += boxH + 5;
  }

  // Bảng 9 câu hỏi nhanh cho riêng K1
  if (lesson.corner9 && y < MAX_Y - 190) {
    doc.font('B').fontSize(8.2).fillColor(C.navy).text('9 câu hỏi vào cua nhanh', MX, y + 1, { lineBreak: false });
    y += 12.5;
    const q9: [string, string][] = [
      ['1. Mắt nhìn đâu', lesson.corner9.lookWhere],
      ['2. Giảm ga khi nào', lesson.corner9.releaseGasWhen],
      ['3. Phanh không', lesson.corner9.needBrake],
      ['4. Số nào', lesson.corner9.whichGear],
      ['5. Bắt đầu lái', lesson.corner9.startSteerWhen],
      ['6. Nhanh/chậm', lesson.corner9.steerSpeed],
      ['7. Trả lái', lesson.corner9.unwindWhen],
      ['8. Tăng ga lại', lesson.corner9.reapplyGasWhen],
      ['9. Lỗi hay gặp', lesson.corner9.beginnerMistakes],
    ];
    q9.forEach(([q, a]) => {
      const ah = doc.font('R').fontSize(7.3).heightOfString(safePdf(a), { width: CW - 94 });
      doc.font('B').fontSize(7.3).fillColor(C.navy).text(q + ':', MX + 2, y, { width: 88, lineBreak: false });
      doc.font('R').fontSize(7.3).fillColor(C.muted).text(safePdf(a), MX + 92, y, { width: CW - 94 });
      y += Math.max(10.5, ah + 2.2);
    });
    y += 5;
  }

  // Các bước thao tác
  doc.font('B').fontSize(9).fillColor(C.navy).text('Thứ tự thao tác từng bước', MX, y, { lineBreak: false });
  y += 13;
  lesson.steps.forEach((step, idx) => {
    if (y > MAX_Y - 108) return;
    doc.circle(MX + 7, y + 4.5, 5.8).fill(C.navy);
    doc.font('B').fontSize(6.8).fillColor('#FFFFFF').text(String(idx + 1), MX + 1, y + 1.5, { width: 12, align: 'center', lineBreak: false });
    doc.font('R').fontSize(8).fillColor(C.text).text(safePdf(step), MX + 20, y, { width: CW - 20, lineGap: 1.2 });
    y = doc.y + 3.2;
  });
  y += 4;

  // Tại sao + Dấu hiệu đúng (tự động giãn)
  const whyTxtH = doc.font('R').fontSize(7.4).heightOfString(safePdf(lesson.whyItMatters), { width: colW - 16, lineGap: 1 });
  const signTxtH = doc.font('R').fontSize(7.4).heightOfString(safePdf(lesson.rightSigns), { width: colW - 16, lineGap: 1 });
  const whyBoxH = Math.max(whyTxtH, signTxtH) + 20;
  if (y + whyBoxH < MAX_Y - 62) {
    doc.roundedRect(MX, y, colW, whyBoxH, 4).fillAndStroke(C.guideBg, C.guideBorder);
    doc.font('B').fontSize(7).fillColor(C.guide).text('TẠI SAO PHẢI LÀM VẬY?', MX + 8, y + 5, { lineBreak: false });
    doc.font('R').fontSize(7.4).fillColor(C.navy).text(safePdf(lesson.whyItMatters), MX + 8, y + 14.5, { width: colW - 16, lineGap: 1 });

    doc.roundedRect(MX + colW + 8, y, colW, whyBoxH, 4).fillAndStroke(C.passBg, C.passBorder);
    doc.font('B').fontSize(7).fillColor(C.pass).text('DẤU HIỆU LÀM ĐÚNG', MX + colW + 16, y + 5, { lineBreak: false });
    doc.font('R').fontSize(7.4).fillColor('#065F46').text(safePdf(lesson.rightSigns), MX + colW + 16, y + 14.5, { width: colW - 16, lineGap: 1 });
    y += whyBoxH + 5;
  }

  // Lời thầy nhắc (tự động giãn)
  const tipH = doc.font('I').fontSize(8).heightOfString(safePdf(`“${lesson.teacherTip}”`), { width: CW - 20, lineGap: 1 });
  const tipBoxH = tipH + 19;
  if (y + tipBoxH < MAX_Y - 26) {
    doc.roundedRect(MX, y, CW, tipBoxH, 4).fillAndStroke(C.safetyBg, C.safetyBorder);
    doc.font('B').fontSize(7).fillColor(C.safety).text('LỜI THẦY NHẮC', MX + 10, y + 5, { lineBreak: false });
    doc.font('I').fontSize(8).fillColor('#78350F').text(safePdf(`“${lesson.teacherTip}”`), MX + 10, y + 14.5, { width: CW - 20, lineGap: 1 });
    y += tipBoxH + 5;
  }

  // Lưu ý an toàn (tự động giãn)
  const safeH = doc.font('R').fontSize(7.4).heightOfString(safePdf(`Lưu ý an toàn: ${lesson.safetyNote}`), { width: CW - 16 });
  const safeBoxH = safeH + 12;
  if (y + safeBoxH <= MAX_Y) {
    doc.roundedRect(MX, y, CW, safeBoxH, 4).fillAndStroke(C.dangerBg, C.dangerBorder);
    doc.font('R').fontSize(7.4).fillColor(C.danger).text(
      safePdf(`Lưu ý an toàn: ${lesson.safetyNote}`),
      MX + 8,
      y + 6,
      { width: CW - 16 }
    );
  }
}

function drawAuditAppendixPage(doc: PDFDoc) {
  const report = MASTERY_AUDIT_REPORT;
  doc.addPage();
  let y = 48;
  doc.font('B').fontSize(16).fillColor(C.navy).text('Phụ lục — Kiểm toán chống trùng lặp 6 tiêu chí', MX, y, { lineBreak: false });
  y += 26;
  doc.font('R').fontSize(9.5).fillColor(C.muted).text(
    `Ngày chạy: ${report.generatedAt} · Tài liệu gốc giữ nguyên: ${report.originalCounts.totalOriginal} mục (${report.originalCounts.manualAH} bài A–H, ${report.originalCounts.realWorld} tình huống thực tế, ${report.originalCounts.handbook120} bài cẩm nang). Kiểm định ảnh gốc: ${report.originalImageAuditPassed ? 'Đạt chuẩn' : 'Cần kiểm'}.`,
    MX,
    y,
    { width: CW, lineGap: 3 }
  );
  y = doc.y + 14;

  // Bảng phân loại
  doc.font('B').fontSize(10.5).fillColor(C.navy).text('Kết quả phân loại 104 bài K1–K6', MX, y, { lineBreak: false });
  y += 16;
  Object.entries(report.classificationSummary).forEach(([k, v]) => {
    doc.roundedRect(MX, y, CW, 22, 3).fillAndStroke('#FFFFFF', C.border);
    doc.font('R').fontSize(9).fillColor(C.text).text(k, MX + 10, y + 6, { lineBreak: false });
    doc.font('B').fontSize(9.5).fillColor(C.guide).text(String(v), PAGE_W - MX - 50, y + 6, { width: 40, align: 'right', lineBreak: false });
    y += 26;
  });

  y += 10;
  doc.font('B').fontSize(10.5).fillColor(C.navy).text('Các lỗ hổng lớn đã được bổ sung', MX, y, { lineBreak: false });
  y += 16;
  report.filledGaps.forEach((g) => {
    doc.font('R').fontSize(9).fillColor(C.text).text(`•  ${g}`, MX + 4, y, { width: CW - 8, lineGap: 2 });
    y = doc.y + 6;
  });
}

async function writePdf(doc: PDFDoc, outFile: string, headerText: string): Promise<void> {
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    if (i > 0) drawChrome(doc, headerText, i + 1, range.count);
  }
  await new Promise<void>((resolve, reject) => {
    const stream = fs.createWriteStream(outFile);
    stream.on('finish', resolve);
    stream.on('error', reject);
    doc.pipe(stream);
    doc.end();
  });
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // 1. Xuất 6 file PDF riêng theo từng chuyên đề K1–K6
  for (const mod of MASTERY_MODULES) {
    const doc = createDoc();
    drawCoverPage(
      doc,
      `${mod.code} — ${mod.title}`,
      mod.subtitle,
      `Tổng số ${mod.lessonCount} bài · Định dạng in A4 sắc nét`,
      mod.goldenRule
    );
    drawModuleDivider(doc, mod);
    for (const lesson of MASTERY_LESSONS_BY_MODULE[mod.id]) {
      drawLessonPage(doc, lesson);
    }
    const outPath = path.join(OUTPUT_DIR, mod.pdfFilename);
    await writePdf(doc, outPath, `Chuyên đề ${mod.code} — ${mod.shortTitle}`);
    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`✓ ${mod.pdfFilename} (${kb} KB)`);
  }

  // 2. Xuất 1 file PDF tổng hợp toàn bộ K1–K6
  const full = createDoc();
  drawCoverPage(
    full,
    'Bộ 6 chuyên đề nâng cao K1–K6 (104 bài)',
    'Đánh lái & vào cua · Phanh & ABS · Số sàn · Lái êm · Căn xe Toyota Vios 2014–2018 · Tình huống VN bổ sung',
    'Tổng cộng 104 bài + Bảng 8 câu hỏi phanh/ABS + Bảng 11 phương pháp căn Vios + Phụ lục kiểm toán trùng lặp',
    'Chậm trước khi đánh lái — nghe máy chọn số — nhìn xa giữ cự ly — hiểu đúng mốc kính lái.'
  );
  for (const mod of MASTERY_MODULES) {
    drawModuleDivider(full, mod);
    for (const lesson of MASTERY_LESSONS_BY_MODULE[mod.id]) {
      drawLessonPage(full, lesson);
    }
  }
  drawAuditAppendixPage(full);

  const combinedPath = path.join(OUTPUT_DIR, 'cam-nang-chuyen-de-k1-k6.pdf');
  await writePdf(full, combinedPath, 'Cẩm nang học lái xe số sàn — Chuyên đề K1–K6');
  const fullKb = Math.round(fs.statSync(combinedPath).size / 1024);
  console.log(`✓ cam-nang-chuyen-de-k1-k6.pdf (${fullKb} KB, ${ALL_MASTERY_LESSONS.length} lessons)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
