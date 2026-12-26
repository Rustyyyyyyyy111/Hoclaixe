import { computePovLayout, type Pt } from '../src/data/povCabinGeometry';
import { DEFAULT_VIOS_CALIBRATION, computeViosCalibration } from '../src/data/viosGeometry';
import { SUPPLEMENTAL_3D_SPECS } from '../src/data/unifiedChaptersMeta';
import type { Supplemental3DId } from '../src/types/unifiedCurriculum';

type PDFDoc = PDFKit.PDFDocument;

function safePdf(text: string | undefined): string {
  if (!text) return '';
  return text
    .replace(/→/g, '=>')
    .replace(/↔/g, '<=>')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/≈/g, '~')
    .replace(/×/g, 'x')
    .replace(/–/g, '-')
    .replace(/—/g, '-');
}

function drawPoly(doc: PDFDoc, pts: Pt[]) {
  if (!pts.length) return;
  doc.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) doc.lineTo(pts[i][0], pts[i][1]);
  doc.closePath();
}

function drawViosTop(doc: PDFDoc, cx: number, cy: number, angleDeg: number, scale: number, fill: string, label?: string) {
  const cw = 26 * scale;
  const ch = 54 * scale;
  doc.save();
  doc.translate(cx, cy);
  doc.rotate(angleDeg);
  doc.roundedRect(-cw / 2 + 2, -ch / 2 + 2, cw, ch, 5 * scale).fill('#0F172A');
  doc.roundedRect(-cw / 2, -ch / 2, cw, ch, 5 * scale).fillAndStroke(fill, '#0F172A');
  doc.rect(-cw / 2 - 4 * scale, -ch * 0.18, 4 * scale, 5 * scale).fill('#0F172A');
  doc.rect(cw / 2, -ch * 0.18, 4 * scale, 5 * scale).fill('#0F172A');
  drawPoly(doc, [
    [-cw * 0.36, -ch * 0.22],
    [cw * 0.36, -ch * 0.22],
    [cw * 0.31, -ch * 0.05],
    [-cw * 0.31, -ch * 0.05],
  ]);
  doc.fill('#BAE6FD');
  if (label) {
    doc.font('B').fontSize(6.5 * scale).fillColor('#FFFFFF').text(safePdf(label), -cw / 2, -2, {
      width: cw,
      align: 'center',
      lineBreak: false,
    });
  }
  doc.restore();
}

export function drawSupplemental3DPdf(
  doc: PDFDoc,
  id: Supplemental3DId,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const spec = SUPPLEMENTAL_3D_SPECS[id];
  const calib = computeViosCalibration(DEFAULT_VIOS_CALIBRATION);

  doc.save();
  doc.roundedRect(x, y, w, h, 6).fillAndStroke('#FFFFFF', '#CBD5E1');
  // Thanh tiêu đề
  doc.rect(x + 1, y + 1, w - 2, 18).fill('#F8FAFC');
  doc.font('B').fontSize(8.2).fillColor('#0F2942').text(safePdf(spec.title), x + 8, y + 5, {
    width: w - 16,
    lineBreak: false,
  });

  const bx = x + 6;
  const by = y + 22;
  const bw = w - 12;
  const bh = h - 54;

  // Vẽ nội dung hình học theo id
  doc.save();
  doc.rect(bx, by, bw, bh).clip();

  if (id === 'ch5-vios-geom-cross') {
    const layout = computePovLayout(bx, by, bw, bh, 0.36);
    doc.rect(bx, by, bw, bh).fill('#CBD5E1');
    doc.save();
    drawPoly(doc, layout.windshieldPoly);
    doc.clip();
    doc.rect(bx, by, bw, layout.horizonY - by).fill('#DBEAFE');
    doc.rect(bx, layout.horizonY, bw, by + bh - layout.horizonY).fill('#94A3B8');
    drawPoly(doc, layout.roadSurface);
    doc.fill('#475569');
    doc.moveTo(layout.leftLaneTop[0], layout.leftLaneTop[1]).lineTo(layout.leftLaneBot[0], layout.leftLaneBot[1]).strokeColor('#FFFFFF').lineWidth(1.5).stroke();
    doc.moveTo(layout.rightLaneTop[0], layout.rightLaneTop[1]).lineTo(layout.rightLaneBot[0], layout.rightLaneBot[1]).strokeColor('#FFFFFF').lineWidth(1.5).stroke();
    const lx = layout.windshieldPoly[3][0] + (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) * calib.leftWheelWindshieldRatio;
    const rx = layout.windshieldPoly[3][0] + (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) * calib.rightWheelWindshieldRatio;
    doc.save();
    doc.dash(4, { space: 3 });
    doc.moveTo(lx, layout.dashSideY).lineTo(layout.vpX - 18, layout.horizonY + 4).strokeColor('#38BDF8').lineWidth(2).stroke();
    doc.moveTo(rx, layout.dashSideY).lineTo(layout.vpX + 16, layout.horizonY + 4).strokeColor('#F97316').lineWidth(2).stroke();
    doc.restore();
    doc.restore();
    drawPoly(doc, layout.roofPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.leftAPillar);
    doc.fill('#0F172A');
    drawPoly(doc, layout.rightAPillar);
    doc.fill('#0F172A');
    drawPoly(doc, layout.hoodLip);
    doc.fill('#E2E8F0');
    drawPoly(doc, layout.dashPoly);
    doc.fill('#1E293B');
    // Đúng 3 gương chuẩn
    drawPoly(doc, layout.interiorMirrorStem);
    doc.fill('#0F172A');
    doc.roundedRect(layout.interiorMirrorHousing.x, layout.interiorMirrorHousing.y, layout.interiorMirrorHousing.w, layout.interiorMirrorHousing.h, layout.interiorMirrorHousing.r).fill('#0F172A');
    doc.roundedRect(layout.interiorMirrorGlass.x, layout.interiorMirrorGlass.y, layout.interiorMirrorGlass.w, layout.interiorMirrorGlass.h, layout.interiorMirrorGlass.r).fill('#BAE6FD');
    drawPoly(doc, layout.leftMirror.housingPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.leftMirror.glassPoly);
    doc.fill('#BAE6FD');
    drawPoly(doc, layout.rightMirror.housingPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.rightMirror.glassPoly);
    doc.fill('#BAE6FD');
    doc.circle(layout.wheel.cx, layout.wheel.cy, layout.wheel.r).strokeColor('#0F172A').lineWidth(4).stroke();
  } else if (id === 'ch1-mirrors-blindspot') {
    doc.rect(bx, by, bw, bh).fill('#475569');
    doc.save();
    doc.dash(6, { space: 5 });
    doc.moveTo(bx + bw * 0.28, by).lineTo(bx + bw * 0.28, by + bh).strokeColor('#F8FAFC').lineWidth(1.2).stroke();
    doc.moveTo(bx + bw * 0.72, by).lineTo(bx + bw * 0.72, by + bh).strokeColor('#F8FAFC').lineWidth(1.2).stroke();
    doc.restore();
    // Vùng mù hai bên
    doc.fillOpacity(0.45);
    drawPoly(doc, [[bx + bw * 0.45, by + bh * 0.46], [bx + bw * 0.06, by + bh * 0.65], [bx + bw * 0.2, by + bh], [bx + bw * 0.44, by + bh * 0.62]]);
    doc.fill('#EF4444');
    drawPoly(doc, [[bx + bw * 0.55, by + bh * 0.46], [bx + bw * 0.94, by + bh * 0.65], [bx + bw * 0.8, by + bh], [bx + bw * 0.56, by + bh * 0.62]]);
    doc.fill('#EF4444');
    // Vùng gương giữa
    drawPoly(doc, [[bx + bw * 0.47, by + bh * 0.6], [bx + bw * 0.38, by + bh], [bx + bw * 0.62, by + bh], [bx + bw * 0.53, by + bh * 0.6]]);
    doc.fill('#0EA5E9');
    doc.fillOpacity(1);
    drawViosTop(doc, bx + bw / 2, by + bh * 0.48, 0, 1.0, '#0369A1', 'VIOS');
    doc.font('B').fontSize(7.5).fillColor('#FFFFFF').text('Diem mu trai', bx + 16, by + bh * 0.72);
    doc.font('B').fontSize(7.5).fillColor('#FFFFFF').text('Diem mu phai', bx + bw - 74, by + bh * 0.72);
  } else if (id === 'ch7-truck-blind-3d') {
    doc.rect(bx, by, bw, bh).fill('#475569');
    doc.fillOpacity(0.42);
    doc.rect(bx + bw * 0.68, by + bh * 0.34, bw * 0.24, bh * 0.32).fill('#EF4444');
    doc.rect(bx + bw * 0.08, by + bh * 0.34, bw * 0.22, bh * 0.32).fill('#EF4444');
    doc.rect(bx + bw * 0.26, by + bh * 0.68, bw * 0.48, bh * 0.24).fill('#F97316');
    doc.rect(bx + bw * 0.3, by + bh * 0.08, bw * 0.38, bh * 0.24).fill('#F97316');
    doc.fillOpacity(1);
    doc.roundedRect(bx + bw * 0.3, by + bh * 0.36, bw * 0.28, bh * 0.28, 3).fillAndStroke('#CBD5E1', '#0F172A');
    doc.roundedRect(bx + bw * 0.59, by + bh * 0.37, bw * 0.09, bh * 0.26, 3).fillAndStroke('#DC2626', '#0F172A');
    doc.font('B').fontSize(7.5).fillColor('#0F2942').text('XE TAI / CONT', bx + bw * 0.31, by + bh * 0.48, { width: bw * 0.26, align: 'center' });
    doc.font('B').fontSize(7).fillColor('#FFFFFF').text('Mu duoi', bx + bw * 0.11, by + bh * 0.48);
    doc.font('B').fontSize(7).fillColor('#FFFFFF').text('Mu mui', bx + bw * 0.74, by + bh * 0.48);
    doc.font('B').fontSize(7).fillColor('#FFFFFF').text('Mu phai rat rong', bx + bw * 0.35, by + bh * 0.78);
    drawViosTop(doc, bx + bw * 0.14, by + bh * 0.18, 90, 0.7, '#047857', 'AN TOAN');
  } else if (id === 'ch8-abs-trajectory-3d') {
    doc.rect(bx, by, bw, bh).fill('#F8FAFC');
    const colW = (bw - 12) / 2;
    doc.roundedRect(bx + 2, by + 4, colW, bh - 8, 5).fillAndStroke('#FEF2F2', '#FCA5A5');
    doc.font('B').fontSize(8).fillColor('#B91C1C').text('KHONG CO ABS', bx + 2, by + 10, { width: colW, align: 'center' });
    doc.rect(bx + 18, by + 26, colW - 32, bh - 62).fill('#475569');
    doc.rect(bx + colW / 2 - 18, by + 34, 36, 12).fill('#D95F02');
    doc.save().dash(4, { space: 2 }).moveTo(bx + colW / 2, by + bh - 44).lineTo(bx + colW / 2, by + 48).strokeColor('#EF4444').lineWidth(3).stroke().restore();
    doc.font('R').fontSize(7.2).fillColor('#7F1D1D').text('Khoa banh => truot thang', bx + 4, by + bh - 28, { width: colW - 4, align: 'center' });

    const rx = bx + colW + 10;
    doc.roundedRect(rx, by + 4, colW, bh - 8, 5).fillAndStroke('#ECFDF5', '#6EE7B7');
    doc.font('B').fontSize(8).fillColor('#065F46').text('CO ABS', rx, by + 10, { width: colW, align: 'center' });
    doc.rect(rx + 16, by + 26, colW - 32, bh - 62).fill('#475569');
    doc.rect(rx + colW / 2 - 18, by + 34, 36, 12).fill('#D95F02');
    doc.moveTo(rx + colW / 2, by + bh - 44).bezierCurveTo(rx + colW / 2, by + 66, rx + colW * 0.72, by + 60, rx + colW * 0.72, by + 32).strokeColor('#10B981').lineWidth(3).stroke();
    doc.font('R').fontSize(7.2).fillColor('#065F46').text('Giu chat & danh lai ne duoc', rx + 2, by + bh - 28, { width: colW - 4, align: 'center' });
  } else if (id === 'ch9-parallel-curb-3d') {
    doc.rect(bx, by, bw, bh).fill('#475569');
    doc.rect(bx, by + bh * 0.74, bw, bh * 0.26).fill('#CBD5E1');
    doc.font('B').fontSize(7.5).fillColor('#0F2942').text('Bo via cao & ranh thoat nuoc', bx + 8, by + bh * 0.84, { width: bw - 16, align: 'center' });
    drawViosTop(doc, bx + bw * 0.18, by + bh * 0.56, 90, 0.85, '#64748B', 'SAU');
    drawViosTop(doc, bx + bw * 0.82, by + bh * 0.56, 90, 0.85, '#64748B', 'TRUOC');
    drawViosTop(doc, bx + bw * 0.5, by + bh * 0.56, 90, 0.85, '#0369A1', 'VIOS');
    doc.moveTo(bx + bw * 0.5, by + bh * 0.65).lineTo(bx + bw * 0.5, by + bh * 0.74).strokeColor('#FBBF24').lineWidth(2.5).stroke();
    doc.font('B').fontSize(7.5).fillColor('#FEF08A').text('Ho le 20-30 cm', bx + bw * 0.54, by + bh * 0.64);
  } else if (id === 'ch6-etc-barrier-3d') {
    doc.rect(bx, by, bw, bh).fill('#475569');
    doc.rect(bx, by, bw, 20).fill('#0F2942');
    doc.font('B').fontSize(7.5).fillColor('#FFFFFF').text('LAN ETC · DUOI 20-30 KM/H', bx + 6, by + 6, { width: bw - 12, align: 'center' });
    doc.rect(bx + bw * 0.72, by + 26, 8, bh - 44).fill('#0F172A');
    doc.save().dash(5, { space: 4 }).moveTo(bx + bw * 0.72 + 4, by + 30).lineTo(bx + bw * 0.72 + 4, by + bh - 30).strokeColor('#EF4444').lineWidth(3.5).stroke().restore();
    drawViosTop(doc, bx + bw * 0.24, by + bh * 0.56, 90, 0.85, '#0369A1', 'EM');
    drawViosTop(doc, bx + bw * 0.58, by + bh * 0.56, 90, 0.82, '#64748B', 'TRUOC');
    doc.moveTo(bx + bw * 0.34, by + bh * 0.78).lineTo(bx + bw * 0.48, by + bh * 0.78).strokeColor('#10B981').lineWidth(2).stroke();
    doc.font('B').fontSize(7.5).fillColor('#A7F3D0').text('Giu ho 8-10 m', bx + bw * 0.32, by + bh * 0.82);
  } else if (id === 'ed-upshift-rpm-chart') {
    doc.rect(bx, by, bw, bh).fill('#F8FAFC');
    const gx = bx + 42, gy = by + 10, gw = bw - 56, gh = bh - 26;
    doc.rect(gx, gy, gw, gh).fillAndStroke('#FFFFFF', '#CBD5E1');
    doc.rect(gx, gy + gh * 0.42, gw, gh * 0.24).fill('#D1FAE5');
    doc.font('B').fontSize(6.5).fillColor('#065F46').text('Vung em (2.000-2.500 v/p)', gx + gw - 122, gy + 4, { width: 116, align: 'right' });
    [1000, 2000, 3000, 4000].forEach((rpm, i) => {
      const yy = gy + gh - 10 - i * (gh * 0.26);
      doc.moveTo(gx, yy).lineTo(gx + gw, yy).strokeColor('#E2E8F0').lineWidth(0.6).stroke();
      doc.font('R').fontSize(6.5).fillColor('#475569').text(String(rpm), bx + 2, yy - 3, { width: 36, align: 'right' });
    });
    const pts: Pt[] = [
      [gx, gy + gh - 8],
      [gx + gw * 0.16, gy + gh * 0.46],
      [gx + gw * 0.16, gy + gh * 0.72],
      [gx + gw * 0.34, gy + gh * 0.45],
      [gx + gw * 0.34, gy + gh * 0.68],
      [gx + gw * 0.56, gy + gh * 0.44],
      [gx + gw * 0.56, gy + gh * 0.65],
      [gx + gw * 0.78, gy + gh * 0.43],
      [gx + gw * 0.78, gy + gh * 0.62],
      [gx + gw * 0.96, gy + gh * 0.41],
    ];
    doc.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) doc.lineTo(pts[i][0], pts[i][1]);
    doc.strokeColor('#0369A1').lineWidth(2).stroke();
    [
      [pts[1][0], pts[1][1], '1=>2'],
      [pts[3][0], pts[3][1], '2=>3'],
      [pts[5][0], pts[5][1], '3=>4'],
      [pts[7][0], pts[7][1], '4=>5'],
    ].forEach(([cx, cy, lbl]) => {
      doc.circle(cx as number, cy as number, 3).fill('#D95F02');
      doc.font('B').fontSize(6.3).fillColor('#B84E00').text(lbl as string, (cx as number) - 10, (cy as number) - 11, { width: 22, align: 'center' });
    });
    [0, 20, 40, 60, 80, 100].forEach((spd) => {
      const xx = gx + (spd / 100) * gw;
      doc.moveTo(xx, gy).lineTo(xx, gy + gh).strokeColor('#E2E8F0').lineWidth(0.5).stroke();
      const txt = spd === 100 ? '100 km/h' : String(spd);
      doc.font('R').fontSize(6.2).fillColor('#475569').text(txt, xx - 18, gy + gh + 4, { width: 36, align: 'center', lineBreak: false });
    });
  } else if (id === 'ed-downshift-rpm-chart') {
    doc.rect(bx, by, bw, bh).fill('#F8FAFC');
    const gx = bx + 42, gy = by + 10, gw = bw - 56, gh = bh - 30;
    doc.rect(gx, gy, gw, gh).fillAndStroke('#FFFFFF', '#CBD5E1');
    doc.rect(gx, gy, gw, gh * 0.22).fill('#FEE2E2');
    doc.font('B').fontSize(6.3).fillColor('#B91C1C').text('Vung qua tua (nguy hiem)', gx + gw - 116, gy + 4, { width: 110, align: 'right' });
    [1000, 2000, 3000, 4000, 5000].forEach((rpm, i) => {
      const yy = gy + gh - 8 - i * (gh * 0.21);
      doc.moveTo(gx, yy).lineTo(gx + gw, yy).strokeColor('#E2E8F0').lineWidth(0.5).stroke();
      doc.font('R').fontSize(6.2).fillColor('#475569').text(String(rpm), bx + 2, yy - 3, { width: 36, align: 'right' });
    });
    // Sai - nét đứt đỏ
    doc.save().dash(4, { space: 3 }).moveTo(gx + 10, gy + gh * 0.62).lineTo(gx + gw * 0.34, gy + gh * 0.62).lineTo(gx + gw * 0.4, gy + gh * 0.08).lineTo(gx + gw * 0.65, gy + gh * 0.38).strokeColor('#DC2626').lineWidth(1.8).stroke().restore();
    // Phanh thuong - xanh dương
    doc.moveTo(gx + 10, gy + gh * 0.62).lineTo(gx + gw * 0.42, gy + gh * 0.78).lineTo(gx + gw * 0.58, gy + gh * 0.78).lineTo(gx + gw * 0.64, gy + gh * 0.48).lineTo(gx + gw * 0.9, gy + gh * 0.62).strokeColor('#0369A1').lineWidth(1.8).stroke();
    // Rev matching - xanh lá
    doc.moveTo(gx + 10, gy + gh * 0.62).lineTo(gx + gw * 0.36, gy + gh * 0.68).bezierCurveTo(gx + gw * 0.44, gy + gh * 0.32, gx + gw * 0.48, gy + gh * 0.46, gx + gw * 0.68, gy + gh * 0.62).strokeColor('#047857').lineWidth(2).stroke();
    doc.font('B').fontSize(6.2).fillColor('#DC2626').text('--- Lech RPM (giat)', gx + 4, gy + gh + 7, { lineBreak: false });
    doc.font('B').fontSize(6.2).fillColor('#0369A1').text('— Phanh => ve so (moi)', gx + 108, gy + gh + 7, { lineBreak: false });
    doc.font('B').fontSize(6.2).fillColor('#047857').text('— Rev Matching (nang cao)', gx + 224, gy + gh + 7, { lineBreak: false });
  } else if (id === 'ed-corner-timing-3d') {
    doc.rect(bx, by, bw, bh).fill('#475569');
    doc.rect(bx, by + 10, bw, bh * 0.42).fill('#334155');
    doc.rect(bx + bw * 0.34, by + bh * 0.52, bw * 0.32, bh * 0.48).fill('#334155');
    doc.rect(bx + bw * 0.66, by + bh * 0.52, bw * 0.34, bh * 0.48).fill('#CBD5E1');
    doc.save().dash(4, { space: 3 }).moveTo(bx + bw * 0.56, by + bh - 6).quadraticCurveTo(bx + bw * 0.58, by + bh * 0.52, bx + bw - 12, by + bh * 0.42).strokeColor('#DC2626').lineWidth(2).stroke().restore();
    doc.moveTo(bx + bw * 0.56, by + bh - 6).quadraticCurveTo(bx + bw * 0.58, by + bh * 0.36, bx + bw - 12, by + bh * 0.28).strokeColor('#10B981').lineWidth(2.6).stroke();
    doc.save().dash(4, { space: 3 }).moveTo(bx + bw * 0.56, by + bh - 6).quadraticCurveTo(bx + bw * 0.54, by + bh * 0.16, bx + bw - 12, by + bh * 0.14).strokeColor('#F59E0B').lineWidth(2).stroke().restore();
    drawViosTop(doc, bx + bw * 0.56, by + bh * 0.72, 0, 0.72, '#0369A1', 'VIOS');
    doc.font('B').fontSize(6.8).fillColor('#FCA5A5').text('Som: chem le sau', bx + 8, by + bh - 38);
    doc.font('B').fontSize(6.8).fillColor('#6EE7B7').text('Dung nhip: gon lan', bx + 8, by + bh - 26);
    doc.font('B').fontSize(6.8).fillColor('#FDE68A').text('Muon: lan lan doi dien', bx + 8, by + bh - 14);
  } else if (id === 'ed-vios-3lane-compare') {
    const colW = (bw - 16) / 3;
    [
      { lbl: 'Lech trai', off: -12, col: '#DC2626' },
      { lbl: 'Giua lan CHUAN', off: 0, col: '#047857' },
      { lbl: 'Lech phai', off: 12, col: '#D95F02' },
    ].forEach((c, idx) => {
      const cx = bx + idx * (colW + 8);
      doc.roundedRect(cx, by + 4, colW, bh - 8, 4).fillAndStroke('#475569', c.col);
      doc.rect(cx, by + 4, colW, 18).fill(c.col);
      doc.font('B').fontSize(7.2).fillColor('#FFFFFF').text(c.lbl, cx, by + 9, { width: colW, align: 'center' });
      doc.moveTo(cx + 16, by + 26).lineTo(cx + 16, by + bh - 14).strokeColor('#FBBF24').lineWidth(1.6).stroke();
      doc.moveTo(cx + colW - 16, by + 26).lineTo(cx + colW - 16, by + bh - 14).strokeColor('#FFFFFF').lineWidth(1.6).stroke();
      drawViosTop(doc, cx + colW / 2 + c.off, by + bh * 0.62, 0, 0.85, c.col === '#047857' ? '#0369A1' : '#64748B', 'VIOS');
    });
  } else if (id === 'ed-vios-9methods-error') {
    doc.rect(bx, by, bw, bh).fill('#F8FAFC');
    doc.moveTo(bx + 18, by + bh - 26).lineTo(bx + bw - 18, by + bh - 26).strokeColor('#334155').lineWidth(1.6).stroke();
    doc.circle(bx + 62, by + 26, 6).fill('#0369A1');
    doc.font('B').fontSize(7).fillColor('#0369A1').text('1,78 m', bx + 16, by + 22);
    doc.circle(bx + 62, by + 56, 6).fill('#D95F02');
    doc.font('B').fontSize(7).fillColor('#B84E00').text('1,60 m', bx + 16, by + 52);
    doc.moveTo(bx + 148, by + 68).lineTo(bx + 148, by + bh - 26).strokeColor('#0F2942').lineWidth(3).stroke();
    doc.save().dash(4, { space: 2 }).moveTo(bx + 68, by + 26).lineTo(bx + bw * 0.6, by + bh - 26).strokeColor('#0369A1').lineWidth(1.6).stroke().restore();
    doc.save().dash(4, { space: 2 }).moveTo(bx + 68, by + 56).lineTo(bx + bw * 0.84, by + bh - 26).strokeColor('#D95F02').lineWidth(1.6).stroke().restore();
    doc.moveTo(bx + bw * 0.6, by + bh - 18).lineTo(bx + bw * 0.84, by + bh - 18).strokeColor('#DC2626').lineWidth(2.4).stroke();
    doc.font('B').fontSize(7.2).fillColor('#DC2626').text('Do lech thuc te 15-35 cm!', bx + bw * 0.56, by + bh - 14, { width: bw * 0.34, align: 'center' });
  } else if (id === 'ed-launch-strip-3d' || id === 'ed-braking-stages-3d' || id === 'ed-stop-sequence-3d') {
    doc.rect(bx, by, bw, bh).fill('#F8FAFC');
    const items =
      id === 'ed-launch-strip-3d'
        ? [
            ['1. Diem bat', 'Rung nhe', '#D95F02'],
            ['2. Giu + Ga', '1-2 giay', '#0369A1'],
            ['3. Lan deu', 'Nha not con', '#047857'],
            ['4. Roi con', 'Gac chan trai', '#0F2942'],
          ]
        : id === 'ed-braking-stages-3d'
          ? [
              ['1. Cham nhe', '15-20% luc', '#0369A1'],
              ['2. Tang deu', '40-60% luc', '#D95F02'],
              ['3. Noi cuoi', 'Con 20-30%', '#047857'],
            ]
          : [
              ['1. Phanh truoc', '> 25 km/h', '#0369A1'],
              ['2. Cat con', '< 15 km/h', '#D95F02'],
              ['3. Noi dung', 'Sau vach', '#047857'],
              ['4. Ve N + tay', 'Den > 10s', '#0F2942'],
            ];
    const cw = (bw - (items.length + 1) * 8) / items.length;
    items.forEach(([t, sub, col], idx) => {
      const rx = bx + 8 + idx * (cw + 8);
      doc.roundedRect(rx, by + 16, cw, bh - 32, 5).fillAndStroke('#FFFFFF', col);
      doc.rect(rx, by + 16, cw, 20).fill(col);
      doc.font('B').fontSize(7.4).fillColor('#FFFFFF').text(t, rx + 2, by + 22, { width: cw - 4, align: 'center' });
      doc.font('B').fontSize(7.5).fillColor('#0F2942').text(sub, rx + 2, by + bh * 0.56, { width: cw - 4, align: 'center' });
    });
  } else {
    // Khung 3D gọn chuẩn cho các hình còn lại (bao gồm ed-pedal-travel-3d, ed-vios-eye-align, ed-vios-front-34, ed-vios-rear-34)
    doc.rect(bx, by, bw, bh).fill('#F1F5F9');
    const pad = 14;
    doc.roundedRect(bx + pad, by + 10, bw - pad * 2, bh - 20, 6).fillAndStroke('#FFFFFF', '#94A3B8');
    doc.roundedRect(bx + pad + 10, by + 20, 128, bh - 40, 6).fill('#E0F2FE');
    drawViosTop(
      doc,
      bx + pad + 74,
      by + bh / 2,
      id === 'ch5-offtracking-vios' ? 40 : id === 'ch6-diagonal-ramp-3d' ? 62 : id === 'ed-vios-rear-34' ? -34 : 0,
      0.9,
      '#0369A1',
      'VIOS',
    );
    if (id === 'ch5-offtracking-vios') {
      doc.save().dash(4, { space: 3 }).moveTo(bx + pad + 26, by + bh * 0.72).lineTo(bx + pad + 116, by + bh * 0.25).strokeColor('#F97316').lineWidth(2).stroke().restore();
    }
    if (id === 'ch7-flood-depth-vios') {
      doc.rect(bx + pad + 10, by + bh * 0.62, 128, bh * 0.24).fill('#0EA5E9');
    }
    if (id === 'ed-vios-front-34') {
      doc.rect(bx + pad + 16, by + bh * 0.7, 116, 14).fill('#94A3B8');
      doc.font('B').fontSize(6.5).fillColor('#0F2942').text('Gam ~133 mm', bx + pad + 16, by + bh * 0.72, { width: 116, align: 'center' });
    }
    const tx = bx + pad + 152;
    const tw = bw - pad * 2 - 166;
    doc.font('B').fontSize(8.8).fillColor('#0F2942').text(safePdf(spec.caption), tx, by + 26, { width: tw });
    doc.font('R').fontSize(7.8).fillColor('#334155').text(safePdf(spec.observeHint), tx, doc.y + 6, { width: tw });
    if (spec.calibrationNote) {
      doc.font('B').fontSize(7.2).fillColor('#B84E00').text(safePdf(spec.calibrationNote), tx, doc.y + 6, { width: tw });
    }
  }
  doc.restore();

  // Chú thích chân khung
  doc.font('R').fontSize(7.2).fillColor('#334155').text(
    safePdf(`${spec.caption}  |  Cần nhìn: ${spec.observeHint}`),
    x + 8,
    y + h - 28,
    { width: w - 16, height: 24, ellipsis: true },
  );
  doc.restore();
}
