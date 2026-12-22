import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Printer,
  AlertTriangle,
  Compass,
  BookOpen,
} from 'lucide-react';
import {
  Chapter,
  KNOWLEDGE_BASIS_LABEL,
  Lesson,
  PersonalCalibrationProfile,
  QuizQuestion,
} from '../types/textbook';
import { TechnicalDiagram } from './diagrams/TechnicalDiagram';
import { RealAlignmentGallery } from './RealAlignmentGallery';
import { RealAlignmentSceneId } from '../data/alignmentRealData';
import { REFERENCE_MARKER_METHODS_13 } from '../data/partA';
import { GEAR_RPM_REFERENCE_TABLE } from '../data/partB';
import { PersonalCalibrationTool } from './PersonalCalibrationTool';
import { StepSequenceViewer } from './diagrams/StepSequenceViewer';
import { getSequencesForChapter } from '../data/visualSequences';

const LESSON_REAL_SCENE_MAP: Record<string, RealAlignmentSceneId> = {
  '5-vision': 'eye-straight',
  '5-calibrate': 'eye-cones',
  '5-1': 'mirror-left',
  '5-2': 'align-right',
  '5-3': 'right-mirror',
  '5-6': 'eye-straight',
  '5-8': 'front-car',
  '5-12': 'eye-cones',
  '5-13': 'wheel-ext',
};

interface LessonReaderProps {
  chapter: Chapter;
  lesson: Lesson;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
  onSelectLesson: (chapterId: string, lessonId: string) => void;
  onPrintLesson: () => void;
  onPrintChapter: () => void;
  onSaveQuizScore: (key: string, score: number, total: number, passed: boolean) => void;
  prevTarget: { chapter: Chapter; lesson: Lesson } | null;
  nextTarget: { chapter: Chapter; lesson: Lesson } | null;
  savedChapterScore?: { score: number; total: number; passed: boolean; date: string };
  calibrationProfile?: PersonalCalibrationProfile;
  onChangeCalibrationProfile?: (next: PersonalCalibrationProfile) => void;
}

const QuizBlock: React.FC<{
  title: string;
  questions: QuizQuestion[];
  passPercent?: number;
  onSubmitScore?: (score: number, total: number, passed: boolean) => void;
  extraNote?: string;
  remediationList?: string[];
}> = ({ title, questions, passPercent = 80, onSubmitScore, extraNote, remediationList }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const percent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const criticalFailed = questions.some(
    (q) => q.isCritical && answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
  );
  const passed = percent >= passPercent && !criticalFailed;

  const handleCheck = () => {
    setSubmitted(true);
    if (onSubmitScore) onSubmitScore(correctCount, questions.length, passed);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="border border-slate-200 rounded-md bg-white overflow-hidden">
      <div className="px-5 py-3.5 bg-navy-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-navy-900">{title}</h4>
        <span className="text-xs font-mono text-slate-600 tabular-nums">
          {questions.length} câu hỏi · Ngưỡng đạt ≥ {passPercent}%
        </span>
      </div>

      <div className="divide-y divide-slate-200">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.id} className="p-5">
              <div className="flex flex-wrap items-baseline gap-2 mb-3">
                <span className="font-mono text-xs font-semibold text-navy-900 tabular-nums">
                  Câu {qIdx + 1}.
                </span>
                <span className="text-xs text-slate-500">
                  {q.category}
                  {q.isCritical && (
                    <span className="text-safety-700 font-semibold"> · Câu an toàn nghiêm trọng</span>
                  )}
                </span>
              </div>
              <p className="text-[15px] font-medium text-navy-900 leading-relaxed mb-3">{q.question}</p>
              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300';
                  if (submitted) {
                    if (optIdx === q.correctIndex) {
                      btnStyle = 'border-pass-600 bg-pass-50 text-pass-700 font-medium';
                    } else if (chosen && optIdx !== q.correctIndex) {
                      btnStyle = 'border-safety-600 bg-safety-50 text-safety-700';
                    } else {
                      btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                    }
                  } else if (chosen) {
                    btnStyle = 'border-navy-900 bg-navy-50 text-navy-900 font-medium';
                  }

                  const labelLetter = ['A', 'B', 'C', 'D'][optIdx];
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`text-left px-3.5 py-2.5 rounded border text-sm transition-colors flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${btnStyle}`}
                    >
                      <span className="font-mono text-xs font-bold shrink-0 mt-0.5">{labelLetter}.</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-3 p-3 rounded border text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-pass-50 border-pass-600/30 text-pass-700'
                      : 'bg-safety-50 border-safety-600/30 text-safety-700'
                  }`}
                >
                  <strong>{isCorrect ? 'Chính xác. ' : `Chưa đúng (Đáp án ${['A', 'B', 'C', 'D'][q.correctIndex]}). `}</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        {!submitted ? (
          <>
            <span className="text-xs text-slate-600">
              {extraNote || 'Chọn đủ các câu trả lời để xem đáp án và giải thích chi tiết.'}
            </span>
            <button
              type="button"
              onClick={handleCheck}
              disabled={!allAnswered}
              className="px-4 py-2 text-xs font-semibold rounded bg-navy-900 text-white hover:bg-navy-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Chấm điểm & Xem giải thích
            </button>
          </>
        ) : (
          <div className="w-full space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className={`text-sm font-bold ${passed ? 'text-pass-700' : 'text-safety-700'}`}>
                  Kết quả: {correctCount}/{questions.length} câu đúng ({percent}%) —{' '}
                  {passed ? 'ĐẠT YÊU CẦU' : criticalFailed ? 'CHƯA ĐẠT (Sai câu an toàn nghiêm trọng)' : 'CHƯA ĐẠT — Cần ôn lại'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-1.5 text-xs font-medium rounded border border-slate-300 bg-white text-navy-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                Làm lại bài này
              </button>
            </div>
            {!passed && remediationList && remediationList.length > 0 && (
              <div className="p-3 bg-white border border-slate-200 rounded text-xs text-slate-700">
                <p className="font-semibold text-navy-900 mb-1">Các nội dung cần khắc phục:</p>
                <ul className="list-disc pl-4 space-y-1">
                  {remediationList.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const LessonReader: React.FC<LessonReaderProps> = ({
  chapter,
  lesson,
  isCompleted,
  onToggleComplete,
  onSelectLesson,
  onPrintLesson,
  onPrintChapter,
  onSaveQuizScore,
  prevTarget,
  nextTarget,
  savedChapterScore,
  calibrationProfile,
  onChangeCalibrationProfile,
}) => {
  const [showChapterTest, setShowChapterTest] = useState(false);
  const chapterLabel = chapter.displayNumber
    ? `Chương ${chapter.displayNumber}`
    : `Chương ${chapter.number}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
      {/* Cột mục lục bài trong chương */}
      <aside className="lg:sticky lg:top-20 bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="px-4 py-3.5 bg-navy-900 text-white">
          <div className="text-[11px] font-mono text-slate-300 tabular-nums">
            {chapterLabel} · {chapter.recommendedWeek}
          </div>
          <h2 className="text-sm font-semibold mt-0.5 leading-snug">{chapter.shortTitle}</h2>
        </div>
        <nav className="max-h-[60vh] overflow-y-auto custom-scroll divide-y divide-slate-100">
          {chapter.lessons.map((l) => {
            const active = !showChapterTest && l.id === lesson.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setShowChapterTest(false);
                  onSelectLesson(chapter.id, l.id);
                }}
                className={`w-full text-left px-4 py-2.5 text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                  active
                    ? 'bg-navy-50 text-navy-900 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                }`}
              >
                <span className="font-mono text-[11px] text-safety-600 shrink-0 tabular-nums mt-0.5">
                  {l.number}
                </span>
                <span className="leading-snug">{l.title}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setShowChapterTest(true)}
            className={`w-full text-left px-4 py-3 text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
              showChapterTest ? 'bg-safety-50 text-safety-700 font-semibold' : 'text-navy-900 hover:bg-slate-50 font-medium'
            }`}
          >
            <span>Kiểm tra cuối {chapterLabel}</span>
            {savedChapterScore?.passed && <CheckCircle2 className="w-3.5 h-3.5 text-pass-600 shrink-0" />}
          </button>
        </nav>
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-col gap-2">
          <button
            type="button"
            onClick={onPrintChapter}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-slate-300 text-navy-900 rounded hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Xuất PDF {chapterLabel}
          </button>
        </div>
      </aside>

      {/* Khung đọc trang sách chính */}
      <article className="bg-white border border-slate-200 rounded-md p-6 sm:p-10 min-w-0">
        {showChapterTest ? (
          <div className="space-y-6">
            <div className="pb-5 border-b border-slate-200">
              <div className="text-xs text-slate-500 mb-1.5">
                {chapterLabel} · Đánh giá kết thúc chương
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">{chapter.chapterTest.title}</h1>
              <p className="text-sm text-slate-600 mt-2">{chapter.chapterTest.criteriaNote}</p>
              {savedChapterScore && (
                <p className="text-xs text-pass-700 mt-2 font-medium">
                  Điểm gần nhất đã lưu: {savedChapterScore.score}/{savedChapterScore.total} câu ({savedChapterScore.passed ? 'Đạt' : 'Chưa đạt'}) · Ngày {savedChapterScore.date}
                </p>
              )}
            </div>

            <QuizBlock
              key={`ct-${chapter.id}`}
              title={`Bài kiểm tra ${chapterLabel}`}
              questions={chapter.chapterTest.questions}
              passPercent={chapter.chapterTest.passScore}
              extraNote={`Thang điểm ${chapter.chapterTest.totalPoints} · Đạt từ ${chapter.chapterTest.passScore} điểm trở lên`}
              remediationList={chapter.chapterTest.remediationList}
              onSubmitScore={(score, total, passed) => onSaveQuizScore(`chapter-${chapter.id}`, score, total, passed)}
            />

            <div className="pt-4 flex flex-wrap justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowChapterTest(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-slate-300 rounded text-navy-900 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Quay lại bài học
              </button>
              {nextTarget && (
                <button
                  type="button"
                  onClick={() => {
                    setShowChapterTest(false);
                    onSelectLesson(nextTarget.chapter.id, nextTarget.lesson.id);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded hover:bg-navy-800 cursor-pointer"
                >
                  Sang bài {nextTarget.lesson.number}
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-[920px]">
            {/* Đầu bài học */}
            <header className="pb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-xs text-slate-500">
                  {chapterLabel} · {chapter.group} · {chapter.recommendedWeek}
                  {lesson.basis && ` · ${KNOWLEDGE_BASIS_LABEL[lesson.basis]}`}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrintLesson}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 rounded text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    In bài này
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleComplete(lesson.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isCompleted
                        ? 'bg-pass-50 text-pass-700 border border-pass-600/40'
                        : 'bg-navy-900 text-white hover:bg-navy-800'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isCompleted ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
                  </button>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 leading-tight">
                <span className="font-mono text-safety-600 mr-2.5 tabular-nums">{lesson.number}</span>
                {lesson.title}
              </h1>
            </header>

            {/* Lưu ý pháp lý của chương nếu có */}
            {chapter.legalNote && lesson.id === chapter.lessons[0].id && (
              <div className="mt-6 p-4 rounded border border-guide-600/30 bg-guide-50 text-xs text-guide-700 leading-relaxed flex gap-3">
                <BookOpen className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-navy-900 mb-0.5">Lưu ý kỹ thuật & pháp lý</strong>
                  {chapter.legalNote}
                </div>
              </div>
            )}

            {/* 2. Mục tiêu học tập */}
            <section className="mt-8">
              <h2 className="text-lg font-bold text-navy-900 mb-3">1. Mục tiêu học tập</h2>
              <ul className="space-y-2 text-[15px] text-slate-700 list-disc pl-5">
                {lesson.objectives.map((o, i) => (
                  <li key={i} className="leading-relaxed">{o}</li>
                ))}
              </ul>
            </section>

            {/* 3. Kiến thức cần biết */}
            <section className="mt-8">
              <h2 className="text-lg font-bold text-navy-900 mb-3">2. Kiến thức cần biết</h2>
              <div className="prose-book space-y-3">
                {lesson.knowledge.map((k, i) => (
                  <p key={i}>{k}</p>
                ))}
              </div>
            </section>

            {/* 4. Giải thích nguyên lý */}
            <section className="mt-8 p-5 rounded-md bg-navy-50 border border-slate-200">
              <h2 className="text-base font-bold text-navy-900 mb-2">3. Nguyên lý cốt lõi</h2>
              <p className="prose-book text-navy-900">{lesson.principle}</p>
            </section>

            {/* Bổ sung chuyên sâu theo quy cách 16 mục (Phần L): Khi áp dụng */}
            {lesson.whenToApply && (
              <section className="mt-6 p-4 rounded-md border border-slate-200 bg-white">
                <h3 className="text-xs font-bold text-navy-900 mb-1">Khi nào cần áp dụng?</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{lesson.whenToApply}</p>
              </section>
            )}

            {/* Bảng 13 phương pháp mốc căn xe (riêng bài A1.1) */}
            {lesson.id === 'a1-1' && (
              <section className="mt-8">
                <h2 className="text-lg font-bold text-navy-900 mb-2">
                  Bảng tổng hợp 13 phương pháp mốc căn xe từ ghế lái
                </h2>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                  Mỗi phương pháp ghi rõ căn cứ áp dụng và trả lời đủ 6 câu hỏi bắt buộc. Không dùng một mốc gắn trên kính lái làm quy chuẩn chung cho mọi xe.
                </p>
                <div className="space-y-4">
                  {REFERENCE_MARKER_METHODS_13.map((m) => (
                    <div key={m.id} className="border border-slate-200 rounded-md p-4 bg-white">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-3 border-b border-slate-100">
                        <h3 className="text-sm font-bold text-navy-900">
                          <span className="font-mono text-safety-600 mr-2 tabular-nums">
                            {String(m.order).padStart(2, '0')}.
                          </span>
                          {m.name}
                        </h3>
                        <span className="text-[11px] font-medium text-slate-500">
                          {KNOWLEDGE_BASIS_LABEL[m.basis]}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                        <div>
                          <dt className="font-semibold text-navy-900">1. Vị trí mốc trong tầm nhìn</dt>
                          <dd className="text-slate-700 mt-0.5 leading-relaxed">{m.locationInView}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-navy-900">2. Ý nghĩa khi đường/vật cắt mốc</dt>
                          <dd className="text-slate-700 mt-0.5 leading-relaxed">{m.meaningWhenAligned}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-navy-900">3. Tình huống dùng phù hợp</dt>
                          <dd className="text-slate-700 mt-0.5 leading-relaxed">{m.bestUseCase}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-safety-700">4. Trường hợp dễ gây nhầm lẫn</dt>
                          <dd className="text-slate-700 mt-0.5 leading-relaxed">{m.confusionRisk}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-navy-900">5. Áp dụng mọi xe hay phải hiệu chỉnh?</dt>
                          <dd className="text-slate-700 mt-0.5 leading-relaxed">{m.universalOrCalibrate}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-pass-700">6. Cách tự kiểm chứng sân tập</dt>
                          <dd className="text-slate-700 mt-0.5 leading-relaxed">{m.verifyMethod}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Bảng tham khảo tốc độ – RPM – cấp số (riêng bài B1.1) */}
            {lesson.id === 'b1-1' && (
              <section className="mt-8">
                <h2 className="text-lg font-bold text-navy-900 mb-2">
                  Bảng tham khảo tốc độ – vòng tua (RPM) – cấp số
                </h2>
                <p className="text-xs text-safety-700 mb-3 leading-relaxed">
                  Lưu ý: Số liệu dưới đây <strong>chỉ mang tính tham khảo</strong> cho ô tô số sàn máy xăng phổ thông (1.2L–1.6L). Tốc độ thực tế thay đổi theo tỷ số truyền, dung tích máy, số người chở và độ dốc đường.
                </p>
                <div className="overflow-x-auto border border-slate-200 rounded-md">
                  <table className="w-full text-xs text-left border-collapse min-w-[660px]">
                    <thead className="bg-navy-50 text-navy-900 border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold w-20">Cấp số</th>
                        <th className="py-2.5 px-3 font-semibold w-32">Tốc độ tham khảo</th>
                        <th className="py-2.5 px-3 font-semibold w-36">Vòng tua (RPM)</th>
                        <th className="py-2.5 px-3 font-semibold">Đặc tính & Khi dùng</th>
                        <th className="py-2.5 px-3 font-semibold">Cảnh báo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {GEAR_RPM_REFERENCE_TABLE.map((row) => (
                        <tr key={row.gear} className="align-top">
                          <td className="py-2.5 px-3 font-bold font-mono text-navy-900">{row.gear}</td>
                          <td className="py-2.5 px-3 font-mono tabular-nums text-slate-800">{row.speedRangeKmH}</td>
                          <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{row.rpmRange}</td>
                          <td className="py-2.5 px-3 text-slate-700 leading-snug">
                            <div className="font-semibold text-navy-900">{row.role}</div>
                            <div className="mt-0.5">{row.whenToUse}</div>
                          </td>
                          <td className="py-2.5 px-3 text-safety-700 leading-snug">{row.warning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Chuỗi hình ảnh trực quan từng bước của chương (mở mặc định ở bài đầu chương) */}
            {(() => {
              const seqs = getSequencesForChapter(chapter.id);
              if (seqs.length === 0) return null;
              const isFirstLesson = lesson.id === chapter.lessons[0].id;
              return (
                <section className="mt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h2 className="text-lg font-bold text-navy-900">
                      Chuỗi hình ảnh & Sơ đồ trực quan từng bước
                    </h2>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {seqs.length} chuỗi hình gắn với {chapterLabel}
                    </span>
                  </div>
                  {isFirstLesson ? (
                    seqs.map((seq) => (
                      <StepSequenceViewer key={`${chapter.id}-${seq.id}`} sequence={seq} />
                    ))
                  ) : (
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
                      <span>
                        Chuỗi ảnh minh họa từng bước của chương này nằm ở bài đầu tiên ({chapter.lessons[0].number} {chapter.lessons[0].title}).
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectLesson(chapter.id, chapter.lessons[0].id)}
                        className="px-3 py-1.5 rounded border border-slate-300 bg-white text-navy-900 font-semibold hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                      >
                        Mở chuỗi hình
                      </button>
                    </div>
                  )}
                </section>
              );
            })()}

            {/* 5. Hình minh họa */}
            {lesson.figureIds.length > 0 && (
              <section className="mt-8">
                <h2 className="text-lg font-bold text-navy-900 mb-1">4. Ảnh chụp thực tế & Ô chờ ảnh bổ sung</h2>
                {lesson.figureIds.map((fid) => (
                  <TechnicalDiagram key={fid} figureId={fid} />
                ))}
              </section>
            )}

            {/* Tích hợp bộ ảnh thật góc nhìn ghế lái ngay trong các bài căn xe trọng tâm */}
            {LESSON_REAL_SCENE_MAP[lesson.id] && (
              <section className="mt-8">
                <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-navy-900">
                  <Compass className="w-4 h-4 text-safety-600" />
                  Quan sát ảnh thật từ ghế lái (có bật/tắt đường kẻ mốc căn)
                </div>
                <RealAlignmentGallery
                  key={`rag-${lesson.id}`}
                  initialSceneId={LESSON_REAL_SCENE_MAP[lesson.id]}
                  compact
                  onOpenLesson={(targetLessonId) => onSelectLesson('ch-5', targetLessonId)}
                />
              </section>
            )}

            {/* 6. Hướng dẫn thao tác từng bước */}
            <section className="mt-8">
              <h2 className="text-lg font-bold text-navy-900 mb-3">5. Hướng dẫn thao tác từng bước</h2>
              <ol className="space-y-3">
                {lesson.steps.map((s, i) => (
                  <li key={i} className="flex gap-3.5 items-start">
                    <span className="font-mono text-xs font-bold w-6 h-6 rounded bg-navy-900 text-white flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <span className="prose-book text-[15.5px] leading-relaxed">{s}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Góc nhìn tài xế, Quan sát & căn xe, Ví dụ thực tế (Phần L) */}
            {(lesson.driverViewpoint || lesson.observationGuide || lesson.realExample) && (
              <section className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                {lesson.driverViewpoint && (
                  <div className="p-4 rounded-md border border-slate-200 bg-slate-50 text-xs">
                    <h3 className="font-bold text-navy-900 mb-1">Góc nhìn của tài xế</h3>
                    <p className="text-slate-700 leading-relaxed">{lesson.driverViewpoint}</p>
                  </div>
                )}
                {lesson.observationGuide && (
                  <div className="p-4 rounded-md border border-slate-200 bg-slate-50 text-xs">
                    <h3 className="font-bold text-navy-900 mb-1">Cách quan sát & căn xe</h3>
                    <p className="text-slate-700 leading-relaxed">{lesson.observationGuide}</p>
                  </div>
                )}
                {lesson.realExample && (
                  <div className="p-4 rounded-md border border-slate-200 bg-white text-xs md:col-span-2">
                    <h3 className="font-bold text-navy-900 mb-1">Ví dụ tình huống thực tế tại Việt Nam</h3>
                    <p className="text-slate-700 leading-relaxed">{lesson.realExample}</p>
                  </div>
                )}
              </section>
            )}

            {/* Mẹo tài xế phân loại rõ căn cứ (Phần L) */}
            {lesson.tips && lesson.tips.length > 0 && (
              <section className="mt-7 border border-slate-200 rounded-md overflow-hidden">
                <div className="px-4 py-2.5 bg-navy-50 border-b border-slate-200 text-xs font-bold text-navy-900">
                  Mẹo tài xế (phân loại rõ cơ sở kỹ thuật, kinh nghiệm & pháp luật)
                </div>
                <ul className="divide-y divide-slate-200 text-xs">
                  {lesson.tips.map((t, i) => (
                    <li key={i} className="p-3.5 flex flex-col sm:flex-row sm:items-start gap-2">
                      <span className="font-semibold text-navy-900 sm:w-40 shrink-0">
                        {KNOWLEDGE_BASIS_LABEL[t.basis]}
                      </span>
                      <div className="text-slate-700 leading-relaxed">
                        {t.text}
                        {t.note && <span className="block text-slate-500 mt-0.5 italic">{t.note}</span>}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Những điều tuyệt đối không nên làm (Phần L) */}
            {lesson.neverDo && lesson.neverDo.length > 0 && (
              <section className="mt-7 p-4 rounded-md border border-safety-600/40 bg-safety-50">
                <h3 className="text-xs font-bold text-safety-700 mb-2">Những điều tuyệt đối không nên làm</h3>
                <ul className="list-disc pl-5 space-y-1 text-xs text-safety-700 leading-relaxed">
                  {lesson.neverDo.map((nd, i) => (
                    <li key={i}>{nd}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Công cụ Bảng mốc căn cá nhân (riêng bài A4.1) */}
            {lesson.id === 'a4-1' && calibrationProfile && onChangeCalibrationProfile && (
              <section className="mt-8">
                <PersonalCalibrationTool
                  profile={calibrationProfile}
                  onChange={onChangeCalibrationProfile}
                />
              </section>
            )}

            {/* Lưu ý an toàn riêng */}
            {lesson.safetyNote && (
              <div className="mt-7 p-4 rounded border border-safety-600/40 bg-safety-50 text-sm text-safety-700 flex gap-3 leading-relaxed">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-1" />
                <div>
                  <strong className="font-semibold text-safety-700">Cảnh báo an toàn: </strong>
                  {lesson.safetyNote}
                </div>
              </div>
            )}

            {/* Lưu ý tổ chức bài tập an toàn cùng giáo viên (Phần L) */}
            {lesson.safetyPracticeNote && (
              <div className="mt-5 p-4 rounded border border-slate-200 bg-slate-50 text-xs text-slate-700 leading-relaxed">
                <strong className="text-navy-900">Điều kiện tập an toàn: </strong>
                {lesson.safetyPracticeNote}
              </div>
            )}

            {/* Ghi chú cần kiểm chứng thêm nếu có */}
            {lesson.verificationNote && (
              <div className="mt-5 p-4 rounded border border-slate-200 bg-white text-xs text-slate-600 leading-relaxed">
                <strong className="text-navy-900">Ghi chú kiểm chứng: </strong>
                {lesson.verificationNote}
              </div>
            )}

            {/* Lưu ý pháp lý riêng của bài */}
            {lesson.legalNote && (
              <div className="mt-5 p-4 rounded border border-guide-600/30 bg-guide-50 text-xs text-guide-700 flex gap-3 leading-relaxed">
                <BookOpen className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold text-navy-900">Quy định pháp luật liên quan: </strong>
                  {lesson.legalNote}
                </div>
              </div>
            )}

            {/* 7 & 8. Bài tập thực hành & số lần đề xuất */}
            <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border border-slate-200 rounded-md p-5 bg-slate-50">
              <div className="md:col-span-2">
                <h2 className="text-base font-bold text-navy-900 mb-1.5">6. Bài tập thực hành</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{lesson.practiceExercise}</p>
              </div>
              <div className="md:border-l md:border-slate-200 md:pl-4 pt-3 md:pt-0 border-t border-slate-200 md:border-t-0">
                <h3 className="text-xs font-semibold text-slate-500 mb-1">Số lần luyện tập đề xuất</h3>
                <p className="text-sm font-semibold text-navy-900">{lesson.recommendedReps}</p>
              </div>
            </section>

            {/* 9–11. Lỗi thường gặp, nguyên nhân, cách sửa */}
            <section className="mt-8">
              <h2 className="text-lg font-bold text-navy-900 mb-3">7. Lỗi thường gặp, nguyên nhân và cách sửa</h2>
              <div className="overflow-x-auto border border-slate-200 rounded-md">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-navy-50 text-navy-900 border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Lỗi thường gặp</th>
                      <th className="py-2.5 px-4 font-semibold">Nguyên nhân</th>
                      <th className="py-2.5 px-4 font-semibold">Cách sửa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {lesson.mistakes.map((m, i) => (
                      <tr key={i} className="align-top">
                        <td className="py-3 px-4 font-medium text-safety-700">{m.mistake}</td>
                        <td className="py-3 px-4 text-slate-600">{m.cause}</td>
                        <td className="py-3 px-4 text-navy-900">{m.fix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 12 & 13. Mẹo ghi nhớ & Tiêu chí đạt */}
            <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-md border border-slate-200 bg-safety-50">
                <h3 className="text-xs font-bold text-safety-700 mb-1.5">Mẹo ghi nhớ nhanh</h3>
                <p className="text-sm font-semibold text-navy-900 leading-relaxed">{lesson.memoryTip}</p>
              </div>
              <div className="p-4 rounded-md border border-slate-200 bg-pass-50">
                <h3 className="text-xs font-bold text-pass-700 mb-1.5">Tiêu chí đạt bài học</h3>
                <ul className="space-y-1 text-sm text-navy-900 list-disc pl-4">
                  {lesson.passCriteria.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 14 & 15. Câu hỏi kiểm tra & đáp án giải thích */}
            {lesson.quiz.length > 0 && (
              <section className="mt-10">
                <h2 className="text-lg font-bold text-navy-900 mb-3">8. Câu hỏi kiểm tra & Đáp án giải thích</h2>
                <QuizBlock
                  key={`quiz-${lesson.id}`}
                  title={`Ôn tập nhanh Bài ${lesson.number}`}
                  questions={lesson.quiz}
                  passPercent={100}
                  onSubmitScore={(score, total, passed) => onSaveQuizScore(`lesson-${lesson.id}`, score, total, passed)}
                />
              </section>
            )}

            {/* Điều hướng bài trước / tiếp */}
            <footer className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              {prevTarget ? (
                <button
                  type="button"
                  onClick={() => onSelectLesson(prevTarget.chapter.id, prevTarget.lesson.id)}
                  className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-navy-900 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>
                    <span className="block text-[11px] text-slate-400">Bài trước</span>
                    <span className="font-semibold">{prevTarget.lesson.number} {prevTarget.lesson.title}</span>
                  </span>
                </button>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-2">
                {lesson.id === chapter.lessons[chapter.lessons.length - 1].id && (
                  <button
                    type="button"
                    onClick={() => setShowChapterTest(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-safety-600 text-white hover:bg-safety-700 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Làm bài kiểm tra {chapterLabel}
                  </button>
                )}
                {nextTarget && (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextTarget.chapter.id, nextTarget.lesson.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-navy-900 text-white hover:bg-navy-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Bài {nextTarget.lesson.number}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </footer>
          </div>
        )}
      </article>
    </div>
  );
};
