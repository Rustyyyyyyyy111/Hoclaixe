import React from 'react';
import { Check, AlertTriangle, ClipboardCheck } from 'lucide-react';
import { CALIBRATION_DRILLS_10 } from '../data/alignmentRealData';

interface CalibrationDrillsSectionProps {
  completedDrillIds: string[];
  onToggleDrill: (drillId: string) => void;
}

export const CalibrationDrillsSection: React.FC<CalibrationDrillsSectionProps> = ({
  completedDrillIds,
  onToggleDrill,
}) => {
  const doneCount = CALIBRATION_DRILLS_10.filter((d) => completedDrillIds.includes(d.id)).length;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-safety-600 font-semibold mb-1 inline-flex items-center gap-1.5">
            <ClipboardCheck className="w-3.5 h-3.5" />
            Thực hành sân tập có giáo viên hướng dẫn
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
            10 bài tập hiệu chuẩn xe thực tế bằng cọc mềm
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
            Mỗi bài đều có thước đo và tiêu chí đánh giá khách quan (bằng centimet và số lượt đạt liên tiếp) — không chấm theo cảm giác mơ hồ.
          </p>
        </div>
        <span className="font-mono text-xs font-bold text-navy-900 tabular-nums px-3 py-1.5 rounded bg-navy-50 border border-slate-200">
          Đã hoàn thành: {doneCount} / {CALIBRATION_DRILLS_10.length} bài
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {CALIBRATION_DRILLS_10.map((drill) => {
          const checked = completedDrillIds.includes(drill.id);
          return (
            <div
              key={drill.id}
              className={`bg-white border rounded-md p-5 transition-colors flex flex-col justify-between gap-4 ${
                checked ? 'border-pass-600/60 bg-pass-50/30' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-safety-700 tabular-nums">
                      Bài tập {drill.number} / 10
                    </span>
                    <h3 className="text-base font-bold text-navy-900 leading-snug mt-0.5">
                      {drill.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{drill.goal}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleDrill(drill.id)}
                    aria-label={`Đánh dấu đạt Bài tập ${drill.number}`}
                    className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer transition-colors ${
                      checked
                        ? 'bg-pass-600 border-pass-600 text-white'
                        : 'bg-white border-slate-300 hover:border-navy-900'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded p-3 leading-relaxed">
                  <strong className="text-navy-900">Bố trí sân: </strong>
                  {drill.setup}
                </div>

                <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-700 leading-relaxed">
                  {drill.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs leading-relaxed">
                <p className="text-slate-700">
                  <strong className="text-navy-900">Cách đo kiểm chứng: </strong>
                  {drill.measureCheck}
                </p>
                <p className="text-pass-700 font-medium">
                  <strong>Tiêu chí đạt khách quan: </strong>
                  {drill.passCriteria}
                </p>
                {drill.safetyNote && (
                  <p className="text-safety-700 flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{drill.safetyNote}</span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/** Bảng chấm 10 bài hiệu chuẩn in khổ A4 mang ra sân tập */
export const CalibrationDrillsPrintSheet: React.FC = () => (
  <div className="space-y-3 print-avoid-break">
    <div className="border-b border-slate-300 pb-2">
      <h3 className="text-[13pt] font-bold text-navy-900">
        Phiếu thực hành & chấm 10 bài tập hiệu chuẩn trên sân tập
      </h3>
      <p className="text-[8.5pt] text-slate-600 mt-0.5">
        Thực hiện trên sân tập vắng có giáo viên hướng dẫn. Đánh dấu trực tiếp kết quả đo khách quan trên đúng chiếc xe số sàn bạn sẽ thi/lái.
      </p>
    </div>

    <table className="w-full text-[7.8pt] border border-slate-300">
      <thead className="bg-navy-50">
        <tr>
          <th className="border border-slate-300 p-1.5 text-center w-8">STT</th>
          <th className="border border-slate-300 p-1.5 text-left w-[20%]">Bài tập & Bố trí</th>
          <th className="border border-slate-300 p-1.5 text-left w-[30%]">Cách đo kiểm chứng</th>
          <th className="border border-slate-300 p-1.5 text-left w-[28%]">Tiêu chí đạt khách quan</th>
          <th className="border border-slate-300 p-1.5 text-center w-[14%]">Đạt / Chưa đạt</th>
        </tr>
      </thead>
      <tbody>
        {CALIBRATION_DRILLS_10.map((d) => (
          <tr key={d.id} className="align-top">
            <td className="border border-slate-300 p-1.5 text-center font-mono font-bold">{d.number}</td>
            <td className="border border-slate-300 p-1.5">
              <strong className="text-navy-900 block">{d.title}</strong>
              <span className="text-slate-600">{d.setup}</span>
            </td>
            <td className="border border-slate-300 p-1.5 text-slate-700">{d.measureCheck}</td>
            <td className="border border-slate-300 p-1.5 text-slate-800">{d.passCriteria}</td>
            <td className="border border-slate-300 p-1.5 text-center whitespace-nowrap">
              <span className="inline-block w-3 h-3 border border-navy-900 mr-1 align-middle" />Đạt
              <span className="inline-block w-3 h-3 border border-navy-900 ml-2 mr-1 align-middle" />Chưa
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
