import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  ALIGNMENT_TIPS_GROUPS,
  AlignmentTipCategoryId,
  NO_HOOD_SIX_STEPS,
} from '../data/alignmentRealData';

export const AlignmentTipsHandbook: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<AlignmentTipCategoryId>('all');

  const visibleGroups =
    selectedCategory === 'all'
      ? ALIGNMENT_TIPS_GROUPS
      : ALIGNMENT_TIPS_GROUPS.filter((g) => g.id === selectedCategory);

  const totalTips = ALIGNMENT_TIPS_GROUPS.reduce((sum, g) => sum + g.tips.length, 0);

  return (
    <section className="space-y-6">
      {/* Hộp 6 bước khi không nhìn thấy mép phải nắp capo */}
      <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="px-5 py-3.5 bg-navy-50 border-b border-slate-200">
          <p className="text-[11px] font-mono font-semibold text-safety-700 mb-0.5">
            Quy tắc nền tảng · Áp dụng khi không nhìn thấy capo hoặc mép phải capo
          </p>
          <h3 className="text-base font-bold text-navy-900">
            6 bước căn xe chuẩn thực tế không cần rướn cổ tìm mép capo
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:gap-px bg-slate-200">
          {NO_HOOD_SIX_STEPS.map((item) => (
            <div key={item.step} className="bg-white p-4">
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold w-6 h-6 rounded bg-navy-900 text-white flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-navy-900 leading-snug">{item.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tiêu đề cẩm nang */}
      <div>
        <p className="text-xs font-mono text-safety-600 font-semibold mb-1">
          Tổng hợp kinh nghiệm thực tế · {totalTips} mẹo cho xe số sàn phổ thông
        </p>
        <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
          Cẩm nang mẹo căn xe thực chiến tại Việt Nam
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
          Áp dụng chung cho các dòng xe số sàn phổ thông (nhất là sedan đời cũ tại trường dạy lái). Tuyệt đối không dùng một mốc cố định trên cần gạt mưa cho mọi xe khác nhau.
        </p>
      </div>

      {/* Bộ lọc nhóm mẹo */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-navy-900 text-white border-navy-900'
              : 'bg-white border-slate-200 text-slate-700 hover:border-navy-900 hover:text-navy-900'
          }`}
        >
          Tất cả ({totalTips})
        </button>
        {ALIGNMENT_TIPS_GROUPS.map((g) => {
          const active = selectedCategory === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedCategory(g.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-navy-900 hover:text-navy-900'
              }`}
            >
              {g.shortLabel} ({g.tips.length})
            </button>
          );
        })}
      </div>

      {/* Nội dung các nhóm mẹo */}
      <div className="space-y-6">
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className="bg-white border border-slate-200 rounded-md overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-navy-50 border-b border-slate-200">
              <h3 className="text-base font-bold text-navy-900">{group.title}</h3>
              <p className="text-xs text-slate-600 mt-0.5">{group.summary}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
              {group.tips.map((item, idx) => (
                <div key={idx} className="bg-white p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">
                      <span className="font-mono font-semibold text-safety-600 tabular-nums">
                        Mẹo {idx + 1}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{item.whenToUse}</span>
                    </div>
                    <h4 className="text-sm font-bold text-navy-900 leading-snug mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      {item.tip}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 space-y-1.5 text-[11.5px] leading-relaxed">
                    <p className="text-pass-700 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        <strong className="font-semibold">Kiểm chứng: </strong>
                        {item.verifyNote}
                      </span>
                    </p>
                    {item.warning && (
                      <p className="text-safety-700 flex items-start gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold">Lưu ý: </strong>
                          {item.warning}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const AlignmentTipsPrintSheet: React.FC = () => (
  <div className="space-y-4">
    <div className="border-b border-slate-300 pb-2">
      <h3 className="text-[13pt] font-bold text-navy-900">
        Cẩm nang mẹo căn xe thực chiến (xe số sàn phổ thông tại Việt Nam)
      </h3>
      <p className="text-[8.5pt] text-slate-600 mt-0.5">
        Không ép nâng ghế quá cao, không cúi người tìm mép capo phải và không dùng một điểm cố định trên cần gạt mưa cho mọi xe.
      </p>
    </div>

    <div className="p-2.5 border border-slate-300 rounded bg-slate-50 print-avoid-break">
      <h4 className="text-[9.8pt] font-bold text-navy-900 mb-1.5">
        6 bước căn xe khi không nhìn thấy mép phải nắp capo
      </h4>
      <div className="grid grid-cols-2 gap-1.5 text-[8pt]">
        {NO_HOOD_SIX_STEPS.map((s) => (
          <p key={s.step}>
            <strong>{s.step}. {s.title}:</strong> {s.detail}
          </p>
        ))}
      </div>
    </div>

    {ALIGNMENT_TIPS_GROUPS.map((group) => (
      <div key={group.id} className="print-avoid-break">
        <h4 className="text-[10pt] font-bold text-navy-900 mb-1">{group.title}</h4>
        <table className="w-full text-[7.8pt] border border-slate-300">
          <thead className="bg-navy-50">
            <tr>
              <th className="border border-slate-300 p-1.5 text-left w-[26%]">Mẹo & Khi dùng</th>
              <th className="border border-slate-300 p-1.5 text-left w-[48%]">Cách áp dụng thực tế</th>
              <th className="border border-slate-300 p-1.5 text-left w-[26%]">Kiểm chứng & Lưu ý</th>
            </tr>
          </thead>
          <tbody>
            {group.tips.map((item, i) => (
              <tr key={i} className="align-top">
                <td className="border border-slate-300 p-1.5">
                  <strong className="text-navy-900 block">{item.title}</strong>
                  <span className="text-slate-500">{item.whenToUse}</span>
                </td>
                <td className="border border-slate-300 p-1.5 text-slate-800">{item.tip}</td>
                <td className="border border-slate-300 p-1.5 text-slate-700">
                  {item.verifyNote}
                  {item.warning && (
                    <span className="block text-safety-700 mt-0.5">
                      <strong>Lưu ý:</strong> {item.warning}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ))}
  </div>
);
