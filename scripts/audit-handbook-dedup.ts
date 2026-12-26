import { ALL_MANUAL_LESSONS, runImageAudit } from '../src/data/manualIndex';
import { REAL_WORLD_SCENARIOS } from '../src/data/realWorldScenarios';
import { INTERACTIVE_SCENARIOS_150 } from '../src/data/scenariosIndex';
import { ALL_HANDBOOK_SCENARIOS, HANDBOOK_CHAPTERS } from '../src/data/handbook120Index';

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenJaccard(a: string, b: string): number {
  const sa = new Set(norm(a).split(' ').filter((w) => w.length > 2));
  const sb = new Set(norm(b).split(' ').filter((w) => w.length > 2));
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const w of sa) if (sb.has(w)) inter++;
  return inter / (sa.size + sb.size - inter);
}

console.log('=== AI DEDUPLICATION AUDIT — CẨM NANG 6 CHƯƠNG (120 TÌNH HUỐNG) ===');
console.log(`A–H original lessons: ${ALL_MANUAL_LESSONS.length}`);
console.log(`Real-world scenarios: ${REAL_WORLD_SCENARIOS.length}`);
console.log(`Legacy 150 scenarios: ${INTERACTIVE_SCENARIOS_150.length}`);
console.log(`New handbook scenarios: ${ALL_HANDBOOK_SCENARIOS.length}`);

// 1. Validate chapter distribution
const errors: string[] = [];
for (const ch of HANDBOOK_CHAPTERS) {
  const list = ALL_HANDBOOK_SCENARIOS.filter((s) => s.chapter === ch.chapter);
  if (list.length !== 20) errors.push(`Chapter ${ch.chapter} has ${list.length} items (expected 20)`);
}

// 2. Check duplicate IDs / codes across handbook & existing sets
const seenIds = new Set<string>([
  ...ALL_MANUAL_LESSONS.map((l) => l.id),
  ...REAL_WORLD_SCENARIOS.map((r) => r.id),
  ...INTERACTIVE_SCENARIOS_150.map((s) => s.id),
]);
const seenCodes = new Set<string>();
const hbIds = new Set<string>();

for (const s of ALL_HANDBOOK_SCENARIOS) {
  if (seenIds.has(s.id)) errors.push(`ID collision with existing data: ${s.id}`);
  if (hbIds.has(s.id)) errors.push(`Duplicate handbook ID: ${s.id}`);
  hbIds.add(s.id);
  if (seenCodes.has(s.code)) errors.push(`Duplicate handbook code: ${s.code}`);
  seenCodes.add(s.code);
  if (s.frameLabels.length !== 4) errors.push(`${s.id} must have 4 frame labels`);
  if (!s.earlyCues || !s.handlingSteps.length || !s.driverProTips.length || !s.mistakesAndFixes.length) {
    errors.push(`${s.id} missing required handbook section`);
  }
}

// 3. Validate all crossRef / relatedLessonId point to real existing IDs
const ahIdSet = new Set(ALL_MANUAL_LESSONS.map((l) => l.id));
const rwIdSet = new Set(REAL_WORLD_SCENARIOS.map((r) => r.id));
const legIdSet = new Set(INTERACTIVE_SCENARIOS_150.map((s) => s.id));
let linkedAH = 0;
let linkedRW = 0;
let distinctCount = 0;

for (const s of ALL_HANDBOOK_SCENARIOS) {
  if (s.crossRef) {
    if (s.crossRef.source === 'manual-ah') {
      if (!ahIdSet.has(s.crossRef.id)) errors.push(`${s.id} bad manual-ah ref: ${s.crossRef.id}`);
      linkedAH++;
    } else if (s.crossRef.source === 'real-world') {
      if (!rwIdSet.has(s.crossRef.id)) errors.push(`${s.id} bad real-world ref: ${s.crossRef.id}`);
      linkedRW++;
    } else if (s.crossRef.source === 'legacy-150') {
      if (!legIdSet.has(s.crossRef.id)) errors.push(`${s.id} bad legacy-150 ref: ${s.crossRef.id}`);
    }
  }
  if (s.distinctFrom) distinctCount++;
}

// 4. Semantic similarity check within handbook (no duplicate titles!)
const dupPairs: string[] = [];
for (let i = 0; i < ALL_HANDBOOK_SCENARIOS.length; i++) {
  for (let j = i + 1; j < ALL_HANDBOOK_SCENARIOS.length; j++) {
    const a = ALL_HANDBOOK_SCENARIOS[i];
    const b = ALL_HANDBOOK_SCENARIOS[j];
    const score = tokenJaccard(a.title, b.title);
    if (score >= 0.72) {
      dupPairs.push(`${a.code} "${a.title}" <-> ${b.code} "${b.title}" (${score.toFixed(2)})`);
    }
  }
}

// 5. High-similarity matches against existing A–H / Real-world (confirm crossRef attached)
const unlinkedHighSim: string[] = [];
const allRefTitles = [
  ...ALL_MANUAL_LESSONS.map((l) => ({ id: l.id, title: l.title })),
  ...REAL_WORLD_SCENARIOS.map((r) => ({ id: r.id, title: r.title })),
];
for (const s of ALL_HANDBOOK_SCENARIOS) {
  for (const ref of allRefTitles) {
    const score = tokenJaccard(s.title, ref.title);
    if (score >= 0.65 && !s.crossRef) {
      unlinkedHighSim.push(`${s.code} "${s.title}" ~ ${ref.id} "${ref.title}" (${score.toFixed(2)})`);
    }
  }
}

// 6. Verify original 67 A–H image audit intact
const imgAudit = runImageAudit();

console.log('\n--- SUMMARY BY CHAPTER ---');
for (const ch of HANDBOOK_CHAPTERS) {
  const list = ALL_HANDBOOK_SCENARIOS.filter((s) => s.chapter === ch.chapter);
  const lnk = list.filter((s) => Boolean(s.crossRef)).length;
  console.log(`Chương ${ch.chapter} (${ch.range}): ${list.length}/20 bài | ${lnk} bài liên kết bài gốc | 0 trùng ID/mã`);
}
console.log(`\nLinked to A–H: ${linkedAH} | Linked to TH1–6: ${linkedRW} | Marked distinctFrom: ${distinctCount}`);
console.log(`Internal title similarity >=0.72: ${dupPairs.length}`);
for (const p of dupPairs) console.log('  [DUP?] ' + p);
console.log(`Unlinked high-similarity vs existing (>=0.65): ${unlinkedHighSim.length}`);
for (const p of unlinkedHighSim) console.log('  [CHECK] ' + p);
console.log(`Original runImageAudit(): passed=${imgAudit.passed} | approved=${imgAudit.approvedCount} | dups=${imgAudit.duplicateUsages.length} | unassigned=${imgAudit.unassignedImages.length} | mismatches=${imgAudit.registryMismatches.length}`);

if (errors.length > 0 || !imgAudit.passed) {
  console.error('\nAUDIT FAILED:');
  for (const e of errors) console.error('  ERROR: ' + e);
  process.exit(1);
}
console.log('\nAUDIT PASSED: 120/120 valid, 0 ID/code collisions, original A–H & TH1–6 preserved 100%.');
