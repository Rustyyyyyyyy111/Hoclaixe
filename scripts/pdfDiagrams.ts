import type { ManualDiagramId } from '../src/types/manual';
import { drawPovUpgradesPdf } from './pdfPovUpgrades';
import { drawRealisticPovCabinPdf } from './pdfPovCabin';

export interface PdfDiagramLayoutCtx {
  marginX: number;
  contentW: number;
  cleanText: (s: string) => string;
  ensureSpace: (needed: number) => number;
}

const P = {
  navy: '#0F2942',
  navyLight: '#1E3A5F',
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
  sky: '#E0F2FE',
} as const;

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

  // 2 bánh sau
  doc.roundedRect(-hw - 2.5, hh - 16, 4.5, 11, 1).fill('#0F172A');
  doc.roundedRect(hw - 2, hh - 16, 4.5, 11, 1).fill('#0F172A');

  // 2 bánh trước (có thể xoay theo góc đánh lái)
  for (const bx of [-hw - 0.5, hw + 0.5]) {
    doc.save();
    doc.translate(bx, -hh + 12);
    if (wheelAngleDeg !== 0) doc.rotate(wheelAngleDeg);
    doc.roundedRect(-2.2, -5.5, 4.5, 11, 1).fill('#0F172A');
    doc.restore();
  }

  // 2 gương chiếu hậu (mốc rộng nhất thân xe)
  doc.rect(-hw - 5, -hh + 15, 5.5, 3.5).fill(P.navy);
  doc.rect(hw - 0.5, -hh + 15, 5.5, 3.5).fill(P.navy);

  // Thân xe & kính lái
  doc.roundedRect(-hw, -hh, w, h, 5).fillAndStroke(fill, P.navy);
  doc.roundedRect(-hw + 4, -hh + 12, w - 8, 9, 2).fill('#BAE6FD');
  doc.roundedRect(-hw + 5, hh - 13, w - 10, 6, 1.5).fill('#BAE6FD');

  if (label) {
    doc
      .font('Bold')
      .fontSize(6.5)
      .fillColor(P.white)
      .text(label, -hw, -3, { width: w, align: 'center', lineBreak: false });
  }
  doc.restore();
}

function drawPovShellPdf(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  w: number,
  h: number,
  sceneFn: (sx: number, sy: number, sw: number, sh: number) => void,
  opts?: { sky?: string; road?: string; rightMirror?: boolean; leftMirror?: boolean },
) {
  drawRealisticPovCabinPdf(doc, x, y, w, h, sceneFn, {
    sky: opts?.sky,
    road: opts?.road,
    showLeftMirror: opts?.leftMirror !== false,
    showRightMirror: opts?.rightMirror !== false,
    showRoadLines: true,
  });
}

function drawSplitViewCard(
  doc: PDFKit.PDFDocument,
  ctx: PdfDiagramLayoutCtx,
  header: string,
  caption: string,
  povTitle: string,
  topTitle: string,
  povFn: (x: number, y: number, w: number, h: number) => void,
  topFn: (x: number, y: number, w: number, h: number) => void,
  opts?: { sky?: string; road?: string; rightMirror?: boolean; leftMirror?: boolean; dependentNote?: string },
): number {
  const cardH = 196;
  const startY = ctx.ensureSpace(cardH + 10);
  const { marginX: mx, contentW: cw, cleanText } = ctx;

  doc.roundedRect(mx, startY, cw, cardH, 6).fillAndStroke(P.white, P.border);
  doc.rect(mx, startY, cw, 22).fill(P.lightBg);
  doc.font('Bold').fontSize(10).fillColor(P.navy).text(cleanText(header), mx + 10, startY + 6, {
    width: cw - 20,
    lineBreak: false,
  });

  const gap = 10;
  const paneW = (cw - 20 - gap) / 2;
  const paneY = startY + 42;
  const paneH = 114;

  // Tiêu đề 2 khung Split-view
  doc.font('Bold').fontSize(8.5).fillColor(P.navy).text(cleanText(povTitle), mx + 10, startY + 28, { width: paneW, lineBreak: false });
  doc.font('Bold').fontSize(8.5).fillColor(P.navy).text(cleanText(topTitle), mx + 10 + paneW + gap, startY + 28, { width: paneW, lineBreak: false });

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

  // Chú thích & phụ thuộc xe
  const footText = opts?.dependentNote
    ? `${cleanText(caption)}  * ${cleanText(opts.dependentNote)}`
    : cleanText(caption);
  doc
    .font('Regular')
    .fontSize(8.5)
    .fillColor(P.muted)
    .text(footText, mx + 10, startY + 163, { width: cw - 20, lineGap: 1.8 });

  return startY + cardH + 10;
}

interface PdfStepFrame {
  title: string;
  tag: string;
  accent: string;
  bg: string;
  action: string;
  draw?: (x: number, y: number, w: number, h: number) => void;
}

function drawStepFramesPdf(
  doc: PDFKit.PDFDocument,
  ctx: PdfDiagramLayoutCtx,
  groupHeader: string,
  frames: PdfStepFrame[],
  dependentNote?: string,
): number {
  const { marginX: mx, contentW: cw, cleanText } = ctx;
  let y = ctx.ensureSpace(34);
  doc.roundedRect(mx, y, cw, 24, 4).fill(P.navy);
  doc.font('Bold').fontSize(10.5).fillColor(P.white).text(cleanText(groupHeader), mx + 10, y + 6.5, {
    width: cw - 20,
    lineBreak: false,
  });
  y += 30;

  for (const fr of frames) {
    const hasArt = Boolean(fr.draw);
    const frameH = hasArt ? 132 : 68;
    y = ctx.ensureSpace(frameH + 8);
    doc.roundedRect(mx, y, cw, frameH, 6).fillAndStroke(P.white, P.border);
    doc.rect(mx, y, 5, frameH).fill(fr.accent);

    doc.font('Bold').fontSize(10.5).fillColor(P.navy).text(cleanText(fr.title), mx + 12, y + 8, {
      width: cw - 110,
      lineBreak: false,
    });
    doc.roundedRect(mx + cw - 92, y + 7, 82, 16, 3).fill(fr.bg);
    doc.font('Bold').fontSize(7.5).fillColor(fr.accent).text(cleanText(fr.tag), mx + cw - 92, y + 11, {
      width: 82,
      align: 'center',
      lineBreak: false,
    });

    if (fr.draw) {
      doc.save();
      doc.roundedRect(mx + 12, y + 29, cw - 24, 68, 4).clip();
      doc.rect(mx + 12, y + 29, cw - 24, 68).fill('#F8FAFC');
      fr.draw(mx + 12, y + 29, cw - 24, 68);
      doc.restore();
      doc.roundedRect(mx + 12, y + 29, cw - 24, 68, 4).lineWidth(0.6).stroke(P.border);
      doc.font('Regular').fontSize(9.5).fillColor(P.text).text(cleanText(fr.action), mx + 12, y + 103, {
        width: cw - 24,
        lineGap: 1.5,
      });
    } else {
      doc.font('Regular').fontSize(10).fillColor(P.text).text(cleanText(fr.action), mx + 12, y + 32, {
        width: cw - 24,
        lineGap: 2,
      });
    }
    y += frameH + 8;
  }

  if (dependentNote) {
    y = ctx.ensureSpace(24);
    doc.font('Italic').fontSize(9).fillColor(P.safety).text(`* ${cleanText(dependentNote)}`, mx + 4, y, {
      width: cw - 8,
    });
    y = doc.y + 8;
  }
  return y;
}

function drawSimplePanelPdf(
  doc: PDFKit.PDFDocument,
  ctx: PdfDiagramLayoutCtx,
  header: string,
  height: number,
  caption: string,
  drawFn: (x: number, y: number, w: number, h: number) => void,
): number {
  const { marginX: mx, contentW: cw, cleanText } = ctx;
  const totalH = height + 54;
  const startY = ctx.ensureSpace(totalH + 8);
  doc.roundedRect(mx, startY, cw, totalH, 6).fillAndStroke(P.white, P.border);
  doc.rect(mx, startY, cw, 22).fill(P.lightBg);
  doc.font('Bold').fontSize(10).fillColor(P.navy).text(cleanText(header), mx + 10, startY + 6, {
    width: cw - 20,
    lineBreak: false,
  });

  doc.save();
  doc.roundedRect(mx + 10, startY + 28, cw - 20, height, 4).clip();
  doc.rect(mx + 10, startY + 28, cw - 20, height).fill('#F8FAFC');
  drawFn(mx + 10, startY + 28, cw - 20, height);
  doc.restore();
  doc.roundedRect(mx + 10, startY + 28, cw - 20, height, 4).lineWidth(0.7).stroke(P.border);

  doc.font('Regular').fontSize(8.8).fillColor(P.muted).text(cleanText(caption), mx + 10, startY + height + 34, {
    width: cw - 20,
    lineGap: 1.6,
  });
  return startY + totalH + 10;
}

/**
 * Vẽ toàn bộ 43 sơ đồ vector mở rộng (A–H) trực tiếp bằng PDFKit native vector.
 * Trả về tọa độ Y mới nếu `id` được xử lý, hoặc `null` để fallback về 24 sơ đồ cũ.
 */
export function drawExtendedDiagramPdf(
  doc: PDFKit.PDFDocument,
  id: ManualDiagramId,
  ctx: PdfDiagramLayoutCtx,
): number | null {
  const povUpgraded = drawPovUpgradesPdf(doc, id, ctx);
  if (povUpgraded !== null) return povUpgraded;

  switch (id) {
    /* ==================== NHÓM A ==================== */
    case 'walkaround-6-point':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Kiểm tra 6 điểm quanh xe trước khi lên lái',
        118,
        'Đi một vòng ngược chiều kim đồng hồ: lốp non, vật cản gầm, gương gập, đèn nứt, vết rò dầu.',
        (x, y, w, h) => {
          drawTopDownCarPdf(doc, x + w / 2, y + h / 2, 54, 88, P.guide, 'XE BẠN');
          const pts: [number, number, string][] = [
            [x + 86, y + 26, '1. Lốp trước T'],
            [x + 86, y + 90, '2. Lốp sau T'],
            [x + w / 2, y + 108, '3. Đuôi & đèn'],
            [x + w - 90, y + 90, '4. Lốp sau P'],
            [x + w - 90, y + 26, '5. Lốp trước P'],
            [x + w / 2, y + 10, '6. Kính & gạt mưa'],
          ];
          pts.forEach(([px, py, lbl]) => {
            doc.circle(px, py + 4, 4).fill(P.safety);
            doc.font('Bold').fontSize(8.5).fillColor(P.navy).text(lbl, px - 52, py - 2, {
              width: 104,
              align: 'center',
              lineBreak: false,
            });
          });
        },
      );

    case 'seat-posture-side':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Tư thế ngồi chuẩn (khoảng chân & cổ tay 12h)',
        118,
        'Đạp hết côn gối vẫn hơi chùng (~120 độ). Lưng thẳng, cổ tay chạm tự nhiên đỉnh vô lăng 12h.',
        (x, y, w, h) => {
          doc.rect(x + 20, y + h - 18, w - 40, 6).fill('#94A3B8');
          // Ghế & lưng
          doc.roundedRect(x + 125, y + 36, 18, 54, 4).fill(P.navy);
          doc.roundedRect(x + 135, y + 76, 62, 16, 4).fill(P.navy);
          // Người lái (đầu, thân, tay tới 12h, chân tới côn)
          doc.circle(x + 158, y + 24, 11).fill(P.guide);
          doc.lineWidth(6).strokeColor(P.guide);
          doc.moveTo(x + 154, y + 36).lineTo(x + 148, y + 76).stroke();
          doc.lineWidth(4).strokeColor(P.safe);
          doc.moveTo(x + 154, y + 44).lineTo(x + 228, y + 42).stroke(); // tay tới 12h
          doc.moveTo(x + 148, y + 76).lineTo(x + 208, y + 66).lineTo(x + 248, y + 92).stroke(); // chân chùng
          // Vô lăng
          doc.lineWidth(5).strokeColor(P.navy);
          doc.moveTo(x + 234, y + 36).lineTo(x + 224, y + 68).stroke();
          doc.font('Bold').fontSize(9).fillColor(P.safe).text('Cổ tay chạm 12h (khuỷu hơi cong)', x + 280, y + 32, { width: 205 });
          doc.font('Bold').fontSize(9).fillColor(P.navy).text('Đạp sát côn: gối KHÔNG duỗi thẳng đơ', x + 280, y + 58, { width: 205 });
          doc.font('Regular').fontSize(8.5).fillColor(P.muted).text('Điều chỉnh ghế trước -> gương -> vô lăng.', x + 280, y + 84, { width: 205 });
        },
      );

    case 'three-pedals-layout':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Bố trí 3 bàn đạp & quy tắc chân trái - chân phải',
        118,
        'Chân TRÁI chỉ dùng CÔN (xong gác bàn nghỉ). Chân PHẢI xoay gót luân phiên giữa PHANH và GA.',
        (x, y, w, h) => {
          const items = [
            { px: x + 78, w: 60, label: 'BÀN NGHỈ', sub: 'Gác chân T', col: P.subtle, bg: '#E2E8F0' },
            { px: x + 168, w: 72, label: 'CÔN', sub: 'Chân TRÁI', col: P.guide, bg: P.guideBg },
            { px: x + 292, w: 72, label: 'PHANH', sub: 'Chân PHẢI', col: P.danger, bg: P.dangerBg },
            { px: x + 392, w: 58, label: 'GA', sub: 'Chân PHẢI', col: P.safe, bg: P.safeBg },
          ];
          items.forEach((it) => {
            doc.roundedRect(it.px, y + 18, it.w, 60, 6).fillAndStroke(it.bg, it.col);
            doc.font('Bold').fontSize(10.5).fillColor(it.col).text(it.label, it.px, y + 39, { width: it.w, align: 'center', lineBreak: false });
            doc.font('Bold').fontSize(8).fillColor(P.navy).text(it.sub, it.px, y + 84, { width: it.w, align: 'center', lineBreak: false });
          });
          // Gót chân phải xoay chữ V
          doc.circle(x + 365, y + 104, 5).fill(P.navy);
          doc.font('Bold').fontSize(8).fillColor(P.navy).text('Gót chân phải làm trụ chữ V', x + 285, y + 99, { width: 170, align: 'center', lineBreak: false });
        },
      );

    case 'h-pattern-shifter':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Hộp số sàn chữ H (số 1-5 và số lùi R)',
        118,
        'Dừng hẳn xe mới vào số R. Vị trí số R có thể khác tùy hãng xe (kéo lẫy/ấn xuống/bên trái số 1).',
        (x, y, w, h) => {
          const sx = x + 130;
          doc.lineWidth(5).strokeColor(P.navy);
          doc.moveTo(sx, y + 26).lineTo(sx, y + 92).stroke();
          doc.moveTo(sx + 68, y + 26).lineTo(sx + 68, y + 92).stroke();
          doc.moveTo(sx + 136, y + 26).lineTo(sx + 136, y + 92).stroke();
          doc.moveTo(sx, y + 59).lineTo(sx + 136, y + 59).stroke();
          const nodes: [number, number, string, string][] = [
            [sx, y + 22, '1', P.guide],
            [sx, y + 96, '2', P.guide],
            [sx + 68, y + 22, '3', P.safe],
            [sx + 68, y + 96, '4', P.safe],
            [sx + 136, y + 22, '5', P.navy],
            [sx + 136, y + 96, 'R', P.danger],
          ];
          nodes.forEach(([nx, ny, lbl, col]) => {
            doc.circle(nx, ny, 13).fill(col);
            doc.font('Bold').fontSize(10).fillColor(P.white).text(lbl, nx - 13, ny - 5, { width: 26, align: 'center', lineBreak: false });
          });
          doc.font('Bold').fontSize(10).fillColor(P.navy).text('Số N (mo): thanh ngang ở giữa', x + 310, y + 32, { width: 175 });
          doc.font('Regular').fontSize(9).fillColor(P.text).text('Luôn đẩy/kéo nhẹ qua N, KHÔNG gồng cứng tay khi vào số.', x + 310, y + 54, { width: 175 });
          doc.font('Bold').fontSize(8.5).fillColor(P.danger).text('Cấm vào R khi xe còn lăn tới!', x + 310, y + 86, { width: 175 });
        },
      );

    case 'cockpit-warning-lamps':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Phân biệt đèn cảnh báo taplo ĐỎ vs VÀNG',
        96,
        'Đèn ĐỎ = nguy hiểm (dừng kiểm tra sớm). Đèn VÀNG = cần kiểm tra kỹ thuật sớm, không chủ quan bỏ qua.',
        (x, y, w, h) => {
          const half = (w - 28) / 2;
          doc.roundedRect(x + 10, y + 10, half, h - 20, 5).fillAndStroke(P.dangerBg, P.danger);
          doc.font('Bold').fontSize(10).fillColor(P.danger).text('ĐÈN ĐỎ - DỪNG AN TOÀN SỚM', x + 20, y + 20, { width: half - 20 });
          doc.font('Regular').fontSize(8.8).fillColor(P.text).text('Áp suất dầu · Quá nhiệt động cơ · Hệ thống phanh / Phanh tay · Ắc quy không sạc', x + 20, y + 40, { width: half - 20 });

          const rx = x + 18 + half;
          doc.roundedRect(rx, y + 10, half, h - 20, 5).fillAndStroke(P.safetyBg, P.safety);
          doc.font('Bold').fontSize(10).fillColor(P.safety).text('ĐÈN VÀNG - KIỂM TRA SỚM', rx + 10, y + 20, { width: half - 20 });
          doc.font('Regular').fontSize(8.8).fillColor(P.text).text('Cá vàng động cơ (Check Engine) · Áp suất lốp · ABS · Cân bằng điện tử', rx + 10, y + 40, { width: half - 20 });
        },
      );

    /* ==================== NHÓM B ==================== */
    case 'launch-4-step-strip':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Khởi hành số 1 trên đường bằng (4 khung riêng)',
        [
          { title: 'Khung 1 · Đạp hết côn + giữ phanh + vào số 1', tag: 'CHUẨN BỊ', accent: P.guide, bg: P.guideBg, action: 'Chân trái ép sát sàn côn, chân phải giữ phanh chân. Đẩy cần số vào vị trí số 1 rồi hạ phanh tay.' },
          { title: 'Khung 2 · Nhả côn chậm tới ĐIỂM BẮT', tag: 'ĐIỂM BẮT', accent: P.safety, bg: P.safetyBg, action: 'Bỏ phanh chân (đường bằng). Nâng chân trái từ từ cho tới khi đầu xe rung nhẹ và bắt đầu nhích tới.' },
          { title: 'Khung 3 · GIỮ YÊN chân trái 2-3 giây tại điểm bắt', tag: 'GIỮ 2-3 GIÂY', accent: P.safety, bg: P.safetyBg, action: 'Đừng nhả giật ngay! Giữ yên đúng vị trí chân trái để xe trôi đều mượt mà qua quán tính đầu tiên.' },
          { title: 'Khung 4 · Nhả hết côn & cất chân trái sang bàn nghỉ', tag: 'HOÀN TẤT', accent: P.safe, bg: P.safeBg, action: 'Xe đã lăn ổn định thì nhả nốt chân côn, đặt chân trái lên bàn nghỉ bên cạnh. Chuyển chân phải mớm ga nhẹ.' },
        ],
        'Độ cao điểm bắt thay đổi theo từng dòng xe & độ mòn lá côn.',
      );

    case 'upshift-smooth-flow':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Quy trình lên số êm không giật cục',
        [
          { title: 'Nhịp 1 · Đủ đà tốc độ -> NHẢ GA trước', tag: 'CẮT GA', accent: P.guide, bg: P.guideBg, action: 'Khi xe đạt dải tốc độ/vòng tua phù hợp (tránh ép số quá sớm), nhả nhẹ bàn đạp ga trước.' },
          { title: 'Nhịp 2 · ĐẠP HẾT CÔN -> chuyển số dứt khoát qua N', tag: 'ĐỔI SỐ', accent: P.safety, bg: P.safetyBg, action: 'Ép sát côn rồi đẩy cần số theo đúng khe chữ H. Không vừa nhả ga vừa giật cần số khi chưa cắt hết côn.' },
          { title: 'Nhịp 3 · NHẢ CÔN êm đều + mớm lại ga nhẹ', tag: 'NỐI LỰC', accent: P.safe, bg: P.safeBg, action: 'Ở số 2 có thể dừng thoáng 0,5 giây ở điểm bắt; từ số 3-5 nhả đều nhanh hơn để xe mượt.' },
        ],
      );

    case 'smooth-stop-sequence':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Dừng xe êm (phanh trước, côn sau)',
        [
          { title: 'Khung 1 · Đang chạy tốc độ vừa: rà PHANH trước (giữ nguyên số)', tag: 'PHANH TRƯỚC', accent: P.guide, bg: P.guideBg, action: 'Tận dụng lực hãm tự nhiên của động cơ giúp xe chậm lại ổn định hơn; không đạp côn sớm khi xe còn chạy nhanh.' },
          { title: 'Khung 2 · Xe gần dừng (~10-15 km/h): ĐẠP HẾT CÔN -> dừng hẳn về N', tag: 'CÔN SAU', accent: P.safe, bg: P.safeBg, action: 'Khi vòng tua hạ thấp sắp rung máy thì đạp sát côn, nới nhẹ phanh lúc gần dừng hẳn để không giật chúi đầu.' },
        ],
      );

    case 'traffic-creep-cycle':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Chu kỳ bò chậm trong dòng tắc đường (số 1)',
        96,
        'Không rà côn liên tục giữ xe đứng yên trên dốc — dừng quá 5 giây thì đạp phanh giữ xe (hoặc kéo phanh tay).',
        (x, y, w, h) => {
          const steps = [
            ['1. CÔN TỚI ĐIỂM BẮT', 'Xe lăn chậm 2-3 m', P.guide, P.guideBg],
            ['2. ĐẠP CÔN + TRÔI', 'Nhường khe hở nhỏ', P.safety, P.safetyBg],
            ['3. PHANH DỪNG', 'Không bám sát cản', P.safe, P.safeBg],
          ];
          const bw = (w - 36) / 3;
          steps.forEach(([t, d, col, bg], i) => {
            const bx = x + 10 + i * (bw + 8);
            doc.roundedRect(bx, y + 14, bw, h - 28, 5).fillAndStroke(bg, col);
            doc.font('Bold').fontSize(9.5).fillColor(col).text(t, bx + 6, y + 28, { width: bw - 12, align: 'center' });
            doc.font('Regular').fontSize(8.8).fillColor(P.text).text(d, bx + 6, y + 52, { width: bw - 12, align: 'center' });
          });
        },
      );

    case 'hill-start-engine-brake':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Đề-pa ngang dốc (phanh tay) & xuống dốc phanh động cơ',
        [
          { title: 'Khung 1 · Dừng ngang dốc: kéo chắc PHANH TAY, vào số 1', tag: 'GIỮ DỐC', accent: P.guide, bg: P.guideBg, action: 'Phanh tay khóa bánh chống trôi tuyệt đối, giải phóng chân phải để sẵn sàng phối hợp ga êm.' },
          { title: 'Khung 2 · Mớm ga nhẹ + nhả côn tới khi mũi xe hơi ngóc lên', tag: 'CHỐNG TRÔI', accent: P.safety, bg: P.safetyBg, action: 'Nghe tiếng máy hơi trầm và cảm nhận lực kéo đã bám. Hạ phanh tay từ từ -> xe tiến thẳng không tụt.' },
          { title: 'Khung 3 · Xuống dốc dài: VỀ SỐ THẤP dùng phanh động cơ', tag: 'AN TOÀN ĐÈO', accent: P.danger, bg: P.dangerBg, action: 'Lên dốc số nào xuống dốc số đó (thường số 2 hoặc 3). Cấm về N thả trôi hay rà phanh liên tục gây cháy phanh.' },
        ],
      );

    /* ==================== NHÓM C ==================== */
    case 'bottle-self-calibration':
      return drawStepFramesPdf(
        doc,
        ctx,
        'Tự hiệu chuẩn 3 điểm căn bằng chai nước / cọc mềm',
        [
          {
            title: 'Khung 1 · Căn tâm bánh TRÁI & bánh PHẢI bằng 2 chai nước rỗng (đường vắng)',
            tag: 'PHỤ THUỘC XE',
            accent: P.safety,
            bg: P.safetyBg,
            action: 'Chạy chậm cho bánh trái đè sát chai -> ghi nhớ điểm thẳng trên taplo/gạt mưa. Làm tương tự với bánh phải.',
            draw: (x, y, w, h) => {
              drawTopDownCarPdf(doc, x + w * 0.35, y + h / 2 + 2, 34, 52, P.guide, 'BẠN');
              doc.circle(x + w * 0.35 - 18, y + 14, 5).fill(P.sight);
              doc.circle(x + w * 0.35 + 18, y + 14, 5).fill(P.sight);
              doc.font('Bold').fontSize(8.5).fillColor(P.navy).text('Chai nước / cọc mềm', x + w * 0.56, y + 16, { width: 170 });
              doc.font('Regular').fontSize(8.2).fillColor(P.muted).text('Xuống xe kiểm tra lại khoảng hở thật. Đổi ghế/đổi xe phải đo lại!', x + w * 0.56, y + 34, { width: 195 });
            },
          },
          {
            title: 'Khung 2 · Đo vùng khuất sát MŨI XE trước khi dừng gần vật cản',
            tag: 'TẬP SÂN VẮNG',
            accent: P.guide,
            bg: P.guideBg,
            action: 'Tiến chậm tới khi vừa mất hút chân chai nước dưới nắp capo -> kéo phanh tay xuống đo bằng bước chân.',
            draw: (x, y, w, h) => {
              doc.rect(x + 28, y + h - 12, w - 56, 4).fill('#94A3B8');
              doc.roundedRect(x + 70, y + 28, 120, 26, 5).fill(P.navy);
              doc.polygon([x + 190, y + 40], [x + 285, y + h - 12], [x + 190, y + h - 12]).fill('#FCA5A5');
              doc.circle(x + 292, y + h - 18, 5).fill(P.sight);
              doc.font('Bold').fontSize(8.5).fillColor(P.danger).text('Vùng khuất mũi xe', x + 210, y + 22, { width: 130 });
              doc.font('Regular').fontSize(8.5).fillColor(P.navy).text('Mốc an toàn tùy từng dòng sedan (vd Vios)', x + 335, y + 34, { width: 165 });
            },
          },
        ],
        'Mọi điểm căn trên taplo, kính lái hay cần gạt mưa đều phụ thuộc chiều cao ghế và từng dòng xe (ví dụ Toyota Vios).',
      );

    case 'left-wheel-lane-split':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Canh bánh TRÁI giữ đúng làn đường',
        'Đường ngắm màu vàng chỉ là điểm tham chiếu theo ghế lái của riêng bạn; luôn đối chiếu gương trái.',
        'TRÁI - Góc nhìn từ ghế lái',
        'PHẢI - Nhìn từ trên xuống (4 bánh xe)',
        (x, y, w, h) => {
          doc.lineWidth(2.5).strokeColor(P.sight);
          doc.moveTo(x + w * 0.14, y + h * 0.72).lineTo(x + w * 0.44, y + h * 0.44).stroke();
          doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
          doc.moveTo(x + w * 0.36, y + h * 0.72).lineTo(x + w * 0.45, y + h * 0.44).stroke();
          doc.undash();
          doc.font('Bold').fontSize(7.5).fillColor(P.sight).text('Mốc tham chiếu', x + w * 0.3, y + h * 0.56, { width: 80, lineBreak: false });
        },
        (x, y, w, h) => {
          doc.rect(x + 28, y + 6, w - 56, h - 12).fill(P.road);
          doc.lineWidth(2.5).strokeColor(P.sight);
          doc.moveTo(x + 36, y + 6).lineTo(x + 36, y + h - 6).stroke();
          doc.lineWidth(2).strokeColor(P.white);
          doc.moveTo(x + w - 36, y + 6).lineTo(x + w - 36, y + h - 6).stroke();
          drawTopDownCarPdf(doc, x + w * 0.48, y + h / 2, 34, 58, P.guide, 'BẠN');
          doc.font('Bold').fontSize(7.5).fillColor('#A7F3D0').text('Cách vạch trái an toàn', x + 46, y + 12, { width: 140, lineBreak: false });
        },
        { leftMirror: true, rightMirror: false, dependentNote: 'Phụ thuộc chiều cao ghế & từng xe (vd Vios).' },
      );

    case 'narrow-gate-mirror-rule':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Tránh xe bên phải: "QUA GƯƠNG LÀ QUA THÂN" (đi thẳng)',
        'Gương là điểm rộng nhất của sedan khi đi thẳng; lách chậm, nhớ kiểm tra cả khi xe đang đánh lái.',
        'TRÁI - Ngang hông xe đỗ bên phải',
        'PHẢI - Độ hở ngang gương phải',
        (x, y, w, h) => {
          const cx = x + w * 0.72;
          const gy = y + h * 0.62;
          doc.save().translate(cx, gy);
          doc.save().fillOpacity(0.4).ellipse(0, 2, 26, 4.5).fill('#020617').restore();
          doc.roundedRect(-22, -6, 8, 7, 1.5).fill('#0F172A');
          doc.roundedRect(14, -6, 8, 7, 1.5).fill('#0F172A');
          doc.roundedRect(-24, -22, 48, 17, 3.5).fillAndStroke('#64748B', '#0F172A');
          doc.polygon([-17, -22], [-11, -34], [11, -34], [17, -22]).fillAndStroke('#64748B', '#0F172A');
          doc.polygon([-13, -23], [-9, -31], [9, -31], [13, -23]).fill('#CBD5E1');
          doc.roundedRect(-21, -17, 7, 4, 1).fill('#B91C1C');
          doc.roundedRect(14, -17, 7, 4, 1).fill('#B91C1C');
          doc.restore();
          doc.lineWidth(2).strokeColor(P.safe);
          doc.moveTo(x + w * 0.61, y + h * 0.42).lineTo(x + w * 0.61, y + h * 0.66).stroke();
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 6, w - 28, h - 12).fill(P.road);
          drawTopDownCarPdf(doc, x + w * 0.36, y + h * 0.56, 34, 56, P.safe, 'BẠN');
          drawTopDownCarPdf(doc, x + w * 0.72, y + h * 0.42, 34, 56, '#64748B', 'XE P');
          doc.lineWidth(2).strokeColor(P.sight);
          doc.moveTo(x + w * 0.36 + 22, y + h * 0.36).lineTo(x + w * 0.72 - 22, y + h * 0.36).stroke();
          doc.font('Bold').fontSize(7.5).fillColor(P.sight).text('Khe gương hở', x + w * 0.38, y + h * 0.2, { width: 85, align: 'center', lineBreak: false });
        },
        { rightMirror: true, dependentNote: 'Chỉ áp dụng khi đi thẳng! Khi cua bánh sau cắt vào trong.' },
      );

    case 'oncoming-narrow-yield':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Nhường xe ngược chiều đường hẹp & đường dốc (Điều 17)',
        'Theo Luật 36/2024/QH15: xe xuống dốc phải nhường đường cho xe đang lên dốc; xe gần chỗ tránh nhường trước.',
        'TRÁI - Xe đối diện ở đoạn hẹp',
        'PHẢI - Vị trí né vào hốc rộng',
        (x, y, w, h) => {
          const cx = x + w * 0.46;
          const gy = y + h * 0.58;
          doc.save().translate(cx, gy);
          doc.save().fillOpacity(0.4).ellipse(0, 2, 26, 4.5).fill('#020617').restore();
          doc.roundedRect(-22, -6, 8, 7, 1.5).fill('#0F172A');
          doc.roundedRect(14, -6, 8, 7, 1.5).fill('#0F172A');
          doc.roundedRect(-24, -22, 48, 17, 3.5).fillAndStroke(P.danger, '#0F172A');
          doc.polygon([-17, -22], [-11, -34], [11, -34], [17, -22]).fillAndStroke(P.danger, '#0F172A');
          doc.polygon([-13, -23], [-9, -31], [9, -31], [13, -23]).fill('#CBD5E1');
          doc.roundedRect(-21, -17, 7, 4, 1).fill('#FEF08A');
          doc.roundedRect(14, -17, 7, 4, 1).fill('#FEF08A');
          doc.restore();
          doc.font('Bold').fontSize(7.5).fillColor(P.sight).text('Giảm tốc, né phải!', x + w * 0.54, y + h * 0.24, { width: 95, lineBreak: false });
        },
        (x, y, w, h) => {
          doc.rect(x + 28, y + 6, w - 56, h - 12).fill(P.road);
          doc.rect(x + w - 42, y + 54, 30, 42).fill(P.safeBg);
          drawTopDownCarPdf(doc, x + w * 0.36, y + 34, 30, 50, P.danger, 'LÊN', 180);
          drawTopDownCarPdf(doc, x + w * 0.68, y + 76, 30, 50, P.safe, 'NHƯỜNG');
          doc.font('Bold').fontSize(7).fillColor(P.white).text('Xe xuống nhường xe lên', x + 36, y + 10, { width: 140, lineBreak: false });
        },
      );

    /* ==================== NHÓM D ==================== */
    case 'right-turn-offtrack':
      return drawStepFramesPdf(
        doc,
        ctx,
        'Độ cắt cua trong bánh sau & mốc vai / trụ B',
        [
          {
            title: 'Khung 1 · Tiến thẳng cho tới khi VAI / TRỤ B ngang góc bó vỉa',
            tag: 'CHƯA ĐÁNH LÁI',
            accent: P.guide,
            bg: P.guideBg,
            action: 'Giữ xe chạy thẳng sát mép an toàn. Đợi ngang vai/trụ B rồi mới bắt đầu đánh lái rẽ phải.',
            draw: (x, y, w, h) => {
              doc.rect(x + 12, y + 10, w - 24, h - 20).fill(P.road);
              doc.rect(x + 270, y + 10, 120, 32).fill(P.curb);
              drawTopDownCarPdf(doc, x + 245, y + 40, 28, 48, P.guide, 'BẠN', 90);
              doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
              doc.moveTo(x + 268, y + 14).lineTo(x + 268, y + 60).stroke();
              doc.undash();
              doc.font('Bold').fontSize(8.5).fillColor(P.sight).text('Mốc vai / trụ B ngang góc cua', x + 310, y + 44, { width: 175 });
            },
          },
          {
            title: 'Khung 2 · Bánh sau đi cung NHỎ HƠN bánh trước (tránh cạ bó vỉa!)',
            tag: 'CẮT CUA TRONG',
            accent: P.danger,
            bg: P.dangerBg,
            action: 'Luôn liếc gương phải trong khi ôm cua. Đánh lái sớm quá -> lốp sau trèo lề hoặc cạ trụ cổng.',
            draw: (x, y, w, h) => {
              doc.rect(x + 12, y + 6, w - 24, h - 12).fill(P.road);
              doc.path(`M ${x + 110} ${y + 44} Q ${x + 250} ${y + 44}, ${x + 310} ${y + 12}`).lineWidth(3).stroke(P.safe);
              doc.path(`M ${x + 110} ${y + 56} Q ${x + 225} ${y + 56}, ${x + 280} ${y + 18}`).lineWidth(3).stroke(P.danger);
              doc.font('Bold').fontSize(8.5).fillColor('#A7F3D0').text('Cung bánh trước', x + 325, y + 16, { width: 140 });
              doc.font('Bold').fontSize(8.5).fillColor('#FCA5A5').text('Cung bánh sau (hẹp hơn!)', x + 325, y + 36, { width: 155 });
            },
          },
        ],
        'Độ cắt cua trong phụ thuộc chiều dài cơ sở từng dòng xe (xe dài/SUV cần tiến thêm trước khi đánh lái).',
      );

    case 'left-turn-center':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Rẽ trái mở rộng qua sát tâm giao lộ',
        'Không cắt chéo sớm sang làn ngược chiều; tiến gần tâm giao lộ mới đánh lái mượt về đúng làn.',
        'TRÁI - Rẽ trái có trụ A che khuất',
        'PHẢI - Quỹ đạo ôm qua tâm',
        (x, y, w, h) => {
          doc.polygon([x + 10, y + 10], [x + 48, y + 10], [x + 34, y + h * 0.7], [x + 10, y + h * 0.7]).fill(P.danger);
          doc.font('Bold').fontSize(7).fillColor(P.sight).text('Nghiêng đầu qua trụ A!', x + 48, y + 26, { width: 120 });
        },
        (x, y, w, h) => {
          doc.rect(x + 16, y + 6, w - 32, h - 12).fill(P.road);
          doc.path(`M ${x + w * 0.62} ${y + h - 8} Q ${x + w * 0.62} ${y + h * 0.4}, ${x + 28} ${y + h * 0.4}`).lineWidth(3).stroke('#34D399');
          doc.path(`M ${x + w * 0.62} ${y + h - 8} Q ${x + w * 0.42} ${y + h * 0.75}, ${x + 28} ${y + h * 0.55}`).lineWidth(2).dash(3, { space: 2 }).stroke(P.danger);
          doc.undash();
          doc.font('Bold').fontSize(7.2).fillColor('#A7F3D0').text('Xanh: ôm qua tâm', x + 28, y + 12, { width: 120 });
          doc.font('Bold').fontSize(7.2).fillColor('#FCA5A5').text('Đỏ: cắt góc sớm', x + 28, y + h - 20, { width: 120 });
        },
      );

    case 'narrow-gate-turn-2step':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Rẽ vào cổng / ngõ hẹp vuông góc (2 khung)',
        [
          { title: 'Khung 1 · Mở rộng góc bên đối diện trước khi rẽ vào cổng', tag: 'MỞ GÓC', accent: P.guide, bg: P.guideBg, action: 'Dạt nhẹ sang làn đối diện (khi đã kiểm tra an toàn không có xe) để tăng bán kính quay đầu.' },
          { title: 'Khung 2 · Rà chậm số 1, liếc gương trụ cổng BÊN TRONG', tag: 'CANH BÁNH SAU', accent: P.safety, bg: P.safetyBg, action: 'Canh chắc bánh sau không cạ trụ cổng trong; nếu góc gắt quá thì dừng lại lùi trả 1 nhịp.' },
        ],
      );

    /* ==================== NHÓM E ==================== */
    case 'motorbike-sandwich-split':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Đi giữa dòng xe máy tại Việt Nam',
        'Nhìn xa giữ tốc độ đều và chừa khoảng thoát 2 bên — tuyệt đối không đánh lái né gấp sang làn bên.',
        'TRÁI - Xe máy kẹp 2 bên hông',
        'PHẢI - Đệm phanh & vùng hông nguy hiểm',
        (x, y, w, h) => {
          doc.roundedRect(x + w * 0.2, y + h * 0.48, 12, 22, 3).fill(P.safety);
          doc.roundedRect(x + w * 0.72, y + h * 0.48, 12, 22, 3).fill(P.safety);
          doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
          doc.moveTo(x + w / 2, y + h * 0.68).lineTo(x + w / 2, y + h * 0.44).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 20, y + 6, w - 40, h - 12).fill(P.road);
          doc.rect(x + w / 2 - 22, y + 10, 44, 24).fill(P.safe);
          drawTopDownCarPdf(doc, x + w / 2, y + h * 0.62, 32, 52, P.guide, 'BẠN');
          doc.rect(x + w / 2 - 48, y + h * 0.44, 10, 22).fill(P.safety);
          doc.rect(x + w / 2 + 38, y + h * 0.48, 10, 22).fill(P.safety);
          doc.font('Bold').fontSize(7).fillColor(P.white).text('ĐỆM PHANH', x + w / 2 - 22, y + 18, { width: 44, align: 'center', lineBreak: false });
        },
      );

    case 'school-market-blindzone':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Qua cổng trường / chợ đông (giảm tốc <20 km/h)',
        'Xe đỗ và hàng quán tạo vùng khuất sát mũi xe — luôn đặt sẵn chân chờ bàn phanh.',
        'TRÁI - Cổng trường khuất tầm nhìn',
        'PHẢI - Vùng khuất người lao ra bất ngờ',
        (x, y, w, h) => {
          doc.roundedRect(x + w * 0.64, y + h * 0.34, 58, 38, 3).fill('#94A3B8');
          doc.polygon([x + w * 0.64, y + h * 0.7], [x + w * 0.45, y + h * 0.7], [x + w * 0.64, y + h * 0.54]).fill(P.danger);
          doc.font('Bold').fontSize(7).fillColor(P.white).text('RÀ PHANH', x + w * 0.25, y + h * 0.55, { width: 65 });
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 6, w - 58, h - 12).fill(P.road);
          doc.rect(x + w - 44, y + 6, 32, h - 12).fill(P.curb);
          doc.rect(x + w - 42, y + 20, 28, 36).fill(P.dangerBg);
          doc.rect(x + w - 88, y + 48, 46, 26).fill(P.danger);
          drawTopDownCarPdf(doc, x + w * 0.36, y + 74, 30, 50, P.guide, 'BẠN');
          doc.font('Bold').fontSize(7).fillColor(P.white).text('KHUẤT', x + w - 88, y + 57, { width: 46, align: 'center', lineBreak: false });
        },
      );

    case 'unsigned-yield-right':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'SƠ ĐỒ LUẬT 36/2024 (Điều 22) · Ngã tư không biển vòng xuyến: nhường PHẢI',
        118,
        'Khi đến ngã tư đồng cấp không có báo hiệu vòng xuyến R.303: bắt buộc nhường xe đi đến từ bên PHẢI.',
        (x, y, w, h) => {
          doc.rect(x, y, w, h).fill(P.grass);
          doc.rect(x + w / 2 - 58, y, 116, h).fill(P.road);
          doc.rect(x, y + 26, w, 66).fill(P.road);
          drawTopDownCarPdf(doc, x + w / 2 + 24, y + 92, 26, 42, P.guide, 'BẠN');
          drawTopDownCarPdf(doc, x + w / 2 + 95, y + 48, 26, 42, P.safe, 'ƯU TIÊN', -90);
          doc.lineWidth(3).strokeColor('#34D399');
          doc.moveTo(x + w / 2 + 70, y + 48).lineTo(x + w / 2 - 36, y + 48).stroke();
          doc.font('Bold').fontSize(9.5).fillColor(P.danger).text('BẠN DỪNG NHƯỜNG XE BÊN PHẢI', x + 16, y + 92, { width: 170 });
        },
      );

    case 'traffic-light-gridlock':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Đèn vàng & quy tắc không khóa ngã tư (Điều 11 K4)',
        [
          { title: 'Khung 1 · Đèn vàng bật sáng', tag: 'ĐIỀU 11 K4', accent: P.safety, bg: P.safetyBg, action: 'Chưa vượt vạch dừng -> PHANH dừng trước vạch. Chỉ đi tiếp nếu xe đã ở trên hoặc đã vượt qua vạch dừng.' },
          { title: 'Khung 2 · Đèn xanh nhưng đầu ra bên kia đang ùn tắc', tag: 'KHÔNG KHÓA NGÃ TƯ', accent: P.danger, bg: P.dangerBg, action: 'Dừng chờ trước vạch dù đang đèn XANH cho tới khi bên kia giao lộ đủ chỗ cho trọn thân xe của bạn.' },
        ],
      );

    case 'police-railway-order':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Thứ tự hiệu lực báo hiệu & dừng đường sắt >= 5 m',
        [
          { title: 'Khung 1 · Thứ tự ưu tiên: 1. CSGT -> 2. Đèn -> 3. Biển -> 4. Vạch', tag: 'LUẬT 36/2024', accent: P.guide, bg: P.guideBg, action: 'Người điều khiển giao thông (CSGT) có hiệu lực CAO NHẤT. Cánh tay giơ thẳng đứng: tất cả các hướng phải dừng.' },
          { title: 'Khung 2 · Giao cắt đường sắt: dừng cách ray gần nhất >= 5 m', tag: 'CẤM VƯỢT RÀO', accent: P.danger, bg: P.dangerBg, action: 'Khi có chuông/đèn/rào chắn, dừng tối thiểu 5 m ngoài ray. Khi qua ray luôn đi gọn số thấp ổn định, không đạp côn trôi.' },
        ],
      );

    case 'parked-door-bus-split':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Tránh vùng mở cửa xe đỗ & nhường xe buýt rời trạm',
        'Giữ khoảng hở >=1 m cạnh xe đỗ phòng mở cửa bất ngờ; nhường xe buýt bật xi nhan trái rời trạm.',
        'TRÁI - Hàng xe đỗ sát lề phải',
        'PHẢI - Vùng mở cửa nguy hiểm',
        (x, y, w, h) => {
          doc.roundedRect(x + w * 0.62, y + h * 0.36, 62, 38, 4).fill('#64748B');
          doc.polygon([x + w * 0.62, y + h * 0.36], [x + w * 0.62, y + h * 0.72], [x + w * 0.48, y + h * 0.72]).fill(P.danger);
          doc.font('Bold').fontSize(7).fillColor(P.white).text('CÁCH >= 1m', x + w * 0.18, y + h * 0.56, { width: 70 });
        },
        (x, y, w, h) => {
          doc.rect(x + 14, y + 6, w - 50, h - 12).fill(P.road);
          doc.rect(x + w - 36, y + 6, 26, h - 12).fill(P.curb);
          drawTopDownCarPdf(doc, x + w - 62, y + 58, 30, 56, '#64748B', 'ĐỖ');
          doc.rect(x + w - 104, y + 42, 26, 30).fill(P.danger);
          drawTopDownCarPdf(doc, x + 52, y + 68, 30, 52, P.safe, 'BẠN');
        },
      );

    case 'priority-vehicle-corridor':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'SƠ ĐỒ LUẬT 36/2024 (Điều 27) · Hành lang nhường 6 nhóm xe ưu tiên',
        96,
        'Thứ tự: 1. Chữa cháy -> 2. Quân sự/Công an -> 3. Dẫn đoàn -> 4. Cấp cứu -> 5. Hộ đê/cứu nạn -> 6. Đoàn tang.',
        (x, y, w, h) => {
          doc.rect(x + 8, y + 10, w - 16, h - 20).fill(P.road);
          doc.rect(x + 8, y + 36, w - 16, 24).fill('#065F46');
          drawTopDownCarPdf(doc, x + 84, y + 48, 22, 46, P.danger, 'CC', 90);
          drawTopDownCarPdf(doc, x + 280, y + 74, 22, 44, P.guide, 'BẠN', 90);
          drawTopDownCarPdf(doc, x + 280, y + 22, 22, 44, '#64748B', 'KHÁC', 90);
          doc.font('Bold').fontSize(8.5).fillColor('#A7F3D0').text('Dạt sát phải nhường hành lang trống ->', x + 150, y + 44, { width: 220, lineBreak: false });
        },
      );

    case 'lane-arrows-yellow-line':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Vạch vàng tim đường vs vạch trắng mũi tên cùng chiều',
        96,
        'Chọn đúng làn theo mũi tên từ cách giao lộ 50-100 m; tuyệt đối không đè vạch liền vàng/trắng để chuyển làn.',
        (x, y, w, h) => {
          doc.rect(x + 8, y + 10, w - 16, h - 20).fill(P.road);
          doc.lineWidth(2.5).strokeColor(P.sight);
          doc.moveTo(x + 8, y + 34).lineTo(x + w - 8, y + 34).stroke();
          doc.lineWidth(1.5).strokeColor(P.white).dash(8, { space: 6 });
          doc.moveTo(x + 8, y + 60).lineTo(x + w - 8, y + 60).stroke();
          doc.undash();
          doc.font('Bold').fontSize(8.5).fillColor(P.sight).text('VẠCH VÀNG chia 2 chiều ngược nhau (liền: CẤM đè/vượt)', x + 22, y + 16, { width: 420 });
          doc.font('Bold').fontSize(8.5).fillColor(P.white).text('Làn đi thẳng | Vạch TRẮNG chia cùng chiều', x + 22, y + 42, { width: 320 });
          doc.font('Bold').fontSize(8.5).fillColor('#7DD3FC').text('Làn rẽ phải (chọn làn sớm trước ngã tư)', x + 22, y + 66, { width: 320 });
        },
      );

    case 'night-highway-unlit':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Chạy đêm 18h00-06h00 & tránh xe tải không đèn hậu',
        'Điều 20 Luật 36/2024/QH15: bật đèn chiếu sáng từ 18h00-06h00; tốc độ phải dừng kịp trong tầm đèn.',
        'TRÁI - Trong chùm đèn chiếu gần',
        'PHẢI - Khoảng dừng trong vùng sáng đèn',
        (x, y, w, h) => {
          doc.polygon([x + w * 0.3, y + h * 0.72], [x + w * 0.7, y + h * 0.72], [x + w * 0.85, y + h * 0.44], [x + w * 0.15, y + h * 0.44]).fill('#FEF08A');
          doc.rect(x + w * 0.38, y + h * 0.34, 48, 28).fill('#334155');
          doc.font('Bold').fontSize(6.5).fillColor('#FCA5A5').text('KHÔNG ĐÈN', x + w * 0.38, y + h * 0.44, { width: 48, align: 'center', lineBreak: false });
        },
        (x, y, w, h) => {
          doc.rect(x + 28, y + 6, w - 56, h - 12).fill('#1E293B');
          doc.polygon([x + w / 2 - 14, y + 70], [x + w / 2 + 14, y + 70], [x + w / 2 + 44, y + 18], [x + w / 2 - 44, y + 18]).fill('#475569');
          drawTopDownCarPdf(doc, x + w / 2, y + 86, 28, 42, P.guide, 'BẠN');
          drawTopDownCarPdf(doc, x + w / 2, y + 26, 30, 32, '#334155', 'TỐI');
        },
        { sky: '#0F172A', road: '#1E293B', leftMirror: false, rightMirror: false },
      );

    case 'sahinh-overview-map':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỔNG QUAN · Trình tự 11 bài thi sát hạch liên hoàn hạng B',
        106,
        'Bố trí thực tế thay đổi theo sân sát hạch địa phương; nắm chắc thứ tự và điểm dừng trước vạch.',
        (x, y, w, h) => {
          const items = [
            '1. Xuất phát', '2. Đi bộ', '3. Đề-pa dốc', '4. Vệt bánh',
            '5. Chữ S', '6. Ngã tư', '7. Ghép dọc', '8. Đường sắt',
            '9. Tăng tốc', '10. Ghép ngang', '11. Kết thúc',
          ];
          const cw4 = (w - 30) / 4;
          items.forEach((lbl, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const bx = x + 10 + col * (cw4 + 4);
            const by = y + 10 + row * 30;
            doc.roundedRect(bx, by, cw4, 24, 4).fillAndStroke(P.lightBg, P.navy);
            doc.font('Bold').fontSize(8.8).fillColor(P.navy).text(lbl, bx + 6, by + 7, { width: cw4 - 12, lineBreak: false });
          });
        },
      );

    /* ==================== NHÓM F ==================== */
    case 'no-overtake-zones':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Vùng cấm vượt & quy tắc vượt bên trái (Điều 14)',
        [
          { title: 'Khung 1 · 4 vị trí TUYỆT ĐỐI CẤM VƯỢT', tag: 'CẤM VƯỢT', accent: P.danger, bg: P.dangerBg, action: 'Cầu hẹp 1 làn · Hầm đường bộ · Đường cong/đỉnh dốc khuất tầm nhìn · Vạch người đi bộ / giao cắt đường sắt.' },
          { title: 'Khung 2 · Nguyên tắc vượt bên TRÁI khi vạch đứt cho phép', tag: 'LUẬT 36/2024', accent: P.guide, bg: P.guideBg, action: 'Báo hiệu xi nhan, chỉ vượt khi phía trước trống rộng. Xe sau xin vượt đủ an toàn -> giảm tốc nhường sát phải.' },
        ],
      );

    case 'overtake-5-frames-strip':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Vượt xe 5 khung riêng biệt (đường 2 chiều)',
        [
          { title: 'Bước 1 · Tụt lại nhẹ lấy tầm nhìn (không bám sát đuôi xe tải)', tag: 'QUAN SÁT', accent: P.safety, bg: P.safetyBg, action: 'Mở góc nhìn sang làn đối diện. Nếu xe nặng/dốc thì VỀ SỐ THẤP trước khi mở làn.' },
          { title: 'Bước 2 · Bật xi nhan trái, nhìn gương trái & ngoái vai 1 giây', tag: 'KIỂM TRA', accent: P.safety, bg: P.safetyBg, action: 'Đảm bảo vạch nét đứt và không có xe phía sau đang vượt lên ở vùng điểm mù 7-8h.' },
          { title: 'Bước 3 · Tăng tốc vượt dứt khoát (không đi song song rề rà)', tag: 'ĐANG VƯỢT', accent: P.guide, bg: P.guideBg, action: 'Đạp ga đều ở cấp số có lực kéo tốt. Thấy bất thường -> HỦY VƯỢT ngay lập tức.' },
          { title: 'Bước 4 · Thấy trọn 2 đèn pha xe sau trong gương giữa mới nhập lại', tag: 'ĐỦ KHOẢNG', accent: P.safe, bg: P.safeBg, action: 'Bật xi nhan phải và nhập làn mượt, tuyệt đối không tạt cắt đầu xe tải.' },
          { title: 'Bước 5 · Trả thẳng giữa làn, tắt xi nhan & ổn định tốc độ', tag: 'HOÀN TẤT', accent: P.safe, bg: P.safeBg, action: 'Lên lại số phù hợp với tốc độ hành trình và giữ đều khoảng đệm phía trước.' },
        ],
      );

    /* ==================== NHÓM G ==================== */
    case 'reverse-golden-rules':
      return drawSimplePanelPdf(
        doc,
        ctx,
        '3 nguyên tắc vàng khi lùi xe số sàn',
        96,
        'Đánh lái lùi chậm rãi bằng rà côn nhẹ; dừng hẳn xe mới vào số R.',
        (x, y, w, h) => {
          const rules = [
            ['1. CHẬM HẾT MỨC', 'Chỉ rà côn số R, không mớm ga bừa.', P.guide, P.guideBg],
            ['2. ĐUÔI THEO LÁI', 'Đánh trái -> đuôi trái; đánh phải -> đuôi phải.', P.safe, P.safeBg],
            ['3. COI CHỪNG MŨI XE', 'Đầu xe văng rộng ngược chiều đuôi xe!', P.danger, P.dangerBg],
          ];
          const bw = (w - 36) / 3;
          rules.forEach(([t, d, col, bg], i) => {
            const bx = x + 10 + i * (bw + 8);
            doc.roundedRect(bx, y + 12, bw, h - 24, 5).fillAndStroke(bg, col);
            doc.font('Bold').fontSize(9.5).fillColor(col).text(t, bx + 8, y + 24, { width: bw - 16 });
            doc.font('Regular').fontSize(8.8).fillColor(P.text).text(d, bx + 8, y + 46, { width: bw - 16 });
          });
        },
      );

    case 'reverse-straight-correct':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Lùi thẳng & cách chỉnh sửa lệch đuôi xe',
        [
          { title: 'Khung 1 · Canh 2 gương song song vạch biên khi lùi thẳng', tag: 'LÙI ĐÚNG', accent: P.safe, bg: P.safeBg, action: 'Xoay vô lăng biên độ rất nhỏ (15-30 độ), vừa song song là trả thẳng bánh ngay.' },
          { title: 'Khung 2 · Đuôi lệch PHẢI -> đánh lái TRÁI kéo đuôi về giữa', tag: 'SỬA LỆCH', accent: P.safety, bg: P.safetyBg, action: 'Quy tắc dễ nhớ: muốn đuôi kéo về bên nào thì xoay vô lăng về phía đó.' },
        ],
      );

    case 'slope-park-wheel-angle':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Góc đánh bánh trước khi đỗ xe trên dốc (Điều 18)',
        [
          {
            title: 'Khung 1 · Đỗ LÊN DỐC có bó vỉa -> đánh bánh RA NGOÀI (sang trái)',
            tag: 'LÊN DỐC',
            accent: P.safe,
            bg: P.safeBg,
            action: 'Kéo chắc phanh tay + cài số 1 (chống trôi) + chèn bánh nếu dốc gắt. Nếu trôi lùi, lốp trước tỳ vào bó vỉa.',
            draw: (x, y, w, h) => {
              doc.rect(x + 16, y + 6, w - 32, 14).fill(P.curb);
              doc.rect(x + 16, y + 20, w - 32, h - 26).fill(P.road);
              drawTopDownCarPdf(doc, x + w / 2, y + 42, 28, 56, P.safe, 'LÊN DỐC', 90, -24);
            },
          },
          {
            title: 'Khung 2 · Đỗ XUỐNG DỐC có bó vỉa -> đánh bánh VÀO LỀ (sang phải)',
            tag: 'XUỐNG DỐC',
            accent: P.safety,
            bg: P.safetyBg,
            action: 'Kéo chắc phanh tay + cài số R + chèn bánh nếu không có bó vỉa hoặc dốc gắt.',
            draw: (x, y, w, h) => {
              doc.rect(x + 16, y + 6, w - 32, 14).fill(P.curb);
              doc.rect(x + 16, y + 20, w - 32, h - 26).fill(P.road);
              drawTopDownCarPdf(doc, x + w / 2, y + 42, 28, 56, P.safety, 'XUỐNG DỐC', 90, 24);
            },
          },
        ],
      );

    /* ==================== NHÓM H ==================== */
    case 'pedestrian-child-cross':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Nhường người đi bộ khi xe làn bên dừng đột ngột',
        'Không vượt mù qua vạch đi bộ khi xe làn bên cạnh đã dừng lại nhường đường (phạt nặng theo NĐ 168/2024).',
        'TRÁI - Vạch đi bộ bị che khuất',
        'PHẢI - Dừng chờ ngang xe bên cạnh',
        (x, y, w, h) => {
          doc.rect(x + w * 0.18, y + h * 0.4, 46, 32).fill('#64748B');
          doc.circle(x + w * 0.48, y + h * 0.56, 5).fill(P.danger);
          doc.font('Bold').fontSize(7).fillColor(P.danger).text('DỪNG NGAY!', x + w * 0.56, y + h * 0.46, { width: 70 });
        },
        (x, y, w, h) => {
          doc.rect(x + 18, y + 6, w - 36, h - 12).fill(P.road);
          for (let zx = x + 32; zx < x + w - 42; zx += 24) {
            doc.rect(zx, y + 36, 14, 18).fill(P.white);
          }
          drawTopDownCarPdf(doc, x + 76, y + 80, 28, 46, '#64748B', 'DỪNG');
          drawTopDownCarPdf(doc, x + 152, y + 84, 28, 46, P.danger, 'BẠN');
        },
      );

    case 'night-glare-avert':
      return drawSplitViewCard(
        doc,
        ctx,
        'SPLIT-VIEW · Tránh chói đèn pha đối diện ban đêm',
        'Không nhìn thẳng đèn pha ngược chiều: hạ pha (đèn cốt), giảm ga và nhìn chếch xuống mép vạch phải.',
        'TRÁI - Đèn pha chói ngược chiều',
        'PHẢI - Chuyển điểm nhìn về mép lề phải',
        (x, y, w, h) => {
          doc.circle(x + w * 0.3, y + h * 0.52, 16).fill('#FEF9C3');
          doc.lineWidth(2.5).strokeColor(P.sight).dash(4, { space: 2 });
          doc.moveTo(x + w * 0.5, y + h * 0.72).lineTo(x + w * 0.78, y + h * 0.56).stroke();
          doc.undash();
        },
        (x, y, w, h) => {
          doc.rect(x + 18, y + 6, w - 36, h - 12).fill('#1E293B');
          drawTopDownCarPdf(doc, x + 68, y + 34, 26, 40, P.danger, 'CHÓI', 180);
          drawTopDownCarPdf(doc, x + 156, y + 82, 26, 40, P.guide, 'BẠN');
          doc.lineWidth(2).strokeColor(P.sight).dash(4, { space: 3 });
          doc.moveTo(x + 156, y + 60).lineTo(x + w - 24, y + 26).stroke();
          doc.undash();
        },
        { sky: '#0F172A', road: '#1E293B', leftMirror: false, rightMirror: false },
      );

    case 'fog-rain-smoke-pov':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Mưa lớn, sương mù & khói rơm rạ giảm tầm nhìn',
        96,
        'Tuyệt đối KHÔNG bật đèn pha chiếu xa trong sương/mưa dày vì ánh sáng phản ngược gây lóa mù.',
        (x, y, w, h) => {
          const cols = [
            ['1. GIẢM TỐC SÂU', 'Đi đủ dừng trong tầm mắt còn nhìn thấy.', P.danger, P.dangerBg],
            ['2. ĐÈN CỐT + SƯƠNG MÙ', 'KHÔNG bật pha chiếu xa gây lóa ngược.', P.safety, P.safetyBg],
            ['3. KHÔNG DỪNG GIỮA ĐƯỜNG', 'Cần dừng phải bật cảnh báo tấp hẳn lề.', P.safe, P.safeBg],
          ];
          const bw = (w - 36) / 3;
          cols.forEach(([t, d, col, bg], i) => {
            const bx = x + 10 + i * (bw + 8);
            doc.roundedRect(bx, y + 12, bw, h - 24, 5).fillAndStroke(bg, col);
            doc.font('Bold').fontSize(9).fillColor(col).text(t, bx + 8, y + 24, { width: bw - 16 });
            doc.font('Regular').fontSize(8.6).fillColor(P.text).text(d, bx + 8, y + 46, { width: bw - 16 });
          });
        },
      );

    case 'hydroplane-wet-road':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Phòng & thoát trượt nước (aquaplaning)',
        96,
        'Khi vô lăng nhẹ bẫng trên vũng nước: nhả ga từ từ, giữ thẳng lái chờ lốp tự bám lại.',
        (x, y, w, h) => {
          const half = (w - 28) / 2;
          doc.roundedRect(x + 10, y + 10, half, h - 20, 5).fillAndStroke(P.dangerBg, P.danger);
          doc.font('Bold').fontSize(9.5).fillColor(P.danger).text('[Sai] Phanh gấp & đánh lái', x + 20, y + 22, { width: half - 20 });
          doc.font('Regular').fontSize(8.8).fillColor(P.text).text('Bánh mất bám nước -> quay đầu, trượt khỏi làn.', x + 20, y + 44, { width: half - 20 });
          const rx = x + 18 + half;
          doc.roundedRect(rx, y + 10, half, h - 20, 5).fillAndStroke(P.safeBg, P.safe);
          doc.font('Bold').fontSize(9.5).fillColor(P.safe).text('[Đúng] Nhả ga & giữ thẳng lái', rx + 10, y + 22, { width: half - 20 });
          doc.font('Regular').fontSize(8.8).fillColor(P.text).text('Để xe giảm tốc tự nhiên cho tới khi vô lăng nặng bám lại.', rx + 10, y + 44, { width: half - 20 });
        },
      );

    case 'flood-water-depth':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Mực nước ngập an toàn vs nguy cơ thủy kích',
        106,
        'Chết máy giữa nước sâu: TUYỆT ĐỐI KHÔNG ĐỀ LẠI để tránh cong tay biên (thủy kích).',
        (x, y, w, h) => {
          doc.rect(x + 20, y + h - 16, w - 40, 8).fill(P.roadLight);
          doc.roundedRect(x + 90, y + 36, 170, 38, 6).fill(P.navy);
          doc.circle(x + 126, y + 76, 14).fill('#1E293B');
          doc.circle(x + 224, y + 76, 14).fill('#1E293B');
          doc.rect(x + 20, y + 74, w - 40, 16).fill('#38BDF8');
          doc.font('Bold').fontSize(9).fillColor(P.safe).text('Dưới nửa bánh: đi chậm đều ga số 1', x + 290, y + 62, { width: 205 });
          doc.font('Bold').fontSize(9).fillColor(P.danger).text('Trên nửa bánh: QUAY ĐẦU! Không liều', x + 290, y + 34, { width: 205 });
        },
      );

    case 'fallen-cargo-cattle':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Hàng rơi đột ngột & gia súc băng đường',
        [
          { title: 'Khung 1 · Hàng rơi giữa đường -> PHANH THẲNG trước', tag: 'VẬT CẢN', accent: P.danger, bg: P.dangerBg, action: 'Hạ tốc độ tối đa trên đường thẳng. Chỉ lách sang làn bên khi đã liếc gương thấy làn trống 100%.' },
          { title: 'Khung 2 · Gia súc băng đường -> giảm tốc sớm, KHÔNG bấm còi to', tag: 'GIA SÚC', accent: P.safety, bg: P.safetyBg, action: 'Còi to làm trâu/bò hoảng loạn chạy ngược về mũi xe; chờ qua hẳn ở tốc độ thấp.' },
        ],
      );

    case 'tire-blowout-bulge':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Lốp phồng rộp & xử lý nổ lốp khi đang chạy',
        [
          { title: 'Khung 1 · Phát hiện lốp phồng / rạn nứt thành lốp', tag: 'PHÒNG NGỪA', accent: P.safety, bg: P.safetyBg, action: 'Thành lốp bị đứt bố thép -> thay ngay, không cố chạy cao tốc hay vá nguội.' },
          { title: 'Khung 2 · Nổ lốp lúc chạy: GHÌ CHẶT LÁI THẲNG, nhả ga từ từ', tag: 'KHẨN CẤP', accent: P.danger, bg: P.dangerBg, action: 'CẤM đạp phanh gấp. Chờ xe giảm tốc tự nhiên, bật cảnh báo rồi rà phanh nhẹ tấp lề.' },
        ],
      );

    case 'brake-fade-mat-jam':
      return drawStepFramesPdf(
        doc,
        ctx,
        'SƠ ĐỒ TỪNG BƯỚC · Phòng cháy phanh đèo & xử lý kẹt thảm chân ga',
        [
          { title: 'Khung 1 · Xuống dốc dài: về số thấp (PHANH ĐỘNG CƠ)', tag: 'PHÒNG CHÁY PHANH', accent: P.guide, bg: P.guideBg, action: 'Lên số nào xuống số đó (số 2-3); nhấp phanh từng nhịp ngắn thay vì rà lì liên tục.' },
          { title: 'Khung 2 · Thảm lót kẹt chân ga -> ĐẠP HẾT CÔN + đẩy về N ngay', tag: 'KẸT BÀN ĐẠP', accent: P.danger, bg: P.dangerBg, action: 'Ngắt lực truyền xuống bánh ngay bằng côn, chuyển về N, đạp phanh đều tấp lề an toàn.' },
        ],
      );

    case 'engine-overheat-hood':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Quá nhiệt động cơ (tuyệt đối KHÔNG mở nắp két nóng)',
        96,
        'Nhiệt độ nước làm mát đang sôi có áp suất cao — mở nắp sớm sẽ phụt hơi gây bỏng nặng.',
        (x, y, w, h) => {
          doc.roundedRect(x + 12, y + 10, w - 24, h - 20, 5).fillAndStroke(P.dangerBg, P.danger);
          doc.font('Bold').fontSize(10).fillColor(P.danger).text('1. Tắt điều hòa, bật sưởi tối đa hạ nhiệt', x + 26, y + 22, { width: w - 52 });
          doc.font('Bold').fontSize(10).fillColor(P.navy).text('2. Tấp lề an toàn, tắt máy & chờ động cơ nguội hẳn', x + 26, y + 44, { width: w - 52 });
          doc.font('Bold').fontSize(10).fillColor(P.danger).text('3. KHÔNG MỞ NẮP két nước khi còn bốc hơi nóng!', x + 26, y + 66, { width: w - 52 });
        },
      );

    case 'highway-breakdown-150m':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'SƠ ĐỒ LUẬT 36/2024 (Điều 25 K2) · Sự cố trên cao tốc: đặt cảnh báo >= 150 m',
        96,
        'Bật đèn cảnh báo, đưa xe vào làn dừng khẩn cấp, đặt biển >=150 m phía sau và đứng NGOÀI lan can thép.',
        (x, y, w, h) => {
          doc.rect(x + 10, y + 12, w - 20, 62).fill(P.road);
          doc.rect(x + 10, y + 52, w - 20, 22).fill(P.roadLight);
          // Biển cảnh báo
          doc.polygon([x + 110, y + 54], [x + 100, y + 72], [x + 120, y + 72]).fill(P.sight);
          doc.lineWidth(2.5).strokeColor('#34D399');
          doc.moveTo(x + 132, y + 63).lineTo(x + 360, y + 63).stroke();
          doc.font('Bold').fontSize(9.5).fillColor('#A7F3D0').text('>= 150 m (Điều 25 K2)', x + 190, y + 42, { width: 150, align: 'center', lineBreak: false });
          drawTopDownCarPdf(doc, x + 410, y + 62, 20, 44, P.safety, 'SỰ CỐ', 90);
          doc.font('Bold').fontSize(8.8).fillColor(P.safe).text('Người rời xe đứng NGOÀI lan can thép!', x + 280, y + 80, { width: 220, align: 'right', lineBreak: false });
        },
      );

    case 'drowsy-rest-stop':
      return drawSimplePanelPdf(
        doc,
        ctx,
        'Chu kỳ tỉnh táo & xử lý buồn ngủ đường dài',
        96,
        'Cà phê hay mở kính không thay thế được giấc ngủ — buồn ngủ phải vào trạm nghỉ chợp mắt 15-20 phút.',
        (x, y, w, h) => {
          doc.roundedRect(x + 18, y + 20, (w - 36) * 0.42, 24, 3).fill(P.safe);
          doc.roundedRect(x + 18 + (w - 36) * 0.42, y + 20, (w - 36) * 0.3, 24, 3).fill(P.sight);
          doc.roundedRect(x + 18 + (w - 36) * 0.72, y + 20, (w - 36) * 0.28, 24, 3).fill(P.danger);
          doc.font('Bold').fontSize(8.5).fillColor(P.white).text('Tỉnh táo (0-2 giờ)', x + 18, y + 28, { width: (w - 36) * 0.42, align: 'center', lineBreak: false });
          doc.font('Bold').fontSize(8.5).fillColor(P.navy).text('Mỏi mắt / ngáp', x + 18 + (w - 36) * 0.42, y + 28, { width: (w - 36) * 0.3, align: 'center', lineBreak: false });
          doc.font('Bold').fontSize(8.5).fillColor(P.white).text('Vi giấc ngủ!', x + 18 + (w - 36) * 0.72, y + 28, { width: (w - 36) * 0.28, align: 'center', lineBreak: false });
          doc.font('Bold').fontSize(9.2).fillColor(P.navy).text('Dấu hiệu nguy hiểm: chớp mắt nặng, lệch làn vô thức -> dừng nghỉ ngay 15-20 phút.', x + 18, y + 60, { width: w - 36 });
        },
      );

    default:
      return null;
  }
}
