import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileDown,
  Maximize2,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  BRAKING_CORE_QAS,
  MASTERY_COMBINED_PDF_URL,
  MASTERY_LESSONS_BY_MODULE,
  MASTERY_MODULES,
  VIOS_11_ALIGNMENT_METHODS,
  filterMasteryLessons,
  getMasteryModuleMeta,
} from '../data/masteryKIndex';
import { MASTERY_AUDIT_REPORT } from '../data/masteryKAudit';
import {
  EVIDENCE_BASIS_STYLE,
  type EvidenceBasis,
  type MasteryLesson,
  type MasteryModuleId,
  type MasteryVisualSpec,
} from '../types/masteryK';
import { MasteryKVisual } from './MasteryKVisual';
import { ViosCalibrationLab } from './ViosCalibrationLab';

const READ_STORAGE_KEY = 'hoclaixe_mastery_k_read_v1';

const EVIDENCE_OPTIONS: Array<EvidenceBasis | 'all'> = [
  'all',
  'Quy định bắt buộc',
  'Kỹ thuật lái xe',
  'Kinh nghiệm thực hành',
  'Mẹo tham khảo',
  'Kỹ thuật nâng cao',
];

function loadReadIds(): string[] {
  try {
    const raw = localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface MasteryKViewProps {
  onClose?: () => void;
  onJumpToManualLesson?: (id: string) => void;
  onOpenRealWorld?: () => void;
  onOpenHandbook120?: () => void;
}

export const MasteryKView: React.FC<MasteryKViewProps> = ({
  onJumpToManualLesson,
  onOpenRealWorld,
  onOpenHandbook120,
}) => {
  const [activeModule, setActiveModule] = useState<MasteryModuleId>('K1');
  const [showAuditTab, setShowAuditTab] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [evidenceFilter, setEvidenceFilter] = useState<EvidenceBasis | 'all'>('all');
  const [readIds, setReadIds] = useState<string[]>(loadReadIds);
  const [activeLessonId, setActiveLessonId] = useState<string>('K1.01');
  const [zoomVisual, setZoomVisual] = useState<MasteryVisualSpec | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readIds));
    } catch {
      // ignore storage errors
    }
  }, [readIds]);

  useEffect(() => {
    if (!zoomVisual) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomVisual(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomVisual]);

  const moduleMeta = useMemo(() => getMasteryModuleMeta(activeModule), [activeModule]);
  const moduleLessons = useMemo(
    () => MASTERY_LESSONS_BY_MODULE[activeModule],
    [activeModule]
  );
  const filteredLessons = useMemo(
    () => filterMasteryLessons(moduleLessons, searchQuery, evidenceFilter),
    [moduleLessons, searchQuery, evidenceFilter]
  );

  const activeLesson: MasteryLesson = useMemo(() => {
    return (
      moduleLessons.find((l) => l.id === activeLessonId) ??
      filteredLessons[0] ??
      moduleLessons[0]
    );
  }, [moduleLessons, activeLessonId, filteredLessons]);

  const activeIndex = moduleLessons.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = activeIndex > 0 ? moduleLessons[activeIndex - 1] : undefined;
  const nextLesson =
    activeIndex >= 0 && activeIndex < moduleLessons.length - 1
      ? moduleLessons[activeIndex + 1]
      : undefined;

  const isRead = readIds.includes(activeLesson.id);
  const toggleRead = (id: string) => {
    setReadIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSelectModule = (id: MasteryModuleId) => {
    setShowAuditTab(false);
    setActiveModule(id);
    setSearchQuery('');
    setEvidenceFilter('all');
    const first = MASTERY_LESSONS_BY_MODULE[id][0];
    if (first) setActiveLessonId(first.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalRead = readIds.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Đầu trang chuyên đề K1–K6 */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#0369A1]">
            6 chuyên đề nâng cao · 104 bài hướng dẫn thực hành
          </div>
          <h1 className="text-2xl sm:text-[26px] font-bold text-[#0F2942] mt-1 leading-tight">
            {showAuditTab
              ? 'Báo cáo kiểm toán chống trùng lặp 6 tiêu chí'
              : `${moduleMeta.code} — ${moduleMeta.title}`}
          </h1>
          <p className="text-[14px] text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
            {showAuditTab
              ? 'Đối chiếu toàn bộ 104 bài chuyên đề K1–K6 với 67 bài A–H, 18 tình huống thực tế và 120 bài cẩm nang sẵn có.'
              : moduleMeta.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!showAuditTab && (
            <a
              href={moduleMeta.pdfUrl}
              download={moduleMeta.pdfFilename}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F2942] text-white text-[13px] font-semibold hover:bg-[#193B5C] whitespace-nowrap shrink-0"
            >
              <FileDown className="w-4 h-4" />
              Tải PDF {moduleMeta.code} ({moduleMeta.lessonCount} bài)
            </a>
          )}
          <a
            href={MASTERY_COMBINED_PDF_URL}
            download="cam-nang-chuyen-de-k1-k6.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-[#0F2942] text-[13px] font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <FileDown className="w-4 h-4 text-[#D95F02]" />
            Tải PDF tổng hợp K1–K6
          </a>
        </div>
      </div>

      {/* Thanh chuyển 6 chuyên đề + tab kiểm toán */}
      <div className="flex flex-wrap items-center gap-2">
        {MASTERY_MODULES.map((m) => {
          const active = !showAuditTab && activeModule === m.id;
          const doneCount = MASTERY_LESSONS_BY_MODULE[m.id].filter((l) =>
            readIds.includes(l.id)
          ).length;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectModule(m.id)}
              className={`px-3 py-2 rounded-lg border text-[13px] font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="font-mono">{m.code}</span>
              <span>{m.shortTitle}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  active ? 'text-slate-200' : 'text-slate-500'
                }`}
              >
                {doneCount}/{m.lessonCount}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => {
            setShowAuditTab(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-3 py-2 rounded-lg border text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            showAuditTab
              ? 'border-[#0369A1] bg-[#E0F2FE] text-[#0F2942]'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          Kiểm toán trùng lặp
        </button>
        <span className="ml-auto text-[12px] text-slate-500 font-mono tabular-nums whitespace-nowrap">
          Đã đọc {totalRead}/104 bài
        </span>
      </div>

      {/* ===== NỘI DUNG TAB KIỂM TOÁN ===== */}
      {showAuditTab ? (
        <AuditTabContent onOpenLesson={(mId, lId) => {
          setShowAuditTab(false);
          setActiveModule(mId);
          setActiveLessonId(lId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />
      ) : (
        <>
          {/* Quy tắc vàng chuyên đề */}
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px]">
            <span className="font-bold text-[#D95F02] whitespace-nowrap">Quy tắc nhớ nhanh:</span>
            <span className="text-[#0F2942] font-medium">{moduleMeta.goldenRule}</span>
          </div>

          {/* K2: 8 câu hỏi cốt lõi về phanh & ABS */}
          {activeModule === 'K2' && (
            <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
                <h2 className="text-[16px] font-bold text-[#0F2942]">
                  8 câu hỏi cốt lõi về phanh, côn và ABS
                </h2>
                <p className="text-[12.5px] text-slate-600 mt-0.5">
                  Đọc nhanh trước khi vào từng tình huống để nắm rõ nguyên tắc nền.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                {BRAKING_CORE_QAS.map((qa) => (
                  <div key={qa.id} className="p-4 border-b border-slate-100">
                    <div className="text-[14px] font-bold text-[#0F2942] leading-snug">
                      {qa.question}
                    </div>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-[#065F46] leading-relaxed">
                      {qa.shortAnswer}
                    </p>
                    <p className="mt-1 text-[12.5px] text-slate-600 leading-relaxed">
                      {qa.explanation}
                    </p>
                    <div className="mt-1.5 text-[12px] text-[#B91C1C]">
                      Hay vướng: {qa.commonTrap}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* K5: Phòng căn xe Vios tương tác + Bảng 11 phương pháp */}
          {activeModule === 'K5' && (
            <div className="space-y-5">
              <ViosCalibrationLab />
              <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
                  <h2 className="text-[16px] font-bold text-[#0F2942]">
                    So sánh 11 phương pháp căn xe trên Toyota Vios 2014–2018
                  </h2>
                  <p className="text-[12.5px] text-slate-600 mt-0.5">
                    Phân biệt rõ mốc ban đầu, điều kiện hiệu chỉnh và giới hạn điểm mù của từng cách căn.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[820px]">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/50 text-[11.5px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-2.5 px-4">Phương pháp</th>
                        <th className="py-2.5 px-3">Hợp nhất khi</th>
                        <th className="py-2.5 px-3">Mốc ban đầu</th>
                        <th className="py-2.5 px-3">Điểm mù / giới hạn</th>
                        <th className="py-2.5 px-3">Độ tin cậy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[12.5px]">
                      {VIOS_11_ALIGNMENT_METHODS.map((m) => (
                        <tr key={m.id} className="align-top hover:bg-slate-50/60">
                          <td className="py-3 px-4 font-semibold text-[#0F2942] w-[240px]">
                            <div>{m.name}</div>
                            <div className="text-[11.5px] font-normal text-slate-500 mt-0.5 leading-snug">
                              {m.howItWorks}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-slate-700 w-[160px]">{m.bestFor}</td>
                          <td className="py-3 px-3 text-slate-700">
                            <div>{m.initialCue}</div>
                            <div className="text-[11.5px] text-[#0369A1] mt-0.5">
                              Chỉnh lại: {m.calibrationNote}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-[#991B1B] w-[210px]">{m.blindSpotOrLimit}</td>
                          <td
                            className={`py-3 px-3 font-bold whitespace-nowrap ${
                              m.reliability === 'Cao'
                                ? 'text-[#047857]'
                                : m.reliability === 'Trung bình'
                                ? 'text-[#B84E00]'
                                : 'text-slate-600'
                            }`}
                          >
                            {m.reliability}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* Bố cục chính: Danh sách bài trái + Bài đọc chi tiết phải */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Danh sách bài bên trái */}
            <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="p-3 border-b border-slate-200 space-y-2.5 bg-slate-50/60">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Tìm trong ${moduleMeta.code}...`}
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-[13px] focus:outline-none focus:border-[#0369A1]"
                  />
                </div>
                <select
                  value={evidenceFilter}
                  onChange={(e) => setEvidenceFilter(e.target.value as EvidenceBasis | 'all')}
                  aria-label="Lọc theo nhãn căn cứ"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[12.5px] text-slate-700 focus:outline-none focus:border-[#0369A1]"
                >
                  {EVIDENCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === 'all' ? 'Tất cả nhãn căn cứ' : opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="max-h-[70vh] overflow-y-auto divide-y divide-slate-100">
                {filteredLessons.length === 0 ? (
                  <div className="p-4 text-[13px] text-slate-500">Không tìm thấy bài phù hợp.</div>
                ) : (
                  filteredLessons.map((lesson) => {
                    const active = lesson.id === activeLesson.id;
                    const done = readIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`w-full text-left px-3.5 py-3 flex items-start gap-2.5 cursor-pointer transition-colors ${
                          active ? 'bg-[#0F2942] text-white' : 'hover:bg-slate-50 text-[#0F2942]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11.5px] font-semibold mt-0.5 shrink-0 tabular-nums ${
                            active ? 'text-[#7DD3FC]' : 'text-slate-500'
                          }`}
                        >
                          {lesson.id}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-[13px] font-semibold leading-snug">
                            {lesson.title}
                          </div>
                          <div
                            className={`text-[11px] mt-1 ${
                              active ? 'text-slate-300' : EVIDENCE_BASIS_STYLE[lesson.evidenceBasis]
                            }`}
                          >
                            {lesson.evidenceBasis}
                          </div>
                        </div>
                        {done && (
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              active ? 'text-[#6EE7B7]' : 'text-[#047857]'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Chi tiết bài học bên phải */}
            <article className="lg:col-span-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
              {/* Header bài */}
              <div className="p-5 sm:p-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-mono font-bold text-[#0F2942]">{activeLesson.id}</span>
                    <span className="text-slate-300">·</span>
                    <span className={`font-semibold ${EVIDENCE_BASIS_STYLE[activeLesson.evidenceBasis]}`}>
                      {activeLesson.evidenceBasis}
                    </span>
                    {activeLesson.legalSource && (
                      <>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-600 font-medium">{activeLesson.legalSource}</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleRead(activeLesson.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      isRead
                        ? 'border-emerald-300 bg-emerald-50 text-[#047857]'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isRead ? 'Đã học xong' : 'Đánh dấu đã học'}
                  </button>
                </div>
                <h2 className="text-xl sm:text-[23px] font-bold text-[#0F2942] mt-2 leading-snug">
                  {activeLesson.title}
                </h2>
                <p className="mt-2.5 prose-book text-[15px] text-slate-700 leading-relaxed">
                  {activeLesson.context}
                </p>
              </div>

              <div className="p-5 sm:p-6 space-y-6">
                {/* Bộ hình minh họa đa góc */}
                {activeLesson.visuals.length > 0 && (
                  <div className="space-y-4">
                    {activeLesson.visuals.map((v) => (
                      <div key={v.id} className="relative group">
                        <MasteryKVisual spec={v} />
                        <button
                          type="button"
                          onClick={() => setZoomVisual(v)}
                          aria-label="Phóng to hình minh họa"
                          className="absolute top-1.5 right-24 sm:right-32 p-1 rounded border border-slate-200 bg-white/95 text-slate-600 hover:text-[#0F2942] opacity-80 group-hover:opacity-100 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Điểm yếu thường gặp */}
                {activeLesson.beginnerProblem && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-slate-500">
                      Người mới hay gặp chuyện gì?
                    </div>
                    <p className="mt-1 text-[14px] text-slate-800 leading-relaxed">
                      {activeLesson.beginnerProblem}
                    </p>
                  </div>
                )}

                {/* Quan sát / Bàn đạp / Hộp số / Vô lăng */}
                {(activeLesson.observation || activeLesson.pedals || activeLesson.gearUsage || activeLesson.steering) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeLesson.observation && <InfoCell label="Mắt cần quan sát" text={activeLesson.observation} />}
                    {activeLesson.pedals && <InfoCell label="Chân ga · phanh · côn" text={activeLesson.pedals} />}
                    {activeLesson.gearUsage && <InfoCell label="Sử dụng số" text={activeLesson.gearUsage} />}
                    {activeLesson.steering && <InfoCell label="Vô lăng" text={activeLesson.steering} />}
                  </div>
                )}

                {/* Bảng 9 câu hỏi bắt buộc riêng cho K1 */}
                {activeLesson.corner9 && (
                  <section className="rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[12px] font-bold uppercase tracking-wider text-[#0F2942]">
                      Trả lời nhanh 9 câu hỏi vào cua
                    </div>
                    <div className="divide-y divide-slate-100 text-[13.5px]">
                      {[
                        ['1. Mắt nhìn đâu?', activeLesson.corner9.lookWhere],
                        ['2. Khi nào giảm ga?', activeLesson.corner9.releaseGasWhen],
                        ['3. Có cần phanh không?', activeLesson.corner9.needBrake],
                        ['4. Đi số nào?', activeLesson.corner9.whichGear],
                        ['5. Lúc nào bắt đầu đánh lái?', activeLesson.corner9.startSteerWhen],
                        ['6. Đánh nhanh hay chậm?', activeLesson.corner9.steerSpeed],
                        ['7. Khi nào trả lái?', activeLesson.corner9.unwindWhen],
                        ['8. Khi nào tăng ga lại?', activeLesson.corner9.reapplyGasWhen],
                        ['9. Lỗi người mới hay gặp?', activeLesson.corner9.beginnerMistakes],
                      ].map(([q, a]) => (
                        <div key={q} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 py-2.5">
                          <div className="sm:col-span-4 font-semibold text-[#0F2942]">{q}</div>
                          <div className="sm:col-span-8 text-slate-700 leading-relaxed">{a}</div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Trình tự thao tác từng bước */}
                <section>
                  <h3 className="text-[15px] font-bold text-[#0F2942] mb-2.5">
                    Thứ tự thao tác từng bước
                  </h3>
                  <ol className="space-y-2.5">
                    {activeLesson.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#0F2942] text-white text-[12px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-[14.5px] text-slate-800 leading-relaxed pt-0.5">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Tại sao phải làm như vậy */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4">
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#0369A1]">
                      Tại sao phải làm như vậy?
                    </div>
                    <p className="mt-1.5 text-[13.5px] text-[#0F2942] leading-relaxed">
                      {activeLesson.whyItMatters}
                    </p>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#047857]">
                      Dấu hiệu em làm đúng
                    </div>
                    <p className="mt-1.5 text-[13.5px] text-[#065F46] leading-relaxed">
                      {activeLesson.rightSigns}
                    </p>
                  </div>
                </div>

                {/* Lỗi hay gặp & cách sửa */}
                {activeLesson.mistakesAndFixes.length > 0 && (
                  <section>
                    <h3 className="text-[15px] font-bold text-[#0F2942] mb-2">
                      Lỗi hay gặp & cách sửa ngay
                    </h3>
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                      {activeLesson.mistakesAndFixes.map((mf, i) => (
                        <div key={i} className="grid grid-cols-1 sm:grid-cols-2 bg-white">
                          <div className="p-3.5 bg-red-50/40 text-[13.5px] text-[#991B1B]">
                            <span className="font-bold">Sai: </span>
                            {mf.mistake}
                          </div>
                          <div className="p-3.5 bg-emerald-50/40 text-[13.5px] text-[#065F46] border-t sm:border-t-0 sm:border-l border-slate-200">
                            <span className="font-bold">Sửa: </span>
                            {mf.fix}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Lời thầy nhắc & lưu ý an toàn */}
                <div className="space-y-3">
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4">
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#B84E00]">
                      Lời thầy nhắc ngắn gọn
                    </div>
                    <p className="mt-1 prose-book text-[15px] text-[#78350F] italic leading-relaxed">
                      “{activeLesson.teacherTip}”
                    </p>
                  </div>
                  <div className="rounded-lg border border-red-200 bg-red-50/60 p-3.5 flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <p className="text-[13px] text-[#7F1D1D] leading-relaxed">
                      <strong className="font-semibold">Lưu ý an toàn: </strong>
                      {activeLesson.safetyNote}
                      {activeLesson.limitsAndConditions && (
                        <span className="block mt-1 text-[#991B1B]">
                          Giới hạn áp dụng: {activeLesson.limitsAndConditions}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Đối chiếu bài gốc */}
                {activeLesson.crossRefs.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-[12px]">
                    <span className="font-semibold text-slate-500">Liên kết tài liệu gốc:</span>
                    {activeLesson.crossRefs.map((ref, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (ref.source === 'manual-ah' && onJumpToManualLesson) {
                            onJumpToManualLesson(ref.id.toLowerCase());
                          } else if (ref.source === 'real-world' && onOpenRealWorld) {
                            onOpenRealWorld();
                          } else if (ref.source === 'handbook-120' && onOpenHandbook120) {
                            onOpenHandbook120();
                          }
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-[#0369A1] hover:bg-sky-50 cursor-pointer"
                      >
                        <ExternalLink className="w-3 h-3" />
                        {ref.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Điều hướng bài trước / sau */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200">
                  {prevLesson ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveLessonId(prevLesson.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-[13px] font-medium text-[#0F2942] hover:bg-slate-50 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">{prevLesson.id} · </span>
                      <span>Bài trước</span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveLessonId(nextLesson.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F2942] text-white text-[13px] font-semibold hover:bg-[#193B5C] cursor-pointer"
                    >
                      <span>Bài tiếp</span>
                      <span className="hidden sm:inline"> · {nextLesson.id}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          </div>
        </>
      )}

      {/* Hộp phóng to hình minh họa */}
      {zoomVisual && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4"
          onClick={() => setZoomVisual(null)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200">
              <span className="text-[14px] font-bold text-[#0F2942]">{zoomVisual.title}</span>
              <button
                type="button"
                onClick={() => setZoomVisual(null)}
                className="p-1 text-slate-500 hover:text-[#0F2942] cursor-pointer"
                aria-label="Đóng phóng to"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <MasteryKVisual spec={zoomVisual} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function InfoCell({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3.5 bg-white">
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </div>
      <p className="mt-1 text-[13.5px] text-slate-800 leading-relaxed">{text}</p>
    </div>
  );
}

const AuditTabContent: React.FC<{
  onOpenLesson: (mId: MasteryModuleId, lId: string) => void;
}> = ({ onOpenLesson }) => {
  const report = MASTERY_AUDIT_REPORT;
  return (
    <div className="space-y-5">
      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11.5px] text-slate-500">Tài liệu gốc giữ nguyên</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0F2942] mt-1">
            {report.originalCounts.totalOriginal}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1">
            {report.originalCounts.manualAH} A–H · {report.originalCounts.realWorld} thực tế · {report.originalCounts.handbook120} cẩm nang
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11.5px] text-slate-500">Bài chuyên đề K1–K6 mới</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0369A1] mt-1">
            {report.totalNewLessons}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1">
            {report.totalVisualFrames} hình minh họa đa góc
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11.5px] text-slate-500">Mới hoàn toàn / Mở rộng sâu</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#047857] mt-1">
            {report.newUniqueCount} / {report.upgradedReferenceCount}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1">
            Trùng hoàn toàn: {report.classificationSummary['Trùng hoàn toàn']}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11.5px] text-slate-500">Kiểm định ảnh gốc</div>
          <div
            className={`text-2xl font-bold mt-1 ${
              report.originalImageAuditPassed ? 'text-[#047857]' : 'text-[#DC2626]'
            }`}
          >
            {report.originalImageAuditPassed ? 'Đạt chuẩn' : 'Cần kiểm'}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-1">77 ảnh gốc giữ nguyên vẹn</div>
        </div>
      </div>

      {/* Phân loại 5 nhóm */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-[15px] font-bold text-[#0F2942] mb-3">
          Phân loại 6 tiêu chí (bối cảnh · kỹ năng · thao tác · nguyên nhân nguy · hướng xử lý · kết quả)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-[13px]">
          {Object.entries(report.classificationSummary).map(([k, v]) => (
            <div key={k} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <div className="text-[11.5px] text-slate-600 leading-snug">{k}</div>
              <div className="text-xl font-bold font-mono tabular-nums text-[#0F2942] mt-1">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Khoảng trống đã bổ sung */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-[15px] font-bold text-[#0F2942] mb-2.5">
          Các lỗ hổng lớn đã được lấp đầy
        </h2>
        <ul className="space-y-1.5 text-[13.5px] text-slate-700 list-disc pl-5">
          {report.filledGaps.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>

      {/* Bảng chi tiết 104 bài */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 bg-slate-50/70 text-[14px] font-bold text-[#0F2942]">
          Bảng đối chiếu toàn bộ {report.allEntries.length} bài K1–K6
        </div>
        <div className="overflow-x-auto max-h-[55vh] overflow-y-auto">
          <table className="w-full text-left border-collapse min-w-[780px] text-[12.5px]">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-2.5 px-3">Mã</th>
                <th className="py-2.5 px-3">Bài chuyên đề</th>
                <th className="py-2.5 px-3">Phân loại</th>
                <th className="py-2.5 px-3">Bài gốc gần nhất</th>
                <th className="py-2.5 px-3">Xử lý</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.allEntries.map((row) => (
                <tr key={row.newId} className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-mono font-semibold text-[#0369A1] whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(row.moduleId, row.newId)}
                      className="hover:underline cursor-pointer"
                    >
                      {row.newId}
                    </button>
                  </td>
                  <td className="py-2 px-3 font-medium text-[#0F2942]">{row.title}</td>
                  <td className="py-2 px-3 text-slate-700 whitespace-nowrap">{row.classification}</td>
                  <td className="py-2 px-3 text-slate-600">
                    {row.closestExistingId
                      ? `${row.closestExistingId} — ${row.closestExistingTitle} (${Math.round(
                          row.similarityScore * 100
                        )}%)`
                      : 'Chưa có bài gốc tương đương'}
                  </td>
                  <td className="py-2 px-3 text-slate-600">{row.actionTaken}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
