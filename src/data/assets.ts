/**
 * Kho hình ảnh giáo trình xe ô tô số sàn phổ thông tại Việt Nam.
 * Phân biệt TUYỆT ĐỐI giữa 11 ảnh chụp thực tế đã kiểm duyệt và
 * các ảnh mô phỏng AI đã kiểm duyệt cấu tạo (tay lái trái, 3 bàn đạp, 5 ngón tay).
 */
export const TEXTBOOK_IMAGES = {
  // --- 11 ảnh chụp thực tế đã kiểm duyệt ---
  coverYard: '/src/assets/images/cover_training_sedan_vn_1797941740223.jpg',
  pedals: '/src/assets/images/vios_three_pedals_1797939753280.jpg',
  shifter: '/src/assets/images/vios_manual_shifter_1797939752643.jpg',
  postureSide: '/src/assets/images/driver_posture_side_vn_1797941743931.jpg',
  eyeStraight: '/src/assets/images/eye_pov_straight_lane_1797941740368.jpg',
  eyeYardCones: '/src/assets/images/eye_pov_yard_cones_1797941741800.jpg',
  alignRight: '/src/assets/images/pov_align_right_curb_1797940829896.jpg',
  frontCar: '/src/assets/images/pov_front_car_distance_1797940829693.jpg',
  mirrorLeft: '/src/assets/images/mirror_left_traffic_vn_1797941743602.jpg',
  rightMirror: '/src/assets/images/pov_right_mirror_curb_1797940833966.jpg',
  wheelRightExt: '/src/assets/images/exterior_wheel_calibration_vn_1797941743704.jpg',

  // --- Nhóm 1: 6 ảnh mô phỏng AI đã kiểm duyệt (KHÔNG gọi là ảnh chụp thực tế) ---
  seqClutchPressed: '/src/assets/images/seq_launch_clutch_pressed_1797945236962.jpg',
  seqShiftFirst: '/src/assets/images/seq_launch_shift_first_1797945237381.jpg',
  seqBitingPoint: '/src/assets/images/seq_launch_biting_point_1797945238768.jpg',
  seqHandbrakeRelease: '/src/assets/images/seq_launch_handbrake_release_1797945240610.jpg',
  seqFootOffClutch: '/src/assets/images/seq_launch_foot_off_clutch_1797945239947.jpg',
  seqExteriorRoll: '/src/assets/images/seq_launch_exterior_roll_1797945240608.jpg',
} as const;

export type TextbookImageKey = keyof typeof TEXTBOOK_IMAGES;

export type TextbookImageOrigin = 'real-photo' | 'ai-simulated';

export const IMAGE_ORIGIN_BY_KEY: Record<TextbookImageKey, TextbookImageOrigin> = {
  coverYard: 'real-photo',
  pedals: 'real-photo',
  shifter: 'real-photo',
  postureSide: 'real-photo',
  eyeStraight: 'real-photo',
  eyeYardCones: 'real-photo',
  alignRight: 'real-photo',
  frontCar: 'real-photo',
  mirrorLeft: 'real-photo',
  rightMirror: 'real-photo',
  wheelRightExt: 'real-photo',
  seqClutchPressed: 'ai-simulated',
  seqShiftFirst: 'ai-simulated',
  seqBitingPoint: 'ai-simulated',
  seqHandbrakeRelease: 'ai-simulated',
  seqFootOffClutch: 'ai-simulated',
  seqExteriorRoll: 'ai-simulated',
};

export const IMAGE_ORIGIN_LABEL: Record<TextbookImageOrigin, string> = {
  'real-photo': 'Ảnh chụp thực tế',
  'ai-simulated': 'Ảnh mô phỏng AI',
};

