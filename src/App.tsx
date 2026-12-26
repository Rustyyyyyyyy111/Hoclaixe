import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileDown,
  Image as ImageIcon,
  Layers,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_MANUAL_LESSONS,
  MANUAL_GROUPS,
  getGroupMeta,
  getLessonById,
  getLessonsByGroup,
  searchLessons,
} from './data/manualIndex';
import { PracticalLessonView } from './components/PracticalLessonView';
import { ImageRegistryView } from './components/ImageRegistryView';
import { AuditReportView } from './components/AuditReportView';
import { RealWorldScenariosView } from './components/RealWorldScenariosView';
import { Handbook120View } from './components/Handbook120View';
import { MasteryKView } from './components/MasteryKView';
import type { ManualGroupId, PracticalLesson } from './types/manual';

const STORAGE_KEY = 'sosan-practical-manual-v1';
const PDF_URL = '/giao-trinh-lai-xe-so-san-pho-thong.pdf';

const QUICK_SEARCH_TERMS = ['điểm bắt côn', 'vượt xe', 'ghép ngang', 'căn bánh phải', 'đề-pa', 'nổ lốp'];

interface SavedProgress {
  completedIds: string[];
  lastLessonId?: string;
}

function loadSavedProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedIds: [] };
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const validSet = new Set(ALL_MANUAL_LESSONS.map((l) => l.id));
    const completedIds = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((id) => typeof id === 'string' && validSet.has(id))
      : [];
    const lastLessonId =
      typeof parsed.lastLessonId === 'string' && validSet.has(parsed.lastLessonId)
        ? parsed.lastLessonId
        : undefined;
    return { completedIds, lastLessonId };
  } catch {
    return { completedIds: [] };
  }
}

export function App() {
  const initial = useMemo(() => loadSavedProgress(), []);
  const [activeLessonId, setActiveLessonId] = useState<string>(
    initial.lastLessonId ?? ALL_MANUAL_LESSONS[0].id,
  );
  const [completedIds, setCompletedIds] = useState<string[]>(initial.completedIds);
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showRegistry, setShowRegistry] = useState(false);
  const [showAuditReport, setShowAuditReport] = useState(false);
  const [showScenarios, setShowScenarios] = useState(false);
  const [showHandbook120, setShowHandbook120] = useState(false);
  const [showMasteryK, setShowMasteryK] = useState(false);

  useEffect(() => {
    try {
      const payload: SavedProgress = { completedIds, lastLessonId: activeLessonId };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }, [completedIds, activeLessonId]);

  const activeLesson = useMemo(
    () => getLessonById(activeLessonId) ?? ALL_MANUAL_LESSONS[0],
    [activeLessonId],
  );
  const activeGroup = useMemo(() => getGroupMeta(activeLesson.groupId), [activeLesson.groupId]);
  const lessonsInActiveGroup = useMemo(
    () => getLessonsByGroup(activeLesson.groupId),
    [activeLesson.groupId],
  );
  const activeIndexInGroup = lessonsInActiveGroup.findIndex((l) => l.id === activeLesson.id);
  const globalIndex = ALL_MANUAL_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = globalIndex > 0 ? ALL_MANUAL_LESSONS[globalIndex - 1] : undefined;
  const nextLesson =
    globalIndex < ALL_MANUAL_LESSONS.length - 1 ? ALL_MANUAL_LESSONS[globalIndex + 1] : undefined;

  const filteredLessons = useMemo(() => searchLessons(searchQuery), [searchQuery]);
  const isSearching = searchQuery.trim().length > 0;
  const completionPct = Math.round((completedIds.length / ALL_MANUAL_LESSONS.length) * 100);

  const handleSelectLesson = (lesson: PracticalLesson) => {
    setActiveLessonId(lesson.id);
    setShowRegistry(false);
    setShowAuditReport(false);
    setShowScenarios(false);
    setShowHandbook120(false);
    setShowMasteryK(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGroup = (groupId: ManualGroupId) => {
    const first = getLessonsByGroup(groupId)[0];
    if (first) handleSelectLesson(first);
  };

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Thanh tìm kiếm */}
      <div className="p-3 border-b border-slate-200">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kỹ năng, lỗi, mẹo..."
            aria-label="Tìm bài học"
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
        <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600">
          <span>
            Tiến độ: <strong className="text-[#0F2942] tabular-nums">{completedIds.length}/{ALL_MANUAL_LESSONS.length}</strong> bài
          </span>
          <span className="font-mono font-semibold text-[#047857] tabular-nums">
            {completionPct}%
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-[#047857] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* Danh sách nhóm A–H hoặc kết quả tìm kiếm */}
      <nav className="flex-1 overflow-y-auto custom-scroll p-2 space-y-1">
        {isSearching ? (
          filteredLessons.length > 0 ? (
            <div className="space-y-0.5">
              <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Kết quả ({filteredLessons.length})
              </div>
              {filteredLessons.map((lesson) => {
                const active =
                  lesson.id === activeLesson.id && !showRegistry && !showAuditReport;
                const done = completedIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(lesson)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-sm flex items-start gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#0F2942] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-mono text-[11px] shrink-0 mt-0.5 opacity-80">
                      {lesson.id.toUpperCase()}
                    </span>
                    <span className="flex-1 leading-snug">{lesson.title}</span>
                    {done && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          active ? 'text-[#6EE7B7]' : 'text-[#047857]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-3 text-sm text-slate-600">
              <p className="font-medium text-[#0F2942]">Không tìm thấy bài phù hợp.</p>
              <p className="text-xs text-slate-500 mt-1">Thử nhanh các từ khóa:</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_SEARCH_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchQuery(term)}
                    className="px-2 py-1 rounded border border-slate-300 bg-white text-xs text-[#0369A1] hover:bg-slate-50 cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )
        ) : (
          MANUAL_GROUPS.map((group) => {
            const lessons = getLessonsByGroup(group.id);
            const isActiveGroup =
              group.id === activeLesson.groupId && !showRegistry && !showAuditReport && !showScenarios;
            const groupDone = lessons.filter((l) => completedIds.includes(l.id)).length;
            return (
              <div key={group.id} className="mb-1">
                <button
                  type="button"
                  onClick={() => handleSelectGroup(group.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isActiveGroup
                      ? 'bg-[#E8EFF6] text-[#0F2942] font-bold'
                      : 'text-slate-800 hover:bg-slate-100 font-semibold'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0 text-sm">
                    <span
                      className={`w-5 h-5 rounded text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                        isActiveGroup ? 'bg-[#0F2942] text-white' : 'bg-slate-200 text-[#0F2942]'
                      }`}
                    >
                      {group.id}
                    </span>
                    <span className="truncate">{group.shortTitle}</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 tabular-nums shrink-0">
                    {groupDone}/{lessons.length}
                  </span>
                </button>
                {isActiveGroup && (
                  <ul className="mt-1 ml-3 pl-2 border-l border-slate-200 space-y-0.5">
                    {lessons.map((lesson) => {
                      const active = lesson.id === activeLesson.id;
                      const done = completedIds.includes(lesson.id);
                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectLesson(lesson)}
                            className={`w-full text-left px-2 py-1.5 rounded-md text-[13px] flex items-start gap-1.5 cursor-pointer ${
                              active
                                ? 'bg-[#0F2942] text-white font-semibold'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <span className="flex-1 leading-snug">{lesson.title}</span>
                            {done && (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                  active ? 'text-[#6EE7B7]' : 'text-[#047857]'
                                }`}
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })
        )}
        <div className="pt-2 mt-2 border-t border-slate-200 space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setShowScenarios(true);
              setShowHandbook120(false);
              setShowRegistry(false);
              setShowAuditReport(false);
              setDrawerOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`w-full text-left px-2.5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
              showScenarios
                ? 'bg-[#0F2942] text-white font-bold'
                : 'bg-[#FFF7ED] text-[#9A3412] hover:bg-[#FFEDD5] font-semibold'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span className="text-sm leading-tight">6 nhóm tình huống thực tế</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowHandbook120(true);
              setShowMasteryK(false);
              setShowScenarios(false);
              setShowRegistry(false);
              setShowAuditReport(false);
              setDrawerOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`w-full text-left px-2.5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
              showHandbook120
                ? 'bg-[#0F2942] text-white font-bold'
                : 'bg-[#F0F9FF] text-[#075985] hover:bg-[#E0F2FE] font-semibold'
            }`}
          >
            <BookMarked className="w-4 h-4 shrink-0" />
            <span className="text-sm leading-tight">Cẩm nang 6 chương (120 bài)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowMasteryK(true);
              setShowHandbook120(false);
              setShowScenarios(false);
              setShowRegistry(false);
              setShowAuditReport(false);
              setDrawerOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`w-full text-left px-2.5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-colors ${
              showMasteryK
                ? 'bg-[#0F2942] text-white font-bold'
                : 'bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] font-semibold'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span className="text-sm leading-tight">6 chuyên đề K1–K6 (104 bài)</span>
          </button>
        </div>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F2942]">
      {/* Thanh đầu trang 1 hàng tối giản */}
      <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-200 px-3 sm:px-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            aria-label="Mở mục lục 8 nhóm"
            className="lg:hidden p-1.5 rounded-md border border-slate-200 text-[#0F2942] hover:bg-slate-50 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-bold text-[#0F2942] truncate leading-tight">
              Cẩm Nang Lái Xe Số Sàn
            </div>
            <div className="hidden sm:block text-[11px] text-slate-500 truncate">
              8 nhóm A–H · Học theo từng bước
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setShowScenarios((s) => !s);
              setShowHandbook120(false);
              setShowMasteryK(false);
              setShowAuditReport(false);
              setShowRegistry(false);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer whitespace-nowrap shrink-0 ${
              showScenarios
                ? 'bg-[#0F2942] border-[#0F2942] text-white'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span className="hidden md:inline">Tình huống thực tế</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowAuditReport((s) => !s);
              setShowRegistry(false);
              setShowScenarios(false);
              setShowHandbook120(false);
              setShowMasteryK(false);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer whitespace-nowrap shrink-0 ${
              showAuditReport
                ? 'bg-[#E8EFF6] border-[#0F2942] text-[#0F2942]'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Kiểm định</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowRegistry((s) => !s);
              setShowAuditReport(false);
              setShowScenarios(false);
              setShowHandbook120(false);
              setShowMasteryK(false);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer whitespace-nowrap shrink-0 ${
              showRegistry
                ? 'bg-[#E8EFF6] border-[#0F2942] text-[#0F2942]'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Kho ảnh</span>
          </button>
          <a
            href={PDF_URL}
            download="cam-nang-lai-xe-so-san-thuc-chien.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D95F02] text-white text-xs sm:text-sm font-semibold hover:bg-[#B84E00]"
          >
            <FileDown className="w-4 h-4" />
            <span>Tải PDF</span>
          </a>
        </div>
      </header>

      {/* Thân trang 2 vùng gọn thoáng */}
      <div className="flex-1 flex min-h-0">
        {/* Cột mục lục trái (màn hình lớn) */}
        <aside className="hidden lg:block w-72 shrink-0 bg-white border-r border-slate-200 sticky top-14 h-[calc(100vh-3.5rem)]">
          {sidebarContent}
        </aside>

        {/* Ngăn kéo mục lục di động */}
        {drawerOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setDrawerOpen(false)}
            />
            <aside className="relative w-80 max-w-[86vw] bg-white h-full shadow-xl flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                <span className="text-sm font-bold text-[#0F2942]">Mục lục 8 nhóm A–H</span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 min-h-0">{sidebarContent}</div>
            </aside>
          </div>
        )}

        {/* Vùng đọc chính */}
        <main className="flex-1 min-w-0">
          {/* Thanh chuyển phân hệ Tầng 1 */}
          {!showAuditReport && !showRegistry && (
            <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 overflow-x-auto">
              <div className="flex items-center gap-1 h-11 min-w-max">
                <button
                  type="button"
                  onClick={() => {
                    setShowScenarios(false);
                    setShowHandbook120(false);
                    setShowMasteryK(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    !showScenarios && !showHandbook120 && !showMasteryK
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Kỹ năng A–H (67 bài)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowScenarios(true);
                    setShowHandbook120(false);
                    setShowMasteryK(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    showScenarios
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Tình huống thực tế (6 nhóm)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowHandbook120(true);
                    setShowScenarios(false);
                    setShowMasteryK(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    showHandbook120
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Cẩm nang 6 chương (120 tình huống)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowMasteryK(true);
                    setShowHandbook120(false);
                    setShowScenarios(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    showMasteryK
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  6 chuyên đề K1–K6 (104 bài)
                </button>
              </div>
            </div>
          )}

          {showMasteryK ? (
            <MasteryKView
              onClose={() => setShowMasteryK(false)}
              onJumpToManualLesson={(id) => {
                const target = getLessonById(id);
                if (target) handleSelectLesson(target);
              }}
              onOpenRealWorld={() => {
                setShowMasteryK(false);
                setShowScenarios(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenHandbook120={() => {
                setShowMasteryK(false);
                setShowHandbook120(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : showHandbook120 ? (
            <Handbook120View
              onClose={() => setShowHandbook120(false)}
              onOpenManualLesson={(id) => {
                const target = getLessonById(id);
                if (target) handleSelectLesson(target);
              }}
              onOpenRealWorld={() => {
                setShowHandbook120(false);
                setShowScenarios(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : showScenarios ? (
            <RealWorldScenariosView onClose={() => setShowScenarios(false)} />
          ) : showAuditReport ? (
            <AuditReportView
              onClose={() => setShowAuditReport(false)}
              onJumpToLesson={(id) => {
                const target = getLessonById(id);
                if (target) handleSelectLesson(target);
              }}
            />
          ) : showRegistry ? (
            <ImageRegistryView
              onClose={() => setShowRegistry(false)}
              onJumpToLesson={(id) => {
                const target = getLessonById(id);
                if (target) handleSelectLesson(target);
              }}
            />
          ) : (
            <PracticalLessonView
              group={activeGroup}
              lesson={activeLesson}
              lessonIndex={activeIndexInGroup}
              totalInGroup={lessonsInActiveGroup.length}
              isCompleted={completedIds.includes(activeLesson.id)}
              onToggleComplete={handleToggleComplete}
              prevLesson={prevLesson}
              nextLesson={nextLesson}
              onSelectLesson={handleSelectLesson}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
