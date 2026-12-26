import React from 'react';
import { computePovLayout, ptsToSvg } from '../data/povCabinGeometry';
import {
  DEFAULT_VIOS_CALIBRATION,
  computeViosCalibration,
  type ViosCalibrationResult,
} from '../data/viosGeometry';
import { SUPPLEMENTAL_3D_SPECS } from '../data/unifiedChaptersMeta';
import type { Supplemental3DId } from '../types/unifiedCurriculum';

interface Supplemental3DVisualProps {
  id: Supplemental3DId;
  calibration?: ViosCalibrationResult;
  onZoom?: (id: Supplemental3DId) => void;
  className?: string;
}

const C = {
  navy: '#0F2942',
  slate: '#334155',
  muted: '#64748B',
  asphalt: '#3B4859',
  asphaltDark: '#1E293B',
  sky: '#DBEAFE',
  guide: '#0369A1',
  guideSoft: '#E0F2FE',
  safety: '#D95F02',
  safetySoft: '#FFEDD5',
  pass: '#047857',
  passSoft: '#D1FAE5',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  yellow: '#F59E0B',
  car: '#F8FAFC',
  carEdge: '#0F172A',
};

function IsometricViosTop({
  cx,
  cy,
  angle = 0,
  scale = 1,
  fill = '#0369A1',
  label,
}: {
  cx: number;
  cy: number;
  angle?: number;
  scale?: number;
  fill?: string;
  label?: string;
}) {
  const w = 34 * scale;
  const h = 72 * scale;
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
      {/* Bóng đổ tạo chiều sâu 3D */}
      <rect x={-w / 2 + 4} y={-h / 2 + 5} width={w} height={h} rx={8 * scale} fill="#0F172A" opacity={0.22} />
      {/* 4 bánh xe */}
      <rect x={-w / 2 - 3} y={-h * 0.34} width={5} height={14 * scale} rx={2} fill="#0F172A" />
      <rect x={w / 2 - 2} y={-h * 0.34} width={5} height={14 * scale} rx={2} fill="#0F172A" />
      <rect x={-w / 2 - 3} y={h * 0.14} width={5} height={14 * scale} rx={2} fill="#0F172A" />
      <rect x={w / 2 - 2} y={h * 0.14} width={5} height={14 * scale} rx={2} fill="#0F172A" />
      {/* Gương ngoài */}
      <polygon points={`${-w / 2},${-h * 0.2} ${-w / 2 - 6 * scale},${-h * 0.16} ${-w / 2 - 6 * scale},${-h * 0.1} ${-w / 2},${-h * 0.12}`} fill={fill} stroke="#0F172A" strokeWidth={0.9} />
      <polygon points={`${w / 2},${-h * 0.2} ${w / 2 + 6 * scale},${-h * 0.16} ${w / 2 + 6 * scale},${-h * 0.1} ${w / 2},${-h * 0.12}`} fill={fill} stroke="#0F172A" strokeWidth={0.9} />
      {/* Thân Vios */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8 * scale} fill={fill} stroke="#0F172A" strokeWidth={1.3} />
      {/* Nắp capo có gân nổi */}
      <path d={`M ${-w * 0.34} ${-h * 0.44} L ${-w * 0.28} ${-h * 0.25} M ${w * 0.34} ${-h * 0.44} L ${w * 0.28} ${-h * 0.25}`} stroke="#FFFFFF" strokeWidth={0.8} opacity={0.45} />
      {/* Kính trước/sau */}
      <polygon points={`${-w * 0.38},${-h * 0.24} ${w * 0.38},${-h * 0.24} ${w * 0.32},${-h * 0.05} ${-w * 0.32},${-h * 0.05}`} fill="#BAE6FD" stroke="#0F172A" strokeWidth={0.7} />
      <polygon points={`${-w * 0.32},${h * 0.17} ${w * 0.32},${h * 0.17} ${w * 0.38},${h * 0.33} ${-w * 0.38},${h * 0.33}`} fill="#BAE6FD" stroke="#0F172A" strokeWidth={0.7} />
      {/* Đèn trước */}
      <rect x={-w * 0.39} y={-h / 2 + 1.5} width={8 * scale} height={4 * scale} rx={1} fill="#FEF08A" />
      <rect x={w * 0.39 - 8 * scale} y={-h / 2 + 1.5} width={8 * scale} height={4 * scale} rx={1} fill="#FEF08A" />
      {/* Nóc */}
      <rect x={-w * 0.32} y={-h * 0.05} width={w * 0.64} height={h * 0.22} rx={3 * scale} fill="#FFFFFF" opacity={0.28} />
      {label && (
        <text x={0} y={h * 0.09} fontSize={8 * scale} fontWeight={700} fill="#FFFFFF" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

function renderSceneSvg(id: Supplemental3DId, calib: ViosCalibrationResult) {
  const W = 520;
  const H = 250;

  switch (id) {
    case 'ch1-cockpit-ergo':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <defs>
            <linearGradient id="bg-ch1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#bg-ch1)" rx={8} />
          {/* Sàn khoang lái */}
          <path d="M 50 198 L 430 198 L 470 226 L 30 226 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth={1} />
          {/* Đường kính chắn gió + taplo cắt dọc */}
          <path d="M 355 56 L 420 132 L 420 198 L 368 198 L 348 134 Z" fill="#1E293B" />
          <path d="M 272 52 L 358 52 L 350 112" stroke="#0F2942" strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* Vô lăng */}
          <line x1="358" y1="118" x2="314" y2="106" stroke="#475569" strokeWidth={5} strokeLinecap="round" />
          <ellipse cx="310" cy="105" rx="7" ry="26" transform="rotate(-14 310 105)" fill="none" stroke="#0F172A" strokeWidth={6} />
          {/* Bàn đạp */}
          <rect x="386" y="164" width="9" height="22" rx={2} transform="rotate(18 390 175)" fill="#475569" />
          <rect x="401" y="160" width="9" height="26" rx={2} transform="rotate(18 405 173)" fill="#D95F02" />
          {/* Ghế lái */}
          <path d="M 148 176 L 236 176 L 236 196 L 148 196 Z" fill="#334155" stroke="#0F172A" strokeWidth={1.2} />
          <path d="M 156 176 L 136 86 Q 136 74 150 74 L 160 176 Z" fill="#334155" stroke="#0F172A" strokeWidth={1.2} />
          {/* Tựa đầu */}
          <rect x="128" y="46" width="22" height="24" rx={6} fill="#1E293B" />
          {/* Người lái (phối cảnh góc ngang rõ góc khuỷu & gối) */}
          <circle cx="176" cy="58" r="16" fill="#0369A1" />
          <path d="M 176 74 L 166 150 L 244 150 L 298 188 L 385 182" fill="none" stroke="#0369A1" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          {/* Cánh tay 100–120° */}
          <path d="M 176 88 L 242 122 L 308 102" fill="none" stroke="#0284C7" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          {/* Cung góc & chú thích */}
          <path d="M 226 112 A 18 18 0 0 1 258 118" fill="none" stroke="#D95F02" strokeWidth={2} strokeDasharray="3 2" />
          <text x="234" y="102" fontSize={10} fontWeight={700} fill="#B84E00">Khuỷu 100–120°</text>
          <path d="M 275 162 A 24 24 0 0 1 305 156" fill="none" stroke="#047857" strokeWidth={2} strokeDasharray="3 2" />
          <text x="238" y="192" fontSize={10} fontWeight={700} fill="#065F46">Đạp hết vẫn chùng gối</text>
          <text x="198" y="40" fontSize={10} fontWeight={700} fill="#0F2942">Cách trần 1 nắm tay</text>
          <line x1="176" y1="42" x2="176" y2="28" stroke="#0F2942" strokeWidth={1.2} />
          <line x1="164" y1="28" x2="188" y2="28" stroke="#0F2942" strokeWidth={1.5} />
          <text x="392" y="150" fontSize={9.5} fontWeight={700} fill="#0F2942" textAnchor="middle">Gót đặt trụ</text>
          <line x1="364" y1="196" x2="386" y2="188" stroke="#D95F02" strokeWidth={1.5} strokeDasharray="2 2" />
          <text x="20" y="238" fontSize={9.5} fill="#475569">Toyota Vios 2014–2018 · Chiều cao tham chiếu 1,75–1,78 m (luôn tự chỉnh theo chân tay)</text>
        </svg>
      );

    case 'ch1-mirrors-blindspot':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          {/* Làn đường */}
          <line x1="150" y1="0" x2="150" y2={H} stroke="#F8FAFC" strokeWidth={2} strokeDasharray="10 8" />
          <line x1="370" y1="0" x2="370" y2={H} stroke="#F8FAFC" strokeWidth={2} strokeDasharray="10 8" />
          {/* Vùng nhìn thấy của 3 gương (xanh) */}
          <polygon points="242,96 112,248 190,248" fill="#10B981" opacity={0.28} stroke="#10B981" strokeWidth={1.2} />
          <polygon points="278,96 330,248 408,248" fill="#10B981" opacity={0.28} stroke="#10B981" strokeWidth={1.2} />
          <polygon points="245,148 205,248 315,248 275,148" fill="#0EA5E9" opacity={0.32} stroke="#0EA5E9" strokeWidth={1.2} />
          {/* 2 dải điểm mù trụ C (cam đỏ) */}
          <polygon points="240,115 36,158 106,248 238,148" fill="#EF4444" opacity={0.35} stroke="#FCA5A5" strokeWidth={1.3} strokeDasharray="4 3" />
          <polygon points="280,115 484,158 414,248 282,148" fill="#EF4444" opacity={0.35} stroke="#FCA5A5" strokeWidth={1.3} strokeDasharray="4 3" />
          {/* Điểm mù trụ A trái */}
          <polygon points="245,86 105,6 155,6" fill="#F59E0B" opacity={0.42} stroke="#FDE68A" strokeWidth={1.2} strokeDasharray="3 3" />
          <IsometricViosTop cx={260} cy={120} scale={1.15} fill="#0369A1" label="VIOS" />
          {/* Nhãn */}
          <rect x="38" y="165" width="96" height="22" rx={4} fill="#7F1D1D" opacity={0.92} />
          <text x="86" y="180" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Điểm mù trái</text>
          <rect x="386" y="165" width="96" height="22" rx={4} fill="#7F1D1D" opacity={0.92} />
          <text x="434" y="180" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Điểm mù phải</text>
          <rect x="206" y="210" width="108" height="22" rx={4} fill="#075985" opacity={0.92} />
          <text x="260" y="225" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Vùng gương giữa</text>
          <rect x="64" y="24" width="110" height="22" rx={4} fill="#92400E" opacity={0.92} />
          <text x="119" y="39" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Góc khuất trụ A</text>
        </svg>
      );

    case 'ch2-pedal-geometry':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          {/* 3 bàn đạp 3D phối cảnh */}
          <g transform="translate(30, 30)">
            {/* Vùng chân trái */}
            <rect x="10" y="10" width="135" height="175" rx={8} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1.3} strokeDasharray="4 3" />
            <text x="77" y="30" fontSize={10.5} fontWeight={700} fill="#0369A1" textAnchor="middle">CHÂN TRÁI</text>
            <rect x="52" y="54" width="52" height="72" rx={6} fill="#1E293B" stroke="#0F172A" strokeWidth={1.5} />
            <line x1="60" y1="68" x2="96" y2="68" stroke="#64748B" strokeWidth={2.5} />
            <line x1="60" y1="84" x2="96" y2="84" stroke="#64748B" strokeWidth={2.5} />
            <line x1="60" y1="100" x2="96" y2="100" stroke="#64748B" strokeWidth={2.5} />
            <text x="78" y="148" fontSize={11} fontWeight={700} fill="#0F2942" textAnchor="middle">CÔN (L)</text>
            <text x="78" y="166" fontSize={9} fill="#475569" textAnchor="middle">Chỉ đạp & giữ mượt</text>

            {/* Vùng chân phải */}
            <rect x="165" y="10" width="285" height="175" rx={8} fill="#FFF7ED" stroke="#D95F02" strokeWidth={1.3} strokeDasharray="4 3" />
            <text x="307" y="30" fontSize={10.5} fontWeight={700} fill="#B84E00" textAnchor="middle">CHÂN PHẢI (GÓT LÀM TRỤ)</text>
            {/* Phanh */}
            <rect x="200" y="54" width="60" height="62" rx={6} fill="#B91C1C" stroke="#7F1D1D" strokeWidth={1.5} />
            <text x="230" y="138" fontSize={11} fontWeight={700} fill="#B91C1C" textAnchor="middle">PHANH (M)</text>
            {/* Ga */}
            <rect x="330" y="46" width="44" height="82" rx={6} fill="#047857" stroke="#065F46" strokeWidth={1.5} />
            <text x="352" y="146" fontSize={11} fontWeight={700} fill="#065F46" textAnchor="middle">GA (R)</text>
            {/* Điểm gót trụ + cung xoay mũi */}
            <circle cx="268" cy="166" r="9" fill="#D95F02" />
            <text x="268" y="170" fontSize={7.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">GÓT</text>
            <path d="M 232 152 Q 285 110 342 138" fill="none" stroke="#D95F02" strokeWidth={2} strokeDasharray="4 3" />
          </g>
          {/* Thanh hành trình điểm bắt ở dưới */}
          <g transform="translate(40, 210)">
            <rect x="0" y="0" width="140" height="18" rx={4} fill="#CBD5E1" />
            <text x="70" y="12.5" fontSize={9} fontWeight={700} fill="#0F172A" textAnchor="middle">Sát sàn: ngắt hết</text>
            <rect x="142" y="0" width="150" height="18" rx={4} fill="#047857" />
            <text x="217" y="12.5" fontSize={9} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Điểm bắt (giữ 1–2 giây)</text>
            <rect x="294" y="0" width="146" height="18" rx={4} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1} />
            <text x="367" y="12.5" fontSize={9} fontWeight={700} fill="#0369A1" textAnchor="middle">Nhả hết: gác chân trái</text>
          </g>
        </svg>
      );

    case 'ch2-shift-gate-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          {/* Mặt đế da bọc cần số phối cảnh */}
          <polygon points="105,36 335,36 365,212 75,212" fill="#1E293B" stroke="#0F172A" strokeWidth={2} />
          <polygon points="122,48 318,48 342,198 98,198" fill="#0F172A" />
          {/* Rãnh chữ H 5 số + R */}
          <path d="M 145 78 L 145 170 M 220 78 L 220 170 M 295 78 L 295 170 M 145 124 L 295 124" stroke="#E2E8F0" strokeWidth={7} strokeLinecap="round" />
          {/* Lò xo tự kéo về N */}
          <circle cx="220" cy="124" r="14" fill="#0369A1" stroke="#FFFFFF" strokeWidth={2} />
          <text x="220" y="128" fontSize={11} fontWeight={700} fill="#FFFFFF" textAnchor="middle">N</text>
          {/* Nhãn số */}
          {[
            [145, 68, '1', '#10B981'],
            [145, 184, '2', '#10B981'],
            [220, 68, '3', '#38BDF8'],
            [220, 184, '4', '#38BDF8'],
            [295, 68, '5', '#FBBF24'],
            [295, 184, 'R', '#EF4444'],
          ].map(([x, y, lbl, col]) => (
            <g key={String(lbl)}>
              <circle cx={Number(x)} cy={Number(y)} r="15" fill={String(col)} />
              <text x={Number(x)} y={Number(y) + 4.5} fontSize={12} fontWeight={700} fill="#FFFFFF" textAnchor="middle">
                {String(lbl)}
              </text>
            </g>
          ))}
          {/* Khối hướng dẫn tay phải */}
          <g transform="translate(382, 54)">
            <rect width="122" height="142" rx={8} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
            <text x="12" y="24" fontSize={10} fontWeight={700} fill="#0F2942">Cách đẩy mượt:</text>
            <text x="12" y="46" fontSize={9.2} fill="#334155">1→2: ép nhẹ sang trái</text>
            <text x="12" y="66" fontSize={9.2} fill="#334155">2→3: thả lỏng qua N</text>
            <text x="12" y="86" fontSize={9.2} fill="#334155">3→4: kéo thẳng xuống</text>
            <text x="12" y="106" fontSize={9.2} fill="#334155">4→5: đẩy phải rồi lên</text>
            <text x="12" y="128" fontSize={9.2} fontWeight={700} fill="#B91C1C">R: dừng hẳn mới vào</text>
          </g>
        </svg>
      );

    case 'ch3-heel-pivot-gap':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          {/* Đường phối cảnh */}
          <line x1="0" y1="88" x2={W} y2="88" stroke="#94A3B8" strokeWidth={1} />
          <line x1="0" y1="168" x2={W} y2="168" stroke="#F8FAFC" strokeWidth={2} />
          {/* 2 xe chạy theo hàng ngang */}
          <IsometricViosTop cx={115} cy={128} angle={90} scale={0.95} fill="#0369A1" label="EM" />
          <IsometricViosTop cx={410} cy={128} angle={90} scale={0.95} fill="#475569" label="XE TRƯỚC" />
          {/* Thước đếm giây 2-3-4 */}
          <line x1="162" y1="128" x2="362" y2="128" stroke="#10B981" strokeWidth={3} strokeDasharray="7 5" />
          <circle cx="228" cy="128" r="14" fill="#047857" />
          <text x="228" y="132" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">2s</text>
          <circle cx="295" cy="128" r="14" fill="#D95F02" />
          <text x="295" y="132" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">3–4s</text>
          {/* Nhãn trên/dưới */}
          <rect x="160" y="22" width="205" height="44" rx={6} fill="#0F2942" />
          <text x="262" y="40" fontSize={10} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Đường khô: giữ 2–3 giây</text>
          <text x="262" y="56" fontSize={9.5} fill="#BAE6FD" textAnchor="middle">Trời mưa / tải nặng: tăng lên 4 giây</text>
          <rect x="115" y="190" width="290" height="40" rx={6} fill="#FFFFFF" opacity={0.95} />
          <text x="260" y="207" fontSize={9.8} fontWeight={700} fill="#0F2942" textAnchor="middle">Đếm: “một không một – một không hai – một không ba”</text>
          <text x="260" y="222" fontSize={9} fill="#475569" textAnchor="middle">Tính từ lúc đuôi xe trước qua cột mốc cố định tới khi mũi xe em chạm mốc đó</text>
        </svg>
      );

    case 'ch4-turn-sweep-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#E2E8F0" rx={8} />
          {/* Đường giao chữ T */}
          <rect x="20" y="24" width="480" height="90" fill="#475569" />
          <rect x="190" y="114" width="140" height="122" fill="#475569" />
          <line x1="20" y1="69" x2="500" y2="69" stroke="#FBBF24" strokeWidth={2} strokeDasharray="10 8" />
          {/* Bó vỉa góc rẽ phải */}
          <path d="M 190 114 Q 190 114 190 114 L 190 236" stroke="#FFFFFF" strokeWidth={3} />
          <path d="M 330 114 Q 330 114 330 114 L 330 236" stroke="#FFFFFF" strokeWidth={3} />
          {/* Quỹ đạo đánh sớm bị chém lề (đỏ đứt) */}
          <path d="M 290 218 Q 296 142 385 96" fill="none" stroke="#EF4444" strokeWidth={2.5} strokeDasharray="5 4" />
          {/* Quỹ đạo đúng: gương ngang mép lề mới đánh (xanh) */}
          <path d="M 282 218 L 282 146 Q 282 96 365 92 L 455 92" fill="none" stroke="#10B981" strokeWidth={3.5} />
          <IsometricViosTop cx={282} cy={176} scale={0.78} fill="#0369A1" label="VIOS" />
          {/* Điểm đánh lái đúng */}
          <circle cx="282" cy="146" r="6" fill="#FBBF24" stroke="#0F172A" strokeWidth={1.5} />
          <text x="302" y="150" fontSize={9.5} fontWeight={700} fill="#FFFFFF">Gương ngang góc rẽ</text>
          <text x="415" y="108" fontSize={9.5} fontWeight={700} fill="#A7F3D0">Đúng: không leo lề</text>
          <text x="392" y="142" fontSize={9.2} fontWeight={700} fill="#DC2626">Đánh sớm: bánh sau</text>
          <text x="392" y="155" fontSize={9.2} fontWeight={700} fill="#DC2626">chém bó vỉa</text>
          {/* Hộp nhỏ quay đầu 3 nhịp */}
          <rect x="28" y="132" width="146" height="92" rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.2} />
          <text x="38" y="152" fontSize={9.8} fontWeight={700} fill="#0F2942">Quay đầu 3 nhịp:</text>
          <text x="38" y="170" fontSize={9} fill="#334155">1. Tiến đánh hết trái</text>
          <text x="38" y="188" fontSize={9} fill="#334155">2. Lùi đánh hết phải</text>
          <text x="38" y="206" fontSize={9} fill="#334155">3. Tiến trả thẳng đi tiếp</text>
        </svg>
      );

    case 'ch5-vios-geom-cross': {
      const layout = computePovLayout(0, 0, W, H, 0.36);
      const lx =
        layout.windshieldPoly[3][0] +
        (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) * calib.leftWheelWindshieldRatio;
      const rx =
        layout.windshieldPoly[3][0] +
        (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) * calib.rightWheelWindshieldRatio;
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <defs>
            <clipPath id="sup-ch5-clip">
              <polygon points={ptsToSvg(layout.windshieldPoly)} />
            </clipPath>
          </defs>
          <rect width={W} height={H} fill="#CBD5E1" rx={8} />
          <g clipPath="url(#sup-ch5-clip)">
            <rect width={W} height={layout.horizonY} fill="#DBEAFE" />
            <rect y={layout.horizonY} width={W} height={H - layout.horizonY} fill="#94A3B8" />
            <polygon points={ptsToSvg(layout.roadSurface)} fill="#475569" />
            <line x1={layout.leftLaneTop[0]} y1={layout.leftLaneTop[1]} x2={layout.leftLaneBot[0]} y2={layout.leftLaneBot[1]} stroke="#FFFFFF" strokeWidth={2} />
            <line x1={layout.rightLaneTop[0]} y1={layout.rightLaneTop[1]} x2={layout.rightLaneBot[0]} y2={layout.rightLaneBot[1]} stroke="#FFFFFF" strokeWidth={2} />
            <line x1={layout.centerLineTop[0]} y1={layout.centerLineTop[1]} x2={layout.centerLineBot[0]} y2={layout.centerLineBot[1]} stroke="#FBBF24" strokeWidth={1.6} strokeDasharray="6 5" />
            {/* 2 tia ngắm căn bánh Vios */}
            <line x1={lx} y1={layout.dashSideY} x2={layout.vpX - 24} y2={layout.horizonY + 8} stroke="#38BDF8" strokeWidth={3} strokeDasharray="5 3" />
            <line x1={rx} y1={layout.dashSideY} x2={layout.vpX + 20} y2={layout.horizonY + 8} stroke="#F97316" strokeWidth={3} strokeDasharray="5 3" />
            <circle cx={lx} cy={layout.dashSideY - 4} r={5} fill="#0284C7" stroke="#FFFFFF" strokeWidth={1.5} />
            <circle cx={rx} cy={layout.dashSideY - 4} r={5} fill="#D95F02" stroke="#FFFFFF" strokeWidth={1.5} />
          </g>
          {/* Khung trụ A + trần + nắp capo + taplo + vô lăng */}
          <polygon points={ptsToSvg(layout.roofPoly)} fill="#0F172A" />
          <polygon points={ptsToSvg(layout.leftAPillar)} fill="#0F172A" />
          <polygon points={ptsToSvg(layout.rightAPillar)} fill="#0F172A" />
          <polygon points={ptsToSvg(layout.hoodLip)} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1} />
          <polygon points={ptsToSvg(layout.dashPoly)} fill="#1E293B" />
          {/* Đúng 3 gương chiếu hậu chuẩn */}
          <polygon points={ptsToSvg(layout.interiorMirrorStem)} fill="#0F172A" />
          <rect x={layout.interiorMirrorHousing.x} y={layout.interiorMirrorHousing.y} width={layout.interiorMirrorHousing.w} height={layout.interiorMirrorHousing.h} rx={layout.interiorMirrorHousing.r} fill="#0F172A" />
          <rect x={layout.interiorMirrorGlass.x} y={layout.interiorMirrorGlass.y} width={layout.interiorMirrorGlass.w} height={layout.interiorMirrorGlass.h} rx={layout.interiorMirrorGlass.r} fill="#BAE6FD" />
          <polygon points={ptsToSvg(layout.leftMirror.housingPoly)} fill="#0F172A" />
          <polygon points={ptsToSvg(layout.leftMirror.glassPoly)} fill="#BAE6FD" />
          <polygon points={ptsToSvg(layout.rightMirror.housingPoly)} fill="#0F172A" />
          <polygon points={ptsToSvg(layout.rightMirror.glassPoly)} fill="#BAE6FD" />
          <circle cx={layout.wheel.cx} cy={layout.wheel.cy} r={layout.wheel.r} fill="none" stroke="#0F172A" strokeWidth={6} />
          {/* Nhãn */}
          <rect x="64" y="180" width="128" height="22" rx={4} fill="#0369A1" />
          <text x="128" y="195" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Mốc bánh trái ({Math.round(calib.leftWheelWindshieldRatio * 100)}%)</text>
          <rect x="308" y="180" width="136" height="22" rx={4} fill="#D95F02" />
          <text x="376" y="195" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Mốc bánh phải ({Math.round(calib.rightWheelWindshieldRatio * 100)}%)</text>
        </svg>
      );
    }

    case 'ch5-offtracking-vios':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          {/* Mép bó vỉa cong */}
          <path d="M 30 220 Q 250 220 340 40 L 500 40 L 500 236 L 30 236 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
          {/* Đường đi bánh trước (xanh) & bánh sau trong cắt cua (đỏ cam) */}
          <path d="M 70 112 Q 210 112 272 28" fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="6 4" />
          <path d="M 70 162 Q 230 162 308 42" fill="none" stroke="#F97316" strokeWidth={3.5} />
          <IsometricViosTop cx={210} cy={126} angle={42} scale={1.1} fill="#0369A1" label="VIOS" />
          {/* Mũi tên độ lệch offtracking */}
          <line x1="258" y1="154" x2="294" y2="176" stroke="#FEF08A" strokeWidth={2.5} />
          <rect x="304" y="140" width="188" height="58" rx={6} fill="#0F2942" />
          <text x="318" y="160" fontSize={10} fontWeight={700} fill="#FFFFFF">L = 2,55 m (trục cơ sở Vios)</text>
          <text x="318" y="176" fontSize={9.2} fill="#FDE68A">Bánh sau cắt trong 25–45 cm</text>
          <text x="318" y="191" fontSize={9} fill="#CBD5E1">Luôn nhìn gương phải giữ hở lề</text>
        </svg>
      );

    case 'ch6-diagonal-ramp-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F1F5F9" rx={8} />
          {/* Nền đường & mặt dốc hầm gắt */}
          <polygon points="10,178 240,178 490,72 510,72 510,236 10,236" fill="#64748B" stroke="#334155" strokeWidth={1.5} />
          {/* Chia đôi so sánh Trực diện vs Chéo */}
          <g transform="translate(26, 24)">
            <rect width="212" height="84" rx={6} fill="#FEF2F2" stroke="#FCA5A5" strokeWidth={1.2} />
            <text x="12" y="22" fontSize={10} fontWeight={700} fill="#B91C1C">Lao thẳng vuông góc</text>
            <text x="12" y="42" fontSize={9.2} fill="#7F1D1D">• 2 bánh chạm dốc cùng lúc</text>
            <text x="12" y="59" fontSize={9.2} fill="#7F1D1D">• Cản trước thấp (133 mm)</text>
            <text x="12" y="75" fontSize={9.2} fill="#7F1D1D">  rất dễ cạ trầy gầm mũi</text>
          </g>
          <g transform="translate(262, 24)">
            <rect width="232" height="84" rx={6} fill="#ECFDF5" stroke="#6EE7B7" strokeWidth={1.2} />
            <text x="12" y="22" fontSize={10} fontWeight={700} fill="#065F46">Đánh chéo 20–30° (Nên làm)</text>
            <text x="12" y="42" fontSize={9.2} fill="#065F46">• 1 bánh trước leo trước nâng đầu</text>
            <text x="12" y="59" fontSize={9.2} fill="#065F46">• Bò cực chậm số 1 giữ đều côn</text>
            <text x="12" y="75" fontSize={9.2} fill="#065F46">• Thoát cản trước an toàn</text>
          </g>
          {/* Xe Vios minh họa leo góc chéo */}
          <IsometricViosTop cx={238} cy={176} angle={62} scale={1.0} fill="#0369A1" label="VIOS" />
          <circle cx="242" cy="146" r="10" fill="#D95F02" />
          <text x="242" y="150" fontSize={9} fontWeight={700} fill="#FFFFFF" textAnchor="middle">!</text>
          <text x="262" y="150" fontSize={9.5} fontWeight={700} fill="#FFFFFF">Mũi cản trước 133 mm</text>
        </svg>
      );

    case 'ch6-etc-barrier-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          <rect x="0" y="0" width={W} height="38" fill="#0F2942" />
          <text x="260" y="24" fontSize={11} fontWeight={700} fill="#FFFFFF" textAnchor="middle">LÀN THU PHÍ KHÔNG DỪNG (ETC) · TỐC ĐỘ DƯỚI 20–30 KM/H</text>
          <line x1="0" y1="150" x2={W} y2="150" stroke="#FBBF24" strokeWidth={2} strokeDasharray="8 6" />
          {/* Cột barie đỏ trắng */}
          <rect x="355" y="70" width="18" height="118" fill="#0F172A" />
          <line x1="364" y1="78" x2="364" y2="165" stroke="#EF4444" strokeWidth={6} strokeDasharray="10 8" />
          <IsometricViosTop cx={125} cy={150} angle={90} scale={0.95} fill="#0369A1" label="EM" />
          <IsometricViosTop cx={312} cy={150} angle={90} scale={0.9} fill="#64748B" label="XE TRƯỚC" />
          {/* Thước 8–10 m */}
          <line x1="168" y1="196" x2="270" y2="196" stroke="#10B981" strokeWidth={3} />
          <text x="219" y="218" fontSize={10.5} fontWeight={700} fill="#A7F3D0" textAnchor="middle">Giữ hở 8–10 m</text>
          <text x="364" y="218" fontSize={9.5} fontWeight={700} fill="#FEF08A" textAnchor="middle">Barie có thể hạ nếu thẻ lỗi</text>
        </svg>
      );

    case 'ch7-truck-blind-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          <line x1="0" y1="62" x2={W} y2="62" stroke="#F8FAFC" strokeWidth={1.8} strokeDasharray="10 8" />
          <line x1="0" y1="188" x2={W} y2="188" stroke="#F8FAFC" strokeWidth={1.8} strokeDasharray="10 8" />
          {/* 4 vùng điểm mù màu đỏ cam */}
          <polygon points="348,92 478,76 478,174 348,158" fill="#EF4444" opacity={0.42} stroke="#FCA5A5" strokeWidth={1.2} strokeDasharray="4 3" />
          <polygon points="150,92 38,68 38,182 150,158" fill="#EF4444" opacity={0.42} stroke="#FCA5A5" strokeWidth={1.2} strokeDasharray="4 3" />
          <polygon points="295,158 148,195 365,244 432,178" fill="#F97316" opacity={0.45} stroke="#FED7AA" strokeWidth={1.2} strokeDasharray="4 3" />
          <polygon points="285,92 178,12 315,12 325,92" fill="#F97316" opacity={0.38} stroke="#FED7AA" strokeWidth={1.2} strokeDasharray="4 3" />
          {/* Xe tải / container */}
          <rect x="150" y="92" width="145" height="66" rx={4} fill="#CBD5E1" stroke="#0F172A" strokeWidth={1.6} />
          <rect x="298" y="94" width="52" height="62" rx={6} fill="#DC2626" stroke="#0F172A" strokeWidth={1.6} />
          <text x="222" y="130" fontSize={11} fontWeight={700} fill="#0F2942" textAnchor="middle">XE TẢI / CONTAINER</text>
          {/* Vios thoát ra xa */}
          <IsometricViosTop cx={76} cy={38} angle={90} scale={0.7} fill="#047857" label="AN TOÀN" />
          <text x="415" y="130" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Mù mũi</text>
          <text x="90" y="130" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Mù đuôi</text>
          <text x="295" y="216" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Mù phải rất rộng</text>
          <text x="260" y="42" fontSize={9.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Mù trái sau cabin</text>
        </svg>
      );

    case 'ch7-flood-depth-vios':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#EFF6FF" rx={8} />
          {/* Mặt đường */}
          <rect x="0" y="198" width={W} height="52" fill="#475569" />
          {/* Hai mức nước minh họa */}
          <rect x="0" y="162" width={W} height="36" fill="#0EA5E9" opacity={0.42} />
          <line x1="0" y1="162" x2={W} y2="162" stroke="#0284C7" strokeWidth={2.5} strokeDasharray="6 4" />
          <line x1="0" y1="138" x2={W} y2="138" stroke="#DC2626" strokeWidth={2} strokeDasharray="5 4" />
          {/* Thân xe Vios mặt ngang */}
          <path d="M 105 148 L 122 112 L 185 104 L 245 72 L 352 72 L 408 108 L 425 148 L 425 170 L 105 170 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth={1.8} />
          <polygon points="248,79 348,79 384,108 214,108" fill="#BAE6FD" stroke="#0F172A" strokeWidth={1} />
          {/* 2 bánh xe Vios */}
          <circle cx="170" cy="166" r="32" fill="#1E293B" stroke="#0F172A" strokeWidth={2} />
          <circle cx="170" cy="166" r="16" fill="#CBD5E1" />
          <circle cx="360" cy="166" r="32" fill="#1E293B" stroke="#0F172A" strokeWidth={2} />
          <circle cx="360" cy="166" r="16" fill="#CBD5E1" />
          {/* Chú thích mức */}
          <text x="16" y="156" fontSize={9.5} fontWeight={700} fill="#075985">Tối đa ~25 cm (nửa bánh)</text>
          <text x="16" y="132" fontSize={9.5} fontWeight={700} fill="#B91C1C">Quá tâm bánh: NÊN DỪNG</text>
          <text x="260" y="226" fontSize={10} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Nếu qua vũng nông: đi đều số 1 ga nhẹ · Tuyệt đối không đề lại khi chết máy giữa nước</text>
        </svg>
      );

    case 'ch8-abs-trajectory-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          {/* Trái: KHÔNG ABS */}
          <g transform="translate(18, 22)">
            <rect width="234" height="206" rx={8} fill="#FEF2F2" stroke="#FCA5A5" strokeWidth={1.3} />
            <text x="117" y="24" fontSize={11} fontWeight={700} fill="#B91C1C" textAnchor="middle">XE KHÔNG CÓ ABS</text>
            <rect x="30" y="42" width="174" height="118" rx={6} fill="#475569" />
            <rect x="92" y="56" width="50" height="20" rx={4} fill="#D95F02" />
            <text x="117" y="70" fontSize={8.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">VẬT CẢN</text>
            {/* Vệt trượt thẳng */}
            <line x1="117" y1="145" x2="117" y2="78" stroke="#EF4444" strokeWidth={4} strokeDasharray="5 3" />
            <text x="117" y="178" fontSize={9.2} fontWeight={700} fill="#7F1D1D" textAnchor="middle">Khóa bánh → trượt thẳng dù bẻ lái</text>
            <text x="117" y="194" fontSize={8.8} fill="#7F1D1D" textAnchor="middle">Phải phanh ngưỡng (nhả nhẹ rồi ép lại)</text>
          </g>
          {/* Phải: CÓ ABS */}
          <g transform="translate(268, 22)">
            <rect width="234" height="206" rx={8} fill="#ECFDF5" stroke="#6EE7B7" strokeWidth={1.3} />
            <text x="117" y="24" fontSize={11} fontWeight={700} fill="#065F46" textAnchor="middle">XE CÓ ABS</text>
            <rect x="30" y="42" width="174" height="118" rx={6} fill="#475569" />
            <rect x="92" y="56" width="50" height="20" rx={4} fill="#D95F02" />
            <text x="117" y="70" fontSize={8.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">VẬT CẢN</text>
            {/* Quỹ đạo vẫn đánh lái tránh được */}
            <path d="M 117 148 Q 117 110 162 82 L 162 52" fill="none" stroke="#10B981" strokeWidth={4} />
            <text x="117" y="178" fontSize={9.2} fontWeight={700} fill="#065F46" textAnchor="middle">Giữ chặt phanh dù bàn đạp rung</text>
            <text x="117" y="194" fontSize={8.8} fill="#065F46" textAnchor="middle">Vẫn đánh lái né vật cản an toàn được</text>
          </g>
        </svg>
      );

    case 'ch9-parallel-curb-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          {/* Vỉa hè cao bên phải/dưới */}
          <rect x="0" y="190" width={W} height="60" fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
          <text x="260" y="224" fontSize={10.5} fontWeight={700} fill="#0F2942" textAnchor="middle">Bó vỉa cao & rãnh thoát nước</text>
          {/* 2 xe đỗ trước sau */}
          <IsometricViosTop cx={92} cy={148} angle={90} scale={0.92} fill="#64748B" label="XE SAU" />
          <IsometricViosTop cx={428} cy={148} angle={90} scale={0.92} fill="#64748B" label="XE TRƯỚC" />
          {/* Xe em đang lùi vào đúng khe 20–30 cm */}
          <path d="M 285 68 Q 285 118 260 148" fill="none" stroke="#10B981" strokeWidth={3} strokeDasharray="6 4" />
          <IsometricViosTop cx={260} cy={148} angle={90} scale={0.92} fill="#0369A1" label="VIOS" />
          {/* Thước 20–30 cm */}
          <line x1="260" y1="166" x2="260" y2="190" stroke="#FBBF24" strokeWidth={3} />
          <rect x="272" y="166" width="112" height="20" rx={4} fill="#0F2942" />
          <text x="328" y="180" fontSize={9.5} fontWeight={700} fill="#FEF08A" textAnchor="middle">Hở lề 20–30 cm</text>
          <rect x="30" y="20" width="232" height="44" rx={6} fill="#0F2942" />
          <text x="42" y="39" fontSize={9.8} fontWeight={700} fill="#FFFFFF">Hạ gương phải soi bánh sau</text>
          <text x="42" y="55" fontSize={9} fill="#BAE6FD">Chừa khoảng trống 1,3× chiều dài xe (~5,8 m)</text>
        </svg>
      );

    // =========================================================================
    // 12 HÌNH BIÊN TẬP CHUYÊN SÂU MỚI (TỔNG CỘNG 26 HÌNH)
    // =========================================================================
    case 'ed-pedal-travel-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          <text x="20" y="24" fontSize={11} fontWeight={700} fill="#0F2942">Mặt cắt ngang hành trình 3 bàn đạp (Trái → Phải)</text>
          {/* Chân côn (bên trái) */}
          <g transform="translate(26, 40)">
            <rect width="142" height="190" rx={8} fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="71" y="20" fontSize={10} fontWeight={700} fill="#0F2942" textAnchor="middle">Bàn đạp CÔN (Chân trái)</text>
            {/* Vạch hành trình dọc */}
            <rect x="26" y="34" width="24" height="32" rx={3} fill="#E2E8F0" stroke="#94A3B8" />
            <rect x="26" y="68" width="24" height="44" rx={3} fill="#FDE68A" stroke="#D95F02" strokeWidth={1.5} />
            <rect x="26" y="114" width="24" height="48" rx={3} fill="#DBEAFE" stroke="#0369A1" />
            <text x="58" y="54" fontSize={8.5} fill="#475569">Tự do (2–3 cm)</text>
            <text x="58" y="88" fontSize={8.5} fontWeight={700} fill="#B84E00">Vùng bắt côn</text>
            <text x="58" y="100" fontSize={7.8} fill="#B84E00">Nhả chậm nhất!</text>
            <text x="58" y="140" fontSize={8.5} fill="#0369A1">Cắt hoàn toàn</text>
            <text x="71" y="178" fontSize={8} fill="#64748B" textAnchor="middle">Đạp thẳng hết hành trình</text>
          </g>
          {/* Chân phanh (giữa) */}
          <g transform="translate(188, 40)">
            <rect width="142" height="190" rx={8} fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="71" y="20" fontSize={10} fontWeight={700} fill="#DC2626" textAnchor="middle">Bàn đạp PHANH (Chân phải)</text>
            <path d="M 32 152 L 58 62 L 68 65 L 44 152 Z" fill="#94A3B8" />
            <rect x="50" y="54" width="28" height="14" rx={3} fill="#DC2626" />
            {/* Gót chân trụ */}
            <circle cx="48" cy="154" r="9" fill="#0F2942" />
            <text x="48" y="157" fontSize={7} fontWeight={700} fill="#FFF" textAnchor="middle">Gót</text>
            <path d="M 66 154 L 120 154" stroke="#047857" strokeWidth={1.5} strokeDasharray="3 2" />
            <text x="74" y="104" fontSize={8.2} fill="#334155">Đặt gót thẳng</text>
            <text x="74" y="116" fontSize={8.2} fill="#334155">trục bàn phanh</text>
            <text x="74" y="132" fontSize={8} fontWeight={700} fill="#047857">Tự do xoay → ga</text>
            <text x="71" y="178" fontSize={8} fill="#64748B" textAnchor="middle">Dựng trụ cổ chân linh hoạt</text>
          </g>
          {/* Chân ga (bên phải) */}
          <g transform="translate(350, 40)">
            <rect width="144" height="190" rx={8} fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="72" y="20" fontSize={10} fontWeight={700} fill="#047857" textAnchor="middle">Bàn đạp GA (Chân phải)</text>
            <rect x="28" y="56" width="22" height="90" rx={4} fill="#D1FAE5" stroke="#047857" />
            <line x1="28" y1="114" x2="50" y2="114" stroke="#047857" strokeWidth={1.5} strokeDasharray="2 2" />
            <text x="58" y="76" fontSize={8.5} fontWeight={700} fill="#047857">Mớm nhẹ 5–15%</text>
            <text x="58" y="88" fontSize={7.8} fill="#475569">Khởi hành êm</text>
            <text x="58" y="118" fontSize={8.5} fill="#334155">Ga giữ đều</text>
            <text x="58" y="130" fontSize={7.8} fill="#475569">Không bập bênh</text>
            <text x="72" y="178" fontSize={8} fill="#64748B" textAnchor="middle">Xoay mũi chân từ trụ phanh</text>
          </g>
        </svg>
      );

    case 'ed-launch-strip-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          <text x="20" y="24" fontSize={11} fontWeight={700} fill="#0F2942">4 nhịp khởi hành đường bằng chuẩn (không chết máy, không giật)</text>
          {[
            { x: 16, num: '1', title: 'Tìm điểm bắt', pedal: 'Côn nhả tới giữa', sub: 'Máy trầm, rung nhẹ', color: '#D95F02', bg: '#FFEDD5', fillPct: 55 },
            { x: 142, num: '2', title: 'Giữ côn + mớm ga', pedal: 'Giữ trái 1–2 giây', sub: 'Ga 1.200–1.500 v/p', color: '#0369A1', bg: '#E0F2FE', fillPct: 55 },
            { x: 268, num: '3', title: 'Xe lăn đủ đà', pedal: 'Nhả nốt côn êm', sub: 'Quá 5–10 km/h', color: '#047857', bg: '#D1FAE5', fillPct: 85 },
            { x: 394, num: '4', title: 'Rời chân nghỉ', pedal: 'Gác chân trái cạnh', sub: 'Tránh rà mòn côn', color: '#0F2942', bg: '#E2E8F0', fillPct: 100 },
          ].map((s) => (
            <g key={s.num} transform={`translate(${s.x}, 42)`}>
              <rect width="110" height="190" rx={8} fill="#FFFFFF" stroke="#CBD5E1" />
              <rect width="110" height="28" rx={8} fill={s.color} />
              <rect y="18" width="110" height="10" fill={s.color} />
              <text x="55" y="19" fontSize={10} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Nhịp {s.num}: {s.title}</text>
              {/* Thanh vị trí chân côn */}
              <text x="55" y="48" fontSize={8} fill="#64748B" textAnchor="middle">Mức nhả côn</text>
              <rect x="20" y="56" width="70" height="14" rx={4} fill="#E2E8F0" />
              <rect x="20" y="56" width={0.7 * s.fillPct} height="14" rx={4} fill={s.color} />
              {/* Vios nhỏ lăn dần */}
              <rect x="12" y="114" width="86" height="3" fill="#94A3B8" />
              <g transform={`translate(${32 + Number(s.num) * 11}, 98)`}>
                <rect x="-18" y="-10" width="36" height="18" rx={5} fill="#0369A1" stroke="#0F172A" strokeWidth={0.9} />
                <circle cx="-10" cy="10" r="4" fill="#0F172A" />
                <circle cx="10" cy="10" r="4" fill="#0F172A" />
              </g>
              <rect x="8" y="132" width="94" height="48" rx={5} fill={s.bg} />
              <text x="55" y="150" fontSize={8.2} fontWeight={700} fill="#0F2942" textAnchor="middle">{s.pedal}</text>
              <text x="55" y="166" fontSize={7.8} fill="#475569" textAnchor="middle">{s.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'ed-upshift-rpm-chart':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#FFFFFF" rx={8} />
          <text x="20" y="22" fontSize={11} fontWeight={700} fill="#0F2942">Đồ thị tham khảo Vios 1.5 số sàn: Tốc độ (km/h) vs Vòng tua (RPM)</text>
          {/* Vùng nền biểu đồ */}
          <rect x="58" y="36" width="436" height="168" fill="#F8FAFC" stroke="#CBD5E1" />
          {/* Dải êm 1.800 - 2.600 RPM */}
          <rect x="58" y="106" width="436" height="36" fill="#D1FAE5" opacity={0.65} />
          <text x="490" y="128" fontSize={8} fontWeight={700} fill="#065F46" textAnchor="end">Vùng lên số êm (2.000–2.500 v/p)</text>
          {/* Vạch lưới RPM */}
          {[1000, 2000, 3000, 4000].map((rpm, i) => {
            const yy = 186 - i * 42;
            return (
              <g key={rpm}>
                <line x1="58" y1={yy} x2="494" y2={yy} stroke="#E2E8F0" strokeDasharray="3 3" />
                <text x="52" y={yy + 3} fontSize={8.5} fill="#475569" textAnchor="end">{rpm}</text>
              </g>
            );
          })}
          {/* Nhãn tốc độ */}
          {[0, 20, 40, 60, 80, 100].map((spd) => {
            const xx = 58 + (spd / 100) * 436;
            return (
              <g key={spd}>
                <line x1={xx} y1="36" x2={xx} y2="204" stroke="#E2E8F0" strokeDasharray="3 3" />
                <text x={xx} y="218" fontSize={8.5} fill="#475569" textAnchor="middle">{spd} km/h</text>
              </g>
            );
          })}
          {/* Các đường cong răng cưa 1 -> 2 -> 3 -> 4 -> 5 */}
          <polyline
            points="58,192 122,120 122,158 188,118 188,154 276,118 276,150 374,116 374,146 472,114"
            fill="none"
            stroke="#0369A1"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          {/* Chấm đánh dấu thời điểm cắt côn sang số */}
          {[
            { cx: 122, cy: 120, lbl: '1→2' },
            { cx: 188, cy: 118, lbl: '2→3' },
            { cx: 276, cy: 118, lbl: '3→4' },
            { cx: 374, cy: 116, lbl: '4→5' },
          ].map((pt) => (
            <g key={pt.lbl}>
              <circle cx={pt.cx} cy={pt.cy} r="4.5" fill="#D95F02" stroke="#FFFFFF" strokeWidth={1.5} />
              <text x={pt.cx} y={pt.cy - 9} fontSize={8.8} fontWeight={700} fill="#B84E00" textAnchor="middle">{pt.lbl}</text>
            </g>
          ))}
          <text x="276" y="238" fontSize={8.5} fill="#64748B" textAnchor="middle">Lên dốc hoặc chở đủ 5 người bật điều hòa: kéo cao hơn ~400–600 v/p trước khi sang số để không bị ì máy</text>
        </svg>
      );

    case 'ed-downshift-rpm-chart':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#FFFFFF" rx={8} />
          <text x="20" y="22" fontSize={11} fontWeight={700} fill="#0F2942">So sánh vòng tua khi về số (từ số 4 xuống số 2): Chênh lệch vs Bù ga</text>
          <rect x="58" y="36" width="436" height="162" fill="#F8FAFC" stroke="#CBD5E1" />
          {/* Vùng đỏ quá tua */}
          <rect x="58" y="36" width="436" height="32" fill="#FEE2E2" />
          <text x="488" y="55" fontSize={8} fontWeight={700} fill="#B91C1C" textAnchor="end">Vùng quá tua nguy hiểm (cấm tụt số ở đây)</text>
          {[1000, 2000, 3000, 4000, 5000].map((rpm, i) => {
            const yy = 186 - i * 34;
            return (
              <g key={rpm}>
                <line x1="58" y1={yy} x2="494" y2={yy} stroke="#E2E8F0" strokeDasharray="3 3" />
                <text x="52" y={yy + 3} fontSize={8.5} fill="#475569" textAnchor="end">{rpm}</text>
              </g>
            );
          })}
          {/* Đường sai (tụt số quá nhanh ở 60 km/h) */}
          <path d="M 78 134 L 188 134 L 208 46 L 240 62 L 320 96" fill="none" stroke="#DC2626" strokeWidth={2.4} strokeDasharray="6 4" />
          <text x="218" y="47" fontSize={8} fontWeight={700} fill="#DC2626">Tụt số quá sớm: khựng đầu, trượt bánh!</text>
          {/* Đường phanh thường -> về số êm */}
          <path d="M 78 134 L 210 158 L 285 158 L 305 112 L 420 132" fill="none" stroke="#0369A1" strokeWidth={2.5} />
          {/* Đường Rev Matching (nâng cao) */}
          <path d="M 78 134 L 200 144 Q 230 92 248 112 L 330 136 L 440 150" fill="none" stroke="#047857" strokeWidth={2.6} />
          {/* Chú giải */}
          <g transform="translate(66, 214)">
            <line x1="0" y1="5" x2="22" y2="5" stroke="#DC2626" strokeWidth={2.4} strokeDasharray="5 3" />
            <text x="28" y="8" fontSize={8.3} fill="#334155">Về số quá sớm (lệch RPM)</text>
            <line x1="158" y1="5" x2="180" y2="5" stroke="#0369A1" strokeWidth={2.5} />
            <text x="186" y="8" fontSize={8.3} fill="#334155">Phanh chậm rồi về số (mới lái)</text>
            <line x1="330" y1="5" x2="352" y2="5" stroke="#047857" strokeWidth={2.6} />
            <text x="358" y="8" fontSize={8.3} fill="#065F46" fontWeight={700}>Rev Matching (nâng cao)</text>
          </g>
          <text x="276" y="238" fontSize={8} fill="#64748B" textAnchor="middle">Trục ngang: thời gian tiến trình giảm tốc và chuyển số →</text>
        </svg>
      );

    case 'ed-braking-stages-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          <text x="20" y="24" fontSize={11} fontWeight={700} fill="#0F2942">3 nhịp phanh êm thường ngày và chuyển trọng tâm thân xe Vios</text>
          {[
            { x: 18, t: 'Nhịp 1: Chạm nhẹ', desc: 'Áp 15–20% lực phanh', sub: 'Báo đèn phanh xe sau', pitch: 1, col: '#0369A1', bg: '#E0F2FE' },
            { x: 182, t: 'Nhịp 2: Tăng lực đều', desc: 'Áp 40–60% ổn định', sub: 'Trọng tâm dồn nhẹ về trước', pitch: 4, col: '#D95F02', bg: '#FFEDD5' },
            { x: 346, t: 'Nhịp 3: Nới mét cuối', desc: 'Giảm còn 20–30%', sub: 'Xe đứng êm, không bật ngược', pitch: 0, col: '#047857', bg: '#D1FAE5' },
          ].map((s) => (
            <g key={s.t} transform={`translate(${s.x}, 42)`}>
              <rect width="156" height="190" rx={8} fill="#FFFFFF" stroke="#CBD5E1" />
              <rect width="156" height="28" rx={8} fill={s.bg} />
              <text x="78" y="18" fontSize={9.6} fontWeight={700} fill={s.col} textAnchor="middle">{s.t}</text>
              {/* Mặt đường */}
              <line x1="12" y1="124" x2="144" y2="124" stroke="#334155" strokeWidth={2} />
              {/* Vios mặt bên nghiêng theo pitch */}
              <g transform={`translate(78, 102) rotate(${s.pitch})`}>
                <path d="M -46 8 L -42 -6 L -20 -18 L 16 -18 L 36 -4 L 46 8 Z" fill="#0369A1" stroke="#0F172A" strokeWidth={1.2} />
                <polygon points="-16,-14 14,-14 28,-5 -30,-5" fill="#BAE6FD" />
                <circle cx="-26" cy="12" r="9" fill="#0F172A" />
                <circle cx="26" cy="12" r="9" fill="#0F172A" />
                <circle cx="-26" cy="12" r="4" fill="#CBD5E1" />
                <circle cx="26" cy="12" r="4" fill="#CBD5E1" />
                {/* Mũi tên dồn trọng tâm */}
                {s.pitch > 0 && <path d="M -6 -28 L 28 -28" stroke="#DC2626" strokeWidth={2.5} markerEnd="none" />}
              </g>
              <text x="78" y="152" fontSize={9} fontWeight={700} fill="#0F2942" textAnchor="middle">{s.desc}</text>
              <text x="78" y="168" fontSize={8} fill="#475569" textAnchor="middle">{s.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'ed-stop-sequence-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          <text x="20" y="24" fontSize={11} fontWeight={700} fill="#0F2942">Thứ tự dừng xe số sàn đúng: Không cắt côn sớm, không chết máy</text>
          {[
            { x: 18, step: '1. Nhả ga → Phanh trước', note: 'Đang chạy > 25 km/h', detail: 'Tận dụng hãm động cơ', col: '#0369A1', bg: '#E0F2FE' },
            { x: 144, step: '2. Đạp hết côn', note: 'Khi xe sắp dưới 15 km/h', detail: 'Chống rung giật tắt máy', col: '#D95F02', bg: '#FFEDD5' },
            { x: 270, step: '3. Nới nhẹ phanh dừng', note: 'Dừng đúng sau vạch', detail: 'Êm, không chúi đầu', col: '#047857', bg: '#D1FAE5' },
            { x: 396, step: '4. Về N + Phanh tay', note: 'Nếu đèn đỏ > 10 giây', detail: 'Nghỉ chân trái, giữ an toàn', col: '#0F2942', bg: '#E2E8F0' },
          ].map((b, idx) => (
            <g key={b.step} transform={`translate(${b.x}, 48)`}>
              <rect width="108" height="148" rx={8} fill={b.bg} stroke={b.col} strokeWidth={1.5} />
              <text x="54" y="34" fontSize={9.2} fontWeight={700} fill={b.col} textAnchor="middle">{b.step}</text>
              <line x1="14" y1="48" x2="94" y2="48" stroke={b.col} opacity={0.3} />
              <text x="54" y="76" fontSize={8.5} fontWeight={700} fill="#0F2942" textAnchor="middle">{b.note}</text>
              <text x="54" y="96" fontSize={8} fill="#475569" textAnchor="middle">{b.detail}</text>
              {idx < 3 && (
                <text x="117" y="78" fontSize={16} fontWeight={700} fill="#64748B" textAnchor="middle">→</text>
              )}
            </g>
          ))}
          <rect x="18" y="208" width="484" height="30" rx={6} fill="#FEE2E2" />
          <text x="260" y="227" fontSize={9} fontWeight={700} fill="#B91C1C" textAnchor="middle">Ngoại lệ PHANH KHẨN CẤP: đạp phanh HẾT CỠ ngay lập tức — không đợi đạp côn mới phanh!</text>
        </svg>
      );

    case 'ed-corner-timing-3d':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          {/* Đường ngang giao lộ rẽ phải */}
          <rect x="0" y="20" width="520" height="86" fill="#334155" />
          <rect x="170" y="106" width="170" height="144" fill="#334155" />
          {/* Vỉa hè góc phải trong cua */}
          <path d="M 340 106 L 520 106 L 520 250 L 340 250 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
          <path d="M 0 106 L 170 106 L 170 250 L 0 250 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
          <text x="430" y="180" fontSize={10} fontWeight={700} fill="#0F2942" textAnchor="middle">Bó vỉa góc phải</text>
          {/* 3 quỹ đạo: sớm (đỏ), chuẩn (xanh), muộn (cam) */}
          <path d="M 290 245 Q 300 130 495 82" fill="none" stroke="#DC2626" strokeWidth={3} strokeDasharray="6 4" />
          <path d="M 290 245 Q 300 84 495 62" fill="none" stroke="#10B981" strokeWidth={3.5} />
          <path d="M 290 245 Q 290 42 495 36" fill="none" stroke="#F59E0B" strokeWidth={2.8} strokeDasharray="5 4" />
          <IsometricViosTop cx={290} cy={175} angle={0} scale={0.72} fill="#0369A1" label="VIOS" />
          {/* Chú giải */}
          <rect x="16" y="130" width="138" height="96" rx={6} fill="#0F2942" />
          <text x="26" y="150" fontSize={9.2} fontWeight={700} fill="#FFFFFF">3 thời điểm đánh lái:</text>
          <text x="26" y="170" fontSize={8.5} fill="#FCA5A5">--- Sớm: chém lề sau</text>
          <text x="26" y="188" fontSize={8.5} fill="#6EE7B7">━━ Đúng nhịp: gọn làn</text>
          <text x="26" y="206" fontSize={8.5} fill="#FDE68A">--- Muộn: lấn làn đối diện</text>
        </svg>
      );

    case 'ed-vios-eye-align': {
      const lx = Math.round(115 + calib.leftWheelWindshieldRatio * 290);
      const rx = Math.round(115 + calib.rightWheelWindshieldRatio * 290);
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#DBEAFE" rx={8} />
          {/* Mặt đường */}
          <polygon points="0,126 520,126 520,250 0,250" fill="#475569" />
          {/* 2 vạch bánh chiếu xuống */}
          <line x1="170" y1="250" x2="232" y2="126" stroke="#FBBF24" strokeWidth={3} strokeDasharray="6 4" />
          <line x1="350" y1="250" x2="288" y2="126" stroke="#10B981" strokeWidth={3} strokeDasharray="6 4" />
          {/* Khung kính lái Vios */}
          <polygon points="90,34 430,34 468,176 52,176" fill="none" stroke="#0F2942" strokeWidth={6} />
          {/* Táp-lô & vô lăng */}
          <rect x="44" y="174" width="432" height="76" fill="#1E293B" />
          <circle cx="176" cy="216" r="46" fill="none" stroke="#94A3B8" strokeWidth={10} />
          <circle cx="176" cy="216" r="8" fill="#475569" />
          {/* Mốc chiếu trên chân kính */}
          <line x1={lx} y1="126" x2={lx} y2="176" stroke="#FBBF24" strokeWidth={2.5} />
          <circle cx={lx} cy="176" r="6" fill="#FBBF24" stroke="#0F172A" strokeWidth={1.5} />
          <line x1={rx} y1="126" x2={rx} y2="176" stroke="#10B981" strokeWidth={2.5} />
          <circle cx={rx} cy="176" r="6" fill="#10B981" stroke="#0F172A" strokeWidth={1.5} />
          <rect x={lx - 58} y="190" width="90" height="22" rx={4} fill="#0F2942" />
          <text x={lx - 13} y="204" fontSize={8.5} fontWeight={700} fill="#FEF08A" textAnchor="middle">Mốc bánh trái</text>
          <rect x={rx - 44} y="190" width="94" height="22" rx={4} fill="#0F2942" />
          <text x={rx + 3} y="204" fontSize={8.5} fontWeight={700} fill="#A7F3D0" textAnchor="middle">Mốc bánh phải</text>
          <text x="260" y="22" fontSize={9.5} fontWeight={700} fill="#0F2942" textAnchor="middle">Mắt ghế trái lệch 36 cm so với tâm xe → kiểm chứng bằng chai nhựa đúng ghế ngồi thật</text>
        </svg>
      );
    }

    case 'ed-vios-3lane-compare':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          {[
            { x: 18, label: 'Lệch trái (nguy hiểm)', offset: -22, col: '#DC2626', tip: 'Sát vạch giữa/xe ngược chiều' },
            { x: 184, label: 'Giữa làn CHUẨN', offset: 0, col: '#047857', tip: 'Hai gương cân đối vạch kẻ' },
            { x: 350, label: 'Lệch phải (chật hông)', offset: 22, col: '#D95F02', tip: 'Cấn xe máy & nắp cống lề' },
          ].map((c) => (
            <g key={c.label} transform={`translate(${c.x}, 18)`}>
              <rect width="152" height="214" rx={8} fill="#475569" stroke={c.col} strokeWidth={2.5} />
              <rect x="0" y="0" width="152" height="28" rx={6} fill={c.col} />
              <text x="76" y="18" fontSize={9.2} fontWeight={700} fill="#FFFFFF" textAnchor="middle">{c.label}</text>
              {/* Vạch làn trái/phải */}
              <line x1="26" y1="36" x2="26" y2="180" stroke="#FBBF24" strokeWidth={2.5} />
              <line x1="126" y1="36" x2="126" y2="180" stroke="#FFFFFF" strokeWidth={2.5} />
              <IsometricViosTop cx={76 + c.offset} cy={112} angle={0} scale={0.95} fill={c.col === '#047857' ? '#0369A1' : '#64748B'} label="VIOS" />
              <text x="76" y="200" fontSize={8.2} fill="#FFFFFF" textAnchor="middle">{c.tip}</text>
            </g>
          ))}
        </svg>
      );

    case 'ed-vios-front-34':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#E2E8F0" rx={8} />
          {/* Mặt đường & gờ vỉa hè cao */}
          <rect x="0" y="164" width="520" height="86" fill="#475569" />
          <rect x="330" y="138" width="190" height="32" fill="#94A3B8" stroke="#0F172A" strokeWidth={1.5} />
          <text x="425" y="158" fontSize={9.5} fontWeight={700} fill="#0F2942" textAnchor="middle">Bó vỉa / gờ cao 15–18 cm</text>
          {/* Vios mặt cắt đầu */}
          <g transform="translate(175, 118)">
            <path d="M -130 22 L -120 -18 L -62 -52 L 32 -52 L 88 -12 L 138 6 L 138 30 L -130 30 Z" fill="#0369A1" stroke="#0F172A" strokeWidth={1.8} />
            <polygon points="-58,-44 26,-44 74,-12 -74,-12" fill="#BAE6FD" stroke="#0F172A" strokeWidth={1} />
            <circle cx="-78" cy="36" r="22" fill="#0F172A" />
            <circle cx="82" cy="36" r="22" fill="#0F172A" />
            <circle cx="-78" cy="36" r="10" fill="#CBD5E1" />
            <circle cx="82" cy="36" r="10" fill="#CBD5E1" />
            {/* Khoảng sáng gầm 133 mm */}
            <line x1="0" y1="30" x2="0" y2="56" stroke="#FBBF24" strokeWidth={2.5} />
            <text x="8" y="48" fontSize={8.5} fontWeight={700} fill="#FEF08A">Gầm ~133 mm</text>
            {/* Vùng khuất mũi dốc */}
            <polygon points="88,-12 190,46 138,30" fill="#DC2626" opacity={0.28} />
            <text x="195" y="16" fontSize={8.8} fontWeight={700} fill="#B91C1C">Vùng khuất cản trước</text>
          </g>
          <text x="24" y="28" fontSize={10.5} fontWeight={700} fill="#0F2942">Góc trước phải là điểm xa mắt nhất & dễ quẹt nhất khi rẽ sát cột hoặc tường</text>
        </svg>
      );

    case 'ed-vios-rear-34':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#475569" rx={8} />
          <text x="260" y="24" fontSize={10.5} fontWeight={700} fill="#FFFFFF" textAnchor="middle">Khi lùi hết lái: đuôi vào bên đánh lái, đầu xe đối diện quét ngược ra ngoài!</text>
          {/* Vùng quét nguy hiểm góc đầu đối diện */}
          <path d="M 214 148 Q 130 130 112 68" fill="none" stroke="#F97316" strokeWidth={3} strokeDasharray="6 4" />
          <circle cx="112" cy="68" r="14" fill="#DC2626" opacity={0.35} />
          <text x="112" y="48" fontSize={8.8} fontWeight={700} fill="#FDE68A" textAnchor="middle">Đầu trước quét rộng!</text>
          {/* Vùng lùi đuôi */}
          <path d="M 284 152 Q 360 165 392 206" fill="none" stroke="#10B981" strokeWidth={3} strokeDasharray="6 4" />
          <text x="415" y="224" fontSize={8.8} fontWeight={700} fill="#A7F3D0" textAnchor="middle">Hướng đuôi lùi vào</text>
          {/* Vios đang xoay lùi */}
          <IsometricViosTop cx={260} cy={138} angle={-34} scale={1.15} fill="#0369A1" label="VIOS" />
          {/* 2 cột/xe bên cạnh */}
          <rect x="44" y="60" width="38" height="90" rx={5} fill="#CBD5E1" stroke="#0F172A" />
          <text x="63" y="110" fontSize={8} fontWeight={700} fill="#0F2942" textAnchor="middle">Cột/Xe</text>
          <rect x="438" y="88" width="38" height="90" rx={5} fill="#CBD5E1" stroke="#0F172A" />
          <text x="457" y="138" fontSize={8} fontWeight={700} fill="#0F2942" textAnchor="middle">Xe đỗ</text>
        </svg>
      );

    case 'ed-vios-9methods-error':
      return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <rect width={W} height={H} fill="#F8FAFC" rx={8} />
          <text x="20" y="24" fontSize={11} fontWeight={700} fill="#0F2942">Vì sao không thể chép cứng mẹo căn xe của người khác?</text>
          {/* 3 yếu tố sai số */}
          <line x1="30" y1="190" x2="490" y2="190" stroke="#334155" strokeWidth={2} />
          {/* Mắt cao (1,78 m) */}
          <circle cx="96" cy="70" r="8" fill="#0369A1" />
          <text x="72" y="54" fontSize={8.5} fontWeight={700} fill="#0369A1">Cao 1,78 m</text>
          {/* Mắt thấp (1,60 m) */}
          <circle cx="96" cy="108" r="8" fill="#D95F02" />
          <text x="72" y="128" fontSize={8.5} fontWeight={700} fill="#B84E00">Cao 1,60 m</text>
          {/* Mép nắp capo chung */}
          <line x1="210" y1="126" x2="210" y2="190" stroke="#0F2942" strokeWidth={4} />
          <text x="210" y="118" fontSize={8.5} fontWeight={700} fill="#0F2942" textAnchor="middle">Mép capo</text>
          {/* 2 tia nhìn cắt mặt đường lệch nhau */}
          <line x1="104" y1="70" x2="310" y2="190" stroke="#0369A1" strokeWidth={2.2} strokeDasharray="5 3" />
          <line x1="104" y1="108" x2="430" y2="190" stroke="#D95F02" strokeWidth={2.2} strokeDasharray="5 3" />
          {/* Vùng sai số */}
          <line x1="310" y1="202" x2="430" y2="202" stroke="#DC2626" strokeWidth={3} />
          <circle cx="310" cy="190" r="5" fill="#0369A1" />
          <circle cx="430" cy="190" r="5" fill="#D95F02" />
          <text x="370" y="220" fontSize={9.2} fontWeight={700} fill="#DC2626" textAnchor="middle">Độ lệch thực tế 15–35 cm!</text>
          <text x="260" y="238" fontSize={8.2} fill="#475569" textAnchor="middle">Ghế cao/thấp, đường dốc và tải trọng đều làm lệch điểm cắt → bắt buộc tự thử trong sân vắng</text>
        </svg>
      );
  }
}

export const Supplemental3DVisual: React.FC<Supplemental3DVisualProps> = ({
  id,
  calibration,
  onZoom,
  className = '',
}) => {
  const spec = SUPPLEMENTAL_3D_SPECS[id];
  const calib = calibration ?? computeViosCalibration(DEFAULT_VIOS_CALIBRATION);

  return (
    <figure className={`rounded-xl border border-slate-200 bg-white overflow-hidden ${className}`}>
      <div className="px-3.5 py-2 border-b border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0F2942] truncate">{spec.title}</span>
        {onZoom && (
          <button
            type="button"
            onClick={() => onZoom(id)}
            className="text-xs font-medium text-[#0369A1] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Phóng to
          </button>
        )}
      </div>
      <div className="p-2.5 bg-white">
        {renderSceneSvg(id, calib)}
      </div>
      <figcaption className="px-3.5 py-2.5 border-t border-slate-100 text-xs text-slate-600 leading-relaxed space-y-1">
        <p className="font-medium text-[#0F2942]">{spec.caption}</p>
        <p>Điều cần nhìn: {spec.observeHint}</p>
        {spec.calibrationNote && (
          <p className="text-[#B84E00] font-medium">Lưu ý hiệu chuẩn: {spec.calibrationNote}</p>
        )}
      </figcaption>
    </figure>
  );
};
