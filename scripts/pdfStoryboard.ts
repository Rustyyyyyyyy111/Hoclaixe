import type { SpriteId, StoryboardLessonSpec, StoryboardTone } from '../src/types/storyboard';
import { drawRealisticPovCabinPdf } from './pdfPovCabin';

export interface PdfStoryboardCtx {
  marginX: number;
  contentW: number;
  cleanText: (s: string) => string;
  ensureSpace: (needed: number) => number;
}

const C = {
  navy: '#0F2942',
  navyMid: '#1E3A5F',
  road: '#334155',
  roadLight: '#475569',
  sky: '#DBEAFE',
  slate: '#94A3B8',
  border: '#CBD5E1',
  bg: '#F8FAFC',
  white: '#FFFFFF',
  blue: '#0369A1',
  blueSoft: '#E0F2FE',
  green: '#047857',
  greenSoft: '#DCFCE7',
  red: '#B91C1C',
  redSoft: '#FEE2E2',
  amber: '#D95F02',
  amberSoft: '#FFEDD5',
  yellow: '#FACC15',
  dark: '#0F172A',
} as const;

const TONE_ACCENT: Record<StoryboardTone, string> = {
  action: C.navy,
  safe: C.green,
  danger: C.red,
  caution: C.amber,
};

const TONE_BORDER: Record<StoryboardTone, string> = {
  action: C.border,
  safe: '#6EE7B7',
  danger: '#FCA5A5',
  caution: '#FDBA74',
};

/** Helper mũi tên gọn trong hệ tọa độ ảo 160x120 */
function drawArrow(doc: PDFKit.PDFDocument, x1: number, y1: number, x2: number, y2: number, col: string, w = 3.2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const hx = x2 - ux * 10;
  const hy = y2 - uy * 10;
  doc.save();
  doc.lineWidth(w).strokeColor(col).lineCap('round').moveTo(x1, y1).lineTo(hx, hy).stroke();
  doc.polygon([x2, y2], [hx + px * 5.5, hy + py * 5.5], [hx - px * 5.5, hy - py * 5.5]).fill(col);
  doc.restore();
}

function drawPedalScene(
  doc: PDFKit.PDFDocument,
  cState: 'idle' | 'bite' | 'down' | 'hold',
  bState: 'idle' | 'tap' | 'firm' | 'hold',
  gState: 'idle' | 'light' | 'press' | 'off',
  restFoot = false,
) {
  const cFill = cState === 'down' || cState === 'hold' ? C.blue : cState === 'bite' ? C.amber : '#CBD5E1';
  const bFill = bState === 'firm' || bState === 'hold' ? C.red : bState === 'tap' ? C.amber : '#CBD5E1';
  const gFill = gState === 'press' ? C.green : gState === 'light' ? '#059669' : '#CBD5E1';
  const cs = cState === 'down' || cState === 'hold' ? 12 : cState === 'bite' ? 6 : 0;
  const bs = bState === 'firm' || bState === 'hold' ? 12 : bState === 'tap' ? 5 : 0;
  const gs = gState === 'press' ? 11 : gState === 'light' ? 5 : 0;

  doc.roundedRect(10, 14, 140, 96, 8).fillAndStroke('#E2E8F0', C.border);
  doc.roundedRect(16, 34, 14, 58, 4).fillAndStroke(restFoot ? C.greenSoft : '#CBD5E1', restFoot ? C.green : C.slate);

  // Tay đòn
  doc.rect(48, 14, 6, 26 + cs).fill('#475569');
  doc.rect(86, 14, 6, 26 + bs).fill('#475569');
  doc.rect(122, 14, 6, 26 + gs).fill('#475569');

  // Côn - Phanh - Ga
  doc.roundedRect(38, 38 + cs, 26, 34, 5).fillAndStroke(cFill, C.navy);
  doc.roundedRect(75, 38 + bs, 28, 30, 5).fillAndStroke(bFill, C.navy);
  doc.roundedRect(115, 36 + gs, 20, 42, 5).fillAndStroke(gFill, C.navy);

  doc.font('Bold').fontSize(9.5).fillColor(C.navy);
  doc.text('C', 38, 92, { width: 26, align: 'center', lineBreak: false });
  doc.text('P', 75, 92, { width: 28, align: 'center', lineBreak: false });
  doc.text('G', 115, 92, { width: 20, align: 'center', lineBreak: false });
}

function drawFoot(doc: PDFKit.PDFDocument, cx: number, cy: number, col: string) {
  doc.save();
  doc.ellipse(cx, cy, 10, 19).fillAndStroke(col, C.white);
  doc.restore();
}

function drawHGate(doc: PDFKit.PDFDocument, active: string, traj?: Array<[number, number]>, trajCol: string = C.blue) {
  const pts: Record<string, [number, number]> = {
    '1': [44, 30], '2': [44, 90], '3': [80, 30], '4': [80, 90], '5': [116, 30], R: [116, 90], N: [80, 60],
  };
  doc.save();
  doc.lineWidth(9).strokeColor('#CBD5E1').lineCap('round');
  doc.moveTo(44, 30).lineTo(44, 90).stroke();
  doc.moveTo(80, 30).lineTo(80, 90).stroke();
  doc.moveTo(116, 30).lineTo(116, 90).stroke();
  doc.moveTo(44, 60).lineTo(116, 60).stroke();
  if (traj && traj.length >= 2) {
    doc.lineWidth(5).strokeColor(trajCol).lineJoin('round');
    doc.moveTo(traj[0][0], traj[0][1]);
    for (let i = 1; i < traj.length; i++) doc.lineTo(traj[i][0], traj[i][1]);
    doc.stroke();
  }
  for (const [k, [nx, ny]] of Object.entries(pts)) {
    const isAct = k === active;
    const isR = k === 'R';
    const r = k === 'N' ? (isAct ? 11 : 7) : 13;
    const fill = isAct ? (k === 'N' ? C.amber : isR ? C.red : C.blue) : C.white;
    doc.circle(nx, ny, r).fillAndStroke(fill, C.navy);
    doc.font('Bold').fontSize(k === 'N' ? 9 : 11).fillColor(isAct ? C.white : isR ? C.red : C.navy).text(k, nx - r, ny - 4.5, { width: r * 2, align: 'center', lineBreak: false });
  }
  doc.restore();
}

function drawWheel(doc: PDFKit.PDFDocument, deg = 0, hands93 = false) {
  doc.save();
  doc.translate(80, 60);
  if (deg) doc.rotate(deg);
  doc.lineWidth(9).strokeColor(C.navy).circle(0, 0, 36).stroke();
  doc.lineWidth(7).strokeColor(C.navyMid);
  doc.moveTo(-32, 0).lineTo(32, 0).stroke();
  doc.moveTo(0, 0).lineTo(0, 32).stroke();
  doc.circle(0, 0, 12).fill(C.navy);
  doc.rect(-2.5, -40, 5, 8).fill(C.yellow);
  if (hands93) {
    doc.circle(-36, 0, 9).fillAndStroke(C.amber, C.white);
    doc.circle(36, 0, 9).fillAndStroke(C.amber, C.white);
  }
  doc.restore();
}

function drawMiniCar(doc: PDFKit.PDFDocument, x: number, y: number, w: number, h: number, fill: string, deg = 0) {
  const hw = w / 2;
  const hh = h / 2;
  doc.save();
  doc.translate(x, y);
  if (deg) doc.rotate(deg);
  doc.roundedRect(-hw - 2, hh - 11, 4, 8, 1).fill(C.dark);
  doc.roundedRect(hw - 2, hh - 11, 4, 8, 1).fill(C.dark);
  doc.roundedRect(-hw - 2, -hh + 4, 4, 8, 1).fill(C.dark);
  doc.roundedRect(hw - 2, -hh + 4, 4, 8, 1).fill(C.dark);
  doc.roundedRect(-hw, -hh, w, h, 4.5).fillAndStroke(fill, C.navy);
  doc.roundedRect(-hw + 3, -hh + 8, w - 6, 7, 1.5).fill('#BAE6FD');
  doc.restore();
}

/** Vẽ sprite trực tiếp vào PDFKit trong hệ tọa độ ảo 160x120 */
export function drawSpriteVector(doc: PDFKit.PDFDocument, id: SpriteId, x: number, y: number, w: number, h: number) {
  doc.save();
  doc.translate(x, y);
  doc.scale(w / 160, h / 120);
  doc.roundedRect(0, 0, 160, 120, 8).fill(C.bg);

  switch (id) {
    case 'foot_clutch_down':
      drawPedalScene(doc, 'down', 'idle', 'idle'); drawFoot(doc, 51, 68, C.blue); drawArrow(doc, 51, 20, 51, 44, C.blue); break;
    case 'foot_clutch_bite':
      drawPedalScene(doc, 'bite', 'idle', 'idle'); drawFoot(doc, 51, 62, C.amber); drawArrow(doc, 51, 44, 51, 22, C.amber); break;
    case 'foot_clutch_release':
      drawPedalScene(doc, 'idle', 'idle', 'idle'); drawFoot(doc, 51, 56, C.green); drawArrow(doc, 51, 42, 51, 18, C.green); break;
    case 'foot_rest_deadpedal':
      drawPedalScene(doc, 'idle', 'idle', 'idle', true); drawFoot(doc, 23, 62, C.green); drawArrow(doc, 46, 62, 31, 62, C.green, 2.5); break;
    case 'foot_clutch_brake_hold':
      drawPedalScene(doc, 'hold', 'hold', 'idle'); drawFoot(doc, 51, 68, C.blue); drawFoot(doc, 89, 66, C.red); break;
    case 'foot_gas_off':
      drawPedalScene(doc, 'idle', 'idle', 'off'); drawFoot(doc, 125, 56, C.amber); drawArrow(doc, 125, 42, 125, 18, C.amber); break;
    case 'foot_gas_light':
      drawPedalScene(doc, 'idle', 'idle', 'light'); drawFoot(doc, 125, 62, C.green); drawArrow(doc, 125, 22, 125, 42, C.green); break;
    case 'foot_gas_press':
      drawPedalScene(doc, 'idle', 'idle', 'press'); drawFoot(doc, 125, 68, C.green); drawArrow(doc, 125, 18, 125, 46, C.green); break;
    case 'foot_to_brake':
      drawPedalScene(doc, 'idle', 'tap', 'off'); drawFoot(doc, 93, 62, C.amber); drawArrow(doc, 125, 48, 96, 48, C.red); break;
    case 'foot_brake_tap':
      drawPedalScene(doc, 'idle', 'tap', 'idle'); drawFoot(doc, 89, 62, C.amber); drawArrow(doc, 89, 22, 89, 41, C.amber); break;
    case 'foot_brake_firm':
      drawPedalScene(doc, 'idle', 'firm', 'idle'); drawFoot(doc, 89, 68, C.red); drawArrow(doc, 89, 18, 89, 44, C.red, 3.8); break;

    case 'gear_n':
      drawHGate(doc, 'N'); break;
    case 'gear_n_to_1':
      drawHGate(doc, '1', [[80, 60], [44, 60], [44, 36]], C.blue); drawArrow(doc, 44, 52, 44, 38, C.blue); break;
    case 'gear_1_to_2':
      drawHGate(doc, '2', [[44, 36], [44, 84]], C.blue); drawArrow(doc, 44, 62, 44, 78, C.blue); break;
    case 'gear_2_to_3':
      drawHGate(doc, '3', [[44, 84], [44, 60], [80, 60], [80, 36]], C.blue); drawArrow(doc, 80, 56, 80, 40, C.blue); break;
    case 'gear_3_to_4':
      drawHGate(doc, '4', [[80, 36], [80, 84]], C.blue); drawArrow(doc, 80, 62, 80, 78, C.blue); break;
    case 'gear_4_to_5':
      drawHGate(doc, '5', [[80, 84], [80, 60], [116, 60], [116, 36]], C.green); drawArrow(doc, 116, 56, 116, 40, C.green); break;
    case 'gear_downshift_low':
      drawHGate(doc, '2', [[80, 36], [80, 60], [44, 60], [44, 84]], C.amber); drawArrow(doc, 44, 62, 44, 78, C.amber); break;
    case 'gear_to_r':
      drawHGate(doc, 'R', [[80, 60], [116, 60], [116, 84]], C.red); drawArrow(doc, 116, 62, 116, 78, C.red); break;
    case 'hand_handbrake_up':
      doc.roundedRect(24, 82, 112, 16, 5).fill('#CBD5E1');
      doc.save(); doc.translate(52, 86); doc.rotate(-36); doc.roundedRect(0, -8, 66, 16, 6).fill(C.navy); doc.roundedRect(52, -7, 16, 14, 4).fill(C.red); doc.restore();
      drawArrow(doc, 102, 74, 96, 30, C.red); break;
    case 'hand_handbrake_down':
      doc.roundedRect(24, 82, 112, 16, 5).fill('#CBD5E1');
      doc.roundedRect(52, 68, 66, 15, 6).fill(C.navy); doc.roundedRect(104, 69, 16, 13, 4).fill(C.green);
      drawArrow(doc, 102, 30, 102, 62, C.green); break;

    case 'wheel_9_3': drawWheel(doc, 0, true); break;
    case 'wheel_straight': drawWheel(doc, 0, false); drawArrow(doc, 80, 112, 80, 96, C.green); break;
    case 'wheel_left_slight': drawWheel(doc, -24); drawArrow(doc, 42, 26, 26, 54, C.blue); break;
    case 'wheel_left_full': drawWheel(doc, -68); drawArrow(doc, 54, 16, 26, 62, C.amber); break;
    case 'wheel_right_slight': drawWheel(doc, 24); drawArrow(doc, 118, 26, 134, 54, C.blue); break;
    case 'wheel_right_full': drawWheel(doc, 68); drawArrow(doc, 106, 16, 134, 62, C.amber); break;
    case 'wheel_return': drawWheel(doc, 0); drawArrow(doc, 32, 46, 54, 22, C.green); drawArrow(doc, 128, 46, 106, 22, C.green); break;
    case 'signal_left':
      doc.roundedRect(18, 34, 124, 52, 9).fill(C.navy); drawArrow(doc, 96, 60, 36, 60, C.yellow, 5.5); doc.circle(116, 60, 9).fill(C.green); break;
    case 'signal_right':
      doc.roundedRect(18, 34, 124, 52, 9).fill(C.navy); drawArrow(doc, 64, 60, 124, 60, C.yellow, 5.5); doc.circle(44, 60, 9).fill(C.green); break;
    case 'signal_hazard':
      doc.polygon([80, 18], [134, 98], [26, 98]).fillAndStroke(C.redSoft, C.red);
      doc.polygon([80, 40], [112, 86], [48, 86]).lineWidth(3.5).stroke(C.red); break;
    case 'lights_low_fog':
      doc.roundedRect(20, 32, 120, 56, 9).fill('#1E293B');
      doc.circle(58, 60, 16).fill(C.green);
      for (const ly of [48, 60, 72]) doc.lineWidth(3.5).strokeColor(C.yellow).moveTo(78, ly).lineTo(122, ly + 8).stroke();
      break;

    case 'mirror_check_3':
      doc.roundedRect(52, 18, 56, 20, 4).fillAndStroke(C.blueSoft, C.navy);
      doc.roundedRect(14, 48, 44, 28, 5).fillAndStroke(C.blueSoft, C.navy);
      doc.roundedRect(102, 48, 44, 28, 5).fillAndStroke(C.blueSoft, C.navy);
      drawMiniCar(doc, 80, 92, 26, 32, C.navy);
      drawArrow(doc, 66, 80, 42, 64, C.amber, 2.5);
      drawArrow(doc, 94, 80, 118, 64, C.amber, 2.5);
      drawArrow(doc, 80, 74, 80, 42, C.amber, 2.5);
      break;
    case 'mirror_left_check':
      doc.roundedRect(16, 24, 128, 72, 10).fillAndStroke(C.sky, C.navy);
      doc.rect(20, 60, 120, 32).fill(C.roadLight);
      doc.polygon([114, 56], [140, 48], [140, 92], [106, 92]).fill(C.navyMid);
      drawArrow(doc, 82, 50, 48, 50, C.yellow, 3.5); break;
    case 'mirror_right_curb':
      doc.roundedRect(16, 24, 128, 72, 10).fillAndStroke(C.sky, C.navy);
      doc.rect(20, 60, 120, 32).fill(C.roadLight);
      doc.rect(114, 60, 26, 32).fill('#CBD5E1');
      doc.polygon([20, 48], [46, 56], [54, 92], [20, 92]).fill(C.navyMid);
      drawArrow(doc, 76, 76, 108, 76, C.green, 3.5); break;
    case 'shoulder_check_left':
      drawMiniCar(doc, 88, 62, 30, 52, C.blue);
      doc.polygon([68, 62], [18, 32], [18, 96]).fillAndStroke(C.amberSoft, C.amber);
      drawArrow(doc, 72, 54, 34, 72, C.amber, 3); break;
    case 'shoulder_check_right':
      drawMiniCar(doc, 72, 62, 30, 52, C.blue);
      doc.polygon([92, 62], [142, 32], [142, 96]).fillAndStroke(C.amberSoft, C.amber);
      drawArrow(doc, 88, 54, 126, 72, C.amber, 3); break;

    case 'check_walkaround':
      drawMiniCar(doc, 80, 60, 30, 52, C.navy);
      doc.lineWidth(3).strokeColor(C.amber).dash(6, { space: 4 }).circle(80, 60, 44).stroke();
      doc.undash(); drawArrow(doc, 124, 58, 120, 40, C.amber, 3); break;
    case 'check_seat_posture':
      doc.lineWidth(6).strokeColor(C.navy).lineCap('round').moveTo(44, 88).lineTo(62, 88).lineTo(76, 66).lineTo(96, 66).stroke();
      doc.lineWidth(6).strokeColor(C.blue).moveTo(48, 84).lineTo(48, 46).lineTo(76, 50).stroke();
      doc.circle(52, 32, 9).fill(C.amber);
      doc.lineWidth(4.5).strokeColor(C.navy).moveTo(102, 40).lineTo(112, 70).stroke(); break;
    case 'check_dash_warning':
      doc.roundedRect(18, 30, 124, 60, 8).fill(C.dark);
      doc.circle(56, 60, 17).fill(C.red);
      doc.polygon([106, 42], [126, 78], [86, 78]).fill(C.yellow);
      doc.font('Bold').fontSize(18).fillColor(C.white).text('!', 46, 50, { width: 20, align: 'center', lineBreak: false });
      doc.font('Bold').fontSize(14).fillColor(C.dark).text('!', 96, 57, { width: 20, align: 'center', lineBreak: false }); break;
    case 'check_bottle_calib':
      drawMiniCar(doc, 80, 74, 30, 44, C.navy);
      doc.roundedRect(46, 22, 10, 18, 3).fill(C.blue);
      doc.roundedRect(75, 12, 10, 18, 3).fill(C.red);
      doc.roundedRect(104, 22, 10, 18, 3).fill(C.green); break;
    case 'check_tire_bulge':
      doc.circle(80, 62, 32).fill(C.dark); doc.circle(80, 62, 15).fill('#CBD5E1');
      doc.ellipse(112, 62, 10, 12).fill(C.red); break;
    case 'check_hood_hot':
      doc.roundedRect(26, 62, 108, 28, 6).fill(C.navy);
      doc.lineWidth(4).strokeColor(C.red).moveTo(56, 54).lineTo(60, 26).stroke();
      doc.moveTo(80, 52).lineTo(84, 22).stroke();
      doc.moveTo(104, 54).lineTo(108, 26).stroke(); break;
    case 'check_rest_stop':
      doc.roundedRect(24, 34, 112, 56, 7).fillAndStroke(C.greenSoft, C.green);
      doc.circle(60, 62, 15).fillAndStroke(C.white, C.green);
      doc.lineWidth(2.8).strokeColor(C.navy).moveTo(60, 62).lineTo(60, 51).stroke();
      doc.moveTo(60, 62).lineTo(70, 62).stroke();
      doc.roundedRect(92, 50, 26, 22, 4).fill(C.green); break;
    case 'check_engine_start':
      doc.circle(80, 60, 32).fillAndStroke(C.navy, C.slate);
      doc.circle(80, 60, 22).fill(C.green);
      doc.polygon([73, 46], [96, 60], [73, 74]).fill(C.white); break;
    case 'check_lane_arrows':
      doc.roundedRect(16, 14, 128, 92, 6).fill(C.road);
      doc.lineWidth(3).strokeColor(C.yellow).moveTo(58, 14).lineTo(58, 106).stroke();
      drawArrow(doc, 37, 88, 37, 34, C.white, 3);
      drawArrow(doc, 80, 88, 80, 34, C.white, 3);
      drawArrow(doc, 122, 88, 122, 38, C.white, 3); break;
    case 'check_sahinh_map':
      doc.roundedRect(16, 16, 128, 88, 8).fillAndStroke(C.blueSoft, C.navy);
      doc.lineWidth(5).strokeColor(C.blue).moveTo(30, 86).lineTo(30, 36).lineTo(80, 36).lineTo(80, 68).lineTo(130, 68).lineTo(130, 34).stroke();
      doc.circle(30, 86, 6.5).fill(C.green); doc.circle(130, 34, 6.5).fill(C.red); break;
    case 'check_cargo_cattle':
      doc.roundedRect(14, 20, 132, 80, 6).fill(C.road);
      doc.roundedRect(66, 32, 28, 22, 4).fill(C.amber);
      drawMiniCar(doc, 80, 86, 20, 30, C.blue);
      drawArrow(doc, 80, 68, 80, 56, C.red, 3); break;
    case 'check_hydroplane':
      doc.roundedRect(14, 20, 132, 80, 6).fill('#38BDF8');
      drawMiniCar(doc, 80, 64, 24, 40, C.navy); break;
    case 'check_brake_mat':
      drawPedalScene(doc, 'idle', 'idle', 'off');
      doc.polygon([108, 82], [142, 82], [142, 58], [112, 66]).fill(C.red);
      drawArrow(doc, 136, 98, 114, 98, C.green, 3); break;

    /* ==================== POV & TOP-DOWN COMPACT VECTORS ==================== */
    default: {
      // POV & Top-down đồng bộ cùng palette & hình dáng chuẩn (không dùng hình vuông xám trơn)
      if (id.startsWith('pov_')) {
        const isNight = id === 'pov_night_glare';
        const isFog = id === 'pov_fog_rain';
        const isHill = id === 'pov_hill_tailgate';

        const drawPovCarPdf = (
          cx: number,
          groundY: number,
          s = 1,
          body = '#64748B',
          rear = true,
          lightsOn = false,
        ) => {
          const lamp = rear ? (lightsOn ? '#EF4444' : '#B91C1C') : lightsOn ? '#FEF08A' : '#E2E8F0';
          doc.save();
          doc.translate(cx, groundY);
          doc.scale(s);
          doc.save().fillOpacity(0.42).ellipse(0, 1, 20, 3.4).fill(C.dark).restore();
          doc.roundedRect(-17, -5, 6.2, 5.5, 1.2).fill(C.dark);
          doc.roundedRect(10.8, -5, 6.2, 5.5, 1.2).fill(C.dark);
          doc.lineWidth(0.9).roundedRect(-18.5, -17.5, 37, 13.5, 3).fillAndStroke(body, C.dark);
          doc.lineWidth(0.9).polygon([-13.5, -17.5], [-9, -27], [9, -27], [13.5, -17.5]).fillAndStroke(body, C.dark);
          doc.save().fillOpacity(0.88).polygon([-10.5, -18], [-7.2, -25], [7.2, -25], [10.5, -18]).fill('#CBD5E1').restore();
          doc.roundedRect(-16.5, -14, 6, 3.2, 1).fill(lamp);
          doc.roundedRect(10.5, -14, 6, 3.2, 1).fill(lamp);
          doc.save().fillOpacity(0.9).roundedRect(-5, -11, 10, 3.5, 0.8).fill('#F8FAFC').restore();
          doc.restore();
        };

        const drawPovVanPdf = (cx: number, groundY: number, s = 1, body = '#64748B') => {
          doc.save();
          doc.translate(cx, groundY);
          doc.scale(s);
          doc.save().fillOpacity(0.42).ellipse(0, 1, 22, 3.6).fill(C.dark).restore();
          doc.roundedRect(-18, -5.5, 6.8, 6, 1.2).fill(C.dark);
          doc.roundedRect(11.2, -5.5, 6.8, 6, 1.2).fill(C.dark);
          doc.lineWidth(0.9).roundedRect(-19, -31, 38, 26.5, 3.5).fillAndStroke(body, C.dark);
          doc.save().fillOpacity(0.88).roundedRect(-15.5, -27.5, 31, 10.5, 1.8).fill('#CBD5E1').restore();
          doc.roundedRect(-16.5, -13, 6, 3.4, 1).fill('#B91C1C');
          doc.roundedRect(10.5, -13, 6, 3.4, 1).fill('#B91C1C');
          doc.save().fillOpacity(0.9).roundedRect(-5, -11, 10, 3.5, 0.8).fill('#F8FAFC').restore();
          doc.restore();
        };

        drawRealisticPovCabinPdf(
          doc,
          0,
          0,
          160,
          120,
          () => {
            // Lớp 2: Vật thể mặt đường khớp 1–1 tọa độ SVG sprite (x=28..132, y=22..80)
            if (id === 'pov_front_stop_wheels') {
              drawPovCarPdf(80, 64, 1.05, '#64748B', true, true);
            } else if (id === 'pov_pothole_avoid') {
              doc.ellipse(60, 66, 13, 5).fillAndStroke(C.dark, C.red);
            } else if (id === 'pov_curb_diagonal') {
              doc.polygon([98, 43], [136, 43], [136, 82], [82, 82]).fill('#CBD5E1');
              doc.lineWidth(1.6).strokeColor('#94A3B8').moveTo(98, 43).lineTo(82, 82).stroke();
            } else if (id === 'pov_narrow_gap') {
              drawPovCarPdf(42, 74, 0.86, '#64748B', true, false);
              drawPovCarPdf(118, 74, 0.86, '#64748B', true, false);
            } else if (id === 'pov_blind_spot_school') {
              drawPovVanPdf(112, 73, 0.9, '#64748B');
              doc.save().fillOpacity(0.4).ellipse(86, 73, 5.5, 1.8).fill(C.dark).restore();
              doc.circle(86, 56, 4.5).fill(C.red);
              doc.roundedRect(82.5, 60.5, 7, 12, 2).fill(C.amber);
            } else if (id === 'pov_pedestrian_stop') {
              for (let i = 0; i < 5; i++) doc.rect(34 + i * 20, 62, 14, 5).fill(C.white);
              doc.circle(76, 48, 4.5).fill(C.red);
              doc.roundedRect(72.5, 52.5, 7, 10, 2).fill(C.red);
            } else if (id === 'pov_night_glare') {
              doc.save().fillOpacity(0.48).circle(58, 47, 15).fill(C.yellow).restore();
              doc.circle(58, 47, 5).fill(C.white);
              drawPovCarPdf(58, 59, 0.72, '#334155', false, true);
            } else if (id === 'pov_fog_rain') {
              doc.save().fillOpacity(0.24).polygon([48, 80], [112, 80], [128, 43], [32, 43]).fill(C.yellow).restore();
              drawPovCarPdf(80, 58, 0.78, '#64748B', true, true);
              doc.save().fillOpacity(0.28).rect(20, 34, 120, 44).fill('#CBD5E1').restore();
            } else if (id === 'pov_flood_check') {
              doc.save().fillOpacity(0.78).rect(0, 54, 160, 30).fill('#38BDF8').restore();
              doc.lineWidth(1.2).strokeColor(C.white).dash(5, { space: 4 }).moveTo(28, 64).lineTo(132, 64).stroke(); doc.undash();
              doc.lineWidth(2.4).strokeColor(C.red).moveTo(80, 36).lineTo(80, 54).stroke();
            } else if (id === 'pov_hill_tailgate') {
              doc.polygon([48, 30], [112, 30], [136, 82], [24, 82]).fill(C.roadLight);
              doc.save().strokeOpacity(0.8).lineWidth(1.8).strokeColor(C.yellow).dash(5, { space: 4 }).moveTo(80, 30).lineTo(80, 82).stroke().restore(); doc.undash();
              drawPovCarPdf(80, 56, 0.85, C.blue, true, true);
            } else if (id === 'pov_truck_blindspot') {
              doc.save().fillOpacity(0.24).polygon([88, 43], [134, 43], [128, 74], [80, 74]).fill(C.red).restore();
              drawPovVanPdf(112, 71, 1.05, '#475569');
            } else if (id === 'pov_oncoming_encroach') {
              doc.save().fillOpacity(0.35).circle(70, 49, 10).fill(C.yellow).restore();
              drawPovCarPdf(70, 62, 0.92, C.red, false, true);
            } else if (id === 'pov_blocked_lane') {
              drawPovCarPdf(92, 65, 0.92, '#64748B', true, true);
              doc.polygon([74, 69], [78, 56], [82, 69]).fill(C.amber);
            } else if (id === 'pov_motorbike_cutin') {
              doc.save().fillOpacity(0.4).ellipse(96, 70, 8, 2.4).fill(C.dark).restore();
              doc.roundedRect(93, 61, 6, 9, 2).fill(C.dark);
              doc.roundedRect(90, 51, 12, 11, 3).fill(C.amber);
              doc.circle(96, 46, 4.2).fill(C.navy);
              drawArrow(doc, 112, 58, 80, 62, C.red, 2.8);
            } else if (id === 'pov_parking_exit_blind') {
              drawPovVanPdf(42, 73, 0.95, '#64748B');
              drawPovVanPdf(118, 73, 0.95, '#475569');
            } else if (id === 'pov_bridge_narrow') {
              doc.lineWidth(3).strokeColor('#94A3B8').moveTo(36, 68).lineTo(62, 43).stroke();
              doc.lineWidth(3).strokeColor('#94A3B8').moveTo(124, 68).lineTo(98, 43).stroke();
              doc.ellipse(92, 65, 9, 3.5).fillAndStroke('#64748B', C.amber);
            }
          },
          {
            sky: isNight ? '#0F172A' : isFog ? '#94A3B8' : C.sky,
            road: isNight ? '#1E293B' : isFog ? '#64748B' : C.roadLight,
            showRoadLines: !isHill,
            overlayFn: () => {
              // Lớp 5: Mũi tên & vạch dẫn hướng TRÊN CÙNG khớp 1–1 SVG sprite
              if (id === 'pov_front_stop_wheels') {
                doc.lineWidth(2.4).strokeColor(C.green).dash(4, { space: 3 }).moveTo(48, 68).lineTo(112, 68).stroke(); doc.undash();
              } else if (id === 'pov_pothole_avoid') {
                drawArrow(doc, 84, 78, 88, 44, C.green, 3);
              } else if (id === 'pov_curb_diagonal') {
                drawArrow(doc, 58, 76, 102, 54, C.green, 3.2);
              } else if (id === 'pov_blind_spot_school') {
                doc.lineWidth(2.6).strokeColor(C.red).dash(4, { space: 3 }).moveTo(76, 78).lineTo(76, 52).stroke(); doc.undash();
              } else if (id === 'pov_pedestrian_stop') {
                doc.lineWidth(2.4).strokeColor(C.red).moveTo(36, 74).lineTo(124, 74).stroke();
              } else if (id === 'pov_night_glare') {
                drawArrow(doc, 84, 77, 122, 58, C.green, 3.2);
              } else if (id === 'pov_fog_rain') {
                drawArrow(doc, 80, 77, 80, 58, C.yellow, 2.8);
              } else if (id === 'pov_flood_check') {
                doc.lineWidth(2.2).strokeColor(C.red).dash(4, { space: 3 }).moveTo(50, 54).lineTo(110, 54).stroke(); doc.undash();
              } else if (id === 'pov_hill_tailgate') {
                drawArrow(doc, 80, 77, 80, 58, C.green, 3);
              } else if (id === 'pov_truck_blindspot') {
                drawArrow(doc, 64, 76, 64, 48, C.green, 3);
                doc.lineWidth(2.2).strokeColor(C.red).dash(4, { space: 3 }).moveTo(84, 74).lineTo(94, 48).stroke(); doc.undash();
              } else if (id === 'pov_oncoming_encroach') {
                drawArrow(doc, 90, 77, 118, 60, C.green, 3.2);
              } else if (id === 'pov_blocked_lane') {
                drawArrow(doc, 82, 76, 54, 48, C.amber, 3);
              } else if (id === 'pov_motorbike_cutin') {
                doc.lineWidth(2.4).strokeColor(C.red).moveTo(40, 74).lineTo(120, 74).stroke();
              } else if (id === 'pov_parking_exit_blind') {
                drawArrow(doc, 80, 77, 80, 48, C.amber, 3);
                drawArrow(doc, 66, 62, 50, 58, C.red, 2.2);
                drawArrow(doc, 94, 62, 110, 58, C.red, 2.2);
              } else if (id === 'pov_bridge_narrow') {
                drawArrow(doc, 72, 77, 74, 48, C.green, 3);
              } else {
                drawArrow(doc, 80, 77, 80, 46, C.green, 3.2);
              }
            },
          },
        );
      } else {
        // Top-down sprites
        doc.roundedRect(14, 14, 132, 92, 6).fill(C.road);
        if (id === 'top_u_turn_1') {
          doc.lineWidth(4).strokeColor(C.green).moveTo(36, 80).bezierCurveTo(116, 80, 116, 40, 42, 40).stroke();
          drawMiniCar(doc, 46, 80, 18, 28, C.blue, 90);
        } else if (id === 'top_u_turn_k') {
          doc.lineWidth(3.5).strokeColor('#38BDF8').moveTo(28, 82).lineTo(80, 34).stroke();
          doc.lineWidth(3.5).strokeColor(C.amber).moveTo(80, 34).lineTo(128, 82).stroke();
          doc.lineWidth(3.5).strokeColor(C.green).moveTo(128, 82).lineTo(32, 36).stroke();
          doc.circle(28, 82, 7).fill(C.blue); doc.circle(80, 34, 7).fill(C.amber); doc.circle(128, 82, 7).fill(C.green);
        } else if (id === 'top_right_offtrack') {
          doc.rect(80, 74, 24, 20).fill(C.red);
          doc.lineWidth(3.5).strokeColor(C.red).moveTo(64, 98).quadraticCurveTo(80, 68, 124, 58).stroke();
          drawMiniCar(doc, 76, 62, 18, 30, C.blue, 48);
        } else if (id === 'top_left_center') {
          doc.circle(80, 60, 4.5).fill(C.yellow);
          doc.lineWidth(4).strokeColor(C.green).moveTo(88, 96).lineTo(88, 56).quadraticCurveTo(88, 44, 26, 44).stroke();
          drawMiniCar(doc, 88, 80, 16, 26, C.blue);
        } else if (id === 'top_narrow_gate') {
          doc.rect(46, 44, 12, 12).fill(C.red); doc.rect(102, 44, 12, 12).fill(C.red);
          drawMiniCar(doc, 96, 84, 18, 30, C.blue, -24); drawArrow(doc, 92, 68, 80, 36, C.green, 3);
        } else if (id === 'top_oncoming_yield') {
          drawMiniCar(doc, 60, 36, 20, 32, C.red, 180); drawMiniCar(doc, 100, 82, 20, 32, C.green);
        } else if (id === 'top_overtake_pass') {
          drawMiniCar(doc, 80, 78, 20, 34, '#64748B', 90);
          doc.lineWidth(3.5).strokeColor(C.green).moveTo(26, 78).lineTo(64, 40).lineTo(106, 40).lineTo(138, 78).stroke();
          drawMiniCar(doc, 78, 40, 18, 30, C.blue, 90);
        } else if (id === 'top_overtake_abort') {
          drawMiniCar(doc, 94, 78, 18, 30, '#64748B', 90);
          drawMiniCar(doc, 126, 40, 18, 30, C.red, -90);
          drawArrow(doc, 60, 40, 30, 78, C.red, 3.5);
        } else if (id === 'top_reverse_straight') {
          drawMiniCar(doc, 80, 42, 22, 36, C.blue); drawArrow(doc, 80, 66, 80, 98, C.amber, 4);
        } else if (id === 'top_reverse_curve') {
          doc.lineWidth(4).strokeColor(C.amber).moveTo(68, 36).quadraticCurveTo(68, 82, 118, 82).stroke();
          drawMiniCar(doc, 68, 40, 20, 32, C.blue);
        } else if (id === 'top_park_perp') {
          doc.rect(54, 18, 52, 54).lineWidth(2.5).stroke(C.green);
          drawMiniCar(doc, 80, 45, 22, 36, C.green); drawArrow(doc, 80, 94, 80, 72, C.yellow, 3);
        } else if (id === 'top_park_parallel') {
          drawMiniCar(doc, 94, 28, 18, 28, '#64748B'); drawMiniCar(doc, 94, 92, 18, 28, '#64748B');
          drawMiniCar(doc, 58, 60, 18, 28, C.blue, 24);
        } else if (id === 'top_park_slope_up' || id === 'top_park_slope_down') {
          doc.rect(112, 14, 28, 92).fill('#CBD5E1');
          drawMiniCar(doc, 82, 60, 22, 38, id === 'top_park_slope_up' ? C.green : C.blue);
          drawArrow(doc, 46, id === 'top_park_slope_up' ? 86 : 30, 46, id === 'top_park_slope_up' ? 30 : 86, C.yellow, 3.5);
        } else if (id === 'top_highway_merge') {
          doc.lineWidth(4).strokeColor(C.green).moveTo(26, 94).lineTo(84, 62).lineTo(132, 38).stroke();
          drawMiniCar(doc, 64, 72, 18, 28, C.blue, 60);
        } else if (id === 'top_highway_150m') {
          doc.polygon([36, 52], [26, 72], [46, 72]).fill(C.yellow);
          doc.lineWidth(3).strokeColor(C.green).moveTo(52, 66).lineTo(108, 66).stroke();
          drawMiniCar(doc, 126, 66, 18, 28, C.amber, 90);
        } else if (id === 'top_roundabout_r303') {
          doc.circle(80, 60, 18).fill(C.blue);
          doc.lineWidth(2).strokeColor(C.white).circle(80, 60, 32).stroke();
          drawArrow(doc, 58, 36, 46, 66, C.yellow, 3.2);
        } else if (id === 'top_yield_right') {
          drawMiniCar(doc, 116, 52, 18, 26, C.amber, -90); drawArrow(doc, 100, 52, 74, 52, C.amber, 3);
          drawMiniCar(doc, 84, 88, 18, 26, C.blue);
        } else if (id === 'top_gridlock_stop') {
          doc.lineWidth(4).strokeColor(C.red).moveTo(32, 68).lineTo(128, 68).stroke();
          drawMiniCar(doc, 80, 88, 20, 30, C.green);
        } else if (id === 'top_priority_corridor') {
          drawMiniCar(doc, 56, 56, 20, 32, C.red); drawMiniCar(doc, 110, 74, 20, 32, C.green);
          drawArrow(doc, 56, 36, 56, 16, C.red, 3.5);
        } else if (id === 'top_following_gap') {
          drawMiniCar(doc, 80, 30, 20, 30, '#64748B'); drawMiniCar(doc, 80, 88, 20, 30, C.green);
          doc.lineWidth(2.5).strokeColor(C.yellow).dash(4, { space: 3 }).moveTo(80, 48).lineTo(80, 70).stroke(); doc.undash();
        } else if (id === 'top_speed_bump') {
          for (let i = 0; i < 6; i++) doc.rect(20 + i * 20, 44, 18, 10).fill(i % 2 === 0 ? C.yellow : C.slate);
          drawMiniCar(doc, 80, 80, 20, 32, C.green);
        } else if (id === 'top_railway_5m') {
          doc.rect(14, 26, 132, 16).fill('#64748B');
          doc.lineWidth(2.5).strokeColor(C.red).moveTo(28, 62).lineTo(132, 62).stroke();
          drawMiniCar(doc, 80, 86, 20, 32, C.green);
        } else if (id === 'top_uturn_median') {
          doc.rect(14, 56, 44, 8).fill('#CBD5E1'); doc.rect(102, 56, 44, 8).fill('#CBD5E1');
          doc.lineWidth(3.5).strokeColor(C.green).moveTo(36, 80).lineTo(74, 80).quadraticCurveTo(96, 60, 74, 40).lineTo(34, 40).stroke();
          drawMiniCar(doc, 46, 80, 16, 26, C.blue, 90); drawMiniCar(doc, 124, 36, 16, 26, C.red, -90);
        } else if (id === 'top_oncoming_truck_wind') {
          doc.lineWidth(2).strokeColor(C.yellow).dash(5, { space: 4 }).moveTo(80, 14).lineTo(80, 106).stroke(); doc.undash();
          doc.roundedRect(34, 24, 28, 52, 4).fill('#475569');
          drawMiniCar(doc, 108, 76, 18, 30, C.green);
          doc.lineWidth(2).strokeColor('#38BDF8').dash(3, { space: 3 }).moveTo(68, 44).lineTo(94, 44).stroke(); doc.undash();
          doc.lineWidth(2).strokeColor('#38BDF8').dash(3, { space: 3 }).moveTo(68, 64).lineTo(94, 64).stroke(); doc.undash();
        } else if (id === 'top_lane_blocked_bypass') {
          doc.lineWidth(2).strokeColor(C.yellow).dash(5, { space: 4 }).moveTo(80, 14).lineTo(80, 106).stroke(); doc.undash();
          drawMiniCar(doc, 106, 56, 18, 30, '#64748B');
          doc.polygon([90, 74], [96, 64], [102, 74]).fill(C.amber);
          doc.lineWidth(3).strokeColor(C.green).dash(4, { space: 3 }).moveTo(106, 94).lineTo(66, 60).lineTo(102, 24).stroke(); doc.undash();
          drawMiniCar(doc, 106, 92, 16, 26, C.blue);
        } else if (id === 'top_motorbike_roundabout') {
          doc.circle(80, 48, 22).fill(C.blue);
          drawMiniCar(doc, 80, 92, 20, 32, C.green);
          doc.circle(52, 86, 5.5).fill(C.amber); doc.circle(108, 86, 5.5).fill(C.amber);
          drawArrow(doc, 52, 78, 60, 56, C.red, 2.5); drawArrow(doc, 108, 78, 100, 56, C.red, 2.5);
        } else if (id === 'top_multilane_merge') {
          doc.lineWidth(1.5).strokeColor(C.white).dash(5, { space: 4 }).moveTo(14, 46).lineTo(146, 46).stroke(); doc.undash();
          doc.lineWidth(1.5).strokeColor(C.white).dash(5, { space: 4 }).moveTo(14, 74).lineTo(146, 74).stroke(); doc.undash();
          doc.lineWidth(3).strokeColor(C.green).moveTo(24, 88).lineTo(56, 88).lineTo(76, 60).lineTo(98, 60).lineTo(120, 32).lineTo(142, 32).stroke();
          drawMiniCar(doc, 36, 88, 15, 24, C.blue, 90); drawMiniCar(doc, 88, 60, 15, 24, C.amber, 90);
        } else if (id === 'top_reverse_tight_moto') {
          doc.rect(52, 18, 56, 52).lineWidth(2).dash(4, { space: 3 }).stroke(C.green); doc.undash();
          doc.circle(114, 64, 6.5).fill(C.amber);
          doc.lineWidth(3).strokeColor(C.amber).dash(4, { space: 3 }).moveTo(40, 92).quadraticCurveTo(78, 92, 80, 48).stroke(); doc.undash();
          drawMiniCar(doc, 80, 46, 20, 32, C.blue);
        } else {
          drawMiniCar(doc, 80, 60, 22, 36, C.blue);
        }
      }
      break;
    }
  }

  doc.restore();
}

/**
 * Vẽ Storyboard 4–6 khung ngang gọn sắc nét trực tiếp bằng PDFKit native vector.
 * Đảm bảo 100% đồng bộ thứ tự bước, vai trò và nhãn 2–4 từ với bản Preview web!
 */
export function drawStoryboardPdf(
  doc: PDFKit.PDFDocument,
  spec: StoryboardLessonSpec,
  ctx: PdfStoryboardCtx,
): number {
  const { marginX: mx, contentW: cw, cleanText } = ctx;
  const n = spec.frames.length;
  const gap = 6;
  const pad = 8;
  const cols = n <= 6 ? n : 6;
  const cardW = (cw - pad * 2 - gap * (cols - 1)) / cols;
  const artH = Math.min(60, cardW * 0.72);
  const cardH = 18 + artH + 26;
  const totalH = 26 + pad + cardH + pad + (spec.note ? 16 : 0);

  const startY = ctx.ensureSpace(totalH + 10);

  // Vỏ bảng Storyboard
  doc.roundedRect(mx, startY, cw, totalH, 6).fillAndStroke(C.white, C.border);
  doc.rect(mx, startY, cw, 22).fill(C.bg);
  doc.font('Bold').fontSize(9).fillColor(C.navy).text(
    cleanText(`CÁC BƯỚC THAO TÁC · ${n} bước`),
    mx + 10,
    startY + 6,
    { width: cw - 150, lineBreak: false },
  );
  doc.font('Regular').fontSize(7.5).fillColor('#64748B').text(
    cleanText('Chi tiết xem mục Cách làm'),
    mx + cw - 140,
    startY + 7,
    { width: 130, align: 'right', lineBreak: false },
  );

  const rowY = startY + 22 + pad;

  spec.frames.forEach((frame, i) => {
    const tone: StoryboardTone = frame.tone ?? 'action';
    const fx = mx + pad + i * (cardW + gap);

    doc.roundedRect(fx, rowY, cardW, cardH, 4.5).fillAndStroke(C.white, TONE_BORDER[tone]);

    // Số bước + vai trò
    doc.roundedRect(fx + 4, rowY + 4, 12, 11, 2).fill(TONE_ACCENT[tone]);
    doc.font('Bold').fontSize(6.5).fillColor(C.white).text(String(i + 1), fx + 4, rowY + 6.2, {
      width: 12,
      align: 'center',
      lineBreak: false,
    });
    doc.font('Bold').fontSize(6.2).fillColor(TONE_ACCENT[tone]).text(cleanText(frame.role), fx + 18, rowY + 6.2, {
      width: cardW - 22,
      align: 'right',
      lineBreak: false,
    });

    // Vùng hình hành động vector chuẩn 4:3
    drawSpriteVector(doc, frame.spriteId, fx + 4, rowY + 17, cardW - 8, artH);

    // Nhãn ngắn 2–4 từ bên dưới
    doc.font('Bold').fontSize(6.9).fillColor(C.navy).text(
      cleanText(frame.label),
      fx + 3,
      rowY + 19 + artH,
      { width: cardW - 6, align: 'center', lineGap: 1 },
    );
  });

  if (spec.note) {
    doc.font('Italic').fontSize(7.2).fillColor(C.amber).text(
      cleanText(spec.note),
      mx + 10,
      rowY + cardH + 6,
      { width: cw - 20, lineBreak: false },
    );
  }

  return startY + totalH + 10;
}
