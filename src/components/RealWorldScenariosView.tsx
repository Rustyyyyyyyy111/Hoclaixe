import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Compass,
  Eye,
  Footprints,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  REAL_WORLD_CATEGORIES,
  REAL_WORLD_SCENARIOS,
  getRealWorldCategoryMeta,
  getRealWorldScenariosByCategory,
  getRealWorldScenarioStats,
} from '../data/realWorldScenarios';
import type {
  RealWorldCategoryId,
  RealWorldScenario,
  ScenarioDifficulty,
} from '../types/scenarios';
import type { StoryboardTone } from '../types/storyboard';

const DIFFICULTY_STYLE: Record<ScenarioDifficulty, string> = {
  'cơ bản': 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]',
  'trung bình': 'bg-[#F0F9FF] border-[#7DD3FC] text-[#075985]',
  'thực chiến': 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]',
};

const DIFFICULTY_LABEL: Record<ScenarioDifficulty, string> = {
  'cơ bản': 'Cơ bản',
  'trung bình': 'Trung bình',
  'thực chiến': 'Nâng cao',
};

const TONE_BORDER: Record<StoryboardTone, string> = {
  action: 'border-slate-200',
  safe: 'border-[#A7F3D0]',
  danger: 'border-[#FECACA]',
  caution: 'border-[#FED7AA]',
};

const TONE_NUM: Record<StoryboardTone, string> = {
  action: 'bg-[#0F2942] text-white',
  safe: 'bg-[#047857] text-white',
  danger: 'bg-[#B91C1C] text-white',
  caution: 'bg-[#C2410C] text-white',
};

const TONE_ROLE: Record<StoryboardTone, string> = {
  action: 'text-[#0369A1]',
  safe: 'text-[#047857]',
  danger: 'text-[#B91C1C]',
  caution: 'text-[#C2410C]',
};

interface RealWorldScenariosViewProps {
  onClose: () => void;
}

export const RealWorldScenariosView: React.FC<RealWorldScenariosViewProps> = ({ onClose }) => {
  const stats = useMemo(() => getRealWorldScenarioStats(), []);
  const [activeCatId, setActiveCatId] = useState<RealWorldCategoryId>(REAL_WORLD_CATEGORIES[0].id);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | ScenarioDifficulty>('all');

  const scenariosInCat = useMemo(() => {
    const list = getRealWorldScenariosByCategory(activeCatId);
    if (difficultyFilter === 'all') return list;
    return list.filter((s) => s.difficulty === difficultyFilter);
  }, [activeCatId, difficultyFilter]);

  const [activeScenarioId, setActiveScenarioId] = useState<string>(REAL_WORLD_SCENARIOS[0].id);

  const activeScenario: RealWorldScenario = useMemo(() => {
    return (
      scenariosInCat.find((s) => s.id === activeScenarioId) ??
      scenariosInCat[0] ??
      REAL_WORLD_SCENARIOS[0]
    );
  }, [scenariosInCat, activeScenarioId]);

  const activeCategory = useMemo(() => getRealWorldCategoryMeta(activeCatId), [activeCatId]);

  const handleSelectCategory = (id: RealWorldCategoryId) => {
    setActiveCatId(id);
    const first = getRealWorldScenariosByCategory(id)[0];
    if (first) setActiveScenarioId(first.id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Thanh đầu */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] hover:underline mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Quay lại 8 nhóm gốc A–H
          </button>
          <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#0F2942] leading-snug">
            Tình Huống Lái Xe Thực Tế Việt Nam
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {stats.categories} chuyên mục · {stats.scenarios} tình huống thực tế ·{' '}
            {stats.frames} bước minh họa.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="rw-diff" className="text-slate-600 font-medium">
            Mức độ:
          </label>
          <select
            id="rw-diff"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | ScenarioDifficulty)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[#0F2942] font-medium"
          >
            <option value="all">Tất cả mức độ</option>
            <option value="cơ bản">Cơ bản</option>
            <option value="trung bình">Trung bình</option>
            <option value="thực chiến">Nâng cao</option>
          </select>
        </div>
      </div>

      {/* 6 nhóm chuyên mục */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {REAL_WORLD_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCatId;
          const count = getRealWorldScenariosByCategory(cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelectCategory(cat.id)}
              className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F2942] border-[#0F2942] text-white'
                  : 'bg-white border-slate-200 text-[#0F2942] hover:bg-slate-50'
              }`}
            >
              <div
                className={`text-[10.5px] font-mono font-bold ${
                  isActive ? 'text-[#FDBA74]' : 'text-[#0369A1]'
                }`}
              >
                {cat.code} · {count} bài
              </div>
              <div className="text-xs font-bold leading-snug mt-0.5">{cat.shortTitle}</div>
            </button>
          );
        })}
      </div>

      {/* Mô tả nhóm & chọn tình huống trong nhóm */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold text-[#0F2942]">
            {activeCategory.code}: {activeCategory.title}
          </h2>
          <span className="text-xs font-semibold text-[#C2410C]">{activeCategory.focusRule}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {scenariosInCat.length === 0 ? (
            <p className="text-xs text-slate-500">Không có tình huống khớp bộ lọc mức độ.</p>
          ) : (
            scenariosInCat.map((sc) => {
              const selected = sc.id === activeScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveScenarioId(sc.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer text-left ${
                    selected
                      ? 'bg-[#E8EFF6] border-[#0F2942] text-[#0F2942]'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="font-mono text-[#0369A1] mr-1.5">
                    {activeCategory.code}.{sc.order}
                  </span>
                  {sc.title}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chi tiết tình huống */}
      <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6">
        {/* Tiêu đề & độ khó */}
        <header className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-mono font-semibold text-[#0369A1]">
              {activeCategory.code}.{activeScenario.order} · Mã: {activeScenario.id}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F2942] mt-0.5 leading-snug">
              {activeScenario.title}
            </h3>
          </div>
          <span
            className={`px-2.5 py-1 rounded-md text-xs font-bold border uppercase tracking-wide ${DIFFICULTY_STYLE[activeScenario.difficulty]}`}
          >
            {DIFFICULTY_LABEL[activeScenario.difficulty]}
          </span>
        </header>

        {activeScenario.safetyNote && (
          <div className="flex items-start gap-2.5 border-l-4 border-[#DC2626] bg-[#FEF2F2] px-4 py-3 text-sm text-[#7F1D1D]">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
            <span>{activeScenario.safetyNote}</span>
          </div>
        )}

        {/* Split-view POV 3 gương + Top-down */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col">
            <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-bold text-[#0F2942] flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#0369A1]" />
              Trái · Góc nhìn ghế lái
            </div>
            <div className="p-3 flex items-center justify-center bg-white">
              <img
                src={`/sprites/${activeScenario.mainPovSprite}.svg`}
                alt={`Góc nhìn ghế lái: ${activeScenario.title}`}
                className="w-full max-w-[360px] aspect-[4/3] object-contain"
              />
            </div>
            <div className="px-3.5 py-2 border-t border-slate-200 text-xs text-slate-700 leading-snug">
              {activeScenario.povSummary}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col">
            <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-bold text-[#0F2942] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#047857]" />
              Phải · Nhìn từ trên xuống
            </div>
            <div className="p-3 flex items-center justify-center bg-white">
              <img
                src={`/sprites/${activeScenario.mainTopSprite}.svg`}
                alt={`Nhìn từ trên xuống: ${activeScenario.title}`}
                className="w-full max-w-[360px] aspect-[4/3] object-contain"
              />
            </div>
            <div className="px-3.5 py-2 border-t border-slate-200 text-xs text-slate-700 leading-snug">
              {activeScenario.topDownSummary}
            </div>
          </div>
        </section>

        {/* Bối cảnh & Rủi ro chính + Checklist */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2 text-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F2942] flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-[#C2410C]" />
              Bối cảnh & rủi ro chính
            </div>
            <ul className="space-y-1.5 text-slate-800 text-[13.5px] leading-snug">
              <li>
                <strong className="text-[#0F2942]">Loại đường:</strong>{' '}
                {activeScenario.contextAndRisks.roadType}
              </li>
              <li>
                <strong className="text-[#0F2942]">Mật độ:</strong>{' '}
                {activeScenario.contextAndRisks.trafficDensity}
              </li>
              <li>
                <strong className="text-[#0F2942]">Điểm mù:</strong>{' '}
                {activeScenario.contextAndRisks.blindSpots}
              </li>
              <li>
                <strong className="text-[#B91C1C]">Bẫy hay gặp:</strong>{' '}
                {activeScenario.contextAndRisks.commonTrap}
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-4 space-y-2 text-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#075985] flex items-center gap-1.5">
              <ClipboardList className="w-4 h-4" />
              Checklist trước khi vào tình huống
            </div>
            <ul className="space-y-1.5 text-slate-800 text-[13.5px] leading-snug">
              <li>
                <strong className="text-[#0F2942]">Tốc độ gợi ý:</strong>{' '}
                {activeScenario.checklist.speed}
              </li>
              <li>
                <strong className="text-[#0F2942]">Cấp số:</strong> {activeScenario.checklist.gear}
              </li>
              <li>
                <strong className="text-[#0F2942]">Tư thế chân chờ:</strong>{' '}
                {activeScenario.checklist.footPosition}
              </li>
              <li>
                <strong className="text-[#0F2942]">Xi-nhan / tín hiệu:</strong>{' '}
                {activeScenario.checklist.signal}
              </li>
            </ul>
          </div>
        </section>

        {/* Storyboard 5 khung */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] flex items-center gap-1.5">
              <Footprints className="w-4 h-4 text-[#0369A1]" />
              Các bước thao tác · {activeScenario.frames.length} bước
            </h4>
            <span className="text-xs text-slate-500">Mỗi ô 1 hành động + nhãn ngắn 2–4 từ</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {activeScenario.frames.map((frame, i) => (
              <div
                key={`${activeScenario.id}-${i}`}
                className={`rounded-lg border bg-white p-2 flex flex-col gap-1.5 ${TONE_BORDER[frame.tone]}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`w-5 h-5 rounded text-[11px] font-mono font-bold flex items-center justify-center shrink-0 tabular-nums ${TONE_NUM[frame.tone]}`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-[10.5px] font-semibold truncate ${TONE_ROLE[frame.tone]}`}>
                    {frame.role}
                  </span>
                </div>
                <div className="w-full aspect-[4/3] rounded bg-[#F8FAFC] overflow-hidden flex items-center justify-center">
                  <img
                    src={`/sprites/${frame.spriteId}.svg`}
                    alt={`${frame.role}: ${frame.label}`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-[12px] font-bold text-[#0F2942] text-center leading-snug min-h-[2rem] flex items-center justify-center px-0.5">
                  {frame.label}
                </div>
                {(frame.leftFoot || frame.rightFoot || frame.shifter) && (
                  <div className="border-t border-slate-100 pt-1 text-[10.5px] text-slate-600 leading-tight space-y-0.5">
                    {frame.leftFoot && (
                      <div>
                        <strong className="text-[#0369A1]">Trái:</strong> {frame.leftFoot}
                      </div>
                    )}
                    {frame.rightFoot && (
                      <div>
                        <strong className="text-[#C2410C]">Phải:</strong> {frame.rightFoot}
                      </div>
                    )}
                    {frame.shifter && (
                      <div>
                        <strong className="text-[#0F2942]">Số:</strong> {frame.shifter}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Cách làm từng bước */}
        <section className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
            Cách làm từng bước
          </h4>
          <ol className="space-y-2.5">
            {activeScenario.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold w-6 h-6 rounded bg-[#0F2942] text-white flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-[14.5px] text-slate-900 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <div className="rounded-lg border border-[#FDBA74] bg-[#FFF7ED] px-3.5 py-2.5 text-xs text-[#9A3412] leading-relaxed">
            <strong>Lưu ý theo dòng xe & địa hình: </strong>
            {activeScenario.vehicleTerrainNote}
          </div>
        </section>

        {/* Lỗi sai phổ biến & cách sửa nhanh */}
        <section className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#B91C1C] flex items-center gap-1.5">
            <Wrench className="w-4 h-4" />
            Lỗi sai phổ biến & cách sửa nhanh
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeScenario.mistakesAndFixes.map((pair, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden text-[13.5px]"
              >
                <div className="px-3.5 py-2 bg-[#FEF2F2] border-b border-[#FECACA] text-[#7F1D1D]">
                  <strong>Lỗi: </strong>
                  {pair.mistake}
                </div>
                <div className="px-3.5 py-2 bg-[#ECFDF5] text-[#065F46] flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Sửa nhanh: </strong>
                    {pair.quickFix}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
