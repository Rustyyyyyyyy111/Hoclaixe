import React, { useId } from 'react';
import { computePovLayout, ptsToSvg, type MirrorBox } from '../data/povCabinGeometry';
import type {
  HandbookEnv,
  HandbookHazardType,
  HandbookVisualScene,
  HandbookWeather,
} from '../types/handbook120';

export type HandbookFrameMode = 'pov-detect' | 'controls' | 'trajectory' | 'stabilize';

interface Props {
  visual: HandbookVisualScene;
  mode: HandbookFrameMode;
  aspect?: '4:3' | '16:9' | '2:1';
  className?: string;
}

const ASPECT_DIM: Record<'4:3' | '16:9' | '2:1', { w: number; h: number }> = {
  '4:3': { w: 320, h: 240 },
  '16:9': { w: 352, h: 198 },
  '2:1': { w: 360, h: 180 },
};

function envPalette(env: HandbookEnv, weather: HandbookWeather) {
  if (weather === 'night') {
    return {
      skyTop: '#0B1220',
      skyBot: '#1E293B',
      road: '#1F2937',
      shoulder: '#334155',
      land: '#0F1F2E',
      lane: '#CBD5E1',
      center: '#FACC15',
    };
  }
  if (weather === 'dusk') {
    return {
      skyTop: '#1E3A5F',
      skyBot: '#FDBA74',
      road: '#334155',
      shoulder: '#64748B',
      land: '#3F4F44',
      lane: '#E2E8F0',
      center: '#FACC15',
    };
  }
  if (weather === 'fog') {
    return {
      skyTop: '#CBD5E1',
      skyBot: '#E2E8F0',
      road: '#475569',
      shoulder: '#94A3B8',
      land: '#94A3B8',
      lane: '#E2E8F0',
      center: '#FDE047',
    };
  }
  if (weather === 'rain') {
    return {
      skyTop: '#64748B',
      skyBot: '#94A3B8',
      road: '#1E293B',
      shoulder: '#475569',
      land: '#365314',
      lane: '#E2E8F0',
      center: '#FACC15',
    };
  }
  switch (env) {
    case 'rural':
      return {
        skyTop: '#93C5FD',
        skyBot: '#E0F2FE',
        road: '#475569',
        shoulder: '#A16207',
        land: '#4D7C0F',
        lane: '#E2E8F0',
        center: '#F8FAFC',
      };
    case 'highway':
      return {
        skyTop: '#60A5FA',
        skyBot: '#DBEAFE',
        road: '#334155',
        shoulder: '#64748B',
        land: '#15803D',
        lane: '#F8FAFC',
        center: '#F8FAFC',
      };
    case 'mountain':
      return {
        skyTop: '#7DD3FC',
        skyBot: '#E0F2FE',
        road: '#3F3F46',
        shoulder: '#78716C',
        land: '#166534',
        lane: '#F1F5F9',
        center: '#FACC15',
      };
    case 'national':
      return {
        skyTop: '#60A5FA',
        skyBot: '#E0F2FE',
        road: '#334155',
        shoulder: '#78716C',
        land: '#3F6212',
        lane: '#F8FAFC',
        center: '#FACC15',
      };
    case 'accident':
      return {
        skyTop: '#94A3B8',
        skyBot: '#E2E8F0',
        road: '#334155',
        shoulder: '#64748B',
        land: '#475569',
        lane: '#F8FAFC',
        center: '#FACC15',
      };
    default:
      return {
        skyTop: '#93C5FD',
        skyBot: '#DBEAFE',
        road: '#334155',
        shoulder: '#94A3B8',
        land: '#64748B',
        lane: '#F8FAFC',
        center: '#FACC15',
      };
  }
}

/** Xe 3D phối cảnh mặt sau/trước (dùng chung cho POV & gương — tuyệt đối không là ô vuông phẳng) */
const Vehicle3D: React.FC<{
  cx: number;
  baseY: number;
  scale: number;
  kind?: 'sedan' | 'truck' | 'bus' | 'moto';
  color?: string;
  brake?: boolean;
  headlights?: boolean;
}> = ({ cx, baseY, scale, kind = 'sedan', color = '#DC2626', brake = false, headlights = false }) => {
  if (kind === 'moto') {
    const w = 14 * scale;
    const h = 34 * scale;
    return (
      <g>
        <ellipse cx={cx} cy={baseY} rx={w * 0.7} ry={h * 0.08} fill="#020617" opacity={0.42} />
        <rect x={cx - w * 0.16} y={baseY - h * 0.42} width={w * 0.32} height={h * 0.4} rx={w * 0.12} fill="#0F172A" />
        <rect x={cx - w * 0.38} y={baseY - h * 0.66} width={w * 0.76} height={h * 0.28} rx={w * 0.16} fill={color} />
        <line x1={cx - w * 0.68} y1={baseY - h * 0.62} x2={cx + w * 0.68} y2={baseY - h * 0.62} stroke="#1E293B" strokeWidth={Math.max(1.4, 2.2 * scale)} strokeLinecap="round" />
        <ellipse cx={cx} cy={baseY - h * 0.8} rx={w * 0.34} ry={h * 0.13} fill="#0F2942" />
        <circle cx={cx} cy={baseY - h * 0.94} r={w * 0.28} fill="#F59E0B" stroke="#78350F" strokeWidth={0.6} />
        {brake && <circle cx={cx} cy={baseY - h * 0.45} r={w * 0.16} fill="#EF4444" />}
        {headlights && <circle cx={cx} cy={baseY - h * 0.56} r={w * 0.22} fill="#FEF08A" opacity={0.92} />}
      </g>
    );
  }
  if (kind === 'bus' || kind === 'truck') {
    const w = (kind === 'bus' ? 56 : 52) * scale;
    const h = (kind === 'bus' ? 54 : 52) * scale;
    return (
      <g>
        <ellipse cx={cx} cy={baseY} rx={w * 0.56} ry={h * 0.08} fill="#020617" opacity={0.45} />
        <rect x={cx - w * 0.44} y={baseY - h * 0.14} width={w * 0.16} height={h * 0.15} rx={2 * scale} fill="#020617" />
        <rect x={cx + w * 0.28} y={baseY - h * 0.14} width={w * 0.16} height={h * 0.15} rx={2 * scale} fill="#020617" />
        <polygon
          points={`${cx - w * 0.5},${baseY - h * 0.1} ${cx - w * 0.48},${baseY - h * 0.96} ${cx + w * 0.48},${baseY - h * 0.96} ${cx + w * 0.5},${baseY - h * 0.1}`}
          fill={color}
          stroke="#0F172A"
          strokeWidth={Math.max(0.7, 1 * scale)}
        />
        <rect x={cx - w * 0.44} y={baseY - h * 0.92} width={w * 0.88} height={h * 0.08} rx={1.5 * scale} fill="#E2E8F0" opacity={0.28} />
        <rect x={cx - w * 0.42} y={baseY - h * 0.82} width={w * 0.84} height={kind === 'bus' ? h * 0.34 : h * 0.48} rx={2 * scale} fill={kind === 'bus' ? '#93C5FD' : '#F1F5F9'} opacity={kind === 'bus' ? 0.65 : 0.16} />
        <rect x={cx - w * 0.48} y={baseY - h * 0.24} width={w * 0.96} height={h * 0.11} rx={1.5 * scale} fill="#334155" />
        {brake && (
          <>
            <rect x={cx - w * 0.46} y={baseY - h * 0.3} width={w * 0.16} height={h * 0.06} rx={1} fill="#EF4444" />
            <rect x={cx + w * 0.3} y={baseY - h * 0.3} width={w * 0.16} height={h * 0.06} rx={1} fill="#EF4444" />
          </>
        )}
        {headlights && (
          <>
            <circle cx={cx - w * 0.34} cy={baseY - h * 0.22} r={w * 0.12} fill="#FEF9C3" opacity={0.95} />
            <circle cx={cx + w * 0.34} cy={baseY - h * 0.22} r={w * 0.12} fill="#FEF9C3" opacity={0.95} />
          </>
        )}
      </g>
    );
  }
  const w = 48 * scale;
  const h = 30 * scale;
  return (
    <g>
      <ellipse cx={cx} cy={baseY} rx={w * 0.54} ry={h * 0.12} fill="#020617" opacity={0.44} />
      <rect x={cx - w * 0.42} y={baseY - h * 0.22} width={w * 0.17} height={h * 0.24} rx={2 * scale} fill="#020617" />
      <rect x={cx + w * 0.25} y={baseY - h * 0.22} width={w * 0.17} height={h * 0.24} rx={2 * scale} fill="#020617" />
      <polygon
        points={`${cx - w * 0.48},${baseY - h * 0.15} ${cx - w * 0.46},${baseY - h * 0.56} ${cx + w * 0.46},${baseY - h * 0.56} ${cx + w * 0.48},${baseY - h * 0.15}`}
        fill={color}
        stroke="#0F172A"
        strokeWidth={Math.max(0.7, 0.9 * scale)}
      />
      <polygon
        points={`${cx - w * 0.37},${baseY - h * 0.54} ${cx - w * 0.26},${baseY - h * 0.96} ${cx + w * 0.26},${baseY - h * 0.96} ${cx + w * 0.37},${baseY - h * 0.54}`}
        fill={color}
        stroke="#0F172A"
        strokeWidth={Math.max(0.6, 0.8 * scale)}
      />
      <polygon
        points={`${cx - w * 0.31},${baseY - h * 0.57} ${cx - w * 0.22},${baseY - h * 0.89} ${cx + w * 0.22},${baseY - h * 0.89} ${cx + w * 0.31},${baseY - h * 0.57}`}
        fill="#BAE6FD"
        opacity={0.78}
      />
      <rect x={cx - w * 0.46} y={baseY - h * 0.3} width={w * 0.92} height={h * 0.11} rx={1.5 * scale} fill="#1E293B" opacity={0.35} />
      {brake ? (
        <>
          <rect x={cx - w * 0.44} y={baseY - h * 0.5} width={w * 0.18} height={h * 0.12} rx={1.2 * scale} fill="#EF4444" />
          <rect x={cx + w * 0.26} y={baseY - h * 0.5} width={w * 0.18} height={h * 0.12} rx={1.2 * scale} fill="#EF4444" />
          <ellipse cx={cx - w * 0.35} cy={baseY - h * 0.44} rx={w * 0.16} ry={h * 0.18} fill="#EF4444" opacity={0.34} />
          <ellipse cx={cx + w * 0.35} cy={baseY - h * 0.44} rx={w * 0.16} ry={h * 0.18} fill="#EF4444" opacity={0.34} />
        </>
      ) : (
        <>
          <rect x={cx - w * 0.42} y={baseY - h * 0.49} width={w * 0.14} height={h * 0.09} rx={1} fill="#F87171" />
          <rect x={cx + w * 0.28} y={baseY - h * 0.49} width={w * 0.14} height={h * 0.09} rx={1} fill="#F87171" />
        </>
      )}
      {headlights && (
        <>
          <circle cx={cx - w * 0.32} cy={baseY - h * 0.42} r={w * 0.19} fill="#FEF08A" opacity={0.9} />
          <circle cx={cx + w * 0.32} cy={baseY - h * 0.42} r={w * 0.19} fill="#FEF08A" opacity={0.9} />
        </>
      )}
      <rect x={cx - w * 0.14} y={baseY - h * 0.34} width={w * 0.28} height={h * 0.13} rx={1} fill="#F8FAFC" />
    </g>
  );
};

const Pedestrian3D: React.FC<{ cx: number; baseY: number; scale: number; shirt?: string }> = ({
  cx,
  baseY,
  scale,
  shirt = '#F97316',
}) => {
  const h = 36 * scale;
  return (
    <g>
      <ellipse cx={cx} cy={baseY} rx={6 * scale} ry={2.2 * scale} fill="#020617" opacity={0.42} />
      <line x1={cx - 2.6 * scale} y1={baseY} x2={cx - 1.5 * scale} y2={baseY - h * 0.44} stroke="#1E293B" strokeWidth={3.2 * scale} strokeLinecap="round" />
      <line x1={cx + 3 * scale} y1={baseY} x2={cx + 1.5 * scale} y2={baseY - h * 0.44} stroke="#0F172A" strokeWidth={3.2 * scale} strokeLinecap="round" />
      <rect x={cx - 5.2 * scale} y={baseY - h * 0.78} width={10.4 * scale} height={h * 0.38} rx={3 * scale} fill={shirt} />
      <circle cx={cx} cy={baseY - h * 0.9} r={4.2 * scale} fill="#FDE68A" stroke="#78350F" strokeWidth={0.6} />
    </g>
  );
};

/** Vẽ cảnh vật 3D bên đường theo từng chương */
const EnvironmentScenery: React.FC<{
  w: number;
  h: number;
  horizonY: number;
  env: HandbookEnv;
  land: string;
}> = ({ w, h, horizonY, env, land }) => {
  if (env === 'urban') {
    const blocks = [
      { x: 0.08, bw: 0.09, bh: 0.24, c: '#CBD5E1' },
      { x: 0.18, bw: 0.08, bh: 0.18, c: '#94A3B8' },
      { x: 0.27, bw: 0.07, bh: 0.12, c: '#CBD5E1' },
      { x: 0.65, bw: 0.07, bh: 0.13, c: '#94A3B8' },
      { x: 0.73, bw: 0.09, bh: 0.2, c: '#CBD5E1' },
      { x: 0.83, bw: 0.1, bh: 0.26, c: '#64748B' },
    ];
    return (
      <g>
        {blocks.map((b, i) => (
          <g key={i}>
            <rect x={w * b.x} y={horizonY - h * b.bh} width={w * b.bw} height={h * b.bh} fill={b.c} opacity={0.85} />
            <rect x={w * (b.x + 0.015)} y={horizonY - h * (b.bh - 0.03)} width={w * (b.bw - 0.03)} height={h * 0.025} fill="#FEF08A" opacity={0.4} />
            <rect x={w * (b.x + 0.015)} y={horizonY - h * (b.bh - 0.075)} width={w * (b.bw - 0.03)} height={h * 0.025} fill="#E0F2FE" opacity={0.4} />
          </g>
        ))}
      </g>
    );
  }
  if (env === 'mountain') {
    return (
      <g>
        <polygon points={`0,${horizonY} ${w * 0.16},${horizonY - h * 0.27} ${w * 0.36},${horizonY - h * 0.06} ${w * 0.45},${horizonY}`} fill="#14532D" />
        <polygon points={`${w * 0.56},${horizonY} ${w * 0.72},${horizonY - h * 0.22} ${w * 0.88},${horizonY - h * 0.29} ${w},${horizonY - h * 0.08} ${w},${horizonY}`} fill="#166534" />
        <polygon points={`${w * 0.28},${horizonY} ${w * 0.46},${horizonY - h * 0.14} ${w * 0.66},${horizonY}`} fill="#1E3A5F" opacity={0.45} />
      </g>
    );
  }
  if (env === 'highway') {
    return (
      <g>
        <rect x={w * 0.1} y={horizonY - h * 0.06} width={w * 0.8} height={h * 0.06} fill={land} opacity={0.55} />
        <line x1={w * 0.25} y1={horizonY} x2={w * 0.25} y2={horizonY - h * 0.16} stroke="#475569" strokeWidth={2.2} />
        <line x1={w * 0.75} y1={horizonY} x2={w * 0.75} y2={horizonY - h * 0.16} stroke="#475569" strokeWidth={2.2} />
        <rect x={w * 0.25} y={horizonY - h * 0.18} width={w * 0.5} height={h * 0.03} fill="#475569" />
        <rect x={w * 0.38} y={horizonY - h * 0.22} width={w * 0.24} height={h * 0.07} rx={2} fill="#047857" stroke="#F8FAFC" strokeWidth={1} />
      </g>
    );
  }
  // rural / national / accident
  return (
    <g>
      <polygon points={`0,${horizonY} ${w * 0.18},${horizonY - h * 0.09} ${w * 0.36},${horizonY - h * 0.02} ${w * 0.45},${horizonY}`} fill={land} opacity={0.7} />
      <polygon points={`${w * 0.58},${horizonY} ${w * 0.76},${horizonY - h * 0.08} ${w},${horizonY - h * 0.12} ${w},${horizonY}`} fill={land} opacity={0.7} />
      {[0.2, 0.31, 0.7, 0.82].map((tx, i) => (
        <g key={i}>
          <rect x={w * tx - 1.5} y={horizonY - h * 0.08} width={3} height={h * 0.08} fill="#78350F" />
          <circle cx={w * tx} cy={horizonY - h * 0.11} r={h * 0.045} fill={env === 'accident' ? '#64748B' : '#15803D'} />
        </g>
      ))}
    </g>
  );
};

/** Vẽ tác nhân nguy hiểm 3D chính trên đường POV */
const HazardScene: React.FC<{
  hazard: HandbookHazardType;
  side: HandbookVisualScene['hazardSide'];
  w: number;
  h: number;
  stabilized?: boolean;
}> = ({ hazard, side, w, h, stabilized }) => {
  const s = stabilized ? 0.62 : 1;
  const cx = side === 'left' ? w * 0.36 : side === 'right' ? w * 0.64 : w * 0.5;
  const baseY = h * (stabilized ? 0.48 : 0.61);

  switch (hazard) {
    case 'pedestrian':
    case 'child-ball':
      return (
        <g>
          <Pedestrian3D cx={cx} baseY={baseY} scale={s * 1.1} shirt={hazard === 'child-ball' ? '#EF4444' : '#F97316'} />
          {hazard === 'child-ball' && (
            <circle cx={cx + w * 0.08} cy={baseY - h * 0.015} r={5 * s} fill="#FACC15" stroke="#B45309" strokeWidth={0.8} />
          )}
          {!stabilized && (
            <polygon points={`${w * 0.24},${h * 0.63} ${w * 0.76},${h * 0.63} ${w * 0.7},${h * 0.56} ${w * 0.3},${h * 0.56}`} fill="#F8FAFC" opacity={0.28} />
          )}
        </g>
      );
    case 'motorbike-cut':
    case 'motorbike-parked':
    case 'bicycle':
      return (
        <g>
          <Vehicle3D cx={cx} baseY={baseY} scale={s * 1.2} kind="moto" color={hazard === 'bicycle' ? '#0EA5E9' : '#1D4ED8'} brake />
          {!stabilized && hazard === 'motorbike-cut' && (
            <path
              d={`M ${cx + (side === 'right' ? w * 0.07 : -w * 0.07)},${baseY - h * 0.08} Q ${w * 0.5},${baseY - h * 0.14} ${w * 0.5},${baseY - h * 0.05}`}
              fill="none"
              stroke="#EF4444"
              strokeWidth={2.2}
              strokeDasharray="4 3"
            />
          )}
        </g>
      );
    case 'bus-stop':
      return (
        <g>
          <Vehicle3D cx={w * 0.65} baseY={baseY} scale={s * 1.05} kind="bus" color="#0284C7" brake />
          <Pedestrian3D cx={w * 0.5} baseY={baseY + h * 0.02} scale={s * 0.85} shirt="#EAB308" />
        </g>
      );
    case 'truck-oncoming':
    case 'truck-blind':
    case 'wrong-way':
      return (
        <g>
          <Vehicle3D cx={cx} baseY={baseY} scale={s * 1.05} kind="truck" color={hazard === 'wrong-way' ? '#B91C1C' : '#EA580C'} headlights={hazard !== 'truck-blind'} />
        </g>
      );
    case 'car-open-door':
      return (
        <g>
          <Vehicle3D cx={w * 0.66} baseY={baseY} scale={s * 1.0} kind="sedan" color="#475569" />
          <polygon points={`${w * 0.58},${baseY - h * 0.08} ${w * 0.51},${baseY - h * 0.05} ${w * 0.51},${baseY - h * 0.13} ${w * 0.58},${baseY - h * 0.15}`} fill="#EF4444" stroke="#7F1D1D" strokeWidth={1} />
        </g>
      );
    case 'livestock':
      return (
        <g>
          {[0, 0.09].map((dx, i) => (
            <g key={i} transform={`translate(${cx + w * (dx - 0.04)}, ${baseY}) scale(${s})`}>
              <ellipse cx={0} cy={0} rx={14} ry={4} fill="#020617" opacity={0.35} />
              <ellipse cx={0} cy={-14} rx={13} ry={8} fill={i === 0 ? '#92400E' : '#F8FAFC'} stroke="#451A03" strokeWidth={0.8} />
              <line x1={-8} y1={-9} x2={-8} y2={0} stroke="#451A03" strokeWidth={2.5} />
              <line x1={8} y1={-9} x2={8} y2={0} stroke="#451A03" strokeWidth={2.5} />
              <circle cx={-12} cy={-18} r={5} fill={i === 0 ? '#92400E' : '#F8FAFC'} stroke="#451A03" strokeWidth={0.8} />
            </g>
          ))}
        </g>
      );
    case 'flood':
      return (
        <g>
          <polygon points={`${w * 0.08},${h * 0.68} ${w * 0.92},${h * 0.68} ${w * 0.72},${h * 0.44} ${w * 0.28},${h * 0.44}`} fill="#0284C7" opacity={0.58} />
          <line x1={w * 0.34} y1={h * 0.52} x2={w * 0.46} y2={h * 0.52} stroke="#BAE6FD" strokeWidth={1.5} />
          <line x1={w * 0.52} y1={h * 0.58} x2={w * 0.68} y2={h * 0.58} stroke="#BAE6FD" strokeWidth={1.5} />
          <Vehicle3D cx={w * 0.52} baseY={h * 0.56} scale={s * 0.75} kind="sedan" color="#64748B" />
        </g>
      );
    case 'pothole':
    case 'landslide':
    case 'fallen-cargo':
      return (
        <g>
          {hazard === 'pothole' ? (
            <ellipse cx={cx} cy={baseY - h * 0.02} rx={24 * s} ry={8 * s} fill="#020617" stroke="#64748B" strokeWidth={1.5} />
          ) : (
            <g>
              <polygon points={`${cx - 26 * s},${baseY} ${cx - 12 * s},${baseY - 18 * s} ${cx + 8 * s},${baseY - 22 * s} ${cx + 28 * s},${baseY}`} fill={hazard === 'landslide' ? '#78716C' : '#B45309'} stroke="#1C1917" strokeWidth={1} />
              <circle cx={cx + 18 * s} cy={baseY - 5 * s} r={7 * s} fill="#57534E" />
            </g>
          )}
        </g>
      );
    case 'barrier-work':
      return (
        <g>
          <rect x={cx - 32 * s} y={baseY - 20 * s} width={64 * s} height={11 * s} rx={2} fill="#F97316" stroke="#7C2D12" strokeWidth={1} />
          <line x1={cx - 22 * s} y1={baseY - 20 * s} x2={cx - 14 * s} y2={baseY - 9 * s} stroke="#F8FAFC" strokeWidth={3 * s} />
          <line x1={cx} y1={baseY - 20 * s} x2={cx + 8 * s} y2={baseY - 9 * s} stroke="#F8FAFC" strokeWidth={3 * s} />
          <line x1={cx + 22 * s} y1={baseY - 20 * s} x2={cx + 30 * s} y2={baseY - 9 * s} stroke="#F8FAFC" strokeWidth={3 * s} />
          <line x1={cx - 24 * s} y1={baseY - 9 * s} x2={cx - 24 * s} y2={baseY} stroke="#1E293B" strokeWidth={2.6} />
          <line x1={cx + 24 * s} y1={baseY - 9 * s} x2={cx + 24 * s} y2={baseY} stroke="#1E293B" strokeWidth={2.6} />
        </g>
      );
    case 'rail-crossing':
      return (
        <g>
          <line x1={w * 0.24} y1={baseY - 12 * s} x2={w * 0.76} y2={baseY - 12 * s} stroke="#DC2626" strokeWidth={4 * s} />
          <line x1={w * 0.24} y1={baseY - 12 * s} x2={w * 0.76} y2={baseY - 12 * s} stroke="#F8FAFC" strokeWidth={4 * s} strokeDasharray="8 8" />
          <line x1={w * 0.22} y1={baseY} x2={w * 0.22} y2={baseY - 34 * s} stroke="#1E293B" strokeWidth={3} />
          <circle cx={w * 0.22} cy={baseY - 34 * s} r={4} fill="#EF4444" />
        </g>
      );
    case 'glare-highbeam':
      return (
        <g>
          <Vehicle3D cx={w * 0.42} baseY={baseY} scale={s * 0.9} kind="sedan" color="#1E293B" headlights />
          <circle cx={w * 0.37} cy={baseY - 15 * s} r={22 * s} fill="#FEF9C3" opacity={0.48} />
          <circle cx={w * 0.47} cy={baseY - 15 * s} r={22 * s} fill="#FEF9C3" opacity={0.48} />
        </g>
      );
    case 'crash-scene':
    case 'stopped-lane':
    case 'tire-burst':
      return (
        <g>
          <Vehicle3D cx={cx} baseY={baseY} scale={s * 1.05} kind="sedan" color="#B91C1C" brake />
          {!stabilized && (
            <polygon points={`${cx},${baseY - 46 * s} ${cx - 10 * s},${baseY - 32 * s} ${cx + 10 * s},${baseY - 32 * s}`} fill="#FACC15" stroke="#B91C1C" strokeWidth={1.4} />
          )}
          {hazard === 'crash-scene' && (
            <Vehicle3D cx={cx + w * 0.14} baseY={baseY - h * 0.04} scale={s * 0.85} kind="sedan" color="#475569" brake />
          )}
        </g>
      );
    case 'red-light':
    case 'cross-traffic':
    case 'priority-vehicle':
      return (
        <g>
          <rect x={w * 0.66} y={h * 0.18} width={11} height={28} rx={3} fill="#0F172A" />
          <circle cx={w * 0.66 + 5.5} cy={h * 0.18 + 6} r={3.2} fill={hazard === 'red-light' ? '#EF4444' : '#450A0A'} />
          <circle cx={w * 0.66 + 5.5} cy={h * 0.18 + 14} r={3.2} fill="#78350F" />
          <circle cx={w * 0.66 + 5.5} cy={h * 0.18 + 22} r={3.2} fill={hazard !== 'red-light' ? '#22C55E' : '#052E16'} />
          <Vehicle3D
            cx={cx}
            baseY={baseY}
            scale={s * 0.96}
            kind={hazard === 'priority-vehicle' ? 'bus' : 'sedan'}
            color={hazard === 'priority-vehicle' ? '#F8FAFC' : '#0369A1'}
            brake={hazard === 'red-light'}
            headlights={hazard === 'priority-vehicle'}
          />
          {hazard === 'priority-vehicle' && (
            <rect x={cx - 8} y={baseY - 56 * s} width={16} height={5} rx={2} fill="#EF4444" />
          )}
        </g>
      );
    case 'fog-wall':
      return (
        <g>
          <Vehicle3D cx={w * 0.5} baseY={baseY} scale={s * 0.72} kind="sedan" color="#64748B" brake />
          <rect x={w * 0.12} y={h * 0.24} width={w * 0.76} height={h * 0.34} fill="#E2E8F0" opacity={0.55} />
        </g>
      );
    default:
      return (
        <g>
          <Vehicle3D cx={cx} baseY={baseY} scale={s * 1.0} kind="sedan" color="#DC2626" brake />
        </g>
      );
  }
};

/** Gương ngoài trái — nằm 100% ngoài trụ A trái */
const LeftMirror: React.FC<{ m: MirrorBox; clipId: string; alert?: boolean }> = ({ m, clipId, alert }) => (
  <g>
    <polygon points={ptsToSvg(m.sailPoly)} fill="#0F172A" />
    <polygon points={ptsToSvg(m.stalkPoly)} fill="#020617" />
    <polygon points={ptsToSvg(m.housingPoly)} fill="#0F2942" stroke={alert ? '#EF4444' : '#475569'} strokeWidth={alert ? 2 : 1.1} />
    <defs>
      <clipPath id={clipId}>
        <polygon points={ptsToSvg(m.glassPoly)} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${clipId})`}>
      <rect x={m.glassRect.x - 1} y={m.glassRect.y - 1} width={m.glassRect.w + 2} height={m.glassHorizonY - m.glassRect.y + 1} fill="#BAE6FD" />
      <rect x={m.glassRect.x - 1} y={m.glassHorizonY} width={m.glassRect.w + 2} height={m.glassRect.h} fill="#475569" />
      {alert && (
        <circle cx={m.glassRect.x + m.glassRect.w * 0.42} cy={m.glassHorizonY + m.glassRect.h * 0.14} r={Math.max(3, m.glassRect.w * 0.14)} fill="#EF4444" />
      )}
      <polygon points={ptsToSvg(m.egoFlankPoly)} fill="#E2E8F0" />
    </g>
  </g>
);

/** Gương ngoài phải — nằm 100% ngoài trụ A phải */
const RightMirror: React.FC<{ m: MirrorBox; clipId: string; alert?: boolean }> = ({ m, clipId, alert }) => (
  <g>
    <polygon points={ptsToSvg(m.sailPoly)} fill="#0F172A" />
    <polygon points={ptsToSvg(m.stalkPoly)} fill="#020617" />
    <polygon points={ptsToSvg(m.housingPoly)} fill="#0F2942" stroke={alert ? '#EF4444' : '#475569'} strokeWidth={alert ? 2 : 1.1} />
    <defs>
      <clipPath id={clipId}>
        <polygon points={ptsToSvg(m.glassPoly)} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${clipId})`}>
      <rect x={m.glassRect.x - 1} y={m.glassRect.y - 1} width={m.glassRect.w + 2} height={m.glassHorizonY - m.glassRect.y + 1} fill="#BAE6FD" />
      <rect x={m.glassRect.x - 1} y={m.glassHorizonY} width={m.glassRect.w + 2} height={m.glassRect.h} fill="#475569" />
      {alert && (
        <circle cx={m.glassRect.x + m.glassRect.w * 0.58} cy={m.glassHorizonY + m.glassRect.h * 0.14} r={Math.max(3, m.glassRect.w * 0.14)} fill="#EF4444" />
      )}
      <polygon points={ptsToSvg(m.egoFlankPoly)} fill="#E2E8F0" />
    </g>
  </g>
);

/** Khung 1 & Khung 4: POV 3D phối cảnh với ĐÚNG 3 GƯƠNG CHUẨN (0 ô vuông thừa) */
const PovFrame: React.FC<{
  visual: HandbookVisualScene;
  w: number;
  h: number;
  stabilized?: boolean;
}> = ({ visual, w, h, stabilized }) => {
  const uid = useId().replace(/:/g, '');
  const g = computePovLayout(0, 0, w, h, 0.36);
  const pal = envPalette(visual.env, visual.weather);
  const wheelAngle =
    stabilized
      ? 0
      : visual.wheel === 'slight-left'
        ? -14
        : visual.wheel === 'slight-right'
          ? 14
          : visual.wheel === 'left-turn'
            ? -32
            : visual.wheel === 'right-turn'
              ? 32
              : 0;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto block rounded-md bg-slate-900">
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBot} />
        </linearGradient>
        <clipPath id={`outer-${uid}`}>
          <rect x={0} y={0} width={w} height={h} rx={8} />
        </clipPath>
      </defs>
      <g clipPath={`url(#outer-${uid})`}>
        {/* LỚP 1: Trời + địa hình + mặt đường 3D phối cảnh */}
        <rect x={0} y={0} width={w} height={g.horizonY + 2} fill={`url(#sky-${uid})`} />
        <rect x={0} y={g.horizonY} width={w} height={h - g.horizonY} fill={pal.land} />
        <EnvironmentScenery w={w} h={h} horizonY={g.horizonY} env={visual.env} land={pal.land} />
        <polygon points={`0,${g.dashSideY} ${w * 0.34},${g.horizonY} ${w * 0.66},${g.horizonY} ${w},${g.dashSideY}`} fill={pal.shoulder} />
        <polygon points={ptsToSvg(g.roadSurface)} fill={pal.road} />
        {/* Vạch kẻ phối cảnh */}
        <line x1={g.leftLaneTop[0]} y1={g.leftLaneTop[1]} x2={g.leftLaneBot[0]} y2={g.leftLaneBot[1]} stroke={pal.lane} strokeWidth={2.1} />
        <line x1={g.rightLaneTop[0]} y1={g.rightLaneTop[1]} x2={g.rightLaneBot[0]} y2={g.rightLaneBot[1]} stroke={pal.lane} strokeWidth={2.1} />
        <line
          x1={g.centerLineTop[0]}
          y1={g.centerLineTop[1]}
          x2={g.centerLineBot[0]}
          y2={g.centerLineBot[1]}
          stroke={pal.center}
          strokeWidth={2.2}
          strokeDasharray="8 6"
        />

        {/* LỚP 2: Tác nhân tình huống 3D trên mặt đường */}
        <HazardScene hazard={visual.hazard} side={visual.hazardSide} w={w} h={h} stabilized={stabilized} />

        {/* Mưa chéo nhẹ nếu thời tiết mưa */}
        {visual.weather === 'rain' && (
          <g stroke="#CBD5E1" strokeWidth={0.9} opacity={0.48}>
            {[0.18, 0.28, 0.38, 0.5, 0.62, 0.74, 0.82].map((rx, i) => (
              <line key={i} x1={w * rx} y1={h * 0.14} x2={w * (rx - 0.05)} y2={h * 0.56} />
            ))}
          </g>
        )}

        {/* Khung an toàn / mũi tên ổn định */}
        {stabilized && (
          <path
            d={`M ${w * 0.5},${g.dashCenterY - 2} L ${w * 0.5},${h * 0.44}`}
            stroke="#10B981"
            strokeWidth={3}
            strokeDasharray="6 4"
            opacity={0.9}
          />
        )}

        {/* LỚP 3: Khung cabin chuẩn từ povCabinGeometry (KHÔNG vẽ thêm hình vuông thừa nào!) */}
        <polygon points={`0,0 ${w * 0.184},${h * 0.055} ${w * 0.125},${h * 0.678} 0,${h * 0.605}`} fill="#0F172A" opacity={0.12} />
        <polygon points={`${w},0 ${w * 0.816},${h * 0.055} ${w * 0.875},${h * 0.678} ${w},${h * 0.605}`} fill="#0F172A" opacity={0.12} />
        <polygon points={ptsToSvg(g.roofPoly)} fill="#475569" />
        <polygon points={ptsToSvg(g.leftVisor)} fill="#334155" />
        <polygon points={ptsToSvg(g.rightVisor)} fill="#334155" />
        <polygon points={ptsToSvg(g.leftAPillar)} fill="#1E293B" stroke="#0F172A" strokeWidth={0.8} />
        <polygon points={ptsToSvg(g.rightAPillar)} fill="#1E293B" stroke="#0F172A" strokeWidth={0.8} />

        {/* Gương chiếu hậu TRONG XE duy nhất treo giữa trần */}
        <polygon points={ptsToSvg(g.interiorMirrorStem)} fill="#0F172A" />
        <rect
          x={g.interiorMirrorHousing.x}
          y={g.interiorMirrorHousing.y}
          width={g.interiorMirrorHousing.w}
          height={g.interiorMirrorHousing.h}
          rx={g.interiorMirrorHousing.r}
          fill="#0F172A"
          stroke={visual.rearMirrorAlert ? '#EF4444' : '#475569'}
          strokeWidth={visual.rearMirrorAlert ? 1.8 : 0.8}
        />
        <rect
          x={g.interiorMirrorGlass.x}
          y={g.interiorMirrorGlass.y}
          width={g.interiorMirrorGlass.w}
          height={g.interiorMirrorGlass.h}
          rx={g.interiorMirrorGlass.r}
          fill="#94A3B8"
        />
        {visual.rearMirrorAlert && (
          <circle
            cx={g.interiorMirrorGlass.x + g.interiorMirrorGlass.w * 0.5}
            cy={g.interiorMirrorGlass.y + g.interiorMirrorGlass.h * 0.55}
            r={Math.max(2.4, g.interiorMirrorGlass.h * 0.28)}
            fill="#EF4444"
          />
        )}

        {/* Nắp capo + gạt mưa + táp-lô + tapi cửa */}
        <polygon points={ptsToSvg(g.hoodLip)} fill="#1E293B" opacity={0.92} />
        <line x1={g.wiperLeft[0][0]} y1={g.wiperLeft[0][1]} x2={g.wiperLeft[1][0]} y2={g.wiperLeft[1][1]} stroke="#020617" strokeWidth={1.8} strokeLinecap="round" />
        <line x1={g.wiperRight[0][0]} y1={g.wiperRight[0][1]} x2={g.wiperRight[1][0]} y2={g.wiperRight[1][1]} stroke="#020617" strokeWidth={1.8} strokeLinecap="round" />
        <polygon points={ptsToSvg(g.leftDoorPanel)} fill="#0F172A" />
        <polygon points={ptsToSvg(g.rightDoorPanel)} fill="#0F172A" />
        <polygon points={ptsToSvg(g.dashPoly)} fill="#0F172A" />
        <polyline points={ptsToSvg(g.dashTopEdge)} fill="none" stroke="#334155" strokeWidth={1.4} />
        <polygon points={ptsToSvg(g.clusterPoly)} fill="#020617" stroke="#334155" strokeWidth={0.8} />
        <circle cx={g.gaugeLeft.cx} cy={g.gaugeLeft.cy} r={g.gaugeLeft.r} fill="none" stroke="#38BDF8" strokeWidth={1.1} />
        <circle cx={g.gaugeRight.cx} cy={g.gaugeRight.cy} r={g.gaugeRight.r} fill="none" stroke="#34D399" strokeWidth={1.1} />
        <rect x={g.infotainmentRect.x} y={g.infotainmentRect.y} width={g.infotainmentRect.w} height={g.infotainmentRect.h} rx={g.infotainmentRect.r} fill="#020617" stroke="#475569" strokeWidth={0.8} />
        <rect x={g.acVentRect.x} y={g.acVentRect.y} width={g.acVentRect.w} height={g.acVentRect.h} rx={g.acVentRect.r} fill="#1E293B" />
        {g.acKnobXs.map((kx, i) => (
          <circle key={i} cx={kx} cy={g.acKnobY} r={g.acKnobR} fill="#64748B" />
        ))}
        <polygon points={ptsToSvg(g.consolePoly)} fill="#1E293B" />
        <polygon points={ptsToSvg(g.shifterBasePoly)} fill="#020617" />
        <polygon points={ptsToSvg(g.shifterBootPoly)} fill="#334155" />
        <line x1={g.shifterShaft[0][0]} y1={g.shifterShaft[0][1]} x2={g.shifterShaft[1][0]} y2={g.shifterShaft[1][1]} stroke="#CBD5E1" strokeWidth={2.2} />
        <circle cx={g.shifterKnob.cx} cy={g.shifterKnob.cy} r={g.shifterKnob.r} fill="#0F172A" stroke="#CBD5E1" strokeWidth={1} />

        {/* Vô lăng trái tròn 3 chấu */}
        <g transform={`rotate(${wheelAngle} ${g.wheel.cx} ${g.wheel.cy})`}>
          <circle cx={g.wheel.cx} cy={g.wheel.cy} r={g.wheel.r} fill="none" stroke="#1E293B" strokeWidth={g.wheel.rimW + 1.5} />
          <circle cx={g.wheel.cx} cy={g.wheel.cy} r={g.wheel.r} fill="none" stroke="#475569" strokeWidth={g.wheel.rimW} />
          <line x1={g.wheel.cx - g.wheel.r} y1={g.wheel.cy} x2={g.wheel.cx + g.wheel.r} y2={g.wheel.cy} stroke="#334155" strokeWidth={g.wheel.rimW * 0.72} />
          <line x1={g.wheel.cx} y1={g.wheel.cy} x2={g.wheel.cx} y2={g.wheel.cy + g.wheel.r} stroke="#334155" strokeWidth={g.wheel.rimW * 0.72} />
          <circle cx={g.wheel.cx} cy={g.wheel.cy} r={g.wheel.hubR} fill="#0F172A" stroke="#64748B" strokeWidth={0.9} />
        </g>

        {/* LỚP 4: ĐÚNG 2 gương chiếu hậu NGOÀI gắn mép ngoài 2 trụ A */}
        <LeftMirror m={g.leftMirror} clipId={`lm-${uid}`} alert={visual.leftMirrorAlert} />
        <RightMirror m={g.rightMirror} clipId={`rm-${uid}`} alert={visual.rightMirrorAlert} />

        {/* Huy hiệu tốc độ nhỏ trên góc trần */}
        <rect x={w - 58} y={6} width={52} height={16} rx={4} fill="#0F172A" opacity={0.82} />
        <text x={w - 32} y={17.5} textAnchor="middle" fill="#FACC15" fontSize={9.5} fontWeight={700} fontFamily="IBM Plex Mono, monospace">
          {visual.speedLabel}
        </text>
      </g>
    </svg>
  );
};

/** Khung 2: Bảng trực quan thao tác Côn – Phanh – Ga – Tay số – Vô lăng */
const ControlsFrame: React.FC<{ visual: HandbookVisualScene; w: number; h: number }> = ({ visual, w, h }) => {
  const clutchOn = visual.pedal === 'clutch-brake' || visual.pedal === 'clutch-bite';
  const brakeOn = visual.pedal === 'brake-firm' || visual.pedal === 'brake-tap' || visual.pedal === 'clutch-brake';
  const gasOn = visual.pedal === 'gas-light';
  const gearPos: Record<string, [number, number]> = {
    '1': [0, 0],
    '2': [0, 1],
    '3': [1, 0],
    '4': [1, 1],
    '5': [2, 0],
    R: [2, 1],
    N: [1, 0.5],
  };
  const gp = gearPos[visual.gear] ?? [1, 0.5];
  const wheelAngle =
    visual.wheel === 'slight-left'
      ? -18
      : visual.wheel === 'slight-right'
        ? 18
        : visual.wheel === 'left-turn'
          ? -48
          : visual.wheel === 'right-turn'
            ? 48
            : 0;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto block rounded-md bg-slate-50 border border-slate-200">
      {/* Vùng 1: 3 Bàn đạp (trái) */}
      <text x={w * 0.21} y={20} textAnchor="middle" fill="#0F2942" fontSize={10.5} fontWeight={700}>
        BÀN ĐẠP (C – P – G)
      </text>
      {[
        { label: 'CÔN', x: w * 0.06, on: clutchOn, col: '#0369A1', fill: '#E0F2FE' },
        { label: 'PHANH', x: w * 0.17, on: brakeOn, col: '#B91C1C', fill: '#FEE2E2' },
        { label: 'GA', x: w * 0.28, on: gasOn, col: '#047857', fill: '#D1FAE5' },
      ].map((p) => (
        <g key={p.label}>
          <rect
            x={p.x}
            y={p.on ? 42 : 34}
            width={w * 0.088}
            height={h * 0.44}
            rx={6}
            fill={p.on ? p.fill : '#E2E8F0'}
            stroke={p.on ? p.col : '#94A3B8'}
            strokeWidth={p.on ? 2.4 : 1.2}
          />
          <line x1={p.x + 6} y1={p.on ? 54 : 46} x2={p.x + w * 0.088 - 6} y2={p.on ? 54 : 46} stroke={p.on ? p.col : '#94A3B8'} strokeWidth={2} />
          <line x1={p.x + 6} y1={p.on ? 64 : 56} x2={p.x + w * 0.088 - 6} y2={p.on ? 64 : 56} stroke={p.on ? p.col : '#94A3B8'} strokeWidth={2} />
          <text x={p.x + w * 0.044} y={h * 0.72} textAnchor="middle" fill={p.on ? p.col : '#64748B'} fontSize={9.2} fontWeight={700}>
            {p.label}
          </text>
          {p.on && (
            <text x={p.x + w * 0.044} y={h * 0.82} textAnchor="middle" fill={p.col} fontSize={8.5} fontWeight={700}>
              ĐẠP
            </text>
          )}
        </g>
      ))}
      {visual.pedal === 'gas-off' && (
        <text x={w * 0.21} y={h * 0.91} textAnchor="middle" fill="#C2410C" fontSize={9} fontWeight={700}>
          NHẢ GA CHỦ ĐỘNG
        </text>
      )}

      <line x1={w * 0.4} y1={16} x2={w * 0.4} y2={h - 14} stroke="#CBD5E1" strokeDasharray="3 3" />

      {/* Vùng 2: Sơ đồ cần số H (giữa) */}
      <text x={w * 0.56} y={20} textAnchor="middle" fill="#0F2942" fontSize={10.5} fontWeight={700}>
        TAY SỐ: {visual.gear}
      </text>
      <g transform={`translate(${w * 0.45}, ${h * 0.22})`}>
        {[0, 1, 2].map((col) => (
          <line key={col} x1={col * w * 0.1} y1={0} x2={col * w * 0.1} y2={h * 0.46} stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
        ))}
        <line x1={0} y1={h * 0.23} x2={w * 0.2} y2={h * 0.23} stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
        <text x={0} y={-8} textAnchor="middle" fill="#475569" fontSize={9.5} fontWeight={700}>1</text>
        <text x={w * 0.1} y={-8} textAnchor="middle" fill="#475569" fontSize={9.5} fontWeight={700}>3</text>
        <text x={w * 0.2} y={-8} textAnchor="middle" fill="#475569" fontSize={9.5} fontWeight={700}>5</text>
        <text x={0} y={h * 0.46 + 15} textAnchor="middle" fill="#475569" fontSize={9.5} fontWeight={700}>2</text>
        <text x={w * 0.1} y={h * 0.46 + 15} textAnchor="middle" fill="#475569" fontSize={9.5} fontWeight={700}>4</text>
        <text x={w * 0.2} y={h * 0.46 + 15} textAnchor="middle" fill="#B91C1C" fontSize={9.5} fontWeight={700}>R</text>
        <circle cx={gp[0] * w * 0.1} cy={gp[1] * h * 0.46} r={10} fill="#0F2942" stroke="#FACC15" strokeWidth={2.2} />
        <text x={gp[0] * w * 0.1} y={gp[1] * h * 0.46 + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize={9.5} fontWeight={700}>
          {visual.gear}
        </text>
      </g>

      <line x1={w * 0.72} y1={16} x2={w * 0.72} y2={h - 14} stroke="#CBD5E1" strokeDasharray="3 3" />

      {/* Vùng 3: Vô lăng & xi-nhan (phải) */}
      <text x={w * 0.86} y={20} textAnchor="middle" fill="#0F2942" fontSize={10.5} fontWeight={700}>
        TAY LÁI
      </text>
      <g transform={`translate(${w * 0.86}, ${h * 0.48}) rotate(${wheelAngle})`}>
        <circle r={Math.min(w * 0.095, h * 0.24)} fill="none" stroke="#0F2942" strokeWidth={7} />
        <rect x={-3.5} y={-Math.min(w * 0.095, h * 0.24) - 4} width={7} height={8} rx={1.5} fill="#FACC15" />
        <line x1={-Math.min(w * 0.095, h * 0.24)} y1={0} x2={Math.min(w * 0.095, h * 0.24)} y2={0} stroke="#334155" strokeWidth={4.5} />
        <line x1={0} y1={0} x2={0} y2={Math.min(w * 0.095, h * 0.24)} stroke="#334155" strokeWidth={4.5} />
        <circle r={9} fill="#1E293B" />
      </g>
      <text x={w * 0.86} y={h * 0.86} textAnchor="middle" fill={visual.signal === 'hazard' ? '#B91C1C' : '#0369A1'} fontSize={9} fontWeight={700}>
        {visual.signal === 'left'
          ? '◄ XI-NHAN TRÁI'
          : visual.signal === 'right'
            ? 'XI-NHAN PHẢI ►'
            : visual.signal === 'hazard'
              ? '▲ ĐÈN CẢNH BÁO'
              : visual.signal === 'lights'
                ? 'ĐÈN CỐT'
                : 'GIỮ LÁI 9–3'}
      </text>
    </svg>
  );
};

/** Khung 3: Sơ đồ quỹ đạo Top-down 3D phối cảnh với vùng nguy hiểm & mũi tên đường an toàn */
const TrajectoryFrame: React.FC<{ visual: HandbookVisualScene; w: number; h: number }> = ({ visual, w, h }) => {
  const carX = w * 0.5;
  const carY = h * 0.72;
  const hazX = visual.hazardSide === 'left' ? w * 0.34 : visual.hazardSide === 'right' ? w * 0.66 : w * 0.5;
  const hazY = h * 0.28;

  const arrowPath = (() => {
    switch (visual.trajectory) {
      case 'slight-left':
      case 'merge-left':
        return `M ${carX},${carY - 22} Q ${w * 0.48},${h * 0.5} ${w * 0.36},${h * 0.14}`;
      case 'slight-right':
      case 'merge-right':
      case 'pull-over':
        return `M ${carX},${carY - 22} Q ${w * 0.52},${h * 0.5} ${w * 0.68},${h * 0.16}`;
      case 'stop-line':
        return `M ${carX},${carY - 22} L ${carX},${h * 0.48}`;
      default:
        return `M ${carX},${carY - 22} L ${carX},${h * 0.16}`;
    }
  })();

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto block rounded-md bg-slate-200">
      {/* Nền lề + mặt đường 3D */}
      <rect x={0} y={0} width={w} height={h} fill={visual.env === 'urban' ? '#CBD5E1' : '#DCFCE7'} />
      <rect x={w * 0.18} y={0} width={w * 0.64} height={h} fill="#334155" />
      <line x1={w * 0.21} y1={0} x2={w * 0.21} y2={h} stroke="#F8FAFC" strokeWidth={2.5} />
      <line x1={w * 0.79} y1={0} x2={w * 0.79} y2={h} stroke="#F8FAFC" strokeWidth={2.5} />
      <line x1={w * 0.5} y1={0} x2={w * 0.5} y2={h} stroke="#FACC15" strokeWidth={2.2} strokeDasharray="10 8" />

      {/* Vùng nguy hiểm */}
      <ellipse cx={hazX} cy={hazY} rx={w * 0.14} ry={h * 0.16} fill="#EF4444" opacity={0.28} stroke="#B91C1C" strokeWidth={1.8} strokeDasharray="5 4" />
      <text x={hazX} y={hazY + 3} textAnchor="middle" fill="#FEF2F2" fontSize={9.5} fontWeight={700}>
        VÙNG RỦI RO
      </text>

      {/* Đường dừng / khoảng cách an toàn */}
      {visual.trajectory === 'stop-line' && (
        <line x1={w * 0.22} y1={h * 0.46} x2={w * 0.78} y2={h * 0.46} stroke="#FACC15" strokeWidth={4} />
      )}

      {/* Quỹ đạo xử lý an toàn */}
      <path d={arrowPath} fill="none" stroke="#10B981" strokeWidth={4.5} strokeLinecap="round" strokeDasharray="8 5" />
      <circle cx={carX} cy={carY - 22} r={4} fill="#10B981" />

      {/* Xe mình (đổ bóng 3D nổi khối) */}
      <rect x={carX - 15} y={carY - 24} width={34} height={52} rx={7} fill="#020617" opacity={0.35} />
      <rect x={carX - 17} y={carY - 26} width={34} height={52} rx={7} fill="#0369A1" stroke="#F8FAFC" strokeWidth={1.5} />
      <rect x={carX - 13} y={carY - 14} width={26} height={10} rx={2} fill="#BAE6FD" />
      <rect x={carX - 12} y={carY + 12} width={24} height={8} rx={2} fill="#BAE6FD" opacity={0.7} />
      <text x={carX} y={carY + 6} textAnchor="middle" fill="#FFFFFF" fontSize={8.5} fontWeight={700}>
        XE MÌNH
      </text>
    </svg>
  );
};

export const Handbook3DVisual: React.FC<Props> = ({ visual, mode, aspect = '4:3', className }) => {
  const { w, h } = ASPECT_DIM[aspect];
  return (
    <div className={className}>
      {mode === 'pov-detect' && <PovFrame visual={visual} w={w} h={h} />}
      {mode === 'controls' && <ControlsFrame visual={visual} w={w} h={h} />}
      {mode === 'trajectory' && <TrajectoryFrame visual={visual} w={w} h={h} />}
      {mode === 'stabilize' && <PovFrame visual={visual} w={w} h={h} stabilized />}
    </div>
  );
};
