import { TextbookImageKey } from '../data/assets';

export type SkillGroup =
  | 'Cơ bản'
  | 'Căn xe'
  | 'Điều khiển & Đỗ'
  | 'Sát hạch & Thực tế'
  | 'An toàn & Tổng hợp'
  | 'Phần A · Căn xe nâng cao'
  | 'Phần B · Kỹ thuật số sàn'
  | 'Phần C · Đường trường'
  | 'Phần D · Đô thị VN'
  | 'Phần E · Đèo dốc'
  | 'Phần F · Đèn & Thời tiết';

export type PartCode = 'core' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

/**
 * Phân loại 4 nhóm căn cứ bắt buộc (không biến mẹo kinh nghiệm thành quy tắc tuyệt đối)
 */
export type KnowledgeBasis =
  | 'physics'
  | 'experience'
  | 'vehicle-specific'
  | 'law';

export const KNOWLEDGE_BASIS_LABEL: Record<KnowledgeBasis, string> = {
  physics: 'Nguyên lý kỹ thuật',
  experience: 'Kinh nghiệm tham khảo',
  'vehicle-specific': 'Mốc riêng từng xe',
  law: 'Quy định pháp luật',
};

export interface DriverTipItem {
  text: string;
  basis: KnowledgeBasis;
  note?: string;
}

/**
 * 4 loại hình bắt buộc phân biệt rõ trong giáo trình:
 * A - Góc nhìn từ mắt người lái (ngồi lệch trái, tầm mắt thật)
 * B - Vùng tầm nhìn & vùng bị che khuất (trụ A, táp-lô, điểm mù)
 * C - Góc nhìn qua gương chiếu hậu (trái, phải, giữa)
 * D - Ảnh chụp từ bên ngoài / toàn cảnh sân tập / chi tiết kỹ thuật
 */
export type FigureViewType = 'A' | 'B' | 'C' | 'D';

export const FIGURE_VIEW_TYPE_LABEL: Record<FigureViewType, string> = {
  A: 'Loại A · Mắt người lái',
  B: 'Loại B · Vùng nhìn & khuất',
  C: 'Loại C · Qua gương chiếu hậu',
  D: 'Loại D · Bên ngoài / chi tiết',
};

export interface QuizQuestion {
  id: string;
  question: string;
  category: 'Kỹ thuật' | 'Tình huống' | 'Biển báo' | 'Luật giao thông' | 'Căn xe';
  isCritical?: boolean;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface MistakeItem {
  mistake: string;
  cause: string;
  fix: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  objectives: string[];
  knowledge: string[];
  principle: string;
  figureIds: string[];
  steps: string[];
  practiceExercise: string;
  recommendedReps: string;
  mistakes: MistakeItem[];
  memoryTip: string;
  passCriteria: string[];
  safetyNote?: string;
  legalNote?: string;
  quiz: QuizQuestion[];
  /** Các trường bổ sung theo quy cách biên soạn 16 mục (Phần L) */
  basis?: KnowledgeBasis;
  whenToApply?: string;
  driverViewpoint?: string;
  observationGuide?: string;
  realExample?: string;
  tips?: DriverTipItem[];
  neverDo?: string[];
  safetyPracticeNote?: string;
  verificationNote?: string;
}

export interface ChapterTest {
  title: string;
  totalPoints: number;
  passScore: number;
  criteriaNote: string;
  remediationList: string[];
  questions: QuizQuestion[];
}

export interface Chapter {
  id: string;
  number: number;
  /** Mã hiển thị riêng cho các chuyên đề mở rộng (vd: 'A1', 'B3') */
  displayNumber?: string;
  /** Phân nhánh (core = Chương 1–16 gốc; A..H = phần mở rộng nối tiếp) */
  partCode?: PartCode;
  title: string;
  shortTitle: string;
  group: SkillGroup;
  recommendedWeek: string;
  summary: string;
  objectives: string[];
  legalNote?: string;
  lessons: Lesson[];
  chapterTest: ChapterTest;
}

export interface FigureDef {
  id: string;
  code: string;
  chapterNumber: number;
  title: string;
  viewType: FigureViewType;
  status: 'photo' | 'placeholder';
  photoKey?: TextbookImageKey;
  /** 5 trường chú thích bắt buộc */
  situation: string;
  cameraAngle: string;
  observePoints: string;
  lessonLink: string;
  /** Ghi chú nguồn hoặc lý do chờ ảnh bổ sung */
  sourceNote: string;
  /** Hướng dẫn đặt máy ảnh để trung tâm / học viên chụp bổ sung */
  shotBrief?: string;
}

export interface CalibrationDrill {
  id: string;
  number: number;
  title: string;
  goal: string;
  setup: string;
  steps: string[];
  measureCheck: string;
  passCriteria: string;
  safetyNote?: string;
}

/** 13 phương pháp xây dựng hệ thống mốc căn xe từ ghế lái (Chương A1) */
export interface ReferenceMarkerMethod {
  id: string;
  order: number;
  name: string;
  basis: KnowledgeBasis;
  locationInView: string;
  meaningWhenAligned: string;
  bestUseCase: string;
  confusionRisk: string;
  universalOrCalibrate: string;
  verifyMethod: string;
}

/** Bảng tham khảo tốc độ – vòng tua – cấp số (Chương B1) */
export interface GearReferenceRow {
  gear: string;
  speedRangeKmH: string;
  rpmRange: string;
  role: string;
  whenToUse: string;
  warning: string;
}

/** Bảng mốc căn cá nhân do học viên tự hiệu chỉnh (Chương A4) */
export interface PersonalMarkerEntry {
  id: string;
  markerName: string;
  targetPart: string;
  visualPosition: string;
  measuredGapCm: string;
  note: string;
}

export interface PersonalCalibrationProfile {
  carModel: string;
  carYear: string;
  driverHeightCm: string;
  seatSetting: string;
  mirrorSetting: string;
  updatedAt: string;
  entries: PersonalMarkerEntry[];
}

/** Lộ trình 8 cấp (Phần J) */
export interface LearningLevel {
  level: number;
  code: string;
  title: string;
  goal: string;
  knowledgeFocus: string[];
  linkedChapterIds: string[];
  exercises: string[];
  recommendedReps: string;
  passCriteria: string[];
  commonMistakes: string[];
  unlockCondition: string;
  availableInBatch: 1 | 2 | 3;
}

/** Đánh giá toàn diện 11 hạng mục (Phần K) */
export type EvaluationRating = 'not-yet' | 'practicing' | 'stable';

export interface EvaluationDimension {
  id: 'stability' | 'observation' | 'anticipation' | 'decision' | 'law';
  label: string;
  shortLabel: string;
  description: string;
}

export interface EvaluationCategory {
  id: string;
  order: number;
  title: string;
  levelRequired: number;
  focus: string;
  criteriaNote: string;
  linkedChapterId: string;
}

/** Kiểu dữ liệu sẵn sàng cho Đợt 3 (Phần G & Phần I) */
export interface HazardScenario {
  id: string;
  order: number;
  title: string;
  context: string;
  earlySigns: string[];
  mainRisk: string;
  immediateActions: string[];
  neverDo: string[];
  protectOthers: string;
  prevention: string;
  safeDrillWithInstructor: string;
  relatedFigureId?: string;
  imageKey?: TextbookImageKey;
  imageNote?: string;
}

export interface InteractiveScenario {
  id: string;
  order: number;
  category:
    | 'Đường đô thị'
    | 'Đường trường'
    | 'Giao lộ'
    | 'Vòng xuyến'
    | 'Vượt xe'
    | 'Đường hẹp'
    | 'Lên dốc, xuống dốc'
    | 'Ban đêm'
    | 'Mưa và đường trơn'
    | 'Tình huống khẩn cấp';
  difficulty: 'Cơ bản' | 'Trung bình' | 'Khó';
  title: string;
  figureId?: string;
  imageKey?: TextbookImageKey;
  imageNote?: string;
  shotBrief: string;
  egoPosition: string;
  surroundings: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  wrongConsequences: string;
  memoryTip: string;
}

export interface WeekPlan {
  week: number;
  title: string;
  goal: string;
  chapterNumbers: number[];
  theoryFocus: string;
  practiceFocus: string;
  recommendedHours: string;
  passCriteria: string;
  weeklyCheck: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  detail?: string;
  critical?: boolean;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  description: string;
  items: ChecklistItem[];
}

export interface QuickProcedure {
  id: string;
  title: string;
  whenToUse: string;
  steps: string[];
  warning: string;
}

export interface TrafficSignRef {
  id: string;
  code: string;
  name: string;
  group: 'Cấm' | 'Nguy hiểm' | 'Hiệu lệnh' | 'Chỉ dẫn';
  meaning: string;
  actionTip: string;
}

export interface DashboardLampRef {
  id: string;
  name: string;
  color: 'red' | 'amber' | 'green' | 'blue';
  meaning: string;
  action: string;
}

export interface LegalReference {
  title: string;
  documentCode: string;
  issuer: string;
  effectiveDate: string;
  checkedDate: string;
  summary: string;
  url?: string;
}

export interface LearnerProgress {
  completedLessonIds: string[];
  checkedItemIds: string[];
  completedWeekNumbers: number[];
  completedDrillIds: string[];
  completedLevelNumbers: number[];
  quizScores: Record<string, { score: number; total: number; passed: boolean; date: string }>;
  evaluationRatings: Record<string, Record<string, EvaluationRating>>;
  calibrationProfile: PersonalCalibrationProfile;
  scenarioAnswers: Record<string, number>;
  lastReadLessonId: string;
  updatedAt: string;
}

export type AppView =
  | 'home'
  | 'toc'
  | 'lesson'
  | 'alignment'
  | 'situations'
  | 'plan'
  | 'evaluation'
  | 'appendix'
  | 'export';

export type PrintScope = 'full' | 'chapter' | 'lesson' | 'checklist' | 'assessment';

/**
 * 5 góc nhìn chuẩn trong giáo trình trực quan từng bước
 */
export type VisualViewpoint = 1 | 2 | 3 | 4 | 5;

export const VISUAL_VIEWPOINT_LABEL: Record<VisualViewpoint, string> = {
  1: 'Góc 1 · Mắt người lái',
  2: 'Góc 2 · Cận cảnh tay / chân',
  3: 'Góc 3 · Bên ngoài xe',
  4: 'Góc 4 · Sơ đồ từ trên cao',
  5: 'Góc 5 · Gương & điểm mù',
};

export type VisualSourceKind = 'real-photo' | 'ai-simulated' | 'top-down-diagram' | 'placeholder';

export const VISUAL_SOURCE_LABEL: Record<VisualSourceKind, string> = {
  'real-photo': 'Ảnh chụp thực tế',
  'ai-simulated': 'Ảnh mô phỏng AI',
  'top-down-diagram': 'Sơ đồ từ trên cao',
  placeholder: 'Ô chờ bổ sung ảnh',
};

export type TopDownDiagramId =
  | 'rightTurn'
  | 'leftTurn'
  | 'narrowGate'
  | 'tightUTurn'
  | 'reverseStraight'
  | 'perpendicularPark'
  | 'parallelPark'
  | 'roundabout'
  | 'overtakeAbort'
  | 'narrowOncoming'
  | 'intersectionGiveWay'
  | 'laneChangeBlindSpot'
  | 'mountainHairpin'
  | 'wetBrakingDistance'
  | 'floodedRoadAvoid'
  | 'emergencyPullOver'
  | 'trafficLightStop'
  | 'parkedDoorHazard'
  | 'motorbikeSandwich'
  | 'creepTrafficQueue';

export interface OverlayAnnotation {
  kind: 'arrow' | 'circle' | 'label' | 'zone';
  x: number;
  y: number;
  x2?: number;
  y2?: number;
  r?: number;
  w?: number;
  h?: number;
  text?: string;
  tone?: 'guide' | 'safety' | 'danger' | 'pass' | 'navy';
}

/** Khung hình bước kèm 7 thông tin giải thích bắt buộc (tách riêng, không gộp đoạn văn) */
export interface VisualStepFrame {
  id: string;
  stepNumber: number;
  title: string;
  viewpoint: VisualViewpoint;
  sourceKind: VisualSourceKind;
  imageKey?: TextbookImageKey;
  diagramId?: TopDownDiagramId;
  aspect?: '16:9' | '4:3';
  shortCaption: string;
  /** 7 mục giải thích rời dưới mỗi ảnh */
  actionSummary: string;
  leftFoot: string;
  rightFoot: string;
  hands: string;
  eyes: string;
  tempo: string;
  commonError: string;
  /** Ghi chú trung thực góc máy / hạn chế / hướng dẫn chụp bổ sung */
  sourceNote?: string;
  shotBrief?: string;
  overlays?: OverlayAnnotation[];
}

export interface VisualComparisonSide {
  verdict: 'right' | 'wrong';
  headline: string;
  sourceKind: VisualSourceKind;
  imageKey?: TextbookImageKey;
  diagramId?: TopDownDiagramId;
  description: string;
  outcome: string;
}

export interface VisualSequence {
  id: string;
  code: string;
  title: string;
  groupOrder: 1 | 2 | 3 | 4 | 5 | 6;
  groupName: string;
  chapterIds: string[];
  lessonIds: string[];
  goal: string;
  status: 'illustrated' | 'partial' | 'diagram-ready' | 'pending';
  statusNote: string;
  frames: VisualStepFrame[];
  topDownDiagramId?: TopDownDiagramId;
  topDownCaption?: string;
  comparison?: {
    title: string;
    right: VisualComparisonSide;
    wrong: VisualComparisonSide;
  };
}

/** Mục lục kiểm soát 33 tình huống giao thông bắt buộc (Nhóm 6) */
export interface MandatorySituationRef {
  order: number;
  title: string;
  group: string;
  frameCountPlanned: number;
  status: 'diagram-ready' | 'pending-images';
  diagramId?: TopDownDiagramId;
  linkedScenarioHint: string;
  keyAction: string;
}

