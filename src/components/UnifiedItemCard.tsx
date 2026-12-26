import React from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Maximize2 } from 'lucide-react';
import { TEXTBOOK_IMAGES, type TextbookImageKey } from '../data/assets';
import {
  getHandbookScenarioSource,
  getMasteryVisualById,
  getRealWorldScenarioSource,
} from '../data/unifiedCurriculum';
import type { ViosCalibrationResult } from '../data/viosGeometry';
import type { ManualDiagramId } from '../types/manual';
import type { UnifiedItem } from '../types/unifiedCurriculum';
import { ManualDiagram } from './ManualDiagram';
import { MasteryKVisual } from './MasteryKVisual';
import { Handbook3DVisual, type HandbookFrameMode } from './Handbook3DVisual';
import { UNIFIED_CHAPTERS_META } from '../data/unifiedChaptersMeta';

interface UnifiedItemCardProps {
  item: UnifiedItem;
  isCompleted: boolean;
  onToggleComplete: (newCode: string) => void;
  expanded: boolean;
  onToggleExpand: () => void;
  calibration?: ViosCalibrationResult;
  onZoomImage?: (src: string, caption: string) => void;
  onJumpChapter?: (chapterNumber: number) => void;
}

const ROLE_TEXT = {
  guide: 'Hướng dẫn',
  exercise: 'Bài tập',
  situation: 'Tình huống',
} as const;

const FRAME_MODES: HandbookFrameMode[] = ['pov-detect', 'controls', 'trajectory', 'stabilize'];

export const UnifiedItemCard: React.FC<UnifiedItemCardProps> = ({
  item,
  isCompleted,
  onToggleComplete,
  expanded,
  onToggleExpand,
  calibration,
  onZoomImage,
  onJumpChapter,
}) => {
  const handbook = item.handbookCode ? getHandbookScenarioSource(item.handbookCode) : undefined;
  const realWorld = item.realWorldId ? getRealWorldScenarioSource(item.realWorldId) : undefined;

  return (
    <article
      id={`item-${item.newCode}`}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden scroll-mt-24 transition-colors"
    >
      {/* Dòng tiêu đề gọn — CHỈ hiển thị số mục mới, KHÔNG in mã cũ */}
      <div className="px-4 py-3.5 sm:px-5 flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={onToggleExpand}
          className="flex-1 text-left min-w-0 cursor-pointer group"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
            <span className="font-mono font-semibold text-[#0F2942] tabular-nums">
              {item.newCode}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0369A1]">{ROLE_TEXT[item.role]}</span>
            {item.isAdvanced && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#B84E00]">Kỹ thuật nâng cao</span>
              </>
            )}
            {item.isNewDeepLesson && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#047857]">Bổ sung mới</span>
              </>
            )}
            {item.topicTag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate max-w-[260px]">{item.topicTag}</span>
              </>
            )}
          </div>
          <h3 className="mt-1 text-base sm:text-[17px] font-semibold text-[#0F2942] group-hover:text-[#0369A1] transition-colors leading-snug">
            {item.title}
          </h3>
          {!expanded && (
            <p className="mt-1 text-sm text-slate-600 line-clamp-2 leading-relaxed">
              {item.summary}
            </p>
          )}
        </button>

        <div className="flex items-center gap-2 shrink-0 pt-0.5">
          <button
            type="button"
            onClick={() => onToggleComplete(item.newCode)}
            title={isCompleted ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã nắm'}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-[#ECFDF5] text-[#047857]'
                : 'bg-slate-100 text-slate-600 hover:text-[#0F2942]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isCompleted ? 'Đã nắm' : 'Đánh dấu'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleExpand}
            aria-label={expanded ? 'Thu gọn' : 'Mở rộng'}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Nội dung chi tiết */}
      {expanded && (
        <div className="px-4 pb-5 pt-2 sm:px-5 border-t border-slate-100 space-y-5">
          {/* Tình huống / Mở bài */}
          <p className="prose-book text-[15.5px] leading-relaxed text-slate-700 max-w-3xl">
            {item.summary}
          </p>

          {/* Hình ảnh gốc được bảo toàn 100% đặt ngay cạnh nội dung */}
          {item.manualImageIds && item.manualImageIds.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.manualImageIds.map((imgKey) => {
                const src = TEXTBOOK_IMAGES[imgKey as TextbookImageKey];
                if (!src) return null;
                return (
                  <figure
                    key={imgKey}
                    className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50"
                  >
                    <div className="relative group">
                      <img
                        src={src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-48 sm:h-52 object-cover"
                      />
                      {onZoomImage && (
                        <button
                          type="button"
                          onClick={() => onZoomImage(src, item.title)}
                          aria-label="Phóng to hình"
                          className="absolute bottom-2 right-2 px-2.5 py-1 rounded-md bg-slate-900/75 text-white text-xs font-medium flex items-center gap-1 opacity-90 hover:opacity-100 cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3" />
                          Xem lớn
                        </button>
                      )}
                    </div>
                  </figure>
                );
              })}
            </div>
          )}

          {/* Sơ đồ kỹ thuật bài gốc */}
          {item.manualDiagramId && (
            <div className="rounded-lg border border-slate-200 bg-white p-2 overflow-x-auto">
              <ManualDiagram id={item.manualDiagramId as ManualDiagramId} />
            </div>
          )}

          {/* Hình minh họa 3D từ chuyên đề K1–K6 (giữ nguyên toàn bộ 109 khung hình) */}
          {item.masteryVisualIds && item.masteryVisualIds.length > 0 && (
            <div
              className={`grid gap-3 ${
                item.masteryVisualIds.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {item.masteryVisualIds.map((vid) => {
                const spec = getMasteryVisualById(vid);
                if (!spec) return null;
                return (
                  <div
                    key={vid}
                    className="rounded-lg border border-slate-200 bg-white overflow-hidden"
                  >
                    <MasteryKVisual spec={spec} calibration={calibration} />
                  </div>
                );
              })}
            </div>
          )}

          {/* 4 khung hình 3D tình huống giao thông (từ kho 120 tình huống) */}
          {handbook && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FRAME_MODES.map((mode, idx) => (
                <figure
                  key={mode}
                  className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden"
                >
                  <div className="p-2 bg-white">
                    <Handbook3DVisual visual={handbook.visual} mode={mode} aspect="16:9" />
                  </div>
                  <figcaption className="px-3 py-1.5 border-t border-slate-100 text-xs text-slate-600">
                    <span className="font-semibold text-[#0F2942] tabular-nums">Bước {idx + 1}. </span>
                    {handbook.frameLabels[idx]}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Dữ liệu quan sát & phối hợp tay chân */}
          {(item.lookAt || item.handsFeet || item.rightSigns) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              {item.lookAt && (
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <p className="text-xs font-semibold text-[#0369A1]">Quan sát & nhận diện</p>
                  <p className="mt-1 text-slate-700 leading-relaxed">{item.lookAt}</p>
                </div>
              )}
              {item.handsFeet && (
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <p className="text-xs font-semibold text-[#0F2942]">Thao tác tay chân</p>
                  <p className="mt-1 text-slate-700 leading-relaxed">{item.handsFeet}</p>
                </div>
              )}
              {item.rightSigns && (
                <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5]/60 p-3.5">
                  <p className="text-xs font-semibold text-[#047857]">Dấu hiệu làm đúng</p>
                  <p className="mt-1 text-slate-700 leading-relaxed">{item.rightSigns}</p>
                </div>
              )}
            </div>
          )}

          {/* Bảng 9 câu hỏi đánh lái vào cua (nếu có) */}
          {item.corner9 && item.corner9.length > 0 && (
            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-[#0F2942]">
                9 câu hỏi thao tác vào cua
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {item.corner9.map((row) => (
                      <tr key={row.label}>
                        <td className="py-2 px-3.5 font-medium text-[#0F2942] whitespace-nowrap align-top w-48 bg-slate-50/50">
                          {row.label}
                        </td>
                        <td className="py-2 px-3.5 text-slate-700 leading-relaxed">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Cách làm từng bước */}
          {item.steps.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#0F2942] mb-2">Cách làm từng bước</p>
              <ol className="space-y-2">
                {item.steps.map((step, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <span className="font-mono text-xs font-semibold text-[#0369A1] bg-[#F0F9FF] w-6 h-6 rounded-md flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Các khối bổ sung (lý do, lưu ý địa hình, dấu hiệu sớm) */}
          {item.extraBlocks && item.extraBlocks.length > 0 && (
            <div className="space-y-2.5">
              {item.extraBlocks.map((b, idx) => {
                const style =
                  b.tone === 'danger'
                    ? 'border-red-200 bg-[#FEF2F2]/70 text-[#7F1D1D]'
                    : b.tone === 'safety'
                    ? 'border-orange-200 bg-[#FFF7ED]/70 text-[#9A3412]'
                    : b.tone === 'guide'
                    ? 'border-sky-200 bg-[#F0F9FF]/70 text-[#0C4A6E]'
                    : 'border-slate-200 bg-slate-50 text-slate-700';
                return (
                  <div key={idx} className={`rounded-lg border p-3.5 text-sm leading-relaxed ${style}`}>
                    <p className="text-xs font-semibold mb-1">{b.label}</p>
                    <p>{b.text}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bảng tham khảo gốc nếu có */}
          {item.referenceTable && (
            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200">
                <p className="text-xs font-semibold text-[#0F2942]">{item.referenceTable.title}</p>
                {item.referenceTable.note && (
                  <p className="text-xs text-slate-500 mt-0.5">{item.referenceTable.note}</p>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50/70">
                    <tr className="border-b border-slate-200">
                      {item.referenceTable.headers.map((h) => (
                        <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-[#0F2942]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {item.referenceTable.rows.map((r, ri) => (
                      <tr key={ri}>
                        {r.map((cell, ci) => (
                          <td key={ci} className="px-3 py-2 text-slate-700 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Lỗi hay gặp & cách sửa nhanh */}
          {(item.commonMistake || item.quickFix) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {item.commonMistake && (
                <div className="rounded-lg border border-red-200 bg-[#FEF2F2]/60 p-3.5">
                  <p className="text-xs font-semibold text-[#B91C1C]">Lỗi hay gặp</p>
                  <p className="mt-1 text-slate-700 leading-relaxed">{item.commonMistake}</p>
                </div>
              )}
              {item.quickFix && (
                <div className="rounded-lg border border-emerald-200 bg-[#ECFDF5]/60 p-3.5">
                  <p className="text-xs font-semibold text-[#047857]">Cách sửa nhanh</p>
                  <p className="mt-1 text-slate-700 leading-relaxed">{item.quickFix}</p>
                </div>
              )}
            </div>
          )}

          {/* Mẹo giáo viên / tài xế lâu năm */}
          {item.tips.length > 0 && (
            <div className="rounded-lg border border-sky-200 bg-[#F0F9FF]/60 p-3.5 text-sm">
              <p className="text-xs font-semibold text-[#0369A1]">Mẹo nhớ nhanh</p>
              <ul className="mt-1.5 space-y-1 text-slate-700 leading-relaxed">
                {item.tips.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Các biến thể / tình huống con đã hợp nhất (chỉ hiện nội dung kỹ thuật, không in mã cũ) */}
          {item.variants && item.variants.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-sm">
              <p className="text-xs font-semibold text-[#0F2942]">
                Các biến thể & tình huống con cần phân biệt rõ
              </p>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {item.variants.map((v, idx) => (
                  <li key={idx}>
                    <strong className="text-[#0F2942]">{v.label}:</strong> {v.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tình huống thực tế — checklist ngắn */}
          {realWorld && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#0F2942]">Kiểm tra nhanh trước khi vào tình huống</p>
              <p>Tốc độ: {realWorld.checklist.speed}</p>
              <p>Số phù hợp: {realWorld.checklist.gear}</p>
              <p>Vị trí chân: {realWorld.checklist.footPosition}</p>
              <p>Tín hiệu: {realWorld.checklist.signal}</p>
            </div>
          )}

          {/* Ghi chú an toàn / pháp lý / tham chiếu chương phụ */}
          {(item.practiceNote || item.safetyNote || item.legalNote || (item.secondaryChapters && item.secondaryChapters.length > 0)) && (
            <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1.5 leading-relaxed">
              {item.practiceNote && <p><strong className="text-[#0F2942]">Gợi ý tập luyện:</strong> {item.practiceNote}</p>}
              {item.safetyNote && <p className="text-[#B84E00]"><strong>Lưu ý an toàn:</strong> {item.safetyNote}</p>}
              {item.legalNote && <p><strong className="text-[#075985]">Căn cứ pháp lý:</strong> {item.legalNote}</p>}
              {item.secondaryChapters && item.secondaryChapters.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5">
                  <span className="text-slate-500">Liên quan thêm:</span>
                  {item.secondaryChapters.map((chNum) => (
                    <button
                      key={chNum}
                      type="button"
                      onClick={() => onJumpChapter?.(chNum)}
                      className="text-[#0369A1] font-medium hover:underline cursor-pointer"
                    >
                      Chương {chNum} ({UNIFIED_CHAPTERS_META[chNum].shortTitle})
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};
