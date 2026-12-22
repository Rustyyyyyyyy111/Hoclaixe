import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EvaluationRating } from '../types/textbook';
import {
  EVALUATION_CATEGORIES_11,
  EVALUATION_DIMENSIONS_5,
} from '../data/masteryFramework';

const RATING_LABEL: Record<EvaluationRating, string> = {
  'not-yet': 'Chưa đạt',
  practicing: 'Đang rèn',
  stable: 'Đạt ổn định',
};

const RATING_CYCLE: EvaluationRating[] = ['not-yet', 'practicing', 'stable'];

interface EvaluationRubricViewProps {
  ratings: Record<string, Record<string, EvaluationRating>>;
  onSetRating: (categoryId: string, dimensionId: string, rating: EvaluationRating) => void;
  onOpenChapter: (chapterId: string) => void;
}

export const EvaluationRubricView: React.FC<EvaluationRubricViewProps> = ({
  ratings,
  onSetRating,
  onOpenChapter,
}) => {
  const totalCells = EVALUATION_CATEGORIES_11.length * EVALUATION_DIMENSIONS_5.length;
  let stableCells = 0;
  let practicingCells = 0;
  let fullyStableCategories = 0;

  EVALUATION_CATEGORIES_11.forEach((cat) => {
    let catStable = 0;
    EVALUATION_DIMENSIONS_5.forEach((dim) => {
      const r = ratings[cat.id]?.[dim.id] || 'not-yet';
      if (r === 'stable') {
        stableCells += 1;
        catStable += 1;
      } else if (r === 'practicing') {
        practicingCells += 1;
      }
    });
    if (catStable === EVALUATION_DIMENSIONS_5.length) {
      fullyStableCategories += 1;
    }
  });

  const cycleRating = (catId: string, dimId: string) => {
    const current = ratings[catId]?.[dimId] || 'not-yet';
    const next = RATING_CYCLE[(RATING_CYCLE.indexOf(current) + 1) % RATING_CYCLE.length];
    onSetRating(catId, dimId, next);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs text-slate-500 mb-0.5">Phần K · Tự chấm đa chiều · Bấm vào ô để đổi mức</p>
          <h2 className="text-xl font-bold text-navy-900">Bộ đánh giá năng lực toàn diện 11 hạng mục</h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Không đánh giá chỉ bằng số lần đã tập. Một hạng mục chỉ được xem là sẵn sàng lái độc lập khi đạt ổn định trên cả 5 trục: Ổn định thao tác · Quan sát · Dự đoán nguy cơ · Quyết định · Tuân thủ luật.
          </p>
        </div>
        <div className="flex items-center gap-6 shrink-0 font-mono tabular-nums">
          <div>
            <div className="text-[11px] text-slate-500 font-sans">Đạt ổn định</div>
            <div className="text-lg font-bold text-pass-700">{stableCells}/{totalCells}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-sans">Đang rèn</div>
            <div className="text-lg font-bold text-guide-700">{practicingCells}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-sans">Hạng mục vững</div>
            <div className="text-lg font-bold text-navy-900">{fullyStableCategories}/11</div>
          </div>
        </div>
      </div>

      {/* Giải thích 5 trục đánh giá */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {EVALUATION_DIMENSIONS_5.map((dim) => (
          <div key={dim.id} className="bg-slate-50 border border-slate-200 rounded p-3">
            <div className="text-xs font-bold text-navy-900">{dim.label}</div>
            <p className="text-[11px] text-slate-600 mt-1 leading-snug">{dim.description}</p>
          </div>
        ))}
      </div>

      {/* Ma trận 11 x 5 */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[820px]">
            <thead className="bg-navy-50 border-b border-slate-200 text-xs text-navy-900">
              <tr>
                <th className="text-left font-semibold px-4 py-3 w-[32%]">Hạng mục đánh giá</th>
                {EVALUATION_DIMENSIONS_5.map((dim) => (
                  <th key={dim.id} className="text-center font-semibold px-2 py-3 w-[11.5%]">
                    {dim.shortLabel}
                  </th>
                ))}
                <th className="text-right font-semibold px-4 py-3 w-[10%]">Ôn lại</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {EVALUATION_CATEGORIES_11.map((cat) => (
                <tr key={cat.id} className="align-middle hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-3">
                    <div className="text-xs text-slate-500">
                      <span className="font-mono font-semibold text-navy-900">{String(cat.order).padStart(2, '0')}</span>
                      <span aria-hidden="true"> · </span>
                      <span>Mục tiêu Cấp {cat.levelRequired}</span>
                    </div>
                    <div className="text-sm font-bold text-navy-900 mt-0.5">{cat.title}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">{cat.criteriaNote}</div>
                  </td>
                  {EVALUATION_DIMENSIONS_5.map((dim) => {
                    const value = ratings[cat.id]?.[dim.id] || 'not-yet';
                    const cls =
                      value === 'stable'
                        ? 'bg-pass-50 border-pass-600 text-pass-700 font-semibold'
                        : value === 'practicing'
                        ? 'bg-guide-50 border-guide-600/50 text-guide-700 font-medium'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300';
                    return (
                      <td key={dim.id} className="px-1.5 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => cycleRating(cat.id, dim.id)}
                          className={`w-full inline-flex items-center justify-center gap-1 px-2 py-2 text-[11px] border rounded cursor-pointer transition-colors whitespace-nowrap ${cls}`}
                        >
                          {value === 'stable' && <Check className="w-3 h-3 shrink-0" />}
                          <span>{RATING_LABEL[value]}</span>
                        </button>
                      </td>
                    );
                  })}
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(cat.linkedChapterId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-safety-700 cursor-pointer whitespace-nowrap"
                    >
                      Mở bài
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-600">
        Ghi chú thực tế: Với các hạng mục từ Cấp 4 đến Cấp 8 (giao lộ, vòng xuyến, đường trường, vượt xe, tình huống khẩn cấp), chỉ đánh dấu “Đạt ổn định” sau khi đã thực hành có giáo viên hoặc người lái có kinh nghiệm quan sát trực tiếp.
      </p>
    </div>
  );
};

export const EvaluationRubricPrintSheet: React.FC = () => (
  <section className="print-chapter-start mb-6">
    <p className="text-[8.5pt] text-slate-500 mb-1">Phần K</p>
    <h2 className="text-[16pt] font-bold text-navy-900 mb-2 pb-2 border-b-2 border-navy-900">
      Phiếu đánh giá năng lực toàn diện 11 hạng mục
    </h2>
    <p className="text-[8.5pt] text-slate-600 mb-3">
      Đánh dấu từng ô: <strong>[ ] Chưa đạt</strong> · <strong>[ ] Đang rèn</strong> · <strong>[ ] Đạt ổn định</strong>. Chỉ lái xe độc lập đường dài khi không còn hạng mục nào ở mức Chưa đạt.
    </p>
    <table className="w-full text-[8pt] border border-slate-300">
      <thead className="bg-navy-50">
        <tr>
          <th className="border border-slate-300 p-1.5 text-left w-[30%]">Hạng mục</th>
          {EVALUATION_DIMENSIONS_5.map((dim) => (
            <th key={dim.id} className="border border-slate-300 p-1.5 text-center w-[11%]">
              {dim.shortLabel}
            </th>
          ))}
          <th className="border border-slate-300 p-1.5 text-left">Ghi chú giáo viên</th>
        </tr>
      </thead>
      <tbody>
        {EVALUATION_CATEGORIES_11.map((cat) => (
          <tr key={cat.id} className="align-top">
            <td className="border border-slate-300 p-1.5">
              <strong>
                {cat.order}. {cat.title}
              </strong>
              <div className="text-[7.3pt] text-slate-600 mt-0.5">{cat.criteriaNote}</div>
            </td>
            {EVALUATION_DIMENSIONS_5.map((dim) => (
              <td key={dim.id} className="border border-slate-300 p-1.5 text-center font-mono text-[7.5pt]">
                [ ] [ ] [ ]
              </td>
            ))}
            <td className="border border-slate-300 p-1.5"></td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);
