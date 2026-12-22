import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Menu,
  Printer,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  AppView,
  EvaluationRating,
  LearnerProgress,
  PersonalCalibrationProfile,
  PrintScope,
  SkillGroup,
} from './types/textbook';
import {
  ALL_CHAPTERS,
  ALL_LESSONS,
  CHECKLIST_GROUPS,
  COMMON_BEGINNER_MISTAKES,
  DASHBOARD_LAMPS,
  LEGAL_REFERENCES,
  LIGHT_TYPES_TABLE,
  QUICK_PROCEDURES,
  STUDY_PLAN_10_WEEKS,
  TOTAL_LESSON_COUNT,
  TRAFFIC_SIGNS,
} from './data/curriculum';
import { FIGURES_LIST } from './data/figures';
import { TEXTBOOK_IMAGES } from './data/assets';
import { LessonReader } from './components/LessonReader';
import { RealAlignmentGallery } from './components/RealAlignmentGallery';
import { AlignmentTipsHandbook } from './components/AlignmentTipsHandbook';
import { CalibrationDrillsSection } from './components/CalibrationDrillsSection';
import { TechnicalDiagram } from './components/diagrams/TechnicalDiagram';
import { PrintEdition } from './components/PrintEdition';
import { DEFAULT_CALIBRATION_PROFILE } from './data/masteryFramework';
import { MasteryRoadmapView } from './components/MasteryRoadmapView';
import { EvaluationRubricView } from './components/EvaluationRubricView';
import { SituationsHubView } from './components/SituationsHubView';
import { PersonalCalibrationTool } from './components/PersonalCalibrationTool';
import { HAZARD_SCENARIOS_30 } from './data/partG';
import { EXPERIENCED_DRIVER_TIPS_29 } from './data/partH';
import { INTERACTIVE_SCENARIOS_150 } from './data/scenariosIndex';

const LAMP_COLOR_HEX: Record<string, string> = {
  red: '#B91C1C',
  amber: '#D97706',
  green: '#047857',
  blue: '#0369A1',
};

const STORAGE_KEY = 'sosan-mt-mastery-v3';

const DEFAULT_PROGRESS: LearnerProgress = {
  completedLessonIds: [],
  checkedItemIds: [],
  completedWeekNumbers: [],
  completedDrillIds: [],
  completedLevelNumbers: [],
  quizScores: {},
  evaluationRatings: {},
  calibrationProfile: DEFAULT_CALIBRATION_PROFILE,
  scenarioAnswers: {},
  lastReadLessonId: '1-1',
  updatedAt: '',
};

const SKILL_FILTERS: Array<'Tất cả' | SkillGroup> = [
  'Tất cả',
  'Cơ bản',
  'Căn xe',
  'Điều khiển & Đỗ',
  'Sát hạch & Thực tế',
  'An toàn & Tổng hợp',
  'Phần A · Căn xe nâng cao',
  'Phần B · Kỹ thuật số sàn',
  'Phần C · Đường trường',
  'Phần D · Đô thị VN',
  'Phần E · Đèo dốc',
  'Phần F · Đèn & Thời tiết',
];

function loadProgress(): LearnerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearnerProgress>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      checkedItemIds: Array.isArray(parsed.checkedItemIds) ? parsed.checkedItemIds : [],
      completedWeekNumbers: Array.isArray(parsed.completedWeekNumbers) ? parsed.completedWeekNumbers : [],
      completedDrillIds: Array.isArray(parsed.completedDrillIds) ? parsed.completedDrillIds : [],
      completedLevelNumbers: Array.isArray(parsed.completedLevelNumbers) ? parsed.completedLevelNumbers : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      evaluationRatings:
        parsed.evaluationRatings && typeof parsed.evaluationRatings === 'object'
          ? parsed.evaluationRatings
          : {},
      calibrationProfile:
        parsed.calibrationProfile && typeof parsed.calibrationProfile === 'object'
          ? {
              ...DEFAULT_CALIBRATION_PROFILE,
              ...parsed.calibrationProfile,
              entries: Array.isArray(parsed.calibrationProfile.entries)
                ? parsed.calibrationProfile.entries
                : DEFAULT_CALIBRATION_PROFILE.entries,
            }
          : DEFAULT_CALIBRATION_PROFILE,
      scenarioAnswers:
        parsed.scenarioAnswers && typeof parsed.scenarioAnswers === 'object' ? parsed.scenarioAnswers : {},
      lastReadLessonId: typeof parsed.lastReadLessonId === 'string' ? parsed.lastReadLessonId : '1-1',
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [progress, setProgress] = useState<LearnerProgress>(loadProgress);
  const [activeChapterId, setActiveChapterId] = useState<string>('ch-1');
  const [activeLessonId, setActiveLessonId] = useState<string>(() => loadProgress().lastReadLessonId || '1-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [skillFilter, setSkillFilter] = useState<'Tất cả' | SkillGroup>('Tất cả');
  const [appendixTab, setAppendixTab] = useState<'procedures' | 'signs' | 'lamps' | 'checklist' | 'mistakes' | 'legal'>('procedures');
  const [planTab, setPlanTab] = useState<'levels8' | 'weeks10'>('levels8');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cấu hình xuất PDF
  const [printScope, setPrintScope] = useState<PrintScope>('full');
  const [includeAnswers, setIncludeAnswers] = useState<boolean>(true);
  const [printStatus, setPrintStatus] = useState<string>('');

  // Lưu tiến độ cục bộ mỗi khi thay đổi
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Bỏ qua nếu trình duyệt chặn bộ nhớ cục bộ
    }
  }, [progress]);

  // Đồng bộ bài học đang mở
  const activeEntry = useMemo(() => {
    const found = ALL_LESSONS.find((item) => item.lesson.id === activeLessonId);
    if (found) return found;
    return ALL_LESSONS[0];
  }, [activeLessonId]);

  const activeChapter = useMemo(() => {
    return ALL_CHAPTERS.find((c) => c.id === activeChapterId) || activeEntry.chapter;
  }, [activeChapterId, activeEntry.chapter]);

  const activeLessonIndex = useMemo(
    () => ALL_LESSONS.findIndex((item) => item.lesson.id === activeEntry.lesson.id),
    [activeEntry.lesson.id]
  );

  const prevTarget = activeLessonIndex > 0 ? ALL_LESSONS[activeLessonIndex - 1] : null;
  const nextTarget = activeLessonIndex < ALL_LESSONS.length - 1 ? ALL_LESSONS[activeLessonIndex + 1] : null;

  const progressPercent = TOTAL_LESSON_COUNT
    ? Math.round((progress.completedLessonIds.length / TOTAL_LESSON_COUNT) * 100)
    : 0;

  const navigate = (nextView: AppView) => {
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (chapterId: string, lessonId: string) => {
    setActiveChapterId(chapterId);
    setActiveLessonId(lessonId);
    setProgress((prev) => ({
      ...prev,
      lastReadLessonId: lessonId,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    }));
    navigate('lesson');
  };

  const toggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const next = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return {
        ...prev,
        completedLessonIds: next,
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      };
    });
  };

  const toggleChecklistItem = (itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedItemIds.includes(itemId);
      return {
        ...prev,
        checkedItemIds: exists
          ? prev.checkedItemIds.filter((id) => id !== itemId)
          : [...prev.checkedItemIds, itemId],
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      };
    });
  };

  const toggleWeekComplete = (weekNum: number) => {
    setProgress((prev) => {
      const exists = prev.completedWeekNumbers.includes(weekNum);
      return {
        ...prev,
        completedWeekNumbers: exists
          ? prev.completedWeekNumbers.filter((w) => w !== weekNum)
          : [...prev.completedWeekNumbers, weekNum],
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      };
    });
  };

  const toggleDrillComplete = (drillId: string) => {
    setProgress((prev) => {
      const exists = prev.completedDrillIds.includes(drillId);
      return {
        ...prev,
        completedDrillIds: exists
          ? prev.completedDrillIds.filter((id) => id !== drillId)
          : [...prev.completedDrillIds, drillId],
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      };
    });
  };

  const saveQuizScore = (key: string, score: number, total: number, passed: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [key]: { score, total, passed, date: new Date().toLocaleDateString('vi-VN') },
      },
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    }));
  };

  const toggleLevelComplete = (levelNum: number) => {
    setProgress((prev) => {
      const exists = prev.completedLevelNumbers.includes(levelNum);
      return {
        ...prev,
        completedLevelNumbers: exists
          ? prev.completedLevelNumbers.filter((n) => n !== levelNum)
          : [...prev.completedLevelNumbers, levelNum],
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      };
    });
  };

  const setEvaluationRating = (
    categoryId: string,
    dimensionId: string,
    rating: EvaluationRating
  ) => {
    setProgress((prev) => ({
      ...prev,
      evaluationRatings: {
        ...prev.evaluationRatings,
        [categoryId]: {
          ...(prev.evaluationRatings[categoryId] || {}),
          [dimensionId]: rating,
        },
      },
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    }));
  };

  const updateCalibrationProfile = (next: PersonalCalibrationProfile) => {
    setProgress((prev) => ({
      ...prev,
      calibrationProfile: next,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    }));
  };

  const handleAnswerScenario = (scenarioId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      scenarioAnswers: {
        ...prev.scenarioAnswers,
        [scenarioId]: optionIndex,
      },
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    }));
  };

  const handleResetScenarios = () => {
    setProgress((prev) => ({
      ...prev,
      scenarioAnswers: {},
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    }));
  };

  const openChapterById = (chapterId: string) => {
    const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
    if (ch && ch.lessons[0]) {
      openLesson(ch.id, ch.lessons[0].id);
    }
  };

  const resetAllProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem('sosan-mt-textbook-progress-v2');
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESS));
    } catch {
      // Bỏ qua lỗi bộ nhớ
    }
  };

  const triggerPrint = (scope: PrintScope) => {
    setPrintScope(scope);
    const chDisplay = activeEntry.chapter.displayNumber || activeEntry.chapter.number;
    const scopeLabel: Record<PrintScope, string> = {
      full: `toàn bộ giáo trình ${ALL_CHAPTERS.length} chương (gồm Phần A–F, G 30 nguy hiểm, H 29 mẹo, I 150 tình huống, Lộ trình 8 cấp & Đánh giá 11 mục)`,
      chapter: `Chương ${chDisplay}`,
      lesson: `Bài ${activeEntry.lesson.number}`,
      checklist: 'bảng danh mục kiểm tra thực hành',
      assessment: 'bộ bài kiểm tra tổng hợp các chương',
    };
    setPrintStatus(`Đang chuẩn bị bản in khổ A4 cho ${scopeLabel[scope]}... Trong hộp thoại in, hãy chọn “Lưu dưới dạng PDF”.`);
    window.setTimeout(() => {
      window.print();
    }, 180);
  };

  const downloadTextbookJson = () => {
    const payload = {
      title: 'Giáo trình Học Lái Ô Tô Số Sàn Phổ Thông',
      subtitle: 'Dành cho người mới học trên xe tập lái (bao gồm sedan đời cũ) tại Việt Nam',
      updatedAt: 'Tháng 12/2026',
      legalBasis: LEGAL_REFERENCES,
      studyPlan10Weeks: STUDY_PLAN_10_WEEKS,
      chapters: ALL_CHAPTERS,
      hazards30: HAZARD_SCENARIOS_30,
      driverTips29: EXPERIENCED_DRIVER_TIPS_29,
      interactiveScenarios150: INTERACTIVE_SCENARIOS_150,
      figures: FIGURES_LIST,
      checklists: CHECKLIST_GROUPS,
      quickProcedures: QUICK_PROCEDURES,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'giao-trinh-lai-xe-so-san-pho-thong.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Lọc mục lục theo nhóm kỹ năng & từ khóa
  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_CHAPTERS.filter((ch) => {
      if (skillFilter !== 'Tất cả' && ch.group !== skillFilter) return false;
      if (!q) return true;
      const inChapter =
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        `chương ${ch.number}`.includes(q) ||
        (ch.displayNumber ? ch.displayNumber.toLowerCase().includes(q) : false);
      const inLessons = ch.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.knowledge.some((k) => k.toLowerCase().includes(q)) ||
          l.memoryTip.toLowerCase().includes(q)
      );
      return inChapter || inLessons;
    });
  }, [searchQuery, skillFilter]);

  const chapter5 = ALL_CHAPTERS.find((c) => c.number === 5)!;

  return (
    <>
      {/* ỨNG DỤNG GIAO DIỆN MÀN HÌNH */}
      <div className="screen-only-root min-h-screen flex flex-col bg-[#F8FAFC] text-navy-900">
        {/* Thanh điều hướng 3 vùng gọn gàng, 1 hàng duy nhất */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            {/* Vùng 1: Tên sách 1 dòng */}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-base sm:text-lg font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lái Xe Số Sàn
            </button>

            {/* Vùng 2: 5 liên kết điều hướng ngắn 1 dòng */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              {[
                { id: 'toc', label: 'Mục lục' },
                { id: 'alignment', label: 'Căn xe' },
                { id: 'situations', label: 'Tình huống' },
                { id: 'plan', label: 'Lộ trình' },
                { id: 'evaluation', label: 'Đánh giá' },
              ].map((item) => {
                const active =
                  view === item.id ||
                  (view === 'lesson' && item.id === 'toc') ||
                  (view === 'appendix' && item.id === 'evaluation');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id as AppView)}
                    className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                      active
                        ? 'text-navy-900 border-safety-600 font-semibold'
                        : 'border-transparent hover:text-navy-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Vùng 3: 1 nút hành động chính */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigate('export')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Xuất PDF
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden p-2 text-navy-900 border border-slate-200 rounded cursor-pointer"
                aria-label="Mở menu điều hướng"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Menu di động */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
              {[
                { id: 'home', label: 'Trang chủ' },
                { id: 'toc', label: `Mục lục (${ALL_CHAPTERS.length} chương)` },
                { id: 'alignment', label: 'Căn xe & Bảng mốc cá nhân' },
                { id: 'situations', label: 'Tình huống (150 câu · 30 nguy hiểm · 29 mẹo)' },
                { id: 'plan', label: 'Lộ trình 8 cấp' },
                { id: 'evaluation', label: 'Đánh giá 11 hạng mục' },
                { id: 'appendix', label: 'Phụ lục & Danh mục kiểm tra' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id as AppView)}
                  className="text-left px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50 rounded cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </header>

        {/* PHẦN NỘI DUNG CHÍNH */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {/* ---------------- 1. TRANG CHỦ / BÌA GIÁO TRÌNH ---------------- */}
          {view === 'home' && (
            <div className="space-y-12">
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-slate-200 rounded-md overflow-hidden">
                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono text-safety-600 font-semibold mb-4">
                      Tài liệu đào tạo lái xe hạng B · Cập nhật 2025–2026
                    </p>
                    <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 leading-[1.16] tracking-tight">
                      Giáo trình Học Lái Ô Tô Số Sàn Phổ Thông
                    </h1>
                    <p className="prose-book text-slate-600 mt-4 max-w-xl">
                      Dành cho người mới (tham chiếu người lái nam cao khoảng 1,75 m) học trên xe tập lái đời cũ tại Việt Nam — chỉ dùng ảnh chụp thực tế đúng tầm mắt ngồi lái, loại bỏ hoàn toàn hình vẽ giả lập, kèm 10 bài hiệu chuẩn cọc mềm và thi sát hạch hạng B.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openLesson('ch-1', '1-1')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Bắt đầu học Chương 1
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('alignment')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-navy-900 bg-white border border-slate-300 hover:bg-slate-50 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Compass className="w-4 h-4 text-safety-600" />
                        Sơ đồ căn xe (Chương 5)
                      </button>
                    </div>
                  </div>

                  {/* Thanh tiến độ học thực tế lưu cục bộ */}
                  <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-semibold text-navy-900">Tiến độ học của bạn</span>
                        <span className="font-mono text-slate-600 tabular-nums">
                          {progress.completedLessonIds.length}/{TOTAL_LESSON_COUNT} bài ({progressPercent}%)
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-pass-600 transition-all duration-300"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openLesson(activeEntry.chapter.id, activeEntry.lesson.id)}
                      className="text-xs font-semibold text-guide-700 hover:text-navy-900 underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Học tiếp bài {activeEntry.lesson.number}
                    </button>
                  </div>
                </div>

                {/* Bìa ảnh thực tế xe tập lái số sàn đời cũ */}
                <div className="lg:col-span-5 relative min-h-[300px] bg-navy-950">
                  <img
                    src={TEXTBOOK_IMAGES.coverYard}
                    alt="Xe sedan số sàn đời cũ trên sân tập lái Việt Nam"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent text-white">
                    <p className="text-xs font-medium">Ảnh chụp thực tế trên sân tập lái Việt Nam</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      Phiên bản chuẩn hóa theo Luật 36/2024/QH15 & Thông tư 12/2025/TT-BCA
                    </p>
                  </div>
                </div>
              </section>

              {/* Dải tóm tắt quy mô giáo trình */}
              <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { num: `${ALL_CHAPTERS.length}`, label: 'Chương & Chuyên đề', sub: '16 chương gốc + Phần A–F' },
                  { num: '30', label: 'Tình huống nguy hiểm', sub: 'Phần G · đủ 8 mục phòng thủ' },
                  { num: '150', label: 'Tình huống tương tác', sub: 'Phần I · 10 nhóm + 29 mẹo (H)' },
                  { num: 'A4', label: 'Xuất PDF sắc nét', sub: 'Đủ A–K, bảng mốc & đáp án' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-md p-5">
                    <div className="font-mono text-2xl font-bold text-navy-900 tabular-nums">{stat.num}</div>
                    <div className="text-sm font-semibold text-navy-900 mt-1">{stat.label}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
                  </div>
                ))}
              </section>

              {/* Lời giới thiệu & 3 Mục tiêu */}
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-md p-7 sm:p-8 space-y-4">
                  <h2 className="text-xl font-bold text-navy-900">Hướng dẫn sử dụng giáo trình cho người mới</h2>
                  <p className="prose-book">
                    Bộ giáo trình này được viết hoàn toàn bằng tiếng Việt gần gũi, đi từ những khái niệm sơ đẳng nhất như chân côn, điểm bắt côn, trụ A hay góc văng đuôi xe. Mỗi bài học đều tuân thủ đầy đủ cấu trúc thực hành chuẩn gồm mục tiêu, nguyên lý, hình minh họa, thao tác từng bước, bài tập gợi ý, bảng lỗi – nguyên nhân – cách sửa, mẹo nhớ nhanh và câu hỏi kiểm tra kèm giải thích.
                  </p>
                  <p className="text-sm text-safety-700 bg-safety-50 border border-safety-600/30 rounded p-4 leading-relaxed">
                    <strong>Nguyên tắc an toàn bắt buộc:</strong> Tuyệt đối không tự lái xe ra đường công cộng khi chưa có giấy phép lái xe hạng B hợp lệ. Những bài tập trên đường dốc, đường đông, trời mưa ngập hay xử lý sự cố phải được thực hiện dưới sự giám sát trực tiếp của giáo viên.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-md p-7 flex flex-col justify-between">
                  <div>
                    <h2 className="text-base font-bold text-navy-900 mb-4">Ba mục tiêu đầu ra</h2>
                    <ol className="space-y-4 text-sm text-slate-700">
                      <li className="flex gap-3">
                        <span className="font-mono font-bold text-safety-600 shrink-0 tabular-nums">01.</span>
                        <span>Hiểu rõ nguyên lý cơ khí và thực hiện đúng thao tác côn – phanh – ga – số trên xe số sàn phổ thông.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-mono font-bold text-safety-600 shrink-0 tabular-nums">02.</span>
                        <span>Nắm vững quy định sát hạch hạng B hiện hành để thi đỗ lý thuyết, sa hình và đường trường.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-mono font-bold text-safety-600 shrink-0 tabular-nums">03.</span>
                        <span>Tự tin quan sát, căn xe và xử lý an toàn trong giao thông thực tế tại Việt Nam.</span>
                      </li>
                    </ol>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('plan')}
                    className="mt-6 text-xs font-semibold text-navy-900 hover:text-safety-600 inline-flex items-center gap-1 cursor-pointer"
                  >
                    Xem kế hoạch học 10 tuần
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>

              {/* Truy cập nhanh các chương trọng tâm */}
              <section>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h2 className="text-xl font-bold text-navy-900">Khám phá nhanh các chương trọng tâm</h2>
                  <button
                    type="button"
                    onClick={() => navigate('toc')}
                    className="text-xs font-semibold text-guide-700 hover:text-navy-900 underline underline-offset-4 cursor-pointer"
                  >
                    Xem toàn bộ {ALL_CHAPTERS.length} chương
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 5, 11].map((num) => {
                    const ch = ALL_CHAPTERS.find((c) => c.number === num)!;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => openLesson(ch.id, ch.lessons[0].id)}
                        className="text-left bg-white border border-slate-200 hover:border-navy-900 rounded-md p-5 transition-colors cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="text-xs text-slate-500 mb-2">
                            Chương {ch.number} · {ch.recommendedWeek}
                          </div>
                          <h3 className="text-base font-bold text-navy-900 leading-snug">{ch.title}</h3>
                          <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">{ch.summary}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-safety-700 flex items-center justify-between">
                          <span>{ch.lessons.length} bài học</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ---------------- 2. MỤC LỤC 16 CHƯƠNG + PHẦN A–B & TÌM KIẾM ---------------- */}
          {view === 'toc' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500 mb-1">16 chương gốc nối tiếp Phần A–F (A1–A4, B1–B6, C1–C5, D1–D5, E1–E4, F1–F3)</p>
                  <h1 className="text-3xl font-bold text-navy-900">Mục lục ({ALL_CHAPTERS.length} chương)</h1>
                </div>
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm bài học (ví dụ: bắt côn, trụ A, ghép ngang...)"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded focus:outline-none focus:border-navy-900"
                  />
                </div>
              </div>

              {/* Bộ lọc nhóm kỹ năng */}
              <div className="flex flex-wrap gap-1.5">
                {SKILL_FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setSkillFilter(f)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      skillFilter === f
                        ? 'bg-navy-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {filteredChapters.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-md p-10 text-center">
                  <p className="text-sm text-slate-600">Không tìm thấy bài học phù hợp với từ khóa “{searchQuery}”.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSkillFilter('Tất cả');
                    }}
                    className="mt-3 text-xs font-semibold text-navy-900 underline cursor-pointer"
                  >
                    Xóa bộ lọc tìm kiếm
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredChapters.map((ch) => {
                    const doneCount = ch.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
                    const chScore = progress.quizScores[`chapter-${ch.id}`];
                    return (
                      <section key={ch.id} className="bg-white border border-slate-200 rounded-md overflow-hidden">
                        <div className="px-6 py-4 bg-navy-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="text-xs text-slate-500">
                              Chương {ch.displayNumber || ch.number} · {ch.group} · {ch.recommendedWeek} · Đã xong {doneCount}/{ch.lessons.length} bài
                              {chScore?.passed && <span className="text-pass-700 font-semibold"> · Đạt bài kiểm tra</span>}
                            </div>
                            <h2 className="text-lg font-bold text-navy-900 mt-0.5">{ch.title}</h2>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveChapterId(ch.id);
                              setActiveLessonId(ch.lessons[0].id);
                              triggerPrint('chapter');
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded text-navy-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            PDF chương này
                          </button>
                        </div>

                        <div className="divide-y divide-slate-100">
                          {ch.lessons.map((l) => {
                            const done = progress.completedLessonIds.includes(l.id);
                            return (
                              <button
                                key={l.id}
                                type="button"
                                onClick={() => openLesson(ch.id, l.id)}
                                className="w-full text-left px-6 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                              >
                                <div className="flex items-baseline gap-3 min-w-0">
                                  <span className="font-mono text-xs font-semibold text-safety-600 tabular-nums shrink-0">
                                    {l.number}
                                  </span>
                                  <span className="text-sm font-medium text-navy-900 truncate">{l.title}</span>
                                </div>
                                <div className="flex items-center gap-3 shrink-0 text-xs text-slate-500">
                                  {l.figureIds.length > 0 && (
                                    <span className="hidden sm:inline">{l.figureIds.length} hình</span>
                                  )}
                                  {done ? (
                                    <span className="text-pass-700 font-semibold inline-flex items-center gap-1">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Xong
                                    </span>
                                  ) : (
                                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ---------------- 3. TRANG ĐỌC BÀI HỌC ---------------- */}
          {view === 'lesson' && (
            <LessonReader
              chapter={activeEntry.chapter}
              lesson={activeEntry.lesson}
              isCompleted={progress.completedLessonIds.includes(activeEntry.lesson.id)}
              onToggleComplete={toggleLessonComplete}
              onSelectLesson={openLesson}
              onPrintLesson={() => triggerPrint('lesson')}
              onPrintChapter={() => triggerPrint('chapter')}
              onSaveQuizScore={saveQuizScore}
              prevTarget={prevTarget}
              nextTarget={nextTarget}
              savedChapterScore={progress.quizScores[`chapter-${activeEntry.chapter.id}`]}
              calibrationProfile={progress.calibrationProfile}
              onChangeCalibrationProfile={updateCalibrationProfile}
            />
          )}

          {/* ---------------- 4. TRUNG TÂM CĂN XE (CHƯƠNG 5: ẢNH THẬT + 10 BÀI HIỆU CHUẨN + MẸO + 19 BÀI) ---------------- */}
          {view === 'alignment' && (
            <div className="space-y-10">
              <div className="pb-5 border-b border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-safety-600 font-semibold mb-1">Chương trọng tâm · Chương 5 (19 bài học)</p>
                  <h1 className="text-3xl font-bold text-navy-900">Tầm nhìn thực tế & Hiệu chuẩn căn xe số sàn</h1>
                  <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
                    Phân biệt rõ 4 loại hình (A: Mắt người lái · B: Vùng nhìn & che khuất · C: Qua gương chiếu hậu · D: Chụp từ bên ngoài đối chiếu). Đã loại bỏ toàn bộ hình vẽ SVG và các ảnh AI sai phối cảnh.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveChapterId('ch-5');
                    setActiveLessonId('5-vision');
                    triggerPrint('chapter');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded hover:bg-navy-800 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Xuất PDF Chương 5
                </button>
              </div>

              {/* Truy cập nhanh chuyên đề mở rộng Phần A (A1–A4) */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { id: 'ch-a1', code: 'A1', title: '13 phương pháp mốc căn xe' },
                  { id: 'ch-a2', code: 'A2', title: 'Căn khoảng cách & kích thước' },
                  { id: 'ch-a3', code: 'A3', title: 'Tình huống căn xe đặc biệt' },
                  { id: 'ch-a4', code: 'A4', title: 'Hiệu chỉnh & bảng mốc cá nhân' },
                ].map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openChapterById(card.id)}
                    className="text-left p-4 bg-white border border-slate-200 rounded-md hover:border-navy-700 cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-mono text-safety-600 font-semibold">Phần A · {card.code}</div>
                    <div className="text-sm font-bold text-navy-900 mt-0.5">{card.title}</div>
                  </button>
                ))}
              </section>

              {/* Bảng mốc căn cá nhân (A4) */}
              <PersonalCalibrationTool
                profile={progress.calibrationProfile}
                onChange={updateCalibrationProfile}
              />

              {/* Bộ 7 ảnh thật đã kiểm duyệt phối cảnh */}
              <RealAlignmentGallery onOpenLesson={(lessonId) => openLesson('ch-5', lessonId)} />

              {/* 10 bài thực hành hiệu chuẩn sân tập */}
              <CalibrationDrillsSection
                completedDrillIds={progress.completedDrillIds}
                onToggleDrill={toggleDrillComplete}
              />

              {/* 6 bước không thấy capo + Cẩm nang mẹo căn xe */}
              <AlignmentTipsHandbook />

              {/* Các vị trí chờ ảnh chụp thật của Chương 5 */}
              <section>
                <h2 className="text-xl font-bold text-navy-900 mb-1">Các vị trí chờ bổ sung ảnh chụp thực tế (Chương 5)</h2>
                <p className="text-sm text-slate-600 mb-4">
                  Giáo trình không dùng hình vẽ giả hoặc ảnh AI lỗi cấu tạo để lấp chỗ trống. Dưới đây là 3 khung hướng dẫn đặt máy ảnh để trung tâm hoặc học viên tự chụp bổ sung khi ra sân tập.
                </p>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {['fig-5-blindzone', 'fig-5-narrow-gap', 'fig-5-gate-entry'].map((id) => (
                    <TechnicalDiagram key={id} figureId={id} compact />
                  ))}
                </div>
              </section>

              {/* Danh sách 19 bài học Chương 5 */}
              <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
                <div className="px-6 py-4 bg-navy-900 text-white">
                  <h2 className="text-base font-bold">19 bài học chuyên sâu của Chương 5</h2>
                  <p className="text-xs text-slate-300 mt-0.5">Bắt đầu từ Bài 5.1 (Xác định tầm nhìn thực tế) và Bài 5.2 (Hiệu chuẩn mốc theo từng xe).</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
                  {chapter5.lessons.map((l) => {
                    const done = progress.completedLessonIds.includes(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => openLesson('ch-5', l.id)}
                        className="text-left bg-white px-5 py-3.5 hover:bg-navy-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-xs font-bold text-safety-600 tabular-nums shrink-0">
                            {l.number}
                          </span>
                          <span className="text-sm font-medium text-navy-900 truncate">{l.title}</span>
                        </div>
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-pass-600 shrink-0" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ---------------- 4B. TRUNG TÂM TÌNH HUỐNG THỰC CHIẾN (PHẦN G–I) ---------------- */}
          {view === 'situations' && (
            <SituationsHubView
              scenarioAnswers={progress.scenarioAnswers}
              onAnswerScenario={handleAnswerScenario}
              onResetScenarios={handleResetScenarios}
              onOpenChapter={openChapterById}
              onOpenAlignment={() => navigate('alignment')}
            />
          )}

          {/* ---------------- 4C. BỘ ĐÁNH GIÁ 11 HẠNG MỤC (PHẦN K) ---------------- */}
          {view === 'evaluation' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Phần K · Tự chấm đa chiều trước khi lái độc lập</p>
                  <h1 className="text-3xl font-bold text-navy-900">Đánh giá năng lực toàn diện</h1>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('appendix')}
                  className="px-4 py-2 text-xs font-semibold text-navy-900 bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Mở Phụ lục & Biển báo
                </button>
              </div>
              <EvaluationRubricView
                ratings={progress.evaluationRatings}
                onSetRating={setEvaluationRating}
                onOpenChapter={openChapterById}
              />
            </div>
          )}

          {/* ---------------- 5. LỘ TRÌNH 8 CẤP (LÀM MỚI) & KẾ HOẠCH 10 TUẦN ---------------- */}
          {view === 'plan' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
                <button
                  type="button"
                  onClick={() => setPlanTab('levels8')}
                  className={`px-4 py-2 text-xs font-semibold rounded border cursor-pointer whitespace-nowrap shrink-0 ${
                    planTab === 'levels8'
                      ? 'bg-navy-900 border-navy-900 text-white'
                      : 'bg-white border-slate-300 text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  Lộ trình 8 cấp (Phần J)
                </button>
                <button
                  type="button"
                  onClick={() => setPlanTab('weeks10')}
                  className={`px-4 py-2 text-xs font-semibold rounded border cursor-pointer whitespace-nowrap shrink-0 ${
                    planTab === 'weeks10'
                      ? 'bg-navy-900 border-navy-900 text-white'
                      : 'bg-white border-slate-300 text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  Kế hoạch tham khảo 10 tuần
                </button>
              </div>

              {planTab === 'levels8' ? (
                <MasteryRoadmapView
                  chapters={ALL_CHAPTERS}
                  completedLevelNumbers={progress.completedLevelNumbers}
                  completedLessonIds={progress.completedLessonIds}
                  onToggleLevel={toggleLevelComplete}
                  onOpenChapter={openChapterById}
                  onResetAll={resetAllProgress}
                />
              ) : (
            <div className="space-y-8">
              <div className="pb-5 border-b border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Kế hoạch đào tạo tham khảo</p>
                  <h1 className="text-3xl font-bold text-navy-900">Lộ trình học 10 tuần cân bằng</h1>
                  <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                    Phân bổ hợp lý giữa học lý thuyết, luyện cảm giác côn – phanh – ga, làm chủ kỹ thuật căn xe Chương 5, ôn thi sát hạch hạng B và lái xe thực tế tại Việt Nam.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAllProgress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 text-slate-700 hover:text-navy-900 rounded cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Đặt lại tiến độ
                </button>
              </div>

              {/* Bảng tổng hợp tiến độ */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-md p-5">
                  <div className="text-xs text-slate-500">Số bài đã hoàn thành</div>
                  <div className="font-mono text-2xl font-bold text-navy-900 mt-1 tabular-nums">
                    {progress.completedLessonIds.length} / {TOTAL_LESSON_COUNT}
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-md p-5">
                  <div className="text-xs text-slate-500">Số tuần đã tích hoàn tất</div>
                  <div className="font-mono text-2xl font-bold text-navy-900 mt-1 tabular-nums">
                    {progress.completedWeekNumbers.length} / 10
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-md p-5">
                  <div className="text-xs text-slate-500">Mục kiểm tra (checklist) đã đạt</div>
                  <div className="font-mono text-2xl font-bold text-navy-900 mt-1 tabular-nums">
                    {progress.checkedItemIds.length} /{' '}
                    {CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0)}
                  </div>
                </div>
              </div>

              {/* Bảng lộ trình từng tuần */}
              <div className="space-y-3">
                {STUDY_PLAN_10_WEEKS.map((w) => {
                  const done = progress.completedWeekNumbers.includes(w.week);
                  return (
                    <div
                      key={w.week}
                      className={`bg-white border rounded-md p-5 transition-colors ${
                        done ? 'border-pass-600/50 bg-pass-50/40' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 flex-1 min-w-[260px]">
                          <button
                            type="button"
                            onClick={() => toggleWeekComplete(w.week)}
                            aria-label={`Đánh dấu hoàn thành Tuần ${w.week}`}
                            className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer transition-colors ${
                              done
                                ? 'bg-pass-600 border-pass-600 text-white'
                                : 'bg-white border-slate-300 hover:border-navy-900'
                            }`}
                          >
                            {done && <Check className="w-3.5 h-3.5" />}
                          </button>
                          <div>
                            <div className="text-xs text-slate-500 mb-0.5">
                              Tuần {w.week} · Chương {w.chapterNumbers.join(', ')} · Đề xuất {w.recommendedHours}
                            </div>
                            <h2 className="text-base font-bold text-navy-900">{w.title}</h2>
                            <p className="text-sm text-slate-700 mt-1">{w.goal}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const ch = ALL_CHAPTERS.find((c) => c.number === w.chapterNumbers[0]);
                            if (ch) openLesson(ch.id, ch.lessons[0].id);
                          }}
                          className="text-xs font-semibold text-navy-900 border border-slate-300 bg-white px-3 py-1.5 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Mở Chương {w.chapterNumbers[0]}
                        </button>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
                        <div>
                          <span className="font-semibold text-navy-900 block mb-0.5">Lý thuyết trọng tâm</span>
                          <span className="text-slate-600">{w.theoryFocus}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-navy-900 block mb-0.5">Bài tập thực hành</span>
                          <span className="text-slate-600">{w.practiceFocus}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-pass-700 block mb-0.5">Tiêu chí đạt & kiểm tra</span>
                          <span className="text-slate-700">{w.passCriteria} — {w.weeklyCheck}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
              )}
            </div>
          )}

          {/* ---------------- 6. PHỤ LỤC TRA CỨU NHANH & CHECKLIST ---------------- */}
          {view === 'appendix' && (
            <div className="space-y-6">
              <div className="pb-5 border-b border-slate-200 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Tra cứu nhanh & Đánh giá</p>
                  <h1 className="text-3xl font-bold text-navy-900">Phụ lục, Danh mục kiểm tra & Pháp lý</h1>
                </div>
                <button
                  type="button"
                  onClick={() => triggerPrint('checklist')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-navy-900 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  In bảng kiểm tra (Checklist)
                </button>
              </div>

              {/* Thanh chọn mục phụ lục */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'procedures', label: 'Quy trình chuẩn & Cần số' },
                  { id: 'signs', label: 'Biển báo QCVN 41:2024' },
                  { id: 'lamps', label: 'Đèn bảng đồng hồ & Đèn xe' },
                  { id: 'checklist', label: 'Danh mục kiểm tra (Checklist)' },
                  { id: 'mistakes', label: 'Lỗi người mới hay gặp' },
                  { id: 'legal', label: 'Nguồn pháp lý & Tài liệu' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAppendixTab(tab.id as typeof appendixTab)}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      appendixTab === tab.id
                        ? 'bg-navy-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {appendixTab === 'procedures' && (
                <div className="space-y-6">
                  <TechnicalDiagram figureId="fig-4-gear-gate" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {QUICK_PROCEDURES.map((proc) => (
                      <div key={proc.id} className="bg-white border border-slate-200 rounded-md p-5">
                        <h2 className="text-base font-bold text-navy-900">{proc.title}</h2>
                        <p className="text-xs text-slate-500 mt-0.5 mb-3">{proc.whenToUse}</p>
                        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                          {proc.steps.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ol>
                        <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-safety-700">
                          <strong>Lưu ý: </strong>
                          {proc.warning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {appendixTab === 'signs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TRAFFIC_SIGNS.map((s) => (
                    <div key={s.id} className="bg-white border border-slate-200 rounded-md p-4 flex items-start gap-4">
                      <div className="w-16 h-12 shrink-0 rounded border border-slate-300 bg-slate-50 flex items-center justify-center font-mono text-xs font-bold text-navy-900">
                        {s.code}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500">
                          <span className="font-mono font-semibold text-navy-900">{s.code}</span> · Nhóm biển {s.group}
                        </div>
                        <h3 className="text-sm font-bold text-navy-900 mt-0.5">{s.name}</h3>
                        <p className="text-xs text-slate-700 mt-1 leading-relaxed">{s.meaning}</p>
                        <p className="text-xs text-guide-700 mt-1">Cách xử lý: {s.actionTip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {appendixTab === 'lamps' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DASHBOARD_LAMPS.map((l) => (
                      <div key={l.id} className="bg-white border border-slate-200 rounded-md p-4 flex items-start gap-3.5">
                        <span
                          className="w-4 h-4 rounded-full shrink-0 mt-1 border border-black/15"
                          style={{ backgroundColor: LAMP_COLOR_HEX[l.color] || '#0F2942' }}
                        />
                        <div>
                          <h3 className="text-sm font-bold text-navy-900">{l.name}</h3>
                          <p className="text-xs text-slate-600 mt-0.5">{l.meaning}</p>
                          <p className="text-xs text-navy-900 font-medium mt-1">{l.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
                    <div className="px-5 py-3 bg-navy-50 border-b border-slate-200 font-bold text-sm text-navy-900">
                      Các loại đèn thường dùng trên xe ô tô số sàn phổ thông
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                          <tr>
                            <th className="py-2.5 px-4 font-semibold">Loại đèn</th>
                            <th className="py-2.5 px-4 font-semibold">Vị trí công tắc</th>
                            <th className="py-2.5 px-4 font-semibold">Khi sử dụng</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {LIGHT_TYPES_TABLE.map((row, i) => (
                            <tr key={i}>
                              <td className="py-3 px-4 font-medium text-navy-900">{row.type}</td>
                              <td className="py-3 px-4 text-slate-600">{row.icon}</td>
                              <td className="py-3 px-4 text-slate-700">{row.usage}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {appendixTab === 'checklist' && (
                <div className="space-y-5">
                  {CHECKLIST_GROUPS.map((g) => {
                    const checkedCount = g.items.filter((i) => progress.checkedItemIds.includes(i.id)).length;
                    return (
                      <section key={g.id} className="bg-white border border-slate-200 rounded-md overflow-hidden">
                        <div className="px-5 py-3.5 bg-navy-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
                          <div>
                            <h2 className="text-sm font-bold text-navy-900">{g.title}</h2>
                            <p className="text-xs text-slate-600">{g.description}</p>
                          </div>
                          <span className="font-mono text-xs text-navy-900 tabular-nums font-semibold">
                            {checkedCount}/{g.items.length} mục
                          </span>
                        </div>
                        <div className="divide-y divide-slate-100">
                          {g.items.map((it) => {
                            const checked = progress.checkedItemIds.includes(it.id);
                            return (
                              <button
                                key={it.id}
                                type="button"
                                onClick={() => toggleChecklistItem(it.id)}
                                className="w-full text-left px-5 py-3 hover:bg-slate-50 flex items-start gap-3 cursor-pointer"
                              >
                                <span
                                  className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                                    checked
                                      ? 'bg-pass-600 border-pass-600 text-white'
                                      : 'bg-white border-slate-300'
                                  }`}
                                >
                                  {checked && <Check className="w-3.5 h-3.5" />}
                                </span>
                                <span className={`text-sm ${checked ? 'line-through text-slate-400' : 'text-navy-900'}`}>
                                  {it.text}
                                  {it.critical && !checked && (
                                    <span className="text-xs text-safety-700 font-semibold"> · Quan trọng</span>
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}

              {appendixTab === 'mistakes' && (
                <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-navy-50 border-b border-slate-200 text-navy-900">
                        <tr>
                          <th className="py-3 px-5 font-semibold">Lỗi người mới thường gặp</th>
                          <th className="py-3 px-5 font-semibold">Cách khắc phục đúng chuẩn</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {COMMON_BEGINNER_MISTAKES.map((row, i) => (
                          <tr key={i}>
                            <td className="py-3.5 px-5 font-medium text-safety-700">{row.mistake}</td>
                            <td className="py-3.5 px-5 text-navy-900">{row.solution}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {appendixTab === 'legal' && (
                <div className="space-y-4">
                  {LEGAL_REFERENCES.map((ref, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-md p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="text-base font-bold text-navy-900">{ref.title}</h2>
                        <span className="font-mono text-xs text-safety-700 font-semibold">{ref.documentCode}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Cơ quan ban hành: {ref.issuer} · Hiệu lực: {ref.effectiveDate} · Rà soát: {ref.checkedDate}
                      </p>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">{ref.summary}</p>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-guide-700 hover:text-navy-900 mt-3"
                        >
                          Cổng thông tin chính thức
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ---------------- 7. TRUNG TÂM XUẤT BẢN PDF KHỔ A4 ---------------- */}
          {view === 'export' && (
            <div className="max-w-4xl space-y-6">
              <div className="pb-5 border-b border-slate-200">
                <p className="text-xs text-slate-500 mb-1">Dàn trang in khổ A4 dọc chuẩn xuất bản</p>
                <h1 className="text-3xl font-bold text-navy-900">Xuất bản giáo trình PDF</h1>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Bản in sử dụng dàn trang chuyên biệt giữ độ sắc nét cao cho toàn bộ ảnh chụp thực tế, ảnh mô phỏng AI đã kiểm duyệt (kèm đường kẻ tham chiếu) và sơ đồ từ trên cao, font Unicode tiếng Việt đầy đủ, tự động tạo bìa sách, mục lục, danh mục hình ảnh, đầu/chân trang và số trang khi bạn chọn <strong>“Lưu dưới dạng PDF”</strong> trong hộp thoại in của trình duyệt.
                </p>
              </div>

              {/* Tùy chọn kèm đáp án */}
              <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-bold text-navy-900">Kèm đáp án & giải thích chi tiết</div>
                  <div className="text-xs text-slate-600">Bật để in sách tự học có lời giải; tắt để in đề thi thử tự làm trên giấy.</div>
                </div>
                <button
                  type="button"
                  onClick={() => setIncludeAnswers((v) => !v)}
                  className={`px-4 py-2 text-xs font-semibold rounded border cursor-pointer transition-colors ${
                    includeAnswers
                      ? 'bg-pass-50 border-pass-600 text-pass-700'
                      : 'bg-white border-slate-300 text-slate-600'
                  }`}
                >
                  {includeAnswers ? 'Đang bật: Có kèm đáp án' : 'Đang tắt: Không kèm đáp án'}
                </button>
              </div>

              {/* File PDF sẵn có trong mã nguồn — mở/tải trực tiếp trên iPad & điện thoại */}
              <div className="bg-navy-900 text-white rounded-md p-6 sm:p-8 flex flex-col gap-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">File PDF trọn bộ có sẵn trong mã nguồn</h2>
                    <p className="text-sm text-slate-300 mt-1.5 max-w-2xl leading-relaxed">
                      Đã kết xuất sẵn 1 file PDF duy nhất (~2,2 MB, khổ A4, đầy đủ 43 chương gốc & Phần A–F, ảnh chụp thực tế, Phần G 30 nguy hiểm, Phần H 29 mẹo, Phần I 150 tình huống kèm đáp án, Lộ trình 8 cấp J, Đánh giá 11 hạng mục K, kế hoạch 10 tuần & phụ lục) tại đường dẫn <span className="font-mono text-white">/giao-trinh-lai-xe-so-san-pho-thong.pdf</span>.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/giao-trinh-lai-xe-so-san-pho-thong.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold bg-safety-600 hover:bg-safety-700 text-white rounded transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Mở PDF trực tiếp (Khuyên dùng cho iPad)
                  </a>
                  <a
                    href="/giao-trinh-lai-xe-so-san-pho-thong.pdf"
                    download="giao-trinh-lai-xe-so-san-pho-thong.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-white text-navy-900 hover:bg-slate-100 rounded transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    Tải file PDF về máy
                  </a>
                  <button
                    type="button"
                    onClick={() => triggerPrint('full')}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold border border-white/30 hover:bg-white/10 text-white rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    In qua trình duyệt
                  </button>
                </div>
                <p className="text-xs text-slate-300">
                  Mẹo cho iPad/iPhone: nếu khung xem trước chặn nút tải, hãy bấm <strong>“Mở PDF trực tiếp”</strong> rồi chọn biểu tượng Chia sẻ → <strong>Lưu vào Tệp (Save to Files)</strong> trên Safari.
                </p>
              </div>

              {printStatus && (
                <div className="p-4 rounded border border-guide-600/30 bg-guide-50 text-xs text-guide-700">
                  {printStatus}
                </div>
              )}

              {/* Các phạm vi xuất riêng lẻ */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Xuất riêng một chương</h3>
                    <p className="text-xs text-slate-600 mt-1">Chọn chương bạn muốn in gọn để mang theo ra sân tập.</p>
                    <select
                      value={activeChapterId}
                      onChange={(e) => {
                        const ch = ALL_CHAPTERS.find((c) => c.id === e.target.value);
                        if (ch) {
                          setActiveChapterId(ch.id);
                          setActiveLessonId(ch.lessons[0].id);
                        }
                      }}
                      className="mt-3 w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded text-navy-900"
                    >
                      {ALL_CHAPTERS.map((c) => (
                        <option key={c.id} value={c.id}>
                          Chương {c.displayNumber || c.number}: {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerPrint('chapter')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded hover:bg-navy-800 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Xuất chương đã chọn
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Xuất bài học hiện tại</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Đang chọn: <strong>Bài {activeEntry.lesson.number} — {activeEntry.lesson.title}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerPrint('lesson')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-navy-900 rounded hover:bg-slate-50 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Xuất bài học hiện tại
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Xuất bảng kiểm tra (Checklist)</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Gồm đủ 4 bảng: trước chuyến đi, sau chuyến đi, chuẩn bị thi sát hạch và phiếu đánh giá 7 hạng mục.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerPrint('checklist')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-navy-900 rounded hover:bg-slate-50 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Xuất checklist học tập
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-navy-900">Xuất bộ kiểm tra tổng hợp ({ALL_CHAPTERS.length} chương)</h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Gom toàn bộ đề kiểm tra cuối mỗi chương thành một tập tài liệu ôn luyện hoàn chỉnh.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerPrint('assessment')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-navy-900 rounded hover:bg-slate-50 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Xuất đề kiểm tra
                  </button>
                </div>
              </div>

              {/* Tải file dữ liệu JSON có thể chỉnh sửa */}
              <div className="bg-slate-50 border border-slate-200 rounded-md p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Tải file dữ liệu giáo trình có cấu trúc (JSON)</h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Dùng để lưu trữ dự phòng, biên tập hoặc cập nhật nội dung riêng cho trung tâm đào tạo của bạn.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={downloadTextbookJson}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-navy-900 rounded hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải tệp dữ liệu JSON
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Chân trang gọn gàng */}
        <footer className="border-t border-slate-200 bg-white mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              <span className="font-semibold text-navy-900">Giáo trình Học Lái Ô Tô Số Sàn Phổ Thông</span>
              <span className="mx-2">·</span>
              <span>Lưu tiến độ cục bộ trên trình duyệt</span>
            </div>
            <div className="flex items-center gap-5">
              <button type="button" onClick={() => navigate('appendix')} className="hover:text-navy-900 cursor-pointer">
                Nguồn pháp lý
              </button>
              <button type="button" onClick={() => navigate('export')} className="hover:text-navy-900 cursor-pointer">
                Xuất PDF khổ A4
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* BẢN IN A4 CHUẨN (CHỈ HIỂN THỊ KHI IN / LƯU PDF) */}
      <PrintEdition
        scope={printScope}
        chapter={printScope === 'chapter' ? activeChapter : activeEntry.chapter}
        lesson={activeEntry.lesson}
        includeAnswers={includeAnswers}
        calibrationProfile={progress.calibrationProfile}
      />
    </>
  );
}
