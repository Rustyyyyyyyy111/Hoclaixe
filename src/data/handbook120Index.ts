import type {
  HandbookActionTag,
  HandbookChapterNumber,
  HandbookScenario,
} from '../types/handbook120';
import { HANDBOOK_CHAPTERS, HANDBOOK_COMBINED_PDF_URL, getHandbookChapterMeta } from './handbook120Chapters';
import { HANDBOOK_CH1 } from './handbook120Ch1';
import { HANDBOOK_CH2 } from './handbook120Ch2';
import { HANDBOOK_CH3 } from './handbook120Ch3';
import { HANDBOOK_CH4 } from './handbook120Ch4';
import { HANDBOOK_CH5 } from './handbook120Ch5';
import { HANDBOOK_CH6 } from './handbook120Ch6';

export { HANDBOOK_CHAPTERS, HANDBOOK_COMBINED_PDF_URL, getHandbookChapterMeta };

export const ALL_HANDBOOK_SCENARIOS: HandbookScenario[] = [
  ...HANDBOOK_CH1,
  ...HANDBOOK_CH2,
  ...HANDBOOK_CH3,
  ...HANDBOOK_CH4,
  ...HANDBOOK_CH5,
  ...HANDBOOK_CH6,
];

export function getHandbookScenariosByChapter(chapter: HandbookChapterNumber): HandbookScenario[] {
  return ALL_HANDBOOK_SCENARIOS.filter((s) => s.chapter === chapter);
}

export function getHandbookScenarioById(id: string): HandbookScenario | undefined {
  return ALL_HANDBOOK_SCENARIOS.find((s) => s.id === id);
}

function normalizeVi(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function filterHandbookScenarios(opts: {
  chapter?: HandbookChapterNumber | 'all';
  query?: string;
  action?: HandbookActionTag | 'all';
  readSet?: Set<string>;
  readFilter?: 'all' | 'read' | 'unread';
}): HandbookScenario[] {
  const q = normalizeVi(opts.query ?? '');
  return ALL_HANDBOOK_SCENARIOS.filter((s) => {
    if (opts.chapter && opts.chapter !== 'all' && s.chapter !== opts.chapter) return false;
    if (opts.action && opts.action !== 'all' && !s.primaryActions.includes(opts.action)) return false;
    if (opts.readFilter === 'read' && opts.readSet && !opts.readSet.has(s.id)) return false;
    if (opts.readFilter === 'unread' && opts.readSet && opts.readSet.has(s.id)) return false;
    if (!q) return true;
    const hay = normalizeVi(
      `${s.code} ${s.title} ${s.roadType} ${s.earlyCues} ${s.handlingSteps.join(' ')} ${s.driverProTips.join(' ')}`,
    );
    return hay.includes(q);
  });
}

export function getHandbookStats() {
  return {
    chapters: HANDBOOK_CHAPTERS.length,
    total: ALL_HANDBOOK_SCENARIOS.length,
    frames: ALL_HANDBOOK_SCENARIOS.length * 4,
    linked: ALL_HANDBOOK_SCENARIOS.filter((s) => Boolean(s.crossRef)).length,
    distinct: ALL_HANDBOOK_SCENARIOS.filter((s) => Boolean(s.distinctFrom)).length,
  };
}
