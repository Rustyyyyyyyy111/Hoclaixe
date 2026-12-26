export type HandbookChapterNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type HandbookActionTag =
  | 'phanh'
  | 'nha-ga'
  | 'danh-lai'
  | 'nhuong-duong'
  | 'chuyen-lan';

export const HANDBOOK_ACTION_LABELS: Record<HandbookActionTag, string> = {
  phanh: 'Phanh',
  'nha-ga': 'Nhả ga',
  'danh-lai': 'Đánh lái',
  'nhuong-duong': 'Nhường đường',
  'chuyen-lan': 'Chuyển làn',
};

export type HandbookEnv =
  | 'urban'
  | 'rural'
  | 'highway'
  | 'mountain'
  | 'national'
  | 'accident';

export type HandbookWeather = 'day' | 'dusk' | 'night' | 'rain' | 'fog';

export type HandbookHazardType =
  | 'pedestrian'
  | 'child-ball'
  | 'motorbike-cut'
  | 'motorbike-parked'
  | 'car-brake'
  | 'car-open-door'
  | 'bus-stop'
  | 'truck-oncoming'
  | 'truck-blind'
  | 'bicycle'
  | 'livestock'
  | 'pothole'
  | 'flood'
  | 'fog-wall'
  | 'glare-highbeam'
  | 'fallen-cargo'
  | 'barrier-work'
  | 'rail-crossing'
  | 'merge-lane'
  | 'exit-ramp'
  | 'reverse-car'
  | 'uturn-car'
  | 'stopped-lane'
  | 'hairpin-blind'
  | 'steep-drop'
  | 'landslide'
  | 'rain-skid'
  | 'tunnel-dark'
  | 'cross-traffic'
  | 'red-light'
  | 'priority-vehicle'
  | 'crash-scene'
  | 'wrong-way'
  | 'tire-burst';

export type HandbookTrajectoryType =
  | 'straight-slow'
  | 'slight-left'
  | 'slight-right'
  | 'stop-line'
  | 'merge-left'
  | 'merge-right'
  | 'yield-right'
  | 'pull-over';

export type HandbookPedalSpec =
  | 'brake-firm'
  | 'brake-tap'
  | 'clutch-brake'
  | 'clutch-bite'
  | 'gas-off'
  | 'gas-light';

export type HandbookWheelSpec =
  | 'straight'
  | 'slight-left'
  | 'slight-right'
  | 'left-turn'
  | 'right-turn'
  | 'return';

export interface HandbookVisualScene {
  env: HandbookEnv;
  weather: HandbookWeather;
  hazard: HandbookHazardType;
  hazardSide: 'left' | 'center' | 'right' | 'both';
  trajectory: HandbookTrajectoryType;
  pedal: HandbookPedalSpec;
  gear: '1' | '2' | '3' | '4' | '5' | 'R' | 'N';
  wheel: HandbookWheelSpec;
  signal: 'left' | 'right' | 'hazard' | 'lights' | 'none';
  /** Điểm nhấn phản chiếu trên 3 gương */
  leftMirrorAlert?: boolean;
  rightMirrorAlert?: boolean;
  rearMirrorAlert?: boolean;
  speedLabel: string;
}

export interface HandbookCrossRef {
  source: 'manual-ah' | 'real-world' | 'legacy-150';
  id: string;
  label: string;
}

export interface HandbookControlsTable {
  clutchLeft: string;
  rightFoot: string;
  gear: string;
  signalLight: string;
  steering: string;
}

export interface HandbookMistakeFix {
  mistake: string;
  quickFix: string;
}

export interface HandbookChapterMeta {
  chapter: HandbookChapterNumber;
  range: string;
  title: string;
  shortTitle: string;
  description: string;
  goldenRule: string;
  env: HandbookEnv;
  pdfFilename: string;
  pdfUrl: string;
}

export interface HandbookScenario {
  id: string;
  chapter: HandbookChapterNumber;
  chapterTitle: string;
  code: string;
  title: string;
  roadType: string;
  primaryActions: HandbookActionTag[];
  /** Liên kết bài kỹ năng gốc (A-H hoặc Tình huống thực tế) */
  relatedLessonId?: string;
  crossRef?: HandbookCrossRef;
  /** Ghi rõ điểm khác biệt khi gần giống bài đã có */
  distinctFrom?: string;
  /** Tín hiệu nhận diện sớm */
  earlyCues: string;
  /** Bảng thao tác 5 mục trên xe */
  controlsTable: HandbookControlsTable;
  /** Hướng xử lý chuẩn từng bước ngắn gọn */
  handlingSteps: string[];
  /** Mẹo thực tế của tài xế lâu năm */
  driverProTips: string[];
  /** Lỗi thao tác hay gặp & cách sửa nhanh */
  mistakesAndFixes: HandbookMistakeFix[];
  /** 4 khung minh họa 3D phối cảnh vector */
  visual: HandbookVisualScene;
  frameLabels: [string, string, string, string];
}
