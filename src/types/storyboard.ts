export type SpriteCategory =
  | 'pedal'
  | 'gear'
  | 'hand'
  | 'mirror'
  | 'pov'
  | 'top'
  | 'check';

export type SpriteId =
  // Pedals (3-pedal layout: Côn – Phanh – Ga)
  | 'foot_clutch_down'
  | 'foot_clutch_bite'
  | 'foot_clutch_release'
  | 'foot_rest_deadpedal'
  | 'foot_clutch_brake_hold'
  | 'foot_gas_off'
  | 'foot_gas_light'
  | 'foot_gas_press'
  | 'foot_to_brake'
  | 'foot_brake_tap'
  | 'foot_brake_firm'
  // Shifter (H-pattern 1–5 + R) & handbrake
  | 'gear_n'
  | 'gear_n_to_1'
  | 'gear_1_to_2'
  | 'gear_2_to_3'
  | 'gear_3_to_4'
  | 'gear_4_to_5'
  | 'gear_downshift_low'
  | 'gear_to_r'
  | 'hand_handbrake_up'
  | 'hand_handbrake_down'
  // Steering & signals
  | 'wheel_9_3'
  | 'wheel_straight'
  | 'wheel_left_slight'
  | 'wheel_left_full'
  | 'wheel_right_slight'
  | 'wheel_right_full'
  | 'wheel_return'
  | 'signal_left'
  | 'signal_right'
  | 'signal_hazard'
  | 'lights_low_fog'
  // Mirrors & observation
  | 'mirror_check_3'
  | 'mirror_left_check'
  | 'mirror_right_curb'
  | 'shoulder_check_left'
  | 'shoulder_check_right'
  // POV driver views
  | 'pov_straight_lane'
  | 'pov_front_stop_wheels'
  | 'pov_hill_tailgate'
  | 'pov_pothole_avoid'
  | 'pov_curb_diagonal'
  | 'pov_narrow_gap'
  | 'pov_blind_spot_school'
  | 'pov_pedestrian_stop'
  | 'pov_night_glare'
  | 'pov_fog_rain'
  | 'pov_flood_check'
  | 'pov_truck_blindspot'
  | 'pov_oncoming_encroach'
  | 'pov_blocked_lane'
  | 'pov_motorbike_cutin'
  | 'pov_parking_exit_blind'
  | 'pov_bridge_narrow'
  // Top-down trajectory scenes
  | 'top_u_turn_1'
  | 'top_u_turn_k'
  | 'top_right_offtrack'
  | 'top_left_center'
  | 'top_narrow_gate'
  | 'top_oncoming_yield'
  | 'top_overtake_pass'
  | 'top_overtake_abort'
  | 'top_reverse_straight'
  | 'top_reverse_curve'
  | 'top_park_perp'
  | 'top_park_parallel'
  | 'top_park_slope_up'
  | 'top_park_slope_down'
  | 'top_highway_merge'
  | 'top_highway_150m'
  | 'top_roundabout_r303'
  | 'top_yield_right'
  | 'top_gridlock_stop'
  | 'top_priority_corridor'
  | 'top_following_gap'
  | 'top_speed_bump'
  | 'top_railway_5m'
  | 'top_uturn_median'
  | 'top_oncoming_truck_wind'
  | 'top_lane_blocked_bypass'
  | 'top_motorbike_roundabout'
  | 'top_multilane_merge'
  | 'top_reverse_tight_moto'
  // Inspection & safety checks
  | 'check_walkaround'
  | 'check_seat_posture'
  | 'check_dash_warning'
  | 'check_bottle_calib'
  | 'check_tire_bulge'
  | 'check_hood_hot'
  | 'check_rest_stop'
  | 'check_engine_start'
  | 'check_lane_arrows'
  | 'check_sahinh_map'
  | 'check_cargo_cattle'
  | 'check_hydroplane'
  | 'check_brake_mat';

export type StoryboardRole =
  | 'Chân trái'
  | 'Chân phải'
  | 'Cần số'
  | 'Tay lái'
  | 'Quan sát'
  | 'Đường đi'
  | 'Kiểm tra';

export type StoryboardTone = 'action' | 'safe' | 'danger' | 'caution';

export interface StoryboardFrame {
  spriteId: SpriteId;
  /** Nhãn thao tác ngắn 2–4 từ (không nhét câu dài vào ô Storyboard) */
  label: string;
  role: StoryboardRole;
  tone?: StoryboardTone;
}

export interface StoryboardLessonSpec {
  batch: 1 | 2 | 3;
  lessonId: string;
  /** Tối đa 4–6 khung hình hành động rõ ràng */
  frames: StoryboardFrame[];
  note?: string;
}

export interface SpriteAssetMeta {
  id: SpriteId;
  category: SpriteCategory;
  src: string;
  alt: string;
}
