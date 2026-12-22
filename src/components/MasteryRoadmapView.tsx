import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { Chapter, LearningLevel } from '../types/textbook';
import { LEARNING_LEVELS_8 } from '../data/masteryFramework';

interface MasteryRoadmapViewProps {
  chapters: Chapter[];
  completedLevelNumbers: number[];
  completedLessonIds: string[];
  onToggleLevel: (levelNum: number) => void;
  onOpenChapter: (chapterId: string) => void;
  onResetAll: () => void;
}

export const MasteryRoadmapView: React.FC<MasteryRoadmapViewProps> = ({
  chapters,
  completedLevelNumbers,
  completedLessonIds,
  onToggleLevel,
  onOpenChapter,
  onResetAll,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const chapterMap = new Map(chapters.map((c) => [c.id, c]));

  const completedCount = completedLevelNumbers.length;
  const percent = Math.round((completedCount / LEARNING_LEVELS_8.length) * 100);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs text-slate-500 mb-1">Phần J · Lộ trình làm mới · Tiến độ lưu mới hoàn toàn</p>
          <h1 className="text-3xl font-bold text-navy-900">Lộ trình thực hành 8 cấp từ người mới đến lái độc lập</h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Không chạy theo số giờ hay số lần tập suông. Mỗi cấp chỉ hoàn thành khi bạn nắm vững kiến thức, luyện tập đạt tiêu chí an toàn và đủ điều kiện chuyển sang cấp kế tiếp.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs text-slate-500">Tiến độ 8 cấp</div>
            <div className="text-xl font-bold font-mono text-navy-900 tabular-nums">
              {completedCount}/{LEARNING_LEVELS_8.length} cấp ({percent}%)
            </div>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-300 bg-white rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đặt lại tiến độ
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3 py-2 text-xs font-semibold text-white bg-safety-600 hover:bg-safety-700 rounded cursor-pointer whitespace-nowrap shrink-0"
              >
                Xóa & làm mới
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-medium text-slate-600 border border-slate-300 bg-white rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Thanh tiến độ tổng */}
      <div className="bg-white border border-slate-200 rounded-md p-5">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
          <span>Mức độ sẵn sàng xuyên suốt Cấp 1 → Cấp 8</span>
          <span className="font-mono tabular-nums">{percent}% hoàn thành</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded overflow-hidden">
          <div
            className="h-full bg-navy-900 transition-all duration-200"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Danh sách 8 cấp */}
      <div className="space-y-4">
        {LEARNING_LEVELS_8.map((lvl: LearningLevel) => {
          const isDone = completedLevelNumbers.includes(lvl.level);
          const linkedChapters = lvl.linkedChapterIds
            .map((id) => chapterMap.get(id))
            .filter((c): c is Chapter => Boolean(c));
          const totalLessonsInLevel = linkedChapters.reduce((sum, c) => sum + c.lessons.length, 0);
          const doneLessonsInLevel = linkedChapters.reduce(
            (sum, c) => sum + c.lessons.filter((l) => completedLessonIds.includes(l.id)).length,
            0
          );

          return (
            <article
              key={lvl.level}
              className={`bg-white border rounded-md overflow-hidden transition-colors ${
                isDone ? 'border-pass-600/50' : 'border-slate-200'
              }`}
            >
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-navy-900">{lvl.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Đã học {doneLessonsInLevel}/{totalLessonsInLevel} bài liên kết
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lvl.availableInBatch === 1
                        ? 'Đã đủ nội dung chuyên sâu'
                        : `Có bài nền tảng · mở rộng thêm ở Đợt ${lvl.availableInBatch}`}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-navy-900 mt-0.5">{lvl.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleLevel(lvl.level)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded border cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    isDone
                      ? 'bg-pass-50 border-pass-600 text-pass-700'
                      : 'bg-white border-slate-300 text-navy-900 hover:bg-navy-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isDone ? 'Đã đạt cấp này' : 'Đánh dấu đạt cấp'}
                </button>
              </div>

              <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5 text-sm">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-navy-900 mb-1">Mục tiêu</h3>
                    <p className="text-slate-700 leading-relaxed">{lvl.goal}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-navy-900 mb-1">Kiến thức cần học</h3>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs leading-relaxed">
                      {lvl.knowledgeFocus.map((k, i) => (
                        <li key={i}>{k}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-navy-900 mb-1">Bài tập thực hành ({lvl.recommendedReps})</h3>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs leading-relaxed">
                      {lvl.exercises.map((e, i) => (
                        <li key={i}>{e}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-pass-700 mb-1">Tiêu chí đạt</h3>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs leading-relaxed">
                      {lvl.passCriteria.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-safety-700 mb-1">Lỗi thường gặp cần tránh</h3>
                    <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs leading-relaxed">
                      {lvl.commonMistakes.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3 bg-navy-50 border border-slate-200 rounded text-xs text-navy-900">
                    <span className="font-bold">Điều kiện chuyển cấp: </span>
                    {lvl.unlockCondition}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500 mr-1">Chương liên kết:</span>
                {linkedChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-navy-900 bg-slate-50 border border-slate-200 rounded hover:bg-navy-50 hover:border-navy-700/40 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span className="font-mono">{ch.displayNumber || `C${ch.number}`}</span>
                    <span>{ch.shortTitle}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const MasteryRoadmapPrintSheet: React.FC = () => (
  <section className="print-chapter-start mb-6">
    <p className="text-[8.5pt] text-slate-500 mb-1">Phần J</p>
    <h2 className="text-[16pt] font-bold text-navy-900 mb-3 pb-2 border-b-2 border-navy-900">
      Lộ trình thực hành 8 cấp từ người mới đến lái độc lập
    </h2>
    <table className="w-full text-[8pt] border border-slate-300">
      <thead className="bg-navy-50">
        <tr>
          <th className="border border-slate-300 p-1.5 text-left w-[9%]">Cấp</th>
          <th className="border border-slate-300 p-1.5 text-left w-[20%]">Trọng tâm</th>
          <th className="border border-slate-300 p-1.5 text-left w-[26%]">Bài tập & Lượt tham khảo</th>
          <th className="border border-slate-300 p-1.5 text-left w-[25%]">Tiêu chí đạt</th>
          <th className="border border-slate-300 p-1.5 text-left">Điều kiện chuyển cấp</th>
        </tr>
      </thead>
      <tbody>
        {LEARNING_LEVELS_8.map((lvl) => (
          <tr key={lvl.level} className="align-top">
            <td className="border border-slate-300 p-1.5 font-mono font-bold">{lvl.code}</td>
            <td className="border border-slate-300 p-1.5">
              <div className="font-bold text-navy-900">{lvl.title}</div>
              <div className="text-slate-600 mt-0.5">{lvl.goal}</div>
            </td>
            <td className="border border-slate-300 p-1.5">
              <div>{lvl.exercises.join('; ')}</div>
              <div className="text-slate-500 mt-0.5">({lvl.recommendedReps})</div>
            </td>
            <td className="border border-slate-300 p-1.5">{lvl.passCriteria.join('; ')}</td>
            <td className="border border-slate-300 p-1.5">{lvl.unlockCondition}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);
