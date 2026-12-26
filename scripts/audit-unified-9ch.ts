import fs from 'node:fs';
import path from 'node:path';
import { ALL_MANUAL_LESSONS } from '../src/data/manualIndex';
import { REAL_WORLD_SCENARIOS } from '../src/data/realWorldScenarios';
import { ALL_HANDBOOK_SCENARIOS } from '../src/data/handbook120Index';
import { ALL_MASTERY_LESSONS, MASTERY_STATS } from '../src/data/masteryKIndex';
import { UNIFIED_MAPPING } from '../src/data/unifiedMapping';
import {
  SUPPLEMENTAL_3D_SPECS,
  UNIFIED_CHAPTERS,
  UNIFIED_CROSS_REF_ROWS,
} from '../src/data/unifiedCurriculum';
import type { UnifiedAuditReport } from '../src/types/unifiedCurriculum';

const expectedKeys = new Set<string>([
  ...ALL_MANUAL_LESSONS.map((l) => `manual-ah:${l.id}`),
  ...REAL_WORLD_SCENARIOS.map((s) => `real-world:${s.id}`),
  ...ALL_HANDBOOK_SCENARIOS.map((h) => `handbook-120:${h.code}`),
  ...ALL_MASTERY_LESSONS.map((m) => `mastery-k:${m.id}`),
]);

const seenCounts = new Map<string, number>();
for (const e of UNIFIED_MAPPING) {
  const key = `${e.sourceKind}:${e.legacyId}`;
  seenCounts.set(key, (seenCounts.get(key) ?? 0) + 1);
}

const missingIds: string[] = [];
for (const k of expectedKeys) {
  if (!seenCounts.has(k)) missingIds.push(k);
}

const duplicateIds: string[] = [];
for (const [k, count] of seenCounts.entries()) {
  if (count > 1) duplicateIds.push(`${k} (x${count})`);
  if (!expectedKeys.has(k)) missingIds.push(`UNKNOWN:${k}`);
}

const totalManualImgs = ALL_MANUAL_LESSONS.reduce((s, l) => s + l.imageIds.length, 0);

const report: UnifiedAuditReport = {
  generatedAt: new Date().toISOString().slice(0, 10),
  sourceTotals: {
    'manual-ah': ALL_MANUAL_LESSONS.length,
    'real-world': REAL_WORLD_SCENARIOS.length,
    'handbook-120': ALL_HANDBOOK_SCENARIOS.length,
    'mastery-k': ALL_MASTERY_LESSONS.length,
    total: expectedKeys.size,
  },
  chapterCounts: UNIFIED_CHAPTERS.map((ch) => ({
    chapterNumber: ch.meta.number,
    title: ch.meta.title,
    guide: ch.counts.guide,
    exercise: ch.counts.exercise,
    situation: ch.counts.situation,
    total: ch.counts.total,
    fromManualAH: ch.counts.bySource['manual-ah'],
    fromRealWorld: ch.counts.bySource['real-world'],
    fromHandbook120: ch.counts.bySource['handbook-120'],
    fromMasteryK: ch.counts.bySource['mastery-k'],
  })),
  totalMapped: UNIFIED_CROSS_REF_ROWS.length,
  missingIds,
  duplicateIds,
  supplemental3DCount: Object.keys(SUPPLEMENTAL_3D_SPECS).length,
  totalExistingVisualsPreserved:
    totalManualImgs + ALL_HANDBOOK_SCENARIOS.length * 4 + MASTERY_STATS.totalVisuals,
  crossRefRows: UNIFIED_CROSS_REF_ROWS,
  reclassificationNotes: [
    'Toàn bộ 120 tình huống giao thông đã được đọc và phân loại lại theo kỹ năng xử lý chính vào đúng từng chương (không dồn thành 1 chương riêng).',
    'Chương 1 nhận các tình huống cảnh báo khởi hành; Chương 3 nhận phanh giảm tốc & giữ khoảng cách; Chương 4 nhận rẽ/quay đầu/chuyển làn/vòng xuyến.',
    'Chương 5 gom toàn bộ kỹ năng căn xe Toyota Vios 2014–2018, 11 cách căn, độ cắt cua bánh sau (offtracking) và Phòng tự hiệu chỉnh tương tác.',
    'Chương 6 gom đề-pa, đổ đèo, hầm xoắn ốc, chéo gầm tránh cạ mũi, trạm ETC, cao tốc và quy trình vượt xe 5 bước.',
    'Chương 7 tập trung đặc thù giao thông Việt Nam (nhiều xe máy, xe buýt, điểm mù tải/container, mưa ngập, chói đèn và Luật 36/2024 + NĐ 168/2024).',
    'Chương 8 gom toàn bộ tình huống bất ngờ/khẩn cấp và tách bạch rạch ròi phanh khẩn cấp xe CÓ ABS vs KHÔNG ABS.',
    'Chương 9 gom lùi xe, ghép dọc, ghép song song sát bó vỉa cao, đỗ trên dốc, ra chuồng khuất tầm nhìn và liên hệ sát hạch.',
  ],
};

const outPath = path.resolve('src/data/unifiedAudit.ts');
const content = `import type { UnifiedAuditReport } from '../types/unifiedCurriculum';

/**
 * Báo cáo kiểm toán tái cấu trúc 9 chương thống nhất (309 mục gốc).
 * Sinh tự động bởi scripts/audit-unified-9ch.ts — không sửa tay.
 */
export const UNIFIED_AUDIT_REPORT: UnifiedAuditReport = ${JSON.stringify(report, null, 2)};
`;

fs.writeFileSync(outPath, content, 'utf8');
console.log('✓ Wrote src/data/unifiedAudit.ts');
console.log('  Expected:', report.sourceTotals.total, '| Mapped:', report.totalMapped);
console.log('  Missing:', missingIds.length, missingIds);
console.log('  Duplicates:', duplicateIds.length, duplicateIds);
console.log('  Supplemental 3D:', report.supplemental3DCount);
for (const c of report.chapterCounts) {
  console.log(
    `  Ch ${c.chapterNumber}: total=${c.total} (guide=${c.guide}, ex=${c.exercise}, sit=${c.situation}) | AH=${c.fromManualAH} RW=${c.fromRealWorld} HB=${c.fromHandbook120} K=${c.fromMasteryK}`,
  );
}
if (missingIds.length > 0 || duplicateIds.length > 0 || report.totalMapped !== report.sourceTotals.total) {
  console.error('❌ AUDIT FAILED: Check missing or duplicate IDs!');
  process.exit(1);
}
