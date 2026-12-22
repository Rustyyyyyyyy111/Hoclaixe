import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  HazardScenario,
  InteractiveScenario,
  KNOWLEDGE_BASIS_LABEL,
  KnowledgeBasis,
} from '../types/textbook';
import { HAZARD_SCENARIOS_30 } from '../data/partG';
import { EXPERIENCED_DRIVER_TIPS_29 } from '../data/partH';
import { INTERACTIVE_SCENARIOS_150 } from '../data/scenariosIndex';
import { SCENARIO_CATEGORIES_10 } from '../data/masteryFramework';
import { FIGURES } from '../data/figures';
import {
  HAZARD_FALLBACK_IMAGE_BY_ID,
  IMAGE_ORIGIN_BY_KEY,
  IMAGE_ORIGIN_LABEL,
  SCENARIO_CATEGORY_FALLBACK_IMAGE,
  TEXTBOOK_IMAGES,
  TextbookImageKey,
  TextbookImageOrigin,
} from '../data/assets';
import { TechnicalDiagram } from './diagrams/TechnicalDiagram';
import { StepSequenceViewer } from './diagrams/StepSequenceViewer';
import { MANDATORY_SITUATIONS_33, getSequenceById } from '../data/visualSequences';

interface ResolvedScenarioMedia {
  imageKey: TextbookImageKey;
  src: string;
  origin: TextbookImageOrigin;
  originLabel: string;
  isDedicated: boolean;
  note?: string;
}

function resolveScenarioMedia(sc: InteractiveScenario): ResolvedScenarioMedia {
  if (sc.imageKey) {
    const origin = IMAGE_ORIGIN_BY_KEY[sc.imageKey];
    return {
      imageKey: sc.imageKey,
      src: TEXTBOOK_IMAGES[sc.imageKey],
      origin,
      originLabel: IMAGE_ORIGIN_LABEL[origin],
      isDedicated: true,
      note: sc.imageNote,
    };
  }
  const figKey = sc.figureId ? FIGURES[sc.figureId]?.photoKey : undefined;
  if (figKey) {
    const origin = IMAGE_ORIGIN_BY_KEY[figKey];
    return {
      imageKey: figKey,
      src: TEXTBOOK_IMAGES[figKey],
      origin,
      originLabel: IMAGE_ORIGIN_LABEL[origin],
      isDedicated: true,
      note: sc.imageNote,
    };
  }
  const fallbackKey = SCENARIO_CATEGORY_FALLBACK_IMAGE[sc.category] || 'eyeStraight';
  const origin = IMAGE_ORIGIN_BY_KEY[fallbackKey];
  return {
    imageKey: fallbackKey,
    src: TEXTBOOK_IMAGES[fallbackKey],
    origin,
    originLabel: IMAGE_ORIGIN_LABEL[origin],
    isDedicated: false,
  };
}

function resolveHazardMedia(h: HazardScenario): ResolvedScenarioMedia {
  if (h.imageKey) {
    const origin = IMAGE_ORIGIN_BY_KEY[h.imageKey];
    return {
      imageKey: h.imageKey,
      src: TEXTBOOK_IMAGES[h.imageKey],
      origin,
      originLabel: IMAGE_ORIGIN_LABEL[origin],
      isDedicated: true,
      note: h.imageNote,
    };
  }
  const figKey = h.relatedFigureId ? FIGURES[h.relatedFigureId]?.photoKey : undefined;
  if (figKey) {
    const origin = IMAGE_ORIGIN_BY_KEY[figKey];
    return {
      imageKey: figKey,
      src: TEXTBOOK_IMAGES[figKey],
      origin,
      originLabel: IMAGE_ORIGIN_LABEL[origin],
      isDedicated: true,
      note: h.imageNote,
    };
  }
  const fallbackKey = HAZARD_FALLBACK_IMAGE_BY_ID[h.id] || 'seqEmergencyPullover';
  const origin = IMAGE_ORIGIN_BY_KEY[fallbackKey];
  return {
    imageKey: fallbackKey,
    src: TEXTBOOK_IMAGES[fallbackKey],
    origin,
    originLabel: IMAGE_ORIGIN_LABEL[origin],
    isDedicated: false,
  };
}

interface SituationsHubViewProps {
  scenarioAnswers: Record<string, number>;
  onAnswerScenario: (scenarioId: string, optionIndex: number) => void;
  onResetScenarios: () => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenAlignment: () => void;
}

type HubTab = 'interactive' | 'hazards' | 'tips' | 'roadmap33';
type StatusFilter = 'all' | 'unanswered' | 'wrong';

export const SituationsHubView: React.FC<SituationsHubViewProps> = ({
  scenarioAnswers,
  onAnswerScenario,
  onResetScenarios,
  onOpenChapter,
  onOpenAlignment,
}) => {
  const [tab, setTab] = useState<HubTab>('interactive');

  // Phần I: 150 tình huống tương tác
  const [categoryFilter, setCategoryFilter] = useState<string>('Tất cả');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('Tất cả');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [scenarioQuery, setScenarioQuery] = useState('');
  const [activeScenarioId, setActiveScenarioId] = useState<string>(INTERACTIVE_SCENARIOS_150[0].id);
  const [confirmReset, setConfirmReset] = useState(false);

  // Phần G: 30 tình huống nguy hiểm
  const [hazardQuery, setHazardQuery] = useState('');
  const [expandedHazardId, setExpandedHazardId] = useState<string | null>(HAZARD_SCENARIOS_30[0].id);

  // Phần H: 29 mẹo tài xế
  const [tipBasisFilter, setTipBasisFilter] = useState<'all' | KnowledgeBasis>('all');
  const [tipQuery, setTipQuery] = useState('');

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const sc of INTERACTIVE_SCENARIOS_150) {
      const picked = scenarioAnswers[sc.id];
      if (typeof picked === 'number') {
        answered += 1;
        if (picked === sc.correctIndex) correct += 1;
      }
    }
    return { total: INTERACTIVE_SCENARIOS_150.length, answered, correct };
  }, [scenarioAnswers]);

  const filteredScenarios = useMemo(() => {
    const q = scenarioQuery.trim().toLowerCase();
    return INTERACTIVE_SCENARIOS_150.filter((sc) => {
      if (categoryFilter !== 'Tất cả' && sc.category !== categoryFilter) return false;
      if (difficultyFilter !== 'Tất cả' && sc.difficulty !== difficultyFilter) return false;
      const picked = scenarioAnswers[sc.id];
      if (statusFilter === 'unanswered' && typeof picked === 'number') return false;
      if (statusFilter === 'wrong' && (typeof picked !== 'number' || picked === sc.correctIndex)) return false;
      if (!q) return true;
      return (
        sc.title.toLowerCase().includes(q) ||
        sc.question.toLowerCase().includes(q) ||
        sc.egoPosition.toLowerCase().includes(q) ||
        sc.surroundings.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, difficultyFilter, statusFilter, scenarioQuery, scenarioAnswers]);

  const activeScenario: InteractiveScenario | undefined = useMemo(() => {
    const inFiltered = filteredScenarios.find((s) => s.id === activeScenarioId);
    return inFiltered || filteredScenarios[0];
  }, [filteredScenarios, activeScenarioId]);

  const activeIdxInFiltered = activeScenario
    ? filteredScenarios.findIndex((s) => s.id === activeScenario.id)
    : -1;

  const filteredHazards = useMemo(() => {
    const q = hazardQuery.trim().toLowerCase();
    if (!q) return HAZARD_SCENARIOS_30;
    return HAZARD_SCENARIOS_30.filter(
      (h) =>
        h.title.toLowerCase().includes(q) ||
        h.context.toLowerCase().includes(q) ||
        h.mainRisk.toLowerCase().includes(q) ||
        h.immediateActions.some((a) => a.toLowerCase().includes(q))
    );
  }, [hazardQuery]);

  const filteredTips = useMemo(() => {
    const q = tipQuery.trim().toLowerCase();
    return EXPERIENCED_DRIVER_TIPS_29.filter((t) => {
      if (tipBasisFilter !== 'all' && t.basis !== tipBasisFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.tip.toLowerCase().includes(q) ||
        t.whyAndWhen.toLowerCase().includes(q)
      );
    });
  }, [tipBasisFilter, tipQuery]);

  const moveScenario = (delta: number) => {
    if (!filteredScenarios.length) return;
    const nextIdx = (activeIdxInFiltered + delta + filteredScenarios.length) % filteredScenarios.length;
    setActiveScenarioId(filteredScenarios[nextIdx].id);
  };

  return (
    <div className="space-y-6">
      {/* Tiêu đề trang */}
      <div className="pb-4 border-b border-slate-200 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500 mb-1">
            Phần G · Phần H · Phần I — Luyện phản xạ thực chiến Việt Nam
          </p>
          <h1 className="text-3xl font-bold text-navy-900">Trung tâm Tình huống & Mẹo lái xe</h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
            Gồm <strong>150 tình huống tương tác</strong> (10 nhóm × 15 câu),{' '}
            <strong>30 tình huống nguy hiểm & lái xe phòng thủ</strong> đủ 8 mục phân tích và{' '}
            <strong>29 chủ đề mẹo tài xế kinh nghiệm</strong> phân rõ 4 nhãn căn cứ.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => onOpenChapter('ch-e1')}
            className="px-3 py-1.5 bg-white border border-slate-300 text-navy-900 font-medium rounded hover:bg-slate-50 cursor-pointer"
          >
            Xem Phần E (Đèo dốc)
          </button>
          <button
            type="button"
            onClick={onOpenAlignment}
            className="px-3 py-1.5 bg-white border border-slate-300 text-navy-900 font-medium rounded hover:bg-slate-50 cursor-pointer"
          >
            Trung tâm Căn xe
          </button>
        </div>
      </div>

      {/* Thanh 3 tab chính */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'interactive' as const, label: `Phần I · 150 tình huống tương tác (${stats.answered}/${stats.total})` },
            { id: 'hazards' as const, label: `Phần G · 30 tình huống nguy hiểm` },
            { id: 'tips' as const, label: `Phần H · 29 mẹo tài xế kinh nghiệm` },
            { id: 'roadmap33' as const, label: `33 chuỗi tình huống & sơ đồ` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-xs font-semibold rounded border cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                tab === t.id
                  ? 'bg-navy-900 border-navy-900 text-white'
                  : 'bg-white border-slate-300 text-navy-900 hover:bg-slate-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'interactive' && (
          <div className="text-xs text-slate-600 font-mono tabular-nums">
            Đã trả lời: <strong className="text-navy-900">{stats.answered}/{stats.total}</strong> · Đúng:{' '}
            <strong className="text-pass-700">{stats.correct}</strong>
            {stats.answered > 0 && ` (${Math.round((stats.correct / stats.answered) * 100)}%)`}
          </div>
        )}
      </div>

      {/* ===================== TAB 4: 33 CHUỖI TÌNH HUỐNG BẮT BUỘC & SƠ ĐỒ ===================== */}
      {tab === 'roadmap33' && (
        <div className="space-y-6">
          {(() => {
            const seq6 = getSequenceById('seq-traffic-tactics');
            return seq6 ? <StepSequenceViewer sequence={seq6} /> : null;
          })()}

          <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-navy-900">
                Bảng kiểm soát 33 tình huống giao thông bắt buộc (Nhóm 6)
              </h2>
              <span className="text-xs text-slate-600 tabular-nums">
                {MANDATORY_SITUATIONS_33.filter((s) => s.status === 'diagram-ready').length}/{MANDATORY_SITUATIONS_33.length} đã có ảnh & sơ đồ từ trên cao
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-navy-50 text-navy-900 border-b border-slate-200">
                    <th className="py-2.5 px-3 font-semibold w-12">STT</th>
                    <th className="py-2.5 px-3 font-semibold">Tình huống bắt buộc</th>
                    <th className="py-2.5 px-3 font-semibold w-28">Nhóm</th>
                    <th className="py-2.5 px-3 font-semibold w-24 text-center">Khung dự kiến</th>
                    <th className="py-2.5 px-3 font-semibold w-36">Trạng thái ảnh</th>
                    <th className="py-2.5 px-3 font-semibold">Hành động cốt lõi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {MANDATORY_SITUATIONS_33.map((row) => (
                    <tr key={row.order} className="align-top hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-600 tabular-nums">
                        {String(row.order).padStart(2, '0')}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-navy-900">
                        <div>{row.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{row.linkedScenarioHint}</div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600">{row.group}</td>
                      <td className="py-2.5 px-3 text-center font-mono tabular-nums text-slate-700">
                        {row.frameCountPlanned} ảnh
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`font-semibold ${
                            row.status === 'diagram-ready' ? 'text-guide-700' : 'text-slate-500'
                          }`}
                        >
                          {row.status === 'diagram-ready' ? 'Đã có ảnh & sơ đồ' : 'Đang bổ sung'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 leading-relaxed">{row.keyAction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB 1: PHẦN I — 150 TÌNH HUỐNG TƯƠNG TÁC ===================== */}
      {tab === 'interactive' && (
        <div className="space-y-5">
          {/* Thanh lọc + tìm kiếm + reset */}
          <div className="bg-white border border-slate-200 rounded-md p-4 space-y-3">
            <div className="flex flex-wrap gap-3 items-center justify-between">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={scenarioQuery}
                  onChange={(e) => setScenarioQuery(e.target.value)}
                  placeholder="Tìm tình huống (vd: ngập nước, nổ lốp, vòng xuyến...)"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-navy-900"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded text-navy-900"
                >
                  <option value="Tất cả">Mọi độ khó</option>
                  <option value="Cơ bản">Cơ bản</option>
                  <option value="Trung bình">Trung bình</option>
                  <option value="Khó">Khó</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                  className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded text-navy-900"
                >
                  <option value="all">Mọi trạng thái</option>
                  <option value="unanswered">Chưa trả lời</option>
                  <option value="wrong">Làm sai cần ôn</option>
                </select>

                {!confirmReset ? (
                  <button
                    type="button"
                    disabled={stats.answered === 0}
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Làm lại
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-xs">
                    <span className="text-safety-700 font-medium">Xóa hết đáp án?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetScenarios();
                        setConfirmReset(false);
                      }}
                      className="px-2 py-1 bg-safety-600 text-white rounded font-semibold cursor-pointer"
                    >
                      Xác nhận
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-1 border border-slate-300 rounded cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Lọc theo 10 nhóm */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
              {(['Tất cả', ...SCENARIO_CATEGORIES_10] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(cat);
                    setActiveScenarioId('');
                  }}
                  className={`px-2.5 py-1 text-xs rounded border cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    categoryFilter === cat
                      ? 'bg-navy-900 border-navy-900 text-white font-medium'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {!activeScenario ? (
            <div className="bg-white border border-slate-200 rounded-md p-10 text-center text-sm text-slate-600">
              Không có tình huống nào khớp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Cột trái: danh sách tình huống gọn */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-md overflow-hidden">
                <div className="px-4 py-3 bg-navy-50 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-navy-900">
                  <span>Danh sách ({filteredScenarios.length})</span>
                  <span className="text-slate-500 font-normal">Bấm để mở câu</span>
                </div>
                <div className="max-h-[580px] overflow-y-auto divide-y divide-slate-100">
                  {filteredScenarios.map((sc) => {
                    const picked = scenarioAnswers[sc.id];
                    const isAnswered = typeof picked === 'number';
                    const isCorrect = isAnswered && picked === sc.correctIndex;
                    const isActive = sc.id === activeScenario.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setActiveScenarioId(sc.id)}
                        className={`w-full text-left px-4 py-2.5 transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          isActive ? 'bg-navy-900 text-white' : 'hover:bg-slate-50 text-navy-900'
                        }`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`text-[11px] font-mono tabular-nums ${
                              isActive ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            #{String(sc.order).padStart(3, '0')} · {sc.category} · {sc.difficulty}
                          </div>
                          <div className="text-xs font-medium mt-0.5 leading-snug">{sc.title}</div>
                        </div>
                        {isAnswered && (
                          <span className="shrink-0 mt-0.5">
                            {isCorrect ? (
                              <CheckCircle2
                                className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-pass-600'}`}
                              />
                            ) : (
                              <XCircle
                                className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-safety-600'}`}
                              />
                            )}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cột phải: thẻ tình huống tương tác chi tiết */}
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-md p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-mono text-slate-500 tabular-nums">
                      Tình huống #{String(activeScenario.order).padStart(3, '0')} · {activeScenario.category} · Độ khó: {activeScenario.difficulty}
                    </div>
                    <h2 className="text-xl font-bold text-navy-900 mt-1">{activeScenario.title}</h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => moveScenario(-1)}
                      className="px-3 py-1.5 border border-slate-300 rounded text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      Câu trước
                    </button>
                    <button
                      type="button"
                      onClick={() => moveScenario(1)}
                      className="px-3 py-1.5 bg-navy-900 text-white rounded hover:bg-navy-800 cursor-pointer"
                    >
                      Câu tiếp
                    </button>
                  </div>
                </div>

                {/* Minh họa trung thực kèm nhãn nguồn ảnh thật / ảnh mô phỏng AI */}
                {activeScenario.figureId && FIGURES[activeScenario.figureId]?.photoKey ? (
                  <div className="space-y-2">
                    <TechnicalDiagram figureId={activeScenario.figureId} compact />
                    <p className="text-[11px] text-slate-500">
                      Mô tả ảnh chuyên biệt cho tình huống: {activeScenario.shotBrief}
                    </p>
                  </div>
                ) : (
                  (() => {
                    const media = resolveScenarioMedia(activeScenario);
                    return (
                      <figure className="overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                        <div className="relative bg-slate-900">
                          <img
                            src={media.src}
                            alt={activeScenario.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-56 sm:h-64 object-cover"
                          />
                          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold shadow-sm ${
                                media.origin === 'unverified-photo'
                                  ? 'bg-safety-600 text-white'
                                  : 'bg-guide-700 text-white'
                              }`}
                            >
                              {media.originLabel}
                            </span>
                            {!media.isDedicated && (
                              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-navy-900/85 text-white shadow-sm">
                                Ảnh minh họa chủ đề · {activeScenario.category}
                              </span>
                            )}
                          </div>
                        </div>
                        <figcaption className="px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-600 border-t border-slate-200">
                          <span className="font-semibold text-navy-900">Bối cảnh mô tả: </span>
                          {activeScenario.shotBrief}
                          {media.note && (
                            <span className="block mt-1 text-safety-700">{media.note}</span>
                          )}
                        </figcaption>
                      </figure>
                    );
                  })()
                )}

                {/* Bối cảnh 2 dòng rõ ràng */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-navy-50/60 border border-slate-200 rounded p-4">
                  <div>
                    <div className="font-semibold text-navy-900 mb-0.5">Vị trí xe của bạn</div>
                    <p className="text-slate-700 leading-relaxed">{activeScenario.egoPosition}</p>
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900 mb-0.5">Xung quanh hiện tại</div>
                    <p className="text-slate-700 leading-relaxed">{activeScenario.surroundings}</p>
                  </div>
                </div>

                {/* Câu hỏi & 4 phương án */}
                <div className="space-y-3">
                  <p className="text-sm font-bold text-navy-900 leading-relaxed">{activeScenario.question}</p>

                  <div className="space-y-2">
                    {activeScenario.options.map((opt, idx) => {
                      const picked = scenarioAnswers[activeScenario.id];
                      const answered = typeof picked === 'number';
                      const isCorrect = idx === activeScenario.correctIndex;
                      const isPicked = picked === idx;

                      let cls =
                        'bg-white border-slate-300 text-navy-900 hover:bg-slate-50 hover:border-navy-700';
                      if (answered) {
                        if (isCorrect) cls = 'bg-pass-50 border-pass-600 text-pass-700 font-semibold';
                        else if (isPicked && !isCorrect) cls = 'bg-safety-50 border-safety-600 text-safety-700';
                        else cls = 'bg-slate-50 border-slate-200 text-slate-500';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onAnswerScenario(activeScenario.id, idx)}
                          className={`w-full text-left px-4 py-3 text-sm rounded border transition-colors cursor-pointer flex items-start gap-3 ${cls}`}
                        >
                          <span className="font-mono font-bold shrink-0">
                            {['A', 'B', 'C', 'D'][idx]}.
                          </span>
                          <span className="leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Phản hồi ngay sau khi chọn */}
                {typeof scenarioAnswers[activeScenario.id] === 'number' && (
                  <div className="border-t border-slate-200 pt-4 space-y-3 text-xs leading-relaxed">
                    <div
                      className={`p-3.5 rounded border ${
                        scenarioAnswers[activeScenario.id] === activeScenario.correctIndex
                          ? 'bg-pass-50 border-pass-600/40 text-pass-700'
                          : 'bg-safety-50 border-safety-600/40 text-safety-700'
                      }`}
                    >
                      <strong>
                        {scenarioAnswers[activeScenario.id] === activeScenario.correctIndex
                          ? 'Chính xác! '
                          : `Chưa đúng (đáp án đúng là ${['A', 'B', 'C', 'D'][activeScenario.correctIndex]}). `}
                      </strong>
                      {activeScenario.explanation}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                        <div className="font-bold text-safety-700 mb-0.5">Hậu quả nếu xử lý sai</div>
                        <p className="text-slate-700">{activeScenario.wrongConsequences}</p>
                      </div>
                      <div className="p-3 bg-navy-50/70 border border-slate-200 rounded">
                        <div className="font-bold text-navy-900 mb-0.5">Mẹo ghi nhớ nhanh</div>
                        <p className="text-navy-900 font-medium">{activeScenario.memoryTip}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================== TAB 2: PHẦN G — 30 TÌNH HUỐNG NGUY HIỂM ===================== */}
      {tab === 'hazards' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-md p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={hazardQuery}
                onChange={(e) => setHazardQuery(e.target.value)}
                placeholder="Tìm tình huống nguy hiểm (vd: nổ lốp, kẹt ga, ngập, buồn ngủ...)"
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-navy-900"
              />
            </div>
            <div className="text-xs text-slate-600 font-mono tabular-nums">
              Hiển thị {filteredHazards.length}/30 tình huống · Đủ 8 mục bắt buộc
            </div>
          </div>

          <div className="p-3.5 bg-safety-50 border border-safety-600/30 rounded text-xs text-safety-700">
            <strong>Nguyên tắc an toàn:</strong> Tuyệt đối KHÔNG tự thử nghiệm các tình huống nguy hiểm (phanh khẩn cấp, trượt nước, nổ lốp giả định) trên đường công cộng. Mọi bài tập khó phải thực hiện tại sân tập đóng kín có giáo viên hướng dẫn.
          </div>

          <div className="space-y-3">
            {filteredHazards.map((h) => {
              const isOpen = expandedHazardId === h.id;
              const media = resolveHazardMedia(h);
              return (
                <article key={h.id} className="bg-white border border-slate-200 rounded-md overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedHazardId(isOpen ? null : h.id)}
                    className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={media.src}
                        alt={h.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-12 object-cover rounded border border-slate-200 shrink-0 bg-slate-100"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-safety-600 tabular-nums shrink-0">
                            G.{String(h.order).padStart(2, '0')}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                              media.origin === 'unverified-photo'
                                ? 'bg-safety-50 text-safety-700'
                                : 'bg-guide-50 text-guide-700'
                            }`}
                          >
                            {media.originLabel}
                            {!media.isDedicated ? ' · chủ đề' : ''}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-navy-900 mt-0.5">{h.title}</h3>
                        <p className="text-xs text-slate-600 line-clamp-1">{h.context}</p>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-4 text-xs leading-relaxed">
                      <figure className="overflow-hidden rounded border border-slate-200 bg-slate-50">
                        <div className="relative bg-slate-900">
                          <img
                            src={media.src}
                            alt={h.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-56 sm:h-64 object-cover"
                          />
                          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold shadow-sm ${
                                media.origin === 'unverified-photo'
                                  ? 'bg-safety-600 text-white'
                                  : 'bg-guide-700 text-white'
                              }`}
                            >
                              {media.originLabel}
                            </span>
                            {!media.isDedicated && (
                              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-navy-900/85 text-white shadow-sm">
                                Ảnh minh họa tạm · chờ ảnh riêng
                              </span>
                            )}
                          </div>
                        </div>
                        {media.note && (
                          <figcaption className="px-3.5 py-2 text-[11px] text-safety-700 border-t border-slate-200">
                            {media.note}
                          </figcaption>
                        )}
                      </figure>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                          <div className="font-bold text-navy-900 mb-1">1. Bối cảnh</div>
                          <p className="text-slate-700">{h.context}</p>
                        </div>
                        <div className="p-3 bg-safety-50/70 border border-safety-600/20 rounded">
                          <div className="font-bold text-safety-700 mb-1 flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            3. Rủi ro chính
                          </div>
                          <p className="text-slate-800">{h.mainRisk}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 bg-white border border-slate-200 rounded">
                          <div className="font-bold text-navy-900 mb-1">2. Dấu hiệu nhận biết sớm</div>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {h.earlySigns.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-3 bg-pass-50/50 border border-pass-600/25 rounded">
                          <div className="font-bold text-pass-700 mb-1">4. Hành động xử lý ngay</div>
                          <ol className="list-decimal pl-4 space-y-0.5 text-slate-800">
                            {h.immediateActions.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 bg-safety-50 border border-safety-600/30 rounded">
                          <div className="font-bold text-safety-700 mb-1">5. Tuyệt đối không được làm</div>
                          <ul className="list-disc pl-4 space-y-0.5 text-safety-700">
                            {h.neverDo.map((n, i) => (
                              <li key={i}>{n}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-3 bg-white border border-slate-200 rounded">
                          <div className="font-bold text-navy-900 mb-1">6. Bảo vệ người xung quanh</div>
                          <p className="text-slate-700">{h.protectOthers}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 bg-navy-50/60 border border-slate-200 rounded">
                          <div className="font-bold text-navy-900 mb-1 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-navy-700" />
                            7. Cách phòng ngừa trước
                          </div>
                          <p className="text-slate-700">{h.prevention}</p>
                        </div>
                        <div className="p-3 bg-white border border-slate-200 rounded">
                          <div className="font-bold text-navy-900 mb-1">8. Cách luyện an toàn cùng giáo viên</div>
                          <p className="text-slate-700">{h.safeDrillWithInstructor}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================== TAB 3: PHẦN H — 29 MẸO TÀI XẾ KINH NGHIỆM ===================== */}
      {tab === 'tips' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-md p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tipQuery}
                  onChange={(e) => setTipQuery(e.target.value)}
                  placeholder="Tìm mẹo (vd: tắc đường, đổ đèo, mờ kính, xe lạ...)"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-navy-900"
                />
              </div>
              <div className="text-xs text-slate-600 font-mono tabular-nums">
                Hiển thị {filteredTips.length}/29 mẹo
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setTipBasisFilter('all')}
                className={`px-3 py-1 text-xs rounded border cursor-pointer ${
                  tipBasisFilter === 'all'
                    ? 'bg-navy-900 border-navy-900 text-white font-medium'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Tất cả (29)
              </button>
              {(Object.keys(KNOWLEDGE_BASIS_LABEL) as KnowledgeBasis[]).map((basis) => (
                <button
                  key={basis}
                  type="button"
                  onClick={() => setTipBasisFilter(basis)}
                  className={`px-3 py-1 text-xs rounded border cursor-pointer ${
                    tipBasisFilter === basis
                      ? 'bg-navy-900 border-navy-900 text-white font-medium'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {KNOWLEDGE_BASIS_LABEL[basis]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTips.map((item) => (
              <article key={item.id} className="bg-white border border-slate-200 rounded-md p-5 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-safety-600 tabular-nums">
                    Mẹo {String(item.order).padStart(2, '0')}
                  </span>
                  <span className="text-slate-500 font-medium">
                    {KNOWLEDGE_BASIS_LABEL[item.basis]}
                  </span>
                </div>
                <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                <p className="text-xs text-slate-800 leading-relaxed">{item.tip}</p>
                <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                  <div>
                    <strong className="text-navy-900">Vì sao & khi dùng: </strong>
                    {item.whyAndWhen}
                  </div>
                  <div>
                    <strong className="text-safety-700">Tránh nhầm lẫn: </strong>
                    {item.avoidMistake}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* =================== CÁC BẢN IN A4 CHO PHẦN G, H, I =================== */

export const PartGPrintSheet: React.FC = () => (
  <div className="print-chapter-start space-y-4">
    <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2">
      Phần G: 30 tình huống nguy hiểm & lái xe phòng thủ
    </h2>
    <p className="text-[8.5pt] text-safety-700">
      Lưu ý an toàn: Không tự thử nghiệm tình huống nguy hiểm trên đường công cộng; mọi bài tập khó phải thực hiện cùng giáo viên ở khu vực an toàn.
    </p>
    <div className="space-y-3">
      {HAZARD_SCENARIOS_30.map((h) => {
        const media = resolveHazardMedia(h);
        return (
          <div key={h.id} className="p-2.5 border border-slate-300 rounded text-[7.9pt] leading-snug print-avoid-break">
            <div className="flex gap-3 items-start">
              <div className="w-28 shrink-0">
                <img
                  src={media.src}
                  alt={h.title}
                  referrerPolicy="no-referrer"
                  className="w-28 h-[68px] object-cover rounded border border-slate-200"
                />
                <div className="text-[6.2pt] text-slate-500 mt-0.5 text-center leading-tight">
                  {media.originLabel}{!media.isDedicated ? ' (chủ đề)' : ''}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-[9pt] text-navy-900 mb-1">
                  G.{String(h.order).padStart(2, '0')} — {h.title}
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                  <div><strong>Bối cảnh:</strong> {h.context}</div>
                  <div><strong>Rủi ro chính:</strong> {h.mainRisk}</div>
                  <div><strong>Dấu hiệu sớm:</strong> {h.earlySigns.join('; ')}</div>
                  <div><strong>Xử lý ngay:</strong> {h.immediateActions.join(' → ')}</div>
                  <div className="text-safety-700"><strong>Không được làm:</strong> {h.neverDo.join('; ')}</div>
                  <div><strong>Bảo vệ người khác:</strong> {h.protectOthers}</div>
                  <div><strong>Phòng ngừa:</strong> {h.prevention}</div>
                  <div><strong>Luyện an toàn:</strong> {h.safeDrillWithInstructor}</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export const PartHPrintSheet: React.FC = () => (
  <div className="print-chapter-start space-y-3">
    <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2">
      Phần H: 29 mẹo & kinh nghiệm tài xế lâu năm
    </h2>
    <table className="w-full text-[7.6pt] border border-slate-300">
      <thead className="bg-navy-50">
        <tr>
          <th className="border border-slate-300 p-1 text-left w-[20%]">Chủ đề & nhãn căn cứ</th>
          <th className="border border-slate-300 p-1 text-left w-[34%]">Mẹo thực hành</th>
          <th className="border border-slate-300 p-1 text-left w-[24%]">Vì sao & khi dùng</th>
          <th className="border border-slate-300 p-1 text-left">Tránh nhầm lẫn</th>
        </tr>
      </thead>
      <tbody>
        {EXPERIENCED_DRIVER_TIPS_29.map((item) => (
          <tr key={item.id} className="align-top">
            <td className="border border-slate-300 p-1">
              <strong>{item.order}. {item.title}</strong>
              <div className="text-slate-500">[{KNOWLEDGE_BASIS_LABEL[item.basis]}]</div>
            </td>
            <td className="border border-slate-300 p-1">{item.tip}</td>
            <td className="border border-slate-300 p-1">{item.whyAndWhen}</td>
            <td className="border border-slate-300 p-1 text-safety-700">{item.avoidMistake}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const PartIPrintSheet: React.FC<{ includeAnswers: boolean }> = ({ includeAnswers }) => (
  <div className="print-chapter-start space-y-3">
    <h2 className="text-[17pt] font-bold text-navy-900 border-b-2 border-navy-900 pb-2">
      Phần I: Bộ 150 tình huống luyện tập thực tế (10 nhóm)
    </h2>
    <div className="space-y-2">
      {INTERACTIVE_SCENARIOS_150.map((sc) => {
        const media = resolveScenarioMedia(sc);
        return (
          <div key={sc.id} className="p-2 border border-slate-300 rounded text-[7.6pt] leading-snug print-avoid-break">
            <div className="flex gap-2.5 items-start">
              <div className="w-24 shrink-0">
                <img
                  src={media.src}
                  alt={sc.title}
                  referrerPolicy="no-referrer"
                  className="w-24 h-[58px] object-cover rounded border border-slate-200"
                />
                <div className="text-[6pt] text-slate-500 mt-0.5 text-center leading-tight">
                  {media.originLabel}{!media.isDedicated ? ' (chủ đề)' : ''}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-navy-900">
                  #{String(sc.order).padStart(3, '0')} [{sc.category} · {sc.difficulty}] {sc.title}
                </div>
                <div className="text-slate-600 mt-0.5">
                  {sc.egoPosition} {sc.surroundings}
                </div>
                <div className="font-medium mt-0.5">{sc.question}</div>
                <div className="grid grid-cols-2 gap-x-3 mt-0.5 text-slate-700">
                  {sc.options.map((opt, idx) => (
                    <div key={idx}>{['A', 'B', 'C', 'D'][idx]}. {opt}</div>
                  ))}
                </div>
                {includeAnswers && (
                  <div className="mt-1 text-pass-700">
                    <strong>Đáp án {['A', 'B', 'C', 'D'][sc.correctIndex]}:</strong> {sc.explanation}{' '}
                    <span className="text-navy-900">({sc.memoryTip})</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
