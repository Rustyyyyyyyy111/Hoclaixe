import {
  computePovLayout,
  type MirrorBox,
  type Pt,
} from '../src/data/povCabinGeometry';

type DrawFn = (x: number, y: number, w: number, h: number) => void;

export interface PdfCabinOpts {
  sky?: string;
  road?: string;
  horizonRatio?: number;
  showLeftMirror?: boolean;
  showRightMirror?: boolean;
  showRoadLines?: boolean;
  showWheel?: boolean;
  wheelAngleDeg?: number;
  leftMirrorScene?: DrawFn;
  rightMirrorScene?: DrawFn;
  /** Lớp mũi tên/đường dẫn hướng luôn vẽ TRÊN CÙNG (Layer 5) */
  overlayFn?: DrawFn;
}

const C = {
  headliner: '#64748B',
  headlinerDark: '#475569',
  pillar: '#1E293B',
  pillarTrim: '#334155',
  dashTop: '#1E293B',
  dashBody: '#0F172A',
  dashHighlight: '#334155',
  doorPanel: '#0F172A',
  doorAccent: '#1E293B',
  mirrorHousing: '#0F2942',
  mirrorBorder: '#475569',
  mirrorSky: '#BAE6FD',
  mirrorRoad: '#475569',
  egoFlank: '#E2E8F0',
  egoFlankShade: '#94A3B8',
  console: '#1E293B',
  consoleTrim: '#334155',
  chrome: '#CBD5E1',
  yellow: '#FACC15',
  sky: '#DBEAFE',
  road: '#475569',
  shoulder: '#94A3B8',
  border: '#CBD5E1',
} as const;

function fillPoly(doc: PDFKit.PDFDocument, pts: Pt[], color: string) {
  if (pts.length < 3) return;
  doc.polygon(...pts).fill(color);
}

function fillStrokePoly(
  doc: PDFKit.PDFDocument,
  pts: Pt[],
  fill: string,
  stroke: string,
  lw = 0.8,
) {
  if (pts.length < 3) return;
  doc.lineWidth(lw).polygon(...pts).fillAndStroke(fill, stroke);
}

function strokeLine(
  doc: PDFKit.PDFDocument,
  p1: Pt,
  p2: Pt,
  color: string,
  lw = 1,
) {
  doc.lineWidth(lw).strokeColor(color).lineCap('round').moveTo(p1[0], p1[1]).lineTo(p2[0], p2[1]).stroke();
}

/** Gương chiếu hậu NGOÀI TRÁI — hàm vẽ ĐỘC LẬP cho PDFKit (tuyệt đối không lật) */
function drawLeftExteriorMirrorPdf(
  doc: PDFKit.PDFDocument,
  m: MirrorBox,
  sceneFn?: DrawFn,
) {
  // Đế tam giác & tay gương nối vào trụ A ngoài trái
  fillPoly(doc, m.sailPoly, C.dashBody);
  fillPoly(doc, m.stalkPoly, '#020617');
  // Vỏ gương khí động học ngoài xe
  fillStrokePoly(doc, m.housingPoly, C.mirrorHousing, C.mirrorBorder, 0.9);
  // Mặt gương phản chiếu quay về mắt người lái
  doc.save();
  doc.polygon(...m.glassPoly).clip();
  doc.rect(m.glassRect.x - 1, m.glassRect.y - 1, m.glassRect.w + 2, m.glassHorizonY - m.glassRect.y + 1).fill(C.mirrorSky);
  doc.rect(m.glassRect.x - 1, m.glassHorizonY, m.glassRect.w + 2, m.glassRect.y + m.glassRect.h - m.glassHorizonY + 2).fill(C.mirrorRoad);
  // Vạch đường chéo xa trong gương trái (phản xạ ngược ra ngoài)
  doc.lineWidth(0.7).strokeColor('#E2E8F0').moveTo(m.glassRect.x + m.glassRect.w * 0.16, m.glassRect.y + m.glassRect.h).lineTo(m.glassRect.x + m.glassRect.w * 0.52, m.glassHorizonY).stroke();
  if (sceneFn) sceneFn(m.glassRect.x, m.glassRect.y, m.glassRect.w, m.glassRect.h);
  // Mép hông xe mình nằm bên PHẢI mặt gương trái (chuẩn quang học!)
  fillPoly(doc, m.egoFlankPoly, C.egoFlank);
  doc.restore();
  doc.lineWidth(0.55).strokeColor('#334155').polygon(...m.glassPoly).stroke();
}

/** Gương chiếu hậu NGOÀI PHẢI — hàm vẽ ĐỘC LẬP cho PDFKit (tuyệt đối không lật) */
function drawRightExteriorMirrorPdf(
  doc: PDFKit.PDFDocument,
  m: MirrorBox,
  sceneFn?: DrawFn,
) {
  // Đế tam giác & tay gương nối vào trụ A ngoài phải
  fillPoly(doc, m.sailPoly, C.dashBody);
  fillPoly(doc, m.stalkPoly, '#020617');
  // Vỏ gương khí động học ngoài xe
  fillStrokePoly(doc, m.housingPoly, C.mirrorHousing, C.mirrorBorder, 0.9);
  // Mặt gương phản chiếu quay về mắt người lái
  doc.save();
  doc.polygon(...m.glassPoly).clip();
  doc.rect(m.glassRect.x - 1, m.glassRect.y - 1, m.glassRect.w + 2, m.glassHorizonY - m.glassRect.y + 1).fill(C.mirrorSky);
  doc.rect(m.glassRect.x - 1, m.glassHorizonY, m.glassRect.w + 2, m.glassRect.y + m.glassRect.h - m.glassHorizonY + 2).fill(C.mirrorRoad);
  // Vạch đường chéo xa trong gương phải
  doc.lineWidth(0.7).strokeColor('#E2E8F0').moveTo(m.glassRect.x + m.glassRect.w * 0.84, m.glassRect.y + m.glassRect.h).lineTo(m.glassRect.x + m.glassRect.w * 0.48, m.glassHorizonY).stroke();
  if (sceneFn) sceneFn(m.glassRect.x, m.glassRect.y, m.glassRect.w, m.glassRect.h);
  // Mép hông xe mình nằm bên TRÁI mặt gương phải (chuẩn quang học!)
  fillPoly(doc, m.egoFlankPoly, C.egoFlank);
  doc.restore();
  doc.lineWidth(0.55).strokeColor('#334155').polygon(...m.glassPoly).stroke();
}

/**
 * Vẽ trọn bộ khung cabin POV sedan thực tế bằng PDFKit từ CÙNG hệ tọa độ computePovLayout().
 * Thứ tự z-order 5 lớp bắt buộc:
 *   1. Bầu trời + mặt đường + lề đường + vạch kẻ phối cảnh
 *   2. Vật thể / tình huống giao thông (sceneFn)
 *   3. Khung cabin (trần, 2 trụ A chéo, gương trong xe, capo, gạt mưa, táp-lô thấp, tapi cửa, đồng hồ, màn hình, bệ số sàn, vô lăng)
 *   4. Gương chiếu hậu NGOÀI trái/phải gắn chân ở mép ngoài 2 trụ A (ngoài kính lái 100%)
 *   5. Mũi tên / vạch dẫn hướng (overlayFn)
 */
export function drawRealisticPovCabinPdf(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  w: number,
  h: number,
  sceneFn: DrawFn,
  opts?: PdfCabinOpts,
) {
  const g = computePovLayout(x, y, w, h, opts?.horizonRatio ?? 0.36);
  const compact = w < 110;
  const radius = compact ? 3 : 4;

  doc.save();
  doc.roundedRect(x, y, w, h, radius).clip();

  // ---- LỚP 1: Nền trời + lề đường + mặt đường phối cảnh full-bleed (xuyên qua cả kính lái & 2 kính bên) ----
  doc.rect(x, y, w, g.horizonY - y + 1).fill(opts?.sky ?? C.sky);
  doc.rect(x, g.horizonY, w, h - (g.horizonY - y)).fill(opts?.road ?? C.road);

  // Dải lề cỏ / vỉa hè rất nhạt ở hai rìa ngoài qua kính cửa bên giúp nhận rõ đó là NGOÀI XE
  fillPoly(doc, [[x, g.horizonY], [x + w * 0.34, g.horizonY], [x, g.dashSideY]], '#64748B');
  fillPoly(doc, [[x + w, g.horizonY], [x + w * 0.66, g.horizonY], [x + w, g.dashSideY]], '#64748B');

  if (opts?.showRoadLines !== false) {
    doc.save();
    // Vạch mép đường trắng phối cảnh thu nhỏ dần về điểm tụ
    const laneW = compact ? 1.1 : 1.8;
    strokeLine(doc, g.leftLaneTop, g.leftLaneBot, '#F1F5F9', laneW);
    strokeLine(doc, g.rightLaneTop, g.rightLaneBot, '#F1F5F9', laneW);
    // Vạch tim đường vàng đứt nét theo phối cảnh
    doc.lineWidth(compact ? 1.1 : 1.7).strokeColor(C.yellow).dash(compact ? 2.8 : 5, { space: compact ? 2.2 : 4 });
    doc.moveTo(g.centerLineTop[0], g.centerLineTop[1]).lineTo(g.centerLineBot[0], g.centerLineBot[1]).stroke();
    doc.undash();
    doc.restore();
  }

  // ---- LỚP 2: Vật thể giao thông / tình huống trên mặt đường ----
  sceneFn(x, y, w, h);

  // ---- LỚP 3: Kết cấu cabin sedan thực tế (tách biệt rõ kính lái ở giữa và 2 kính cửa bên) ----
  // Dải ánh kính cửa bên rất nhẹ để mắt phân biệt kính ngoài trụ A
  doc.save();
  doc.fillOpacity(0.10);
  fillPoly(doc, [[x, y], [x + w * 0.184, y + h * 0.055], [x + w * 0.125, y + h * 0.678], [x, y + h * 0.605]], '#0F172A');
  fillPoly(doc, [[x + w, y], [x + w * 0.816, y + h * 0.055], [x + w * 0.875, y + h * 0.678], [x + w, y + h * 0.605]], '#0F172A');
  doc.restore();

  // Mép capo thấp & 2 cần gạt mưa mảnh nằm sát chân kính
  fillPoly(doc, g.hoodLip, '#334155');
  strokeLine(doc, g.wiperLeft[0], g.wiperLeft[1], '#020617', compact ? 1.1 : 1.8);
  strokeLine(doc, g.wiperRight[0], g.wiperRight[1], '#020617', compact ? 1.1 : 1.8);

  // Hai bệ tapi cửa hai bên (nâng đỡ không gian bên dưới 2 gương ngoài)
  fillPoly(doc, g.leftDoorPanel, C.doorPanel);
  fillPoly(doc, g.rightDoorPanel, C.doorPanel);
  strokeLine(doc, g.leftDoorPanel[0], g.leftDoorPanel[1], '#475569', compact ? 0.7 : 1.1);
  strokeLine(doc, g.rightDoorPanel[0], g.rightDoorPanel[1], '#475569', compact ? 0.7 : 1.1);

  // Táp-lô thấp cong nhẹ kiểu Vios
  fillPoly(doc, g.dashPoly, C.dashTop);
  doc.lineWidth(compact ? 0.7 : 1.1).strokeColor('#475569');
  doc.moveTo(g.dashTopEdge[0][0], g.dashTopEdge[0][1]);
  for (let i = 1; i < g.dashTopEdge.length; i++) doc.lineTo(g.dashTopEdge[i][0], g.dashTopEdge[i][1]);
  doc.stroke();

  // Hốc đồng hồ sau vô lăng + 2 vòng đồng hồ mờ
  fillStrokePoly(doc, g.clusterPoly, '#0A1220', '#334155', compact ? 0.45 : 0.7);
  doc.lineWidth(compact ? 0.6 : 1.0).strokeColor('#64748B').circle(g.gaugeLeft.cx, g.gaugeLeft.cy, g.gaugeLeft.r).stroke();
  doc.lineWidth(compact ? 0.6 : 1.0).strokeColor('#64748B').circle(g.gaugeRight.cx, g.gaugeRight.cy, g.gaugeRight.r).stroke();

  // Cụm màn hình giải trí & điều hòa trung tâm
  doc.roundedRect(g.infotainmentRect.x, g.infotainmentRect.y, g.infotainmentRect.w, g.infotainmentRect.h, g.infotainmentRect.r).fillAndStroke('#0A1220', '#475569');
  doc.roundedRect(g.acVentRect.x, g.acVentRect.y, g.acVentRect.w, g.acVentRect.h, g.acVentRect.r).fill('#0F172A');
  for (const kx of g.acKnobXs) {
    doc.circle(kx, g.acKnobY, g.acKnobR).fillAndStroke('#334155', '#94A3B8');
  }

  // Bệ trung tâm & CẦN SỐ SÀN (chụp da + cần thép + nắm tròn)
  fillStrokePoly(doc, g.consolePoly, C.console, '#0A1220', 0.5);
  fillStrokePoly(doc, g.shifterBasePoly, '#0A1220', '#64748B', compact ? 0.45 : 0.7);
  fillPoly(doc, g.shifterBootPoly, '#1E293B');
  strokeLine(doc, g.shifterShaft[0], g.shifterShaft[1], C.chrome, compact ? 1.2 : 2.1);
  doc.circle(g.shifterKnob.cx, g.shifterKnob.cy, g.shifterKnob.r).fillAndStroke('#020617', '#94A3B8');
  doc.circle(g.shifterKnob.cx - g.shifterKnob.r * 0.25, g.shifterKnob.cy - g.shifterKnob.r * 0.25, g.shifterKnob.r * 0.26).fill('#64748B');

  // Vô lăng TRÒN 3 chấu góc dưới bên trái (không méo elip, không che mặt đường)
  if (opts?.showWheel !== false) {
    const wl = g.wheel;
    doc.rect(wl.cx - wl.colW / 2, wl.cy + wl.hubR * 0.4, wl.colW, y + h - (wl.cy + wl.hubR * 0.4) + 1).fill('#0A1220');
    doc.save();
    doc.translate(wl.cx, wl.cy);
    if (opts?.wheelAngleDeg) doc.rotate(opts.wheelAngleDeg);
    // 3 chấu cân đối
    doc.lineWidth(wl.rimW * 0.78).strokeColor('#334155').lineCap('round');
    doc.moveTo(-wl.r + 1, 0).lineTo(-wl.hubR * 0.7, 0).stroke();
    doc.moveTo(wl.hubR * 0.7, 0).lineTo(wl.r - 1, 0).stroke();
    doc.moveTo(0, wl.hubR * 0.7).lineTo(0, wl.r - 1).stroke();
    // Vành ngoài tròn
    doc.lineWidth(wl.rimW).strokeColor('#0F172A').circle(0, 0, wl.r).stroke();
    doc.lineWidth(Math.max(0.6, wl.rimW * 0.22)).strokeColor('#64748B').circle(0, 0, wl.r).stroke();
    // Vạch định tâm 12 giờ màu vàng
    doc.rect(-wl.rimW * 0.34, -wl.r - wl.rimW * 0.46, wl.rimW * 0.68, wl.rimW * 0.92).fill(C.yellow);
    // Bầu còi trung tâm
    doc.circle(0, 0, wl.hubR).fillAndStroke('#1E293B', '#64748B');
    doc.restore();
  }

  // Hai trụ A vát chéo ra ngoài + trần xe mảnh + 2 tấm che nắng
  fillPoly(doc, g.leftAPillar, C.pillar);
  strokeLine(doc, g.leftAPillar[1], g.leftAPillar[2], '#64748B', compact ? 0.5 : 0.8);
  fillPoly(doc, g.rightAPillar, C.pillar);
  strokeLine(doc, g.rightAPillar[0], g.rightAPillar[3], '#64748B', compact ? 0.5 : 0.8);

  fillPoly(doc, g.roofPoly, C.headliner);
  fillPoly(doc, g.leftVisor, C.headlinerDark);
  fillPoly(doc, g.rightVisor, C.headlinerDark);

  // Gương chiếu hậu TRONG XE nhỏ treo chính giữa trần (tách hẳn 2 gương ngoài)
  fillPoly(doc, g.interiorMirrorStem, '#0F172A');
  const im = g.interiorMirrorHousing;
  const ig = g.interiorMirrorGlass;
  doc.roundedRect(im.x, im.y, im.w, im.h, im.r).fill('#0F172A');
  doc.roundedRect(ig.x, ig.y, ig.w, ig.h, ig.r).fill('#334155');

  // ---- LỚP 4: Hai gương chiếu hậu NGOÀI gắn chân ở mép ngoài hai trụ A (100% ngoài kính chắn gió) ----
  if (opts?.showLeftMirror !== false) drawLeftExteriorMirrorPdf(doc, g.leftMirror, opts?.leftMirrorScene);
  if (opts?.showRightMirror !== false) drawRightExteriorMirrorPdf(doc, g.rightMirror, opts?.rightMirrorScene);

  // ---- LỚP 5: Mũi tên & đường dẫn hướng luôn nằm TRÊN CÙNG ----
  if (opts?.overlayFn) opts.overlayFn(x, y, w, h);

  doc.restore();
  doc.roundedRect(x, y, w, h, radius).lineWidth(compact ? 0.5 : 0.75).stroke(C.border);
}
