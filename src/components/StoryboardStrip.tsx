import React, { useState } from 'react';
import type { StoryboardFrame, StoryboardLessonSpec, StoryboardTone } from '../types/storyboard';
import { StoryboardSpriteFallback } from './StoryboardSpriteFallback';

const TONE_BORDER: Record<StoryboardTone, string> = {
  action: 'border-slate-200 hover:border-[#0369A1]',
  safe: 'border-[#A7F3D0] hover:border-[#047857]',
  danger: 'border-[#FECACA] hover:border-[#B91C1C]',
  caution: 'border-[#FED7AA] hover:border-[#D95F02]',
};

const TONE_NUM: Record<StoryboardTone, string> = {
  action: 'bg-[#0F2942] text-white',
  safe: 'bg-[#047857] text-white',
  danger: 'bg-[#B91C1C] text-white',
  caution: 'bg-[#C2410C] text-white',
};

const TONE_ROLE: Record<StoryboardTone, string> = {
  action: 'text-[#0369A1]',
  safe: 'text-[#047857]',
  danger: 'text-[#B91C1C]',
  caution: 'text-[#C2410C]',
};

const StoryboardCard: React.FC<{ frame: StoryboardFrame; index: number }> = ({ frame, index }) => {
  const [failed, setFailed] = useState(false);
  const tone: StoryboardTone = frame.tone ?? 'action';
  const src = `/sprites/${frame.spriteId}.svg`;

  return (
    <div
      className={`rounded-lg border bg-white p-2 flex flex-col gap-1.5 transition-colors ${TONE_BORDER[tone]}`}
    >
      {/* Dòng định danh cực gọn: số bước + nhóm thao tác */}
      <div className="flex items-center justify-between gap-1">
        <span
          className={`w-5 h-5 rounded text-[11px] font-mono font-bold flex items-center justify-center shrink-0 tabular-nums ${TONE_NUM[tone]}`}
        >
          {index + 1}
        </span>
        <span className={`text-[10.5px] font-semibold truncate ${TONE_ROLE[tone]}`}>
          {frame.role}
        </span>
      </div>

      {/* Khung hình hành động chuẩn 4:3 — ưu tiên load asset tĩnh, tự fallback SVG nếu thiếu */}
      <div className="w-full aspect-[4/3] rounded bg-[#F8FAFC] overflow-hidden flex items-center justify-center">
        {failed ? (
          <StoryboardSpriteFallback
            spriteId={frame.spriteId}
            role={frame.role}
            label={frame.label}
          />
        ) : (
          <img
            src={src}
            alt={`${frame.role}: ${frame.label}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain"
          />
        )}
      </div>

      {/* Nhãn ngắn 2–4 từ ở dưới — tuyệt đối không nhét câu giải thích dài */}
      <div className="text-[12px] font-bold text-[#0F2942] leading-snug text-center min-h-[2rem] flex items-center justify-center px-0.5">
        {frame.label}
      </div>
    </div>
  );
};

export const StoryboardStrip: React.FC<{ spec: StoryboardLessonSpec }> = ({ spec }) => {
  const count = spec.frames.length;
  const gridCols =
    count <= 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : count === 5
        ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';

  return (
    <figure className="my-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
        <span className="text-sm font-semibold text-[#0F2942]">
          Storyboard thao tác · {count} khung hành động
        </span>
        <span className="text-xs text-slate-500">
          Chi tiết xem mục Cách làm bên dưới
        </span>
      </div>
      <div className="p-3 bg-[#F8FAFC]">
        <div className={`grid gap-2.5 ${gridCols}`}>
          {spec.frames.map((frame, i) => (
            <StoryboardCard key={`${spec.lessonId}-${i}-${frame.spriteId}`} frame={frame} index={i} />
          ))}
        </div>
      </div>
      {spec.note && (
        <figcaption className="px-4 py-2 text-xs text-slate-600 border-t border-slate-200 bg-white">
          {spec.note}
        </figcaption>
      )}
    </figure>
  );
};
