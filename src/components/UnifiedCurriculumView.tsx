import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileDown,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  BRAKING_CORE_QAS,
  UNIFIED_CHAPTERS,
  UNIFIED_PDF_URL,
  UNIFIED_TOTAL_STATS,
  searchUnifiedItems,
} from '../data/unifiedCurriculum';
import {
  DEFAULT_VIOS_CALIBRATION,
  computeViosCalibration,
  type DriverCalibrationParams,
} from '../data/viosGeometry';
import type { Supplemental3DId, UnifiedChapterNumber } from '../types/unifiedCurriculum';
import { Supplemental3DVisual } from './Supplemental3DVisual';
import { UnifiedItemCard } from './UnifiedItemCard';
import { UnifiedLegacyModal } from './UnifiedLegacyModal';
import { UnifiedAuditPanel } from './UnifiedAuditPanel';
import { ViosCalibrationLab } from './ViosCalibrationLab';
import { EditorialDeepSection } from './EditorialDeepSection';

const PROGRESS_KEY = 'hoclaixe_unified_progress_v1';
const VIOS_CALIB_KEY = 'hoclaixe_vios_calibration_v1';

interface SavedUnifiedState {
  completedCodes: string[];
  checkedChecklist: Record<string, boolean>;
  lastChapter: UnifiedChapterNumber;
}

function loadSavedState(): SavedUnifiedState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { completedCodes: [], checkedChecklist: {}, lastChapter: 1 };
    const parsed = JSON.parse(raw) as Partial<SavedUnifiedState>;
    const lastCh =
      typeof parsed.lastChapter === 'number' && parsed.lastChapter >= 1 && parsed.lastChapter <= 9
        ? (parsed.lastChapter as UnifiedChapterNumber)
        : 1;
    return {
      completedCodes: Array.isArray(parsed.completedCodes) ? parsed.completedCodes : [],
      checkedChecklist:
        parsed.checkedChecklist && typeof parsed.checkedChecklist === 'object'
          ? parsed.checkedChecklist
          : {},
      lastChapter: lastCh,
    };
  } catch {
    return { completedCodes: [], checkedChecklist: {}, lastChapter: 1 };
  }
}

function loadCalibration(): DriverCalibrationParams {
  try {
    const raw = localStorage.getItem(VIOS_CALIB_KEY);
    if (!raw) return DEFAULT_VIOS_CALIBRATION;
    return { ...DEFAULT_VIOS_CALIBRATION, ...(JSON.parse(raw) as Partial<DriverCalibrationParams>) };
  } catch {
    return DEFAULT_VIOS_CALIBRATION;
  }
}

type MainMode = 'curriculum' | 'calibration' | 'audit';

export const UnifiedCurriculumView: React.FC = () => {
  const initial = useMemo(() => loadSavedState(), []);
  const [mode, setMode] = useState<MainMode>('curriculum');
  const [activeChapter, setActiveChapter] = useState<UnifiedChapterNumber>(initial.lastChapter);
  const [completedCodes, setCompletedCodes] = useState<string[]>(initial.completedCodes);
  const [checkedChecklist, setCheckedChecklist] = useState<Record<string, boolean>>(
    initial.checkedChecklist,
  );
  const [expandedCodes, setExpandedCodes] = useState<Set<string>>(() => new Set());
  const [roleFilter, setRoleFilter] = useState<'all' | 'guide' | 'exercise' | 'situation'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [legacyModalOpen, setLegacyModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [zoomPhoto, setZoomPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [zoom3DId, setZoom3DId] = useState<Supplemental3DId | null>(null);
  const [calibInput, setCalibInput] = useState<DriverCalibrationParams>(() => loadCalibration());

  useEffect(() => {
    const onFocus = () => setCalibInput(loadCalibration());
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  const calibration = useMemo(() => computeViosCalibration(calibInput), [calibInput]);

  useEffect(() => {
    try {
      const payload: SavedUnifiedState = {
        completedCodes,
        checkedChecklist,
        lastChapter: activeChapter,
      };
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(payload));
    } catch {
      // Bỏ qua khi trình duyệt chặn lưu cục bộ
    }
  }, [completedCodes, checkedChecklist, activeChapter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomPhoto(null);
        setZoom3DId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const currentBundle = useMemo(
    () => UNIFIED_CHAPTERS.find((c) => c.meta.number === activeChapter) ?? UNIFIED_CHAPTERS[0],
    [activeChapter],
  );

  // Tự mở sẵn 2 mục đầu tiên của mỗi chương để người học đọc ngay
  useEffect(() => {
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      currentBundle.allItems.slice(0, 2).forEach((it) => next.add(it.newCode));
      return next;
    });
  }, [currentBundle]);

  const completedSet = useMemo(() => new Set(completedCodes), [completedCodes]);
  const totalPct = Math.round((completedCodes.length / UNIFIED_TOTAL_STATS.totalItems) * 100);

  const searchResults = useMemo(
    () => (searchQuery.trim() ? searchUnifiedItems(searchQuery).slice(0, 50) : []),
    [searchQuery],
  );

  const toggleComplete = (newCode: string) => {
    setCompletedCodes((prev) =>
      prev.includes(newCode) ? prev.filter((x) => x !== newCode) : [...prev, newCode],
    );
  };

  const toggleExpand = (newCode: string) => {
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      if (next.has(newCode)) next.delete(newCode);
      else next.add(newCode);
      return next;
    });
  };

  const toggleChecklist = (key: string) => {
    setCheckedChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const jumpToChapter = (chNum: number) => {
    const valid = Math.min(9, Math.max(1, chNum)) as UnifiedChapterNumber;
    setMode('curriculum');
    setActiveChapter(valid);
    setRoleFilter('all');
    setSearchQuery('');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToItem = (chNum: UnifiedChapterNumber, newCode: string) => {
    setMode('curriculum');
    setActiveChapter(chNum);
    setRoleFilter('all');
    setSearchQuery('');
    setMobileMenuOpen(false);
    setExpandedCodes((prev) => new Set(prev).add(newCode));
    window.setTimeout(() => {
      const el = document.getElementById(`item-${newCode}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const showGuide = roleFilter === 'all' || roleFilter === 'guide';
  const showExercise = roleFilter === 'all' || roleFilter === 'exercise';
  const showSituation = roleFilter === 'all' || roleFilter === 'situation';

  const sectionAnchors = [
    { id: 'sec-1', label: '1. Mục tiêu' },
    { id: 'sec-2', label: '2. Nguyên lý' },
    { id: 'sec-3', label: '3. Hướng dẫn' },
    { id: 'sec-4', label: '4. Điểm quan sát & căn xe' },
    { id: 'sec-5', label: '5. Hình 3D phối cảnh' },
    { id: 'sec-6', label: '6. Bài tập' },
    { id: 'sec-7', label: '7. Tình huống' },
    { id: 'sec-8', label: '8. Lỗi & cách sửa' },
    { id: 'sec-9', label: '9. Mẹo giáo viên' },
    { id: 'sec-10', label: '10. Checklist' },
  ];

  const handleExpandAllInSection = (codes: string[], expand: boolean) => {
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      for (const c of codes) {
        if (expand) next.add(c);
        else next.delete(c);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F2942] flex flex-col">
      {/* Thanh đầu trang 3 vùng chuẩn gọn 1 hàng */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Vùng 1: Tên giáo trình */}
          <button
            type="button"
            onClick={() => {
              setMode('curriculum');
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cẩm Nang Lái Xe Số Sàn
          </button>

          {/* Vùng 2: 4 liên kết ngắn 1 dòng */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setMode('curriculum')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                mode === 'curriculum'
                  ? 'text-[#0F2942] underline underline-offset-8 decoration-2 decoration-[#0369A1]'
                  : 'hover:text-[#0F2942]'
              }`}
            >
              9 chương
            </button>
            <button
              type="button"
              onClick={() => setMode('calibration')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                mode === 'calibration'
                  ? 'text-[#0F2942] underline underline-offset-8 decoration-2 decoration-[#0369A1]'
                  : 'hover:text-[#0F2942]'
              }`}
            >
              Căn xe Vios
            </button>
            <button
              type="button"
              onClick={() => setMode('audit')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                mode === 'audit'
                  ? 'text-[#0F2942] underline underline-offset-8 decoration-2 decoration-[#0369A1]'
                  : 'hover:text-[#0F2942]'
              }`}
            >
              Đối chiếu
            </button>
            <button
              type="button"
              onClick={() => setLegacyModalOpen(true)}
              className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0F2942] transition-colors"
            >
              Tra cứu mã cũ
            </button>
          </nav>

          {/* Vùng 3: 1 nút hành động chính */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={UNIFIED_PDF_URL}
              download
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-[#173a5e] transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="w-3.5 h-3.5" />
              Tải PDF (9 chương)
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở mục lục 9 chương"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#0F2942] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Ngăn kéo mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-900/50" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="w-80 max-w-[85vw] h-full bg-white p-4 overflow-y-auto custom-scroll space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="font-bold text-[#0F2942]">Mục lục 9 chương</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => {
                  setMode('calibration');
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2 rounded-lg text-sm font-medium text-[#0369A1] hover:bg-slate-50 cursor-pointer"
              >
                Phòng căn xe Vios 2014–2018
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('audit');
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-slate-50 cursor-pointer"
              >
                Bảng đối chiếu mã cũ
              </button>
              <button
                type="button"
                onClick={() => {
                  setLegacyModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2 rounded-lg text-sm font-medium text-[#0F2942] hover:bg-slate-50 cursor-pointer"
              >
                Tra cứu mã cũ
              </button>
              <a
                href={UNIFIED_PDF_URL}
                download
                className="mt-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold"
              >
                <FileDown className="w-3.5 h-3.5" />
                Tải PDF (9 chương)
              </a>
            </div>
            <div className="pt-2 border-t border-slate-200 space-y-1">
              {UNIFIED_CHAPTERS.map((ch) => {
                const doneInCh = ch.allItems.filter((i) => completedSet.has(i.newCode)).length;
                const active = mode === 'curriculum' && activeChapter === ch.meta.number;
                return (
                  <button
                    key={ch.meta.number}
                    type="button"
                    onClick={() => jumpToChapter(ch.meta.number)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                      active ? 'bg-[#F0F9FF] text-[#0369A1]' : 'hover:bg-slate-50 text-[#0F2942]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono font-semibold tabular-nums">Chương {ch.meta.number}</span>
                      <span className="font-mono tabular-nums">
                        {doneInCh}/{ch.counts.total}
                      </span>
                    </div>
                    <p className="text-sm font-medium mt-0.5 leading-snug">{ch.meta.shortTitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bố cục chính */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        {/* Cột mục lục 9 chương (desktop) */}
        <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-slate-200 bg-white sticky top-16 h-[calc(100vh-4rem)]">
          <div className="p-3.5 border-b border-slate-200 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kỹ năng, tình huống..."
                className="w-full pl-8 pr-7 py-2 rounded-lg border border-slate-300 bg-white text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none focus:border-[#0369A1]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa tìm kiếm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  Tiến độ: <strong className="text-[#0F2942] tabular-nums">{completedCodes.length}/{UNIFIED_TOTAL_STATS.totalItems}</strong>
                </span>
                <span className="font-mono font-semibold text-[#047857] tabular-nums">{totalPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-[#047857] transition-all duration-300" style={{ width: `${totalPct}%` }} />
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-1 custom-scroll">
            <p className="px-2.5 py-1 text-xs font-semibold text-slate-500">
              Trình tự 9 chương học
            </p>
            {UNIFIED_CHAPTERS.map((ch) => {
              const doneInCh = ch.allItems.filter((i) => completedSet.has(i.newCode)).length;
              const isActive = mode === 'curriculum' && activeChapter === ch.meta.number;
              return (
                <button
                  key={ch.meta.number}
                  type="button"
                  onClick={() => jumpToChapter(ch.meta.number)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F0F9FF] text-[#0369A1]'
                      : 'text-[#0F2942] hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold tabular-nums">
                      Chương {ch.meta.number}
                    </span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {doneInCh}/{ch.counts.total}
                    </span>
                  </div>
                  <p className={`text-[13.5px] font-medium mt-0.5 leading-snug ${isActive ? 'text-[#0F2942]' : ''}`}>
                    {ch.meta.shortTitle}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Vùng nội dung chính */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 py-6 sm:py-8">
          <div className="max-w-5xl mx-auto">
            {mode === 'audit' ? (
              <UnifiedAuditPanel onJumpToItem={jumpToItem} />
            ) : mode === 'calibration' ? (
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-slate-500">Toyota Vios 2014–2018 · Chiều rộng 1,70 m / 1,73 m · Trục cơ sở 2,55 m</p>
                  <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F2942]">
                    Phòng tự hiệu chỉnh điểm căn xe Vios
                  </h1>
                  <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
                    Kéo thanh trượt theo chiều cao mắt ngồi và độ dốc để quan sát điểm cắt hai vệt bánh trên kính lái thay đổi ra sao. Thông số được lưu ngay trên thiết bị của em.
                  </p>
                </div>
                <ViosCalibrationLab />
                <Supplemental3DVisual
                  id="ch5-vios-geom-cross"
                  calibration={calibration}
                  onZoom={setZoom3DId}
                />
              </div>
            ) : searchQuery.trim() ? (
              /* Kết quả tìm kiếm nhanh toàn giáo trình 9 chương */
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                  <div>
                    <h1 className="text-xl font-bold text-[#0F2942]">
                      Kết quả tìm cho “{searchQuery}”
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      Tìm thấy {searchResults.length} mục phù hợp trong 9 chương
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-medium text-[#0369A1] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Quay lại Chương {activeChapter}
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                    Chưa tìm thấy nội dung khớp. Thử gõ từ ngắn hơn như “điểm bắt”, “vòng xuyến”, “ABS”, “lùi chuồng” hoặc mở nút <strong>Tra cứu mã cũ</strong>.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {searchResults.map((it) => (
                      <UnifiedItemCard
                        key={`${it.chapterNumber}-${it.newCode}`}
                        item={it}
                        isCompleted={completedSet.has(it.newCode)}
                        onToggleComplete={toggleComplete}
                        expanded={expandedCodes.has(it.newCode)}
                        onToggleExpand={() => toggleExpand(it.newCode)}
                        calibration={calibration}
                        onZoomImage={(src, caption) => setZoomPhoto({ src, caption })}
                        onJumpChapter={jumpToChapter}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Nội dung chuẩn 10 phần của chương hiện tại */
              <div className="space-y-10">
                {/* Đầu chương */}
                <header className="space-y-4 pb-6 border-b border-slate-200">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#0369A1] tabular-nums">
                      Chương {currentBundle.meta.number} / 9
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{currentBundle.counts.total} mục học</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{currentBundle.counts.guide} hướng dẫn</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{currentBundle.counts.exercise} bài tập</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{currentBundle.counts.situation} tình huống</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] leading-tight">
                    {currentBundle.meta.title}
                  </h1>
                  <p className="prose-book text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
                    {currentBundle.meta.tagline}
                  </p>

                  {/* Mục lục nhỏ 10 phần của chương */}
                  <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
                    {sectionAnchors.map((a) => (
                      <a
                        key={a.id}
                        href={`#${a.id}`}
                        className="hover:text-[#0369A1] hover:underline whitespace-nowrap"
                      >
                        {a.label}
                      </a>
                    ))}
                  </div>
                </header>

                {/* 1. Mục tiêu kỹ năng cần đạt */}
                <section id="sec-1" className="scroll-mt-24 space-y-3">
                  <h2 className="text-xl font-bold text-[#0F2942]">1. Mục tiêu kỹ năng cần đạt</h2>
                  <ul className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {currentBundle.meta.objectives.map((obj, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 2. Kiến thức và nguyên lý cần hiểu */}
                <section id="sec-2" className="scroll-mt-24 space-y-3">
                  <h2 className="text-xl font-bold text-[#0F2942]">2. Kiến thức và nguyên lý cần hiểu</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {currentBundle.meta.principles.map((p, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 bg-white p-5 space-y-2"
                      >
                        <h3 className="text-sm font-bold text-[#0F2942] leading-snug">{p.heading}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{p.body}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Bộ lọc nhanh cho phần 3, 6, 7 */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-2 border-y border-slate-200">
                  <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(
                      [
                        ['all', `Tất cả (${currentBundle.counts.total})`],
                        ['guide', `Hướng dẫn (${currentBundle.counts.guide})`],
                        ['exercise', `Bài tập (${currentBundle.counts.exercise})`],
                        ['situation', `Tình huống (${currentBundle.counts.situation})`],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setRoleFilter(key)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          roleFilter === key
                            ? 'bg-white text-[#0F2942]'
                            : 'text-slate-600 hover:text-[#0F2942]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLegacyModalOpen(true)}
                    className="text-xs font-medium text-[#0369A1] hover:underline cursor-pointer"
                  >
                    Tìm nhanh theo mã cũ
                  </button>
                </div>

                {/* 3. Hướng dẫn thao tác từng bước */}
                {showGuide && (
                  <section id="sec-3" className="scroll-mt-24 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-xl font-bold text-[#0F2942]">
                        3. Hướng dẫn thao tác từng bước
                      </h2>
                      <div className="flex items-center gap-3 text-xs font-medium text-[#0369A1]">
                        <button
                          type="button"
                          onClick={() =>
                            handleExpandAllInSection(
                              currentBundle.guideItems.map((i) => i.newCode),
                              true,
                            )
                          }
                          className="hover:underline cursor-pointer"
                        >
                          Mở tất cả
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleExpandAllInSection(
                              currentBundle.guideItems.map((i) => i.newCode),
                              false,
                            )
                          }
                          className="text-slate-500 hover:underline cursor-pointer"
                        >
                          Thu gọn
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {currentBundle.guideItems.map((item) => (
                        <UnifiedItemCard
                          key={item.newCode}
                          item={item}
                          isCompleted={completedSet.has(item.newCode)}
                          onToggleComplete={toggleComplete}
                          expanded={expandedCodes.has(item.newCode)}
                          onToggleExpand={() => toggleExpand(item.newCode)}
                          calibration={calibration}
                          onZoomImage={(src, caption) => setZoomPhoto({ src, caption })}
                          onJumpChapter={jumpToChapter}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* 4. Điểm quan sát và điểm căn xe */}
                <section id="sec-4" className="scroll-mt-24 space-y-4">
                  <h2 className="text-xl font-bold text-[#0F2942]">
                    4. Điểm quan sát và điểm căn xe
                  </h2>
                  <ul className="rounded-xl border border-sky-200 bg-[#F0F9FF]/60 p-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                    {currentBundle.meta.observationPoints.map((pt, idx) => (
                      <li key={idx}>• {pt}</li>
                    ))}
                  </ul>

                  {/* Bảng 8 câu hỏi nền tảng phanh/ABS gắn đúng Chương 3 */}
                  {activeChapter === 3 && (
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                        <h3 className="text-sm font-bold text-[#0F2942]">
                          8 câu hỏi nền tảng về phanh và ABS
                        </h3>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {BRAKING_CORE_QAS.map((qa, idx) => (
                          <div key={qa.id} className="p-4 space-y-1">
                            <p className="text-sm font-semibold text-[#0F2942]">
                              {idx + 1}. {qa.question}
                            </p>
                            <p className="text-sm font-medium text-[#0369A1]">{qa.shortAnswer}</p>
                            <p className="text-xs text-slate-600 leading-relaxed">{qa.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Các bảng & hướng dẫn biên tập chuyên sâu theo chương (Ch 2, Ch 3, Ch 4) */}
                  {(activeChapter === 2 || activeChapter === 3 || activeChapter === 4) && (
                    <EditorialDeepSection chapterNumber={activeChapter} />
                  )}

                  {/* Phòng căn xe Vios & 9 phương pháp × 8 tiêu chí + 9 bước hiệu chỉnh gắn đúng Chương 5 */}
                  {activeChapter === 5 && (
                    <div className="space-y-6">
                      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
                        <h3 className="text-sm font-bold text-[#0F2942]">
                          Phòng tự hiệu chỉnh điểm căn Toyota Vios 2014–2018
                        </h3>
                        <ViosCalibrationLab />
                      </div>
                      <EditorialDeepSection chapterNumber={5} />
                    </div>
                  )}
                </section>

                {/* 5. Hình minh họa 3D phối cảnh bổ sung */}
                <section id="sec-5" className="scroll-mt-24 space-y-4">
                  <h2 className="text-xl font-bold text-[#0F2942]">
                    5. Hình minh họa 3D phối cảnh
                  </h2>
                  <div
                    className={`grid gap-4 ${
                      currentBundle.meta.supplementalVisuals.length === 1
                        ? 'grid-cols-1 max-w-2xl'
                        : 'grid-cols-1 md:grid-cols-2'
                    }`}
                  >
                    {currentBundle.meta.supplementalVisuals.map((vid) => (
                      <Supplemental3DVisual
                        key={vid}
                        id={vid}
                        calibration={calibration}
                        onZoom={setZoom3DId}
                      />
                    ))}
                  </div>
                </section>

                {/* 6. Bài tập thực hành từ dễ đến khó */}
                {showExercise && (
                  <section id="sec-6" className="scroll-mt-24 space-y-4">
                    <h2 className="text-xl font-bold text-[#0F2942]">
                      6. Bài tập thực hành từ dễ đến khó
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentBundle.meta.exercises.map((ex, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 flex flex-col"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-semibold text-[#0369A1] tabular-nums">
                              Bài {i + 1}
                            </span>
                            <span
                              className={`font-semibold ${
                                ex.level === 'Dễ'
                                  ? 'text-[#047857]'
                                  : ex.level === 'Vừa'
                                  ? 'text-[#B84E00]'
                                  : 'text-[#B91C1C]'
                              }`}
                            >
                              Mức {ex.level}
                            </span>
                          </div>
                          <h3 className="text-sm font-bold text-[#0F2942] leading-snug">{ex.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            <strong>Chuẩn bị:</strong> {ex.setup}
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            <strong>Mục tiêu:</strong> {ex.goal}
                          </p>
                          <p className="mt-auto pt-2 border-t border-slate-100 text-xs text-[#047857] font-medium leading-relaxed">
                            Đạt khi: {ex.passCriteria}
                          </p>
                        </div>
                      ))}
                    </div>

                    {currentBundle.exerciseItems.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <p className="text-xs font-semibold text-slate-500">
                          Bài thực hành chuyên sâu kèm hướng dẫn chi tiết ({currentBundle.exerciseItems.length})
                        </p>
                        {currentBundle.exerciseItems.map((item) => (
                          <UnifiedItemCard
                            key={item.newCode}
                            item={item}
                            isCompleted={completedSet.has(item.newCode)}
                            onToggleComplete={toggleComplete}
                            expanded={expandedCodes.has(item.newCode)}
                            onToggleExpand={() => toggleExpand(item.newCode)}
                            calibration={calibration}
                            onZoomImage={(src, caption) => setZoomPhoto({ src, caption })}
                            onJumpChapter={jumpToChapter}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {/* 7. Các tình huống giao thông thuộc chương */}
                {showSituation && (
                  <section id="sec-7" className="scroll-mt-24 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold text-[#0F2942]">
                          7. Tình huống giao thông thuộc chương ({currentBundle.counts.situation})
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Các tình huống đã được phân loại lại đúng kỹ năng chính của Chương {currentBundle.meta.number}.
                        </p>
                      </div>
                      {currentBundle.situationItems.length > 0 && (
                        <div className="flex items-center gap-3 text-xs font-medium text-[#0369A1]">
                          <button
                            type="button"
                            onClick={() =>
                              handleExpandAllInSection(
                                currentBundle.situationItems.map((i) => i.newCode),
                                true,
                              )
                            }
                            className="hover:underline cursor-pointer"
                          >
                            Mở tất cả
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleExpandAllInSection(
                                currentBundle.situationItems.map((i) => i.newCode),
                                false,
                              )
                            }
                            className="text-slate-500 hover:underline cursor-pointer"
                          >
                            Thu gọn
                          </button>
                        </div>
                      )}
                    </div>

                    {currentBundle.situationItems.length === 0 ? (
                      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
                        Chương này là nền tảng thao tác tại chỗ. {currentBundle.meta.crossChapterHint}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {currentBundle.situationItems.map((item) => (
                          <UnifiedItemCard
                            key={item.newCode}
                            item={item}
                            isCompleted={completedSet.has(item.newCode)}
                            onToggleComplete={toggleComplete}
                            expanded={expandedCodes.has(item.newCode)}
                            onToggleExpand={() => toggleExpand(item.newCode)}
                            calibration={calibration}
                            onZoomImage={(src, caption) => setZoomPhoto({ src, caption })}
                            onJumpChapter={jumpToChapter}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {/* 8. Lỗi thường gặp và cách sửa */}
                <section id="sec-8" className="scroll-mt-24 space-y-3">
                  <h2 className="text-xl font-bold text-[#0F2942]">
                    8. Lỗi thường gặp và cách sửa nhanh
                  </h2>
                  <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
                    {currentBundle.meta.commonMistakes.map((m, i) => (
                      <div key={i} className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <p className="text-[#B91C1C] leading-relaxed">
                          <strong className="font-semibold">Lỗi: </strong>
                          {m.mistake}
                        </p>
                        <p className="text-[#065F46] leading-relaxed">
                          <strong className="font-semibold">Cách sửa: </strong>
                          {m.fix}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 9. Mẹo và kinh nghiệm thực tế của giáo viên */}
                <section id="sec-9" className="scroll-mt-24 space-y-3">
                  <h2 className="text-xl font-bold text-[#0F2942]">
                    9. Mẹo và kinh nghiệm thực tế của giáo viên
                  </h2>
                  <div className="rounded-xl border border-orange-200 bg-[#FFF7ED]/60 p-5 space-y-2 text-sm text-slate-700 leading-relaxed">
                    {currentBundle.meta.instructorTips.map((tip, i) => (
                      <p key={i}>• {tip}</p>
                    ))}
                  </div>
                </section>

                {/* 10. Checklist tự đánh giá */}
                <section id="sec-10" className="scroll-mt-24 space-y-3">
                  <h2 className="text-xl font-bold text-[#0F2942]">
                    10. Checklist tự đánh giá sau khi học
                  </h2>
                  <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                    {currentBundle.meta.checklist.map((text, idx) => {
                      const key = `ch${currentBundle.meta.number}-ck${idx}`;
                      const checked = Boolean(checkedChecklist[key]);
                      return (
                        <label
                          key={key}
                          className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer leading-relaxed"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleChecklist(key)}
                            className="mt-1 w-4 h-4 accent-[#047857] rounded cursor-pointer"
                          />
                          <span className={checked ? 'line-through text-slate-400' : ''}>
                            {text}
                          </span>
                        </label>
                      );
                    })}
                    <p className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                      {currentBundle.meta.crossChapterHint}
                    </p>
                  </div>
                </section>

                {/* Điều hướng chương trước / chương sau */}
                <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={activeChapter === 1}
                    onClick={() => jumpToChapter(activeChapter - 1)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-[#0F2942] hover:border-[#0369A1] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Chương trước
                  </button>
                  <button
                    type="button"
                    disabled={activeChapter === 9}
                    onClick={() => jumpToChapter(activeChapter + 1)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-medium hover:bg-[#173a5e] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Chương sau
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal tra cứu mã cũ */}
      <UnifiedLegacyModal
        open={legacyModalOpen}
        onClose={() => setLegacyModalOpen(false)}
        onJumpToItem={jumpToItem}
      />

      {/* Modal phóng to ảnh gốc */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4"
          onClick={() => setZoomPhoto(null)}
        >
          <div className="max-w-4xl w-full bg-white rounded-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#0F2942] truncate">{zoomPhoto.caption}</p>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img src={zoomPhoto.src} alt={zoomPhoto.caption} className="w-full max-h-[78vh] object-contain bg-slate-900" />
          </div>
        </div>
      )}

      {/* Modal phóng to hình 3D bổ sung */}
      {zoom3DId && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4"
          onClick={() => setZoom3DId(null)}
        >
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setZoom3DId(null)}
                className="px-3 py-1.5 rounded-lg bg-white text-xs font-semibold text-[#0F2942] cursor-pointer"
              >
                Đóng (Esc)
              </button>
            </div>
            <Supplemental3DVisual id={zoom3DId} calibration={calibration} />
          </div>
        </div>
      )}
    </div>
  );
};
