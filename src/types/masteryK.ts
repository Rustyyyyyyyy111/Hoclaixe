export type MasteryModuleId = 'K1' | 'K2' | 'K3' | 'K4' | 'K5' | 'K6';

/** 5 nhãn căn cứ rõ ràng theo đúng yêu cầu kiểm chứng kiến thức */
export type EvidenceBasis =
  | 'Quy định bắt buộc'
  | 'Kỹ thuật lái xe'
  | 'Kinh nghiệm thực hành'
  | 'Mẹo tham khảo'
  | 'Kỹ thuật nâng cao';

export const EVIDENCE_BASIS_STYLE: Record<EvidenceBasis, string> = {
  'Quy định bắt buộc': 'text-[#B91C1C]',
  'Kỹ thuật lái xe': 'text-[#075985]',
  'Kinh nghiệm thực hành': 'text-[#065F46]',
  'Mẹo tham khảo': 'text-[#B84E00]',
  'Kỹ thuật nâng cao': 'text-[#4338CA]',
};

/** 5 dạng hình minh họa kỹ thuật dùng chung Web SVG ↔ PDFKit */
export type MasteryVisualKind =
  | 'pov-vios'
  | 'top-down'
  | 'side-view'
  | 'compare'
  | 'step-strip';

export type VisualScenePreset =
  | 'corner-left-gentle'
  | 'corner-right-gentle'
  | 'corner-90-right'
  | 'corner-uturn'
  | 'corner-s-curve'
  | 'corner-narrow'
  | 'corner-alley'
  | 'corner-busy-junction'
  | 'corner-moto-hug'
  | 'corner-slope'
  | 'corner-mountain'
  | 'corner-blind'
  | 'corner-wet'
  | 'corner-garage-ramp'
  | 'corner-clear-obstacle'
  | 'brake-smooth'
  | 'brake-far-junction'
  | 'brake-red-light'
  | 'brake-moto-cut'
  | 'brake-pedestrian'
  | 'brake-abs-vs-noabs'
  | 'brake-wet-skid'
  | 'brake-downhill'
  | 'brake-mid-corner'
  | 'brake-instability'
  | 'brake-clutch-timing'
  | 'clutch-bite'
  | 'shift-1-2-3'
  | 'shift-downshift-corner'
  | 'shift-hill-start'
  | 'shift-heavy-load'
  | 'shift-rpm-band'
  | 'shift-rev-match'
  | 'smooth-pitch'
  | 'smooth-steering'
  | 'smooth-creep'
  | 'align-left-wheel'
  | 'align-right-wheel'
  | 'align-geometry-why'
  | 'align-front-bumper'
  | 'align-rear-tail'
  | 'align-body-center'
  | 'align-offtrack'
  | 'align-11-methods'
  | 'vn-etc-toll'
  | 'vn-wrongway-moto'
  | 'vn-construction'
  | 'vn-flood-depth'
  | 'vn-night-glare'
  | 'vn-highway-merge'
  | 'vn-bus-stop'
  | 'vn-truck-blind';

export interface VisualStepItem {
  label: string;
  cue: string;
  steerDeg?: number;
  tone?: 'neutral' | 'safe' | 'caution' | 'danger';
}

export interface MasteryVisualSpec {
  id: string;
  kind: MasteryVisualKind;
  preset: VisualScenePreset;
  title: string;
  caption: string;
  /** Thông số hình học phụ thuộc tình huống */
  steerDeg?: number;
  slopeDeg?: number;
  leftGapCm?: number;
  rightGapCm?: number;
  frontGapCm?: number;
  rearGapCm?: number;
  speedKmh?: number;
  gearLabel?: string;
  /** Chú thích nhãn ngắn trực tiếp trên hình */
  wrongLabel?: string;
  rightLabel?: string;
  sightLineLabel?: string;
  dangerNote?: string;
  safeNote?: string;
  /** Dùng cho chuỗi 4–6 bước thao tác */
  steps?: VisualStepItem[];
  /** Tùy chọn điểm mốc Vios (K5) */
  referenceMethod?: string;
  referencePoint?: 'left-wheel' | 'right-wheel' | 'front' | 'rear' | 'center';
}

/** 9 câu hỏi bắt buộc riêng cho K1 (Đánh lái & vào cua) */
export interface Corner9Answers {
  lookWhere: string;
  releaseGasWhen: string;
  needBrake: string;
  whichGear: string;
  startSteerWhen: string;
  steerSpeed: string;
  unwindWhen: string;
  reapplyGasWhen: string;
  beginnerMistakes: string;
}

/** Liên kết đối chiếu tới bài gốc (67 A–H, 18 thực tế, 120 cẩm nang) */
export interface MasteryCrossRef {
  source: 'manual-ah' | 'real-world' | 'handbook-120';
  id: string;
  label: string;
  relation: 'extended' | 'distinct' | 'complement';
}

export interface MistakePair {
  mistake: string;
  fix: string;
}

export interface MasteryLesson {
  id: string;
  moduleId: MasteryModuleId;
  order: number;
  title: string;
  evidenceBasis: EvidenceBasis;
  /** Tình huống thực tế & văn phong thầy dạy lái */
  context: string;
  beginnerProblem?: string;
  preparation?: string;
  observation?: string;
  pedals?: string;
  gearUsage?: string;
  steering?: string;
  /** Trình tự thao tác cụ thể theo thời gian (bắt buộc) */
  steps: string[];
  /** Giải thích nguyên nhân "tại sao" để học viên hiểu bản chất */
  whyItMatters: string;
  rightSigns: string;
  mistakesAndFixes: MistakePair[];
  teacherTip: string;
  safetyNote: string;
  /** Điều kiện áp dụng & giới hạn (không nói cứng cho mọi xe) */
  limitsAndConditions?: string;
  /** Căn cứ pháp luật VN nếu có */
  legalSource?: string;
  /** Bảng 9 câu hỏi riêng cho K1 */
  corner9?: Corner9Answers;
  /** Dành cho phân loại kiểm toán chống trùng lặp 6 tiêu chí */
  auditTags: {
    scenarioContext: string;
    skillCore: string;
    controlsUsed: string;
    hazardCause: string;
    handlingKey: string;
    targetOutcome: string;
  };
  distinctFrom: string;
  crossRefs: MasteryCrossRef[];
  /** Bộ hình minh họa đa góc — không cắt giảm số hình */
  visuals: MasteryVisualSpec[];
}

export interface BrakingQA {
  id: string;
  question: string;
  shortAnswer: string;
  explanation: string;
  commonTrap: string;
}

export interface AlignmentMethodComparison {
  id: string;
  name: string;
  bestFor: string;
  howItWorks: string;
  initialCue: string;
  calibrationNote: string;
  blindSpotOrLimit: string;
  reliability: 'Cao' | 'Trung bình' | 'Tham khảo';
}

export interface MasteryModuleMeta {
  id: MasteryModuleId;
  code: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  goldenRule: string;
  pdfFilename: string;
  pdfUrl: string;
  lessonCount: number;
}

export type DeduplicationClass =
  | 'Trùng hoàn toàn'
  | 'Gần giống'
  | 'Cùng chủ đề nhưng kỹ năng khác'
  | 'Tình huống cũ thiếu hướng dẫn'
  | 'Tình huống mới hoàn toàn';

export interface DeduplicationEntry {
  newId: string;
  moduleId: MasteryModuleId;
  title: string;
  classification: DeduplicationClass;
  closestExistingId: string | null;
  closestExistingTitle: string | null;
  closestSource: 'manual-ah' | 'real-world' | 'handbook-120' | null;
  similarityScore: number;
  actionTaken: string;
}

export interface MasteryAuditReport {
  generatedAt: string;
  originalCounts: {
    manualAH: number;
    realWorld: number;
    handbook120: number;
    totalOriginal: number;
  };
  newModuleCounts: Record<MasteryModuleId, number>;
  totalNewLessons: number;
  totalVisualFrames: number;
  classificationSummary: Record<DeduplicationClass, number>;
  keptOriginalCount: number;
  upgradedReferenceCount: number;
  mergedCount: number;
  newUniqueCount: number;
  filledGaps: string[];
  similarPairs: DeduplicationEntry[];
  allEntries: DeduplicationEntry[];
  originalImageAuditPassed: boolean;
}
