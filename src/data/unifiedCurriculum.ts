import { ALL_MANUAL_LESSONS } from './manualIndex';
import { REAL_WORLD_SCENARIOS } from './realWorldScenarios';
import { ALL_HANDBOOK_SCENARIOS } from './handbook120Index';
import { ALL_MASTERY_LESSONS, BRAKING_CORE_QAS, VIOS_11_ALIGNMENT_METHODS } from './masteryKIndex';
import { UNIFIED_MAPPING } from './unifiedMapping';
import { EDITORIAL_GROUPS, type EditorialGroupDef } from './editorialConsolidation';
import {
  SUPPLEMENTAL_3D_SPECS,
  UNIFIED_CHAPTER_NUMBERS,
  UNIFIED_CHAPTERS_META,
} from './unifiedChaptersMeta';
import type { PracticalLesson } from '../types/manual';
import type { RealWorldScenario } from '../types/scenarios';
import type { HandbookScenario } from '../types/handbook120';
import type { MasteryLesson, MasteryVisualSpec } from '../types/masteryK';
import type {
  EditorialVariantNote,
  UnifiedChapterBundle,
  UnifiedChapterNumber,
  UnifiedContentBlock,
  UnifiedCrossRefRow,
  UnifiedItem,
  UnifiedSourceKind,
} from '../types/unifiedCurriculum';

export const UNIFIED_PDF_URL = '/giao-trinh-lai-xe-9-chuong.pdf';
export const UNIFIED_PDF_FILENAME = 'giao-trinh-lai-xe-9-chuong.pdf';

export {
  BRAKING_CORE_QAS,
  VIOS_11_ALIGNMENT_METHODS,
  SUPPLEMENTAL_3D_SPECS,
  UNIFIED_CHAPTER_NUMBERS,
  UNIFIED_CHAPTERS_META,
};

// Tra cứu nhanh dữ liệu gốc theo mã
const manualById = new Map<string, PracticalLesson>(ALL_MANUAL_LESSONS.map((l) => [l.id, l]));
const rwById = new Map<string, RealWorldScenario>(REAL_WORLD_SCENARIOS.map((s) => [s.id, s]));
const hbByCode = new Map<string, HandbookScenario>(ALL_HANDBOOK_SCENARIOS.map((h) => [h.code, h]));
const masteryById = new Map<string, MasteryLesson>(ALL_MASTERY_LESSONS.map((m) => [m.id, m]));
const mappingById = new Map(UNIFIED_MAPPING.map((m) => [m.legacyId, m]));

const masteryVisualById = new Map<string, MasteryVisualSpec>();
for (const m of ALL_MASTERY_LESSONS) {
  for (const v of m.visuals) {
    masteryVisualById.set(v.id, v);
  }
}

export function getMasteryVisualById(id: string): MasteryVisualSpec | undefined {
  return masteryVisualById.get(id);
}

export function getManualLessonSource(id: string): PracticalLesson | undefined {
  return manualById.get(id);
}

export function getHandbookScenarioSource(code: string): HandbookScenario | undefined {
  return hbByCode.get(code);
}

export function getRealWorldScenarioSource(id: string): RealWorldScenario | undefined {
  return rwById.get(id);
}

export function getMasteryLessonSource(id: string): MasteryLesson | undefined {
  return masteryById.get(id);
}

export function getOriginalTitleByLegacyId(legacyId: string): string {
  const manual = manualById.get(legacyId);
  if (manual) return manual.title;
  const rw = rwById.get(legacyId);
  if (rw) return rw.title;
  const hb = hbByCode.get(legacyId);
  if (hb) return hb.title;
  const mk = masteryById.get(legacyId);
  if (mk) return mk.title;
  return legacyId;
}

function getSourceKind(legacyId: string): UnifiedSourceKind {
  return mappingById.get(legacyId)?.sourceKind ?? 'manual-ah';
}

function uniqueStrings(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of list) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
}

function buildBaseFromSource(
  legacyId: string,
  chapterNumber: UnifiedChapterNumber,
  role: EditorialGroupDef['role'],
  orderInChapter: number,
  overrideTitle?: string,
): UnifiedItem | undefined {
  const m = mappingById.get(legacyId);
  const sourceKind = m?.sourceKind;

  if (sourceKind === 'manual-ah') {
    const lesson = manualById.get(legacyId);
    if (!lesson) return undefined;
    const extraBlocks: UnifiedContentBlock[] = [];
    if (lesson.earlyWarning) {
      extraBlocks.push({ label: 'Dấu hiệu cảnh báo sớm', text: lesson.earlyWarning, tone: 'safety' });
    }
    if (lesson.avoidAction) {
      extraBlocks.push({ label: 'Điều tuyệt đối tránh', text: lesson.avoidAction, tone: 'danger' });
    }
    return {
      newCode: `${chapterNumber}.${orderInChapter}`,
      orderInChapter,
      chapterNumber,
      role,
      legacyId,
      sourceKind: 'manual-ah',
      title: overrideTitle ?? lesson.title,
      summary: lesson.situation,
      steps: [...lesson.steps],
      lookAt: lesson.lookAt,
      handsFeet: lesson.handsFeet,
      rightSigns: lesson.rightSigns,
      commonMistake: lesson.commonMistakes,
      quickFix: lesson.howToFix,
      tips: lesson.quickTip ? [lesson.quickTip] : [],
      practiceNote: lesson.practiceGuide,
      safetyNote: lesson.supervisionRequired
        ? lesson.supervisionNote ?? 'Nên tập cùng giáo viên ở sân vắng trước khi áp dụng ngoài đường đông.'
        : lesson.safetyDisclaimer,
      legalNote: lesson.legalBasis
        ? `${lesson.legalBasis.rule} — ${lesson.legalBasis.source} (hiệu lực ${lesson.legalBasis.effectiveDate})`
        : undefined,
      manualImageIds: lesson.imageIds ? [...lesson.imageIds] : undefined,
      manualDiagramId: lesson.diagramId,
      secondaryChapters: m?.secondaryChapters,
      topicTag: lesson.knowledgeTag,
      referenceTable: lesson.referenceTable,
      extraBlocks: extraBlocks.length ? extraBlocks : undefined,
    };
  }

  if (sourceKind === 'real-world') {
    const s = rwById.get(legacyId);
    if (!s) return undefined;
    const extraBlocks: UnifiedContentBlock[] = [
      {
        label: 'Bối cảnh & điểm mù',
        text: `${s.contextAndRisks.roadType}. Mật độ: ${s.contextAndRisks.trafficDensity}. Điểm mù: ${s.contextAndRisks.blindSpots}. Bẫy hay gặp: ${s.contextAndRisks.commonTrap}.`,
        tone: 'guide',
      },
      {
        label: 'Lưu ý địa hình & dòng xe',
        text: s.vehicleTerrainNote,
        tone: 'default',
      },
    ];
    return {
      newCode: `${chapterNumber}.${orderInChapter}`,
      orderInChapter,
      chapterNumber,
      role,
      legacyId,
      sourceKind: 'real-world',
      title: overrideTitle ?? s.title,
      summary: s.povSummary,
      steps: [...s.steps],
      lookAt: s.contextAndRisks.blindSpots,
      handsFeet: `Tốc độ: ${s.checklist.speed} · Số: ${s.checklist.gear} · Chân: ${s.checklist.footPosition} · Xi-nhan/đèn: ${s.checklist.signal}`,
      rightSigns: s.topDownSummary,
      commonMistake: s.mistakesAndFixes.map((p) => p.mistake).join(' · ') || undefined,
      quickFix: s.mistakesAndFixes.map((p) => p.quickFix).join(' · ') || undefined,
      tips: s.frames
        .map((f) => `${f.label}: ${f.povSpec ?? f.topDownSpec ?? f.rightFoot ?? ''}`.trim())
        .filter(Boolean),
      safetyNote: s.safetyNote,
      realWorldId: s.id,
      secondaryChapters: m?.secondaryChapters,
      topicTag: `Mức độ: ${s.difficulty}`,
      extraBlocks,
    };
  }

  if (sourceKind === 'handbook-120') {
    const h = hbByCode.get(legacyId);
    if (!h) return undefined;
    const ct = h.controlsTable;
    return {
      newCode: `${chapterNumber}.${orderInChapter}`,
      orderInChapter,
      chapterNumber,
      role,
      legacyId,
      sourceKind: 'handbook-120',
      title: overrideTitle ?? h.title,
      summary: h.earlyCues,
      steps: [...h.handlingSteps],
      lookAt: h.earlyCues,
      handsFeet: `Chân trái: ${ct.clutchLeft} | Chân phải: ${ct.rightFoot} | Số: ${ct.gear} | Xi-nhan/đèn: ${ct.signalLight} | Vô lăng: ${ct.steering}`,
      commonMistake: h.mistakesAndFixes.map((p) => p.mistake).join(' · ') || undefined,
      quickFix: h.mistakesAndFixes.map((p) => p.quickFix).join(' · ') || undefined,
      tips: [...h.driverProTips],
      handbookCode: h.code,
      secondaryChapters: m?.secondaryChapters,
      topicTag: h.roadType,
      distinctNote: h.distinctFrom,
    };
  }

  if (sourceKind === 'mastery-k') {
    const k = masteryById.get(legacyId);
    if (!k) return undefined;
    const extraBlocks: UnifiedContentBlock[] = [];
    if (k.whyItMatters) {
      extraBlocks.push({ label: 'Vì sao làm vậy', text: k.whyItMatters, tone: 'guide' });
    }
    if (k.beginnerProblem) {
      extraBlocks.push({ label: 'Chỗ người mới hay vướng', text: k.beginnerProblem, tone: 'safety' });
    }
    if (k.limitsAndConditions) {
      extraBlocks.push({ label: 'Phạm vi & điều kiện áp dụng', text: k.limitsAndConditions, tone: 'default' });
    }
    const partsHandsFeet = [
      k.pedals ? `Chân đạp: ${k.pedals}` : '',
      k.gearUsage ? `Tay số: ${k.gearUsage}` : '',
      k.steering ? `Vô lăng: ${k.steering}` : '',
    ].filter(Boolean);
    const corner9 = k.corner9
      ? [
          { label: 'Nhìn đâu', value: k.corner9.lookWhere },
          { label: 'Nhả ga khi nào', value: k.corner9.releaseGasWhen },
          { label: 'Cần phanh không', value: k.corner9.needBrake },
          { label: 'Đi số mấy', value: k.corner9.whichGear },
          { label: 'Bắt đầu đánh lái', value: k.corner9.startSteerWhen },
          { label: 'Tốc độ xoay lái', value: k.corner9.steerSpeed },
          { label: 'Khi nào trả lái', value: k.corner9.unwindWhen },
          { label: 'Khi nào mở ga lại', value: k.corner9.reapplyGasWhen },
          { label: 'Lỗi người mới hay mắc', value: k.corner9.beginnerMistakes },
        ]
      : undefined;
    return {
      newCode: `${chapterNumber}.${orderInChapter}`,
      orderInChapter,
      chapterNumber,
      role,
      legacyId,
      sourceKind: 'mastery-k',
      title: overrideTitle ?? k.title,
      summary: k.context,
      steps: [...k.steps],
      lookAt: k.observation,
      handsFeet: partsHandsFeet.length ? partsHandsFeet.join(' | ') : undefined,
      rightSigns: k.rightSigns,
      commonMistake: k.mistakesAndFixes.map((p) => p.mistake).join(' · ') || undefined,
      quickFix: k.mistakesAndFixes.map((p) => p.fix).join(' · ') || undefined,
      tips: k.teacherTip ? [k.teacherTip] : [],
      safetyNote: k.safetyNote,
      legalNote: k.legalSource,
      evidenceBasis: k.evidenceBasis,
      masteryVisualIds: k.visuals.map((v) => v.id),
      secondaryChapters: m?.secondaryChapters,
      topicTag: k.evidenceBasis,
      distinctNote: k.distinctFrom,
      corner9,
      extraBlocks: extraBlocks.length ? extraBlocks : undefined,
    };
  }

  return undefined;
}

/** Rút trích ngắn gọn điểm khác biệt riêng của một bài nguồn được hợp nhất để không mất chi tiết */
function extractVariantDetail(mergedId: string): EditorialVariantNote | undefined {
  const manual = manualById.get(mergedId);
  if (manual) {
    const note = manual.quickTip || manual.steps[0] || manual.situation;
    return { label: manual.title, detail: note };
  }
  const rw = rwById.get(mergedId);
  if (rw) {
    return {
      label: rw.title,
      detail: `${rw.contextAndRisks.commonTrap} → ${rw.steps[0] ?? rw.povSummary}`,
    };
  }
  const hb = hbByCode.get(mergedId);
  if (hb) {
    return {
      label: hb.title,
      detail: `${hb.earlyCues} · Xử lý: ${hb.handlingSteps[0] ?? hb.controlsTable.rightFoot}`,
    };
  }
  const mk = masteryById.get(mergedId);
  if (mk) {
    return {
      label: mk.title,
      detail: mk.teacherTip || mk.whyItMatters || mk.steps[0] || mk.context,
    };
  }
  return undefined;
}

function mergeIntoPrimary(primary: UnifiedItem, group: EditorialGroupDef): UnifiedItem {
  const mergedIds = group.mergedIds ?? [];
  if (mergedIds.length === 0) {
    return {
      ...primary,
      isAdvanced: group.isAdvanced || primary.isAdvanced,
    };
  }

  const manualImgs = new Set<string>(primary.manualImageIds ?? []);
  const masteryVis = new Set<string>(primary.masteryVisualIds ?? []);
  const tips = [...primary.tips];
  const variants: EditorialVariantNote[] = [];
  let manualDiagramId = primary.manualDiagramId;
  let handbookCode = primary.handbookCode;
  let realWorldId = primary.realWorldId;
  let corner9 = primary.corner9;
  let legalNote = primary.legalNote;
  let safetyNote = primary.safetyNote;

  for (const mid of mergedIds) {
    const m = manualById.get(mid);
    if (m) {
      m.imageIds?.forEach((img) => manualImgs.add(img));
      if (!manualDiagramId && m.diagramId) manualDiagramId = m.diagramId;
      if (m.quickTip) tips.push(m.quickTip);
      if (!legalNote && m.legalBasis) {
        legalNote = `${m.legalBasis.rule} — ${m.legalBasis.source} (hiệu lực ${m.legalBasis.effectiveDate})`;
      }
      if (!safetyNote && m.safetyDisclaimer) safetyNote = m.safetyDisclaimer;
    }

    const mk = masteryById.get(mid);
    if (mk) {
      mk.visuals.forEach((v) => masteryVis.add(v.id));
      if (mk.teacherTip) tips.push(mk.teacherTip);
      if (!legalNote && mk.legalSource) legalNote = mk.legalSource;
      if (!safetyNote && mk.safetyNote) safetyNote = mk.safetyNote;
      if (!corner9 && mk.corner9) {
        corner9 = [
          { label: 'Nhìn đâu', value: mk.corner9.lookWhere },
          { label: 'Nhả ga khi nào', value: mk.corner9.releaseGasWhen },
          { label: 'Cần phanh không', value: mk.corner9.needBrake },
          { label: 'Đi số mấy', value: mk.corner9.whichGear },
          { label: 'Bắt đầu đánh lái', value: mk.corner9.startSteerWhen },
          { label: 'Tốc độ xoay lái', value: mk.corner9.steerSpeed },
          { label: 'Khi nào trả lái', value: mk.corner9.unwindWhen },
          { label: 'Khi nào mở ga lại', value: mk.corner9.reapplyGasWhen },
          { label: 'Lỗi người mới hay mắc', value: mk.corner9.beginnerMistakes },
        ];
      }
    }

    const hb = hbByCode.get(mid);
    if (hb) {
      if (!handbookCode) handbookCode = hb.code;
      hb.driverProTips.slice(0, 1).forEach((t) => tips.push(t));
    }

    const rw = rwById.get(mid);
    if (rw) {
      if (!realWorldId) realWorldId = rw.id;
      if (!safetyNote && rw.safetyNote) safetyNote = rw.safetyNote;
    }

    const variant = extractVariantDetail(mid);
    if (variant) variants.push(variant);
  }

  return {
    ...primary,
    isAdvanced: group.isAdvanced || primary.isAdvanced,
    mergedLegacyIds: [...mergedIds],
    variants: variants.length ? variants : undefined,
    manualImageIds: manualImgs.size ? Array.from(manualImgs).slice(0, 4) : undefined,
    manualDiagramId,
    masteryVisualIds: masteryVis.size ? Array.from(masteryVis).slice(0, 3) : undefined,
    handbookCode,
    realWorldId,
    corner9,
    legalNote,
    safetyNote,
    tips: uniqueStrings(tips).slice(0, 5),
  };
}

function buildAllChapters(): UnifiedChapterBundle[] {
  return UNIFIED_CHAPTER_NUMBERS.map((num) => {
    const meta = UNIFIED_CHAPTERS_META[num];
    const groups = EDITORIAL_GROUPS.filter((g) => g.chapterNumber === num);
    const items: UnifiedItem[] = [];
    const bySource: Record<UnifiedSourceKind, number> = {
      'manual-ah': 0,
      'real-world': 0,
      'handbook-120': 0,
      'mastery-k': 0,
    };

    groups.forEach((g) => {
      const orderInChapter = items.length + 1;
      let built: UnifiedItem | undefined;

      if (g.isNewDeepLesson && g.newLessonContent) {
        const nl = g.newLessonContent;
        built = {
          newCode: `${num}.${orderInChapter}`,
          orderInChapter,
          chapterNumber: num,
          role: g.role,
          legacyId: g.primaryId,
          sourceKind: 'mastery-k',
          title: g.title ?? g.primaryId,
          summary: nl.summary,
          steps: nl.steps,
          lookAt: nl.lookAt,
          handsFeet: nl.handsFeet,
          rightSigns: nl.rightSigns,
          commonMistake: nl.commonMistake,
          quickFix: nl.quickFix,
          tips: nl.tips,
          safetyNote: nl.safetyNote,
          topicTag: nl.topicTag ?? 'Bổ sung mới',
          isAdvanced: g.isAdvanced,
          isNewDeepLesson: true,
        };
      } else {
        const base = buildBaseFromSource(g.primaryId, num, g.role, orderInChapter, g.title);
        if (base) {
          built = mergeIntoPrimary(base, g);
        }
      }

      if (built) {
        items.push(built);
        if (!built.isNewDeepLesson) {
          bySource[built.sourceKind]++;
        }
      }
    });

    const guideItems = items.filter((i) => i.role === 'guide');
    const exerciseItems = items.filter((i) => i.role === 'exercise');
    const situationItems = items.filter((i) => i.role === 'situation');

    return {
      meta,
      guideItems,
      exerciseItems,
      situationItems,
      allItems: items,
      counts: {
        guide: guideItems.length,
        exercise: exerciseItems.length,
        situation: situationItems.length,
        total: items.length,
        bySource,
      },
    };
  });
}

export const UNIFIED_CHAPTERS: UnifiedChapterBundle[] = buildAllChapters();

export const ALL_UNIFIED_ITEMS: UnifiedItem[] = UNIFIED_CHAPTERS.flatMap((c) => c.allItems);

// Bảng đối chiếu ĐẦY ĐỦ cho toàn bộ 309 mã gốc (kept + merged + removed) -> trỏ về đúng bài mới
export const UNIFIED_CROSS_REF_ROWS: UnifiedCrossRefRow[] = (() => {
  const rows: UnifiedCrossRefRow[] = [];
  const itemByPrimaryId = new Map(ALL_UNIFIED_ITEMS.map((i) => [i.legacyId, i]));

  for (const g of EDITORIAL_GROUPS) {
    const item = itemByPrimaryId.get(g.primaryId);
    if (!item) continue;
    const shortTitle = UNIFIED_CHAPTERS_META[item.chapterNumber].shortTitle;

    if (!g.isNewDeepLesson) {
      rows.push({
        newCode: item.newCode,
        chapterNumber: item.chapterNumber,
        chapterShortTitle: shortTitle,
        role: item.role,
        legacyId: g.primaryId,
        sourceKind: getSourceKind(g.primaryId),
        title: getOriginalTitleByLegacyId(g.primaryId),
        reason: g.editorialReason,
      });
    }

    for (const mid of g.mergedIds ?? []) {
      rows.push({
        newCode: item.newCode,
        chapterNumber: item.chapterNumber,
        chapterShortTitle: shortTitle,
        role: item.role,
        legacyId: mid,
        sourceKind: getSourceKind(mid),
        title: getOriginalTitleByLegacyId(mid),
        reason: `Đã hợp nhất vào mục ${item.newCode} (${item.title})`,
      });
    }

    for (const rem of g.removedIds ?? []) {
      rows.push({
        newCode: item.newCode,
        chapterNumber: item.chapterNumber,
        chapterShortTitle: shortTitle,
        role: item.role,
        legacyId: rem.legacyId,
        sourceKind: getSourceKind(rem.legacyId),
        title: getOriginalTitleByLegacyId(rem.legacyId),
        reason: `Đã loại bỏ trùng: ${rem.reason}`,
      });
    }
  }
  return rows;
})();

export const UNIFIED_TOTAL_STATS = {
  chapters: UNIFIED_CHAPTERS.length,
  totalItems: ALL_UNIFIED_ITEMS.length,
  totalGuides: UNIFIED_CHAPTERS.reduce((s, c) => s + c.counts.guide, 0),
  totalExercises: UNIFIED_CHAPTERS.reduce((s, c) => s + c.counts.exercise, 0),
  totalSituations: UNIFIED_CHAPTERS.reduce((s, c) => s + c.counts.situation, 0),
  supplemental3D: Object.keys(SUPPLEMENTAL_3D_SPECS).length,
  originalTotal: UNIFIED_MAPPING.length,
  newlyAdded: ALL_UNIFIED_ITEMS.filter((i) => i.isNewDeepLesson).length,
  advancedCount: ALL_UNIFIED_ITEMS.filter((i) => i.isAdvanced).length,
};

export function getUnifiedChapter(num: UnifiedChapterNumber): UnifiedChapterBundle {
  return UNIFIED_CHAPTERS.find((c) => c.meta.number === num) ?? UNIFIED_CHAPTERS[0];
}

export function findUnifiedByNewCode(newCode: string): UnifiedItem | undefined {
  return ALL_UNIFIED_ITEMS.find((i) => i.newCode === newCode);
}

export function findUnifiedByLegacyId(query: string): UnifiedCrossRefRow[] {
  const q = query.trim().toLowerCase();
  if (!q) return UNIFIED_CROSS_REF_ROWS;
  return UNIFIED_CROSS_REF_ROWS.filter(
    (r) =>
      r.legacyId.toLowerCase().includes(q) ||
      r.newCode.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.reason.toLowerCase().includes(q),
  );
}

export function searchUnifiedItems(query: string): UnifiedItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_UNIFIED_ITEMS;
  return ALL_UNIFIED_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.newCode.toLowerCase().includes(q) ||
      item.tips.some((t) => t.toLowerCase().includes(q)) ||
      item.steps.some((s) => s.toLowerCase().includes(q)) ||
      (item.variants?.some(
        (v) => v.label.toLowerCase().includes(q) || v.detail.toLowerCase().includes(q),
      ) ??
        false),
  );
}

export const SOURCE_KIND_LABEL: Record<UnifiedSourceKind, string> = {
  'manual-ah': 'Bài thực hành A–H',
  'real-world': 'Tình huống thực tế',
  'handbook-120': 'Kho 120 tình huống',
  'mastery-k': 'Chuyên đề bổ sung K1–K6',
};
