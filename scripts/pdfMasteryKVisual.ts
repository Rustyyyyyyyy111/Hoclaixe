import { computePovLayout, type Pt } from '../src/data/povCabinGeometry';
import {
  DEFAULT_VIOS_CALIBRATION,
  computeViosCalibration,
} from '../src/data/viosGeometry';
import type { MasteryVisualSpec } from '../src/types/masteryK';

type PDFDoc = PDFKit.PDFDocument;

function safePdf(text: string): string {
  return text
    .replace(/→/g, '=>')
    .replace(/↔/g, '<=>')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/≈/g, '~');
}

function drawPoly(doc: PDFDoc, pts: Pt[]) {
  if (!pts.length) return;
  doc.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    doc.lineTo(pts[i][0], pts[i][1]);
  }
  doc.closePath();
}

function drawTopCar(
  doc: PDFDoc,
  cx: number,
  cy: number,
  angleDeg: number,
  scale: number,
  fill: string
) {
  const cw = 26 * scale;
  const ch = 54 * scale;
  doc.save();
  doc.translate(cx, cy);
  doc.rotate(angleDeg);
  doc.roundedRect(-cw / 2, -ch / 2, cw, ch, 5 * scale).fillAndStroke(fill, '#0F172A');
  // 2 gương ngoài
  doc.rect(-cw / 2 - 4 * scale, -ch * 0.18, 4 * scale, 5 * scale).fill('#0F172A');
  doc.rect(cw / 2, -ch * 0.18, 4 * scale, 5 * scale).fill('#0F172A');
  // Kính trước
  drawPoly(doc, [
    [-cw * 0.36, -ch * 0.22],
    [cw * 0.36, -ch * 0.22],
    [cw * 0.31, -ch * 0.05],
    [-cw * 0.31, -ch * 0.05],
  ]);
  doc.fill('#BAE6FD');
  doc.restore();
}

export function drawMasteryKVisualPdf(
  doc: PDFDoc,
  spec: MasteryVisualSpec,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const calib = computeViosCalibration(DEFAULT_VIOS_CALIBRATION);

  // Khung ngoài
  doc.save();
  doc.roundedRect(x, y, w, h, 6).fillAndStroke('#FFFFFF', '#CBD5E1');
  // Tiêu đề nhỏ trên cùng
  doc.rect(x + 1, y + 1, w - 2, 17).fill('#F8FAFC');
  doc.font('B').fontSize(8).fillColor('#0F2942').text(safePdf(spec.title), x + 8, y + 5, {
    width: w - 16,
    height: 12,
    ellipsis: true,
    lineBreak: false,
  });

  const bx = x + 6;
  const by = y + 21;
  const bw = w - 12;
  const bh = h - 36;

  if (spec.kind === 'pov-vios') {
    const layout = computePovLayout(bx, by, bw, bh, 0.38);
    // Nền kính cửa bên
    doc.rect(bx, by, bw, bh).fill(spec.preset === 'vn-night-glare' ? '#0F172A' : '#CBD5E1');
    // Kính chắn gió clipped
    doc.save();
    drawPoly(doc, layout.windshieldPoly);
    doc.clip();
    doc.rect(bx, by, bw, layout.horizonY - by).fill(spec.preset === 'vn-night-glare' ? '#1E293B' : '#DBEAFE');
    doc.rect(bx, layout.horizonY, bw, by + bh - layout.horizonY).fill('#CBD5E1');
    drawPoly(doc, layout.roadSurface);
    doc.fill(spec.preset === 'vn-night-glare' ? '#111827' : '#475569');
    doc.moveTo(layout.leftLaneTop[0], layout.leftLaneTop[1]).lineTo(layout.leftLaneBot[0], layout.leftLaneBot[1]).strokeColor('#F8FAFC').lineWidth(1.5).stroke();
    doc.moveTo(layout.rightLaneTop[0], layout.rightLaneTop[1]).lineTo(layout.rightLaneBot[0], layout.rightLaneBot[1]).strokeColor('#F8FAFC').lineWidth(1.5).stroke();
    doc.save();
    doc.dash(5, { space: 4 });
    doc.moveTo(layout.centerLineTop[0], layout.centerLineTop[1]).lineTo(layout.centerLineBot[0], layout.centerLineBot[1]).strokeColor('#FBBF24').lineWidth(1.2).stroke();
    doc.restore();

    // Đường ngắm căn bánh Vios
    if (spec.preset.startsWith('align-')) {
      const lx =
        layout.windshieldPoly[3][0] +
        (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) * calib.leftWheelWindshieldRatio;
      const rx =
        layout.windshieldPoly[3][0] +
        (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) * calib.rightWheelWindshieldRatio;
      doc.save();
      doc.dash(4, { space: 3 });
      doc.moveTo(lx, layout.dashSideY).lineTo(layout.vpX - 18, layout.horizonY + 4).strokeColor('#0EA5E9').lineWidth(2).stroke();
      doc.moveTo(rx, layout.dashSideY).lineTo(layout.vpX + 16, layout.horizonY + 4).strokeColor('#D95F02').lineWidth(2).stroke();
      doc.restore();
    } else {
      doc.save();
      doc.dash(4, { space: 3 });
      doc.moveTo(layout.wheel.cx, layout.dashCenterY - 12).lineTo(layout.vpX, layout.horizonY + 3).strokeColor('#10B981').lineWidth(1.8).stroke();
      doc.restore();
    }
    doc.restore();

    // Trần + 2 trụ A + đúng 3 gương (1 giữa + 2 ngoài trụ A)
    drawPoly(doc, layout.roofPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.leftAPillar);
    doc.fill('#0F172A');
    drawPoly(doc, layout.rightAPillar);
    doc.fill('#0F172A');

    // Gương giữa
    drawPoly(doc, layout.interiorMirrorStem);
    doc.fill('#0F172A');
    doc.roundedRect(layout.interiorMirrorHousing.x, layout.interiorMirrorHousing.y, layout.interiorMirrorHousing.w, layout.interiorMirrorHousing.h, 2).fill('#0F172A');
    doc.roundedRect(layout.interiorMirrorGlass.x, layout.interiorMirrorGlass.y, layout.interiorMirrorGlass.w, layout.interiorMirrorGlass.h, 1.5).fill('#94A3B8');

    // 2 gương ngoài
    drawPoly(doc, layout.leftMirror.sailPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.leftMirror.housingPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.leftMirror.glassPoly);
    doc.fill('#BAE6FD');
    drawPoly(doc, layout.leftMirror.egoFlankPoly);
    doc.fill('#475569');

    drawPoly(doc, layout.rightMirror.sailPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.rightMirror.housingPoly);
    doc.fill('#0F172A');
    drawPoly(doc, layout.rightMirror.glassPoly);
    doc.fill('#BAE6FD');
    drawPoly(doc, layout.rightMirror.egoFlankPoly);
    doc.fill('#475569');

    // Tapi, capo, gạt mưa, táp-lô, vô lăng, cần số
    drawPoly(doc, layout.leftDoorPanel);
    doc.fill('#1E293B');
    drawPoly(doc, layout.rightDoorPanel);
    doc.fill('#1E293B');
    drawPoly(doc, layout.hoodLip);
    doc.fill('#334155');
    doc.moveTo(layout.wiperLeft[0][0], layout.wiperLeft[0][1]).lineTo(layout.wiperLeft[1][0], layout.wiperLeft[1][1]).strokeColor('#0F172A').lineWidth(1.5).stroke();
    doc.moveTo(layout.wiperRight[0][0], layout.wiperRight[0][1]).lineTo(layout.wiperRight[1][0], layout.wiperRight[1][1]).strokeColor('#0F172A').lineWidth(1.5).stroke();
    drawPoly(doc, layout.dashPoly);
    doc.fill('#1E293B');
    drawPoly(doc, layout.consolePoly);
    doc.fill('#0F172A');
    doc.moveTo(layout.shifterShaft[0][0], layout.shifterShaft[0][1]).lineTo(layout.shifterShaft[1][0], layout.shifterShaft[1][1]).strokeColor('#CBD5E1').lineWidth(1.6).stroke();
    doc.circle(layout.shifterKnob.cx, layout.shifterKnob.cy, layout.shifterKnob.r).fill('#475569');
    doc.circle(layout.wheel.cx, layout.wheel.cy, layout.wheel.r).strokeColor('#475569').lineWidth(layout.wheel.rimW).stroke();
    doc.circle(layout.wheel.cx, layout.wheel.cy, layout.wheel.hubR).fill('#1E293B');
  } else if (spec.kind === 'top-down') {
    doc.rect(bx, by, bw, bh).fill('#E2E8F0');
    doc.rect(bx, by + bh * 0.22, bw, bh * 0.56).fill('#475569');
    doc.save();
    doc.dash(8, { space: 6 });
    doc.moveTo(bx, by + bh * 0.5).lineTo(bx + bw, by + bh * 0.5).strokeColor('#FBBF24').lineWidth(1.5).stroke();
    doc.restore();
    // Quỹ đạo đúng
    const shift = spec.steerDeg ? Math.max(-22, Math.min(22, spec.steerDeg * 0.06)) : 0;
    doc.moveTo(bx + bw * 0.14, by + bh * 0.65)
      .quadraticCurveTo(bx + bw * 0.5, by + bh * 0.65 + shift * 0.4, bx + bw * 0.88, by + bh * 0.52 + shift)
      .strokeColor('#34D399')
      .lineWidth(2.6)
      .stroke();
    // Quỹ đạo sai
    if (spec.wrongLabel) {
      doc.save();
      doc.dash(4, { space: 3 });
      doc.moveTo(bx + bw * 0.14, by + bh * 0.65)
        .quadraticCurveTo(bx + bw * 0.45, by + bh * 0.34, bx + bw * 0.88, by + bh * 0.30)
        .strokeColor('#F87171')
        .lineWidth(1.6)
        .stroke();
      doc.restore();
    }
    drawTopCar(doc, bx + bw * 0.25, by + bh * 0.64, 90 + (spec.steerDeg ? spec.steerDeg * 0.05 : 0), 0.72, '#0369A1');
    if (spec.rightLabel || spec.gearLabel) {
      doc.font('B').fontSize(7).fillColor('#0F2942').text(
        [spec.rightLabel, spec.gearLabel, spec.speedKmh ? `~${spec.speedKmh} km/h` : ''].filter(Boolean).join(' · '),
        bx + 6,
        by + 4,
        { width: bw - 12, lineBreak: false }
      );
    }
  } else if (spec.kind === 'side-view') {
    doc.rect(bx, by, bw, bh).fill('#EFF6FF');
    const gy = by + bh * 0.72;
    doc.rect(bx, gy, bw, bh - (gy - by)).fill('#64748B');
    // Xe nhìn ngang
    const cx = bx + bw * 0.24;
    const cy = gy - 28;
    drawPoly(doc, [
      [cx, cy + 22],
      [cx + 12, cy + 6],
      [cx + 58, cy + 6],
      [cx + 76, cy + 16],
      [cx + 92, cy + 22],
      [cx + 92, cy + 27],
      [cx, cy + 27],
    ]);
    doc.fillAndStroke('#0369A1', '#0F172A');
    doc.circle(cx + 22, gy - 1, 7).fill('#0F172A');
    doc.circle(cx + 72, gy - 1, 7).fill('#0F172A');
    if (spec.preset === 'vn-flood-depth') {
      doc.rect(bx, gy - 11, bw, 36).fillOpacity(0.4).fill('#0EA5E9').fillOpacity(1);
      doc.font('B').fontSize(7).fillColor('#0C4A6E').text('Tối đa dưới nửa bánh (~25–30 cm)', bx + 6, by + 6, { lineBreak: false });
    } else {
      doc.save();
      doc.dash(4, { space: 3 });
      doc.moveTo(cx + 52, cy + 11).lineTo(cx + 178, gy).strokeColor('#D95F02').lineWidth(1.5).stroke();
      doc.restore();
      doc.font('B').fontSize(7).fillColor('#9A3412').text(
        `Vùng mù trước ~${calib.frontBlindSpotM} m · Gầm ${calib.spec.groundClearanceMm} mm`,
        bx + bw * 0.45,
        by + 8,
        { width: bw * 0.52, lineBreak: false }
      );
    }
  } else if (spec.kind === 'compare') {
    const hw = (bw - 6) / 2;
    doc.roundedRect(bx, by + 4, hw, bh - 8, 4).fillAndStroke('#FEF2F2', '#FECACA');
    doc.font('B').fontSize(6.5).fillColor('#B91C1C').text('CÁCH SAI', bx + 6, by + 9, { lineBreak: false });
    doc.font('B').fontSize(7.5).fillColor('#0F2942').text(safePdf(spec.wrongLabel ?? ''), bx + 6, by + 20, { width: hw - 12, height: bh - 26 });

    const rx = bx + hw + 6;
    doc.roundedRect(rx, by + 4, hw, bh - 8, 4).fillAndStroke('#ECFDF5', '#A7F3D0');
    doc.font('B').fontSize(6.5).fillColor('#047857').text('CÁCH ĐÚNG', rx + 6, by + 9, { lineBreak: false });
    doc.font('B').fontSize(7.5).fillColor('#0F2942').text(safePdf(spec.rightLabel ?? ''), rx + 6, by + 20, { width: hw - 12, height: bh - 26 });
  } else if (spec.kind === 'step-strip') {
    const steps = spec.steps ?? [];
    const n = Math.max(1, steps.length);
    const gap = 4;
    const sw = (bw - gap * (n - 1)) / n;
    steps.forEach((st, idx) => {
      const sx = bx + idx * (sw + gap);
      const fill = st.tone === 'danger' ? '#FEF2F2' : st.tone === 'caution' ? '#FFFBEB' : st.tone === 'safe' ? '#ECFDF5' : '#F8FAFC';
      const stroke = st.tone === 'danger' ? '#FECACA' : st.tone === 'caution' ? '#FDE68A' : st.tone === 'safe' ? '#A7F3D0' : '#CBD5E1';
      doc.roundedRect(sx, by + 8, sw, bh - 16, 4).fillAndStroke(fill, stroke);
      doc.font('B').fontSize(7).fillColor('#0F2942').text(safePdf(st.label), sx + 4, by + 16, { width: sw - 8, align: 'center', height: 22 });
      doc.font('R').fontSize(6.5).fillColor('#475569').text(safePdf(st.cue), sx + 4, by + 39, { width: sw - 8, align: 'center', height: bh - 48 });
    });
  }

  // Chú thích ngắn dưới đáy
  doc.font('R').fontSize(6.8).fillColor('#475569').text(safePdf(spec.caption), x + 8, y + h - 13, {
    width: w - 16,
    height: 11,
    ellipsis: true,
    lineBreak: false,
  });
  doc.restore();
}
