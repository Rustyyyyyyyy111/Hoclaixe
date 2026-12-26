import React from 'react';
import { computePovLayout, ptsToSvg, type Pt } from '../data/povCabinGeometry';
import {
  DEFAULT_VIOS_CALIBRATION,
  computeViosCalibration,
  type ViosCalibrationResult,
} from '../data/viosGeometry';
import type { MasteryVisualSpec } from '../types/masteryK';

const COLORS = {
  navy: '#0F2942',
  slate: '#475569',
  muted: '#64748B',
  asphalt: '#334155',
  asphaltLight: '#475569',
  roadEdge: '#E2E8F0',
  yellow: '#F59E0B',
  blue: '#0369A1',
  blueSoft: '#E0F2FE',
  emerald: '#047857',
  emeraldSoft: '#D1FAE5',
  orange: '#D95F02',
  orangeSoft: '#FFEDD5',
  red: '#DC2626',
  redSoft: '#FEE2E2',
  sky: '#DBEAFE',
  ground: '#F1F5F9',
  carBody: '#FFFFFF',
  carTrim: '#1E293B',
  cabinFill: '#1E293B',
  pillarFill: '#0F172A',
};

interface MasteryKVisualProps {
  spec: MasteryVisualSpec;
  calibration?: ViosCalibrationResult;
  compact?: boolean;
  className?: string;
}

function drawTopDownCar(
  cx: number,
  cy: number,
  angleDeg: number,
  scale = 1,
  fill = '#0369A1',
  label?: string
) {
  const cw = 30 * scale;
  const ch = 64 * scale;
  const mirrorOut = 5 * scale;
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angleDeg})`}>
      {/* Bánh xe */}
      <rect x={-cw / 2 - 2.5 * scale} y={-ch * 0.34} width={4.5 * scale} height={13 * scale} rx={1.5} fill="#0F172A" />
      <rect x={cw / 2 - 2 * scale} y={-ch * 0.34} width={4.5 * scale} height={13 * scale} rx={1.5} fill="#0F172A" />
      <rect x={-cw / 2 - 2.5 * scale} y={ch * 0.14} width={4.5 * scale} height={13 * scale} rx={1.5} fill="#0F172A" />
      <rect x={cw / 2 - 2 * scale} y={ch * 0.14} width={4.5 * scale} height={13 * scale} rx={1.5} fill="#0F172A" />
      {/* Gương ngoài trái/phải */}
      <polygon points={`${-cw / 2},${-ch * 0.19} ${-cw / 2 - mirrorOut},${-ch * 0.15} ${-cw / 2 - mirrorOut},${-ch * 0.1} ${-cw / 2},${-ch * 0.12}`} fill={fill} stroke="#0F172A" strokeWidth={0.8} />
      <polygon points={`${cw / 2},${-ch * 0.19} ${cw / 2 + mirrorOut},${-ch * 0.15} ${cw / 2 + mirrorOut},${-ch * 0.1} ${cw / 2},${-ch * 0.12}`} fill={fill} stroke="#0F172A" strokeWidth={0.8} />
      {/* Thân xe sedan Vios */}
      <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx={7 * scale} fill={fill} stroke="#0F172A" strokeWidth={1.2} />
      {/* Kính chắn gió trước & sau */}
      <polygon
        points={`${-cw * 0.38},${-ch * 0.24} ${cw * 0.38},${-ch * 0.24} ${cw * 0.33},${-ch * 0.06} ${-cw * 0.33},${-ch * 0.06}`}
        fill="#BAE6FD"
        opacity={0.92}
      />
      <polygon
        points={`${-cw * 0.33},${ch * 0.18} ${cw * 0.33},${ch * 0.18} ${cw * 0.38},${ch * 0.32} ${-cw * 0.38},${ch * 0.32}`}
        fill="#BAE6FD"
        opacity={0.85}
      />
      {/* Đèn trước */}
      <rect x={-cw * 0.4} y={-ch / 2 + 1} width={7 * scale} height={3.5 * scale} rx={1} fill="#FEF08A" />
      <rect x={cw * 0.4 - 7 * scale} y={-ch / 2 + 1} width={7 * scale} height={3.5 * scale} rx={1} fill="#FEF08A" />
      {/* Nóc & chữ nhãn ngắn */}
      <rect x={-cw * 0.34} y={-ch * 0.05} width={cw * 0.68} height={ch * 0.22} rx={3 * scale} fill="#FFFFFF" opacity={0.22} />
      {label && (
        <text
          x={0}
          y={ch * 0.09}
          fontSize={8 * scale}
          fontWeight={700}
          fill="#FFFFFF"
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function PovViosScene({
  spec,
  calibration,
}: {
  spec: MasteryVisualSpec;
  calibration: ViosCalibrationResult;
}) {
  const W = 520;
  const H = 260;
  const layout = computePovLayout(0, 0, W, H, 0.38);

  const leftLineX =
    layout.windshieldPoly[3][0] +
    (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) *
      calibration.leftWheelWindshieldRatio;
  const rightLineX =
    layout.windshieldPoly[3][0] +
    (layout.windshieldPoly[2][0] - layout.windshieldPoly[3][0]) *
      calibration.rightWheelWindshieldRatio;
  const clipId = `ws-clip-${spec.id.replace(/[^a-zA-Z0-9]/g, '')}`;
  const eyeOriginX = layout.wheel.cx;
  const eyeOriginY = layout.horizonY + 8;

  const isGlare = spec.preset === 'vn-night-glare';
  const showAlignRays =
    spec.preset === 'align-left-wheel' ||
    spec.preset === 'align-right-wheel' ||
    spec.preset === 'align-geometry-why' ||
    spec.preset === 'align-11-methods';

  const wheelAngle = (spec.steerDeg ?? 0) * 0.18;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block rounded-lg bg-[#E2E8F0]">
      <defs>
        <clipPath id={clipId}>
          <polygon points={ptsToSvg(layout.windshieldPoly)} />
        </clipPath>
        <linearGradient id={`${clipId}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isGlare ? '#0F172A' : '#BFDBFE'} />
          <stop offset="100%" stopColor={isGlare ? '#1E293B' : '#EFF6FF'} />
        </linearGradient>
      </defs>

      {/* Nền kính cửa bên trái & phải */}
      <rect x={0} y={0} width={W} height={H} fill={isGlare ? '#0F172A' : '#CBD5E1'} />

      {/* Nội dung bên trong kính chắn gió (clipped) */}
      <g clipPath={`url(#${clipId})`}>
        <rect x={0} y={0} width={W} height={layout.horizonY} fill={`url(#${clipId}-sky)`} />
        <rect
          x={0}
          y={layout.horizonY}
          width={W}
          height={H - layout.horizonY}
          fill={isGlare ? '#1E293B' : '#CBD5E1'}
        />
        {/* Mặt đường phối cảnh */}
        <polygon points={ptsToSvg(layout.roadSurface)} fill={isGlare ? '#111827' : '#475569'} />
        {/* Vạch biên trái & phải */}
        <line
          x1={layout.leftLaneTop[0]}
          y1={layout.leftLaneTop[1]}
          x2={layout.leftLaneBot[0]}
          y2={layout.leftLaneBot[1]}
          stroke="#F8FAFC"
          strokeWidth={2.5}
        />
        <line
          x1={layout.rightLaneTop[0]}
          y1={layout.rightLaneTop[1]}
          x2={layout.rightLaneBot[0]}
          y2={layout.rightLaneBot[1]}
          stroke={isGlare ? '#FDE047' : '#F8FAFC'}
          strokeWidth={isGlare ? 3.5 : 2.5}
        />
        {/* Vạch tim đường */}
        <line
          x1={layout.centerLineTop[0]}
          y1={layout.centerLineTop[1]}
          x2={layout.centerLineBot[0]}
          y2={layout.centerLineBot[1]}
          stroke="#FBBF24"
          strokeWidth={2}
          strokeDasharray="10 8"
        />

        {/* Hiệu ứng đèn pha chói ban đêm */}
        {isGlare && (
          <g>
            <circle cx={layout.vpX - 38} cy={layout.horizonY + 12} r={28} fill="#FEF9C3" opacity={0.28} />
            <circle cx={layout.vpX - 22} cy={layout.horizonY + 12} r={28} fill="#FEF9C3" opacity={0.28} />
            <circle cx={layout.vpX - 38} cy={layout.horizonY + 12} r={7} fill="#FFFFFF" />
            <circle cx={layout.vpX - 22} cy={layout.horizonY + 12} r={7} fill="#FFFFFF" />
            <line
              x1={layout.vpX}
              y1={layout.dashCenterY - 22}
              x2={layout.rightLaneBot[0] - 26}
              y2={layout.horizonY + 26}
              stroke="#34D399"
              strokeWidth={2.5}
              strokeDasharray="5 4"
            />
          </g>
        )}

        {/* Tia ngắm hình học căn 2 bánh Vios (K5) */}
        {showAlignRays && (
          <g>
            {/* Vệt lốp trước trái */}
            <line
              x1={leftLineX}
              y1={layout.dashSideY}
              x2={layout.vpX - 24}
              y2={layout.horizonY + 8}
              stroke="#0EA5E9"
              strokeWidth={3}
              strokeDasharray="7 5"
            />
            <circle cx={leftLineX} cy={layout.dashSideY - 6} r={5} fill="#0284C7" stroke="#FFFFFF" strokeWidth={1.5} />

            {/* Vệt lốp trước phải */}
            <line
              x1={rightLineX}
              y1={layout.dashSideY}
              x2={layout.vpX + 20}
              y2={layout.horizonY + 8}
              stroke="#D95F02"
              strokeWidth={3}
              strokeDasharray="7 5"
            />
            <circle cx={rightLineX} cy={layout.dashSideY - 6} r={5} fill="#D95F02" stroke="#FFFFFF" strokeWidth={1.5} />

            {/* Nhãn gọn trực tiếp */}
            <text
              x={leftLineX}
              y={layout.dashSideY - 18}
              fontSize={10}
              fontWeight={700}
              fill="#FFFFFF"
              textAnchor="middle"
              stroke="#0F2942"
              strokeWidth={2.5}
              paintOrder="stroke"
            >
              Vệt bánh trái ({Math.round(calibration.leftWheelWindshieldRatio * 100)}%)
            </text>
            <text
              x={rightLineX}
              y={layout.dashSideY - 18}
              fontSize={10}
              fontWeight={700}
              fill="#FFFFFF"
              textAnchor="middle"
              stroke="#7C2D12"
              strokeWidth={2.5}
              paintOrder="stroke"
            >
              Vệt bánh phải ({Math.round(calibration.rightWheelWindshieldRatio * 100)}%)
            </text>
          </g>
        )}

        {/* Tia tầm nhìn xa chung */}
        {!showAlignRays && !isGlare && (
          <g>
            <line
              x1={eyeOriginX}
              y1={layout.dashCenterY - 22}
              x2={layout.vpX + (spec.steerDeg ?? 0) * 0.14}
              y2={layout.horizonY + 4}
              stroke="#34D399"
              strokeWidth={2.6}
              strokeDasharray="6 4"
            />
            <circle
              cx={layout.vpX + (spec.steerDeg ?? 0) * 0.14}
              cy={layout.horizonY + 4}
              r={5.5}
              fill="#10B981"
              stroke="#FFFFFF"
              strokeWidth={1.8}
            />
            {spec.sightLineLabel && (
              <text
                x={layout.vpX + (spec.steerDeg ?? 0) * 0.14}
                y={layout.horizonY - 8}
                fontSize={10}
                fontWeight={700}
                fill="#065F46"
                textAnchor="middle"
                stroke="#FFFFFF"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {spec.sightLineLabel}
              </text>
            )}
          </g>
        )}

        {/* Xe trước khi cần theo dõi xa (K2.17) */}
        {spec.preset === 'brake-far-junction' && (
          <g>
            <rect x={layout.vpX - 18} y={layout.horizonY + 18} width={36} height={22} rx={4} fill="#E2E8F0" stroke="#0F2942" strokeWidth={1.2} />
            <rect x={layout.vpX - 14} y={layout.horizonY + 21} width={28} height={8} rx={1.5} fill="#0F172A" opacity={0.7} />
            <rect x={layout.vpX - 16} y={layout.horizonY + 32} width={7} height={3.5} fill="#EF4444" />
            <rect x={layout.vpX + 9} y={layout.horizonY + 32} width={7} height={3.5} fill="#EF4444" />
          </g>
        )}
      </g>

      {/* Đường nối tầm mắt ở góc nhìn hình học */}
      {spec.preset === 'align-geometry-why' && (
        <text
          x={eyeOriginX}
          y={eyeOriginY - 22}
          fontSize={9}
          fontWeight={600}
          fill="#0F2942"
          textAnchor="middle"
          stroke="#FFFFFF"
          strokeWidth={2.5}
          paintOrder="stroke"
        >
          Mắt lệch trái {Math.round(calibration.spec.driverLateralOffsetMm / 10)} cm
        </text>
      )}

      {/* Khung trần & 2 trụ A nghiêng tách rõ kính lái khỏi 2 kính cửa bên */}
      <polygon points={ptsToSvg(layout.roofPoly)} fill={COLORS.pillarFill} />
      <polygon points={ptsToSvg(layout.leftVisor)} fill="#334155" />
      <polygon points={ptsToSvg(layout.rightVisor)} fill="#334155" />
      <polygon points={ptsToSvg(layout.leftAPillar)} fill={COLORS.pillarFill} />
      <polygon points={ptsToSvg(layout.rightAPillar)} fill={COLORS.pillarFill} />

      {/* Gương 1: Gương chiếu hậu TRONG XE (nhỏ, chính giữa mép trên) */}
      <polygon points={ptsToSvg(layout.interiorMirrorStem)} fill="#0F172A" />
      <rect
        x={layout.interiorMirrorHousing.x}
        y={layout.interiorMirrorHousing.y}
        width={layout.interiorMirrorHousing.w}
        height={layout.interiorMirrorHousing.h}
        rx={layout.interiorMirrorHousing.r}
        fill="#0F172A"
      />
      <rect
        x={layout.interiorMirrorGlass.x}
        y={layout.interiorMirrorGlass.y}
        width={layout.interiorMirrorGlass.w}
        height={layout.interiorMirrorGlass.h}
        rx={layout.interiorMirrorGlass.r}
        fill={isGlare ? '#334155' : '#94A3B8'}
      />

      {/* Gương 2: Gương NGOÀI TRÁI — 100% ngoài trụ A trái */}
      <polygon points={ptsToSvg(layout.leftMirror.sailPoly)} fill="#0F172A" />
      <polygon points={ptsToSvg(layout.leftMirror.stalkPoly)} fill="#1E293B" />
      <polygon points={ptsToSvg(layout.leftMirror.housingPoly)} fill="#0F172A" />
      <polygon points={ptsToSvg(layout.leftMirror.glassPoly)} fill={isGlare ? '#334155' : '#BAE6FD'} />
      <polygon points={ptsToSvg(layout.leftMirror.egoFlankPoly)} fill="#475569" />

      {/* Gương 3: Gương NGOÀI PHẢI — 100% ngoài trụ A phải */}
      <polygon points={ptsToSvg(layout.rightMirror.sailPoly)} fill="#0F172A" />
      <polygon points={ptsToSvg(layout.rightMirror.stalkPoly)} fill="#1E293B" />
      <polygon points={ptsToSvg(layout.rightMirror.housingPoly)} fill="#0F172A" />
      <polygon points={ptsToSvg(layout.rightMirror.glassPoly)} fill={isGlare ? '#334155' : '#BAE6FD'} />
      <polygon points={ptsToSvg(layout.rightMirror.egoFlankPoly)} fill="#475569" />

      {/* Tapi cửa dưới hai bên */}
      <polygon points={ptsToSvg(layout.leftDoorPanel)} fill="#1E293B" />
      <polygon points={ptsToSvg(layout.rightDoorPanel)} fill="#1E293B" />

      {/* Capo thấp & 2 cần gạt mưa mảnh */}
      <polygon points={ptsToSvg(layout.hoodLip)} fill="#334155" opacity={0.8} />
      <line
        x1={layout.wiperLeft[0][0]}
        y1={layout.wiperLeft[0][1]}
        x2={layout.wiperLeft[1][0]}
        y2={layout.wiperLeft[1][1]}
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <line
        x1={layout.wiperRight[0][0]}
        y1={layout.wiperRight[0][1]}
        x2={layout.wiperRight[1][0]}
        y2={layout.wiperRight[1][1]}
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Bảng táp-lô */}
      <polygon points={ptsToSvg(layout.dashPoly)} fill={COLORS.cabinFill} />
      <polyline points={ptsToSvg(layout.dashTopEdge)} fill="none" stroke="#475569" strokeWidth={1.6} />

      {/* Cụm đồng hồ */}
      <polygon points={ptsToSvg(layout.clusterPoly)} fill="#0F172A" />
      <circle cx={layout.gaugeLeft.cx} cy={layout.gaugeLeft.cy} r={layout.gaugeLeft.r} fill="#1E293B" stroke="#38BDF8" strokeWidth={1.2} />
      <circle cx={layout.gaugeRight.cx} cy={layout.gaugeRight.cy} r={layout.gaugeRight.r} fill="#1E293B" stroke="#38BDF8" strokeWidth={1.2} />

      {/* Màn hình giải trí & điều hòa */}
      <rect
        x={layout.infotainmentRect.x}
        y={layout.infotainmentRect.y}
        width={layout.infotainmentRect.w}
        height={layout.infotainmentRect.h}
        rx={layout.infotainmentRect.r}
        fill="#0F172A"
        stroke="#475569"
        strokeWidth={1}
      />
      <rect
        x={layout.acVentRect.x}
        y={layout.acVentRect.y}
        width={layout.acVentRect.w}
        height={layout.acVentRect.h}
        rx={layout.acVentRect.r}
        fill="#0F172A"
      />
      {layout.acKnobXs.map((kx, i) => (
        <circle key={i} cx={kx} cy={layout.acKnobY} r={layout.acKnobR} fill="#64748B" />
      ))}

      {/* Bệ trung tâm & cần số sàn */}
      <polygon points={ptsToSvg(layout.consolePoly)} fill="#0F172A" />
      <polygon points={ptsToSvg(layout.shifterBasePoly)} fill="#334155" />
      <polygon points={ptsToSvg(layout.shifterBootPoly)} fill="#1E293B" />
      <line
        x1={layout.shifterShaft[0][0]}
        y1={layout.shifterShaft[0][1]}
        x2={layout.shifterShaft[1][0]}
        y2={layout.shifterShaft[1][1]}
        stroke="#CBD5E1"
        strokeWidth={2.4}
      />
      <circle cx={layout.shifterKnob.cx} cy={layout.shifterKnob.cy} r={layout.shifterKnob.r} fill="#475569" stroke="#CBD5E1" strokeWidth={1} />

      {/* Vô lăng tròn 3 chấu quay theo steerDeg */}
      <g transform={`translate(${layout.wheel.cx}, ${layout.wheel.cy}) rotate(${wheelAngle})`}>
        <circle r={layout.wheel.r} fill="none" stroke="#0F172A" strokeWidth={layout.wheel.rimW + 2} />
        <circle r={layout.wheel.r} fill="none" stroke="#334155" strokeWidth={layout.wheel.rimW} />
        <line x1={-layout.wheel.r + 3} y1={0} x2={layout.wheel.r - 3} y2={0} stroke="#334155" strokeWidth={layout.wheel.rimW * 0.72} />
        <line x1={0} y1={0} x2={0} y2={layout.wheel.r - 3} stroke="#334155" strokeWidth={layout.wheel.rimW * 0.75} />
        <circle r={layout.wheel.hubR} fill="#1E293B" stroke="#475569" strokeWidth={1.2} />
        {/* Điểm mốc đỉnh 12h */}
        <rect x={-2.5} y={-layout.wheel.r - 3} width={5} height={7} rx={1} fill="#D95F02" />
      </g>
    </svg>
  );
}

function TopDownScene({
  spec,
  calibration,
}: {
  spec: MasteryVisualSpec;
  calibration: ViosCalibrationResult;
}) {
  const W = 520;
  const H = 250;
  const preset = spec.preset;

  // Nhóm sơ đồ thông số kích thước Vios / qua gương / mở cửa xe đỗ
  if (preset === 'align-body-center') {
    const mirrorW = (calibration.spec.widthWithMirrorsMm / 1000).toFixed(2);
    const bodyW = (calibration.spec.widthMm / 1000).toFixed(2);
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block rounded-lg bg-[#F1F5F9]">
        {/* Làn đường */}
        <rect x={140} y={10} width={240} height={230} fill="#475569" />
        <line x1={146} y1={10} x2={146} y2={240} stroke="#F8FAFC" strokeWidth={3} />
        <line x1={374} y1={10} x2={374} y2={240} stroke="#F8FAFC" strokeWidth={3} />

        {/* Xe Vios chính giữa */}
        {drawTopDownCar(260, 126, 0, 1.85, '#0369A1', 'VIOS')}

        {/* Đường gióng kích thước thân & gương */}
        <line x1={232} y1={42} x2={288} y2={42} stroke="#FDE047" strokeWidth={2} />
        <text x={260} y={35} fontSize={11} fontWeight={700} fill="#FEF08A" textAnchor="middle">
          Thân {bodyW} m
        </text>
        <line x1={222} y1={212} x2={298} y2={212} stroke="#FFFFFF" strokeWidth={2} />
        <text x={260} y={228} fontSize={11} fontWeight={700} fill="#FFFFFF" textAnchor="middle">
          Phủ bì 2 gương ~{mirrorW} m
        </text>

        {/* Khoảng hở hai bên */}
        <text x={182} y={130} fontSize={11} fontWeight={700} fill="#D1FAE5" textAnchor="middle">
          {spec.leftGapCm ?? 25} cm
        </text>
        <text x={338} y={130} fontSize={11} fontWeight={700} fill="#D1FAE5" textAnchor="middle">
          {spec.rightGapCm ?? 25} cm
        </text>

        <text x={20} y={36} fontSize={11} fontWeight={700} fill={COLORS.navy}>
          {calibration.spec.label}
        </text>
        <text x={20} y={54} fontSize={10} fill={COLORS.muted}>
          Dài {(calibration.spec.lengthMm / 1000).toFixed(2)} m · Cơ sở {(calibration.spec.wheelbaseMm / 1000).toFixed(2)} m
        </text>
        <text x={20} y={70} fontSize={10} fill={COLORS.muted}>
          Gầm {calibration.spec.groundClearanceMm} mm · R quay {calibration.spec.minTurningRadiusM} m
        </text>
      </svg>
    );
  }

  // Nhóm điểm mù xe tải / container / buýt
  if (preset === 'vn-truck-blind' || preset === 'vn-bus-stop') {
    const isBus = preset === 'vn-bus-stop';
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block rounded-lg bg-[#F1F5F9]">
        <rect x={0} y={40} width={W} height={175} fill="#475569" />
        <line x1={0} y1={126} x2={W} y2={126} stroke="#F8FAFC" strokeWidth={2} strokeDasharray="14 10" />
        {/* Vùng điểm mù màu cam/đỏ */}
        <polygon points="150,152 375,152 440,210 150,210" fill="#EF4444" opacity={0.34} />
        <polygon points="365,135 455,112 455,195 365,175" fill="#EF4444" opacity={0.36} />
        <rect x={55} y={134} width={95} height={58} fill="#F59E0B" opacity={0.3} />

        {/* Xe tải / xe buýt */}
        <rect x={150} y={136} width={215} height={46} rx={6} fill={isBus ? '#059669' : '#1E293B'} stroke="#FFFFFF" strokeWidth={1.5} />
        <text x={256} y={163} fontSize={12} fontWeight={700} fill="#FFFFFF" textAnchor="middle">
          {isBus ? 'XE BUÝT ĐỖ TRẠM' : 'XE TẢI / CONTAINER'}
        </text>

        {/* Xe con Vios ở làn thoáng bên trái */}
        {drawTopDownCar(255, 86, 90, 0.9, '#0369A1', 'VIOS')}

        <text x={300} y={199} fontSize={10.5} fontWeight={700} fill="#FEF2F2" textAnchor="middle">
          Điểm mù rất rộng bên phải
        </text>
        <text x={410} y={160} fontSize={10} fontWeight={700} fill="#FEF2F2" textAnchor="middle">
          {isBus ? 'Người băng qua' : 'Mù mũi cabin'}
        </text>
        <text x={102} y={166} fontSize={9.5} fontWeight={700} fill="#FEF3C7" textAnchor="middle">
          Mù sau đuôi
        </text>
      </svg>
    );
  }

  // Nhóm độ cắt cua trong bánh sau (offtracking) / cua 90 độ / ngõ hẹp
  if (
    preset === 'align-offtrack' ||
    preset === 'corner-90-right' ||
    preset === 'corner-alley' ||
    preset === 'corner-garage-ramp'
  ) {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block rounded-lg bg-[#E2E8F0]">
        {/* Đường chữ L */}
        <path d="M0,130 L315,130 L315,250 L0,250 Z" fill="#475569" />
        <path d="M225,0 L395,0 L395,250 L225,250 Z" fill="#475569" />
        {/* Vỉa hè góc trong */}
        <path d="M0,0 L225,0 L225,130 L0,130 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth={1.5} />
        <path d="M395,0 L520,0 L520,250 L395,250 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth={1.5} />
        <path d="M0,250 L225,250" stroke="#F8FAFC" strokeWidth={2} />
        {/* Góc bo vỉa vàng đen cảnh báo */}
        <circle cx={225} cy={130} r={8} fill="#F59E0B" stroke="#0F172A" strokeWidth={1.5} />

        {/* Quỹ đạo bánh trước (xanh) & bánh sau cắt trong (cam) */}
        <path
          d="M95,180 C180,180 265,165 268,45"
          fill="none"
          stroke="#38BDF8"
          strokeWidth={3.5}
          strokeDasharray="8 5"
        />
        <path
          d="M95,180 C150,180 232,148 250,45"
          fill="none"
          stroke="#F97316"
          strokeWidth={3.5}
        />
        {/* Quỹ đạo sai nếu đánh sớm */}
        <path
          d="M115,180 C165,155 205,120 228,60"
          fill="none"
          stroke="#EF4444"
          strokeWidth={2.5}
          strokeDasharray="5 4"
        />

        {/* Xe đang rẽ */}
        {drawTopDownCar(258, 128, 38, 0.9, '#0369A1', 'VIOS')}

        {/* Nhãn */}
        <text x={115} y={40} fontSize={11} fontWeight={700} fill={COLORS.navy}>
          {preset === 'align-offtrack'
            ? `Bánh sau cắt trong: ${calibration.offtrackTurnCm.mild} / ${calibration.offtrackTurnCm.sharp90} / ${calibration.offtrackTurnCm.fullLock} cm`
            : spec.rightLabel ?? 'Vai ngang góc vỉa mới đánh lái'}
        </text>
        <text x={115} y={58} fontSize={10} fill={COLORS.orange} fontWeight={700}>
          Đường cam: vệt bánh sau · Đường xanh: vệt bánh trước
        </text>
        <text x={115} y={76} fontSize={10} fill={COLORS.red} fontWeight={600}>
          Nét đỏ đứt: đánh lái sớm → cạ góc vỉa / trụ cổng
        </text>
        {spec.gearLabel && (
          <text x={455} y={38} fontSize={11} fontWeight={700} fill={COLORS.navy} textAnchor="middle">
            {spec.gearLabel}
          </text>
        )}
        {spec.speedKmh && (
          <text x={455} y={55} fontSize={10} fill={COLORS.muted} textAnchor="middle">
            ~{spec.speedKmh} km/h
          </text>
        )}
      </svg>
    );
  }

  // Mặc định: sơ đồ top-down đường thẳng/cong với quỹ đạo đúng – sai rõ ràng
  const curveShift = spec.steerDeg ? Math.max(-75, Math.min(75, spec.steerDeg * 0.18)) : 0;
  const carAngle = spec.steerDeg ? Math.max(-28, Math.min(28, spec.steerDeg * 0.08)) : 0;
  const goodPath = `M 90,175 Q 260,${175 + curveShift * 0.35} 445,${140 + curveShift}`;
  const badPath = `M 90,175 Q 240,${118 - curveShift * 0.25} 445,${90 + curveShift}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block rounded-lg bg-[#E2E8F0]">
      <path d="M 0,48 Q 260,30 520,58 L 520,218 Q 260,192 0,210 Z" fill="#475569" />
      <path d="M 0,130 Q 260,112 520,138" fill="none" stroke="#FBBF24" strokeWidth={2.5} strokeDasharray="14 10" />

      {/* Vùng nguy hiểm nếu có */}
      {spec.dangerNote && (
        <rect x={318} y={62} width={110} height={60} rx={8} fill="#EF4444" opacity={0.28} stroke="#EF4444" strokeWidth={1.5} strokeDasharray="4 3" />
      )}

      {/* Quỹ đạo sai (nét đỏ đứt) */}
      {spec.wrongLabel && (
        <path d={badPath} fill="none" stroke="#F87171" strokeWidth={2.5} strokeDasharray="6 4" />
      )}
      {/* Quỹ đạo đúng (xanh lá) */}
      <path d={goodPath} fill="none" stroke="#34D399" strokeWidth={4} />

      {/* Mũi tên xe */}
      {drawTopDownCar(145, 168, 90 + carAngle, 0.95, '#0369A1', 'VIOS')}

      {/* Nhãn thông số gọn */}
      <text x={20} y={28} fontSize={11} fontWeight={700} fill={COLORS.navy}>
        {spec.rightLabel ? `Đúng: ${spec.rightLabel}` : spec.title}
      </text>
      {spec.wrongLabel && (
        <text x={498} y={28} fontSize={10.5} fontWeight={700} fill={COLORS.red} textAnchor="end">
          Tránh: {spec.wrongLabel}
        </text>
      )}
      {spec.dangerNote && (
        <text x={373} y={96} fontSize={9.5} fontWeight={700} fill="#FEF2F2" textAnchor="middle">
          {spec.dangerNote}
        </text>
      )}
      {(spec.gearLabel || spec.speedKmh) && (
        <text x={20} y={238} fontSize={10.5} fontWeight={600} fill={COLORS.slate}>
          {[spec.gearLabel, spec.speedKmh ? `~${spec.speedKmh} km/h` : ''].filter(Boolean).join(' · ')}
        </text>
      )}
      {spec.frontGapCm && (
        <text x={340} y={238} fontSize={10.5} fontWeight={700} fill={COLORS.emerald} textAnchor="middle">
          Khoảng cách: ~{(spec.frontGapCm / 100).toFixed(1)} m
        </text>
      )}
    </svg>
  );
}

function SideViewScene({
  spec,
  calibration,
}: {
  spec: MasteryVisualSpec;
  calibration: ViosCalibrationResult;
}) {
  const W = 520;
  const H = 220;
  const slope = spec.slopeDeg ?? 0;
  const isFlood = spec.preset === 'vn-flood-depth';
  const isRear = spec.preset === 'align-rear-tail';
  const isFront = spec.preset === 'align-front-bumper' || spec.preset === 'brake-red-light';

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block rounded-lg bg-[#EFF6FF]">
      {/* Đường dốc hoặc đường phẳng */}
      <g transform={`translate(260, 152) rotate(${-slope * 0.65}) translate(-260, -152)`}>
        <rect x={-40} y={156} width={600} height={110} fill="#64748B" />
        <line x1={-40} y1={156} x2={560} y2={156} stroke="#FFFFFF" strokeWidth={2.5} />

        {/* Thân xe Vios nhìn ngang */}
        <g transform={`translate(${isRear ? 210 : 145}, 96)`}>
          <path
            d="M0,48 L6,30 L42,24 L68,6 L142,6 L172,26 L194,31 L198,48 Z"
            fill="#0369A1"
            stroke="#0F172A"
            strokeWidth={1.5}
          />
          <polygon points="50,24 72,10 135,10 160,24" fill="#BAE6FD" />
          {/* 2 bánh */}
          <circle cx={42} cy={49} r={14} fill="#0F172A" stroke="#CBD5E1" strokeWidth={3} />
          <circle cx={154} cy={49} r={14} fill="#0F172A" stroke="#CBD5E1" strokeWidth={3} />
          {/* Mắt người lái */}
          <circle cx={102} cy={17} r={3.5} fill="#FDE047" stroke="#0F172A" strokeWidth={1} />
          <text x={98} y={-5} fontSize={9.5} fontWeight={700} fill={COLORS.navy} textAnchor="middle">
            Vios ({calibration.spec.groundClearanceMm} mm gầm)
          </text>
        </g>

        {/* Tia vùng mù trước đầu xe */}
        {isFront && (
          <g>
            <line x1={247} y1={113} x2={415} y2={156} stroke="#D95F02" strokeWidth={2.2} strokeDasharray="6 4" />
            <polygon points="343,144 415,156 343,156" fill="#EF4444" opacity={0.35} />
            <text x={422} y={145} fontSize={10} fontWeight={700} fill={COLORS.orange}>
              Vùng mù ~{calibration.frontBlindSpotM} m
            </text>
            {/* Vật/xe trước */}
            <rect x={428} y={108} width={68} height={36} rx={6} fill="#334155" />
            <circle cx={444} cy={148} r={9} fill="#0F172A" />
          </g>
        )}

        {/* Vùng mù sau đuôi xe */}
        {isRear && (
          <g>
            <line x1={312} y1={113} x2={115} y2={156} stroke="#D95F02" strokeWidth={2.2} strokeDasharray="6 4" />
            <polygon points="210,140 115,156 210,156" fill="#EF4444" opacity={0.35} />
            <text x={112} y={136} fontSize={10} fontWeight={700} fill={COLORS.orange} textAnchor="middle">
              Vùng mù sau cốp
            </text>
            <text x={200} y={178} fontSize={10} fontWeight={700} fill="#FFFFFF" textAnchor="middle">
              Đuôi nhô ~{(calibration.spec.rearOverhangMm / 1000).toFixed(2)} m
            </text>
          </g>
        )}
      </g>

      {/* Lớp nước ngập tối đa */}
      {isFlood && (
        <g>
          <rect x={0} y={134} width={W} height={86} fill="#0EA5E9" opacity={0.42} />
          <line x1={0} y1={134} x2={W} y2={134} stroke="#0369A1" strokeWidth={2.5} strokeDasharray="8 5" />
          <text x={260} y={126} fontSize={11} fontWeight={700} fill="#0C4A6E" textAnchor="middle">
            Giới hạn an toàn: DƯỚI NỬA BÁNH (~25–30 cm) · Tắt A/C · Số 1 ga đều
          </text>
        </g>
      )}

      {/* Chú thích góc dốc */}
      {slope !== 0 && (
        <text x={20} y={28} fontSize={11} fontWeight={700} fill={COLORS.navy}>
          {slope > 0 ? `Lên dốc (+${slope}°)` : `Xuống dốc (${slope}°)`}
          {spec.gearLabel ? ` · ${spec.gearLabel}` : ''}
        </text>
      )}
    </svg>
  );
}

function CompareScene({ spec }: { spec: MasteryVisualSpec }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="rounded-lg border border-red-200 bg-red-50/70 p-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C] mb-1">
          Cách sai thường gặp
        </div>
        <div className="text-[15px] font-semibold text-[#0F2942] leading-snug">
          {spec.wrongLabel ?? 'Thao tác sai'}
        </div>
        {spec.dangerNote && (
          <p className="mt-2 text-[13px] text-[#991B1B] leading-relaxed">{spec.dangerNote}</p>
        )}
      </div>
      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#047857] mb-1">
          Cách đúng nên làm
        </div>
        <div className="text-[15px] font-semibold text-[#0F2942] leading-snug">
          {spec.rightLabel ?? 'Thao tác đúng'}
        </div>
        {spec.safeNote && (
          <p className="mt-2 text-[13px] text-[#065F46] leading-relaxed">{spec.safeNote}</p>
        )}
      </div>
    </div>
  );
}

function StepStripScene({ spec }: { spec: MasteryVisualSpec }) {
  const steps = spec.steps ?? [];
  const toneClass = (tone?: string) => {
    if (tone === 'danger') return 'border-red-200 bg-red-50 text-[#991B1B]';
    if (tone === 'caution') return 'border-amber-200 bg-amber-50 text-[#92400E]';
    if (tone === 'safe') return 'border-emerald-200 bg-emerald-50 text-[#065F46]';
    return 'border-slate-200 bg-slate-50 text-[#0F2942]';
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
      {steps.map((s, idx) => (
        <div key={idx} className={`rounded-lg border p-3 ${toneClass(s.tone)}`}>
          <div className="text-[12.5px] font-bold leading-snug">{s.label}</div>
          <div className="mt-1 text-[11.5px] opacity-90 leading-snug">{s.cue}</div>
        </div>
      ))}
    </div>
  );
}

const KIND_LABEL: Record<MasteryVisualSpec['kind'], string> = {
  'pov-vios': 'Góc nhìn ghế lái Vios',
  'top-down': 'Nhìn từ trên xuống',
  'side-view': 'Nhìn ngang & độ dốc',
  compare: 'So sánh Đúng – Sai',
  'step-strip': 'Trình tự từng bước',
};

export const MasteryKVisual: React.FC<MasteryKVisualProps> = ({
  spec,
  calibration,
  compact = false,
  className = '',
}) => {
  const calib = calibration ?? computeViosCalibration(DEFAULT_VIOS_CALIBRATION);

  return (
    <figure className={`rounded-xl border border-slate-200 bg-white overflow-hidden ${className}`}>
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-slate-100 bg-slate-50/70">
        <figcaption className="text-[12.5px] font-semibold text-[#0F2942] truncate">
          {spec.title}
        </figcaption>
        <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap shrink-0">
          {KIND_LABEL[spec.kind]}
        </span>
      </div>
      <div className={compact ? 'p-2.5' : 'p-3.5'}>
        {spec.kind === 'pov-vios' && <PovViosScene spec={spec} calibration={calib} />}
        {spec.kind === 'top-down' && <TopDownScene spec={spec} calibration={calib} />}
        {spec.kind === 'side-view' && <SideViewScene spec={spec} calibration={calib} />}
        {spec.kind === 'compare' && <CompareScene spec={spec} />}
        {spec.kind === 'step-strip' && <StepStripScene spec={spec} />}
        <p className="mt-2.5 text-[12px] text-slate-600 leading-relaxed">{spec.caption}</p>
      </div>
    </figure>
  );
};
