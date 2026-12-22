import React from 'react';
import {
  ArrowRight,
  Compass,
  Eye,
  Gauge,
  Hand,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import type { SpriteId, StoryboardRole } from '../types/storyboard';

/**
 * Fallback vector SVG gọn nhẹ nếu 1 file sprite tĩnh bị thiếu hoặc lỗi tải.
 * Trình duyệt bình thường luôn ưu tiên load asset tĩnh `/sprites/<spriteId>.svg`.
 */
export const StoryboardSpriteFallback: React.FC<{
  spriteId: SpriteId;
  role: StoryboardRole;
  label: string;
}> = ({ spriteId, role, label }) => {
  const iconClass = 'w-8 h-8 text-[#0F2942]';
  const Icon =
    role === 'Chân trái' || role === 'Chân phải'
      ? Gauge
      : role === 'Cần số'
        ? ArrowRight
        : role === 'Tay lái'
          ? Compass
          : role === 'Quan sát'
            ? Eye
            : role === 'Đường đi'
              ? Navigation
              : role === 'Kiểm tra'
                ? ShieldCheck
                : Hand;

  return (
    <div
      data-fallback-sprite={spriteId}
      className="w-full aspect-[4/3] rounded-md bg-slate-100 border border-dashed border-slate-300 flex flex-col items-center justify-center gap-1 p-2 text-center"
    >
      <Icon className={iconClass} />
      <span className="text-[10px] font-medium text-slate-600 leading-tight">{label}</span>
    </div>
  );
};
