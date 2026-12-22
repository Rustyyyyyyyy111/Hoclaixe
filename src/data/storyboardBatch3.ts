import type { StoryboardLessonSpec } from '../types/storyboard';

/**
 * LÔ 3 · Nhóm E (12 bài) + Nhóm F (5 bài) + Nhóm H (12 bài) = 29 bài
 * Tình huống thực chiến Việt Nam, quy trình vượt xe & xử lý nguy hiểm khẩn cấp.
 */
export const STORYBOARD_BATCH_3: Record<string, StoryboardLessonSpec> = {
  // === NHÓM E (12 bài) ===
  'e-01': {
    batch: 3,
    lessonId: 'e-01',
    frames: [
      { spriteId: 'pov_narrow_gap', label: 'Giữ tốc độ đều', role: 'Quan sát' },
      { spriteId: 'mirror_check_3', label: 'Canh xe máy 2 bên', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'wheel_straight', label: 'Không giật vô lăng', role: 'Tay lái', tone: 'safe' },
      { spriteId: 'foot_to_brake', label: 'Thủ sẵn chân phanh', role: 'Chân phải' },
    ],
  },
  'e-02': {
    batch: 3,
    lessonId: 'e-02',
    frames: [
      { spriteId: 'pov_blind_spot_school', label: 'Chậm < 20 km/h', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'foot_to_brake', label: 'Chân hờ bàn phanh', role: 'Chân phải' },
      { spriteId: 'gear_downshift_low', label: 'Về số 1–2 chậm', role: 'Cần số' },
      { spriteId: 'pov_pedestrian_stop', label: 'Dừng nhường ngay', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'e-03': {
    batch: 3,
    lessonId: 'e-03',
    frames: [
      { spriteId: 'foot_brake_tap', label: 'Giảm tốc trước ngã', role: 'Chân phải' },
      { spriteId: 'top_yield_right', label: 'Nhường xe bên phải', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'mirror_check_3', label: 'Quét cả 3 hướng', role: 'Quan sát' },
      { spriteId: 'foot_gas_light', label: 'Trống mới đi qua', role: 'Chân phải', tone: 'safe' },
    ],
  },
  'e-04': {
    batch: 3,
    lessonId: 'e-04',
    frames: [
      { spriteId: 'foot_gas_off', label: 'Thấy đèn sắp đổi', role: 'Chân phải' },
      { spriteId: 'foot_brake_tap', label: 'Dừng êm trước vạch', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'top_gridlock_stop', label: 'Không khóa ngã tư', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'gear_n', label: 'Chờ lâu: về N', role: 'Cần số', tone: 'safe' },
    ],
  },
  'e-05': {
    batch: 3,
    lessonId: 'e-05',
    frames: [
      { spriteId: 'foot_brake_tap', label: 'Giảm tốc vào vòng', role: 'Chân phải' },
      { spriteId: 'top_roundabout_r303', label: 'R.303: nhường trái', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'signal_right', label: 'Xi nhan phải thoát', role: 'Tay lái' },
      { spriteId: 'shoulder_check_right', label: 'Soi xe máy phải', role: 'Quan sát', tone: 'safe' },
    ],
  },
  'e-06': {
    batch: 3,
    lessonId: 'e-06',
    frames: [
      { spriteId: 'pov_straight_lane', label: 'Theo CSGT trước', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'top_railway_5m', label: 'Dừng cách ray 5 m', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'foot_clutch_brake_hold', label: 'Giữ chặt dừng hẳn', role: 'Chân trái' },
      { spriteId: 'gear_n_to_1', label: 'Mở chắn mới đi', role: 'Cần số', tone: 'safe' },
    ],
  },
  'e-07': {
    batch: 3,
    lessonId: 'e-07',
    frames: [
      { spriteId: 'pov_narrow_gap', label: 'Chừa cửa mở >=1 m', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'foot_brake_tap', label: 'Giảm tốc qua xe đỗ', role: 'Chân phải' },
      { spriteId: 'mirror_left_check', label: 'Soi trái trước lách', role: 'Quan sát' },
      { spriteId: 'top_oncoming_yield', label: 'Nhường buýt rời trạm', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'e-08': {
    batch: 3,
    lessonId: 'e-08',
    frames: [
      { spriteId: 'mirror_check_3', label: 'Nghe còi soi gương', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'signal_right', label: 'Xi nhan dạt phải', role: 'Tay lái' },
      { spriteId: 'top_priority_corridor', label: 'Mở hành lang giữa', role: 'Đường đi', tone: 'safe' },
      { spriteId: 'foot_brake_tap', label: 'Chậm hoặc dừng gọn', role: 'Chân phải' },
    ],
  },
  'e-09': {
    batch: 3,
    lessonId: 'e-09',
    frames: [
      { spriteId: 'pov_straight_lane', label: 'Đọc biển phân làn', role: 'Quan sát' },
      { spriteId: 'check_lane_arrows', label: 'Vạch vàng chia chiều', role: 'Kiểm tra', tone: 'caution' },
      { spriteId: 'signal_left', label: 'Chọn làn từ sớm', role: 'Tay lái' },
      { spriteId: 'wheel_straight', label: 'Không đè vạch liền', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'e-10': {
    batch: 3,
    lessonId: 'e-10',
    frames: [
      { spriteId: 'lights_low_fog', label: 'Bật đèn 18h–06h', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'pov_night_glare', label: 'Hạ pha xe đối diện', role: 'Quan sát' },
      { spriteId: 'top_following_gap', label: 'Tăng giãn cách đêm', role: 'Đường đi' },
      { spriteId: 'foot_to_brake', label: 'Phòng xe không đèn', role: 'Chân phải', tone: 'danger' },
    ],
  },
  'e-11': {
    batch: 3,
    lessonId: 'e-11',
    frames: [
      { spriteId: 'foot_gas_press', label: 'Tăng tốc làn nhập', role: 'Chân phải' },
      { spriteId: 'signal_left', label: 'Xi nhan xin nhập', role: 'Tay lái' },
      { spriteId: 'shoulder_check_left', label: 'Ngoái vai điểm mù', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'top_highway_merge', label: 'Khớp nhịp vào làn', role: 'Đường đi', tone: 'safe' },
      { spriteId: 'gear_4_to_5', label: 'Đủ tốc lên số 5', role: 'Cần số' },
    ],
  },
  'e-12': {
    batch: 3,
    lessonId: 'e-12',
    frames: [
      { spriteId: 'check_sahinh_map', label: 'Thuộc 11 bài thi', role: 'Kiểm tra' },
      { spriteId: 'foot_clutch_bite', label: 'Rà côn đề-pa dốc', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'top_park_perp', label: 'Ghép dọc đúng ô', role: 'Đường đi' },
      { spriteId: 'top_park_parallel', label: 'Ghép ngang sát lề', role: 'Đường đi', tone: 'safe' },
    ],
  },

  // === NHÓM F (5 bài) ===
  'f-01': {
    batch: 3,
    lessonId: 'f-01',
    frames: [
      { spriteId: 'check_lane_arrows', label: 'Kiểm vạch đứt vàng', role: 'Kiểm tra' },
      { spriteId: 'pov_straight_lane', label: 'Đủ thoáng tầm nhìn', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'top_overtake_abort', label: 'Cấm vượt cầu/cua', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'signal_left', label: 'Chỉ vượt bên trái', role: 'Tay lái' },
    ],
  },
  'f-02': {
    batch: 3,
    lessonId: 'f-02',
    frames: [
      { spriteId: 'top_following_gap', label: 'Lùi nhẹ mở tầm', role: 'Đường đi' },
      { spriteId: 'pov_straight_lane', label: 'Ước tốc xe đối diện', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'gear_downshift_low', label: 'Về số lấy lực', role: 'Cần số' },
      { spriteId: 'top_overtake_abort', label: 'Nghi ngờ: KHÔNG vượt', role: 'Đường đi', tone: 'danger' },
    ],
  },
  'f-03': {
    batch: 3,
    lessonId: 'f-03',
    frames: [
      { spriteId: 'top_following_gap', label: 'Mở tầm nhìn xa', role: 'Quan sát' },
      { spriteId: 'signal_left', label: 'Xi nhan trái', role: 'Tay lái' },
      { spriteId: 'shoulder_check_left', label: 'Soi điểm mù trái', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'foot_gas_press', label: 'Tăng ga vượt nhanh', role: 'Chân phải' },
      { spriteId: 'mirror_check_3', label: 'Thấy đủ 2 đèn sau', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'top_overtake_pass', label: 'Về làn trả thẳng', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'f-04': {
    batch: 3,
    lessonId: 'f-04',
    frames: [
      { spriteId: 'top_overtake_abort', label: 'Có biến: hủy ngay', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'foot_gas_off', label: 'Nhả ga dứt khoát', role: 'Chân phải' },
      { spriteId: 'foot_brake_tap', label: 'Phanh nhẹ lùi lại', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'signal_right', label: 'Nhập lại sau xe', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'f-05': {
    batch: 3,
    lessonId: 'f-05',
    frames: [
      { spriteId: 'top_following_gap', label: 'Đường khô TT 38', role: 'Đường đi', tone: 'safe' },
      { spriteId: 'pov_fog_rain', label: 'Mưa sương: tăng gấp', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'foot_to_brake', label: 'Luôn dư tầm phanh', role: 'Chân phải' },
      { spriteId: 'pov_front_stop_wheels', label: 'Dừng thấy bánh sau', role: 'Quan sát', tone: 'safe' },
    ],
  },

  // === NHÓM H (12 bài) ===
  'h-01': {
    batch: 3,
    lessonId: 'h-01',
    frames: [
      { spriteId: 'wheel_straight', label: 'Giữ thẳng tay lái', role: 'Tay lái', tone: 'danger' },
      { spriteId: 'foot_brake_firm', label: 'Phanh dứt khoát', role: 'Chân phải', tone: 'danger' },
      { spriteId: 'foot_clutch_down', label: 'Sát dừng: đạp côn', role: 'Chân trái' },
      { spriteId: 'signal_hazard', label: 'Bật cảnh báo sau', role: 'Tay lái', tone: 'caution' },
    ],
  },
  'h-02': {
    batch: 3,
    lessonId: 'h-02',
    frames: [
      { spriteId: 'pov_blind_spot_school', label: 'Xe bên dừng đột ngột', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'foot_brake_firm', label: 'Dừng hẳn chờ ngay', role: 'Chân phải', tone: 'danger' },
      { spriteId: 'pov_pedestrian_stop', label: 'Cấm vượt mù vạch', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'gear_n_to_1', label: 'Trống hẳn mới đi', role: 'Cần số', tone: 'safe' },
    ],
  },
  'h-03': {
    batch: 3,
    lessonId: 'h-03',
    frames: [
      { spriteId: 'lights_low_fog', label: 'Hạ về đèn cốt', role: 'Tay lái' },
      { spriteId: 'foot_gas_off', label: 'Nhả ga giảm tốc', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'pov_night_glare', label: 'Liếc mép vạch phải', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'wheel_straight', label: 'Giữ thẳng đúng làn', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'h-04': {
    batch: 3,
    lessonId: 'h-04',
    frames: [
      { spriteId: 'lights_low_fog', label: 'Cốt + sương mù', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'pov_fog_rain', label: 'Không bật pha xa', role: 'Quan sát', tone: 'danger' },
      { spriteId: 'foot_brake_tap', label: 'Giảm tốc sâu', role: 'Chân phải' },
      { spriteId: 'top_following_gap', label: 'Tăng gấp giãn cách', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'h-05': {
    batch: 3,
    lessonId: 'h-05',
    frames: [
      { spriteId: 'check_hydroplane', label: 'Vô lăng nhẹ bẫng', role: 'Kiểm tra', tone: 'danger' },
      { spriteId: 'foot_gas_off', label: 'Nhả ga từ từ', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'wheel_straight', label: 'Giữ thẳng lái', role: 'Tay lái', tone: 'safe' },
      { spriteId: 'foot_brake_tap', label: 'Chờ lốp bám lại', role: 'Chân phải' },
    ],
  },
  'h-06': {
    batch: 3,
    lessonId: 'h-06',
    frames: [
      { spriteId: 'pov_flood_check', label: 'Ước mực nước ngập', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'gear_n_to_1', label: 'Đi đều số 1', role: 'Cần số' },
      { spriteId: 'foot_gas_light', label: 'Giữ ga ổn định', role: 'Chân phải' },
      { spriteId: 'check_engine_start', label: 'Chết máy: cấm đề!', role: 'Kiểm tra', tone: 'danger' },
    ],
  },
  'h-07': {
    batch: 3,
    lessonId: 'h-07',
    frames: [
      { spriteId: 'check_cargo_cattle', label: 'Phát hiện sớm vật', role: 'Kiểm tra', tone: 'caution' },
      { spriteId: 'foot_brake_firm', label: 'Phanh thẳng hạ tốc', role: 'Chân phải', tone: 'danger' },
      { spriteId: 'mirror_left_check', label: 'Soi gương khi tránh', role: 'Quan sát' },
      { spriteId: 'wheel_left_slight', label: 'Lách nhẹ có khoảng', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'h-08': {
    batch: 3,
    lessonId: 'h-08',
    frames: [
      { spriteId: 'check_tire_bulge', label: 'Phồng: thay ngay', role: 'Kiểm tra', tone: 'danger' },
      { spriteId: 'wheel_straight', label: 'Giữ chặt thẳng lái', role: 'Tay lái', tone: 'danger' },
      { spriteId: 'foot_gas_off', label: 'Nhả ga từ từ', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'signal_hazard', label: 'Tấp lề cảnh báo', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'h-09': {
    batch: 3,
    lessonId: 'h-09',
    frames: [
      { spriteId: 'gear_downshift_low', label: 'Dốc dài: số thấp', role: 'Cần số', tone: 'caution' },
      { spriteId: 'check_brake_mat', label: 'Kiểm kẹt thảm ga', role: 'Kiểm tra', tone: 'danger' },
      { spriteId: 'foot_clutch_down', label: 'Đạp sát côn ngay', role: 'Chân trái', tone: 'danger' },
      { spriteId: 'gear_n', label: 'Đẩy về N + phanh', role: 'Cần số', tone: 'safe' },
    ],
  },
  'h-10': {
    batch: 3,
    lessonId: 'h-10',
    frames: [
      { spriteId: 'check_dash_warning', label: 'Đèn nhiệt báo đỏ', role: 'Kiểm tra', tone: 'danger' },
      { spriteId: 'signal_hazard', label: 'Tấp lề tắt máy', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'check_hood_hot', label: 'Cấm mở nắp nóng!', role: 'Kiểm tra', tone: 'danger' },
      { spriteId: 'check_rest_stop', label: 'Chờ nguội kiểm tra', role: 'Kiểm tra', tone: 'safe' },
    ],
  },
  'h-11': {
    batch: 3,
    lessonId: 'h-11',
    frames: [
      { spriteId: 'signal_hazard', label: 'Bật đèn khẩn cấp', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'top_highway_150m', label: 'Biển sau >= 150 m', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'foot_clutch_brake_hold', label: 'Dừng sát lề phải', role: 'Chân trái' },
      { spriteId: 'check_rest_stop', label: 'Đứng ngoài lan can', role: 'Kiểm tra', tone: 'safe' },
    ],
  },
  'h-12': {
    batch: 3,
    lessonId: 'h-12',
    frames: [
      { spriteId: 'check_dash_warning', label: 'Ngáp/nặng mí mắt', role: 'Kiểm tra', tone: 'caution' },
      { spriteId: 'signal_right', label: 'Rẽ vào trạm nghỉ', role: 'Tay lái' },
      { spriteId: 'hand_handbrake_up', label: 'Đỗ gọn kéo tay', role: 'Cần số', tone: 'safe' },
      { spriteId: 'check_rest_stop', label: 'Chợp mắt 15–20 p', role: 'Kiểm tra', tone: 'safe' },
    ],
  },
};
