import React from 'react';
import {
  Chapter,
  KNOWLEDGE_BASIS_LABEL,
  Lesson,
  PersonalCalibrationProfile,
  PrintScope,
} from '../types/textbook';
import {
  ALL_CHAPTERS,
  CHECKLIST_GROUPS,
  COMMON_BEGINNER_MISTAKES,
  DASHBOARD_LAMPS,
  LEGAL_REFERENCES,
  LIGHT_TYPES_TABLE,
  QUICK_PROCEDURES,
  STUDY_PLAN_10_WEEKS,
  TRAFFIC_SIGNS,
} from '../data/curriculum';
import { FIGURES_LIST } from '../data/figures';
import {
  IMAGE_ORIGIN_BY_KEY,
  IMAGE_ORIGIN_LABEL,
  TEXTBOOK_IMAGES,
  TextbookImageKey,
} from '../data/assets';
import { TechnicalDiagram } from './diagrams/TechnicalDiagram';
import { RealAlignmentPrintSheet } from './RealAlignmentGallery';
import { AlignmentTipsPrintSheet } from './AlignmentTipsHandbook';
import { CalibrationDrillsPrintSheet } from './CalibrationDrillsSection';
import { REFERENCE_MARKER_METHODS_13 } from '../data/partA';
import { GEAR_RPM_REFERENCE_TABLE } from '../data/partB';
import { PersonalCalibrationPrintSheet } from './PersonalCalibrationTool';
import { MasteryRoadmapPrintSheet } from './MasteryRoadmapView';
import { EvaluationRubricPrintSheet } from './EvaluationRubricView';
import { PartGPrintSheet, PartHPrintSheet, PartIPrintSheet } from './SituationsHubView';
import { StepSequenceViewer } from './diagrams/StepSequenceViewer';
import { getSequencesForChapter } from '../data/visualSequences';

const LAMP_COLOR_HEX: Record<string, string> = {
  red: '#B91C1C',
  amber: '#D97706',
  green: '#047857',
  blue: '#0369A1',
};

const ALL_IMG_KEYS = Object.keys(TEXTBOOK_IMAGES) as TextbookImageKey[];
const REAL_PHOTO_COUNT = ALL_IMG_KEYS.filter((k) => IMAGE_ORIGIN_BY_KEY[k] === 'unverified-photo').length;
const AI_SIM_COUNT = ALL_IMG_KEYS.filter((k) => IMAGE_ORIGIN_BY_KEY[k] === 'ai-simulated').length;

interface PrintEditionProps {
  scope: PrintScope;
  chapter: Chapter;
  lesson: Lesson;
  includeAnswers: boolean;
  calibrationProfile: PersonalCalibrationProfile;
}

const PrintLessonBlock: React.FC<{
  lesson: Lesson;
  includeAnswers: boolean;
  calibrationProfile: PersonalCalibrationProfile;
}> = ({ lesson, includeAnswers, calibrationProfile }) => (
  <section className="mb-8 pb-6 border-b border-slate-200">
    <h3 className="text-[13pt] font-bold text-navy-900 print-keep-with-next mb-2">
      <span className="font-mono text-safety-600 mr-2">{lesson.number}</span>
      {lesson.title}
    </h3>

    <div className="mb-2.5 text-[9.5pt]">
      <strong>Mục tiêu:</strong> {lesson.objectives.join(' · ')}
    </div>

    <div className="space-y-2 text-[9.8pt] leading-relaxed text-slate-800 mb-3">
      {lesson.knowledge.map((k, i) => (
        <p key={i}>{k}</p>
      ))}
    </div>

    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded mb-3 text-[9.5pt] print-avoid-break">
      <strong>Nguyên lý cốt lõi: </strong>
      {lesson.principle}
    </div>

    {lesson.figureIds.map((fid) => (
      <TechnicalDiagram key={fid} figureId={fid} compact />
    ))}

    {lesson.whenToApply && (
      <div className="mb-2.5 text-[9pt]">
        <strong>Khi nào áp dụng: </strong>
        {lesson.whenToApply}
      </div>
    )}

    {lesson.id === 'a1-1' && (
      <div className="mb-4">
        <h4 className="text-[10pt] font-bold text-navy-900 mb-1.5">
          Bảng 13 phương pháp mốc căn xe từ ghế lái
        </h4>
        <table className="w-full text-[7.5pt] border border-slate-300">
          <thead className="bg-navy-50">
            <tr>
              <th className="border border-slate-300 p-1 text-left w-[18%]">Phương pháp & căn cứ</th>
              <th className="border border-slate-300 p-1 text-left w-[20%]">Vị trí & ý nghĩa</th>
              <th className="border border-slate-300 p-1 text-left w-[20%]">Dùng khi nào</th>
              <th className="border border-slate-300 p-1 text-left w-[20%]">Dễ nhầm lẫn / phạm vi</th>
              <th className="border border-slate-300 p-1 text-left">Cách tự kiểm chứng</th>
            </tr>
          </thead>
          <tbody>
            {REFERENCE_MARKER_METHODS_13.map((m) => (
              <tr key={m.id} className="align-top">
                <td className="border border-slate-300 p-1">
                  <strong>
                    {m.order}. {m.name}
                  </strong>
                  <div className="text-slate-500">({KNOWLEDGE_BASIS_LABEL[m.basis]})</div>
                </td>
                <td className="border border-slate-300 p-1">
                  <div>{m.locationInView}</div>
                  <div className="mt-0.5 text-slate-600">{m.meaningWhenAligned}</div>
                </td>
                <td className="border border-slate-300 p-1">{m.bestUseCase}</td>
                <td className="border border-slate-300 p-1">
                  <div className="text-safety-700">{m.confusionRisk}</div>
                  <div className="mt-0.5">{m.universalOrCalibrate}</div>
                </td>
                <td className="border border-slate-300 p-1">{m.verifyMethod}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    {lesson.id === 'b1-1' && (
      <div className="mb-4 print-avoid-break">
        <h4 className="text-[10pt] font-bold text-navy-900 mb-1">
          Bảng tham khảo tốc độ – vòng tua (RPM) – cấp số (xe xăng phổ thông)
        </h4>
        <p className="text-[8pt] text-safety-700 mb-1.5">
          Chỉ mang tính tham khảo; thay đổi tùy tỷ số truyền, dung tích máy, tải trọng và độ dốc đường.
        </p>
        <table className="w-full text-[8pt] border border-slate-300">
          <thead className="bg-navy-50">
            <tr>
              <th className="border border-slate-300 p-1 text-left w-[10%]">Số</th>
              <th className="border border-slate-300 p-1 text-left w-[17%]">Tốc độ</th>
              <th className="border border-slate-300 p-1 text-left w-[18%]">Vòng tua</th>
              <th className="border border-slate-300 p-1 text-left">Khi dùng</th>
              <th className="border border-slate-300 p-1 text-left w-[25%]">Cảnh báo</th>
            </tr>
          </thead>
          <tbody>
            {GEAR_RPM_REFERENCE_TABLE.map((r) => (
              <tr key={r.gear} className="align-top">
                <td className="border border-slate-300 p-1 font-mono font-bold">{r.gear}</td>
                <td className="border border-slate-300 p-1 font-mono tabular-nums">{r.speedRangeKmH}</td>
                <td className="border border-slate-300 p-1 font-mono tabular-nums">{r.rpmRange}</td>
                <td className="border border-slate-300 p-1">{r.whenToUse}</td>
                <td className="border border-slate-300 p-1 text-safety-700">{r.warning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    <div className="mb-3 print-avoid-break">
      <h4 className="text-[10pt] font-bold text-navy-900 mb-1">Các bước thực hiện:</h4>
      <ol className="list-decimal pl-5 space-y-1 text-[9.5pt]">
        {lesson.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>

    {(lesson.driverViewpoint || lesson.observationGuide || lesson.realExample) && (
      <div className="grid grid-cols-2 gap-2 text-[8.5pt] mb-3 print-avoid-break">
        {lesson.driverViewpoint && (
          <div className="p-2 border border-slate-200 rounded bg-slate-50">
            <strong>Góc nhìn tài xế: </strong>
            {lesson.driverViewpoint}
          </div>
        )}
        {lesson.observationGuide && (
          <div className="p-2 border border-slate-200 rounded bg-slate-50">
            <strong>Quan sát & căn xe: </strong>
            {lesson.observationGuide}
          </div>
        )}
        {lesson.realExample && (
          <div className="col-span-2 p-2 border border-slate-200 rounded bg-white">
            <strong>Ví dụ thực tế: </strong>
            {lesson.realExample}
          </div>
        )}
      </div>
    )}

    {lesson.tips && lesson.tips.length > 0 && (
      <div className="mb-3 p-2 border border-slate-200 rounded text-[8.5pt] print-avoid-break">
        <strong className="block mb-1">Mẹo tài xế (phân loại căn cứ):</strong>
        <ul className="list-disc pl-4 space-y-0.5">
          {lesson.tips.map((t, i) => (
            <li key={i}>
              <strong>[{KNOWLEDGE_BASIS_LABEL[t.basis]}]</strong> {t.text}
            </li>
          ))}
        </ul>
      </div>
    )}

    {lesson.neverDo && lesson.neverDo.length > 0 && (
      <div className="mb-3 p-2 border border-safety-600/40 bg-safety-50 rounded text-[8.5pt] text-safety-700 print-avoid-break">
        <strong className="block mb-0.5">Những điều tuyệt đối không nên làm:</strong>
        <ul className="list-disc pl-4 space-y-0.5">
          {lesson.neverDo.map((nd, i) => (
            <li key={i}>{nd}</li>
          ))}
        </ul>
      </div>
    )}

    {lesson.id === 'a4-1' && (
      <PersonalCalibrationPrintSheet profile={calibrationProfile} />
    )}

    {lesson.safetyNote && (
      <div className="p-2.5 bg-safety-50 border border-safety-600/40 rounded mb-3 text-[9pt] text-safety-700 print-avoid-break">
        <strong>Cảnh báo an toàn: </strong>
        {lesson.safetyNote}
      </div>
    )}

    {lesson.legalNote && (
      <div className="p-2.5 bg-guide-50 border border-guide-600/30 rounded mb-3 text-[8.8pt] text-guide-700 print-avoid-break">
        <strong>Quy định pháp luật: </strong>
        {lesson.legalNote}
      </div>
    )}

    <div className="grid grid-cols-3 gap-2 text-[9pt] mb-3 p-2.5 bg-slate-50 border border-slate-200 rounded print-avoid-break">
      <div className="col-span-2">
        <strong>Bài tập thực hành: </strong>
        {lesson.practiceExercise}
      </div>
      <div className="border-l border-slate-200 pl-2">
        <strong>Số lần đề xuất: </strong>
        {lesson.recommendedReps}
      </div>
    </div>

    <table className="w-full text-[8.8pt] border border-slate-300 mb-3">
      <thead className="bg-navy-50">
        <tr>
          <th className="border border-slate-300 p-1.5 text-left">Lỗi thường gặp</th>
          <th className="border border-slate-300 p-1.5 text-left">Nguyên nhân</th>
          <th className="border border-slate-300 p-1.5 text-left">Cách sửa</th>
        </tr>
      </thead>
      <tbody>
        {lesson.mistakes.map((m, i) => (
          <tr key={i}>
            <td className="border border-slate-300 p-1.5 font-medium">{m.mistake}</td>
            <td className="border border-slate-300 p-1.5">{m.cause}</td>
            <td className="border border-slate-300 p-1.5">{m.fix}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <div className="grid grid-cols-2 gap-2 text-[9pt] mb-3 print-avoid-break">
      <div className="p-2 border border-slate-200 bg-safety-50 rounded">
        <strong>Mẹo ghi nhớ: </strong>
        {lesson.memoryTip}
      </div>
      <div className="p-2 border border-slate-200 bg-pass-50 rounded">
        <strong>Tiêu chí đạt: </strong>
        {lesson.passCriteria.join('; ')}
      </div>
    </div>

    {lesson.quiz.length > 0 && (
      <div className="mt-3 print-avoid-break">
        <h4 className="text-[9.5pt] font-bold text-navy-900 mb-1.5">Câu hỏi ôn tập cuối bài:</h4>
        <div className="space-y-2 text-[8.8pt]">
          {lesson.quiz.map((q, qi) => (
            <div key={q.id} className="p-2 border border-slate-200 rounded">
              <p className="font-semibold mb-1">
                Câu {qi + 1}: {q.question}
              </p>
              <div className="grid grid-cols-2 gap-1 text-slate-700">
                {q.options.map((o, oi) => (
                  <div key={oi}>
                    {['A', 'B', 'C', 'D'][oi]}. {o}
                  </div>
                ))}
              </div>
              {includeAnswers && (
                <p className="mt-1 text-pass-700">
                  <strong>Đáp án {['A', 'B', 'C', 'D'][q.correctIndex]}:</strong> {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    )}
  </section>
);

export const PrintEdition: React.FC<PrintEditionProps> = ({
  scope,
  chapter,
  lesson,
  includeAnswers,
  calibrationProfile,
}) => {
  const renderChapter = (ch: Chapter) => {
    const label = ch.displayNumber ? `CHƯƠNG ${ch.displayNumber}` : `CHƯƠNG ${ch.number}`;
    return (
      <div key={ch.id} className="print-chapter-start">
        <div className="pb-3 mb-5 border-b-2 border-navy-900">
          <div className="text-[9pt] font-mono text-safety-600 font-semibold">
            {label} · {ch.group} · {ch.recommendedWeek}
          </div>
          <h2 className="text-[19pt] font-bold text-navy-900 mt-1">{ch.title}</h2>
          <p className="text-[9.5pt] text-slate-600 mt-1.5">{ch.summary}</p>
          {ch.legalNote && (
            <p className="text-[8.5pt] text-guide-700 mt-2 italic">Lưu ý: {ch.legalNote}</p>
          )}
        </div>

        {/* Mục lục & chuỗi hình ảnh từng bước của chương */}
        {(() => {
          const seqs = getSequencesForChapter(ch.id);
          if (seqs.length === 0) return null;
          return (
            <div className="mb-6">
              <div className="p-2.5 mb-3 rounded border border-slate-200 bg-slate-50 text-[8.5pt]">
                <strong className="text-navy-900">Danh mục chuỗi hình trực quan trong {label}: </strong>
                {seqs.map((s) => `${s.code} ${s.title} (${s.frames.length} khung)`).join(' · ')}
              </div>
              {seqs.map((seq) => (
                <StepSequenceViewer key={`print-${ch.id}-${seq.id}`} sequence={seq} printAll />
              ))}
            </div>
          );
        })()}

        {ch.lessons.map((l) => (
          <PrintLessonBlock
            key={l.id}
            lesson={l}
            includeAnswers={includeAnswers}
            calibrationProfile={calibrationProfile}
          />
        ))}

      {/* Bổ sung bộ 7 ảnh thật, 10 bài hiệu chuẩn & Cẩm nang mẹo căn xe khi in Chương 5 */}
      {ch.number === 5 && (
        <div className="space-y-6 mb-8 print-chapter-start">
          <RealAlignmentPrintSheet />
          <div className="print-chapter-start">
            <CalibrationDrillsPrintSheet />
          </div>
          <div className="print-chapter-start">
            <AlignmentTipsPrintSheet />
          </div>
        </div>
      )}

      {/* Bài kiểm tra cuối chương */}
      <div className="p-4 border border-slate-300 rounded bg-slate-50 print-avoid-break">
        <h3 className="text-[12pt] font-bold text-navy-900 mb-1">{ch.chapterTest.title}</h3>
        <p className="text-[9pt] text-slate-600 mb-3">{ch.chapterTest.criteriaNote}</p>
        <div className="space-y-2.5 text-[8.8pt]">
          {ch.chapterTest.questions.map((q, qi) => (
            <div key={q.id} className="p-2 bg-white border border-slate-200 rounded">
              <p className="font-semibold mb-1">
                Câu {qi + 1}: {q.question}
              </p>
              <div className="grid grid-cols-2 gap-1 text-slate-700">
                {q.options.map((o, oi) => (
                  <div key={oi}>
                    {['A', 'B', 'C', 'D'][oi]}. {o}
                  </div>
                ))}
              </div>
              {includeAnswers && (
                <p className="mt-1 text-pass-700">
                  <strong>Đáp án {['A', 'B', 'C', 'D'][q.correctIndex]}:</strong> {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>
    );
  };

  return (
    <div className="print-only-root text-navy-900">
      {/* TRANG BÌA (chỉ in cho bản toàn bộ sách) */}
      {scope === 'full' && (
        <div className="print-cover flex flex-col justify-between p-14 bg-white">
          <div>
            <div className="text-[10pt] font-mono text-safety-600 font-semibold tracking-wide">
              TÀI LIỆU ĐÀO TẠO LÁI XE HẠNG B · PHIÊN BẢN CẬP NHẬT 2025–2026
            </div>
            <div className="w-24 h-1 bg-navy-900 mt-4 mb-6" />
            <h1 className="text-[28pt] font-bold text-navy-900 leading-[1.18]">
              GIÁO TRÌNH HỌC LÁI Ô TÔ SỐ SÀN PHỔ THÔNG
            </h1>
            <p className="text-[13.5pt] text-slate-600 mt-4 leading-snug max-w-[460px]">
              Dành cho người mới học trên xe tập lái (bao gồm sedan đời cũ) tại Việt Nam — từ làm quen xe đến tự tin thi sát hạch và lái thực tế
            </p>
          </div>

          <div className="my-6 rounded-md overflow-hidden border border-slate-200">
            <img
              src={TEXTBOOK_IMAGES.coverYard}
              alt="Xe sedan số sàn đời cũ trên sân tập lái Việt Nam"
              referrerPolicy="no-referrer"
              className="w-full h-[135mm] object-cover"
            />
          </div>

          <div className="border-t border-slate-300 pt-4 flex justify-between items-end text-[9.5pt]">
            <div>
              <p className="font-bold text-navy-900">43 chương (16 gốc + Phần A–F) · 30 nguy hiểm (G) · 29 mẹo (H) · 150 tình huống (I)</p>
              <p className="text-slate-600 mt-0.5">
                Cập nhật theo Luật 36/2024/QH15 · Thông tư 38/2024/TT-BGTVT · Thông tư 12/2025/TT-BCA · QCVN 41:2024/BGTVT
              </p>
            </div>
            <div className="text-right font-mono text-slate-500">Khổ A4 dọc · 100% Tiếng Việt</div>
          </div>
        </div>
      )}

      {/* LỜI GIỚI THIỆU + MỤC LỤC + DANH MỤC HÌNH */}
      {scope === 'full' && (
        <div className="print-chapter-start space-y-6">
          <div>
            <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2 mb-3">
              Lời giới thiệu & Hướng dẫn sử dụng giáo trình
            </h2>
            <p className="text-[10pt] leading-relaxed text-slate-800 mb-2">
              Bộ giáo trình này được biên soạn dành riêng cho người trưởng thành hoàn toàn mới (tham chiếu người lái nam cao khoảng 1,75 m), thực hành trên các dòng <strong>xe ô tô số sàn phổ thông</strong> — thường gặp xe sedan đời cũ tại các trung tâm dạy lái Việt Nam. Giáo trình kết hợp <strong>{REAL_PHOTO_COUNT} ảnh chụp thực tế</strong> đã kiểm duyệt, <strong>{AI_SIM_COUNT} ảnh mô phỏng AI</strong> đã kiểm duyệt cấu tạo (luôn gắn rõ nhãn nguồn) cùng <strong>20 sơ đồ kỹ thuật từ trên cao</strong>.
            </p>
            <p className="text-[10pt] leading-relaxed text-slate-800">
              <strong>Lưu ý an toàn quan trọng:</strong> Tuyệt đối không tự lái xe trên đường công cộng khi chưa được cấp giấy phép lái xe hạng B hợp lệ. Các bài thực hành trên đường dốc, đường đông, mưa ngập hoặc tình huống nguy hiểm phải được thực hiện cùng giáo viên hướng dẫn.
            </p>
          </div>

          <div>
            <h2 className="text-[14pt] font-bold text-navy-900 border-b border-slate-300 pb-1.5 mb-2">
              Mục lục ({ALL_CHAPTERS.length} chương: 16 chương gốc & Phần A–F)
            </h2>
            <div className="grid grid-cols-1 gap-1 text-[8.8pt]">
              {ALL_CHAPTERS.map((ch) => (
                <div key={ch.id} className="flex justify-between border-b border-dotted border-slate-300 py-0.5">
                  <span>
                    <strong>Chương {ch.displayNumber || ch.number}:</strong> {ch.title}
                  </span>
                  <span className="font-mono text-slate-500 shrink-0 ml-3">{ch.recommendedWeek}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[14pt] font-bold text-navy-900 border-b border-slate-300 pb-1.5 mb-2">
              Danh mục hình ảnh minh họa giáo trình ({FIGURES_LIST.length} mục · Loại A · B · C · D)
            </h2>
            <div className="grid grid-cols-1 gap-0.5 text-[8.6pt]">
              {FIGURES_LIST.map((f) => {
                const originLabel = f.photoKey
                  ? IMAGE_ORIGIN_LABEL[IMAGE_ORIGIN_BY_KEY[f.photoKey]]
                  : 'Chưa có ảnh';
                return (
                  <div key={f.id} className="flex justify-between py-0.5 border-b border-slate-100">
                    <span>
                      <strong className="font-mono text-safety-600 mr-1.5">{f.code}:</strong>
                      {f.title}
                    </span>
                    <span className="text-slate-500 shrink-0 ml-2">
                      Loại {f.viewType} · {originLabel} · Ch.{f.chapterNumber}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* NỘI DUNG CHÍNH THEO PHẠM VI XUẤT */}
      {scope === 'full' && ALL_CHAPTERS.map((ch) => renderChapter(ch))}
      {scope === 'chapter' && renderChapter(chapter)}
      {scope === 'lesson' && (
        <div>
          <div className="text-[9pt] font-mono text-slate-500 mb-2">
            Chương {chapter.displayNumber || chapter.number}: {chapter.title}
          </div>
          <PrintLessonBlock
            lesson={lesson}
            includeAnswers={includeAnswers}
            calibrationProfile={calibrationProfile}
          />
        </div>
      )}

      {/* LỘ TRÌNH 8 CẤP (PHẦN J), ĐÁNH GIÁ 11 HẠNG MỤC (PHẦN K), KẾ HOẠCH 10 TUẦN & PHỤ LỤC */}
      {scope === 'full' && (
        <>
          <PartGPrintSheet />
          <PartHPrintSheet />
          <PartIPrintSheet includeAnswers={includeAnswers} />
          <MasteryRoadmapPrintSheet />
          <EvaluationRubricPrintSheet />
          <div className="print-chapter-start">
            <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2 mb-4">
              Kế hoạch đào tạo 10 tuần
            </h2>
            <table className="w-full text-[8.6pt] border border-slate-300">
              <thead className="bg-navy-50">
                <tr>
                  <th className="border border-slate-300 p-1.5 text-left w-16">Tuần</th>
                  <th className="border border-slate-300 p-1.5 text-left">Mục tiêu & Chương</th>
                  <th className="border border-slate-300 p-1.5 text-left">Nội dung thực hành</th>
                  <th className="border border-slate-300 p-1.5 text-left w-20">Thời lượng</th>
                  <th className="border border-slate-300 p-1.5 text-left">Tiêu chí đạt</th>
                </tr>
              </thead>
              <tbody>
                {STUDY_PLAN_10_WEEKS.map((w) => (
                  <tr key={w.week}>
                    <td className="border border-slate-300 p-1.5 font-mono font-bold">Tuần {w.week}</td>
                    <td className="border border-slate-300 p-1.5">
                      <strong>{w.title}</strong>
                      <div className="text-slate-600">Chương {w.chapterNumbers.join(', ')}</div>
                    </td>
                    <td className="border border-slate-300 p-1.5">{w.practiceFocus}</td>
                    <td className="border border-slate-300 p-1.5 font-mono">{w.recommendedHours}</td>
                    <td className="border border-slate-300 p-1.5">{w.passCriteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="print-chapter-start space-y-6">
            <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2">
              Phụ lục tra cứu nhanh
            </h2>

            <div>
              <h3 className="text-[12pt] font-bold text-navy-900 mb-2">A. Quy trình thao tác chuẩn</h3>
              <div className="grid grid-cols-2 gap-3 text-[8.8pt]">
                {QUICK_PROCEDURES.map((p) => (
                  <div key={p.id} className="p-2.5 border border-slate-300 rounded print-avoid-break">
                    <div className="font-bold text-navy-900 mb-1">{p.title}</div>
                    <ol className="list-decimal pl-4 space-y-0.5">
                      {p.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            <div className="print-avoid-break">
              <h3 className="text-[12pt] font-bold text-navy-900 mb-2">B. Biển báo thường gặp (QCVN 41:2024/BGTVT)</h3>
              <div className="grid grid-cols-2 gap-2 text-[8.4pt]">
                {TRAFFIC_SIGNS.map((s) => (
                  <div key={s.id} className="flex gap-2 p-2 border border-slate-200 rounded items-center">
                    <div className="w-12 h-10 shrink-0 rounded border border-slate-300 bg-slate-50 flex items-center justify-center font-mono text-[7.5pt] font-bold text-navy-900">
                      {s.code}
                    </div>
                    <div>
                      <div className="font-bold">{s.code} — {s.name} ({s.group})</div>
                      <div className="text-slate-600">{s.meaning}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="print-avoid-break">
              <h3 className="text-[12pt] font-bold text-navy-900 mb-2">C. Đèn cảnh báo bảng đồng hồ & các loại đèn xe</h3>
              <div className="grid grid-cols-2 gap-2 text-[8.3pt] mb-3">
                {DASHBOARD_LAMPS.map((l) => (
                  <div key={l.id} className="flex gap-2 p-1.5 border border-slate-200 rounded items-center">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
                      style={{ backgroundColor: LAMP_COLOR_HEX[l.color] || '#0F2942' }}
                    />
                    <div>
                      <div className="font-bold">{l.name}</div>
                      <div className="text-slate-600">{l.action}</div>
                    </div>
                  </div>
                ))}
              </div>
              <table className="w-full text-[8.5pt] border border-slate-300">
                <thead className="bg-navy-50">
                  <tr>
                    <th className="border border-slate-300 p-1.5 text-left">Loại đèn</th>
                    <th className="border border-slate-300 p-1.5 text-left">Vị trí bật</th>
                    <th className="border border-slate-300 p-1.5 text-left">Khi sử dụng</th>
                  </tr>
                </thead>
                <tbody>
                  {LIGHT_TYPES_TABLE.map((row, i) => (
                    <tr key={i}>
                      <td className="border border-slate-300 p-1.5 font-medium">{row.type}</td>
                      <td className="border border-slate-300 p-1.5">{row.icon}</td>
                      <td className="border border-slate-300 p-1.5">{row.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="print-avoid-break">
              <h3 className="text-[12pt] font-bold text-navy-900 mb-2">D. Tổng hợp lỗi người mới thường gặp</h3>
              <table className="w-full text-[8.6pt] border border-slate-300">
                <thead className="bg-navy-50">
                  <tr>
                    <th className="border border-slate-300 p-1.5 text-left">Lỗi thường gặp</th>
                    <th className="border border-slate-300 p-1.5 text-left">Hướng khắc phục</th>
                  </tr>
                </thead>
                <tbody>
                  {COMMON_BEGINNER_MISTAKES.map((row, i) => (
                    <tr key={i}>
                      <td className="border border-slate-300 p-1.5 font-medium">{row.mistake}</td>
                      <td className="border border-slate-300 p-1.5">{row.solution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="print-avoid-break">
              <h3 className="text-[12pt] font-bold text-navy-900 mb-2">E. Tài liệu tham khảo & Nguồn pháp lý</h3>
              <div className="space-y-2 text-[8.8pt]">
                {LEGAL_REFERENCES.map((ref, i) => (
                  <div key={i} className="p-2 border border-slate-200 rounded">
                    <strong>{ref.title} ({ref.documentCode})</strong> — {ref.issuer} · Hiệu lực: {ref.effectiveDate}
                    <div className="text-slate-600">{ref.summary}</div>
                    <div className="text-slate-500 text-[8pt]">Cập nhật rà soát: {ref.checkedDate}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* BẢN IN CHECKLIST RIÊNG HOẶC KÈM CUỐI SÁCH */}
      {(scope === 'full' || scope === 'checklist') && (
        <div className={scope === 'full' ? 'print-chapter-start' : ''}>
          <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2 mb-4">
            Bảng danh mục kiểm tra thực hành (Checklist học viên)
          </h2>
          <div className="space-y-4">
            {CHECKLIST_GROUPS.map((g) => (
              <div key={g.id} className="border border-slate-300 rounded p-3 print-avoid-break">
                <h3 className="text-[11pt] font-bold text-navy-900">{g.title}</h3>
                <p className="text-[8.6pt] text-slate-500 mb-2">{g.description}</p>
                <div className="space-y-1.5 text-[9pt]">
                  {g.items.map((it) => (
                    <div key={it.id} className="flex items-start gap-2">
                      <span className="inline-block w-3.5 h-3.5 border border-navy-900 shrink-0 mt-0.5" />
                      <span>{it.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BẢN IN ĐỀ KIỂM TRA TỔNG HỢP */}
      {scope === 'assessment' && (
        <div>
          <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2 mb-4">
            Bộ bài kiểm tra tổng hợp {ALL_CHAPTERS.length} chương
          </h2>
          {ALL_CHAPTERS.map((ch) => (
            <div key={ch.id} className="mb-5 p-3 border border-slate-300 rounded print-avoid-break">
              <h3 className="text-[11pt] font-bold text-navy-900 mb-1">
                Chương {ch.displayNumber || ch.number}: {ch.chapterTest.title}
              </h3>
              <p className="text-[8.5pt] text-slate-600 mb-2">{ch.chapterTest.criteriaNote}</p>
              <div className="space-y-2 text-[8.6pt]">
                {ch.chapterTest.questions.map((q, qi) => (
                  <div key={q.id}>
                    <p className="font-semibold">
                      {qi + 1}. {q.question}
                    </p>
                    <p className="text-slate-700 pl-3">
                      {q.options.map((o, oi) => `${['A', 'B', 'C', 'D'][oi]}) ${o}`).join('   |   ')}
                    </p>
                    {includeAnswers && (
                      <p className="text-pass-700 pl-3">
                        Đáp án {['A', 'B', 'C', 'D'][q.correctIndex]} — {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
