import fs from 'node:fs';
import path from 'node:path';
import { UNIFIED_MAPPING } from '../src/data/unifiedMapping';
import { EDITORIAL_GROUPS } from '../src/data/editorialConsolidation';
import {
  ALL_UNIFIED_ITEMS,
  SUPPLEMENTAL_3D_SPECS,
  UNIFIED_CHAPTERS_META,
  UNIFIED_CHAPTER_NUMBERS,
  getOriginalTitleByLegacyId,
} from '../src/data/unifiedCurriculum';
import type {
  EditorialAuditReport,
  EditorialDispositionRow,
  UnifiedSourceKind,
} from '../src/types/unifiedCurriculum';

const sourceIds = UNIFIED_MAPPING.map((m) => m.legacyId);
const sourceById = new Map(UNIFIED_MAPPING.map((m) => [m.legacyId, m]));
const itemByPrimary = new Map(ALL_UNIFIED_ITEMS.map((i) => [i.legacyId, i]));

const seen = new Map<string, number>();
const rows: EditorialDispositionRow[] = [];

const markSeen = (id: string) => {
  seen.set(id, (seen.get(id) ?? 0) + 1);
};

for (const g of EDITORIAL_GROUPS) {
  const item = itemByPrimary.get(g.primaryId);
  if (!item) {
    console.error('WARNING: primaryId did not build into UnifiedItem:', g.primaryId);
    continue;
  }
  const shortTitle = UNIFIED_CHAPTERS_META[item.chapterNumber].shortTitle;

  if (g.isNewDeepLesson) {
    rows.push({
      legacyId: g.primaryId,
      sourceKind: 'editorial-new',
      status: 'added',
      chapterNumber: item.chapterNumber,
      chapterShortTitle: shortTitle,
      targetNewCode: item.newCode,
      targetTitle: item.title,
      originalTitle: item.title,
      reason: g.editorialReason,
    });
  } else {
    markSeen(g.primaryId);
    rows.push({
      legacyId: g.primaryId,
      sourceKind: (sourceById.get(g.primaryId)?.sourceKind ?? 'manual-ah') as UnifiedSourceKind,
      status: 'kept',
      chapterNumber: item.chapterNumber,
      chapterShortTitle: shortTitle,
      targetNewCode: item.newCode,
      targetTitle: item.title,
      originalTitle: getOriginalTitleByLegacyId(g.primaryId),
      reason: g.editorialReason,
    });
  }

  for (const mid of g.mergedIds ?? []) {
    markSeen(mid);
    rows.push({
      legacyId: mid,
      sourceKind: (sourceById.get(mid)?.sourceKind ?? 'manual-ah') as UnifiedSourceKind,
      status: 'merged',
      chapterNumber: item.chapterNumber,
      chapterShortTitle: shortTitle,
      targetNewCode: item.newCode,
      targetTitle: item.title,
      originalTitle: getOriginalTitleByLegacyId(mid),
      reason: `Hợp nhất chi tiết đặc thù vào mục ${item.newCode} (${item.title}).`,
    });
  }

  for (const rem of g.removedIds ?? []) {
    markSeen(rem.legacyId);
    rows.push({
      legacyId: rem.legacyId,
      sourceKind: (sourceById.get(rem.legacyId)?.sourceKind ?? 'manual-ah') as UnifiedSourceKind,
      status: 'removed',
      chapterNumber: item.chapterNumber,
      chapterShortTitle: shortTitle,
      targetNewCode: item.newCode,
      targetTitle: item.title,
      originalTitle: getOriginalTitleByLegacyId(rem.legacyId),
      reason: rem.reason,
    });
  }
}

const missingIds = sourceIds.filter((id) => !seen.has(id));
const duplicateIds: string[] = [];
for (const [id, count] of seen.entries()) {
  if (count > 1) duplicateIds.push(`${id} (x${count})`);
}

const unknownIds = Array.from(seen.keys()).filter((id) => !sourceById.has(id));

const chapterStats = UNIFIED_CHAPTER_NUMBERS.map((num) => {
  const originalCount = UNIFIED_MAPPING.filter((m) => m.chapterNumber === num).length;
  const chRows = rows.filter((r) => r.chapterNumber === num);
  return {
    chapterNumber: num,
    title: UNIFIED_CHAPTERS_META[num].title,
    originalCount,
    remainingCount: chRows.filter((r) => r.status === 'kept' || r.status === 'added').length,
    mergedSourceCount: chRows.filter((r) => r.status === 'merged').length,
    removedCount: chRows.filter((r) => r.status === 'removed').length,
    newlyAddedCount: chRows.filter((r) => r.status === 'added').length,
  };
});

const keptCount = rows.filter((r) => r.status === 'kept').length;
const mergedSourceCount = rows.filter((r) => r.status === 'merged').length;
const removedCount = rows.filter((r) => r.status === 'removed').length;
const newlyAddedCount = rows.filter((r) => r.status === 'added').length;

const report: EditorialAuditReport = {
  generatedAt: new Date().toISOString().slice(0, 10),
  originalTotal: sourceIds.length,
  remainingCount: ALL_UNIFIED_ITEMS.length,
  keptCount,
  mergedSourceCount,
  removedCount,
  newlyAddedCount,
  missingIds,
  duplicateIds,
  visualsTotal: Object.keys(SUPPLEMENTAL_3D_SPECS).length + 77,
  visualsSupplemental: Object.keys(SUPPLEMENTAL_3D_SPECS).length,
  chapterStats,
  rows,
  editorialPrinciples: [
    'Loại bỏ trùng lặp thật sự về nguyên lý và thao tác, không chỉ trùng mã nguồn.',
    'Hợp nhất mạnh các bài cùng kỹ năng thành 1 bài sâu, giữ lại biến thể đặc thù ở khung "Biến thể cần phân biệt".',
    'Giữ riêng tuyệt đối các kỹ thuật khác bản chất (ABS vs không ABS, kẹt bàn đạp vs mất phanh nhiệt, căn bánh trái vs phải vs góc cản, đề-pa phanh tay vs chân phanh).',
    'Gắn nhãn rõ "Kỹ thuật nâng cao" cho Rev Matching và Heel-and-Toe để người mới không áp lực.',
    'Bổ sung 3 bài chuyên sâu còn thiếu: Giảm tốc về số liên tiếp từ tốc độ cao, Phòng nhầm chân ga–phanh, Phân biệt 4 góc cản Toyota Vios.',
    'Mọi mã nguồn cũ (kể cả đã hợp nhất hoặc loại bỏ trùng) đều giữ lại trong bảng đối chiếu web và công cụ "Tra cứu mã cũ".',
    'Giữ báo cáo kiểm toán biên tập CHỈ trên web để bản PDF gộp luôn gọn, liền mạch và tập trung vào học tập.',
  ],
};

const outPath = path.resolve(process.cwd(), 'src/data/editorialAudit.ts');
const content = `import type { EditorialAuditReport } from '../types/unifiedCurriculum';

/** Tự động sinh bởi scripts/audit-editorial.ts — không sửa tay */
export const EDITORIAL_AUDIT_REPORT: EditorialAuditReport = ${JSON.stringify(report, null, 2)};
`;

fs.writeFileSync(outPath, content, 'utf8');

console.log('=== EDITORIAL AUDIT ===');
console.log(`Original total : ${report.originalTotal}`);
console.log(`Remaining deep : ${report.remainingCount} (kept: ${keptCount}, added: ${newlyAddedCount})`);
console.log(`Merged sources : ${mergedSourceCount}`);
console.log(`Removed dupes  : ${removedCount}`);
console.log(`Check sum      : ${keptCount + mergedSourceCount + removedCount} vs ${report.originalTotal}`);
console.log(`Missing IDs    : ${missingIds.length}`, missingIds);
console.log(`Duplicate IDs  : ${duplicateIds.length}`, duplicateIds);
console.log(`Unknown IDs    : ${unknownIds.length}`, unknownIds);
console.log(`Supplemental 3D: ${report.visualsSupplemental}`);
if (missingIds.length || duplicateIds.length || unknownIds.length) {
  process.exit(1);
}
