import type { EvidenceBasis } from './masteryK';

export type UnifiedChapterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type UnifiedSourceKind = 'manual-ah' | 'real-world' | 'handbook-120' | 'mastery-k';

/** Phân vai mục học bên trong cấu trúc 10 phần của mỗi chương */
export type UnifiedItemRole = 'guide' | 'exercise' | 'situation';

/** Danh sách 26 khung hình 3D phối cảnh Toyota Vios 2014–2018 & đồ thị kỹ thuật đồng bộ Web–PDF */
export type Supplemental3DId =
  | 'ch1-cockpit-ergo'
  | 'ch1-mirrors-blindspot'
  | 'ch2-pedal-geometry'
  | 'ch2-shift-gate-3d'
  | 'ch3-heel-pivot-gap'
  | 'ch4-turn-sweep-3d'
  | 'ch5-vios-geom-cross'
  | 'ch5-offtracking-vios'
  | 'ch6-diagonal-ramp-3d'
  | 'ch6-etc-barrier-3d'
  | 'ch7-truck-blind-3d'
  | 'ch7-flood-depth-vios'
  | 'ch8-abs-trajectory-3d'
  | 'ch9-parallel-curb-3d'
  // 12 hình biên tập chuyên sâu mới (Tổng cộng: 26 hình)
  | 'ed-pedal-travel-3d'
  | 'ed-launch-strip-3d'
  | 'ed-upshift-rpm-chart'
  | 'ed-downshift-rpm-chart'
  | 'ed-braking-stages-3d'
  | 'ed-stop-sequence-3d'
  | 'ed-corner-timing-3d'
  | 'ed-vios-eye-align'
  | 'ed-vios-3lane-compare'
  | 'ed-vios-front-34'
  | 'ed-vios-rear-34'
  | 'ed-vios-9methods-error';

export interface Supplemental3DSpec {
  id: Supplemental3DId;
  chapterNumber: UnifiedChapterNumber;
  title: string;
  caption: string;
  observeHint: string;
  /** Ghi chú hiệu chuẩn ghế với các hình phụ thuộc góc nhìn người lái */
  calibrationNote?: string;
}

export interface UnifiedChapterExercise {
  level: 'Dễ' | 'Vừa' | 'Khó';
  title: string;
  setup: string;
  goal: string;
  passCriteria: string;
}

export interface UnifiedMistakePair {
  mistake: string;
  fix: string;
}

export interface UnifiedChapterMeta {
  number: UnifiedChapterNumber;
  shortTitle: string;
  title: string;
  tagline: string;
  /** 1. Mục tiêu kỹ năng cần đạt */
  objectives: string[];
  /** 2. Kiến thức và nguyên lý cần hiểu */
  principles: { heading: string; body: string }[];
  /** 4. Điểm quan sát và điểm căn xe */
  observationPoints: string[];
  /** 5. Các hình 3D phối cảnh & đồ thị bổ sung cho chương */
  supplementalVisuals: Supplemental3DId[];
  /** 6. Bài tập thực hành từ dễ đến khó */
  exercises: UnifiedChapterExercise[];
  /** 8. Lỗi thường gặp và cách sửa nhanh */
  commonMistakes: UnifiedMistakePair[];
  /** 9. Mẹo và kinh nghiệm thực tế của giáo viên dạy lái */
  instructorTips: string[];
  /** 10. Checklist tự đánh giá sau khi học */
  checklist: string[];
  /** Gợi ý học tiếp chương sau hoặc liên hệ kỹ năng phụ */
  crossChapterHint: string;
}

export interface UnifiedMappingEntry {
  legacyId: string;
  sourceKind: UnifiedSourceKind;
  chapterNumber: UnifiedChapterNumber;
  role: UnifiedItemRole;
  reason: string;
  /** Tham chiếu chéo tới chương phụ nếu tình huống liên quan nhiều kỹ năng */
  secondaryChapters?: UnifiedChapterNumber[];
}

export interface UnifiedContentBlock {
  label: string;
  text: string;
  tone?: 'default' | 'guide' | 'safety' | 'pass' | 'danger';
}

export interface EditorialVariantNote {
  label: string;
  detail: string;
}

export interface UnifiedItem {
  /** Số mục mới hiển thị duy nhất trong luồng đọc (ví dụ: 1.1, 4.12) */
  newCode: string;
  /** Thứ tự trong chương (bắt đầu từ 1) */
  orderInChapter: number;
  chapterNumber: UnifiedChapterNumber;
  role: UnifiedItemRole;
  /** Giữ mã nguồn nội bộ để đối chiếu cuối sách và tra cứu mã cũ (KHÔNG in cạnh tiêu đề) */
  legacyId: string;
  sourceKind: UnifiedSourceKind;
  title: string;
  summary: string;
  steps: string[];
  lookAt?: string;
  handsFeet?: string;
  rightSigns?: string;
  commonMistake?: string;
  quickFix?: string;
  tips: string[];
  practiceNote?: string;
  safetyNote?: string;
  legalNote?: string;
  evidenceBasis?: EvidenceBasis;
  /** Đánh dấu bài kỹ thuật nâng cao (Rev Matching, Heel-and-Toe, v.v.) */
  isAdvanced?: boolean;
  /** Đánh dấu bài chuyên sâu mới bổ sung trong đợt biên tập */
  isNewDeepLesson?: boolean;
  /** Danh sách mã gốc đã được hợp nhất vào bài chính này (chỉ dùng cho tra cứu/kiểm toán) */
  mergedLegacyIds?: string[];
  /** Các biến thể / tình huống con đã hợp nhất nhưng có điểm khác cần phân biệt rõ */
  variants?: EditorialVariantNote[];
  /** Dữ liệu hình ảnh sẵn có để giữ nguyên độ sắc nét */
  manualImageIds?: string[];
  manualDiagramId?: string;
  masteryVisualIds?: string[];
  handbookCode?: string;
  realWorldId?: string;
  /** Liên kết bảng đối chiếu trong trường hợp có ghi chú trùng/gần giống */
  distinctNote?: string;
  /** Các chương liên quan phụ (hiển thị bằng tên chương, không hiện mã cũ) */
  secondaryChapters?: UnifiedChapterNumber[];
  /** Nhãn phân loại kỹ năng (lấy từ nguồn gốc) */
  topicTag?: string;
  /** Bảng tham khảo gọn nếu bài gốc có */
  referenceTable?: {
    title: string;
    note?: string;
    headers: string[];
    rows: string[][];
  };
  /** 9 câu hỏi đánh lái (giữ trọn từ K1) */
  corner9?: { label: string; value: string }[];
  /** Các khối phụ giữ đủ chi tiết đặc thù */
  extraBlocks?: UnifiedContentBlock[];
}

export interface UnifiedChapterBundle {
  meta: UnifiedChapterMeta;
  guideItems: UnifiedItem[];
  exerciseItems: UnifiedItem[];
  situationItems: UnifiedItem[];
  allItems: UnifiedItem[];
  counts: {
    guide: number;
    exercise: number;
    situation: number;
    total: number;
    bySource: Record<UnifiedSourceKind, number>;
  };
}

export interface UnifiedCrossRefRow {
  newCode: string;
  chapterNumber: UnifiedChapterNumber;
  chapterShortTitle: string;
  role: UnifiedItemRole;
  legacyId: string;
  sourceKind: UnifiedSourceKind;
  title: string;
  reason: string;
}

export type EditorialDisposition = 'kept' | 'merged' | 'removed' | 'added';

export interface EditorialDispositionRow {
  legacyId: string;
  sourceKind: UnifiedSourceKind | 'editorial-new';
  status: EditorialDisposition;
  chapterNumber: UnifiedChapterNumber;
  chapterShortTitle: string;
  targetNewCode: string;
  targetTitle: string;
  originalTitle: string;
  reason: string;
}

export interface EditorialAuditReport {
  generatedAt: string;
  originalTotal: number;
  remainingCount: number;
  keptCount: number;
  mergedSourceCount: number;
  removedCount: number;
  newlyAddedCount: number;
  missingIds: string[];
  duplicateIds: string[];
  visualsTotal: number;
  visualsSupplemental: number;
  chapterStats: {
    chapterNumber: UnifiedChapterNumber;
    title: string;
    originalCount: number;
    remainingCount: number;
    mergedSourceCount: number;
    removedCount: number;
    newlyAddedCount: number;
  }[];
  rows: EditorialDispositionRow[];
  editorialPrinciples: string[];
}

export interface UnifiedAuditReport {
  generatedAt: string;
  sourceTotals: Record<UnifiedSourceKind, number> & { total: number };
  chapterCounts: {
    chapterNumber: UnifiedChapterNumber;
    title: string;
    guide: number;
    exercise: number;
    situation: number;
    total: number;
    fromManualAH: number;
    fromRealWorld: number;
    fromHandbook120: number;
    fromMasteryK: number;
  }[];
  totalMapped: number;
  missingIds: string[];
  duplicateIds: string[];
  supplemental3DCount: number;
  totalExistingVisualsPreserved: number;
  crossRefRows: UnifiedCrossRefRow[];
  reclassificationNotes: string[];
}
