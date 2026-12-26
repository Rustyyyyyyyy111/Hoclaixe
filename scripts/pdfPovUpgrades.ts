import type { ManualDiagramId } from '../src/types/manual';
import type { PdfDiagramLayoutCtx } from './pdfDiagrams';
import { drawRealisticPovCabinPdf } from './pdfPovCabin';

const P = {
  navy: '#0F2942',
  navyLight: '#1E3A5F',
  dash: '#172536',
  road: '#334155',
  roadLight: '#475569',
  curb: '#CBD5E1',
  grass: '#DCFCE7',
  safe: '#047857',
  safeBg: '#ECFDF5',
  safeBorder: '#6EE7B7',
  danger: '#B91C1C',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FCA5A5',
  sight: '#FACC15',
  sightDark: '#CA8A04',
  safety: '#C2410C',
  safetyBg: '#FFF7ED',
  safetyBorder: '#FDBA74',
  guide: '#0369A1',
  guideBg: '#F0F9FF',
  guideBorder: '#7DD3FC',
  text: '#0F172A',
  muted: '#334155',
  subtle: '#64748B',
  border: '#CBD5E1',
  lightBg: '#F8FAFC',
  white: '#FFFFFF',
  sky: '#DBEAFE',
} as const;

type DrawFn = (x: number, y: number, w: number, h: number) => void;

interface PovShellOpts {
  sky?: string;
  road?: string;
  horizonRatio?: number;
  showLeftMirror?: boolean;
  showRightMirror?: boolean;
  showRoadLines?: boolean;
  wheelAngleDeg?: number;
  leftMirrorScene?: DrawFn;
  rightMirrorScene?: DrawFn;
}

/* ==================== HỖ TRỢ ĐỔ BÓNG & XE THỰC TẾ ==================== */

function drawContactShadow(doc: PDFKit.PDFDocument, cx: number, cy: number, rx: number, ry: number, opacity = 0.28) {
  doc.save();
  doc.fillOpacity(opacity);
  doc.ellipse(cx, cy, rx, ry).fill('#0F172A');
  doc.restore();
}

function drawPovSedanPdf(
  doc: PDFKit.PDFDocument,
  cx: number,
  groundY: number,
  scale = 1,
  body = '#64748B',
  brakeLit = false,
  headlights = false,
) {
  const s = scale;
  drawContactShadow(doc, cx, groundY + 1 * s, 21 * s, 3.8 * s, 0.34);
  doc.save();
  // Lốp xe chạm đất
  doc.roundedRect(cx - 17.5 * s, groundY - 5 * s, 6.5 * s, 5.5 * s, 1.2 * s).fill('#0F172A');
  doc.roundedRect(cx + 11 * s, groundY - 5 * s, 6.5 * s, 5.5 * s, 1.2 * s).fill('#0F172A');
  // Thân dưới
  doc.roundedRect(cx - 19 * s, groundY - 19 * s, 38 * s, 14.5 * s, 3 * s).fillAndStroke(body, '#0F172A');
  // Cabin trên
  doc
    .polygon(
      [cx - 14 * s, groundY - 19 * s],
      [cx - 9.5 * s, groundY - 29 * s],
      [cx + 9.5 * s, groundY - 29 * s],
      [cx + 14 * s, groundY - 19 * s],
    )
    .fillAndStroke(body, '#0F172A');
  // Kính hậu
  doc
    .polygon(
      [cx - 11.2 * s, groundY - 19.5 * s],
      [cx - 7.8 * s, groundY - 27 * s],
      [cx + 7.8 * s, groundY - 27 * s],
      [cx + 11.2 * s, groundY - 19.5 * s],
    )
    .fill('#93C5FD');
  // Đèn
  const lampCol = headlights ? '#FEF08A' : brakeLit ? '#EF4444' : '#FCA5A5';
  doc.roundedRect(cx - 17.5 * s, groundY - 15 * s, 6.5 * s, 3.5 * s, 1 * s).fill(lampCol);
  doc.roundedRect(cx + 11 * s, groundY - 15 * s, 6.5 * s, 3.5 * s, 1 * s).fill(lampCol);
  // Biển số
  doc.rect(cx - 5.5 * s, groundY - 12 * s, 11 * s, 4 * s).fill('#F8FAFC');
  doc.restore();
}

function drawPovMotorbikePdf(
  doc: PDFKit.PDFDocument,
  cx: number,
  groundY: number,
  scale = 1,
  jacket = '#D95F02',
) {
  const s = scale;
  drawContactShadow(doc, cx, groundY + 1 * s, 9.5 * s, 2.8 * s, 0.34);
  doc.save();
  doc.roundedRect(cx - 2.3 * s, groundY - 7 * s, 4.6 * s, 7.5 * s, 1.5 * s).fill('#0F172A');
  doc.roundedRect(cx - 5.5 * s, groundY - 15 * s, 11 * s, 9 * s, 3 * s).fill('#334155');
  doc.roundedRect(cx - 6.8 * s, groundY - 24 * s, 13.6 * s, 10.5 * s, 3.5 * s).fill(jacket);
  doc.circle(cx, groundY - 28 * s, 4.6 * s).fill('#E2E8F0');
  doc.restore();
}

function drawPovBottlePdf(doc: PDFKit.PDFDocument, cx: number, groundY: number, scale = 1, color = '#0EA5E9') {
  const s = scale;
  drawContactShadow(doc, cx, groundY + 0.8 * s, 5.2 * s, 1.8 * s, 0.32);
  doc.save();
  doc.roundedRect(cx - 3.6 * s, groundY - 12 * s, 7.2 * s, 12 * s, 1.6 * s).fillAndStroke(color, P.navy);
  doc.rect(cx - 1.8 * s, groundY - 14.5 * s, 3.6 * s, 2.8 * s).fill(P.danger);
  doc.restore();
}

function drawPovPotholePdf(doc: PDFKit.PDFDocument, cx: number, cy: number, rx = 16, ry = 5.2) {
  doc.save();
  doc.ellipse(cx, cy, rx, ry).fillAndStroke('#1E293B', '#64748B');
  doc.ellipse(cx, cy - 0.8, rx * 0.72, ry * 0.62).fill('#0F172A');
  doc.restore();
}

function drawTopDownCarPdf(
  doc: PDFKit.PDFDocument,
  cx: number,
  cy: number,
  w: number,
  h: number,
  fill: string,
  label: string,
  angleDeg = 0,
  wheelAngleDeg = 0,
) {
  const hw = w / 2;
  const hh = h / 2;
  doc.save();
  doc.translate(cx, cy);
  if (angleDeg !== 0) doc.rotate(angleDeg);

  // Đổ bóng gầm xe
  doc.fillOpacity(0.18);
  doc.roundedRect(-hw + 2, -hh + 2.5, w, h, 5.5).fill('#0F172A');
  doc.fillOpacity(1);

  // 2 bánh sau
  doc.roundedRect(-hw - 2.6, hh - 14, 4.4, 10, 1.1).fill('#0F172A');
  doc.roundedRect(hw - 1.8, hh - 14, 4.4, 10, 1.1).fill('#0F172A');

  // 2 bánh trước (xoay theo góc đánh lái)
  for (const bx of [-hw - 0.4, hw + 0.4]) {
    doc.save();
    doc.translate(bx, -hh + 11);
    if (wheelAngleDeg !== 0) doc.rotate(wheelAngleDeg);
    doc.roundedRect(-2.2, -5, 4.4, 10, 1.1).fill('#0F172A');
    doc.restore();
  }

  // 2 gương chiếu hậu (mốc rộng nhất thân sedan)
  doc.roundedRect(-hw - 5.2, -hh + 13.5, 5.5, 3.2, 1).fill(P.navy);
  doc.roundedRect(hw - 0.3, -hh + 13.5, 5.5, 3.2, 1).fill(P.navy);

  // Thân xe & kính
  doc.roundedRect(-hw, -hh, w, h, 5).fillAndStroke(fill, P.navy);
  doc.roundedRect(-hw + 3.5, -hh + 10.5, w - 7, 8, 2).fill('#BAE6FD');
  doc.roundedRect(-hw + 4.5, hh - 11.5, w - 9, 5.5, 1.5).fill('#BAE6FD');

  if (label) {
    doc
      .font('Bold')
      .fontSize(5.8)
      .fillColor(P.white)
      .text(label, -hw, -2.5, { width: w, align: 'center', lineBreak: false });
  }
  doc.restore();
}

function drawWheelTracksPdf(
  doc: PDFKit.PDFDocument,
  frontPts: Array<[number, number]>,
  rearPts: Array<[number, number]>,
) {
  if (frontPts.length >= 2) {
    doc.save();
    doc.lineWidth(2).strokeColor('#38BDF8').dash(4, { space: 3 });
    doc.moveTo(frontPts[0][0], frontPts[0][1]);
    for (let i = 1; i < frontPts.length; i++) doc.lineTo(frontPts[i][0], frontPts[i][1]);
    doc.stroke();
    doc.undash();
    doc.restore();
  }
  if (rearPts.length >= 2) {
    doc.save();
    doc.lineWidth(2.4).strokeColor(P.danger);
    doc.moveTo(rearPts[0][0], rearPts[0][1]);
    for (let i = 1; i < rearPts.length; i++) doc.lineTo(rearPts[i][0], rearPts[i][1]);
    doc.stroke();
    doc.restore();
  }
}

/* ==================== KHUNG POV GHẾ LÁI CHUẨN (0 CHỮ ĐÈ BÊN TRONG) ==================== */

function drawPovShellPdf(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  w: number,
  h: number,
  sceneFn: DrawFn,
  opts?: PovShellOpts,
) {
  drawRealisticPovCabinPdf(doc, x, y, w, h, sceneFn, opts);
}

/* ==================== THẺ SPLIT-VIEW CÓ CHÚ THÍCH NGOÀI KHUNG ==================== */

interface SplitCardOpts extends PovShellOpts {
  povCaption?: string;
  topCaption?: string;
  dependentNote?: string;
}

function drawSplitViewCard(
  doc: PDFKit.PDFDocument,
  ctx: PdfDiagramLayoutCtx,
  header: string,
  povTitle: string,
  topTitle: string,
  povFn: DrawFn,
  topFn: DrawFn,
  opts?: SplitCardOpts,
): number {
  const paneH = 122;
  const hasCapRow = Boolean(opts?.povCaption || opts?.topCaption);
  const capH = hasCapRow ? 22 : 4;
  const noteH = opts?.dependentNote ? 16 : 6;
  const cardH = 38 + paneH + capH + noteH;
  const startY = ctx.ensureSpace(cardH + 8);
  const { marginX: mx, contentW: cw, cleanText } = ctx;

  doc.roundedRect(mx, startY, cw, cardH, 6).fillAndStroke(P.white, P.border);
  doc.rect(mx, startY, cw, 20).fill(P.lightBg);
  doc.font('Bold').fontSize(9.2).fillColor(P.navy).text(cleanText(header), mx + 10, startY + 5, {
    width: cw - 20,
    lineBreak: false,
  });

  const gap = 10;
  const paneW = (cw - 20 - gap) / 2;
  const paneY = startY + 35;

  // Tiêu đề 2 khung ngoài ảnh
  doc.font('Bold').fontSize(7.6).fillColor(P.navy).text(cleanText(povTitle), mx + 10, startY + 23.5, {
    width: paneW,
    lineBreak: false,
  });
  doc.font('Bold').fontSize(7.6).fillColor(P.navy).text(cleanText(topTitle), mx + 10 + paneW + gap, startY + 23.5, {
    width: paneW,
    lineBreak: false,
  });

  // Khung TRÁI: POV
  drawPovShellPdf(doc, mx + 10, paneY, paneW, paneH, povFn, opts);

  // Khung PHẢI: Top-down
  const tx = mx + 10 + paneW + gap;
  doc.save();
  doc.roundedRect(tx, paneY, paneW, paneH, 4).clip();
  doc.rect(tx, paneY, paneW, paneH).fill('#F1F5F9');
  topFn(tx, paneY, paneW, paneH);
  doc.restore();
  doc.roundedRect(tx, paneY, paneW, paneH, 4).lineWidth(0.75).stroke(P.border);

  // Dải chú thích dưới từng khung (0 chữ đè lên POV)
  if (hasCapRow) {
    const cy = paneY + paneH + 4;
    if (opts?.povCaption) {
      doc.font('Regular').fontSize(7.1).fillColor(P.muted).text(cleanText(opts.povCaption), mx + 10, cy, {
        width: paneW,
        lineGap: 1.2,
      });
    }
    if (opts?.topCaption) {
      doc.font('Regular').fontSize(7.1).fillColor(P.muted).text(cleanText(opts.topCaption), tx, cy, {
        width: paneW,
        lineGap: 1.2,
      });
    }
  }

  if (opts?.dependentNote) {
    doc
      .font('Italic')
      .fontSize(7.3)
      .fillColor(P.safety)
      .text(`* ${cleanText(opts.dependentNote)}`, mx + 10, paneY + paneH + capH, {
        width: cw - 20,
        lineBreak: false,
      });
  }

  return startY + cardH + 7;
}

function drawBannerPdf(doc: PDFKit.PDFDocument, ctx: PdfDiagramLayoutCtx, text: string): number {
  const { marginX: mx, contentW: cw, cleanText } = ctx;
  const y = ctx.ensureSpace(26);
  doc.roundedRect(mx, y, cw, 20, 4).fill(P.navy);
  doc.font('Bold').fontSize(9.2).fillColor(P.white).text(cleanText(text), mx + 10, y + 5, {
    width: cw - 20,
    lineBreak: false,
  });
  return y + 25;
}

function drawMultiFramePdf(
  doc: PDFKit.PDFDocument,
  ctx: PdfDiagramLayoutCtx,
  bannerTitle: string,
  frames: Array<{
    header: string;
    povTitle: string;
    topTitle: string;
    povFn: DrawFn;
    topFn: DrawFn;
    opts?: SplitCardOpts;
  }>,
): number {
  let y = drawBannerPdf(doc, ctx, bannerTitle);
  for (const fr of frames) {
    y = drawSplitViewCard(doc, ctx, fr.header, fr.povTitle, fr.topTitle, fr.povFn, fr.topFn, fr.opts);
  }
  return y;
}

/* ==================== RENDER CHÍNH: 10 B–D CORE (34 KHUNG) + 7 E–H POV ==================== */

export function drawPovUpgradesPdf(
  doc: PDFKit.PDFDocument,
  id: ManualDiagramId,
  ctx: PdfDiagramLayoutCtx,
): number | null {
  switch (id) {
    /* -------------------- B-10: Đề-pa bám đuôi & hầm chung cư (5 khung) -------------------- */
    case 'hill-start-engine-brake':
      return drawMultiFramePdf(
        doc,
        ctx,
        'B-10 · Đề-pa ngang dốc (xe sau bám đuôi) & hầm chung cư cua gắt (5 khung)',
        [
          {
            header: 'Khung 1/5 · Dừng ngang dốc, bị xe sau bám sát đuôi',
            povTitle: 'Ghế lái nhìn dốc lên',
            topTitle: 'Từ trên xuống · Phanh tay giữ xe',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.25, y + h * 0.24], [x + w * 0.75, y + h * 0.24], [x + w * 0.9, y + h * 0.65], [x + w * 0.1, y + h * 0.65]).fill(P.roadLight);
              drawPovSedanPdf(doc, x + w * 0.5, y + h * 0.43, 0.72, '#0369A1', true);
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 28, y + 4, w - 56, h - 8).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 36, 22, 42, P.guide, 'BẠN');
              drawTopDownCarPdf(doc, x + w * 0.5, y + 89, 22, 38, P.danger, 'SAU');
              doc.lineWidth(2).strokeColor(P.danger).dash(3, { space: 2 });
              doc.moveTo(x + w * 0.5, y + 58).lineTo(x + w * 0.5, y + 69).stroke();
              doc.undash();
            },
            opts: {
              showRoadLines: false,
              povCaption: 'Giữ chắc phanh tay, vào số 1. Không nhìn gương quá lâu gây cuống.',
              topCaption: 'Xe sau dí sát -> cấm bỏ phanh tay trước khi côn bắt.',
              leftMirrorScene: (mx, my, mw, mh) => {
                drawPovSedanPdf(doc, mx + mw * 0.36, my + mh * 0.88, 0.26, '#DC2626', false, true);
              },
            },
          },
          {
            header: 'Khung 2/5 · Tìm điểm bắt côn & mớm ga (chống trôi)',
            povTitle: 'Chuẩn bị nhả phanh tay',
            topTitle: 'Từ trên xuống · Lực bám giữ dốc',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.25, y + h * 0.24], [x + w * 0.75, y + h * 0.24], [x + w * 0.9, y + h * 0.65], [x + w * 0.1, y + h * 0.65]).fill(P.roadLight);
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5, y + h * 0.58).lineTo(x + w * 0.5, y + h * 0.35).stroke();
              doc.undash();
              drawPovSedanPdf(doc, x + w * 0.5, y + h * 0.42, 0.68, '#0369A1', true);
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 28, y + 4, w - 56, h - 8).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 40, 22, 42, P.safe, 'GIỮ');
              doc.lineWidth(2.6).strokeColor('#34D399');
              doc.moveTo(x + w * 0.5, y + 20).lineTo(x + w * 0.5, y + 8).stroke();
              doc.polygon([x + w * 0.5, y + 4], [x + w * 0.5 - 4.5, y + 11], [x + w * 0.5 + 4.5, y + 11]).fill('#34D399');
              drawTopDownCarPdf(doc, x + w * 0.5, y + 92, 22, 36, P.subtle, 'SAU');
            },
            opts: {
              showRoadLines: false,
              povCaption: 'Nhả côn từ từ tới khi rung nhẹ, thêm ga nhẹ giữ đầu xe hơi nhấc.',
              topCaption: 'Côn đã bắt giữ tải -> sẵn sàng hạ phanh tay êm.',
              dependentNote: 'Điểm bắt côn và vòng tua đề-pa phụ thuộc từng xe (đặc biệt xe máy nhỏ / chở đủ người).',
            },
          },
          {
            header: 'Khung 3/5 · Hạ phanh tay dứt khoát & bò lên đỉnh dốc',
            povTitle: 'Vượt dốc êm',
            topTitle: 'Từ trên xuống · Thoát xa xe sau',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.28, y + h * 0.28], [x + w * 0.72, y + h * 0.28], [x + w * 0.9, y + h * 0.65], [x + w * 0.1, y + h * 0.65]).fill(P.roadLight);
              doc.lineWidth(2.4).strokeColor('#34D399');
              doc.moveTo(x + w * 0.5, y + h * 0.6).lineTo(x + w * 0.5, y + h * 0.34).stroke();
              drawPovSedanPdf(doc, x + w * 0.5, y + h * 0.41, 0.58, '#0369A1', false);
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 28, y + 4, w - 56, h - 8).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 30, 22, 42, P.safe, 'LÊN');
              drawTopDownCarPdf(doc, x + w * 0.5, y + 96, 22, 34, P.subtle, 'SAU');
              doc.lineWidth(2).strokeColor(P.safe).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5, y + 54).lineTo(x + w * 0.5, y + 76).stroke();
              doc.undash();
            },
            opts: {
              showRoadLines: false,
              povCaption: 'Giữ nguyên chân côn-ga vài nhịp đầu, xe lăn lên mới nhả hết côn.',
              topCaption: 'Khoảng cách xe sau mở rộng an toàn, 0 cm trôi lùi.',
            },
          },
          {
            header: 'Khung 4/5 · Xuống dốc / hầm chung cư hẹp: số thấp & rà phanh nhịp',
            povTitle: 'Cửa hầm có vạch giảm tốc',
            topTitle: 'Từ trên xuống · Theo Điều 17 Luật 36/2024',
            povFn: (x, y, w, h) => {
              doc.rect(x, y, w, h * 0.65).fill('#334155');
              doc.polygon([x + 14, y + h * 0.25], [x + w - 14, y + h * 0.25], [x + w - 6, y + h * 0.65], [x + 6, y + h * 0.65]).fill('#475569');
              // Tường sọc vàng-đen hai bên hầm
              doc.rect(x + 14, y + h * 0.25, 10, h * 0.4).fill('#EAB308');
              doc.rect(x + w - 24, y + h * 0.25, 10, h * 0.4).fill('#EAB308');
              for (let i = 0; i < 3; i++) {
                const ry = y + h * (0.43 + i * 0.065);
                doc.lineWidth(2).strokeColor('#FACC15').moveTo(x + 30, ry).lineTo(x + w - 30, ry).stroke();
              }
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 18, y + 4, w - 36, h - 8).fill('#E2E8F0');
              doc.rect(x + 32, y + 4, w - 64, h - 8).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 34, 22, 40, P.guide, 'XUỐNG');
              doc.font('Bold').fontSize(6.8).fillColor(P.danger).text('CẤM cắt côn / về N!', x + 4, y + 84, { width: w - 8, align: 'center', lineBreak: false });
              doc.font('Regular').fontSize(6.2).fillColor(P.navy).text('Số 1 hoặc 2 + nhấp phanh', x + 4, y + 96, { width: w - 8, align: 'center', lineBreak: false });
            },
            opts: {
              sky: '#1E293B',
              showRoadLines: false,
              povCaption: 'Cài số 1–2 trước khi vào dốc, nhả côn để động cơ ghìm tốc.',
              topCaption: 'Xuống dốc phải nhường xe đang lên (Điều 17 Luật 36/2024).',
            },
          },
          {
            header: 'Khung 5/5 · Cua gắt đáy hầm chung cư: mở rộng vòng ngoài',
            povTitle: 'Gương phải thấy cột góc trong',
            topTitle: 'Từ trên xuống · Tránh cắt cua trong quẹt cột',
            povFn: (x, y, w, h) => {
              doc.rect(x, y, w, h * 0.65).fill('#334155');
              doc.polygon([x + 18, y + h * 0.3], [x + w - 12, y + h * 0.3], [x + w - 2, y + h * 0.65], [x + 8, y + h * 0.65]).fill('#475569');
              doc.rect(x + w * 0.68, y + h * 0.25, 16, h * 0.38).fillAndStroke('#F59E0B', '#0F172A');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.36, y + h * 0.6).lineTo(x + w * 0.62, y + h * 0.36).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 10, y + 6, w - 20, h - 12).fill('#E2E8F0');
              doc.polygon([x + 18, y + 10], [x + 92, y + 10], [x + 92, y + 70], [x + w - 12, y + 70], [x + w - 12, y + h - 10], [x + 18, y + h - 10]).fill(P.road);
              // Cột góc trong nguy hiểm
              doc.rect(x + 92, y + 54, 18, 16).fill(P.danger);
              drawWheelTracksPdf(doc, [[x + 42, y + 26], [x + 56, y + 64], [x + 114, y + 90]], [[x + 42, y + 36], [x + 68, y + 74], [x + 116, y + 98]]);
              drawTopDownCarPdf(doc, x + 76, y + 74, 21, 38, P.guide, 'CUA', -48, 22);
            },
            opts: {
              sky: '#1E293B',
              showRoadLines: false,
              wheelAngleDeg: 32,
              povCaption: 'Đi chậm số 1, chờ vai/trụ B qua góc cột mới đánh lái phải.',
              topCaption: 'Đỏ = cột góc trong / vệt cắt cua bánh sau; xanh = cung bánh trước.',
              dependentNote: 'Mốc trụ B phụ thuộc chiều dài cơ sở từng xe (vd: Vios khác bán tải).',
            },
          },
        ],
      );

    /* -------------------- C-01: Tự hiệu chuẩn bằng chai nước (4 khung) -------------------- */
    case 'bottle-self-calibration':
      return drawMultiFramePdf(
        doc,
        ctx,
        'C-01 · Tự hiệu chuẩn bánh trái, bánh phải & mũi xe bằng chai nước (4 khung)',
        [
          {
            header: 'Khung 1/4 · Đặt 3 chai nước / cọc mềm trên sân vắng',
            povTitle: 'Thấy 3 mốc đặt trước xe',
            topTitle: 'Từ trên xuống · Bố trí đúng bề rộng xe',
            povFn: (x, y, w, h) => {
              drawPovBottlePdf(doc, x + w * 0.34, y + h * 0.56, 0.9, '#0284C7');
              drawPovBottlePdf(doc, x + w * 0.5, y + h * 0.45, 0.72, '#DC2626');
              drawPovBottlePdf(doc, x + w * 0.66, y + h * 0.56, 0.9, '#059669');
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 16, y + 6, w - 32, h - 12).fill('#E2E8F0');
              drawTopDownCarPdf(doc, x + w * 0.5, y + 84, 28, 46, P.navy, 'XE');
              doc.circle(x + w * 0.5 - 15, y + 34, 4.5).fill('#0284C7');
              doc.circle(x + w * 0.5, y + 18, 4.5).fill(P.danger);
              doc.circle(x + w * 0.5 + 15, y + 34, 4.5).fill(P.safe);
              doc.font('Bold').fontSize(6.5).fillColor(P.navy).text('B.TRÁI', x + w * 0.5 - 48, y + 31, { width: 30, align: 'right', lineBreak: false });
              doc.font('Bold').fontSize(6.5).fillColor(P.danger).text('MŨI', x + w * 0.5 - 14, y + 7, { width: 28, align: 'center', lineBreak: false });
              doc.font('Bold').fontSize(6.5).fillColor(P.safe).text('B.PHẢI', x + w * 0.5 + 22, y + 31, { width: 34, align: 'left', lineBreak: false });
            },
            opts: {
              povCaption: 'Chỉnh đúng ghế lái quen thuộc trước khi ghi nhớ bất kỳ mốc nào.',
              topCaption: 'Dùng chai nhựa nhẹ đổ ít nước để không làm trầy cản.',
            },
          },
          {
            header: 'Khung 2/4 · Hiệu chuẩn bánh trước TRÁI',
            povTitle: 'Tia ngắm qua chân kính trái',
            topTitle: 'Từ trên xuống · Bánh trái đi đúng tâm chai',
            povFn: (x, y, w, h) => {
              drawPovBottlePdf(doc, x + w * 0.34, y + h * 0.58, 0.95, '#0284C7');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.25, y + h * 0.65).lineTo(x + w * 0.34, y + h * 0.58).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 24, y + 4, w - 48, h - 8).fill(P.roadLight);
              doc.lineWidth(2.2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5 - 14, y + 10).lineTo(x + w * 0.5 - 14, y + h - 8).stroke();
              doc.undash();
              drawTopDownCarPdf(doc, x + w * 0.5, y + 66, 26, 46, P.navy, 'XE');
              doc.circle(x + w * 0.5 - 14, y + 26, 4.5).fill('#0284C7');
            },
            opts: {
              povCaption: 'Xuống xe kiểm tra ngay khi nghe tiếng chạm hoặc dừng ngang chai.',
              topCaption: 'Ghi nhớ điểm giao trên taplo / trụ cần gạt của riêng xe bạn.',
              dependentNote: 'Phụ thuộc chiều cao ghế lái & mẫu xe (vd: Vios khác hatchback).',
            },
          },
          {
            header: 'Khung 3/4 · Hiệu chuẩn bánh trước PHẢI',
            povTitle: 'Tia ngắm qua khoảng giữa-phải capo',
            topTitle: 'Từ trên xuống · Bánh phải sát chai',
            povFn: (x, y, w, h) => {
              drawPovBottlePdf(doc, x + w * 0.67, y + h * 0.58, 0.95, '#059669');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.54, y + h * 0.65).lineTo(x + w * 0.67, y + h * 0.58).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 24, y + 4, w - 48, h - 8).fill(P.roadLight);
              doc.lineWidth(2.2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5 + 14, y + 10).lineTo(x + w * 0.5 + 14, y + h - 8).stroke();
              doc.undash();
              drawTopDownCarPdf(doc, x + w * 0.5, y + 66, 26, 46, P.navy, 'XE');
              doc.circle(x + w * 0.5 + 14, y + 26, 4.5).fill(P.safe);
            },
            opts: {
              povCaption: 'Đa số sedan tay lái trái có mốc bánh phải gần giữa-phải kính lái.',
              topCaption: 'Luôn đối chiếu thêm bằng gương phải thật để quen cảm giác bề rộng.',
            },
          },
          {
            header: 'Khung 4/4 · Hiệu chuẩn khoảng dừng mũi xe',
            povTitle: 'Vừa khuất đáy chai dưới capo',
            topTitle: 'Từ trên xuống · Vùng mù trước cản trước',
            povFn: (x, y, w, h) => {
              doc.rect(x + w * 0.14, y + h * 0.56, w * 0.72, 2.5).fill('#FACC15');
              drawPovBottlePdf(doc, x + w * 0.5, y + h * 0.56, 0.9, '#DC2626');
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 24, y + 4, w - 48, h - 8).fill(P.roadLight);
              doc.fillOpacity(0.28);
              doc.rect(x + w * 0.5 - 24, y + 22, 48, 28).fill(P.danger);
              doc.fillOpacity(1);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 72, 26, 46, P.navy, 'XE');
              doc.circle(x + w * 0.5, y + 22, 4.5).fill(P.danger);
              doc.font('Bold').fontSize(6.5).fillColor('#FEE2E2').text('VÙNG KHUẤT', x + w * 0.5 - 24, y + 32, { width: 48, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Dừng lại ngay khi mép capo che mất đáy chai rồi xuống đo bằng bước chân.',
              topCaption: 'Vùng đỏ = phần mặt đường người lái không thể nhìn thấy.',
            },
          },
        ],
      );

    /* -------------------- C-02: Canh bánh trái, ổ gà, nắp cống, gờ (3 khung) -------------------- */
    case 'left-wheel-lane-split':
      return drawMultiFramePdf(
        doc,
        ctx,
        'C-02 · Canh bánh trái, tránh ổ gà, nắp cống & gờ giảm tốc (3 khung)',
        [
          {
            header: 'Khung 1/3 · Tránh ổ gà / hố sụt: cho lọt giữa 2 bánh hoặc lách êm',
            povTitle: 'Ổ gà nằm phía trước trái',
            topTitle: 'Từ trên xuống · Quỹ đạo né giữ 2 bánh an toàn',
            povFn: (x, y, w, h) => {
              drawPovPotholePdf(doc, x + w * 0.36, y + h * 0.54, 14, 4.5);
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.54, y + h * 0.64).lineTo(x + w * 0.52, y + h * 0.38).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 20, y + 4, w - 40, h - 8).fill(P.road);
              doc.lineWidth(1.5).strokeColor('#FACC15').dash(6, { space: 5 });
              doc.moveTo(x + 32, y + 6).lineTo(x + 32, y + h - 6).stroke();
              doc.undash();
              drawPovPotholePdf(doc, x + w * 0.44, y + 36, 10, 8);
              drawTopDownCarPdf(doc, x + w * 0.64, y + 72, 24, 44, P.guide, 'BẠN', 6, 4);
              doc.font('Bold').fontSize(6).fillColor('#FCA5A5').text('Ổ GÀ', x + w * 0.25, y + 32, { width: 28, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Quan sát từ xa, nhích nhẹ khi làn trống. Cấm giật lái gấp tránh ổ gà.',
              topCaption: 'Để ổ gà lọt giữa gầm chỉ khi thấp hơn khoảng sáng gầm xe.',
              dependentNote: 'Khoảng sáng gầm sedan thấp (vd: Vios ~133 mm) — đá/ổ sâu không nên kẹp gầm.',
            },
          },
          {
            header: 'Khung 2/3 · Nắp cống hở / sụt lún bên trái',
            povTitle: 'Né hẳn vệt bánh trái khỏi mép cống',
            topTitle: 'Từ trên xuống · Chừa lề an toàn bên trái',
            povFn: (x, y, w, h) => {
              doc.rect(x + w * 0.26, y + h * 0.5, 18, 6).fillAndStroke('#1E293B', '#EF4444');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.25, y + h * 0.65).lineTo(x + w * 0.31, y + h * 0.53).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 20, y + 4, w - 40, h - 8).fill(P.road);
              doc.rect(x + 30, y + 26, 16, 16).fillAndStroke('#0F172A', P.danger);
              doc.fillOpacity(0.28);
              doc.rect(x + 24, y + 18, 28, 32).fill(P.danger);
              doc.fillOpacity(1);
              drawTopDownCarPdf(doc, x + w * 0.64, y + 66, 24, 44, P.safe, 'BẠN');
            },
            opts: {
              povCaption: 'Tránh hẳn mép hố ga/nắp cống lỏng — dễ xé hông lốp hoặc gãy mâm.',
              topCaption: 'Kiểm tra gương phải trước khi dịch nhẹ sang phải.',
            },
          },
          {
            header: 'Khung 3/3 · Qua gờ giảm tốc: thẳng lái & giảm tốc trước gờ',
            povTitle: 'Vạch gờ giảm tốc vuông góc phía trước',
            topTitle: 'Từ trên xuống · Giảm tốc rồi nhả phanh trước gờ',
            povFn: (x, y, w, h) => {
              for (let i = 0; i < 6; i++) {
                doc.rect(x + w * (0.17 + i * 0.11), y + h * 0.5, w * 0.08, 7).fill(i % 2 === 0 ? '#FACC15' : '#334155');
              }
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 20, y + 4, w - 40, h - 8).fill(P.road);
              for (let i = 0; i < 6; i++) {
                doc.rect(x + 20 + i * ((w - 40) / 6), y + 40, (w - 40) / 6 - 1, 8).fill(i % 2 === 0 ? '#FACC15' : '#475569');
              }
              drawTopDownCarPdf(doc, x + w * 0.5, y + 80, 24, 44, P.safe, 'THẲNG');
              doc.font('Bold').fontSize(6.2).fillColor('#6EE7B7').text('Phanh trước gờ -> Nhả phanh khi lăn qua', x + 12, y + 18, { width: w - 24, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Phanh giảm tốc TRƯỚC gờ; lúc bánh chạm gờ thì nhả phanh cho giảm xóc êm.',
              topCaption: 'Cấm giữ cứng phanh hoặc đánh lái chéo mạnh khi leo gờ cao tốc độ nhanh.',
            },
          },
        ],
      );

    /* -------------------- C-03: Gương phải, hố ga & leo/xuống lề chéo (4 khung) -------------------- */
    case 'right-mirror-curb':
      return drawMultiFramePdf(
        doc,
        ctx,
        'C-03 · Gương phải Đúng vs Sai, hố ga & leo / xuống lề chéo (4 khung)',
        [
          {
            header: 'Khung 1/4 · Đọc ĐÚNG gương phải (so sánh Đúng vs Sai)',
            povTitle: 'Có gương phải đúng chiều thực tế',
            topTitle: 'So sánh bố cục gương phải ĐÚNG / SAI',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.72, y + h * 0.37], [x + w * 0.96, y + h * 0.37], [x + w * 0.98, y + h * 0.65], [x + w * 0.84, y + h * 0.65]).fill('#CBD5E1');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.56, y + h * 0.65).lineTo(x + w * 0.76, y + h * 0.45).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              // Hộp ĐÚNG
              doc.roundedRect(x + 8, y + 14, (w - 24) / 2, 74, 4).fillAndStroke(P.safeBg, P.safe);
              doc.font('Bold').fontSize(7.2).fillColor(P.safe).text('ĐÚNG (Gương phải)', x + 8, y + 20, { width: (w - 24) / 2, align: 'center', lineBreak: false });
              const rx = x + 16;
              doc.rect(rx, y + 34, (w - 40) / 2, 34).fill('#475569');
              doc.rect(rx, y + 34, 14, 34).fill(P.navy);
              doc.rect(rx + (w - 40) / 2 - 12, y + 34, 12, 34).fill('#CBD5E1');
              doc.font('Regular').fontSize(6.2).fillColor(P.safe).text('Thân xe TRÁI · Lề PHẢI', x + 8, y + 73, { width: (w - 24) / 2, align: 'center', lineBreak: false });

              // Hộp SAI
              const bx = x + 16 + (w - 24) / 2;
              doc.roundedRect(bx, y + 14, (w - 24) / 2, 74, 4).fillAndStroke(P.dangerBg, P.danger);
              doc.font('Bold').fontSize(7.2).fillColor(P.danger).text('SAI (Đảo gương trái!)', bx, y + 20, { width: (w - 24) / 2, align: 'center', lineBreak: false });
              const srx = bx + 8;
              doc.rect(srx, y + 34, (w - 40) / 2, 34).fill('#475569');
              doc.rect(srx, y + 34, 12, 34).fill('#CBD5E1');
              doc.rect(srx + (w - 40) / 2 - 14, y + 34, 14, 34).fill(P.navy);
              doc.font('Regular').fontSize(6.2).fillColor(P.danger).text('Lề TRÁI · Thân PHẢI', bx, y + 73, { width: (w - 24) / 2, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Mặt gương phải thật: thân xe nằm mép TRÁI, bó vỉa nằm mép PHẢI.',
              topCaption: 'Thay thế ảnh gương phải cũ bị đảo ngược trái/phải.',
              rightMirrorScene: (mx, my, mw, mh) => {
                doc.rect(mx + mw - 7, my + mh * 0.46, 7, mh * 0.54).fill('#CBD5E1');
              },
            },
          },
          {
            header: 'Khung 2/4 · Tránh hố ga / cống rãnh mép phải',
            povTitle: 'Gương phải thấy hố ga sát lề',
            topTitle: 'Từ trên xuống · Chừa biên phải >= 30 cm',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.72, y + h * 0.37], [x + w * 0.98, y + h * 0.37], [x + w * 0.98, y + h * 0.65], [x + w * 0.84, y + h * 0.65]).fill('#CBD5E1');
              doc.rect(x + w * 0.69, y + h * 0.52, 16, 6).fillAndStroke('#0F172A', P.danger);
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 20, y + 4, w - 58, h - 8).fill(P.road);
              doc.rect(x + w - 38, y + 4, 24, h - 8).fill('#CBD5E1');
              doc.rect(x + w - 52, y + 28, 13, 18).fillAndStroke('#0F172A', P.danger);
              drawTopDownCarPdf(doc, x + w * 0.42, y + 66, 24, 44, P.safe, 'BẠN');
            },
            opts: {
              povCaption: 'Canh bánh phải né miệng cống/rãnh hở sâu sát bó vỉa.',
              topCaption: 'Mép phải luôn chừa biên tối thiểu để không sụp bánh.',
            },
          },
          {
            header: 'Khung 3/4 · Leo lề cao: tiếp cận CHÉO ~30–45° (KHÔNG vuông góc)',
            povTitle: 'Bánh trước phải chạm lề trước',
            topTitle: 'Từ trên xuống · Góc chéo 30–45° an toàn',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.64, y + h * 0.42], [x + w, y + h * 0.42], [x + w, y + h * 0.65], [x + w * 0.54, y + h * 0.65]).fill('#CBD5E1');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.46, y + h * 0.64).lineTo(x + w * 0.72, y + h * 0.46).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 6, w - 64, h - 12).fill(P.road);
              doc.rect(x + w - 52, y + 6, 40, h - 12).fill('#CBD5E1');
              drawTopDownCarPdf(doc, x + w * 0.45, y + 64, 24, 44, P.safe, 'CHÉO', 34, 18);
              doc.font('Bold').fontSize(6.5).fillColor(P.safe).text('30–45° ĐÚNG', x + 12, y + 14, { width: 70, lineBreak: false });
            },
            opts: {
              wheelAngleDeg: 22,
              povCaption: 'Đi số 1 cực chậm, từng bánh lên một để tránh cạ gầm và rách hông lốp.',
              topCaption: 'Leo vuông góc gắt hoặc quá nhanh dễ dập mâm / cạ cản trước.',
              dependentNote: 'Lề cao >12 cm hoặc lề sắc nhọn: KHÔNG nên cố leo bằng sedan gầm thấp.',
            },
          },
          {
            header: 'Khung 4/4 · Xuống lề chéo chậm & rà phanh đều',
            povTitle: 'Nhìn dốc xuống mặt đường',
            topTitle: 'Từ trên xuống · Từng bánh lăn xuống êm',
            povFn: (x, y, w, h) => {
              doc.polygon([x + 0, y + h * 0.4], [x + w * 0.48, y + h * 0.4], [x + w * 0.34, y + h * 0.65], [x, y + h * 0.65]).fill('#CBD5E1');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.35, y + h * 0.63).lineTo(x + w * 0.62, y + h * 0.45).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 6, w - 64, h - 12).fill(P.road);
              doc.rect(x + w - 52, y + 6, 40, h - 12).fill('#CBD5E1');
              drawTopDownCarPdf(doc, x + w * 0.52, y + 60, 24, 44, P.guide, 'XUỐNG', -34, -18);
              doc.font('Bold').fontSize(6.5).fillColor(P.guide).text('CHÉO + RÀ PHANH', x + 12, y + 14, { width: 84, lineBreak: false });
            },
            opts: {
              wheelAngleDeg: -22,
              povCaption: 'Rà phanh đều, thả từng bánh xuống mặt đường không để gầm sập mạnh.',
              topCaption: 'Xuống thẳng vuông góc quá nhanh dễ cạ sập cản trước/đuôi ống xả.',
            },
          },
        ],
      );

    /* -------------------- C-06: Đường hẹp có xe đậu 2 bên (3 khung) -------------------- */
    case 'narrow-gate-mirror-rule':
      return drawMultiFramePdf(
        doc,
        ctx,
        'C-06 · Lách đường hẹp có xe đậu 2 bên: "qua gương là qua thân" (3 khung)',
        [
          {
            header: 'Khung 1/3 · Tiếp cận thẳng khe hẹp giữa 2 xe đỗ',
            povTitle: 'Căn giữa khe hẹp phía trước',
            topTitle: 'Từ trên xuống · Đưa xe thẳng trước khi lọt',
            povFn: (x, y, w, h) => {
              drawPovSedanPdf(doc, x + w * 0.22, y + h * 0.55, 0.8, '#64748B');
              drawPovSedanPdf(doc, x + w * 0.78, y + h * 0.55, 0.8, '#64748B');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.36).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 4, w - 24, h - 8).fill(P.roadLight);
              drawTopDownCarPdf(doc, x + 36, y + 38, 22, 42, '#64748B', 'ĐỖ');
              drawTopDownCarPdf(doc, x + w - 36, y + 38, 22, 42, '#64748B', 'ĐỖ');
              drawTopDownCarPdf(doc, x + w * 0.5, y + 86, 24, 42, P.safe, 'BẠN');
            },
            opts: {
              povCaption: 'Giảm tốc số 1, chỉnh thẳng xe từ sớm rồi mới tiến vào khe.',
              topCaption: 'Hai gương là điểm rộng nhất của sedan khi ĐI THẲNG.',
            },
          },
          {
            header: 'Khung 2/3 · Đúng khi đi thẳng: "Qua gương là qua thân"',
            povTitle: 'Hai gương có khe hở đều',
            topTitle: 'Từ trên xuống · Khe xanh an toàn hai hông',
            povFn: (x, y, w, h) => {
              drawPovSedanPdf(doc, x + w * 0.16, y + h * 0.61, 0.9, '#64748B');
              drawPovSedanPdf(doc, x + w * 0.84, y + h * 0.61, 0.9, '#64748B');
              doc.lineWidth(2.4).strokeColor('#34D399');
              doc.moveTo(x + w * 0.32, y + h * 0.6).lineTo(x + w * 0.32, y + h * 0.42).stroke();
              doc.moveTo(x + w * 0.68, y + h * 0.6).lineTo(x + w * 0.68, y + h * 0.42).stroke();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 4, w - 24, h - 8).fill(P.roadLight);
              drawTopDownCarPdf(doc, x + 36, y + 54, 22, 44, '#64748B', 'ĐỖ');
              drawTopDownCarPdf(doc, x + w - 36, y + 54, 22, 44, '#64748B', 'ĐỖ');
              doc.fillOpacity(0.28);
              doc.rect(x + 49, y + 32, 16, 44).fill(P.safe);
              doc.rect(x + w - 65, y + 32, 16, 44).fill(P.safe);
              doc.fillOpacity(1);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 54, 24, 44, P.safe, 'LỌT');
            },
            opts: {
              povCaption: 'Chậm rãi nhìn gương trái-phải; không chắc chắn thì dừng gập gương hoặc xuống xem.',
              topCaption: 'Quy tắc chỉ đúng khi xe đi THẲNG qua vật tĩnh song song.',
            },
          },
          {
            header: 'Khung 3/3 · Ngoại lệ: đang đánh lái cua -> bánh sau cắt trong!',
            povTitle: 'Đánh lái sát xe đỗ dễ quẹt hông',
            topTitle: 'Từ trên xuống · Vùng đỏ quẹt hông sau',
            povFn: (x, y, w, h) => {
              drawPovSedanPdf(doc, x + w * 0.78, y + h * 0.58, 0.88, '#64748B');
              doc.lineWidth(2).strokeColor(P.danger).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.55, y + h * 0.64).lineTo(x + w * 0.76, y + h * 0.5).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 4, w - 24, h - 8).fill(P.roadLight);
              drawTopDownCarPdf(doc, x + w - 40, y + 56, 22, 42, '#64748B', 'ĐỖ');
              drawWheelTracksPdf(doc, [[x + 68, y + 92], [x + 82, y + 48]], [[x + 56, y + 96], [x + 76, y + 58]]);
              doc.fillOpacity(0.35);
              doc.circle(x + w - 53, y + 56, 12).fill(P.danger);
              doc.fillOpacity(1);
              drawTopDownCarPdf(doc, x + 72, y + 70, 22, 40, P.danger, 'CUA', 28, 18);
            },
            opts: {
              wheelAngleDeg: 26,
              povCaption: 'Không bẻ lái sớm khi hông xe chưa đi qua ngang đuôi xe đỗ.',
              topCaption: 'Đỏ = điểm hông/bánh sau dễ quẹt do cắt cua trong.',
            },
          },
        ],
      );

    /* -------------------- C-07: Nhường xe ngược chiều đường hẹp & dốc (3 khung) -------------------- */
    case 'oncoming-narrow-yield':
      return drawMultiFramePdf(
        doc,
        ctx,
        'C-07 · Nhường ô tô & xe máy ngược chiều đường hẹp (Điều 17 Luật 36/2024)',
        [
          {
            header: 'Khung 1/3 · Tránh ô tô ngược chiều đường hẹp bằng',
            povTitle: 'Xe đối diện tiến vào đoạn hẹp',
            topTitle: 'Từ trên xuống · Xe có chướng ngại nhường trước',
            povFn: (x, y, w, h) => {
              drawPovSedanPdf(doc, x + w * 0.44, y + h * 0.48, 0.72, '#DC2626', false, true);
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.62, y + h * 0.63).lineTo(x + w * 0.72, y + h * 0.5).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 20, y + 4, w - 40, h - 8).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.4, y + 32, 22, 38, P.danger, 'NGƯỢC', 180);
              drawTopDownCarPdf(doc, x + w * 0.64, y + 82, 22, 38, P.safe, 'NHƯỜNG');
            },
            opts: {
              povCaption: 'Chủ động ép sát phải chỗ rộng, dừng chờ xe đối diện qua hẳn.',
              topCaption: 'Theo Điều 17: bên nào gần nơi tránh hơn hoặc có vật cản thì nhường.',
            },
          },
          {
            header: 'Khung 2/3 · Đường hẹp có xe máy ngược chiều lấn sang',
            povTitle: 'Chừa biên an toàn cho xe máy lách',
            topTitle: 'Từ trên xuống · Không ép sát xe máy vào lề',
            povFn: (x, y, w, h) => {
              drawPovMotorbikePdf(doc, x + w * 0.3, y + h * 0.54, 0.88, '#D95F02');
              drawPovSedanPdf(doc, x + w * 0.78, y + h * 0.52, 0.65, '#64748B');
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 16, y + 4, w - 32, h - 8).fill(P.road);
              doc.rect(x + w * 0.25, y + 40, 10, 22).fill(P.safety);
              drawTopDownCarPdf(doc, x + w * 0.72, y + 38, 20, 38, '#64748B', 'ĐỖ');
              drawTopDownCarPdf(doc, x + w * 0.5, y + 76, 22, 38, P.guide, 'BẠN');
              doc.font('Bold').fontSize(6).fillColor('#FED7AA').text('XM', x + w * 0.2, y + 29, { width: 24, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Hạ tốc độ chậm hẳn, không bấm còi gắt khiến xe máy giật mình ngã.',
              topCaption: 'Nhường khe thoáng bên trái cho xe máy tránh lật tay lái.',
            },
          },
          {
            header: 'Khung 3/3 · Gặp nhau trên đường dốc (Điều 17 Luật 36/2024)',
            povTitle: 'Xe ngược chiều đang leo dốc',
            topTitle: 'Từ trên xuống · Xuống dốc PHẢI nhường lên dốc',
            povFn: (x, y, w, h) => {
              drawPovSedanPdf(doc, x + w * 0.48, y + h * 0.44, 0.75, '#047857', false, true);
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 24, y + 4, w - 48, h - 8).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.38, y + 32, 22, 38, P.guide, 'XUỐNG', 180);
              drawTopDownCarPdf(doc, x + w * 0.62, y + 80, 22, 38, P.safe, 'LÊN');
              doc.font('Bold').fontSize(6.4).fillColor('#FDE68A').text('XE XUỐNG DỐC NHƯỜNG', x + 16, y + 105, { width: w - 32, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Đang xuống dốc: giảm tốc, tấp gọn phải để xe leo dốc không phải dừng đề-pa.',
              topCaption: 'Bắt buộc theo Điều 17 Luật TTATGTĐB 36/2024/QH15.',
            },
          },
        ],
      );

    /* -------------------- D-03: Rẽ phải cắt cua trong (3 khung) -------------------- */
    case 'right-turn-offtrack':
      return drawMultiFramePdf(
        doc,
        ctx,
        'D-03 · Rẽ phải vuông góc & độ cắt cua trong bánh sau (3 khung)',
        [
          {
            header: 'Khung 1/3 · Tiến thẳng chờ vai / trụ B ngang góc cua',
            povTitle: 'Nhìn góc vỉa hè qua kính phụ',
            topTitle: 'Từ trên xuống · Chưa đánh lái sớm',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.66, y + h * 0.4], [x + w, y + h * 0.4], [x + w, y + h * 0.65], [x + w * 0.72, y + h * 0.65]).fill('#CBD5E1');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.42).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 10, y + 6, w - 20, h - 12).fill('#E2E8F0');
              doc.rect(x + 26, y + 6, 48, h - 12).fill(P.road);
              doc.rect(x + 26, y + 32, w - 36, 42).fill(P.road);
              doc.rect(x + 74, y + 74, 20, 14).fill(P.danger);
              drawTopDownCarPdf(doc, x + 50, y + 76, 22, 40, P.guide, 'CHỜ');
            },
            opts: {
              povCaption: 'Đi chậm số 1, xi nhan phải và nhìn gương phải phòng xe máy luồn trong.',
              topCaption: 'Vai/trụ B ngang góc cua mới đánh lái (phụ thuộc chiều dài cơ sở).',
            },
          },
          {
            header: 'Khung 2/3 · Đánh lái phải mượt — bánh sau vẫn cách góc an toàn',
            povTitle: 'Mũi xe mở vào ngõ mới',
            topTitle: 'Từ trên xuống · Vệt bánh sau cắt nhỏ hơn bánh trước',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.14, y + h * 0.42], [x + w * 0.88, y + h * 0.42], [x + w * 0.96, y + h * 0.65], [x + w * 0.28, y + h * 0.65]).fill(P.roadLight);
              doc.lineWidth(2).strokeColor('#34D399').moveTo(x + w * 0.5, y + h * 0.63).lineTo(x + w * 0.64, y + h * 0.45).stroke();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 10, y + 6, w - 20, h - 12).fill('#E2E8F0');
              doc.rect(x + 26, y + 6, 48, h - 12).fill(P.road);
              doc.rect(x + 26, y + 32, w - 36, 42).fill(P.road);
              drawWheelTracksPdf(doc, [[x + 61, y + 84], [x + 76, y + 48], [x + 114, y + 46]], [[x + 61, y + 92], [x + 84, y + 66], [x + 116, y + 58]]);
              drawTopDownCarPdf(doc, x + 76, y + 58, 22, 38, P.safe, 'CUA', 48, 24);
            },
            opts: {
              wheelAngleDeg: 36,
              povCaption: 'Đánh lái đều tay, liếc gương phải theo dõi hông sau bên phải.',
              topCaption: 'Đỏ = quỹ đạo bánh sau cắt trong; xanh = quỹ đạo bánh trước.',
            },
          },
          {
            header: 'Khung 3/3 · Hậu quả đánh lái sớm (SAI): leo lề / quẹt hông phải',
            povTitle: 'Mũi xe chéo sát bó vỉa quá sớm',
            topTitle: 'Từ trên xuống · Bánh sau đè thẳng góc vỉa đỏ',
            povFn: (x, y, w, h) => {
              doc.polygon([x + w * 0.56, y + h * 0.46], [x + w, y + h * 0.46], [x + w, y + h * 0.65], [x + w * 0.42, y + h * 0.65]).fill('#CBD5E1');
              doc.lineWidth(2).strokeColor(P.danger).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.58, y + h * 0.63).lineTo(x + w * 0.72, y + h * 0.51).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 10, y + 6, w - 20, h - 12).fill('#E2E8F0');
              doc.rect(x + 26, y + 6, 48, h - 12).fill(P.road);
              doc.rect(x + 26, y + 32, w - 36, 42).fill(P.road);
              doc.rect(x + 74, y + 74, 20, 14).fill(P.danger);
              drawTopDownCarPdf(doc, x + 76, y + 78, 22, 38, P.danger, 'QUẸT', 46, 26);
            },
            opts: {
              wheelAngleDeg: 40,
              povCaption: 'Tránh bẻ lái khi đầu xe vừa chạm mép vỉa hè góc cua.',
              topCaption: 'Lỗi phổ biến nhất của người mới khi rẽ phải ngõ hẹp.',
            },
          },
        ],
      );

    /* -------------------- D-04: Rẽ trái qua tâm giao lộ (1 khung nâng cấp) -------------------- */
    case 'left-turn-center':
      return drawSplitViewCard(
        doc,
        ctx,
        'D-04 · Rẽ trái mở rộng qua sát tâm giao lộ (tránh cắt chéo làn ngược)',
        'Ghế lái ôm qua tâm ngã tư',
        'Từ trên xuống · Đường xanh đúng vs đỏ cắt góc',
        (x, y, w, h) => {
          doc.polygon([x + w * 0.16, y + h * 0.4], [x + w * 0.84, y + h * 0.4], [x + w * 0.96, y + h * 0.65], [x + w * 0.04, y + h * 0.65]).fill(P.roadLight);
          drawPovSedanPdf(doc, x + w * 0.68, y + h * 0.47, 0.56, '#64748B', false, true);
          doc.lineWidth(2.2).strokeColor(P.sight).dash(4, { space: 3 });
          doc.moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.34, y + h * 0.44).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 10, y + 6, w - 20, h - 12).fill('#E2E8F0');
          doc.rect(x + w * 0.34, y + 6, w * 0.32, h - 12).fill(P.road);
          doc.rect(x + 10, y + h * 0.3, w - 20, h * 0.4).fill(P.road);
          doc.circle(x + w * 0.5, y + h * 0.5, 4).fill(P.sight);
          // Đúng (xanh)
          doc.lineWidth(2.2).strokeColor('#34D399');
          doc.moveTo(x + w * 0.58, y + h * 0.88).lineTo(x + w * 0.58, y + h * 0.5).quadraticCurveTo(x + w * 0.58, y + h * 0.36, x + w * 0.14, y + h * 0.36).stroke();
          // Sai (đỏ cắt sớm)
          doc.lineWidth(1.8).strokeColor(P.danger).dash(3, { space: 3 });
          doc.moveTo(x + w * 0.58, y + h * 0.88).quadraticCurveTo(x + w * 0.34, y + h * 0.72, x + w * 0.14, y + h * 0.58).stroke();
          doc.undash();
          drawTopDownCarPdf(doc, x + w * 0.58, y + h * 0.72, 20, 36, P.safe, 'BẠN');
        },
        {
          wheelAngleDeg: -16,
          povCaption: 'Tiến qua sát tâm vàng rồi mới ôm rẽ trái, nhường xe ngược chiều đi thẳng.',
          topCaption: 'Xanh = vòng đúng qua tâm; đỏ nét đứt = cắt góc sớm nguy hiểm.',
        },
      );

    /* -------------------- D-05: Rẽ vào cổng/ngõ hẹp (3 khung) -------------------- */
    case 'narrow-gate-turn-2step':
      return drawMultiFramePdf(
        doc,
        ctx,
        'D-05 · Rẽ vào cổng / ngõ hẹp vuông góc (3 khung)',
        [
          {
            header: 'Khung 1/3 · Mở rộng góc ngoài trước khi rẽ vào cổng',
            povTitle: 'Nhìn rộng thấy trọn 2 trụ cổng',
            topTitle: 'Từ trên xuống · Tránh ôm sát trụ bên trong',
            povFn: (x, y, w, h) => {
              doc.rect(x + w * 0.28, y + h * 0.28, 12, h * 0.37).fillAndStroke('#94A3B8', '#0F172A');
              doc.rect(x + w * 0.68, y + h * 0.28, 12, h * 0.37).fillAndStroke('#94A3B8', '#0F172A');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.38).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 4, w - 24, h - 8).fill('#E2E8F0');
              doc.rect(x + 12, y + 44, w - 24, h - 48).fill(P.road);
              doc.rect(x + w * 0.34, y + 4, w * 0.32, 46).fill(P.roadLight);
              doc.rect(x + w * 0.28, y + 36, 12, 10).fill(P.danger);
              doc.rect(x + w * 0.66, y + 36, 12, 10).fill(P.danger);
              drawTopDownCarPdf(doc, x + w * 0.72, y + 84, 22, 38, P.guide, 'MỞ', -20, -14);
            },
            opts: {
              povCaption: 'Kiểm tra gương sau khi dạt nhẹ ra ngoài lấy góc mở rộng.',
              topCaption: 'Hai khối đỏ = hai trụ cổng dễ quẹt nếu vào quá sớm.',
            },
          },
          {
            header: 'Khung 2/3 · Vào chậm số 1, canh trụ trong qua gương',
            povTitle: 'Mũi xe hướng thẳng tâm cổng',
            topTitle: 'Từ trên xuống · Canh cả mũi ngoài lẫn hông trong',
            povFn: (x, y, w, h) => {
              doc.rect(x + w * 0.2, y + h * 0.28, 13, h * 0.37).fillAndStroke('#94A3B8', '#0F172A');
              doc.rect(x + w * 0.76, y + h * 0.28, 13, h * 0.37).fillAndStroke('#94A3B8', '#0F172A');
              doc.lineWidth(2.4).strokeColor('#34D399').moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.36).stroke();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 4, w - 24, h - 8).fill('#E2E8F0');
              doc.rect(x + 12, y + 44, w - 24, h - 48).fill(P.road);
              doc.rect(x + w * 0.34, y + 4, w * 0.32, 46).fill(P.roadLight);
              doc.rect(x + w * 0.28, y + 36, 12, 10).fill(P.danger);
              doc.rect(x + w * 0.66, y + 36, 12, 10).fill(P.danger);
              drawTopDownCarPdf(doc, x + w * 0.52, y + 58, 22, 38, P.safe, 'LỌT', -12, -8);
            },
            opts: {
              wheelAngleDeg: -14,
              povCaption: 'Nếu thấy sát 1 bên: dừng hẳn, lùi thẳng chỉnh lại chứ đừng cố nhích.',
              topCaption: 'Lấy góc thoáng bằng số 1 rất chậm.',
            },
          },
          {
            header: 'Khung 3/3 · Trả thẳng lái ngay khi thân xe song song ngõ',
            povTitle: 'Ngõ hẹp cân xứng hai bên gương',
            topTitle: 'Từ trên xuống · Đuôi xe lọt hẳn qua trụ cổng',
            povFn: (x, y, w, h) => {
              doc.rect(x + w * 0.14, y + h * 0.25, 10, h * 0.4).fill('#94A3B8');
              doc.rect(x + w * 0.86 - 10, y + h * 0.25, 10, h * 0.4).fill('#94A3B8');
              doc.lineWidth(2).strokeColor('#34D399').moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.32).stroke();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 12, y + 4, w - 24, h - 8).fill('#E2E8F0');
              doc.rect(x + w * 0.34, y + 4, w * 0.32, h - 8).fill(P.roadLight);
              doc.rect(x + w * 0.28, y + 84, 12, 10).fill(P.danger);
              doc.rect(x + w * 0.66, y + 84, 12, 10).fill(P.danger);
              drawTopDownCarPdf(doc, x + w * 0.5, y + 46, 22, 42, P.safe, 'THẲNG');
            },
            opts: {
              povCaption: 'Khi 2 gương ngang đều tường ngõ, trả thẳng vô lăng đi đều.',
              topCaption: 'Đuôi xe lọt qua trụ hoàn toàn an toàn.',
            },
          },
        ],
      );

    /* -------------------- D-06: Quay đầu thực chiến (5 khung) -------------------- */
    case 'u-turn-3-point':
      return drawMultiFramePdf(
        doc,
        ctx,
        'D-06 · Quay đầu xe: 1 đỏ, 3 đỏ chữ K, phố đông & cấm quay đầu (5 khung)',
        [
          {
            header: 'Khung 1/5 · Quay đầu 1 đỏ (đường rộng >= 3 làn, vạch đứt)',
            povTitle: 'Nhìn thoáng cả 2 chiều trước khi quay',
            topTitle: 'Từ trên xuống · Đánh hết lái 1 vòng mượt',
            povFn: (x, y, w, h) => {
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.52, y + h * 0.64).quadraticCurveTo(x + w * 0.26, y + h * 0.54, x + w * 0.16, y + h * 0.42).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 8, y + 14, w - 16, h - 28).fill(P.road);
              doc.lineWidth(1.5).strokeColor(P.sight).dash(6, { space: 5 });
              doc.moveTo(x + 8, y + h * 0.5).lineTo(x + w - 8, y + h * 0.5).stroke();
              doc.undash();
              doc.lineWidth(2.6).strokeColor('#34D399');
              doc.moveTo(x + 36, y + 78).bezierCurveTo(x + 112, y + 78, x + 112, y + 32, x + 36, y + 32).stroke();
              drawTopDownCarPdf(doc, x + 46, y + 78, 19, 34, P.safe, '1 ĐỎ', 90, -24);
            },
            opts: {
              wheelAngleDeg: -36,
              povCaption: 'Xi nhan trái, quan sát gương & ngoái vai, ôm hết lái dứt khoát.',
              topCaption: 'Đường đủ rộng giúp hoàn thành quay đầu 1 nhịp không cần lùi.',
            },
          },
          {
            header: 'Khung 2/5 · Quay đầu 3 đỏ / chữ K (đường hẹp 2 làn)',
            povTitle: 'Dừng hẳn trước mỗi lần đổi số 1 <-> R',
            topTitle: 'Từ trên xuống · Đỏ 1 tiến -> Đỏ 2 lùi -> Đỏ 3 thoát',
            povFn: (x, y, w, h) => {
              doc.rect(x + 8, y + h * 0.36, w - 16, 4).fill('#CBD5E1');
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + w * 0.52, y + h * 0.64).lineTo(x + w * 0.24, y + h * 0.43).stroke();
              doc.undash();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 8, y + 18, w - 16, h - 36).fill(P.road);
              doc.lineWidth(1.5).strokeColor(P.sight).dash(5, { space: 4 });
              doc.moveTo(x + 8, y + h * 0.5).lineTo(x + w - 8, y + h * 0.5).stroke();
              doc.undash();
              doc.lineWidth(2.2).strokeColor('#38BDF8').moveTo(x + 30, y + 82).quadraticCurveTo(x + 68, y + 78, x + 84, y + 32).stroke();
              doc.lineWidth(2.2).strokeColor('#FDBA74').dash(4, { space: 3 }).moveTo(x + 84, y + 32).quadraticCurveTo(x + 106, y + 62, x + 132, y + 82).stroke();
              doc.undash();
              doc.lineWidth(2.4).strokeColor('#34D399').moveTo(x + 132, y + 82).quadraticCurveTo(x + 92, y + 40, x + 32, y + 34).stroke();
              for (const [cx, cy, n, c] of [
                [x + 30, y + 82, '1', '#0284C7'],
                [x + 84, y + 32, '2', '#C2410C'],
                [x + 132, y + 82, '3', '#047857'],
              ] as Array<[number, number, string, string]>) {
                doc.circle(cx, cy, 7).fill(c);
                doc.font('Bold').fontSize(6.8).fillColor(P.white).text(n, cx - 7, cy - 3, { width: 14, align: 'center', lineBreak: false });
              }
            },
            opts: {
              povCaption: 'Dừng hẳn xe trước khi đổi giữa số 1 và R để bảo vệ hộp số.',
              topCaption: '1: Tiến hết trái · 2: Lùi hết phải · 3: Tiến thoát đúng làn.',
            },
          },
          {
            header: 'Khung 3/5 · Quay đầu nơi phố đông / xe máy luồn lách',
            povTitle: 'Dừng chờ xe máy thoáng rồi mới nhích',
            topTitle: 'Từ trên xuống · Côn-phanh nhích từng mét',
            povFn: (x, y, w, h) => {
              drawPovMotorbikePdf(doc, x + w * 0.28, y + h * 0.56, 0.85, '#D95F02');
              drawPovMotorbikePdf(doc, x + w * 0.72, y + h * 0.56, 0.85, '#0284C7');
              drawPovSedanPdf(doc, x + w * 0.5, y + h * 0.44, 0.58, '#64748B', true);
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 8, y + 14, w - 16, h - 28).fill(P.road);
              drawTopDownCarPdf(doc, x + w * 0.46, y + 66, 20, 36, P.safety, 'CHỜ', -32, -16);
              doc.rect(x + w * 0.24, y + 26, 8, 18).fill('#D95F02');
              doc.rect(x + w * 0.74, y + 48, 8, 18).fill('#0284C7');
              doc.font('Bold').fontSize(6).fillColor('#FED7AA').text('KHÔNG chặn ngang làn!', x + 12, y + 104, { width: w - 24, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Nhấp côn-phanh chậm từng mét, luôn nhường xe máy đi thẳng.',
              topCaption: 'Thấy xe ngược chiều lao tới -> DỪNG trước tim đường, không ép.',
            },
          },
          {
            header: 'Khung 4/5 · Nơi tầm nhìn bị che khuất: KHÔNG quay — đi tiếp!',
            povTitle: 'Khuất sau xe tải / khúc cua / đỉnh dốc',
            topTitle: 'Từ trên xuống · Vùng mù đỏ -> đi tìm chỗ thoáng',
            povFn: (x, y, w, h) => {
              doc.rect(x + w * 0.24, y + h * 0.26, w * 0.52, h * 0.34).fillAndStroke('#475569', '#0F172A');
              doc.lineWidth(2.4).strokeColor(P.danger);
              doc.moveTo(x + w * 0.5, y + h * 0.62).lineTo(x + w * 0.5, y + h * 0.5).stroke();
            },
            topFn: (x, y, w, h) => {
              doc.rect(x + 10, y + 14, w - 20, h - 28).fill(P.road);
              doc.fillOpacity(0.32);
              doc.polygon([x + 18, y + 18], [x + w * 0.6, y + 18], [x + w * 0.6, y + 60], [x + 18, y + 60]).fill(P.danger);
              doc.fillOpacity(1);
              drawTopDownCarPdf(doc, x + w * 0.62, y + 40, 22, 42, '#64748B', 'TẢI', 90);
              drawTopDownCarPdf(doc, x + w * 0.36, y + 82, 20, 34, P.guide, 'ĐI TIẾP', 90);
              doc.font('Bold').fontSize(6.2).fillColor('#FCA5A5').text('VÙNG KHUẤT -> ĐI TIẾP', x + 10, y + 104, { width: w - 20, align: 'center', lineBreak: false });
            },
            opts: {
              povCaption: 'Không thấy thoáng cả hai chiều -> hủy quay đầu, đi tiếp tới điểm hợp lệ.',
              topCaption: 'Thà đi xa thêm vài trăm mét còn hơn quay mù trước đầu xe ngược chiều.',
            },
          },
          {
            header: 'Khung 5/5 · 8 vị trí CẤM quay đầu (Điều 15 Luật 36/2024/QH15)',
            povTitle: 'Kiểm tra biển báo & vạch đường',
            topTitle: 'Bảng kiểm nhanh 8 vị trí cấm quay đầu',
            povFn: (x, y, w, h) => {
              // Biển cấm quay đầu tròn viền đỏ
              doc.circle(x + w * 0.5, y + h * 0.41, 18).fillAndStroke(P.white, P.danger);
              doc.lineWidth(2.6).strokeColor(P.navy);
              doc.moveTo(x + w * 0.44, y + h * 0.48).lineTo(x + w * 0.44, y + h * 0.39).quadraticCurveTo(x + w * 0.44, y + h * 0.32, x + w * 0.51, y + h * 0.32).quadraticCurveTo(x + w * 0.57, y + h * 0.32, x + w * 0.57, y + h * 0.4).lineTo(x + w * 0.57, y + h * 0.46).stroke();
              doc.lineWidth(3).strokeColor(P.danger).moveTo(x + w * 0.5 - 12, y + h * 0.41 - 12).lineTo(x + w * 0.5 + 12, y + h * 0.41 + 12).stroke();
            },
            topFn: (x, y, w, h) => {
              const items = [
                '1. Vạch người đi bộ qua đường',
                '2. Trên cầu, đầu cầu, gầm cầu vượt',
                '3. Nơi có biển báo cấm quay đầu',
                '4. Đường cong, đầu dốc khuất tầm nhìn',
                '5. Đường cao tốc',
                '6. Đường hầm bộ / hầm đường bộ',
                '7. Giao cắt cùng mức đường sắt',
                '8. Đường một chiều / vạch liền đôi',
              ];
              doc.font('Bold').fontSize(6.6).fillColor(P.danger).text('CẤM QUAY ĐẦU (ĐIỀU 15):', x + 8, y + 6, { width: w - 16, lineBreak: false });
              doc.font('Regular').fontSize(6.4).fillColor(P.navy);
              items.forEach((txt, idx) => {
                doc.text(ctx.cleanText(txt), x + 8, y + 19 + idx * 12.2, { width: w - 16, lineBreak: false });
              });
            },
            opts: {
              povCaption: 'Kiểm tra biển báo cấm quay đầu (P.124a/b) và vạch liền trước mọi nhịp.',
              topCaption: 'Luật TTATGTĐB 36/2024/QH15 có hiệu lực từ 01/01/2025.',
            },
          },
        ],
      );

    /* ==================== 7 SƠ ĐỒ POV NÂNG CẤP NHÓM E & H ==================== */

    case 'motorbike-sandwich-split':
      return drawSplitViewCard(
        doc,
        ctx,
        'E-01 · Đi giữa dòng xe máy Việt Nam (vùng đệm 2 hông)',
        'Nhìn xa giữa dòng xe máy',
        'Từ trên xuống · Vùng đệm xanh hai bên thân xe',
        (x, y, w, h) => {
          drawPovMotorbikePdf(doc, x + w * 0.25, y + h * 0.56, 0.9, '#D95F02');
          drawPovMotorbikePdf(doc, x + w * 0.76, y + h * 0.56, 0.9, '#0284C7');
          doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
          doc.moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.36).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill(P.road);
          doc.fillOpacity(0.28);
          doc.rect(x + w * 0.5 - 32, y + 28, 20, 62).fill(P.safe);
          doc.rect(x + w * 0.5 + 12, y + 28, 20, 62).fill(P.safe);
          doc.fillOpacity(1);
          drawTopDownCarPdf(doc, x + w * 0.5, y + 60, 22, 42, P.guide, 'BẠN');
          doc.rect(x + w * 0.2, y + 36, 9, 19).fill('#D95F02');
          doc.rect(x + w * 0.76, y + 52, 9, 19).fill('#0284C7');
        },
        {
          povCaption: 'Nhìn xa giữ tốc độ đều — tuyệt đối không đánh lái giật khi xe máy áp sát.',
          topCaption: 'Giữ hành lang xanh hai bên để xe máy không bị ép tay lái.',
        },
      );

    case 'school-market-blindzone':
      return drawSplitViewCard(
        doc,
        ctx,
        'E-02 · Qua cổng trường / chợ đông (giảm tốc <20 km/h, thủ phanh)',
        'Vùng khuất cạnh xe đỗ ven cổng',
        'Từ trên xuống · Vùng mù đỏ tiềm ẩn người lao ra',
        (x, y, w, h) => {
          drawPovSedanPdf(doc, x + w * 0.74, y + h * 0.54, 0.85, '#64748B');
          doc.circle(x + w * 0.57, y + h * 0.49, 4.5).fill(P.danger);
          doc.rect(x + w * 0.54, y + h * 0.52, 6, 9).fill('#F97316');
          doc.lineWidth(2).strokeColor(P.danger).dash(3, { space: 3 });
          doc.moveTo(x + w * 0.5, y + h * 0.64).lineTo(x + w * 0.5, y + h * 0.44).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill(P.road);
          drawTopDownCarPdf(doc, x + w * 0.74, y + 46, 20, 38, '#64748B', 'ĐỖ');
          doc.fillOpacity(0.32);
          doc.polygon([x + w * 0.62, y + 26], [x + w * 0.36, y + 18], [x + w * 0.36, y + 48]).fill(P.danger);
          doc.fillOpacity(1);
          drawTopDownCarPdf(doc, x + w * 0.42, y + 84, 22, 40, P.guide, 'CHẬM');
        },
        {
          povCaption: 'Đi số 1–2 chậm đều, rời chân ga đặt hờ sẵn trên bàn phanh.',
          topCaption: 'Vùng đỏ = trẻ em / người đi bộ có thể bước ra bất ngờ sau xe đỗ.',
        },
      );

    case 'parked-door-bus-split':
      return drawSplitViewCard(
        doc,
        ctx,
        'E-07 · Tránh vùng mở cửa xe đỗ (>=1 m) & nhường xe buýt rời trạm',
        'Xe đỗ ven phải & xe buýt xi nhan',
        'Từ trên xuống · Vùng đỏ cửa mở bất ngờ',
        (x, y, w, h) => {
          drawPovSedanPdf(doc, x + w * 0.78, y + h * 0.58, 0.85, '#64748B');
          doc.rect(x + w * 0.61, y + h * 0.48, 12, 5).fill(P.danger);
          doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
          doc.moveTo(x + w * 0.38, y + h * 0.64).lineTo(x + w * 0.38, y + h * 0.4).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill(P.road);
          drawTopDownCarPdf(doc, x + w * 0.78, y + 54, 20, 42, '#64748B', 'ĐỖ');
          doc.fillOpacity(0.32);
          doc.rect(x + w * 0.78 - 26, y + 36, 15, 36).fill(P.danger);
          doc.fillOpacity(1);
          drawTopDownCarPdf(doc, x + w * 0.36, y + 72, 22, 42, P.safe, 'BẠN');
          doc.font('Bold').fontSize(6.2).fillColor('#FCA5A5').text('>= 1 m', x + w * 0.78 - 48, y + 22, { width: 32, align: 'center', lineBreak: false });
        },
        {
          povCaption: 'Chừa khoảng cách mở cửa tối thiểu 1 m cạnh xe đỗ có người ngồi trong.',
          topCaption: 'Thấy xe buýt bật xi nhan trái rời trạm -> giảm tốc nhường nhịp.',
        },
      );

    case 'night-highway-unlit':
      return drawSplitViewCard(
        doc,
        ctx,
        'E-10 · Chạy đêm 18h00–06h00 & phòng xe tối không đèn hậu',
        'Tầm đèn cốt trong đêm tối',
        'Từ trên xuống · Tốc độ phải phanh kịp tầm đèn',
        (x, y, w, h) => {
          doc.fillOpacity(0.26);
          doc.polygon([x + w * 0.28, y + h * 0.65], [x + w * 0.72, y + h * 0.65], [x + w * 0.84, y + h * 0.32], [x + w * 0.16, y + h * 0.32]).fill('#FEF08A');
          doc.fillOpacity(1);
          drawPovSedanPdf(doc, x + w * 0.52, y + h * 0.44, 0.66, '#1E293B', false);
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill('#0F172A');
          doc.fillOpacity(0.22);
          doc.polygon([x + w * 0.5, y + 66], [x + w * 0.24, y + 14], [x + w * 0.76, y + 14]).fill('#FEF08A');
          doc.fillOpacity(1);
          drawTopDownCarPdf(doc, x + w * 0.5, y + 32, 20, 36, '#334155', 'KHÔNG ĐÈN');
          drawTopDownCarPdf(doc, x + w * 0.5, y + 84, 22, 38, P.guide, 'BẠN');
        },
        {
          sky: '#0F172A',
          road: '#1E293B',
          povCaption: 'Điều 20 Luật 36/2024: bật đèn chiếu sáng 18h00–06h00 hằng ngày.',
          topCaption: 'Xe thô sơ/tải cũ không đèn hậu chỉ lộ rõ ở cự ly rất gần.',
        },
      );

    case 'pedestrian-child-cross':
      return drawSplitViewCard(
        doc,
        ctx,
        'H-02 · Nhường người đi bộ khi xe làn bên dừng đột ngột',
        'Xe làn phải dừng trước vạch sọc',
        'Từ trên xuống · CẤM vượt mù qua vạch đi bộ',
        (x, y, w, h) => {
          for (let i = 0; i < 6; i++) {
            doc.rect(x + w * (0.16 + i * 0.12), y + h * 0.53, w * 0.08, 7).fill('#F8FAFC');
          }
          drawPovSedanPdf(doc, x + w * 0.74, y + h * 0.51, 0.78, '#64748B', true);
          doc.circle(x + w * 0.56, y + h * 0.45, 4.2).fill(P.danger);
          doc.rect(x + w * 0.535, y + h * 0.48, 5, 9).fill('#F97316');
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill(P.road);
          for (let i = 0; i < 6; i++) {
            doc.rect(x + 20 + i * ((w - 40) / 6), y + 42, (w - 40) / 6 - 3, 12).fill('#F8FAFC');
          }
          drawTopDownCarPdf(doc, x + w * 0.7, y + 78, 22, 38, '#64748B', 'DỪNG');
          drawTopDownCarPdf(doc, x + w * 0.34, y + 78, 22, 38, P.danger, 'DỪNG!');
          doc.circle(x + w * 0.5, y + 48, 5).fill(P.danger);
        },
        {
          povCaption: 'Xe làn bên dừng sát vạch đi bộ = dấu hiệu có người đang băng qua!',
          topCaption: 'Bắt buộc dừng lại chờ; không nhường có thể bị phạt theo NĐ 168/2024.',
        },
      );

    case 'night-glare-avert':
      return drawSplitViewCard(
        doc,
        ctx,
        'H-03 · Chống chói đèn pha đối diện bằng cách nhìn mép phải',
        'Nhìn chếch xuống vạch lề phải',
        'Từ trên xuống · Tránh nhìn thẳng nguồn pha',
        (x, y, w, h) => {
          drawPovSedanPdf(doc, x + w * 0.36, y + h * 0.46, 0.74, '#334155', false, true);
          doc.fillOpacity(0.42);
          doc.circle(x + w * 0.31, y + h * 0.39, 13).fill('#FEF08A');
          doc.fillOpacity(1);
          doc.lineWidth(2.4).strokeColor('#34D399').dash(4, { space: 3 });
          doc.moveTo(x + w * 0.54, y + h * 0.64).lineTo(x + w * 0.8, y + h * 0.49).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill('#0F172A');
          drawTopDownCarPdf(doc, x + w * 0.36, y + 32, 20, 36, P.danger, 'PHA', 180);
          drawTopDownCarPdf(doc, x + w * 0.64, y + 80, 22, 38, P.safe, 'BẠN');
          doc.lineWidth(2.2).strokeColor('#34D399').moveTo(x + w * 0.68, y + 60).lineTo(x + w - 18, y + 18).stroke();
        },
        {
          sky: '#0F172A',
          road: '#1E293B',
          povCaption: 'Không nhìn thẳng pha đối diện: hạ cốt, giảm ga và liếc mép lề phải.',
          topCaption: 'Điều 20 Luật 36/2024: bắt buộc tắt đèn chiếu xa khi tránh xe ngược chiều.',
        },
      );

    case 'fog-rain-smoke-pov':
      return drawSplitViewCard(
        doc,
        ctx,
        'H-04 · Mưa lớn, sương mù & khói rơm rạ giảm tầm nhìn',
        'Đèn cốt + sương mù (KHÔNG bật pha)',
        'Từ trên xuống · Phanh kịp trong vùng nhìn thấy',
        (x, y, w, h) => {
          doc.fillOpacity(0.5);
          doc.rect(x, y, w, h * 0.65).fill('#CBD5E1');
          doc.fillOpacity(0.32);
          doc.polygon([x + w * 0.25, y + h * 0.65], [x + w * 0.75, y + h * 0.65], [x + w * 0.85, y + h * 0.42], [x + w * 0.15, y + h * 0.42]).fill('#FEF08A');
          doc.fillOpacity(1);
          drawPovSedanPdf(doc, x + w * 0.5, y + h * 0.44, 0.52, '#64748B', true);
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 4, w - 28, h - 8).fill('#64748B');
          doc.fillOpacity(0.34);
          doc.rect(x + 14, y + 4, w - 28, 42).fill('#E2E8F0');
          doc.fillOpacity(1);
          drawTopDownCarPdf(doc, x + w * 0.5, y + 26, 20, 34, '#475569', 'TRƯỚC');
          drawTopDownCarPdf(doc, x + w * 0.5, y + 82, 22, 38, P.safe, 'BẠN');
        },
        {
          sky: '#94A3B8',
          road: '#64748B',
          povCaption: 'Bật đèn cốt & đèn sương mù — bật pha xa sẽ lóa ngược trong sương/mưa.',
          topCaption: 'Tăng gấp đôi khoảng cách đệm theo TT 38/2024 khi tầm nhìn hạn chế.',
        },
      );

    default:
      return null;
  }
}
