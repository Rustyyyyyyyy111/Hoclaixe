import React from 'react';
import {
  CLUTCH_BRAKE_12_MATRIX,
  GEAR_SHIFT_PAIR_GUIDES,
  LAUNCH_6_SYMPTOMS,
  QUICK_ACTION_TABLE,
  STEERING_8_SCENARIOS,
  VIOS_9_ALIGNMENT_METHODS,
  VIOS_CALIBRATION_9_STEPS,
} from '../data/editorialDeepGuides';
import type { UnifiedChapterNumber } from '../types/unifiedCurriculum';

interface EditorialDeepSectionProps {
  chapterNumber: UnifiedChapterNumber;
}

/**
 * Các bảng & hướng dẫn biên tập chuyên sâu gắn đúng vị trí chương 2, 3, 4 và 5.
 */
export const EditorialDeepSection: React.FC<EditorialDeepSectionProps> = ({ chapterNumber }) => {
  if (chapterNumber === 2) {
    return (
      <div className="space-y-6">
        {/* Chẩn đoán 6 triệu chứng khi khởi hành đường bằng */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
            <h3 className="text-sm font-bold text-[#0F2942]">
              Chẩn đoán nhanh 6 triệu chứng khi khởi hành đường bằng
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Dành cho người mới cảm nhận ngay lỗi chân côn – chân ga thay vì đoán mò.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-[13px]">
              <thead className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="text-left px-3 py-2.5 font-semibold">Triệu chứng</th>
                  <th className="text-left px-3 py-2.5 font-semibold">Nguyên nhân hay gặp</th>
                  <th className="text-left px-3 py-2.5 font-semibold">Cách xử lý ngay</th>
                  <th className="text-left px-3 py-2.5 font-semibold">Cách phòng tránh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LAUNCH_6_SYMPTOMS.map((s) => (
                  <tr key={s.symptom}>
                    <td className="px-3 py-2.5 font-medium text-[#0F2942] align-top">{s.symptom}</td>
                    <td className="px-3 py-2.5 text-slate-600 align-top">{s.likelyCause}</td>
                    <td className="px-3 py-2.5 text-[#0369A1] align-top">{s.immediateFix}</td>
                    <td className="px-3 py-2.5 text-slate-700 align-top">{s.prevention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hướng dẫn riêng 9 điểm cho từng lần chuyển số */}
        <div className="space-y-3">
          <div>
            <h3 className="text-base font-bold text-[#0F2942]">
              Bảng 9 điểm kỹ thuật cho từng cặp chuyển số (linh hoạt theo vòng tua & tải trọng)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Không áp một mốc km/h cứng nhắc cho mọi xe; ưu tiên tiếng máy, vòng tua, độ dốc và tải trọng.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {GEAR_SHIFT_PAIR_GUIDES.map((g) => (
              <div
                key={g.id}
                className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 text-xs sm:text-[13px]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <h4 className="font-bold text-[#0F2942]">{g.title}</h4>
                  {g.isAdvanced && (
                    <span className="text-[11px] font-semibold text-[#B84E00]">
                      Kỹ thuật nâng cao
                    </span>
                  )}
                </div>
                <dl className="space-y-1.5 text-slate-700 leading-relaxed">
                  <div><dt className="inline font-semibold text-[#0F2942]">Khi nào sang số: </dt><dd className="inline">{g.whenToShift}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Tốc độ / vòng tua tham khảo: </dt><dd className="inline">{g.speedAndRpm}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Nhả ga: </dt><dd className="inline">{g.releaseGas}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Đạp côn: </dt><dd className="inline">{g.pressClutch}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Tay số: </dt><dd className="inline">{g.shifterAction}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Nhả côn: </dt><dd className="inline">{g.releaseClutch}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Mở ga lại: </dt><dd className="inline">{g.reapplyGas}</dd></div>
                  <div><dt className="inline font-semibold text-[#047857]">Cảm giác đúng: </dt><dd className="inline">{g.rightFeel}</dd></div>
                  <div><dt className="inline font-semibold text-[#B91C1C]">Vì sao dễ giật: </dt><dd className="inline">{g.whyJerks}</dd></div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (chapterNumber === 3) {
    return (
      <div className="space-y-6">
        {/* Bảng ma trận 12 tình huống phối hợp côn – phanh */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
            <h3 className="text-sm font-bold text-[#0F2942]">
              Ma trận 12 tình huống phối hợp Côn – Phanh (6 câu hỏi kỹ thuật)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Phân biệt rõ lúc phanh trước, lúc cắt côn chống chết máy và ngoại lệ phanh khẩn cấp.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="text-left px-3 py-2.5 font-semibold">Tình huống</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Cắt côn ngay?</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Chân ưu tiên trước</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Khi nào cắt côn</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Giữ số phanh được?</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Cần về số?</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Giữ côn suốt?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CLUTCH_BRAKE_12_MATRIX.map((r) => (
                  <tr key={r.situation}>
                    <td className="px-3 py-2.5 font-medium text-[#0F2942] align-top">{r.situation}</td>
                    <td className="px-2.5 py-2.5 text-slate-700 align-top">{r.pressClutchNow}</td>
                    <td className="px-2.5 py-2.5 text-[#0369A1] align-top">{r.gasOrBrakeFirst}</td>
                    <td className="px-2.5 py-2.5 text-slate-600 align-top">{r.whenClutchToAvoidStall}</td>
                    <td className="px-2.5 py-2.5 text-slate-700 align-top">{r.canKeepGearBrake}</td>
                    <td className="px-2.5 py-2.5 text-slate-600 align-top">{r.needDownshift}</td>
                    <td className="px-2.5 py-2.5 text-slate-700 align-top">{r.holdClutchEntireTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bảng tra cứu nhanh thao tác */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
            <h3 className="text-sm font-bold text-[#0F2942]">
              Bảng tra cứu nhanh thao tác Ga – Côn – Phanh – Số
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-[13px]">
              <thead className="bg-slate-50/70 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="text-left px-3 py-2.5 font-semibold">Tình huống</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Ga</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Côn</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Phanh</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Số</th>
                  <th className="text-left px-2.5 py-2.5 font-semibold">Lưu ý chính</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {QUICK_ACTION_TABLE.map((q) => (
                  <tr key={q.situation}>
                    <td className="px-3 py-2.5 font-medium text-[#0F2942] align-top">{q.situation}</td>
                    <td className="px-2.5 py-2.5 text-slate-600 align-top">{q.gas}</td>
                    <td className="px-2.5 py-2.5 text-slate-600 align-top">{q.clutch}</td>
                    <td className="px-2.5 py-2.5 text-slate-600 align-top">{q.brake}</td>
                    <td className="px-2.5 py-2.5 font-medium text-[#0369A1] align-top">{q.gear}</td>
                    <td className="px-2.5 py-2.5 text-slate-700 align-top">{q.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (chapterNumber === 4) {
    return (
      <div className="space-y-3">
        <div>
          <h3 className="text-base font-bold text-[#0F2942]">
            8 kịch bản đánh lái và vào cua phân biệt rõ
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Nhấn mạnh chọn số trước khi vào cua, không đổi số giữa cua và không cắt côn thả trôi qua cua.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {STEERING_8_SCENARIOS.map((sc) => (
            <div key={sc.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 text-xs sm:text-[13px]">
              <h4 className="font-bold text-[#0F2942] pb-1.5 border-b border-slate-100">{sc.title}</h4>
              <dl className="space-y-1.5 text-slate-700 leading-relaxed">
                <div><dt className="inline font-semibold text-[#0F2942]">Chọn số: </dt><dd className="inline">{sc.gearChoice}</dd></div>
                <div><dt className="inline font-semibold text-[#0F2942]">Tốc độ: </dt><dd className="inline">{sc.speedNote}</dd></div>
                <div><dt className="inline font-semibold text-[#0F2942]">Tay lái: </dt><dd className="inline">{sc.steeringAction}</dd></div>
                <div><dt className="inline font-semibold text-[#0369A1]">Nhìn đâu: </dt><dd className="inline">{sc.lookWhere}</dd></div>
                <div><dt className="inline font-semibold text-[#B84E00]">Kiểm soát thân xe: </dt><dd className="inline">{sc.bodyControl}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (chapterNumber === 5) {
    return (
      <div className="space-y-6">
        {/* Quy trình 9 bước tự hiệu chỉnh an toàn trong sân vắng */}
        <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5]/40 p-4 sm:p-5 space-y-3">
          <div>
            <h3 className="text-sm font-bold text-[#0F2942]">
              Quy trình 9 bước tự hiệu chỉnh căn xe Toyota Vios 2014–2018 (an toàn trong sân vắng)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Thực hiện khi xe dừng hẳn ở sân phẳng rộng — tuyệt đối không nhìn xuống điện thoại hay mặt đường khi xe đang lăn bánh.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-[13px]">
            {VIOS_CALIBRATION_9_STEPS.map((st) => (
              <li key={st.step} className="rounded-lg border border-emerald-200/80 bg-white p-3 space-y-1">
                <p className="font-bold text-[#047857]">Bước {st.step}: {st.title}</p>
                <p className="text-slate-700 leading-relaxed">{st.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* 9 phương pháp căn xe phân tích đủ 8 tiêu chí */}
        <div className="space-y-3">
          <div>
            <h3 className="text-base font-bold text-[#0F2942]">
              Phân tích chuyên sâu 9 phương pháp căn xe trên Toyota Vios (8 tiêu chí mỗi cách)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Mọi mẹo kính chắn gió chỉ là điểm tham khảo ban đầu — gương ngoài và tự kiểm chứng luôn đáng tin nhất.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {VIOS_9_ALIGNMENT_METHODS.map((m) => (
              <div key={m.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 text-xs sm:text-[13px]">
                <h4 className="font-bold text-[#0F2942] pb-1.5 border-b border-slate-100">{m.name}</h4>
                <dl className="space-y-1.5 text-slate-700 leading-relaxed">
                  <div><dt className="inline font-semibold text-[#0F2942]">Nguyên lý: </dt><dd className="inline">{m.principle}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Cách tìm điểm: </dt><dd className="inline">{m.howToFindPoint}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Cách quan sát: </dt><dd className="inline">{m.observationGuide}</dd></div>
                  <div><dt className="inline font-semibold text-[#047857]">Tự kiểm chứng: </dt><dd className="inline">{m.howToCalibrate}</dd></div>
                  <div><dt className="inline font-semibold text-[#0369A1]">Khi nên dùng: </dt><dd className="inline">{m.whenToUse}</dd></div>
                  <div><dt className="inline font-semibold text-[#B84E00]">Khi không nên dùng: </dt><dd className="inline">{m.whenNotToUse}</dd></div>
                  <div><dt className="inline font-semibold text-[#B91C1C]">Lỗi hay gặp: </dt><dd className="inline">{m.commonError}</dd></div>
                  <div><dt className="inline font-semibold text-[#0F2942]">Kiểm tra lại qua gương: </dt><dd className="inline">{m.mirrorRecheckTip}</dd></div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
