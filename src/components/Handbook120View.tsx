import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  FileDown,
  Lightbulb,
  Link2,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_HANDBOOK_SCENARIOS,
  HANDBOOK_CHAPTERS,
  HANDBOOK_COMBINED_PDF_URL,
  filterHandbookScenarios,
  getHandbookChapterMeta,
  getHandbookScenariosByChapter,
  getHandbookStats,
} from '../data/handbook120Index';
import {
  HANDBOOK_ACTION_LABELS,
  type HandbookActionTag,
  type HandbookChapterNumber,
  type HandbookScenario,
} from '../types/handbook120';
import { Handbook3DVisual, type HandbookFrameMode } from './Handbook3DVisual';
import { ActionText } from './ActionText';

const READ_STORAGE_KEY = 'hoclaixe-handbook-120-read-v1';

const FRAME_MODES: HandbookFrameMode[] = ['pov-detect', 'controls', 'trajectory', 'stabilize'];
const FRAME_ROLE_LABEL: Record<HandbookFrameMode, string> = {
  'pov-detect': '1 · Nhận diện sớm',
  controls: '2 · Thao tác trên xe',
  trajectory: '3 · Quỹ đạo xử lý',
  stabilize: '4 · Ổn định & kiểm gương',
};

const ACTION_TAGS: HandbookActionTag[] = [
  'phanh',
  'nha-ga',
  'danh-lai',
  'nhuong-duong',
  'chuyen-lan',
];

function loadReadIds(): string[] {
  try {
    const raw = localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const valid = new Set(ALL_HANDBOOK_SCENARIOS.map((s) => s.id));
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string' && valid.has(id))
      : [];
  } catch {
    return [];
  }
}

interface Handbook120ViewProps {
  onClose: () => void;
  onOpenManualLesson: (lessonId: string) => void;
  onOpenRealWorld: () => void;
}

export const Handbook120View: React.FC<Handbook120ViewProps> = ({
  onClose,
  onOpenManualLesson,
  onOpenRealWorld,
}) => {
  const stats = useMemo(() => getHandbookStats(), []);
  const [readIds, setReadIds] = useState<string[]>(() => loadReadIds());
  const [activeChapter, setActiveChapter] = useState<HandbookChapterNumber>(1);
  const [activeId, setActiveId] = useState<string>(ALL_HANDBOOK_SCENARIOS[0].id);
  const [query, setQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<HandbookActionTag | 'all'>('all');
  const [readFilter, setReadFilter] = useState<'all' | 'read' | 'unread'>('all');
  const [zoomFrame, setZoomFrame] = useState<{ mode: HandbookFrameMode; label: string } | null>(null);
  const [showCombinedConfirm, setShowCombinedConfirm] = useState(false);

  const readSet = useMemo(() => new Set(readIds), [readIds]);

  useEffect(() => {
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readIds));
    } catch {
      // ignore storage errors
    }
  }, [readIds]);

  useEffect(() => {
    if (!zoomFrame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomFrame(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomFrame]);

  const chapterMeta = useMemo(() => getHandbookChapterMeta(activeChapter), [activeChapter]);

  const filteredInChapter = useMemo(
    () =>
      filterHandbookScenarios({
        chapter: query.trim() ? 'all' : activeChapter,
        query,
        action: actionFilter,
        readSet,
        readFilter,
      }),
    [activeChapter, query, actionFilter, readSet, readFilter],
  );

  const activeScenario: HandbookScenario | undefined = useMemo(() => {
    return (
      filteredInChapter.find((s) => s.id === activeId) ??
      filteredInChapter[0] ??
      ALL_HANDBOOK_SCENARIOS.find((s) => s.id === activeId)
    );
  }, [filteredInChapter, activeId]);

  const activeIndexInList = activeScenario
    ? filteredInChapter.findIndex((s) => s.id === activeScenario.id)
    : -1;
  const prevScenario = activeIndexInList > 0 ? filteredInChapter[activeIndexInList - 1] : undefined;
  const nextScenario =
    activeIndexInList >= 0 && activeIndexInList < filteredInChapter.length - 1
      ? filteredInChapter[activeIndexInList + 1]
      : undefined;

  const toggleRead = (id: string) => {
    setReadIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectChapter = (ch: HandbookChapterNumber) => {
    setActiveChapter(ch);
    const first = getHandbookScenariosByChapter(ch)[0];
    if (first) setActiveId(first.id);
    if (query.trim()) setQuery('');
  };

  const clearFilters = () => {
    setQuery('');
    setActionFilter('all');
    setReadFilter('all');
  };

  const handleJumpCrossRef = (sc: HandbookScenario) => {
    if (!sc.crossRef) return;
    if (sc.crossRef.source === 'manual-ah') {
      onOpenManualLesson(sc.crossRef.id);
    } else if (sc.crossRef.source === 'real-world') {
      onOpenRealWorld();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Tiêu đề & hành động PDF gộp */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Quay lại 8 nhóm A–H
          </button>
          <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#0F2942] leading-snug">
            Cẩm Nang Xử Lý 120 Tình Huống (6 Chương)
          </h1>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            {stats.chapters} chương · {stats.total} tình huống · Đã đọc {readIds.length}/{stats.total}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={chapterMeta.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-[#1E3A5F] whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            PDF Chương {chapterMeta.chapter} (20 bài)
          </a>
          <button
            type="button"
            onClick={() => setShowCombinedConfirm(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-[#0F2942] text-xs font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            PDF gộp 6 chương
          </button>
        </div>
      </div>

      {/* Hộp cảnh báo dung lượng khi tải bản gộp */}
      {showCombinedConfirm && (
        <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#7C2D12] max-w-2xl">
            <strong className="font-semibold">Lưu ý dung lượng:</strong> Bản gộp chứa đủ 120 bài (mỗi bài 1 trang). Nếu xem nhanh trên điện thoại bằng mạng di động, bạn nên tải riêng từng file <strong>PDF Chương 1–6</strong> cho nhẹ và mở nhanh.
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={HANDBOOK_COMBINED_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowCombinedConfirm(false)}
              className="px-3 py-1.5 rounded-lg bg-[#C2410C] text-white text-xs font-semibold hover:bg-[#9A3412] whitespace-nowrap"
            >
              Mở bản gộp 120 bài
            </a>
            <button
              type="button"
              onClick={() => setShowCombinedConfirm(false)}
              className="px-2.5 py-1.5 rounded-lg border border-[#FDBA74] bg-white text-[#9A3412] text-xs font-semibold cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* TẦNG 2: 6 CHƯƠNG CẨM NANG */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {HANDBOOK_CHAPTERS.map((ch) => {
          const isActive = ch.chapter === activeChapter && !query.trim();
          const chItems = getHandbookScenariosByChapter(ch.chapter);
          const doneCount = chItems.filter((s) => readSet.has(s.id)).length;
          return (
            <button
              key={ch.chapter}
              type="button"
              onClick={() => handleSelectChapter(ch.chapter)}
              className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F2942] border-[#0F2942] text-white'
                  : 'bg-white border-slate-200 text-[#0F2942] hover:bg-slate-50'
              }`}
            >
              <div className={`flex items-center justify-between text-[11px] font-mono font-semibold tabular-nums ${isActive ? 'text-[#FDBA74]' : 'text-[#0369A1]'}`}>
                <span>CH {ch.chapter}</span>
                <span>{doneCount}/20</span>
              </div>
              <div className="text-xs font-bold leading-snug mt-0.5">{ch.shortTitle}</div>
              <div className={`text-[10.5px] font-mono mt-0.5 tabular-nums ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                Mã {ch.range}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bộ lọc mã / từ khóa / thao tác */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-bold text-[#0F2942]">
            {query.trim()
              ? `Kết quả tìm "${query.trim()}" trên toàn bộ 6 chương`
              : `Chương ${chapterMeta.chapter}: ${chapterMeta.title}`}
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {filteredInChapter.length} bài hiển thị
          </span>
        </div>
        {!query.trim() && (
          <p className="text-xs text-slate-600 leading-relaxed">
            {chapterMeta.description} <strong className="text-[#0F2942]">Quy tắc vàng:</strong> {chapterMeta.goldenRule}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm mã (001–120) hoặc từ khóa..."
              className="w-full pl-8 pr-8 py-1.5 text-xs rounded-lg border border-slate-300 bg-[#F8FAFC] text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Xóa từ khóa"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value as HandbookActionTag | 'all')}
            aria-label="Lọc theo thao tác"
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-[#0F2942] font-medium"
          >
            <option value="all">Tất cả thao tác</option>
            {ACTION_TAGS.map((tag) => (
              <option key={tag} value={tag}>
                Thao tác: {HANDBOOK_ACTION_LABELS[tag]}
              </option>
            ))}
          </select>
          <select
            value={readFilter}
            onChange={(e) => setReadFilter(e.target.value as 'all' | 'read' | 'unread')}
            aria-label="Lọc trạng thái đọc"
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-[#0F2942] font-medium"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="unread">Chưa đọc</option>
            <option value="read">Đã đọc</option>
          </select>
        </div>
      </div>

      {/* TẦNG 3: DANH SÁCH 20 BÀI & TRANG CẨM NANG CHUẨN PDF */}
      {filteredInChapter.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">Không có tình huống nào khớp bộ lọc hiện tại.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-3.5 py-1.5 rounded-lg bg-[#0F2942] text-white text-xs font-semibold cursor-pointer"
          >
            Xóa bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Cột trái: Danh sách mã 001–120 */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-3.5 py-2.5 border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Danh sách bài ({filteredInChapter.length})
            </div>
            <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
              {filteredInChapter.map((sc) => {
                const isSelected = activeScenario?.id === sc.id;
                const isRead = readSet.has(sc.id);
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveId(sc.id)}
                    className={`w-full text-left px-3.5 py-2.5 transition-colors flex items-start gap-2.5 cursor-pointer ${
                      isSelected ? 'bg-[#F0F9FF]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold tabular-nums shrink-0 mt-0.5 ${
                        isSelected ? 'text-[#0369A1]' : 'text-slate-500'
                      }`}
                    >
                      {sc.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className={`text-[13px] leading-snug ${isSelected ? 'font-bold text-[#0F2942]' : 'font-medium text-slate-800'}`}>
                        {sc.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {sc.primaryActions.map((a) => HANDBOOK_ACTION_LABELS[a]).join(' · ')}
                        {sc.crossRef ? ` · Gốc: ${sc.crossRef.id.toUpperCase()}` : ''}
                      </div>
                    </div>
                    {isRead && (
                      <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-label="Đã đọc" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cột phải: Nội dung chi tiết chuẩn format PDF cẩm nang A–H */}
          {activeScenario && (
            <article className="lg:col-span-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
              {/* Header bài */}
              <div className="p-5 sm:p-6 border-b border-slate-200 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[#0369A1] tabular-nums">
                    CHƯƠNG {activeScenario.chapter} · MÃ {activeScenario.code} · {activeScenario.roadType}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleRead(activeScenario.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                      readSet.has(activeScenario.id)
                        ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#047857]'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {readSet.has(activeScenario.id) ? 'Đã đọc' : 'Đánh dấu đã đọc'}
                  </button>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F2942] leading-snug">
                  {activeScenario.title}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span>
                    <strong className="text-[#0F2942]">Thao tác chính:</strong>{' '}
                    {activeScenario.primaryActions.map((a) => HANDBOOK_ACTION_LABELS[a]).join(' · ')}
                  </span>
                  {activeScenario.crossRef && (
                    <button
                      type="button"
                      onClick={() => handleJumpCrossRef(activeScenario)}
                      className="inline-flex items-center gap-1 font-semibold text-[#0369A1] hover:underline cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      Liên kết bài gốc: {activeScenario.crossRef.label}
                    </button>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* 1. Tín hiệu nhận diện sớm */}
                <section className="rounded-lg border border-[#FDBA74] bg-[#FFF7ED] p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                    <Eye className="w-3.5 h-3.5" /> Tín hiệu nhận diện sớm
                  </div>
                  <p className="text-[14.5px] text-[#0F172A] leading-relaxed">
                    <ActionText text={activeScenario.earlyCues} />
                  </p>
                </section>

                {/* 2. Bộ 4 khung minh họa 3D phối cảnh vector (bấm để phóng to) */}
                <section className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#0369A1]" />
                      Hình minh họa (4 bước)
                    </h3>
                    <span className="text-[11px] text-slate-500">Bấm khung để phóng to</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FRAME_MODES.map((mode, idx) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setZoomFrame({ mode, label: activeScenario.frameLabels[idx] })}
                        className="group text-left rounded-lg border border-slate-200 bg-[#F8FAFC] overflow-hidden hover:border-[#0369A1] transition-colors cursor-pointer"
                      >
                        <div className="px-2.5 py-1.5 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between text-[11px] font-semibold text-[#0F2942]">
                          <span>{FRAME_ROLE_LABEL[mode]}</span>
                          <Maximize2 className="w-3 h-3 text-slate-400 group-hover:text-[#0369A1]" />
                        </div>
                        <div className="p-2">
                          <Handbook3DVisual visual={activeScenario.visual} mode={mode} aspect="4:3" />
                        </div>
                        <div className="px-2.5 pb-2 text-xs font-medium text-slate-700">
                          {activeScenario.frameLabels[idx]}
                        </div>
                      </button>
                    ))}
                  </div>
                </section>

                {/* 3. Bảng tham chiếu thao tác trên xe */}
                <section className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
                    Bảng thao tác trên xe
                  </h3>
                  <div className="rounded-lg border border-[#7DD3FC] overflow-hidden">
                    <table className="w-full text-sm border-collapse">
                      <tbody className="divide-y divide-[#BAE6FD]">
                        {[
                          ['Chân trái (Côn)', activeScenario.controlsTable.clutchLeft],
                          ['Chân phải (Ga / Phanh)', activeScenario.controlsTable.rightFoot],
                          ['Tay số sàn', activeScenario.controlsTable.gear],
                          ['Xi-nhan / Đèn / Còi', activeScenario.controlsTable.signalLight],
                          ['Góc đánh lái / Quan sát', activeScenario.controlsTable.steering],
                        ].map(([k, v]) => (
                          <tr key={k}>
                            <th className="w-[34%] bg-[#F0F9FF] text-left px-3.5 py-2 text-xs font-bold text-[#0F2942] align-top">
                              {k}
                            </th>
                            <td className="px-3.5 py-2 text-[13.5px] text-slate-800 bg-white leading-snug">
                              <ActionText text={v} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 4. Hướng xử lý chuẩn — Cách làm từng bước */}
                <section className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#0369A1]" />
                    Cách làm từng bước
                  </h3>
                  <ol className="space-y-2.5">
                    {activeScenario.handlingSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-md bg-[#0F2942] text-white text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {i + 1}
                        </span>
                        <span className="text-[15px] text-[#0F172A] leading-relaxed">
                          <ActionText text={step} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* 5. Mẹo thực tế tài xế lâu năm */}
                <section className="rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#047857]">
                    <Lightbulb className="w-3.5 h-3.5" /> Mẹo thực tế của tài xế lâu năm
                  </div>
                  <ul className="space-y-1.5 text-[14px] text-[#064E3B] leading-relaxed list-disc pl-5">
                    {activeScenario.driverProTips.map((tip, i) => (
                      <li key={i}>
                        <ActionText text={tip} />
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 6. Lỗi thao tác hay gặp & cách sửa */}
                <section className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                    <AlertTriangle className="w-3.5 h-3.5" /> Lỗi thao tác hay gặp & cách sửa
                  </div>
                  <div className="space-y-2 text-[14px] text-[#0F172A] leading-relaxed">
                    {activeScenario.mistakesAndFixes.map((p, i) => (
                      <div key={i}>
                        <strong className="text-[#991B1B]">Lỗi:</strong> {p.mistake}{' '}
                        <span className="text-[#047857] font-semibold">→ Sửa nhanh:</span> {p.quickFix}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Điểm khác biệt (AI Dedup) */}
                {activeScenario.distinctFrom && (
                  <p className="text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <strong className="text-[#0F2942]">Điểm khác biệt so với bài gốc:</strong>{' '}
                    {activeScenario.distinctFrom}
                  </p>
                )}

                {/* Điều hướng bài trước / sau */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200">
                  {prevScenario ? (
                    <button
                      type="button"
                      onClick={() => setActiveId(prevScenario.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0F2942] hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Mã {prevScenario.code}
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextScenario && (
                    <button
                      type="button"
                      onClick={() => setActiveId(nextScenario.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-[#1E3A5F] cursor-pointer"
                    >
                      Tiếp: Mã {nextScenario.code}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          )}
        </div>
      )}

      {/* Modal phóng to khung minh họa 3D */}
      {zoomFrame && activeScenario && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          onClick={() => setZoomFrame(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <div className="text-sm font-bold text-[#0F2942]">
                Mã {activeScenario.code} · {FRAME_ROLE_LABEL[zoomFrame.mode]} — {zoomFrame.label}
              </div>
              <button
                type="button"
                onClick={() => setZoomFrame(null)}
                className="p-1 rounded-md hover:bg-slate-100 text-slate-600 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#F8FAFC]">
              <Handbook3DVisual visual={activeScenario.visual} mode={zoomFrame.mode} aspect="16:9" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
