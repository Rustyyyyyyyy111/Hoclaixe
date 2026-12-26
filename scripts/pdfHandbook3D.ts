import { drawRealisticPovCabinPdf } from './pdfPovCabin';
import type {
  HandbookEnv,
  HandbookHazardType,
  HandbookVisualScene,
  HandbookWeather,
} from '../src/types/handbook120';

export type PdfHandbookFrameMode = 'pov-detect' | 'controls' | 'trajectory' | 'stabilize';

function envPalette(env: HandbookEnv, weather: HandbookWeather) {
  if (weather === 'night') return { sky: '#0F172A', road: '#1F2937', land: '#0F1F2E' };
  if (weather === 'dusk') return { sky: '#FDBA74', road: '#334155', land: '#3F4F44' };
  if (weather === 'fog') return { sky: '#CBD5E1', road: '#475569', land: '#94A3B8' };
  if (weather === 'rain') return { sky: '#64748B', road: '#1E293B', land: '#365314' };
  switch (env) {
    case 'rural':
      return { sky: '#BAE6FD', road: '#475569', land: '#4D7C0F' };
    case 'highway':
      return { sky: '#93C5FD', road: '#334155', land: '#15803D' };
    case 'mountain':
      return { sky: '#BAE6FD', road: '#3F3F46', land: '#166534' };
    case 'national':
      return { sky: '#93C5FD', road: '#334155', land: '#3F6212' };
    case 'accident':
      return { sky: '#CBD5E1', road: '#334155', land: '#475569' };
    default:
      return { sky: '#DBEAFE', road: '#334155', land: '#64748B' };
  }
}

function drawPdfSedan(
  doc: PDFKit.PDFDocument,
  cx: number,
  baseY: number,
  scale: number,
  color: string,
  brake = false,
  headlights = false,
) {
  const vw = 30 * scale;
  const vh = 19 * scale;
  doc.save();
  doc.fillOpacity(0.4).ellipse(cx, baseY, vw * 0.54, vh * 0.14).fill('#020617');
  doc.fillOpacity(1);
  doc.roundedRect(cx - vw * 0.42, baseY - vh * 0.22, vw * 0.18, vh * 0.22, 1).fill('#020617');
  doc.roundedRect(cx + vw * 0.24, baseY - vh * 0.22, vw * 0.18, vh * 0.22, 1).fill('#020617');
  doc.polygon(
    [cx - vw * 0.48, baseY - vh * 0.14],
    [cx - vw * 0.45, baseY - vh * 0.56],
    [cx + vw * 0.45, baseY - vh * 0.56],
    [cx + vw * 0.48, baseY - vh * 0.14],
  ).fillAndStroke(color, '#0F172A');
  doc.polygon(
    [cx - vw * 0.36, baseY - vh * 0.54],
    [cx - vw * 0.25, baseY - vh * 0.96],
    [cx + vw * 0.25, baseY - vh * 0.96],
    [cx + vw * 0.36, baseY - vh * 0.54],
  ).fill(color);
  doc.polygon(
    [cx - vw * 0.3, baseY - vh * 0.57],
    [cx - vw * 0.21, baseY - vh * 0.89],
    [cx + vw * 0.21, baseY - vh * 0.89],
    [cx + vw * 0.3, baseY - vh * 0.57],
  ).fill('#BAE6FD');
  if (brake) {
    doc.rect(cx - vw * 0.44, baseY - vh * 0.5, vw * 0.18, vh * 0.13).fill('#EF4444');
    doc.rect(cx + vw * 0.26, baseY - vh * 0.5, vw * 0.18, vh * 0.13).fill('#EF4444');
  }
  if (headlights) {
    doc.circle(cx - vw * 0.32, baseY - vh * 0.42, vw * 0.16).fill('#FEF08A');
    doc.circle(cx + vw * 0.32, baseY - vh * 0.42, vw * 0.16).fill('#FEF08A');
  }
  doc.restore();
}

function drawPdfTruckOrBus(
  doc: PDFKit.PDFDocument,
  cx: number,
  baseY: number,
  scale: number,
  color: string,
  isBus: boolean,
  brake = false,
  headlights = false,
) {
  const vw = (isBus ? 34 : 32) * scale;
  const vh = (isBus ? 34 : 32) * scale;
  doc.save();
  doc.fillOpacity(0.4).ellipse(cx, baseY, vw * 0.56, vh * 0.08).fill('#020617');
  doc.fillOpacity(1);
  doc.rect(cx - vw * 0.44, baseY - vh * 0.14, vw * 0.16, vh * 0.14).fill('#020617');
  doc.rect(cx + vw * 0.28, baseY - vh * 0.14, vw * 0.16, vh * 0.14).fill('#020617');
  doc.rect(cx - vw * 0.5, baseY - vh * 0.96, vw, vh * 0.86).fillAndStroke(color, '#0F172A');
  doc.rect(cx - vw * 0.42, baseY - vh * 0.82, vw * 0.84, isBus ? vh * 0.34 : vh * 0.44).fill(isBus ? '#93C5FD' : '#F1F5F9');
  if (brake) {
    doc.rect(cx - vw * 0.46, baseY - vh * 0.28, vw * 0.18, vh * 0.08).fill('#EF4444');
    doc.rect(cx + vw * 0.28, baseY - vh * 0.28, vw * 0.18, vh * 0.08).fill('#EF4444');
  }
  if (headlights) {
    doc.circle(cx - vw * 0.32, baseY - vh * 0.22, vw * 0.12).fill('#FEF9C3');
    doc.circle(cx + vw * 0.32, baseY - vh * 0.22, vw * 0.12).fill('#FEF9C3');
  }
  doc.restore();
}

function drawPdfMoto(doc: PDFKit.PDFDocument, cx: number, baseY: number, scale: number, color: string) {
  const mw = 9 * scale;
  const mh = 22 * scale;
  doc.save();
  doc.rect(cx - mw * 0.2, baseY - mh * 0.42, mw * 0.4, mh * 0.42).fill('#0F172A');
  doc.rect(cx - mw * 0.45, baseY - mh * 0.68, mw * 0.9, mh * 0.28).fill(color);
  doc.lineWidth(Math.max(1, 1.4 * scale)).strokeColor('#0F172A').moveTo(cx - mw * 0.72, baseY - mh * 0.62).lineTo(cx + mw * 0.72, baseY - mh * 0.62).stroke();
  doc.circle(cx, baseY - mh * 0.9, mw * 0.34).fill('#F59E0B');
  doc.restore();
}

function drawPdfPedestrian(doc: PDFKit.PDFDocument, cx: number, baseY: number, scale: number, shirt = '#F97316') {
  const ph = 22 * scale;
  doc.save();
  doc.lineWidth(Math.max(1.2, 2 * scale)).strokeColor('#0F172A');
  doc.moveTo(cx - 1.5 * scale, baseY).lineTo(cx - 0.8 * scale, baseY - ph * 0.44).stroke();
  doc.moveTo(cx + 1.8 * scale, baseY).lineTo(cx + 0.8 * scale, baseY - ph * 0.44).stroke();
  doc.roundedRect(cx - 3.4 * scale, baseY - ph * 0.78, 6.8 * scale, ph * 0.38, 1.5).fill(shirt);
  doc.circle(cx, baseY - ph * 0.92, 2.8 * scale).fill('#FDE68A');
  doc.restore();
}

function drawPdfHazardScene(
  doc: PDFKit.PDFDocument,
  hazard: HandbookHazardType,
  side: HandbookVisualScene['hazardSide'],
  x: number,
  y: number,
  w: number,
  h: number,
  stabilized: boolean,
) {
  const s = (w / 120) * (stabilized ? 0.68 : 1);
  const cx = x + (side === 'left' ? w * 0.36 : side === 'right' ? w * 0.64 : w * 0.5);
  const baseY = y + h * (stabilized ? 0.49 : 0.61);

  switch (hazard) {
    case 'pedestrian':
    case 'child-ball':
      drawPdfPedestrian(doc, cx, baseY, s * 1.15, hazard === 'child-ball' ? '#EF4444' : '#F97316');
      if (hazard === 'child-ball') {
        doc.circle(cx + w * 0.08, baseY - h * 0.02, 2.8 * s).fill('#FACC15');
      }
      break;
    case 'motorbike-cut':
    case 'motorbike-parked':
    case 'bicycle':
      drawPdfMoto(doc, cx, baseY, s * 1.2, hazard === 'bicycle' ? '#0EA5E9' : '#1D4ED8');
      break;
    case 'bus-stop':
      drawPdfTruckOrBus(doc, x + w * 0.64, baseY, s * 0.95, '#0284C7', true, true);
      drawPdfPedestrian(doc, x + w * 0.49, baseY + h * 0.02, s * 0.85, '#EAB308');
      break;
    case 'truck-oncoming':
    case 'truck-blind':
    case 'wrong-way':
      drawPdfTruckOrBus(doc, cx, baseY, s * 0.95, hazard === 'wrong-way' ? '#B91C1C' : '#EA580C', false, false, hazard !== 'truck-blind');
      break;
    case 'livestock':
      doc.save();
      doc.ellipse(cx - 5 * s, baseY - 7 * s, 7 * s, 4.5 * s).fill('#92400E');
      doc.ellipse(cx + 8 * s, baseY - 7 * s, 6.5 * s, 4 * s).fill('#F8FAFC');
      doc.restore();
      break;
    case 'flood':
      doc.save();
      doc.fillOpacity(0.55).polygon([x + w * 0.08, y + h * 0.67], [x + w * 0.92, y + h * 0.67], [x + w * 0.72, y + h * 0.44], [x + w * 0.28, y + h * 0.44]).fill('#0284C7');
      doc.fillOpacity(1).restore();
      drawPdfSedan(doc, x + w * 0.5, y + h * 0.56, s * 0.75, '#64748B', true);
      break;
    case 'pothole':
      doc.ellipse(cx, baseY - h * 0.02, 13 * s, 4.5 * s).fillAndStroke('#020617', '#64748B');
      break;
    case 'landslide':
    case 'fallen-cargo':
      doc.polygon([cx - 14 * s, baseY], [cx - 6 * s, baseY - 12 * s], [cx + 6 * s, baseY - 14 * s], [cx + 15 * s, baseY]).fill(hazard === 'landslide' ? '#78716C' : '#B45309');
      break;
    case 'barrier-work':
      doc.rect(cx - 18 * s, baseY - 12 * s, 36 * s, 7 * s).fill('#F97316');
      doc.rect(cx - 12 * s, baseY - 12 * s, 6 * s, 7 * s).fill('#F8FAFC');
      doc.rect(cx + 4 * s, baseY - 12 * s, 6 * s, 7 * s).fill('#F8FAFC');
      break;
    case 'rail-crossing':
      doc.lineWidth(2.6 * s).strokeColor('#DC2626').moveTo(x + w * 0.24, baseY - 8 * s).lineTo(x + w * 0.76, baseY - 8 * s).stroke();
      doc.lineWidth(2.6 * s).strokeColor('#F8FAFC').dash(5, { space: 5 }).moveTo(x + w * 0.24, baseY - 8 * s).lineTo(x + w * 0.76, baseY - 8 * s).stroke().undash();
      break;
    case 'glare-highbeam':
      drawPdfSedan(doc, x + w * 0.44, baseY, s * 0.9, '#1E293B', false, true);
      doc.save().fillOpacity(0.36).circle(x + w * 0.44, baseY - 9 * s, 18 * s).fill('#FEF08A').restore();
      break;
    case 'crash-scene':
      drawPdfSedan(doc, cx - 5 * s, baseY, s * 0.95, '#B91C1C', true);
      drawPdfSedan(doc, cx + 12 * s, baseY - h * 0.03, s * 0.8, '#475569', true);
      break;
    default:
      drawPdfSedan(doc, cx, baseY, s * 1.0, '#DC2626', true);
      break;
  }
}

export function drawHandbook3DFramePdf(
  doc: PDFKit.PDFDocument,
  visual: HandbookVisualScene,
  mode: PdfHandbookFrameMode,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  if (mode === 'pov-detect' || mode === 'stabilize') {
    const pal = envPalette(visual.env, visual.weather);
    const stabilized = mode === 'stabilize';
    drawRealisticPovCabinPdf(
      doc,
      x,
      y,
      w,
      h,
      (sx, sy, sw, sh) => {
        drawPdfHazardScene(doc, visual.hazard, visual.hazardSide, sx, sy, sw, sh, stabilized);
        if (stabilized) {
          doc.save();
          doc.lineWidth(1.5).strokeColor('#10B981').dash(4, { space: 3 });
          doc.moveTo(sx + sw * 0.5, sy + sh * 0.66).lineTo(sx + sw * 0.5, sy + sh * 0.44).stroke();
          doc.undash().restore();
        }
      },
      {
        sky: pal.sky,
        road: pal.road,
        wheelAngleDeg: stabilized ? 0 : visual.wheel === 'slight-left' ? -14 : visual.wheel === 'slight-right' ? 14 : visual.wheel === 'left-turn' ? -28 : visual.wheel === 'right-turn' ? 28 : 0,
        leftMirrorScene: visual.leftMirrorAlert
          ? (mx, my, mw, mh) => {
              doc.circle(mx + mw * 0.42, my + mh * 0.62, Math.max(1.8, mw * 0.16)).fill('#EF4444');
            }
          : undefined,
        rightMirrorScene: visual.rightMirrorAlert
          ? (mx, my, mw, mh) => {
              doc.circle(mx + mw * 0.58, my + mh * 0.62, Math.max(1.8, mw * 0.16)).fill('#EF4444');
            }
          : undefined,
      },
    );
    return;
  }

  if (mode === 'controls') {
    doc.save();
    doc.roundedRect(x, y, w, h, 3).fillAndStroke('#F8FAFC', '#CBD5E1');
    const clutchOn = visual.pedal === 'clutch-brake' || visual.pedal === 'clutch-bite';
    const brakeOn = visual.pedal === 'brake-firm' || visual.pedal === 'brake-tap' || visual.pedal === 'clutch-brake';
    const gasOn = visual.pedal === 'gas-light';
    const pedals = [
      { l: 'C', px: x + w * 0.06, on: clutchOn, c: '#0369A1', bg: '#E0F2FE' },
      { l: 'P', px: x + w * 0.17, on: brakeOn, c: '#B91C1C', bg: '#FEE2E2' },
      { l: 'G', px: x + w * 0.28, on: gasOn, c: '#047857', bg: '#D1FAE5' },
    ];
    doc.font('Bold').fontSize(6.5).fillColor('#0F2942').text('C - P - G', x + w * 0.05, y + 6, { width: w * 0.34, align: 'center', lineBreak: false });
    for (const p of pedals) {
      doc.roundedRect(p.px, y + (p.on ? 24 : 20), w * 0.088, h * 0.44, 2).lineWidth(p.on ? 1.4 : 0.7).fillAndStroke(p.on ? p.bg : '#E2E8F0', p.on ? p.c : '#94A3B8');
      doc.font('Bold').fontSize(6.5).fillColor(p.on ? p.c : '#64748B').text(p.l, p.px, y + h * 0.74, { width: w * 0.088, align: 'center', lineBreak: false });
    }
    // H-pattern gear
    const gx = x + w * 0.46;
    const gy = y + h * 0.28;
    const gw = w * 0.2;
    const gh = h * 0.44;
    doc.font('Bold').fontSize(6.5).fillColor('#0F2942').text(`SỐ ${visual.gear}`, x + w * 0.41, y + 6, { width: w * 0.3, align: 'center', lineBreak: false });
    doc.lineWidth(1.8).strokeColor('#94A3B8');
    [0, 0.5, 1].forEach((u) => doc.moveTo(gx + gw * u, gy).lineTo(gx + gw * u, gy + gh).stroke());
    doc.moveTo(gx, gy + gh * 0.5).lineTo(gx + gw, gy + gh * 0.5).stroke();
    const gp: Record<string, [number, number]> = {
      '1': [0, 0], '2': [0, 1], '3': [0.5, 0], '4': [0.5, 1], '5': [1, 0], R: [1, 1], N: [0.5, 0.5],
    };
    const pos = gp[visual.gear] ?? [0.5, 0.5];
    doc.circle(gx + gw * pos[0], gy + gh * pos[1], 5.5).lineWidth(1.2).fillAndStroke('#0F2942', '#FACC15');
    doc.font('Bold').fontSize(6).fillColor('#FFFFFF').text(visual.gear, gx + gw * pos[0] - 5, gy + gh * pos[1] - 3.2, { width: 10, align: 'center', lineBreak: false });

    // Wheel
    const wx = x + w * 0.85;
    const wy = y + h * 0.5;
    const wr = Math.min(w * 0.095, h * 0.24);
    doc.font('Bold').fontSize(6.5).fillColor('#0F2942').text('LÁI', x + w * 0.72, y + 6, { width: w * 0.26, align: 'center', lineBreak: false });
    doc.lineWidth(3).strokeColor('#0F2942').circle(wx, wy, wr).stroke();
    doc.lineWidth(1.8).strokeColor('#334155').moveTo(wx - wr, wy).lineTo(wx + wr, wy).stroke();
    doc.moveTo(wx, wy).lineTo(wx, wy + wr).stroke();
    doc.circle(wx, wy, 3.2).fill('#1E293B');
    const sigTxt = visual.signal === 'left' ? 'XN TRÁI' : visual.signal === 'right' ? 'XN PHẢI' : visual.signal === 'hazard' ? 'CẢNH BÁO' : visual.signal === 'lights' ? 'ĐÈN CỐT' : '9–3';
    doc.font('Bold').fontSize(5.8).fillColor(visual.signal === 'hazard' ? '#B91C1C' : '#0369A1').text(sigTxt, x + w * 0.72, y + h * 0.82, { width: w * 0.26, align: 'center', lineBreak: false });
    doc.restore();
    return;
  }

  // Trajectory top-down 3D
  doc.save();
  doc.roundedRect(x, y, w, h, 3).clip();
  doc.rect(x, y, w, h).fill(visual.env === 'urban' ? '#CBD5E1' : '#DCFCE7');
  doc.rect(x + w * 0.18, y, w * 0.64, h).fill('#334155');
  doc.lineWidth(1.2).strokeColor('#F8FAFC').moveTo(x + w * 0.21, y).lineTo(x + w * 0.21, y + h).stroke();
  doc.moveTo(x + w * 0.79, y).lineTo(x + w * 0.79, y + h).stroke();
  doc.lineWidth(1.2).strokeColor('#FACC15').dash(4, { space: 3 }).moveTo(x + w * 0.5, y).lineTo(x + w * 0.5, y + h).stroke().undash();

  const hx = x + (visual.hazardSide === 'left' ? w * 0.34 : visual.hazardSide === 'right' ? w * 0.66 : w * 0.5);
  const hy = y + h * 0.28;
  doc.fillOpacity(0.32).ellipse(hx, hy, w * 0.14, h * 0.16).fillAndStroke('#EF4444', '#B91C1C');
  doc.fillOpacity(1);

  if (visual.trajectory === 'stop-line') {
    doc.lineWidth(2).strokeColor('#FACC15').moveTo(x + w * 0.22, y + h * 0.48).lineTo(x + w * 0.78, y + h * 0.48).stroke();
  }
  const tx = visual.trajectory === 'slight-left' || visual.trajectory === 'merge-left' ? x + w * 0.35 : visual.trajectory === 'slight-right' || visual.trajectory === 'merge-right' || visual.trajectory === 'pull-over' || visual.trajectory === 'yield-right' ? x + w * 0.66 : x + w * 0.5;
  const ty = visual.trajectory === 'stop-line' ? y + h * 0.5 : y + h * 0.16;
  doc.lineWidth(2.2).strokeColor('#10B981').dash(4, { space: 2.5 }).moveTo(x + w * 0.5, y + h * 0.62).quadraticCurveTo(x + w * 0.5, y + h * 0.44, tx, ty).stroke().undash();

  doc.roundedRect(x + w * 0.5 - 7, y + h * 0.62, 14, 24, 3).fillAndStroke('#0369A1', '#F8FAFC');
  doc.rect(x + w * 0.5 - 5, y + h * 0.66, 10, 5).fill('#BAE6FD');
  doc.restore();
}
