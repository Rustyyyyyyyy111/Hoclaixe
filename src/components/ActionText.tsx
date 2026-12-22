import React from 'react';
import { ACTION_KEYWORDS } from '../types/manual';

const escaped = ACTION_KEYWORDS.map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
const KEYWORD_REGEX = new RegExp(`(${escaped})`, 'g');

/**
 * In đậm rõ ràng các từ khóa thao tác thực hành (ĐẠP CÔN, NHẢ CÔN, VÀO SỐ, NHÌN GƯƠNG, HỦY VƯỢT...).
 */
export const ActionText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const parts = text.split(KEYWORD_REGEX);
  return (
    <span className={className}>
      {parts.map((part, idx) =>
        ACTION_KEYWORDS.includes(part) ? (
          <strong key={idx} className="font-bold text-[#0F2942]">
            {part}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </span>
  );
};
