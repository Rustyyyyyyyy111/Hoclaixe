import React, { useId, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import {
  computePovLayout,
  ptsToSvg,
  ptsToSvgPath,
  type MirrorBox,
} from '../../data/povCabinGeometry';

/** Bảng màu ngữ nghĩa nhất quán 60-30-10 cho toàn bộ sơ đồ */
export const DC = {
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
  white: '#FFFFFF',
  sky: '#DBEAFE',
} as const;

export const SafetyLegend: React.FC<{ items?: ('safe' | 'danger' | 'sight' | 'path')[] }> = ({
  items = ['safe', 'danger', 'sight', 'path'],
}) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-slate-600 pt-1">
    {items.includes('safe') && (
      <span className="inline-flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-xs bg-[#047857] inline-block" />
        An toàn / Khoảng hở đạt
      </span>
    )}
    {items.includes('danger') && (
      <span className="inline-flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-xs bg-[#B91C1C] inline-block" />
        Vùng khuất / Dễ cạ / Sai
      </span>
    )}
    {items.includes('sight') && (
      <span className="inline-flex items-center gap-1.5">
        <span className="w-3.5 h-0.5 rounded bg-[#FACC15] border border-[#B45309] inline-block" />
        Đường ngắm / Mốc căn
      </span>
    )}
    {items.includes('path') && (
      <span className="inline-flex items-center gap-1.5">
        <span className="w-3.5 h-0.5 rounded bg-[#0369A1] inline-block" />
        Quỹ đạo / Vệt bánh xe
      </span>
    )}
  </div>
);

/**
 * Khung Split-view 2 ô cạnh nhau chuẩn giáo trình:
 * - Trái: Góc nhìn từ GHẾ LÁI (POV) sedan tay lái trái (ví dụ Vios) — 0 chữ đè lên gương/gạt mưa/xe
 * - Phải: Góc nhìn từ trên xuống (Top-down) thể hiện chính xác vệt 2 bánh & khoảng hở
 * - Mọi chú thích đặt ở thanh tiêu đề & dòng mô tả NGOÀI vùng vẽ.
 */
export const SplitViewFrame: React.FC<{
  povTitle?: string;
  topTitle?: string;
  povCaption?: string;
  topCaption?: string;
  povContent: React.ReactNode;
  topContent: React.ReactNode;
  dependentNote?: string;
  legend?: ('safe' | 'danger' | 'sight' | 'path')[];
}> = ({
  povTitle = 'Trái · Góc nhìn ghế lái',
  topTitle = 'Phải · Nhìn từ trên xuống (4 bánh xe)',
  povCaption,
  topCaption,
  povContent,
  topContent,
  dependentNote,
  legend,
}) => (
  <div className="space-y-2.5">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col">
        <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-[#0F2942]">
          {povTitle}
        </div>
        <div className="p-2 flex-1 flex items-center">{povContent}</div>
        {povCaption && (
          <div className="px-3 py-1.5 border-t border-slate-100 bg-slate-50/70 text-[11px] text-slate-600 leading-snug">
            {povCaption}
          </div>
        )}
      </div>
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col">
        <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-[#0F2942]">
          {topTitle}
        </div>
        <div className="p-2 flex-1 flex items-center">{topContent}</div>
        {topCaption && (
          <div className="px-3 py-1.5 border-t border-slate-100 bg-slate-50/70 text-[11px] text-slate-600 leading-snug">
            {topCaption}
          </div>
        )}
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
      <SafetyLegend items={legend} />
      {dependentNote && (
        <span className="text-[11px] font-medium text-[#9A3412]">
          Lưu ý xe & ghế: {dependentNote}
        </span>
      )}
    </div>
  </div>
);

/**
 * Khung POV ghế lái sedan tay lái trái chuẩn mới (phong cách hoạt hình/3D phẳng gọn):
 * - Vô lăng trái NGUYÊN VẸN (không cắt cụt đáy), 3 chấu cân đối + trục lái
 * - Taplo tối giản + cụm đồng hồ mờ + mép nắp capo phối cảnh
 * - 2 cần gạt mưa ở chân kính lái
 * - Đủ 2 gương chiếu hậu TRÁI & PHẢI gắn trực tiếp vào cột A / cửa xe
 * - TUYỆT ĐỐI KHÔNG chèn chữ dài hay nhãn đè lên gương, cần gạt mưa hay xe phía trước!
 */
/** Gương chiếu hậu NGOÀI TRÁI — hàm SVG ĐỘC LẬP (tuyệt đối không lật mirror), nằm 100% NGOÀI trụ A */
const LeftExteriorMirrorSvg: React.FC<{ m: MirrorBox; clipId: string; content?: React.ReactNode }> = ({
  m,
  clipId,
  content,
}) => (
  <g>
    <polygon points={ptsToSvg(m.sailPoly)} fill="#0F172A" />
    <polygon points={ptsToSvg(m.stalkPoly)} fill="#020617" />
    <polygon
      points={ptsToSvg(m.housingPoly)}
      fill="#0F2942"
      stroke="#475569"
      strokeWidth={1.3}
      strokeLinejoin="round"
    />
    <defs>
      <clipPath id={clipId}>
        <polygon points={ptsToSvg(m.glassPoly)} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${clipId})`}>
      <rect
        x={m.glassRect.x - 1}
        y={m.glassRect.y - 1}
        width={m.glassRect.w + 2}
        height={m.glassHorizonY - m.glassRect.y + 1}
        fill="#BAE6FD"
      />
      <rect
        x={m.glassRect.x - 1}
        y={m.glassHorizonY}
        width={m.glassRect.w + 2}
        height={m.glassRect.y + m.glassRect.h - m.glassHorizonY + 2}
        fill="#475569"
      />
      <line
        x1={m.glassRect.x + m.glassRect.w * 0.16}
        y1={m.glassRect.y + m.glassRect.h}
        x2={m.glassRect.x + m.glassRect.w * 0.52}
        y2={m.glassHorizonY}
        stroke="#E2E8F0"
        strokeWidth={1.1}
        opacity={0.85}
      />
      {content}
      {/* Mép hông xe mình nằm bên PHẢI mặt gương trái (đúng quang học!) */}
      <polygon points={ptsToSvg(m.egoFlankPoly)} fill="#E2E8F0" />
    </g>
    <polygon
      points={ptsToSvg(m.glassPoly)}
      fill="none"
      stroke="#334155"
      strokeWidth={0.9}
    />
  </g>
);

/** Gương chiếu hậu NGOÀI PHẢI — hàm SVG ĐỘC LẬP (tuyệt đối không lật mirror), nằm 100% NGOÀI trụ A */
const RightExteriorMirrorSvg: React.FC<{ m: MirrorBox; clipId: string; content?: React.ReactNode }> = ({
  m,
  clipId,
  content,
}) => (
  <g>
    <polygon points={ptsToSvg(m.sailPoly)} fill="#0F172A" />
    <polygon points={ptsToSvg(m.stalkPoly)} fill="#020617" />
    <polygon
      points={ptsToSvg(m.housingPoly)}
      fill="#0F2942"
      stroke="#475569"
      strokeWidth={1.3}
      strokeLinejoin="round"
    />
    <defs>
      <clipPath id={clipId}>
        <polygon points={ptsToSvg(m.glassPoly)} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${clipId})`}>
      <rect
        x={m.glassRect.x - 1}
        y={m.glassRect.y - 1}
        width={m.glassRect.w + 2}
        height={m.glassHorizonY - m.glassRect.y + 1}
        fill="#BAE6FD"
      />
      <rect
        x={m.glassRect.x - 1}
        y={m.glassHorizonY}
        width={m.glassRect.w + 2}
        height={m.glassRect.y + m.glassRect.h - m.glassHorizonY + 2}
        fill="#475569"
      />
      <line
        x1={m.glassRect.x + m.glassRect.w * 0.84}
        y1={m.glassRect.y + m.glassRect.h}
        x2={m.glassRect.x + m.glassRect.w * 0.48}
        y2={m.glassHorizonY}
        stroke="#E2E8F0"
        strokeWidth={1.1}
        opacity={0.85}
      />
      {content}
      {/* Mép hông xe mình nằm bên TRÁI mặt gương phải (đúng quang học!) */}
      <polygon points={ptsToSvg(m.egoFlankPoly)} fill="#E2E8F0" />
    </g>
    <polygon
      points={ptsToSvg(m.glassPoly)}
      fill="none"
      stroke="#334155"
      strokeWidth={0.9}
    />
  </g>
);

export const PovCabinShell: React.FC<{
  skyFill?: string;
  roadFill?: string;
  horizonY?: number;
  leftMirrorContent?: React.ReactNode;
  rightMirrorContent?: React.ReactNode;
  overlayContent?: React.ReactNode;
  wheelAngle?: number;
  showRightMirror?: boolean;
  showLeftMirror?: boolean;
  showWheel?: boolean;
  showRoadLines?: boolean;
  children?: React.ReactNode;
}> = ({
  skyFill = '#DBEAFE',
  roadFill = '#475569',
  horizonY = 89,
  leftMirrorContent,
  rightMirrorContent,
  overlayContent,
  wheelAngle = 0,
  showRightMirror = true,
  showLeftMirror = true,
  showWheel = true,
  showRoadLines = false,
  children,
}) => {
  const uid = useId().replace(/:/g, '');
  const leftClipId = `povLeftExtMirrorClip_${uid}`;
  const rightClipId = `povRightExtMirrorClip_${uid}`;
  const g = computePovLayout(0, 0, 340, 246, horizonY / 246);
  const wl = g.wheel;

  return (
    <svg
      viewBox="0 0 340 246"
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-auto rounded bg-slate-100 block"
    >
      {/* 1. Lớp nền FULL-BLEED: trời, mặt đường & lề ngoài xuyên suốt cả kính lái lẫn 2 kính bên */}
      <rect x={0} y={0} width={340} height={g.horizonY + 1} fill={skyFill} />
      <rect x={0} y={g.horizonY} width={340} height={246 - g.horizonY} fill={roadFill} />
      <polygon points={`0,${g.horizonY} ${340 * 0.34},${g.horizonY} 0,${g.dashSideY}`} fill="#64748B" />
      <polygon points={`340,${g.horizonY} ${340 * 0.66},${g.horizonY} 340,${g.dashSideY}`} fill="#64748B" />

      {/* Vạch làn phối cảnh thu nhỏ dần về điểm tụ */}
      {showRoadLines && (
        <g opacity={0.9}>
          <line
            x1={g.leftLaneTop[0]}
            y1={g.leftLaneTop[1]}
            x2={g.leftLaneBot[0]}
            y2={g.leftLaneBot[1]}
            stroke="#F1F5F9"
            strokeWidth={2.5}
          />
          <line
            x1={g.rightLaneTop[0]}
            y1={g.rightLaneTop[1]}
            x2={g.rightLaneBot[0]}
            y2={g.rightLaneBot[1]}
            stroke="#F1F5F9"
            strokeWidth={2.5}
          />
          <line
            x1={g.centerLineTop[0]}
            y1={g.centerLineTop[1]}
            x2={g.centerLineBot[0]}
            y2={g.centerLineBot[1]}
            stroke="#FACC15"
            strokeWidth={2.6}
            strokeDasharray="9 7"
          />
        </g>
      )}

      {/* 2. Cảnh đường / xe / vật cản */}
      {children}

      {/* 3. Cấu trúc cabin sedan thực tế (tách kính lái trung tâm & 2 kính cửa bên) */}
      <polygon
        points={`0,0 ${340 * 0.184},${246 * 0.055} ${340 * 0.125},${246 * 0.678} 0,${246 * 0.605}`}
        fill="#0F172A"
        opacity={0.09}
      />
      <polygon
        points={`340,0 ${340 * 0.816},${246 * 0.055} ${340 * 0.875},${246 * 0.678} 340,${246 * 0.605}`}
        fill="#0F172A"
        opacity={0.09}
      />

      {/* Mép capo thấp & 2 cần gạt mưa mảnh */}
      <polygon points={ptsToSvg(g.hoodLip)} fill="#334155" />
      <g stroke="#020617" strokeLinecap="round" strokeWidth={2.4}>
        <line x1={g.wiperLeft[0][0]} y1={g.wiperLeft[0][1]} x2={g.wiperLeft[1][0]} y2={g.wiperLeft[1][1]} />
        <line x1={g.wiperRight[0][0]} y1={g.wiperRight[0][1]} x2={g.wiperRight[1][0]} y2={g.wiperRight[1][1]} />
      </g>

      {/* Hai bệ tapi cửa dưới 2 kính bên */}
      <polygon points={ptsToSvg(g.leftDoorPanel)} fill="#0F172A" />
      <polygon points={ptsToSvg(g.rightDoorPanel)} fill="#0F172A" />
      <line
        x1={g.leftDoorPanel[0][0]}
        y1={g.leftDoorPanel[0][1]}
        x2={g.leftDoorPanel[1][0]}
        y2={g.leftDoorPanel[1][1]}
        stroke="#475569"
        strokeWidth={1.5}
      />
      <line
        x1={g.rightDoorPanel[0][0]}
        y1={g.rightDoorPanel[0][1]}
        x2={g.rightDoorPanel[1][0]}
        y2={g.rightDoorPanel[1][1]}
        stroke="#475569"
        strokeWidth={1.5}
      />

      {/* Táp-lô thấp cong kiểu Vios */}
      <polygon points={ptsToSvg(g.dashPoly)} fill="#1E293B" />
      <path d={ptsToSvgPath(g.dashTopEdge, false)} fill="none" stroke="#475569" strokeWidth={1.5} />

      {/* Hốc đồng hồ sau vô lăng */}
      <polygon points={ptsToSvg(g.clusterPoly)} fill="#0A1220" stroke="#334155" strokeWidth={1} />
      <circle cx={g.gaugeLeft.cx} cy={g.gaugeLeft.cy} r={g.gaugeLeft.r} fill="none" stroke="#64748B" strokeWidth={1.5} />
      <circle cx={g.gaugeRight.cx} cy={g.gaugeRight.cy} r={g.gaugeRight.r} fill="none" stroke="#64748B" strokeWidth={1.5} />

      {/* Cụm màn hình giải trí & điều hòa trung tâm */}
      <rect
        x={g.infotainmentRect.x}
        y={g.infotainmentRect.y}
        width={g.infotainmentRect.w}
        height={g.infotainmentRect.h}
        rx={g.infotainmentRect.r}
        fill="#0A1220"
        stroke="#475569"
        strokeWidth={1.1}
      />
      <rect
        x={g.acVentRect.x}
        y={g.acVentRect.y}
        width={g.acVentRect.w}
        height={g.acVentRect.h}
        rx={g.acVentRect.r}
        fill="#0F172A"
      />
      {g.acKnobXs.map((kx) => (
        <circle key={kx} cx={kx} cy={g.acKnobY} r={g.acKnobR} fill="#334155" stroke="#94A3B8" strokeWidth={0.9} />
      ))}

      {/* Bệ trung tâm & CẦN SỐ SÀN (chụp da + cần thép + nắm tròn) */}
      <polygon points={ptsToSvg(g.consolePoly)} fill="#1E293B" stroke="#0A1220" strokeWidth={0.9} />
      <polygon points={ptsToSvg(g.shifterBasePoly)} fill="#0A1220" stroke="#64748B" strokeWidth={0.9} />
      <polygon points={ptsToSvg(g.shifterBootPoly)} fill="#1E293B" />
      <line
        x1={g.shifterShaft[0][0]}
        y1={g.shifterShaft[0][1]}
        x2={g.shifterShaft[1][0]}
        y2={g.shifterShaft[1][1]}
        stroke="#CBD5E1"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <circle cx={g.shifterKnob.cx} cy={g.shifterKnob.cy} r={g.shifterKnob.r} fill="#020617" stroke="#94A3B8" strokeWidth={1.1} />
      <circle
        cx={g.shifterKnob.cx - g.shifterKnob.r * 0.25}
        cy={g.shifterKnob.cy - g.shifterKnob.r * 0.25}
        r={g.shifterKnob.r * 0.26}
        fill="#64748B"
      />

      {/* Vô lăng trái TRÒN 3 chấu (tay lái thuận VN) nguyên vẹn */}
      {showWheel && (
        <g>
          <rect
            x={wl.cx - wl.colW / 2}
            y={wl.cy + wl.hubR * 0.4}
            width={wl.colW}
            height={246 - (wl.cy + wl.hubR * 0.4) + 1}
            fill="#0A1220"
          />
          <g transform={`translate(${wl.cx}, ${wl.cy}) rotate(${wheelAngle})`}>
            <g stroke="#334155" strokeWidth={wl.rimW * 0.78} strokeLinecap="round">
              <line x1={-wl.r + 1} y1={0} x2={-wl.hubR * 0.7} y2={0} />
              <line x1={wl.hubR * 0.7} y1={0} x2={wl.r - 1} y2={0} />
              <line x1={0} y1={wl.hubR * 0.7} x2={0} y2={wl.r - 1} />
            </g>
            <circle cx={0} cy={0} r={wl.r} fill="none" stroke="#0F172A" strokeWidth={wl.rimW} />
            <circle cx={0} cy={0} r={wl.r} fill="none" stroke="#64748B" strokeWidth={wl.rimW * 0.2} />
            <rect
              x={-wl.rimW * 0.34}
              y={-wl.r - wl.rimW * 0.46}
              width={wl.rimW * 0.68}
              height={wl.rimW * 0.92}
              rx={1}
              fill="#FACC15"
            />
            <circle cx={0} cy={0} r={wl.hubR} fill="#1E293B" stroke="#64748B" strokeWidth={1.1} />
          </g>
        </g>
      )}

      {/* Hai trụ A vát chéo ra phía ngoài + trần xe mảnh + 2 tấm che nắng */}
      <polygon points={ptsToSvg(g.leftAPillar)} fill="#1E293B" />
      <line
        x1={g.leftAPillar[1][0]}
        y1={g.leftAPillar[1][1]}
        x2={g.leftAPillar[2][0]}
        y2={g.leftAPillar[2][1]}
        stroke="#64748B"
        strokeWidth={1.1}
      />
      <polygon points={ptsToSvg(g.rightAPillar)} fill="#1E293B" />
      <line
        x1={g.rightAPillar[0][0]}
        y1={g.rightAPillar[0][1]}
        x2={g.rightAPillar[3][0]}
        y2={g.rightAPillar[3][1]}
        stroke="#64748B"
        strokeWidth={1.1}
      />

      <polygon points={ptsToSvg(g.roofPoly)} fill="#64748B" />
      <polygon points={ptsToSvg(g.leftVisor)} fill="#475569" />
      <polygon points={ptsToSvg(g.rightVisor)} fill="#475569" />

      {/* Gương chiếu hậu TRONG XE nhỏ treo chính giữa trần */}
      <polygon points={ptsToSvg(g.interiorMirrorStem)} fill="#0F172A" />
      <rect
        x={g.interiorMirrorHousing.x}
        y={g.interiorMirrorHousing.y}
        width={g.interiorMirrorHousing.w}
        height={g.interiorMirrorHousing.h}
        rx={g.interiorMirrorHousing.r}
        fill="#0F172A"
      />
      <rect
        x={g.interiorMirrorGlass.x}
        y={g.interiorMirrorGlass.y}
        width={g.interiorMirrorGlass.w}
        height={g.interiorMirrorGlass.h}
        rx={g.interiorMirrorGlass.r}
        fill="#334155"
      />

      {/* 4. Hai gương chiếu hậu NGOÀI trái/phải neo vào chân gương ngoài trụ A (100% NGOÀI kính lái) */}
      {showLeftMirror && (
        <LeftExteriorMirrorSvg m={g.leftMirror} clipId={leftClipId} content={leftMirrorContent} />
      )}
      {showRightMirror && (
        <RightExteriorMirrorSvg m={g.rightMirror} clipId={rightClipId} content={rightMirrorContent} />
      )}

      {/* 5. Lớp mũi tên & đường dẫn hướng TRÊN CÙNG */}
      {overlayContent}
    </svg>
  );
};

/** Xe sedan phối cảnh đứng trên mặt đường có bóng đổ tiếp đất (không lơ lửng, không chữ đè) */
export const PovSedan: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bodyColor?: string;
  rear?: boolean;
  lightsOn?: boolean;
}> = ({ x, y, scale = 1, bodyColor = '#64748B', rear = true, lightsOn = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Bóng đổ tiếp đất */}
    <ellipse cx={0} cy={17} rx={36} ry={6.5} fill="#020617" opacity={0.42} />
    {/* 2 lốp xe chạm mặt đất */}
    <rect x={-30} y={5} width={11} height={13} rx={2.5} fill="#0F172A" />
    <rect x={19} y={5} width={11} height={13} rx={2.5} fill="#0F172A" />
    {/* Thân xe dưới */}
    <rect x={-33} y={-10} width={66} height={22} rx={6} fill={bodyColor} stroke="#0F172A" strokeWidth={1.2} />
    {/* Khoang kính trên */}
    <path d="M -25 -10 L -19 -26 L 19 -26 L 25 -10 Z" fill={bodyColor} stroke="#0F172A" strokeWidth={1.2} />
    <path d="M -18 -11 L -14 -23 L 14 -23 L 18 -11 Z" fill="#CBD5E1" opacity={0.85} />
    {/* Đèn hậu hoặc đèn pha */}
    {rear ? (
      <>
        <rect x={-30} y={-5} width={12} height={6} rx={1.5} fill={lightsOn ? '#EF4444' : '#B91C1C'} />
        <rect x={18} y={-5} width={12} height={6} rx={1.5} fill={lightsOn ? '#EF4444' : '#B91C1C'} />
      </>
    ) : (
      <>
        <rect x={-30} y={-5} width={12} height={6} rx={1.5} fill={lightsOn ? '#FEF08A' : '#E2E8F0'} />
        <rect x={18} y={-5} width={12} height={6} rx={1.5} fill={lightsOn ? '#FEF08A' : '#E2E8F0'} />
      </>
    )}
    {/* Biển số trơn */}
    <rect x={-10} y={0} width={20} height={6} rx={1} fill="#F8FAFC" opacity={0.9} />
  </g>
);

/** Xe máy + người lái đứng đúng trên mặt đường phối cảnh có bóng đổ */
export const PovMotorbike: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
}> = ({ x, y, scale = 1, color = '#D95F02' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={14} rx={10} ry={3.5} fill="#020617" opacity={0.42} />
    <rect x={-2.5} y={4} width={5} height={11} rx={2} fill="#0F172A" />
    <rect x={-7} y={-8} width={14} height={14} rx={4} fill={color} stroke="#0F172A" strokeWidth={1} />
    <circle cx={0} cy={-15} r={5.5} fill="#1E293B" />
    <rect x={-3} y={-2} width={6} height={4} rx={1} fill="#EF4444" />
  </g>
);

/** Chai nước / cọc mềm hiệu chuẩn có bóng đổ */
export const PovBottle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
}> = ({ x, y, scale = 1, color = '#FACC15' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={9} rx={7} ry={2.5} fill="#020617" opacity={0.38} />
    <rect x={-4.5} y={-9} width={9} height={18} rx={2.5} fill={color} stroke="#92400E" strokeWidth={1} />
    <rect x={-2.5} y={-13} width={5} height={4} rx={1} fill="#0F2942" />
  </g>
);

/** Ổ gà / nắp cống / hố ga phối cảnh trên mặt đường */
export const PovPothole: React.FC<{
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  kind?: 'pothole' | 'manhole';
}> = ({ x, y, rx = 18, ry = 7, kind = 'pothole' }) => (
  <g transform={`translate(${x}, ${y})`}>
    {kind === 'pothole' ? (
      <>
        <ellipse cx={0} cy={0} rx={rx + 2} ry={ry + 1.5} fill="#B91C1C" opacity={0.45} />
        <ellipse cx={0} cy={1} rx={rx} ry={ry} fill="#1E293B" />
        <ellipse cx={-2} cy={2} rx={rx * 0.65} ry={ry * 0.55} fill="#0F172A" />
      </>
    ) : (
      <>
        <ellipse cx={0} cy={0} rx={rx + 2} ry={ry + 1.5} fill="#D97706" opacity={0.5} />
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#64748B" stroke="#1E293B" strokeWidth={1.2} />
        <line x1={-rx + 4} y1={0} x2={rx - 4} y2={0} stroke="#334155" strokeWidth={1} />
      </>
    )}
  </g>
);

/** Vệt bánh xe trái/phải từ trên xuống */
export const WheelTracks: React.FC<{
  leftD: string;
  rightD: string;
  color?: string;
  dashed?: boolean;
  strokeWidth?: number;
}> = ({ leftD, rightD, color = '#7DD3FC', dashed = true, strokeWidth = 2 }) => (
  <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeDasharray={dashed ? '5 4' : undefined} opacity={0.85}>
    <path d={leftD} />
    <path d={rightD} />
  </g>
);

/** Xe nhìn từ trên xuống có bóng đổ, rõ 4 bánh (bánh trước xoay theo góc đánh lái), 2 gương và kính lái */
export const TopDownCar: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  angle?: number;
  wheelAngle?: number;
  fill?: string;
  label?: string;
  heading?: 'up' | 'down' | 'left' | 'right';
}> = ({
  x,
  y,
  w = 40,
  h = 74,
  angle = 0,
  wheelAngle = 0,
  fill = '#0284C7',
  label,
  heading = 'up',
}) => {
  const rot =
    heading === 'up' ? angle : heading === 'right' ? angle + 90 : heading === 'down' ? angle + 180 : angle - 90;
  const hw = w / 2;
  const hh = h / 2;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      {/* Bóng đổ tiếp đất */}
      <rect x={-hw + 2} y={-hh + 3} width={w} height={h} rx={8} fill="#020617" opacity={0.28} />
      {/* 2 bánh sau cố định */}
      <rect x={-hw - 3} y={hh - 20} width={5} height={13} rx={1.5} fill="#0F172A" />
      <rect x={hw - 2} y={hh - 20} width={5} height={13} rx={1.5} fill="#0F172A" />
      {/* 2 bánh trước có thể đánh lái */}
      <rect
        x={-hw - 3}
        y={-hh + 9}
        width={5}
        height={13}
        rx={1.5}
        fill="#0F172A"
        transform={`rotate(${wheelAngle}, ${-hw - 0.5}, ${-hh + 15.5})`}
      />
      <rect
        x={hw - 2}
        y={-hh + 9}
        width={5}
        height={13}
        rx={1.5}
        fill="#0F172A"
        transform={`rotate(${wheelAngle}, ${hw + 0.5}, ${-hh + 15.5})`}
      />
      {/* 2 gương chiếu hậu (mốc rộng nhất thân xe) */}
      <rect x={-hw - 6} y={-hh + 21} width={7} height={4} rx={1} fill={DC.navy} />
      <rect x={hw - 1} y={-hh + 21} width={7} height={4} rx={1} fill={DC.navy} />
      {/* Thân xe */}
      <rect x={-hw} y={-hh} width={w} height={h} rx={8} fill={fill} stroke={DC.navy} strokeWidth={1.4} />
      {/* Kính lái trước chỉ rõ mũi xe */}
      <rect x={-hw + 5} y={-hh + 16} width={w - 10} height={13} rx={2.5} fill="#BAE6FD" opacity={0.95} />
      {/* Kính hậu */}
      <rect x={-hw + 6} y={hh - 17} width={w - 12} height={8} rx={2} fill="#BAE6FD" opacity={0.75} />
      {label && (
        <text
          x={0}
          y={7}
          textAnchor="middle"
          fontSize={8}
          fontWeight={700}
          fill={DC.white}
          transform={heading === 'right' ? 'rotate(-90, 0, 4)' : heading === 'left' ? 'rotate(90, 0, 4)' : heading === 'down' ? 'rotate(180, 0, 4)' : undefined}
        >
          {label}
        </text>
      )}
    </g>
  );
};

export interface StepFrameItem {
  title: string;
  tag: string;
  tagTone: 'safe' | 'caution' | 'action' | 'danger';
  visual: React.ReactNode;
  action: string;
  caution?: string;
}

/** Khung điều khiển từng bước tương tác (1 bước khó = 1 khung lớn riêng biệt, không dùng pill rác hay viền dày lệch) */
export const StepStripViewer: React.FC<{
  frames: StepFrameItem[];
  dependentNote?: string;
}> = ({ frames, dependentNote }) => {
  const [idx, setIdx] = useState(0);
  const f = frames[idx] ?? frames[0];
  const toneColor =
    f.tagTone === 'safe'
      ? 'text-[#047857]'
      : f.tagTone === 'danger'
        ? 'text-[#B91C1C]'
        : f.tagTone === 'action'
          ? 'text-[#0369A1]'
          : 'text-[#B45309]';

  return (
    <div className="space-y-3">
      {/* Thanh chọn bước nhanh (nút tương tác rõ ràng) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100">
          {frames.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                i === idx
                  ? 'bg-white text-[#0F2942] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              Khung {i + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIdx((p) => Math.max(0, p - 1))}
            disabled={idx === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-md border border-slate-300 bg-white text-[#0F2942] disabled:opacity-40 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Trước
          </button>
          <span className="text-xs font-mono text-slate-600 tabular-nums px-1">
            {idx + 1}/{frames.length}
          </span>
          <button
            type="button"
            onClick={() => setIdx((p) => Math.min(frames.length - 1, p + 1))}
            disabled={idx === frames.length - 1}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-[#0F2942] text-white disabled:opacity-40 hover:bg-[#173A5E] cursor-pointer whitespace-nowrap shrink-0"
          >
            Tiếp <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIdx(0)}
            title="Xem lại khung 1"
            className="p-1.5 rounded-md border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Khung hình lớn (chỉ 1 cấp viền hairline gọn sạch) */}
      <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-slate-100">
          <div className="text-sm font-bold text-[#0F2942]">{f.title}</div>
          <span className={`text-[11px] font-bold tracking-wide ${toneColor}`}>
            {f.tag}
          </span>
        </div>
        {f.visual}
        <div className="rounded-md bg-[#F0F9FF] border border-[#BAE6FD] px-3 py-2 text-xs sm:text-sm text-[#075985]">
          <strong className="font-bold">Thao tác chính: </strong>
          {f.action}
        </div>
        {f.caution && (
          <div className="rounded-md bg-[#FFF7ED] border border-[#FDBA74] px-3 py-1.5 text-xs text-[#9A3412]">
            <strong className="font-bold">Lưu ý: </strong>
            {f.caution}
          </div>
        )}
      </div>

      {dependentNote && (
        <div className="text-[11px] font-medium text-[#9A3412]">{dependentNote}</div>
      )}
    </div>
  );
};
