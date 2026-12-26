import { MASTERY_K1_LESSONS } from './masteryK1Corners';
import { MASTERY_K2_LESSONS } from './masteryK2Braking';
import { MASTERY_K3_LESSONS } from './masteryK3Shifting';
import { MASTERY_K4_LESSONS } from './masteryK4Smooth';
import { MASTERY_K5_LESSONS } from './masteryK5ViosAlign';
import { MASTERY_K6_LESSONS } from './masteryK6Vietnam';
import {
  BRAKING_CORE_QAS,
  MASTERY_COMBINED_PDF_URL,
  MASTERY_MODULES,
  VIOS_11_ALIGNMENT_METHODS,
  getMasteryModuleMeta,
} from './masteryKMeta';
import type { EvidenceBasis, MasteryLesson, MasteryModuleId } from '../types/masteryK';

export {
  BRAKING_CORE_QAS,
  MASTERY_COMBINED_PDF_URL,
  MASTERY_K1_LESSONS,
  MASTERY_K2_LESSONS,
  MASTERY_K3_LESSONS,
  MASTERY_K4_LESSONS,
  MASTERY_K5_LESSONS,
  MASTERY_K6_LESSONS,
  MASTERY_MODULES,
  VIOS_11_ALIGNMENT_METHODS,
  getMasteryModuleMeta,
};

export const ALL_MASTERY_LESSONS: MasteryLesson[] = [
  ...MASTERY_K1_LESSONS,
  ...MASTERY_K2_LESSONS,
  ...MASTERY_K3_LESSONS,
  ...MASTERY_K4_LESSONS,
  ...MASTERY_K5_LESSONS,
  ...MASTERY_K6_LESSONS,
];

export const MASTERY_LESSONS_BY_MODULE: Record<MasteryModuleId, MasteryLesson[]> = {
  K1: MASTERY_K1_LESSONS,
  K2: MASTERY_K2_LESSONS,
  K3: MASTERY_K3_LESSONS,
  K4: MASTERY_K4_LESSONS,
  K5: MASTERY_K5_LESSONS,
  K6: MASTERY_K6_LESSONS,
};

export const MASTERY_STATS = {
  totalModules: MASTERY_MODULES.length,
  totalLessons: ALL_MASTERY_LESSONS.length,
  totalVisuals: ALL_MASTERY_LESSONS.reduce((acc, item) => acc + item.visuals.length, 0),
  countsByModule: {
    K1: MASTERY_K1_LESSONS.length,
    K2: MASTERY_K2_LESSONS.length,
    K3: MASTERY_K3_LESSONS.length,
    K4: MASTERY_K4_LESSONS.length,
    K5: MASTERY_K5_LESSONS.length,
    K6: MASTERY_K6_LESSONS.length,
  } as Record<MasteryModuleId, number>,
};

export function getMasteryLessonById(id: string): MasteryLesson | undefined {
  return ALL_MASTERY_LESSONS.find((item) => item.id === id);
}

export function filterMasteryLessons(
  lessons: MasteryLesson[],
  query: string,
  evidenceFilter: EvidenceBasis | 'all'
): MasteryLesson[] {
  const q = query.trim().toLowerCase();
  return lessons.filter((item) => {
    if (evidenceFilter !== 'all' && item.evidenceBasis !== evidenceFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.id.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.context.toLowerCase().includes(q) ||
      item.steps.some((s) => s.toLowerCase().includes(q)) ||
      item.teacherTip.toLowerCase().includes(q)
    );
  });
}
