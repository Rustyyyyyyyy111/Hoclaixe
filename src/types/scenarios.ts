import type { SpriteId, StoryboardRole, StoryboardTone } from './storyboard';

export type RealWorldCategoryId =
  | 'u-turn'
  | 'oncoming-yield'
  | 'lane-encroachment'
  | 'blind-spot-mixed'
  | 'terrain-weather'
  | 'parking-reverse';

export type ScenarioDifficulty = 'cơ bản' | 'trung bình' | 'thực chiến';

export interface RealWorldCategoryMeta {
  id: RealWorldCategoryId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  focusRule: string;
}

export interface RealWorldChecklist {
  speed: string;
  gear: string;
  footPosition: string;
  signal: string;
}

export interface RealWorldStoryboardFrame {
  spriteId: SpriteId;
  /** Nhãn ngắn 2–4 từ */
  label: string;
  role: StoryboardRole;
  tone: StoryboardTone;
  /** Đặc tả góc nhìn POV 3 gương (nếu khung là quan sát/POV) */
  povSpec?: string;
  /** Đặc tả góc nhìn từ trên xuống 4 bánh */
  topDownSpec?: string;
  /** Thao tác chân trái / chân phải / tay số */
  leftFoot?: string;
  rightFoot?: string;
  shifter?: string;
}

export interface MistakeFixPair {
  mistake: string;
  quickFix: string;
}

export interface RealWorldScenario {
  id: string;
  category: RealWorldCategoryId;
  order: number;
  title: string;
  difficulty: ScenarioDifficulty;
  /** Bối cảnh & rủi ro chính */
  contextAndRisks: {
    roadType: string;
    trafficDensity: string;
    blindSpots: string;
    commonTrap: string;
  };
  /** Checklist trước khi vào tình huống */
  checklist: RealWorldChecklist;
  /** Storyboard 4–6 khung hành động */
  frames: RealWorldStoryboardFrame[];
  /** Tham chiếu hình minh họa POV chính (3 gương) & Top-down */
  mainPovSprite: SpriteId;
  mainTopSprite: SpriteId;
  povSummary: string;
  topDownSummary: string;
  /** Cách làm từng bước (có lưu ý theo dòng xe/địa hình) */
  steps: string[];
  vehicleTerrainNote: string;
  /** Lỗi sai phổ biến & cách sửa nhanh */
  mistakesAndFixes: MistakeFixPair[];
  /** Nhãn lưu ý an toàn (nếu cần) */
  safetyNote?: string;
}
