import type { SpriteCategory, SpriteId } from '../src/types/storyboard';
import {
  computePovLayout,
  ptsToSvg,
  ptsToSvgPath,
  type MirrorBox,
} from '../src/data/povCabinGeometry';

/**
 * Thư viện sinh SVG sprite chuẩn (viewBox="0 0 160 120") đồng bộ 100% nét vẽ, bảng màu và độ dày viền.
 * Mọi sprite KHÔNG nhét câu chữ dài — chỉ chứa ký hiệu thao tác cốt lõi (pedal, chữ H, vô lăng, gương, hướng đi).
 */

const C = {
  navy: '#0F2942',
  navyMid: '#1E3A5F',
  slate: '#475569',
  slateLight: '#94A3B8',
  bg: '#F8FAFC',
  road: '#334155',
  roadLight: '#475569',
  sky: '#DBEAFE',
  blue: '#0369A1',
  blueSoft: '#E0F2FE',
  green: '#047857',
  greenSoft: '#DCFCE7',
  red: '#B91C1C',
  redSoft: '#FEE2E2',
  amber: '#D95F02',
  amberSoft: '#FFEDD5',
  yellow: '#FACC15',
  white: '#FFFFFF',
  dark: '#0F172A',
} as const;

export const SPRITE_META: Record<SpriteId, { category: SpriteCategory; alt: string }> = {
  // Pedals
  foot_clutch_down: { category: 'pedal', alt: 'Chân trái đạp hết côn sát sàn' },
  foot_clutch_bite: { category: 'pedal', alt: 'Chân trái nhả côn tới điểm bám' },
  foot_clutch_release: { category: 'pedal', alt: 'Chân trái nhả côn từ từ' },
  foot_rest_deadpedal: { category: 'pedal', alt: 'Chân trái cất lên bàn nghỉ chân' },
  foot_clutch_brake_hold: { category: 'pedal', alt: 'Chân trái giữ côn và chân phải giữ phanh' },
  foot_gas_off: { category: 'pedal', alt: 'Chân phải nhấc khỏi bàn đạp ga' },
  foot_gas_light: { category: 'pedal', alt: 'Chân phải mớm ga nhẹ' },
  foot_gas_press: { category: 'pedal', alt: 'Chân phải tăng ga dứt khoát' },
  foot_to_brake: { category: 'pedal', alt: 'Chân phải chuyển từ ga sang phanh' },
  foot_brake_tap: { category: 'pedal', alt: 'Chân phải rà phanh nhẹ từng nhịp' },
  foot_brake_firm: { category: 'pedal', alt: 'Chân phải đạp phanh dứt khoát' },
  // Shifter & handbrake
  gear_n: { category: 'gear', alt: 'Cần số về vị trí mo N' },
  gear_n_to_1: { category: 'gear', alt: 'Quỹ đạo cần số từ N vào số 1' },
  gear_1_to_2: { category: 'gear', alt: 'Quỹ đạo cần số từ số 1 sang số 2' },
  gear_2_to_3: { category: 'gear', alt: 'Quỹ đạo cần số từ số 2 sang số 3' },
  gear_3_to_4: { category: 'gear', alt: 'Quỹ đạo cần số từ số 3 sang số 4' },
  gear_4_to_5: { category: 'gear', alt: 'Quỹ đạo cần số từ số 4 sang số 5' },
  gear_downshift_low: { category: 'gear', alt: 'Về số thấp tăng lực kéo' },
  gear_to_r: { category: 'gear', alt: 'Dừng hẳn và vào số lùi R' },
  hand_handbrake_up: { category: 'hand', alt: 'Kéo chặt phanh tay lên' },
  hand_handbrake_down: { category: 'hand', alt: 'Hạ hết phanh tay xuống' },
  // Steering & signals
  wheel_9_3: { category: 'hand', alt: 'Hai tay cầm vô lăng vị trí 9 giờ - 3 giờ' },
  wheel_straight: { category: 'hand', alt: 'Giữ vô lăng thẳng lái' },
  wheel_left_slight: { category: 'hand', alt: 'Xoay nhẹ vô lăng sang trái' },
  wheel_left_full: { category: 'hand', alt: 'Đánh hết lái sang trái' },
  wheel_right_slight: { category: 'hand', alt: 'Xoay nhẹ vô lăng sang phải' },
  wheel_right_full: { category: 'hand', alt: 'Đánh hết lái sang phải' },
  wheel_return: { category: 'hand', alt: 'Đỡ trả lái về thẳng' },
  signal_left: { category: 'hand', alt: 'Bật xi nhan trái' },
  signal_right: { category: 'hand', alt: 'Bật xi nhan phải' },
  signal_hazard: { category: 'hand', alt: 'Bật đèn cảnh báo khẩn cấp' },
  lights_low_fog: { category: 'hand', alt: 'Bật đèn cốt và đèn sương mù' },
  // Mirrors & observation
  mirror_check_3: { category: 'mirror', alt: 'Quan sát cả 3 gương chiếu hậu' },
  mirror_left_check: { category: 'mirror', alt: 'Nhìn gương chiếu hậu trái' },
  mirror_right_curb: { category: 'mirror', alt: 'Nhìn gương phải canh bó vỉa' },
  shoulder_check_left: { category: 'mirror', alt: 'Ngoái vai kiểm tra điểm mù trái' },
  shoulder_check_right: { category: 'mirror', alt: 'Ngoái vai kiểm tra điểm mù phải' },
  // POV
  pov_straight_lane: { category: 'pov', alt: 'Góc nhìn ghế lái thẳng giữa làn' },
  pov_front_stop_wheels: { category: 'pov', alt: 'Thấy rõ 2 bánh sau xe phía trước' },
  pov_hill_tailgate: { category: 'pov', alt: 'Đề-pa ngang dốc có xe sau bám sát' },
  pov_pothole_avoid: { category: 'pov', alt: 'Tránh ổ gà và nắp cống phía trước' },
  pov_curb_diagonal: { category: 'pov', alt: 'Leo hoặc xuống lề chéo 30-45 độ' },
  pov_narrow_gap: { category: 'pov', alt: 'Đi thẳng qua khe hẹp giữa 2 xe đỗ' },
  pov_blind_spot_school: { category: 'pov', alt: 'Khuất tầm nhìn gần cổng trường chợ' },
  pov_pedestrian_stop: { category: 'pov', alt: 'Dừng trước vạch người đi bộ' },
  pov_night_glare: { category: 'pov', alt: 'Nhìn mép phải tránh chói đèn pha' },
  pov_fog_rain: { category: 'pov', alt: 'Tầm nhìn hạn chế mưa sương khói' },
  pov_flood_check: { category: 'pov', alt: 'Đánh giá mực nước ngập trước khi qua' },
  pov_truck_blindspot: { category: 'pov', alt: 'Đi song song xe tải lớn và vùng mù bên phải' },
  pov_oncoming_encroach: { category: 'pov', alt: 'Xe đối diện lấn làn ở khúc cua hoặc vượt ẩu' },
  pov_blocked_lane: { category: 'pov', alt: 'Làn đường phía trước bị chắn bởi xe đỗ hoặc công trình' },
  pov_motorbike_cutin: { category: 'pov', alt: 'Xe máy tạt đầu đột ngột từ bên phải' },
  pov_parking_exit_blind: { category: 'pov', alt: 'Ra khỏi chuồng khi bị 2 xe che tầm nhìn' },
  pov_bridge_narrow: { category: 'pov', alt: 'Qua cầu hẹp và nắp cống trơn trượt' },
  // Top-down
  top_u_turn_1: { category: 'top', alt: 'Quay đầu 1 đỏ đường rộng' },
  top_u_turn_k: { category: 'top', alt: 'Quay đầu 3 đỏ chữ K đường hẹp' },
  top_right_offtrack: { category: 'top', alt: 'Bánh sau cắt cua trong khi rẽ phải' },
  top_left_center: { category: 'top', alt: 'Rẽ trái mở rộng qua tâm giao lộ' },
  top_narrow_gate: { category: 'top', alt: 'Mở rộng góc vào cổng hẹp' },
  top_oncoming_yield: { category: 'top', alt: 'Nhường xe ngược chiều đường hẹp' },
  top_overtake_pass: { category: 'top', alt: 'Tăng tốc vượt dứt khoát làn trái' },
  top_overtake_abort: { category: 'top', alt: 'Hủy vượt quay về làn sau xe trước' },
  top_reverse_straight: { category: 'top', alt: 'Lùi thẳng và sửa lệch đuôi' },
  top_reverse_curve: { category: 'top', alt: 'Lùi cong canh đầu xe văng' },
  top_park_perp: { category: 'top', alt: 'Ghép dọc vào ô đỗ vuông góc' },
  top_park_parallel: { category: 'top', alt: 'Ghép ngang song song sát lề' },
  top_park_slope_up: { category: 'top', alt: 'Đỗ lên dốc đánh bánh ra ngoài' },
  top_park_slope_down: { category: 'top', alt: 'Đỗ xuống dốc đánh bánh vào lề' },
  top_highway_merge: { category: 'top', alt: 'Nhập làn tăng tốc cao tốc' },
  top_highway_150m: { category: 'top', alt: 'Đặt cảnh báo sau xe 150 m cao tốc' },
  top_roundabout_r303: { category: 'top', alt: 'Nhường xe trái trong vòng xuyến R.303' },
  top_yield_right: { category: 'top', alt: 'Nhường xe bên phải tại ngã tư không biển' },
  top_gridlock_stop: { category: 'top', alt: 'Chờ trước vạch không khóa ngã tư' },
  top_priority_corridor: { category: 'top', alt: 'Dạt phải nhường xe ưu tiên' },
  top_following_gap: { category: 'top', alt: 'Giữ khoảng cách an toàn phía trước' },
  top_speed_bump: { category: 'top', alt: 'Thẳng lái qua gờ giảm tốc' },
  top_railway_5m: { category: 'top', alt: 'Dừng cách ray đường sắt 5 m' },
  top_uturn_median: { category: 'top', alt: 'Quay đầu chỗ mở dải phân cách' },
  top_oncoming_truck_wind: { category: 'top', alt: 'Tránh xe tải/container tạo gió và văng nước' },
  top_lane_blocked_bypass: { category: 'top', alt: 'Vòng tránh xe đỗ hoặc công trình chắn làn' },
  top_motorbike_roundabout: { category: 'top', alt: 'Xe máy kẹp 2 bên khi vào cua hoặc vòng xuyến' },
  top_multilane_merge: { category: 'top', alt: 'Chuyển làn nhiều lớp từng bước an toàn' },
  top_reverse_tight_moto: { category: 'top', alt: 'Lùi vào chỗ hẹp có xe máy chắn góc' },
  // Checks
  check_walkaround: { category: 'check', alt: 'Đi vòng kiểm tra 6 điểm quanh xe' },
  check_seat_posture: { category: 'check', alt: 'Tư thế ngồi chuẩn cổ tay 12 giờ' },
  check_dash_warning: { category: 'check', alt: 'Nhận biết đèn cảnh báo đỏ taplo' },
  check_bottle_calib: { category: 'check', alt: 'Đặt chai nước tự hiệu chuẩn điểm căn' },
  check_tire_bulge: { category: 'check', alt: 'Kiểm tra lốp phồng và xử lý nổ lốp' },
  check_hood_hot: { category: 'check', alt: 'Không mở nắp két nước đang sôi' },
  check_rest_stop: { category: 'check', alt: 'Vào trạm nghỉ chợp mắt 15-20 phút' },
  check_engine_start: { category: 'check', alt: 'Vặn chìa hoặc bấm nút đề lại máy' },
  check_lane_arrows: { category: 'check', alt: 'Đi đúng làn mũi tên và vạch vàng' },
  check_sahinh_map: { category: 'check', alt: 'Bản đồ 11 bài thi sa hình' },
  check_cargo_cattle: { category: 'check', alt: 'Phanh thẳng tránh vật rơi và gia súc' },
  check_hydroplane: { category: 'check', alt: 'Trượt nước nhả ga giữ thẳng lái' },
  check_brake_mat: { category: 'check', alt: 'Kiểm tra thảm lót không kẹt chân ga' },
};

/* ---------- Bộ primitive tái sử dụng chung ---------- */

function wrap(inner: string, bg: string = C.bg): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="160" height="120" role="img">
  <rect width="160" height="120" rx="10" fill="${bg}"/>
  ${inner}
</svg>`;
}

/** Nền 3 bàn đạp Côn – Phanh – Ga chuẩn xe số sàn */
function pedalBase(
  activeClutch: 'idle' | 'bite' | 'down' | 'hold' = 'idle',
  activeBrake: 'idle' | 'tap' | 'firm' | 'hold' = 'idle',
  activeGas: 'idle' | 'light' | 'press' | 'off' = 'idle',
  showRestFoot = false,
): string {
  const cFill =
    activeClutch === 'down' || activeClutch === 'hold'
      ? C.blue
      : activeClutch === 'bite'
        ? C.amber
        : '#CBD5E1';
  const bFill =
    activeBrake === 'firm' || activeBrake === 'hold'
      ? C.red
      : activeBrake === 'tap'
        ? C.amber
        : '#CBD5E1';
  const gFill =
    activeGas === 'press'
      ? C.green
      : activeGas === 'light'
        ? '#059669'
        : '#CBD5E1';

  const cShift = activeClutch === 'down' || activeClutch === 'hold' ? 14 : activeClutch === 'bite' ? 6 : 0;
  const bShift = activeBrake === 'firm' || activeBrake === 'hold' ? 13 : activeBrake === 'tap' ? 5 : 0;
  const gShift = activeGas === 'press' ? 12 : activeGas === 'light' ? 5 : 0;

  return `
    <!-- Sàn xe tối giản -->
    <rect x="10" y="14" width="140" height="96" rx="8" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5"/>
    <!-- Bàn nghỉ chân trái (dead pedal) -->
    <rect x="16" y="34" width="14" height="58" rx="4" fill="${showRestFoot ? C.greenSoft : '#CBD5E1'}" stroke="${showRestFoot ? C.green : '#94A3B8'}" stroke-width="${showRestFoot ? 2 : 1.2}"/>
    <!-- Cánh tay đòn 3 bàn đạp -->
    <rect x="48" y="14" width="6" height="${28 + cShift}" rx="2" fill="#475569"/>
    <rect x="86" y="14" width="6" height="${28 + bShift}" rx="2" fill="#475569"/>
    <rect x="122" y="14" width="6" height="${28 + gShift}" rx="2" fill="#475569"/>
    <!-- Bàn đạp CÔN -->
    <rect x="38" y="${38 + cShift}" width="26" height="36" rx="5" fill="${cFill}" stroke="${C.navy}" stroke-width="2"/>
    <line x1="43" y1="${48 + cShift}" x2="59" y2="${48 + cShift}" stroke="${C.white}" stroke-width="2" opacity="0.6"/>
    <line x1="43" y1="${56 + cShift}" x2="59" y2="${56 + cShift}" stroke="${C.white}" stroke-width="2" opacity="0.6"/>
    <text x="51" y="102" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${C.navy}">C</text>
    <!-- Bàn đạp PHANH -->
    <rect x="75" y="${38 + bShift}" width="28" height="32" rx="5" fill="${bFill}" stroke="${C.navy}" stroke-width="2"/>
    <line x1="80" y1="${48 + bShift}" x2="98" y2="${48 + bShift}" stroke="${C.white}" stroke-width="2" opacity="0.6"/>
    <line x1="80" y1="${56 + bShift}" x2="98" y2="${56 + bShift}" stroke="${C.white}" stroke-width="2" opacity="0.6"/>
    <text x="89" y="102" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${C.navy}">P</text>
    <!-- Bàn đạp GA -->
    <rect x="115" y="${36 + gShift}" width="20" height="44" rx="5" fill="${gFill}" stroke="${C.navy}" stroke-width="2"/>
    <text x="125" y="102" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${C.navy}">G</text>
  `;
}

/** Bàn chân tối giản (mũi giày tròn + cổ chân) */
function footIcon(cx: number, cy: number, color: string, angle = 0): string {
  return `<g transform="translate(${cx},${cy}) rotate(${angle})">
    <ellipse cx="0" cy="0" rx="11" ry="21" fill="${color}" stroke="${C.white}" stroke-width="2"/>
    <rect x="-6" y="12" width="12" height="10" rx="3" fill="${color}" stroke="${C.white}" stroke-width="1.5"/>
  </g>`;
}

/** Mũi tên chỉ hướng nổi bật */
function arrow(x1: number, y1: number, x2: number, y2: number, color: string = C.amber, width = 4): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const hx = x2 - ux * 10;
  const hy = y2 - uy * 10;
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>
  <polygon points="${x2},${y2} ${hx + px * 6},${hy + py * 6} ${hx - px * 6},${hy - py * 6}" fill="${color}"/>`;
}

/** Cổng số chữ H chuẩn (1–3–5 trên, 2–4–R dưới) */
function hGateBase(activeNode: string, trajectoryD?: string, trajColor: string = C.blue): string {
  const pts: Record<string, [number, number]> = {
    '1': [44, 30],
    '2': [44, 90],
    '3': [80, 30],
    '4': [80, 90],
    '5': [116, 30],
    'R': [116, 90],
    'N': [80, 60],
  };
  const nodes = Object.entries(pts)
    .map(([k, [x, y]]) => {
      if (k === 'N') {
        const isN = activeNode === 'N';
        return `<circle cx="${x}" cy="${y}" r="${isN ? 11 : 7}" fill="${isN ? C.amber : C.white}" stroke="${C.navy}" stroke-width="2"/>
        <text x="${x}" y="${y + 3.5}" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${isN ? C.white : C.navy}">N</text>`;
      }
      const active = activeNode === k;
      const isR = k === 'R';
      const fill = active ? (isR ? C.red : C.blue) : C.white;
      return `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="${isR && active ? C.red : C.navy}" stroke-width="2.2"/>
      <text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${active ? C.white : isR ? C.red : C.navy}">${k}</text>`;
    })
    .join('');
  return `
    <!-- Rãnh chữ H -->
    <g stroke="#CBD5E1" stroke-width="10" stroke-linecap="round" fill="none">
      <line x1="44" y1="30" x2="44" y2="90"/>
      <line x1="80" y1="30" x2="80" y2="90"/>
      <line x1="116" y1="30" x2="116" y2="90"/>
      <line x1="44" y1="60" x2="116" y2="60"/>
    </g>
    ${trajectoryD ? `<path d="${trajectoryD}" fill="none" stroke="${trajColor}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    ${nodes}
  `;
}

/** Vô lăng chuẩn 3 chấu */
function wheelGraphic(angleDeg = 0, hands93 = false, extra = ''): string {
  return `
    <g transform="translate(80,60) rotate(${angleDeg})">
      <circle cx="0" cy="0" r="38" fill="none" stroke="${C.navy}" stroke-width="10"/>
      <line x1="-34" y1="0" x2="34" y2="0" stroke="${C.navyMid}" stroke-width="8"/>
      <line x1="0" y1="0" x2="0" y2="35" stroke="${C.navyMid}" stroke-width="8"/>
      <circle cx="0" cy="0" r="13" fill="${C.navy}"/>
      <rect x="-2.5" y="-43" width="5" height="9" rx="1.5" fill="${C.yellow}"/>
      ${hands93 ? `<circle cx="-38" cy="0" r="9.5" fill="${C.amber}" stroke="${C.white}" stroke-width="2"/><circle cx="38" cy="0" r="9.5" fill="${C.amber}" stroke="${C.white}" stroke-width="2"/>` : ''}
    </g>
    ${extra}
  `;
}

/** Xe Top-down thu gọn có 4 bánh & kính lái */
function miniCar(x: number, y: number, w: number, h: number, fill: string, angle = 0, wheelAngle = 0): string {
  const hw = w / 2;
  const hh = h / 2;
  return `<g transform="translate(${x},${y}) rotate(${angle})">
    <rect x="${-hw + 2}" y="${-hh + 2}" width="${w}" height="${h}" rx="5" fill="${C.dark}" opacity="0.22"/>
    <rect x="${-hw - 2.5}" y="${hh - 12}" width="4.5" height="9" rx="1.2" fill="${C.dark}"/>
    <rect x="${hw - 2}" y="${hh - 12}" width="4.5" height="9" rx="1.2" fill="${C.dark}"/>
    <rect x="${-hw - 2.5}" y="${-hh + 5}" width="4.5" height="9" rx="1.2" fill="${C.dark}" transform="rotate(${wheelAngle},${-hw},${-hh + 9.5})"/>
    <rect x="${hw - 2}" y="${-hh + 5}" width="4.5" height="9" rx="1.2" fill="${C.dark}" transform="rotate(${wheelAngle},${hw},${-hh + 9.5})"/>
    <rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="5" fill="${fill}" stroke="${C.navy}" stroke-width="1.6"/>
    <rect x="${-hw + 3.5}" y="${-hh + 9}" width="${w - 7}" height="8" rx="2" fill="#BAE6FD"/>
  </g>`;
}

/** Gương chiếu hậu NGOÀI TRÁI — hàm SVG ĐỘC LẬP, nằm 100% BÊN NGOÀI trụ A trái */
function leftMirrorMini(m: MirrorBox): string {
  return `<g>
    <polygon points="${ptsToSvg(m.sailPoly)}" fill="#0F172A"/>
    <polygon points="${ptsToSvg(m.stalkPoly)}" fill="#020617"/>
    <polygon points="${ptsToSvg(m.housingPoly)}" fill="#0F2942" stroke="#475569" stroke-width="0.95" stroke-linejoin="round"/>
    <clipPath id="miniLeftMirrorClip"><polygon points="${ptsToSvg(m.glassPoly)}"/></clipPath>
    <g clip-path="url(#miniLeftMirrorClip)">
      <rect x="${m.glassRect.x - 1}" y="${m.glassRect.y - 1}" width="${m.glassRect.w + 2}" height="${m.glassHorizonY - m.glassRect.y + 1}" fill="#BAE6FD"/>
      <rect x="${m.glassRect.x - 1}" y="${m.glassHorizonY}" width="${m.glassRect.w + 2}" height="${m.glassRect.y + m.glassRect.h - m.glassHorizonY + 2}" fill="#475569"/>
      <line x1="${m.glassRect.x + m.glassRect.w * 0.16}" y1="${m.glassRect.y + m.glassRect.h}" x2="${m.glassRect.x + m.glassRect.w * 0.52}" y2="${m.glassHorizonY}" stroke="#E2E8F0" stroke-width="0.8" opacity="0.85"/>
      <!-- Mép hông xe mình nằm bên PHẢI mặt gương trái (đúng quang học!) -->
      <polygon points="${ptsToSvg(m.egoFlankPoly)}" fill="#E2E8F0"/>
    </g>
    <polygon points="${ptsToSvg(m.glassPoly)}" fill="none" stroke="#334155" stroke-width="0.6"/>
  </g>`;
}

/** Gương chiếu hậu NGOÀI PHẢI — hàm SVG ĐỘC LẬP, nằm 100% BÊN NGOÀI trụ A phải */
function rightMirrorMini(m: MirrorBox): string {
  return `<g>
    <polygon points="${ptsToSvg(m.sailPoly)}" fill="#0F172A"/>
    <polygon points="${ptsToSvg(m.stalkPoly)}" fill="#020617"/>
    <polygon points="${ptsToSvg(m.housingPoly)}" fill="#0F2942" stroke="#475569" stroke-width="0.95" stroke-linejoin="round"/>
    <clipPath id="miniRightMirrorClip"><polygon points="${ptsToSvg(m.glassPoly)}"/></clipPath>
    <g clip-path="url(#miniRightMirrorClip)">
      <rect x="${m.glassRect.x - 1}" y="${m.glassRect.y - 1}" width="${m.glassRect.w + 2}" height="${m.glassHorizonY - m.glassRect.y + 1}" fill="#BAE6FD"/>
      <rect x="${m.glassRect.x - 1}" y="${m.glassHorizonY}" width="${m.glassRect.w + 2}" height="${m.glassRect.y + m.glassRect.h - m.glassHorizonY + 2}" fill="#475569"/>
      <line x1="${m.glassRect.x + m.glassRect.w * 0.84}" y1="${m.glassRect.y + m.glassRect.h}" x2="${m.glassRect.x + m.glassRect.w * 0.48}" y2="${m.glassHorizonY}" stroke="#E2E8F0" stroke-width="0.8" opacity="0.85"/>
      <!-- Mép hông xe mình nằm bên TRÁI mặt gương phải (đúng quang học!) -->
      <polygon points="${ptsToSvg(m.egoFlankPoly)}" fill="#E2E8F0"/>
    </g>
    <polygon points="${ptsToSvg(m.glassPoly)}" fill="none" stroke="#334155" stroke-width="0.6"/>
  </g>`;
}

/**
 * Khung POV sedan chuẩn Toyota Vios — dùng CHUNG hệ tọa độ computePovLayout(0, 0, 160, 120):
 * 1. Trời + mặt đường + lề + vạch kẻ phối cảnh thu về điểm tụ
 * 2. Vật thể giao thông (scene)
 * 3. Kết cấu cabin: 2 trụ A chéo, trần + gương trong xe, capo, gạt mưa, táp-lô thấp, tapi cửa,
 *    đồng hồ, màn hình, bệ trung tâm + CẦN SỐ SÀN, vô lăng tròn bên trái
 * 4. Gương chiếu hậu NGOÀI trái/phải gắn chân ngoài 2 trụ A (100% ngoài kính chắn gió)
 * 5. Mũi tên / đường dẫn hướng (overlay) vẽ TRÊN CÙNG
 */
function povMini(
  scene: string,
  overlay = '',
  opts?: { sky?: string; road?: string; wheelAngle?: number; hideLaneLines?: boolean },
): string {
  const g = computePovLayout(0, 0, 160, 120, 0.36);
  const sky = opts?.sky ?? C.sky;
  const road = opts?.road ?? C.roadLight;
  const wa = opts?.wheelAngle ?? 0;
  const wl = g.wheel;
  const laneLines = opts?.hideLaneLines
    ? ''
    : `
      <line x1="${g.leftLaneTop[0]}" y1="${g.leftLaneTop[1]}" x2="${g.leftLaneBot[0]}" y2="${g.leftLaneBot[1]}" stroke="#F1F5F9" stroke-width="1.6"/>
      <line x1="${g.rightLaneTop[0]}" y1="${g.rightLaneTop[1]}" x2="${g.rightLaneBot[0]}" y2="${g.rightLaneBot[1]}" stroke="#F1F5F9" stroke-width="1.6"/>
      <line x1="${g.centerLineTop[0]}" y1="${g.centerLineTop[1]}" x2="${g.centerLineBot[0]}" y2="${g.centerLineBot[1]}" stroke="${C.yellow}" stroke-width="1.8" stroke-dasharray="4.5 3.5"/>
    `;
  return `
    <defs>
      <clipPath id="povClip"><rect width="160" height="120" rx="10"/></clipPath>
    </defs>
    <g clip-path="url(#povClip)">
      <!-- Lớp 1: Bầu trời, mặt đường, lề ngoài & vạch làn phối cảnh -->
      <rect x="0" y="0" width="160" height="${g.horizonY + 1}" fill="${sky}"/>
      <rect x="0" y="${g.horizonY}" width="160" height="${120 - g.horizonY}" fill="${road}"/>
      <polygon points="0,${g.horizonY} ${(160 * 0.34).toFixed(1)},${g.horizonY} 0,${g.dashSideY}" fill="#64748B"/>
      <polygon points="160,${g.horizonY} ${(160 * 0.66).toFixed(1)},${g.horizonY} 160,${g.dashSideY}" fill="#64748B"/>
      ${laneLines}

      <!-- Lớp 2: Vật thể / tình huống giao thông -->
      ${scene}

      <!-- Lớp 3: Cabin sedan thực tế (tách kính lái trung tâm & 2 kính cửa bên) -->
      <polygon points="0,0 29.4,6.6 20.0,81.4 0,72.6" fill="#0F172A" opacity="0.1"/>
      <polygon points="160,0 130.6,6.6 140.0,81.4 160,72.6" fill="#0F172A" opacity="0.1"/>
      <polygon points="${ptsToSvg(g.hoodLip)}" fill="#334155"/>
      <line x1="${g.wiperLeft[0][0]}" y1="${g.wiperLeft[0][1]}" x2="${g.wiperLeft[1][0]}" y2="${g.wiperLeft[1][1]}" stroke="#020617" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="${g.wiperRight[0][0]}" y1="${g.wiperRight[0][1]}" x2="${g.wiperRight[1][0]}" y2="${g.wiperRight[1][1]}" stroke="#020617" stroke-width="1.4" stroke-linecap="round"/>

      <!-- Bệ tapi cửa hai bên & táp-lô thấp -->
      <polygon points="${ptsToSvg(g.leftDoorPanel)}" fill="#0F172A"/>
      <polygon points="${ptsToSvg(g.rightDoorPanel)}" fill="#0F172A"/>
      <line x1="${g.leftDoorPanel[0][0]}" y1="${g.leftDoorPanel[0][1]}" x2="${g.leftDoorPanel[1][0]}" y2="${g.leftDoorPanel[1][1]}" stroke="#475569" stroke-width="0.9"/>
      <line x1="${g.rightDoorPanel[0][0]}" y1="${g.rightDoorPanel[0][1]}" x2="${g.rightDoorPanel[1][0]}" y2="${g.rightDoorPanel[1][1]}" stroke="#475569" stroke-width="0.9"/>
      <polygon points="${ptsToSvg(g.dashPoly)}" fill="#1E293B"/>
      <path d="${ptsToSvgPath(g.dashTopEdge, false)}" fill="none" stroke="#475569" stroke-width="0.9"/>

      <!-- Đồng hồ sau vô lăng, màn hình giải trí & nút điều hòa -->
      <polygon points="${ptsToSvg(g.clusterPoly)}" fill="#0A1220" stroke="#334155" stroke-width="0.6"/>
      <circle cx="${g.gaugeLeft.cx}" cy="${g.gaugeLeft.cy}" r="${g.gaugeLeft.r}" fill="none" stroke="#64748B" stroke-width="0.9"/>
      <circle cx="${g.gaugeRight.cx}" cy="${g.gaugeRight.cy}" r="${g.gaugeRight.r}" fill="none" stroke="#64748B" stroke-width="0.9"/>
      <rect x="${g.infotainmentRect.x}" y="${g.infotainmentRect.y}" width="${g.infotainmentRect.w}" height="${g.infotainmentRect.h}" rx="${g.infotainmentRect.r}" fill="#0A1220" stroke="#475569" stroke-width="0.7"/>
      <rect x="${g.acVentRect.x}" y="${g.acVentRect.y}" width="${g.acVentRect.w}" height="${g.acVentRect.h}" rx="${g.acVentRect.r}" fill="#0F172A"/>
      ${g.acKnobXs.map((kx) => `<circle cx="${kx}" cy="${g.acKnobY}" r="${g.acKnobR}" fill="#334155" stroke="#94A3B8" stroke-width="0.5"/>`).join('')}

      <!-- Bệ trung tâm & CẦN SỐ SÀN -->
      <polygon points="${ptsToSvg(g.consolePoly)}" fill="#1E293B" stroke="#0A1220" stroke-width="0.5"/>
      <polygon points="${ptsToSvg(g.shifterBasePoly)}" fill="#0A1220" stroke="#64748B" stroke-width="0.5"/>
      <polygon points="${ptsToSvg(g.shifterBootPoly)}" fill="#1E293B"/>
      <line x1="${g.shifterShaft[0][0]}" y1="${g.shifterShaft[0][1]}" x2="${g.shifterShaft[1][0]}" y2="${g.shifterShaft[1][1]}" stroke="#CBD5E1" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="${g.shifterKnob.cx}" cy="${g.shifterKnob.cy}" r="${g.shifterKnob.r}" fill="#020617" stroke="#94A3B8" stroke-width="0.7"/>

      <!-- Vô lăng trái TRÒN 3 chấu -->
      <rect x="${wl.cx - wl.colW / 2}" y="${wl.cy + wl.hubR * 0.4}" width="${wl.colW}" height="${120 - (wl.cy + wl.hubR * 0.4) + 1}" fill="#0A1220"/>
      <g transform="translate(${wl.cx},${wl.cy}) rotate(${wa})">
        <line x1="${-wl.r + 1}" y1="0" x2="${-wl.hubR * 0.7}" y2="0" stroke="#334155" stroke-width="${wl.rimW * 0.78}" stroke-linecap="round"/>
        <line x1="${wl.hubR * 0.7}" y1="0" x2="${wl.r - 1}" y2="0" stroke="#334155" stroke-width="${wl.rimW * 0.78}" stroke-linecap="round"/>
        <line x1="0" y1="${wl.hubR * 0.7}" x2="0" y2="${wl.r - 1}" stroke="#334155" stroke-width="${wl.rimW * 0.78}" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="${wl.r}" fill="none" stroke="#0F172A" stroke-width="${wl.rimW}"/>
        <circle cx="0" cy="0" r="${wl.r}" fill="none" stroke="#64748B" stroke-width="${wl.rimW * 0.2}"/>
        <rect x="${-wl.rimW * 0.34}" y="${-wl.r - wl.rimW * 0.46}" width="${wl.rimW * 0.68}" height="${wl.rimW * 0.92}" rx="0.6" fill="${C.yellow}"/>
        <circle cx="0" cy="0" r="${wl.hubR}" fill="#1E293B" stroke="#64748B" stroke-width="0.8"/>
      </g>

      <!-- Hai trụ A chéo, trần xe mảnh & gương chiếu hậu TRONG XE giữa trần -->
      <polygon points="${ptsToSvg(g.leftAPillar)}" fill="#1E293B"/>
      <line x1="${g.leftAPillar[1][0]}" y1="${g.leftAPillar[1][1]}" x2="${g.leftAPillar[2][0]}" y2="${g.leftAPillar[2][1]}" stroke="#64748B" stroke-width="0.7"/>
      <polygon points="${ptsToSvg(g.rightAPillar)}" fill="#1E293B"/>
      <line x1="${g.rightAPillar[0][0]}" y1="${g.rightAPillar[0][1]}" x2="${g.rightAPillar[3][0]}" y2="${g.rightAPillar[3][1]}" stroke="#64748B" stroke-width="0.7"/>
      <polygon points="${ptsToSvg(g.roofPoly)}" fill="#64748B"/>
      <polygon points="${ptsToSvg(g.leftVisor)}" fill="#475569"/>
      <polygon points="${ptsToSvg(g.rightVisor)}" fill="#475569"/>
      <polygon points="${ptsToSvg(g.interiorMirrorStem)}" fill="#0F172A"/>
      <rect x="${g.interiorMirrorHousing.x}" y="${g.interiorMirrorHousing.y}" width="${g.interiorMirrorHousing.w}" height="${g.interiorMirrorHousing.h}" rx="${g.interiorMirrorHousing.r}" fill="#0F172A"/>
      <rect x="${g.interiorMirrorGlass.x}" y="${g.interiorMirrorGlass.y}" width="${g.interiorMirrorGlass.w}" height="${g.interiorMirrorGlass.h}" rx="${g.interiorMirrorGlass.r}" fill="#334155"/>

      <!-- Lớp 4: Hai gương chiếu hậu NGOÀI tách riêng, nằm 100% ngoài trụ A -->
      ${leftMirrorMini(g.leftMirror)}
      ${rightMirrorMini(g.rightMirror)}

      <!-- Lớp 5: Mũi tên & vạch dẫn hướng luôn nằm TRÊN CÙNG -->
      ${overlay}
    </g>
    <rect width="160" height="120" rx="10" fill="none" stroke="${C.navy}" stroke-width="1.2" opacity="0.25"/>
  `;
}

/** Xe sedan phối cảnh nhỏ gọn cho POV sprite (có bóng đổ, bánh xe chạm đất, kính, đèn) */
function povCarMini(
  cx: number,
  groundY: number,
  scale = 1,
  body = '#64748B',
  rear = true,
  lightsOn = false,
): string {
  const s = scale;
  const lamp = rear ? (lightsOn ? '#EF4444' : '#B91C1C') : lightsOn ? '#FEF08A' : '#E2E8F0';
  return `<g transform="translate(${cx},${groundY}) scale(${s})">
    <ellipse cx="0" cy="1" rx="20" ry="3.4" fill="${C.dark}" opacity="0.42"/>
    <rect x="-17" y="-5" width="6.2" height="5.5" rx="1.2" fill="${C.dark}"/>
    <rect x="10.8" y="-5" width="6.2" height="5.5" rx="1.2" fill="${C.dark}"/>
    <rect x="-18.5" y="-17.5" width="37" height="13.5" rx="3" fill="${body}" stroke="${C.dark}" stroke-width="0.9"/>
    <path d="M-13.5,-17.5 L-9,-27 L9,-27 L13.5,-17.5 Z" fill="${body}" stroke="${C.dark}" stroke-width="0.9"/>
    <path d="M-10.5,-18 L-7.2,-25 L7.2,-25 L10.5,-18 Z" fill="#CBD5E1" opacity="0.88"/>
    <rect x="-16.5" y="-14" width="6" height="3.2" rx="1" fill="${lamp}"/>
    <rect x="10.5" y="-14" width="6" height="3.2" rx="1" fill="${lamp}"/>
    <rect x="-5" y="-11" width="10" height="3.5" rx="0.8" fill="#F8FAFC" opacity="0.9"/>
  </g>`;
}

/** Xe van/buýt nhỏ phối cảnh cho góc khuất cổng trường/chợ */
function povVanMini(cx: number, groundY: number, scale = 1, body = '#64748B'): string {
  const s = scale;
  return `<g transform="translate(${cx},${groundY}) scale(${s})">
    <ellipse cx="0" cy="1" rx="22" ry="3.6" fill="${C.dark}" opacity="0.42"/>
    <rect x="-18" y="-5.5" width="6.8" height="6" rx="1.2" fill="${C.dark}"/>
    <rect x="11.2" y="-5.5" width="6.8" height="6" rx="1.2" fill="${C.dark}"/>
    <rect x="-19" y="-31" width="38" height="26.5" rx="3.5" fill="${body}" stroke="${C.dark}" stroke-width="0.9"/>
    <rect x="-15.5" y="-27.5" width="31" height="10.5" rx="1.8" fill="#CBD5E1" opacity="0.88"/>
    <rect x="-16.5" y="-13" width="6" height="3.4" rx="1" fill="#B91C1C"/>
    <rect x="10.5" y="-13" width="6" height="3.4" rx="1" fill="#B91C1C"/>
    <rect x="-5" y="-11" width="10" height="3.5" rx="0.8" fill="#F8FAFC" opacity="0.9"/>
  </g>`;
}

/** Hàm xuất SVG tĩnh cho từng spriteId */
export function buildSpriteSvg(id: SpriteId): string {
  switch (id) {
    /* ==================== PEDALS ==================== */
    case 'foot_clutch_down':
      return wrap(pedalBase('down', 'idle', 'idle') + footIcon(51, 70, C.blue) + arrow(51, 20, 51, 46, C.blue, 4));
    case 'foot_clutch_bite':
      return wrap(pedalBase('bite', 'idle', 'idle') + footIcon(51, 63, C.amber) + arrow(51, 46, 51, 24, C.amber, 3.8));
    case 'foot_clutch_release':
      return wrap(pedalBase('idle', 'idle', 'idle') + footIcon(51, 56, C.green) + arrow(51, 44, 51, 18, C.green, 4));
    case 'foot_rest_deadpedal':
      return wrap(pedalBase('idle', 'idle', 'idle', true) + footIcon(23, 62, C.green) + arrow(46, 62, 31, 62, C.green, 3));
    case 'foot_clutch_brake_hold':
      return wrap(pedalBase('hold', 'hold', 'idle') + footIcon(51, 70, C.blue) + footIcon(89, 68, C.red));
    case 'foot_gas_off':
      return wrap(pedalBase('idle', 'idle', 'off') + footIcon(125, 56, C.amber) + arrow(125, 42, 125, 18, C.amber, 4));
    case 'foot_gas_light':
      return wrap(pedalBase('idle', 'idle', 'light') + footIcon(125, 62, C.green) + arrow(125, 22, 125, 42, C.green, 3.5));
    case 'foot_gas_press':
      return wrap(pedalBase('idle', 'idle', 'press') + footIcon(125, 69, C.green) + arrow(125, 19, 125, 46, C.green, 4.2));
    case 'foot_to_brake':
      return wrap(pedalBase('idle', 'tap', 'off') + footIcon(93, 62, C.amber, -14) + arrow(125, 50, 96, 50, C.red, 3.6));
    case 'foot_brake_tap':
      return wrap(pedalBase('idle', 'tap', 'idle') + footIcon(89, 62, C.amber) + arrow(89, 22, 89, 41, C.amber, 3.5));
    case 'foot_brake_firm':
      return wrap(pedalBase('idle', 'firm', 'idle') + footIcon(89, 69, C.red) + arrow(89, 18, 89, 45, C.red, 4.5));

    /* ==================== SHIFTER & HANDBRAKE ==================== */
    case 'gear_n':
      return wrap(hGateBase('N'));
    case 'gear_n_to_1':
      return wrap(hGateBase('1', 'M80,60 L44,60 L44,34', C.blue) + arrow(44, 52, 44, 38, C.blue, 3.5));
    case 'gear_1_to_2':
      return wrap(hGateBase('2', 'M44,34 L44,86', C.blue) + arrow(44, 62, 44, 78, C.blue, 3.5));
    case 'gear_2_to_3':
      return wrap(hGateBase('3', 'M44,86 L44,60 L80,60 L80,34', C.blue) + arrow(80, 56, 80, 40, C.blue, 3.5));
    case 'gear_3_to_4':
      return wrap(hGateBase('4', 'M80,34 L80,86', C.blue) + arrow(80, 62, 80, 78, C.blue, 3.5));
    case 'gear_4_to_5':
      return wrap(hGateBase('5', 'M80,86 L80,60 L116,60 L116,34', C.green) + arrow(116, 56, 116, 40, C.green, 3.5));
    case 'gear_downshift_low':
      return wrap(hGateBase('2', 'M80,34 L80,60 L44,60 L44,86', C.amber) + arrow(44, 62, 44, 78, C.amber, 3.5));
    case 'gear_to_r':
      return wrap(hGateBase('R', 'M80,60 L116,60 L116,86', C.red) + arrow(116, 62, 116, 78, C.red, 3.5));
    case 'hand_handbrake_up':
      return wrap(`
        <rect x="24" y="82" width="112" height="16" rx="6" fill="#CBD5E1"/>
        <g transform="translate(52,86) rotate(-38)">
          <rect x="0" y="-8" width="66" height="16" rx="7" fill="${C.navy}"/>
          <rect x="52" y="-7" width="18" height="14" rx="5" fill="${C.red}"/>
        </g>
        ${arrow(102, 74, 96, 30, C.red, 4)}
      `);
    case 'hand_handbrake_down':
      return wrap(`
        <rect x="24" y="82" width="112" height="16" rx="6" fill="#CBD5E1"/>
        <rect x="52" y="70" width="68" height="15" rx="7" fill="${C.navy}"/>
        <rect x="104" y="71" width="18" height="13" rx="5" fill="${C.green}"/>
        ${arrow(102, 32, 102, 64, C.green, 4)}
      `);

    /* ==================== STEERING & SIGNALS ==================== */
    case 'wheel_9_3':
      return wrap(wheelGraphic(0, true));
    case 'wheel_straight':
      return wrap(wheelGraphic(0, false, arrow(80, 112, 80, 96, C.green, 3.5)));
    case 'wheel_left_slight':
      return wrap(wheelGraphic(-24, false, `<path d="M54,24 A44,44 0 0 0 32,48" fill="none" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>` + arrow(34, 44, 28, 56, C.blue, 3.5)));
    case 'wheel_left_full':
      return wrap(wheelGraphic(-68, false, `<path d="M68,14 A48,48 0 0 0 28,58" fill="none" stroke="${C.amber}" stroke-width="4.5" stroke-linecap="round"/>` + arrow(30, 52, 26, 68, C.amber, 3.5)));
    case 'wheel_right_slight':
      return wrap(wheelGraphic(24, false, `<path d="M106,24 A44,44 0 0 1 128,48" fill="none" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>` + arrow(126, 44, 132, 56, C.blue, 3.5)));
    case 'wheel_right_full':
      return wrap(wheelGraphic(68, false, `<path d="M92,14 A48,48 0 0 1 132,58" fill="none" stroke="${C.amber}" stroke-width="4.5" stroke-linecap="round"/>` + arrow(130, 52, 134, 68, C.amber, 3.5)));
    case 'wheel_return':
      return wrap(wheelGraphic(0, false, arrow(32, 46, 54, 22, C.green, 3.6) + arrow(128, 46, 106, 22, C.green, 3.6)));
    case 'signal_left':
      return wrap(`<rect x="18" y="34" width="124" height="52" rx="10" fill="${C.navy}"/>${arrow(94, 60, 36, 60, C.yellow, 6)}<circle cx="116" cy="60" r="10" fill="${C.green}"/>`);
    case 'signal_right':
      return wrap(`<rect x="18" y="34" width="124" height="52" rx="10" fill="${C.navy}"/>${arrow(66, 60, 124, 60, C.yellow, 6)}<circle cx="44" cy="60" r="10" fill="${C.green}"/>`);
    case 'signal_hazard':
      return wrap(`<polygon points="80,18 134,98 26,98" fill="${C.redSoft}" stroke="${C.red}" stroke-width="5" stroke-linejoin="round"/><polygon points="80,40 112,86 48,86" fill="none" stroke="${C.red}" stroke-width="3.5" stroke-linejoin="round"/>`);
    case 'lights_low_fog':
      return wrap(`<rect x="20" y="32" width="120" height="56" rx="10" fill="#1E293B"/><path d="M62,40 A20,20 0 0 1 62,80 Z" fill="${C.green}"/><line x1="68" y1="48" x2="118" y2="56" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round"/><line x1="68" y1="60" x2="118" y2="68" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round"/><line x1="68" y1="72" x2="118" y2="80" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round"/>`);

    /* ==================== MIRRORS & OBSERVATION ==================== */
    case 'mirror_check_3':
      return wrap(`
        <rect x="52" y="18" width="56" height="20" rx="5" fill="${C.blueSoft}" stroke="${C.navy}" stroke-width="2.5"/>
        <rect x="14" y="48" width="44" height="28" rx="6" fill="${C.blueSoft}" stroke="${C.navy}" stroke-width="2.5"/>
        <rect x="102" y="48" width="44" height="28" rx="6" fill="${C.blueSoft}" stroke="${C.navy}" stroke-width="2.5"/>
        ${miniCar(80, 92, 30, 36, C.navy)}
        ${arrow(66, 80, 42, 64, C.amber, 2.8)}
        ${arrow(94, 80, 118, 64, C.amber, 2.8)}
        ${arrow(80, 74, 80, 42, C.amber, 2.8)}
      `);
    case 'mirror_left_check':
      return wrap(`
        <rect x="16" y="24" width="128" height="72" rx="12" fill="${C.sky}" stroke="${C.navy}" stroke-width="3.5"/>
        <rect x="20" y="60" width="120" height="32" rx="4" fill="${C.roadLight}"/>
        <polygon points="114,56 140,48 140,92 106,92" fill="${C.navyMid}"/>
        <circle cx="58" cy="70" r="10" fill="${C.amber}"/>
        ${arrow(82, 50, 48, 50, C.yellow, 3.5)}
      `);
    case 'mirror_right_curb':
      return wrap(`
        <rect x="16" y="24" width="128" height="72" rx="12" fill="${C.sky}" stroke="${C.navy}" stroke-width="3.5"/>
        <rect x="20" y="60" width="120" height="32" rx="4" fill="${C.roadLight}"/>
        <rect x="114" y="60" width="26" height="32" fill="#CBD5E1"/>
        <polygon points="20,48 46,56 54,92 20,92" fill="${C.navyMid}"/>
        ${arrow(78, 76, 108, 76, C.green, 3.5)}
      `);
    case 'shoulder_check_left':
      return wrap(`
        ${miniCar(88, 62, 34, 58, C.blue)}
        <polygon points="68,62 18,32 18,96" fill="${C.amberSoft}" stroke="${C.amber}" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="78" cy="52" r="7" fill="${C.yellow}" stroke="${C.navy}" stroke-width="1.5"/>
        ${arrow(72, 54, 34, 72, C.amber, 3.5)}
      `);
    case 'shoulder_check_right':
      return wrap(`
        ${miniCar(72, 62, 34, 58, C.blue)}
        <polygon points="92,62 142,32 142,96" fill="${C.amberSoft}" stroke="${C.amber}" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="82" cy="52" r="7" fill="${C.yellow}" stroke="${C.navy}" stroke-width="1.5"/>
        ${arrow(88, 54, 126, 72, C.amber, 3.5)}
      `);

    /* ==================== POV SCENES (UNIFIED VIOS CABIN GEOMETRY) ==================== */
    case 'pov_straight_lane':
      return wrap(povMini('', arrow(80, 77, 80, 46, C.green, 3.2)));
    case 'pov_front_stop_wheels':
      return wrap(
        povMini(
          povCarMini(80, 64, 1.05, '#64748B', true, true),
          `<line x1="48" y1="68" x2="112" y2="68" stroke="${C.green}" stroke-width="2.4" stroke-dasharray="5 3"/>`,
        ),
      );
    case 'pov_hill_tailgate':
      return wrap(
        povMini(
          `<polygon points="48,30 112,30 136,82 24,82" fill="${C.roadLight}"/><line x1="80" y1="30" x2="80" y2="82" stroke="${C.yellow}" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.8"/>${povCarMini(80, 56, 0.85, C.blue, true, true)}`,
          arrow(80, 77, 80, 58, C.green, 3),
          { hideLaneLines: true },
        ),
      );
    case 'pov_pothole_avoid':
      return wrap(
        povMini(
          `<ellipse cx="60" cy="66" rx="13" ry="5" fill="${C.dark}" stroke="${C.red}" stroke-width="2"/>`,
          `<path d="M84,78 Q92,62 88,46" fill="none" stroke="${C.green}" stroke-width="3"/>` + arrow(89, 54, 88, 43, C.green, 3),
        ),
      );
    case 'pov_curb_diagonal':
      return wrap(
        povMini(
          `<polygon points="98,43 136,43 136,82 82,82" fill="#CBD5E1"/><line x1="98" y1="43" x2="82" y2="82" stroke="#94A3B8" stroke-width="1.8"/>`,
          arrow(58, 76, 102, 54, C.green, 3.2),
        ),
      );
    case 'pov_narrow_gap':
      return wrap(
        povMini(
          `${povCarMini(42, 74, 0.86, '#64748B', true, false)}${povCarMini(118, 74, 0.86, '#64748B', true, false)}`,
          arrow(80, 77, 80, 46, C.green, 3.2),
        ),
      );
    case 'pov_blind_spot_school':
      return wrap(
        povMini(
          `${povVanMini(112, 73, 0.9, '#64748B')}<ellipse cx="86" cy="73" rx="5.5" ry="1.8" fill="${C.dark}" opacity="0.4"/><circle cx="86" cy="56" r="4.5" fill="${C.red}"/><rect x="82.5" y="60.5" width="7" height="12" rx="2" fill="${C.amber}"/>`,
          `<line x1="76" y1="78" x2="76" y2="52" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="4 3"/>`,
        ),
      );
    case 'pov_pedestrian_stop':
      return wrap(
        povMini(
          `<g fill="${C.white}"><rect x="34" y="62" width="14" height="5"/><rect x="54" y="62" width="14" height="5"/><rect x="74" y="62" width="14" height="5"/><rect x="94" y="62" width="14" height="5"/><rect x="114" y="62" width="12" height="5"/></g><circle cx="76" cy="48" r="4.5" fill="${C.red}"/><rect x="72.5" y="52.5" width="7" height="10" rx="2" fill="${C.red}"/>`,
          `<line x1="36" y1="74" x2="124" y2="74" stroke="${C.red}" stroke-width="2.4"/>`,
        ),
      );
    case 'pov_night_glare':
      return wrap(
        povMini(
          `<circle cx="58" cy="47" r="15" fill="${C.yellow}" opacity="0.5"/><circle cx="58" cy="47" r="5" fill="${C.white}"/>${povCarMini(58, 59, 0.72, '#334155', false, true)}`,
          arrow(84, 77, 122, 58, C.green, 3.2),
          { sky: '#0F172A', road: '#1E293B' },
        ),
      );
    case 'pov_fog_rain':
      return wrap(
        povMini(
          `<polygon points="48,80 112,80 128,43 32,43" fill="${C.yellow}" opacity="0.24"/>${povCarMini(80, 58, 0.78, '#64748B', true, true)}<rect x="20" y="34" width="120" height="44" fill="#CBD5E1" opacity="0.28"/>`,
          arrow(80, 77, 80, 58, C.yellow, 2.8),
          { sky: '#94A3B8', road: '#64748B' },
        ),
      );
    case 'pov_flood_check':
      return wrap(
        povMini(
          `<rect x="0" y="54" width="160" height="30" fill="#38BDF8" opacity="0.78"/><line x1="28" y1="64" x2="132" y2="64" stroke="${C.white}" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="80" y1="36" x2="80" y2="54" stroke="${C.red}" stroke-width="2.4"/>`,
          `<line x1="50" y1="54" x2="110" y2="54" stroke="${C.red}" stroke-width="2.2" stroke-dasharray="4 3"/>`,
        ),
      );
    case 'pov_truck_blindspot':
      return wrap(
        povMini(
          `<polygon points="88,43 134,43 128,74 80,74" fill="${C.red}" opacity="0.24"/>${povVanMini(112, 71, 1.05, '#475569')}`,
          arrow(64, 76, 64, 48, C.green, 3) + `<line x1="84" y1="74" x2="94" y2="48" stroke="${C.red}" stroke-width="2.2" stroke-dasharray="4 3"/>`,
        ),
      );
    case 'pov_oncoming_encroach':
      return wrap(
        povMini(
          `<circle cx="70" cy="49" r="10" fill="${C.yellow}" opacity="0.35"/>${povCarMini(70, 62, 0.92, C.red, false, true)}`,
          arrow(90, 77, 118, 60, C.green, 3.2),
        ),
      );
    case 'pov_blocked_lane':
      return wrap(
        povMini(
          `${povCarMini(92, 65, 0.92, '#64748B', true, true)}<polygon points="74,69 78,56 82,69" fill="${C.amber}" stroke="${C.white}" stroke-width="0.6"/>`,
          `<path d="M84,78 Q70,66 56,50" fill="none" stroke="${C.amber}" stroke-width="3"/>` + arrow(64, 59, 54, 47, C.amber, 3),
        ),
      );
    case 'pov_motorbike_cutin':
      return wrap(
        povMini(
          `<ellipse cx="96" cy="70" rx="8" ry="2.4" fill="${C.dark}" opacity="0.4"/><rect x="93" y="61" width="6" height="9" rx="2" fill="${C.dark}"/><rect x="90" y="51" width="12" height="11" rx="3" fill="${C.amber}" stroke="${C.dark}" stroke-width="0.8"/><circle cx="96" cy="46" r="4.2" fill="${C.navy}"/>` + arrow(112, 58, 80, 62, C.red, 2.8),
          `<line x1="40" y1="74" x2="120" y2="74" stroke="${C.red}" stroke-width="2.4"/>`,
        ),
      );
    case 'pov_parking_exit_blind':
      return wrap(
        povMini(
          `${povVanMini(42, 73, 0.95, '#64748B')}${povVanMini(118, 73, 0.95, '#475569')}`,
          arrow(80, 77, 80, 48, C.amber, 3) + arrow(66, 62, 50, 58, C.red, 2.2) + arrow(94, 62, 110, 58, C.red, 2.2),
        ),
      );
    case 'pov_bridge_narrow':
      return wrap(
        povMini(
          `<line x1="36" y1="68" x2="62" y2="43" stroke="#94A3B8" stroke-width="3"/><line x1="124" y1="68" x2="98" y2="43" stroke="#94A3B8" stroke-width="3"/><ellipse cx="92" cy="65" rx="9" ry="3.5" fill="#64748B" stroke="${C.amber}" stroke-width="1.2"/>`,
          arrow(72, 77, 74, 48, C.green, 3),
        ),
      );

    /* ==================== TOP-DOWN SCENES ==================== */
    case 'top_u_turn_1':
      return wrap(`<rect x="12" y="20" width="136" height="80" rx="6" fill="${C.road}"/><line x1="12" y1="60" x2="148" y2="60" stroke="${C.yellow}" stroke-width="2" stroke-dasharray="8 6"/><path d="M36,80 C116,80 116,40 42,40" fill="none" stroke="${C.green}" stroke-width="4.5"/>${arrow(54, 40, 34, 40, C.green, 4)}${miniCar(46, 80, 18, 30, C.blue, 90, -24)}`);
    case 'top_u_turn_k':
      return wrap(`<rect x="12" y="24" width="136" height="72" rx="6" fill="${C.road}"/><path d="M28,82 Q66,76 80,34" fill="none" stroke="#38BDF8" stroke-width="4"/><path d="M80,34 Q102,60 128,82" fill="none" stroke="${C.amber}" stroke-width="4" stroke-dasharray="5 3"/><path d="M128,82 Q88,42 32,36" fill="none" stroke="${C.green}" stroke-width="4"/><circle cx="28" cy="82" r="8" fill="${C.blue}"/><circle cx="80" cy="34" r="8" fill="${C.amber}"/><circle cx="128" cy="82" r="8" fill="${C.green}"/><text x="28" y="85.5" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="white">1</text><text x="80" y="37.5" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="white">2</text><text x="128" y="85.5" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="white">3</text>`);
    case 'top_right_offtrack':
      return wrap(`<rect x="28" y="10" width="52" height="100" fill="${C.road}"/><rect x="28" y="28" width="118" height="48" fill="${C.road}"/><rect x="80" y="76" width="22" height="18" fill="${C.red}"/><path d="M64,98 Q74,48 124,44" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="5 3"/><path d="M64,102 Q82,70 124,62" fill="none" stroke="${C.red}" stroke-width="4"/>${miniCar(76, 62, 20, 34, C.blue, 48, 24)}`);
    case 'top_left_center':
      return wrap(`<rect x="56" y="10" width="48" height="100" fill="${C.road}"/><rect x="14" y="36" width="132" height="48" fill="${C.road}"/><circle cx="80" cy="60" r="4.5" fill="${C.yellow}"/><path d="M88,100 L88,58 Q88,44 26,44" fill="none" stroke="${C.green}" stroke-width="4"/>${arrow(40, 44, 22, 44, C.green, 3.5)}${miniCar(88, 84, 18, 30, C.blue)}`);
    case 'top_narrow_gate':
      return wrap(`<rect x="16" y="54" width="128" height="54" fill="${C.road}"/><rect x="56" y="12" width="48" height="46" fill="${C.roadLight}"/><rect x="46" y="46" width="12" height="12" fill="${C.red}"/><rect x="102" y="46" width="12" height="12" fill="${C.red}"/>${miniCar(98, 86, 20, 34, C.blue, -24, -18)}${arrow(92, 70, 80, 36, C.green, 3.5)}`);
    case 'top_oncoming_yield':
      return wrap(`<rect x="36" y="10" width="88" height="100" fill="${C.road}"/>${miniCar(62, 34, 22, 36, C.red, 180)}${miniCar(98, 84, 22, 36, C.green)}${arrow(62, 56, 62, 84, C.red, 3.2)}`);
    case 'top_overtake_pass':
      return wrap(`<rect x="10" y="22" width="140" height="76" rx="6" fill="${C.road}"/><line x1="10" y1="60" x2="150" y2="60" stroke="${C.yellow}" stroke-width="2" stroke-dasharray="8 5"/>${miniCar(80, 80, 22, 38, '#64748B', 90)}<path d="M26,80 C52,80 52,40 84,40 C114,40 118,80 140,80" fill="none" stroke="${C.green}" stroke-width="3.5"/>${miniCar(78, 40, 20, 34, C.blue, 90)}`);
    case 'top_overtake_abort':
      return wrap(`<rect x="10" y="22" width="140" height="76" rx="6" fill="${C.road}"/><line x1="10" y1="60" x2="150" y2="60" stroke="${C.yellow}" stroke-width="2" stroke-dasharray="8 5"/>${miniCar(94, 80, 20, 34, '#64748B', 90)}${miniCar(128, 40, 20, 34, C.red, -90)}<path d="M58,40 Q48,74 28,80" fill="none" stroke="${C.red}" stroke-width="4"/>${arrow(46, 68, 28, 79, C.red, 3.5)}${miniCar(58, 40, 18, 30, C.amber, 90)}`);
    case 'top_reverse_straight':
      return wrap(`<rect x="44" y="10" width="72" height="100" fill="${C.road}"/>${miniCar(80, 42, 24, 42, C.blue)}${arrow(80, 68, 80, 102, C.amber, 4.5)}`);
    case 'top_reverse_curve':
      return wrap(`<rect x="20" y="14" width="120" height="92" fill="${C.road}"/><rect x="96" y="48" width="44" height="58" fill="#E2E8F0"/><path d="M68,36 Q68,84 116,84" fill="none" stroke="${C.amber}" stroke-width="4" stroke-dasharray="5 3"/>${miniCar(68, 40, 22, 36, C.blue, 0, -26)}`);
    case 'top_park_perp':
      return wrap(`<rect x="14" y="14" width="132" height="92" fill="${C.roadLight}"/><rect x="54" y="16" width="52" height="56" fill="none" stroke="${C.green}" stroke-width="3" stroke-dasharray="5 3"/>${miniCar(80, 44, 24, 40, C.green)}${arrow(80, 96, 80, 72, C.yellow, 3.5)}`);
    case 'top_park_parallel':
      return wrap(`<rect x="16" y="14" width="96" height="92" fill="${C.road}"/><rect x="112" y="14" width="32" height="92" fill="#CBD5E1"/>${miniCar(92, 26, 20, 32, '#64748B')}${miniCar(92, 94, 20, 32, '#64748B')}<rect x="78" y="44" width="28" height="34" fill="none" stroke="${C.green}" stroke-width="2.5" stroke-dasharray="4 3"/>${miniCar(56, 62, 20, 32, C.blue, 24, 22)}`);
    case 'top_park_slope_up':
      return wrap(`<rect x="28" y="12" width="76" height="96" fill="${C.road}"/><rect x="104" y="12" width="28" height="96" fill="#CBD5E1"/>${miniCar(82, 62, 26, 46, C.green, 0, -28)}${arrow(48, 86, 48, 28, C.yellow, 3.5)}`);
    case 'top_park_slope_down':
      return wrap(`<rect x="28" y="12" width="76" height="96" fill="${C.road}"/><rect x="104" y="12" width="28" height="96" fill="#CBD5E1"/>${miniCar(82, 62, 26, 46, C.blue, 0, 28)}${arrow(48, 28, 48, 86, C.yellow, 3.5)}`);
    case 'top_highway_merge':
      return wrap(`<rect x="12" y="20" width="136" height="44" fill="${C.road}"/><polygon points="12,98 84,64 148,64 12,108" fill="${C.roadLight}"/><path d="M24,96 L80,68 L134,42" fill="none" stroke="${C.green}" stroke-width="4"/>${arrow(114, 52, 138, 40, C.green, 3.5)}${miniCar(66, 75, 18, 30, C.blue, 64)}`);
    case 'top_highway_150m':
      return wrap(`<rect x="10" y="24" width="140" height="72" rx="6" fill="${C.road}"/><polygon points="36,56 26,76 46,76" fill="${C.yellow}"/><line x1="52" y1="68" x2="108" y2="68" stroke="${C.green}" stroke-width="3"/>${miniCar(128, 68, 18, 30, C.amber, 90)}`);
    case 'top_roundabout_r303':
      return wrap(`<rect x="12" y="12" width="136" height="96" fill="${C.road}"/><circle cx="80" cy="60" r="34" fill="none" stroke="${C.white}" stroke-width="2" stroke-dasharray="6 4"/><circle cx="80" cy="60" r="18" fill="${C.blue}"/><path d="M66,30 A34,34 0 0 0 46,66" fill="none" stroke="${C.yellow}" stroke-width="4"/>${arrow(50, 52, 46, 68, C.yellow, 3.5)}${miniCar(80, 102, 16, 24, C.green)}`);
    case 'top_yield_right':
      return wrap(`<rect x="56" y="10" width="48" height="100" fill="${C.road}"/><rect x="14" y="36" width="132" height="48" fill="${C.road}"/>${miniCar(120, 50, 18, 28, C.amber, -90)}${arrow(102, 50, 74, 50, C.amber, 3.5)}${miniCar(86, 94, 18, 28, C.blue)}`);
    case 'top_gridlock_stop':
      return wrap(`<rect x="46" y="10" width="68" height="100" fill="${C.road}"/><rect x="14" y="28" width="132" height="36" fill="${C.road}"/><line x1="46" y1="68" x2="114" y2="68" stroke="${C.red}" stroke-width="4"/>${miniCar(80, 90, 22, 34, C.green)}${miniCar(56, 46, 16, 26, C.red, 90)}${miniCar(104, 46, 16, 26, C.red, 90)}`);
    case 'top_priority_corridor':
      return wrap(`<rect x="16" y="12" width="128" height="96" fill="${C.road}"/>${miniCar(56, 56, 22, 36, C.red)}${miniCar(112, 74, 22, 36, C.green)}${arrow(56, 36, 56, 14, C.red, 4)}${arrow(82, 54, 112, 68, C.green, 3)}`);
    case 'top_following_gap':
      return wrap(`<rect x="38" y="10" width="84" height="100" fill="${C.road}"/>${miniCar(80, 28, 22, 34, '#64748B')}${miniCar(80, 92, 22, 34, C.green)}<line x1="80" y1="48" x2="80" y2="72" stroke="${C.yellow}" stroke-width="3" stroke-dasharray="4 3"/>`);
    case 'top_speed_bump':
      return wrap(`<rect x="28" y="10" width="104" height="100" fill="${C.road}"/><g><rect x="28" y="42" width="20" height="12" fill="${C.yellow}"/><rect x="48" y="42" width="20" height="12" fill="${C.slate}"/><rect x="68" y="42" width="20" height="12" fill="${C.yellow}"/><rect x="88" y="42" width="20" height="12" fill="${C.slate}"/><rect x="108" y="42" width="24" height="12" fill="${C.yellow}"/></g>${miniCar(80, 82, 22, 36, C.green)}`);
    case 'top_railway_5m':
      return wrap(`<rect x="10" y="24" width="140" height="18" fill="#64748B"/><line x1="10" y1="28" x2="150" y2="28" stroke="${C.white}" stroke-width="3"/><line x1="10" y1="38" x2="150" y2="38" stroke="${C.white}" stroke-width="3"/><line x1="30" y1="62" x2="130" y2="62" stroke="${C.red}" stroke-width="3"/>${miniCar(80, 88, 22, 36, C.green)}<line x1="80" y1="44" x2="80" y2="60" stroke="${C.yellow}" stroke-width="2.5"/>`);
    case 'top_uturn_median':
      return wrap(`<rect x="12" y="16" width="136" height="88" rx="6" fill="${C.road}"/><rect x="12" y="56" width="46" height="8" fill="#CBD5E1"/><rect x="102" y="56" width="46" height="8" fill="#CBD5E1"/><path d="M36,80 L76,80 Q96,60 76,40 L34,40" fill="none" stroke="${C.green}" stroke-width="4"/>${arrow(48, 40, 28, 40, C.green, 3.5)}${miniCar(46, 80, 18, 28, C.blue, 90)}${miniCar(126, 36, 18, 28, C.red, -90)}`);
    case 'top_oncoming_truck_wind':
      return wrap(`<rect x="16" y="10" width="128" height="100" fill="${C.road}"/><line x1="80" y1="10" x2="80" y2="110" stroke="${C.yellow}" stroke-width="2" stroke-dasharray="6 5"/><rect x="34" y="22" width="28" height="54" rx="4" fill="#475569" stroke="${C.dark}" stroke-width="1.5"/>${miniCar(108, 76, 20, 34, C.green)}<path d="M68,42 Q80,50 92,42 M68,62 Q80,70 92,62" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/>`);
    case 'top_lane_blocked_bypass':
      return wrap(`<rect x="16" y="10" width="128" height="100" fill="${C.road}"/><line x1="80" y1="10" x2="80" y2="110" stroke="${C.yellow}" stroke-width="2" stroke-dasharray="6 5"/>${miniCar(106, 56, 20, 34, '#64748B')}<polygon points="90,74 96,64 102,74" fill="${C.amber}"/><path d="M106,96 Q90,78 68,60 Q64,38 102,22" fill="none" stroke="${C.green}" stroke-width="3.5" stroke-dasharray="5 3"/>${miniCar(106, 94, 18, 28, C.blue)}`);
    case 'top_motorbike_roundabout':
      return wrap(`<rect x="12" y="12" width="136" height="96" fill="${C.road}"/><circle cx="80" cy="48" r="24" fill="${C.blue}" opacity="0.85"/>${miniCar(80, 92, 22, 34, C.green)}<circle cx="52" cy="86" r="6" fill="${C.amber}"/><circle cx="108" cy="86" r="6" fill="${C.amber}"/>${arrow(52, 78, 60, 56, C.red, 2.8)}${arrow(108, 78, 100, 56, C.red, 2.8)}`);
    case 'top_multilane_merge':
      return wrap(`<rect x="10" y="18" width="140" height="84" rx="6" fill="${C.road}"/><line x1="10" y1="46" x2="150" y2="46" stroke="${C.white}" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="10" y1="74" x2="150" y2="74" stroke="${C.white}" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M24,88 L56,88 Q70,88 76,60 L98,60 Q112,60 120,32 L142,32" fill="none" stroke="${C.green}" stroke-width="3.5"/>${miniCar(36, 88, 16, 26, C.blue, 90)}${miniCar(88, 60, 16, 26, C.amber, 90)}`);
    case 'top_reverse_tight_moto':
      return wrap(`<rect x="14" y="12" width="132" height="96" fill="${C.roadLight}"/><rect x="52" y="16" width="56" height="54" fill="none" stroke="${C.green}" stroke-width="2.5" stroke-dasharray="5 3"/><circle cx="114" cy="64" r="7" fill="${C.amber}"/><path d="M40,94 Q78,94 80,46" fill="none" stroke="${C.amber}" stroke-width="3.5" stroke-dasharray="5 3"/>${miniCar(80, 44, 22, 36, C.blue)}`);

    /* ==================== CHECKS & SAFETY ==================== */
    case 'check_walkaround':
      return wrap(`${miniCar(80, 60, 32, 56, C.navy)}<circle cx="80" cy="60" r="44" fill="none" stroke="${C.amber}" stroke-width="3.5" stroke-dasharray="10 6"/>${arrow(124, 58, 120, 40, C.amber, 3.5)}`);
    case 'check_seat_posture':
      return wrap(`<path d="M44,88 L62,88 L76,66 L96,66" fill="none" stroke="${C.navy}" stroke-width="6" stroke-linecap="round"/><path d="M48,84 L48,46 L76,50" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/><circle cx="52" cy="32" r="10" fill="${C.amber}"/><line x1="102" y1="40" x2="112" y2="70" stroke="${C.navy}" stroke-width="5"/><line x1="102" y1="40" x2="76" y2="50" stroke="${C.blue}" stroke-width="4"/>`);
    case 'check_dash_warning':
      return wrap(`<rect x="18" y="30" width="124" height="60" rx="10" fill="${C.dark}"/><circle cx="56" cy="60" r="18" fill="${C.red}"/><polygon points="106,42 126,78 86,78" fill="${C.yellow}"/><rect x="54" y="49" width="4" height="14" rx="2" fill="white"/><circle cx="56" cy="69" r="2.5" fill="white"/><rect x="104" y="54" width="4" height="12" rx="2" fill="${C.dark}"/><circle cx="106" cy="72" r="2.2" fill="${C.dark}"/>`);
    case 'check_bottle_calib':
      return wrap(`${miniCar(80, 74, 34, 48, C.navy)}<rect x="46" y="24" width="10" height="18" rx="3" fill="${C.blue}"/><rect x="75" y="14" width="10" height="18" rx="3" fill="${C.red}"/><rect x="104" y="24" width="10" height="18" rx="3" fill="${C.green}"/>`);
    case 'check_tire_bulge':
      return wrap(`<circle cx="80" cy="62" r="34" fill="${C.dark}"/><circle cx="80" cy="62" r="16" fill="#CBD5E1"/><ellipse cx="114" cy="62" rx="10" ry="12" fill="${C.red}"/>`);
    case 'check_hood_hot':
      return wrap(`<rect x="26" y="62" width="108" height="28" rx="6" fill="${C.navy}"/><path d="M56,56 Q50,40 60,26 M80,54 Q74,38 84,24 M104,56 Q98,40 108,26" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/><line x1="28" y1="26" x2="132" y2="94" stroke="${C.red}" stroke-width="5" opacity="0.7"/>`);
    case 'check_rest_stop':
      return wrap(`<rect x="24" y="34" width="112" height="58" rx="8" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="3"/><circle cx="62" cy="63" r="16" fill="${C.white}" stroke="${C.green}" stroke-width="3"/><line x1="62" y1="63" x2="62" y2="52" stroke="${C.navy}" stroke-width="3"/><line x1="62" y1="63" x2="72" y2="63" stroke="${C.navy}" stroke-width="3"/><rect x="92" y="50" width="28" height="22" rx="4" fill="${C.green}"/>`);
    case 'check_engine_start':
      return wrap(`<circle cx="80" cy="60" r="34" fill="${C.navy}" stroke="${C.slateLight}" stroke-width="4"/><circle cx="80" cy="60" r="24" fill="${C.green}"/><polygon points="73,46 98,60 73,74" fill="white"/>`);
    case 'check_lane_arrows':
      return wrap(`<rect x="16" y="14" width="128" height="92" rx="6" fill="${C.road}"/><line x1="58" y1="14" x2="58" y2="106" stroke="${C.yellow}" stroke-width="3.5"/><line x1="102" y1="14" x2="102" y2="106" stroke="${C.white}" stroke-width="2" stroke-dasharray="8 6"/>${arrow(37, 88, 37, 34, C.white, 3.5)}${arrow(80, 88, 80, 34, C.white, 3.5)}${arrow(124, 88, 124, 38, C.white, 3.5)}${arrow(124, 52, 138, 42, C.white, 3.2)}`);
    case 'check_sahinh_map':
      return wrap(`<rect x="16" y="16" width="128" height="88" rx="8" fill="${C.blueSoft}" stroke="${C.navy}" stroke-width="2.5"/><path d="M30,86 L30,36 L80,36 L80,68 L130,68 L130,34" fill="none" stroke="${C.blue}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="86" r="7" fill="${C.green}"/><circle cx="130" cy="34" r="7" fill="${C.red}"/>`);
    case 'check_cargo_cattle':
      return wrap(`<rect x="14" y="20" width="132" height="80" rx="6" fill="${C.road}"/><rect x="66" y="34" width="28" height="22" rx="4" fill="${C.amber}" stroke="${C.white}" stroke-width="1.5"/>${miniCar(80, 86, 22, 34, C.blue)}${arrow(80, 68, 80, 58, C.red, 3.5)}`);
    case 'check_hydroplane':
      return wrap(`<rect x="14" y="20" width="132" height="80" rx="6" fill="#38BDF8" opacity="0.65"/><path d="M24,42 Q40,34 56,42 T88,42 T120,42" fill="none" stroke="white" stroke-width="3"/>${miniCar(80, 66, 24, 42, C.navy)}`);
    case 'check_brake_mat':
      return wrap(pedalBase('idle', 'idle', 'off') + `<polygon points="108,82 142,82 142,60 112,68" fill="${C.red}" opacity="0.78"/>${arrow(136, 98, 114, 98, C.green, 3.5)}`);
  }
}
