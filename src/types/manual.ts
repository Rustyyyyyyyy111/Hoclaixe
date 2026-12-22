import type { TextbookImageKey, TextbookImageOrigin } from '../data/assets';

export type ManualGroupId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

export type KnowledgeTag = 'Luật' | 'Kỹ thuật' | 'Kinh nghiệm';

export type CameraAngle =
  | 'pov-driver'
  | 'pov-mirror'
  | 'interior-controls'
  | 'exterior-side'
  | 'exterior-front'
  | 'exterior-rear'
  | 'exterior-overview';

export const CAMERA_ANGLE_LABEL: Record<CameraAngle, string> = {
  'pov-driver': 'Góc nhìn người lái',
  'pov-mirror': 'Góc nhìn gương chiếu hậu',
  'interior-controls': 'Khoang lái & thao tác',
  'exterior-side': 'Góc ngang bên ngoài',
  'exterior-front': 'Góc phía trước xe',
  'exterior-rear': 'Góc phía sau xe',
  'exterior-overview': 'Toàn cảnh bên ngoài',
};

export interface ImageRegistryEntry {
  id: TextbookImageKey;
  name: string;
  topic: ManualGroupId | 'Reserve';
  assignedLesson: string;
  description: string;
  cameraAngle: CameraAngle;
  source: TextbookImageOrigin;
  auditStatus: 'approved' | 'held-out';
  auditNote?: string;
  usedInLessons: string[];
}

export type AuditStatus =
  | 'ĐÚNG'
  | 'CẦN SỬA'
  | 'SAI'
  | 'CHƯA XÁC MINH'
  | 'PHỤ THUỘC LOẠI XE';

export interface LegalBasis {
  rule: string;
  action: string;
  source: string;
  effectiveDate: string;
  status: 'verified' | 'unverified';
}

export type ManualDiagramId =
  // Group A (7)
  | 'walkaround-6-point'
  | 'seat-posture-side'
  | 'mirror-setup'
  | 'steering-hands'
  | 'three-pedals-layout'
  | 'h-pattern-shifter'
  | 'cockpit-warning-lamps'
  // Group B (10)
  | 'clutch-travel-guide'
  | 'clutch-bite-stages'
  | 'launch-4-step-strip'
  | 'clutch-gas-balance'
  | 'stall-jerk-diagnosis'
  | 'upshift-smooth-flow'
  | 'gear-shift-guide'
  | 'smooth-stop-sequence'
  | 'traffic-creep-cycle'
  | 'hill-start-engine-brake'
  // Group C (8)
  | 'bottle-self-calibration'
  | 'left-wheel-lane-split'
  | 'right-mirror-curb'
  | 'car-footprint-calibration'
  | 'front-stop-distance'
  | 'narrow-gate-mirror-rule'
  | 'oncoming-narrow-yield'
  | 'blind-spot-zones'
  // Group D (7)
  | 'steering-micro-adjust'
  | 'steering-turn-return'
  | 'right-turn-offtrack'
  | 'left-turn-center'
  | 'narrow-gate-turn-2step'
  | 'u-turn-3-point'
  | 'avoid-swerve-danger'
  // Group E (12)
  | 'motorbike-sandwich-split'
  | 'school-market-blindzone'
  | 'unsigned-yield-right'
  | 'traffic-light-gridlock'
  | 'roundabout-yield-vn'
  | 'police-railway-order'
  | 'parked-door-bus-split'
  | 'priority-vehicle-corridor'
  | 'lane-arrows-yellow-line'
  | 'night-highway-unlit'
  | 'highway-merge-exit'
  | 'sahinh-overview-map'
  // Group F (5)
  | 'no-overtake-zones'
  | 'overtake-5-stage'
  | 'overtake-5-frames-strip'
  | 'overtake-abort-decision'
  | 'following-distance-matrix'
  // Group G (6)
  | 'reverse-golden-rules'
  | 'reverse-straight-correct'
  | 'reverse-curve-gate'
  | 'perp-park-steps'
  | 'parallel-park-steps'
  | 'slope-park-wheel-angle'
  // Group H (12)
  | 'emergency-brake-straight'
  | 'pedestrian-child-cross'
  | 'night-glare-avert'
  | 'fog-rain-smoke-pov'
  | 'hydroplane-wet-road'
  | 'flood-water-depth'
  | 'fallen-cargo-cattle'
  | 'tire-blowout-bulge'
  | 'brake-fade-mat-jam'
  | 'engine-overheat-hood'
  | 'highway-breakdown-150m'
  | 'drowsy-rest-stop';

export interface PracticalLesson {
  id: string;
  groupId: ManualGroupId;
  order: number;
  title: string;
  knowledgeTag: KnowledgeTag;
  /** Cờ yêu cầu giáo viên giám sát hoặc cảnh báo không tự thử trên đường đông */
  supervisionRequired: boolean;
  supervisionNote?: string;
  /** 9 trường chuẩn thực chiến theo yêu cầu Master Prompt */
  situation: string;
  steps: string[];
  lookAt: string;
  handsFeet: string;
  rightSigns: string;
  commonMistakes: string;
  howToFix: string;
  quickTip: string;
  practiceGuide: string;
  /** Bổ sung riêng cho tình huống nguy hiểm (Nhóm H) */
  earlyWarning?: string;
  avoidAction?: string;
  /** Ghi chú trung thực nếu cần nhấn mạnh phạm vi áp dụng (vd: bảng tham khảo, hiệu chỉnh mốc) */
  safetyDisclaimer?: string;
  /** Căn cứ pháp luật Việt Nam hiện hành đã kiểm chứng (Luật 36/2024/QH15, TT 38/2024/TT-BGTVT, NĐ 168/2024/NĐ-CP) */
  legalBasis?: LegalBasis;
  /** Danh sách mã ảnh sạch gán chặt 1–1 (KHÔNG được lặp giữa các bài!) */
  imageIds: TextbookImageKey[];
  /** Nhãn chú thích từng bước nếu bài có chuỗi ảnh theo bước */
  imageCaptions?: Partial<Record<TextbookImageKey, string>>;
  /** Sơ đồ kỹ thuật vector sắc nét đi kèm (tùy chọn) */
  diagramId?: ManualDiagramId;
  /** Bảng tham khảo gọn nhẹ đi kèm (chỉ khi thật sự giúp thao tác) */
  referenceTable?: {
    title: string;
    note: string;
    headers: string[];
    rows: string[][];
  };
}

export interface ManualGroupMeta {
  id: ManualGroupId;
  shortTitle: string;
  title: string;
  subtitle: string;
  focusRule: string;
}

export const ACTION_KEYWORDS = [
  'ĐẠP HẾT CÔN',
  'ĐẠP CÔN',
  'NHẢ HẾT CÔN',
  'NHẢ CÔN',
  'CÔN RA, GA VÀO',
  'VÀO SỐ 1',
  'VÀO SỐ 2',
  'VÀO SỐ 3',
  'VÀO SỐ R',
  'VÀO SỐ',
  'VỀ SỐ THẤP',
  'VỀ SỐ',
  'LÊN SỐ',
  'NHÌN GƯƠNG',
  'NGOÁI VAI',
  'GIỮ THẲNG',
  'GIỮ CHẶT VÔ LĂNG',
  'TRẢ LÁI',
  'ĐÁNH LÁI',
  'NHẢ GA',
  'PHANH NHẸ',
  'PHANH DỨT KHOÁT',
  'ĐẠP PHANH',
  'HẠ PHANH TAY',
  'KÉO PHANH TAY',
  'BẬT XI NHAN',
  'BẬT ĐÈN CẢNH BÁO',
  'DỪNG XE',
  'HỦY VƯỢT',
  'XUỐNG KIỂM TRA',
  'KHÔNG ĐỀ LẠI',
  'KHÔNG MỞ NẮP',
];
