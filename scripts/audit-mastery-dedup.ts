import fs from 'node:fs';
import path from 'node:path';
import { ALL_MANUAL_LESSONS, runImageAudit } from '../src/data/manualIndex';
import { REAL_WORLD_SCENARIOS } from '../src/data/realWorldScenarios';
import { ALL_HANDBOOK_SCENARIOS } from '../src/data/handbook120Index';
import { ALL_MASTERY_LESSONS, MASTERY_STATS } from '../src/data/masteryKIndex';
import type {
  DeduplicationClass,
  DeduplicationEntry,
  MasteryAuditReport,
} from '../src/types/masteryK';

const STOP_WORDS = new Set([
  'khi', 'cua', 'và', 'là', 'để', 'trong', 'trên', 'cho', 'với', 'một', 'các', 'những',
  'được', 'không', 'rất', 'lại', 'này', 'đó', 'như', 'cách', 'bằng', 'từ', 'tới', 'về',
  'hay', 'hoặc', 'có', 'cần', 'nên', 'phải', 'em', 'xe', 'lái', 'đi', 'làm', 'đúng',
  'chuẩn', 'an', 'toàn', 'thực', 'tế', 'tại', 'trước', 'sau', 'lúc', 'đang',
]);

function tokenize(text: string): Set<string> {
  const normalized = text
    .toLowerCase()
    .replace(/[.,;:!?()[\]{}"'“”/\\—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const out = new Set<string>();
  for (const w of normalized.split(' ')) {
    if (w.length >= 2 && !STOP_WORDS.has(w)) {
      out.add(w);
    }
  }
  return out;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

interface ExistingRecord {
  id: string;
  title: string;
  source: 'manual-ah' | 'real-world' | 'handbook-120';
  tokens: Set<string>;
}

const existing: ExistingRecord[] = [
  ...ALL_MANUAL_LESSONS.map((l) => ({
    id: l.id,
    title: l.title,
    source: 'manual-ah' as const,
    tokens: tokenize(`${l.title} ${l.situation} ${(l.steps ?? []).join(' ')}`),
  })),
  ...REAL_WORLD_SCENARIOS.map((s) => ({
    id: s.id,
    title: s.title,
    source: 'real-world' as const,
    tokens: tokenize(`${s.title} ${s.contextAndRisks.roadType} ${s.contextAndRisks.commonTrap} ${s.povSummary}`),
  })),
  ...ALL_HANDBOOK_SCENARIOS.map((h) => ({
    id: h.code,
    title: h.title,
    source: 'handbook-120' as const,
    tokens: tokenize(`${h.title} ${h.roadType} ${h.earlyCues}`),
  })),
];

const classificationSummary: Record<DeduplicationClass, number> = {
  'Trùng hoàn toàn': 0,
  'Gần giống': 0,
  'Cùng chủ đề nhưng kỹ năng khác': 0,
  'Tình huống cũ thiếu hướng dẫn': 0,
  'Tình huống mới hoàn toàn': 0,
};

const allEntries: DeduplicationEntry[] = ALL_MASTERY_LESSONS.map((lesson) => {
  const queryText = [
    lesson.title,
    lesson.auditTags.scenarioContext,
    lesson.auditTags.skillCore,
    lesson.auditTags.controlsUsed,
    lesson.auditTags.hazardCause,
    lesson.auditTags.handlingKey,
    lesson.auditTags.targetOutcome,
  ].join(' ');
  const tokens = tokenize(queryText);

  let best: ExistingRecord | null = null;
  let bestScore = 0;
  for (const ex of existing) {
    const sc = jaccard(tokens, ex.tokens);
    if (sc > bestScore) {
      bestScore = sc;
      best = ex;
    }
  }

  let classification: DeduplicationClass;
  let actionTaken: string;

  const hasExtendedRef = lesson.crossRefs.some((r) => r.relation === 'extended');
  const isDistinctRef = lesson.crossRefs.every((r) => r.relation === 'distinct');

  if (bestScore >= 0.62) {
    classification = 'Trùng hoàn toàn';
    actionTaken = 'Gộp tham chiếu bài gốc';
  } else if (bestScore >= 0.34) {
    classification = 'Gần giống';
    actionTaken = 'Giữ như góc nhìn mở rộng có liên kết ngược';
  } else if (isDistinctRef || bestScore < 0.14) {
    classification = 'Tình huống mới hoàn toàn';
    actionTaken = 'Thêm mới trực tiếp vào chuyên đề K1–K6';
  } else if (hasExtendedRef) {
    classification = 'Tình huống cũ thiếu hướng dẫn';
    actionTaken = 'Bổ sung thao tác sâu, 9 mốc / lý do / thông số Vios';
  } else {
    classification = 'Cùng chủ đề nhưng kỹ năng khác';
    actionTaken = 'Giữ độc lập để huấn luyện kỹ năng riêng';
  }

  classificationSummary[classification]++;

  return {
    newId: lesson.id,
    moduleId: lesson.moduleId,
    title: lesson.title,
    classification,
    closestExistingId: best ? best.id : null,
    closestExistingTitle: best ? best.title : null,
    closestSource: best ? best.source : null,
    similarityScore: Number(bestScore.toFixed(3)),
    actionTaken,
  };
});

const imageAudit = runImageAudit();

const report: MasteryAuditReport = {
  generatedAt: new Date().toISOString().slice(0, 10),
  originalCounts: {
    manualAH: ALL_MANUAL_LESSONS.length,
    realWorld: REAL_WORLD_SCENARIOS.length,
    handbook120: ALL_HANDBOOK_SCENARIOS.length,
    totalOriginal:
      ALL_MANUAL_LESSONS.length +
      REAL_WORLD_SCENARIOS.length +
      ALL_HANDBOOK_SCENARIOS.length,
  },
  newModuleCounts: MASTERY_STATS.countsByModule,
  totalNewLessons: MASTERY_STATS.totalLessons,
  totalVisualFrames: MASTERY_STATS.totalVisuals,
  classificationSummary,
  keptOriginalCount:
    ALL_MANUAL_LESSONS.length +
    REAL_WORLD_SCENARIOS.length +
    ALL_HANDBOOK_SCENARIOS.length,
  upgradedReferenceCount:
    classificationSummary['Tình huống cũ thiếu hướng dẫn'] +
    classificationSummary['Cùng chủ đề nhưng kỹ năng khác'],
  mergedCount: classificationSummary['Trùng hoàn toàn'],
  newUniqueCount: classificationSummary['Tình huống mới hoàn toàn'],
  filledGaps: [
    'Đánh lái & vào cua (K1): bổ sung đủ 9 câu hỏi thao tác cụ thể cho 20 tình huống cua, bao gồm cua dốc, cua tay áo, ram hầm xoắn ốc và góc chéo tránh cạ gầm Vios.',
    'Phanh & ABS (K2): giải đáp rõ 8 câu hỏi nền tảng, tách bạch rạch ròi cách phanh khẩn cấp trên xe có ABS (giữ chặt không nhấp nhả) và không ABS (phanh ngưỡng).',
    'Sang số & phối hợp côn–ga–phanh (K3): thêm bài mẫu 6 bước "Xe đang chạy số 3, giảm tốc và rẽ phải", bỏ bảng km/h cứng nhắc và gắn nhãn rõ kỹ thuật nâng cao Rev Matching / Heel-and-Toe.',
    'Điều khiển xe êm (K4): giải thích bản lề gót chân, nới phanh mét cuối, góc đổi làn nhỏ dài 3–4 s và 7 thói quen gây say xe.',
    'Căn xe Toyota Vios 2014–2018 (K5): neo vào kích thước thật 2014–2017 & 2018, giải thích hình học vì sao ngồi trái căn được bánh phải, so sánh 11 phương pháp căn, độ cắt cua trong bánh sau và bài tập tự kiểm 15 phút.',
    'Tình huống VN bổ sung (K6): qua trạm thu phí ETC, xe máy ngược chiều, rào tôn lô cốt & tấm thép trơn, lội ngập tránh thủy kích Vios, đèn pha chói ban đêm và cập nhật Luật 36/2024/QH15 + NĐ 168/2024/NĐ-CP.',
  ],
  similarPairs: allEntries
    .filter((e) => e.similarityScore >= 0.25)
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, 20),
  allEntries,
  originalImageAuditPassed: imageAudit.passed,
};

const outPath = path.resolve('src/data/masteryKAudit.ts');
const content = `import type { MasteryAuditReport } from '../types/masteryK';

/**
 * Báo cáo kiểm toán chống trùng lặp 6 tiêu chí được sinh tự động bởi
 * scripts/audit-mastery-dedup.ts — không sửa tay.
 */
export const MASTERY_AUDIT_REPORT: MasteryAuditReport = ${JSON.stringify(report, null, 2)};
`;

fs.writeFileSync(outPath, content, 'utf8');
console.log('✓ Wrote src/data/masteryKAudit.ts');
console.log('  Original:', report.originalCounts);
console.log('  New K1-K6:', report.totalNewLessons, '| Visuals:', report.totalVisualFrames);
console.log('  Classification:', report.classificationSummary);
console.log('  Original image audit passed:', report.originalImageAuditPassed);
