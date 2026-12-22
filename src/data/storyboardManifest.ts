import type { StoryboardLessonSpec } from '../types/storyboard';
import { STORYBOARD_BATCH_1 } from './storyboardBatch1';
import { STORYBOARD_BATCH_2 } from './storyboardBatch2';
import { STORYBOARD_BATCH_3 } from './storyboardBatch3';

/**
 * Manifest trung tâm ánh xạ toàn bộ 67 bài học -> Storyboard 4–6 khung hành động chuẩn xác.
 * Đồng bộ 100% giữa Web (StoryboardStrip) và bản xuất PDF (pdfStoryboard.ts).
 */
export const STORYBOARD_MANIFEST: Record<string, StoryboardLessonSpec> = {
  ...STORYBOARD_BATCH_1,
  ...STORYBOARD_BATCH_2,
  ...STORYBOARD_BATCH_3,
};

export function getLessonStoryboard(lessonId: string): StoryboardLessonSpec | undefined {
  return STORYBOARD_MANIFEST[lessonId];
}

export function getStoryboardBatchStats() {
  const specs = Object.values(STORYBOARD_MANIFEST);
  const byBatch = { 1: { lessons: 0, frames: 0 }, 2: { lessons: 0, frames: 0 }, 3: { lessons: 0, frames: 0 } };
  for (const s of specs) {
    byBatch[s.batch].lessons += 1;
    byBatch[s.batch].frames += s.frames.length;
  }
  return {
    totalLessons: specs.length,
    totalFrames: specs.reduce((acc, s) => acc + s.frames.length, 0),
    uniqueSpritesUsed: new Set(specs.flatMap((s) => s.frames.map((f) => f.spriteId))).size,
    byBatch,
  };
}
