import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SOURCE_KIND_LABEL, findUnifiedByLegacyId } from '../data/unifiedCurriculum';
import type { UnifiedChapterNumber } from '../types/unifiedCurriculum';

interface UnifiedLegacyModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToItem: (chapterNumber: UnifiedChapterNumber, newCode: string) => void;
}

const SAMPLE_IDS = ['a-03', 'b-10', 'c-03', '045', '081', 'K1.04', 'K5.02', 'rw-uturn-median'];

export const UnifiedLegacyModal: React.FC<UnifiedLegacyModalProps> = ({
  open,
  onClose,
  onJumpToItem,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => findUnifiedByLegacyId(query).slice(0, 60), [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tra cứu mã cũ"
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#0F2942]">Tra cứu theo mã cũ</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Nhập mã cũ (A–H, tình huống thực tế, 001–120 hoặc K1–K6) để mở đúng vị trí mới trong 9 chương.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-100 space-y-2.5 bg-slate-50/60">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ví dụ: a-04, 081, K5.02, rw-uturn-median hoặc tên bài..."
              autoFocus
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-[#0F2942] focus:outline-none focus:border-[#0369A1]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 mr-1">Thử nhanh:</span>
            {SAMPLE_IDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-[#0F2942] hover:border-[#0369A1] hover:text-[#0369A1] cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 custom-scroll">
          {results.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-slate-500">
              Không tìm thấy mục nào khớp với “{query}”.
            </div>
          ) : (
            results.map((r) => (
              <button
                key={`${r.sourceKind}:${r.legacyId}`}
                type="button"
                onClick={() => {
                  onJumpToItem(r.chapterNumber, r.newCode);
                  onClose();
                }}
                className="w-full px-5 py-3 text-left hover:bg-slate-50 flex items-center justify-between gap-4 cursor-pointer transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#0369A1]">{r.legacyId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{SOURCE_KIND_LABEL[r.sourceKind]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-[#0F2942] tabular-nums">
                      Mục {r.newCode} (Chương {r.chapterNumber})
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#0F2942] mt-0.5 truncate">{r.title}</p>
                  {(r.reason.startsWith('Đã hợp nhất') || r.reason.startsWith('Đã loại bỏ trùng')) && (
                    <p className="text-xs text-[#B84E00] mt-0.5 line-clamp-1">{r.reason}</p>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
