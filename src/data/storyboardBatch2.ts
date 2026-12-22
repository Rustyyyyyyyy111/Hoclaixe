import type { StoryboardLessonSpec } from '../types/storyboard';

/**
 * LÔ 2 · Nhóm C (8 bài) + Nhóm D (7 bài) + Nhóm G (6 bài) = 21 bài
 * Canh xe (chai nước, ổ gà, gương phải, leo lề chéo), lái/cua/quay đầu 1–3 đỏ, lùi & ghép xe.
 */
export const STORYBOARD_BATCH_2: Record<string, StoryboardLessonSpec> = {
  // === NHÓM C (8 bài) ===
  'c-01': {
    batch: 2,
    lessonId: 'c-01',
    frames: [
      { spriteId: 'check_seat_posture', label: 'Cố định ghế ngồi', role: 'Kiểm tra' },
      { spriteId: 'check_bottle_calib', label: 'Đặt 3 chai nước', role: 'Kiểm tra' },
      { spriteId: 'pov_straight_lane', label: 'Ngắm mốc chân kính', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'mirror_right_curb', label: 'Đối chiếu gương phải', role: 'Quan sát', tone: 'safe' },
    ],
    note: 'Mốc căn trên taplo/gạt mưa phụ thuộc chiều cao ghế và từng dòng xe (ví dụ Vios).',
  },
  'c-02': {
    batch: 2,
    lessonId: 'c-02',
    frames: [
      { spriteId: 'pov_straight_lane', label: 'Nhìn xa giữa làn', role: 'Quan sát' },
      { spriteId: 'pov_pothole_avoid', label: 'Né ổ gà / cống', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'foot_brake_tap', label: 'Phanh trước gờ', role: 'Chân phải' },
      { spriteId: 'top_speed_bump', label: 'Thẳng lái qua gờ', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'c-03': {
    batch: 2,
    lessonId: 'c-03',
    frames: [
      { spriteId: 'mirror_right_curb', label: 'Đọc đúng gương phải', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'pov_pothole_avoid', label: 'Né hố ga phải', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'pov_curb_diagonal', label: 'Leo lề chéo 30–45°', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'foot_brake_tap', label: 'Xuống lề rà phanh', role: 'Chân phải', tone: 'safe' },
    ],
  },
  'c-04': {
    batch: 2,
    lessonId: 'c-04',
    frames: [
      { spriteId: 'check_bottle_calib', label: 'Đặt cọc mũi xe', role: 'Kiểm tra' },
      { spriteId: 'pov_front_stop_wheels', label: 'Ước vùng khuất đầu', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'mirror_check_3', label: 'Canh đuôi 3 gương', role: 'Quan sát' },
      { spriteId: 'top_following_gap', label: 'Dừng dư khoảng hở', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'c-05': {
    batch: 2,
    lessonId: 'c-05',
    frames: [
      { spriteId: 'foot_gas_off', label: 'Nhả ga từ xa', role: 'Chân phải' },
      { spriteId: 'foot_brake_tap', label: 'Phanh giảm dần', role: 'Chân phải' },
      { spriteId: 'pov_front_stop_wheels', label: 'Thấy rõ 2 bánh', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'foot_clutch_brake_hold', label: 'Dừng sát: đạp côn', role: 'Chân trái' },
    ],
  },
  'c-06': {
    batch: 2,
    lessonId: 'c-06',
    frames: [
      { spriteId: 'gear_n_to_1', label: 'Đi chậm số 1', role: 'Cần số' },
      { spriteId: 'pov_narrow_gap', label: 'Căn thẳng khe hẹp', role: 'Đường đi' },
      { spriteId: 'mirror_right_curb', label: 'Qua gương qua thân', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'top_right_offtrack', label: 'Cua: coi bánh sau', role: 'Đường đi', tone: 'danger' },
    ],
  },
  'c-07': {
    batch: 2,
    lessonId: 'c-07',
    frames: [
      { spriteId: 'foot_brake_tap', label: 'Giảm tốc sớm', role: 'Chân phải' },
      { spriteId: 'pov_narrow_gap', label: 'Nép phải chỗ rộng', role: 'Quan sát' },
      { spriteId: 'top_oncoming_yield', label: 'Xuống dốc nhường lên', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'foot_clutch_bite', label: 'Qua hẳn mới đi', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'c-08': {
    batch: 2,
    lessonId: 'c-08',
    frames: [
      { spriteId: 'mirror_check_3', label: 'Quét đủ 3 gương', role: 'Quan sát' },
      { spriteId: 'shoulder_check_left', label: 'Ngoái vai bên trái', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'shoulder_check_right', label: 'Ngoái vai bên phải', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'wheel_straight', label: 'Trống mới chuyển làn', role: 'Tay lái', tone: 'safe' },
    ],
  },

  // === NHÓM D (7 bài) ===
  'd-01': {
    batch: 2,
    lessonId: 'd-01',
    frames: [
      { spriteId: 'pov_straight_lane', label: 'Nhìn xa cuối đường', role: 'Quan sát' },
      { spriteId: 'wheel_9_3', label: 'Giữ nhẹ 9h–3h', role: 'Tay lái' },
      { spriteId: 'wheel_left_slight', label: 'Chỉnh góc rất nhỏ', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'wheel_straight', label: 'Trả thẳng ngay', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'd-02': {
    batch: 2,
    lessonId: 'd-02',
    frames: [
      { spriteId: 'foot_brake_tap', label: 'Hạ tốc trước cua', role: 'Chân phải' },
      { spriteId: 'wheel_right_slight', label: 'Đẩy–kéo vào cua', role: 'Tay lái' },
      { spriteId: 'wheel_return', label: 'Đỡ trả lái mượt', role: 'Tay lái', tone: 'safe' },
      { spriteId: 'foot_gas_light', label: 'Mớm ga thoát cua', role: 'Chân phải', tone: 'safe' },
    ],
  },
  'd-03': {
    batch: 2,
    lessonId: 'd-03',
    frames: [
      { spriteId: 'signal_right', label: 'Xi nhan phải sớm', role: 'Tay lái' },
      { spriteId: 'mirror_right_curb', label: 'Soi xe máy trong', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'top_right_offtrack', label: 'Vai ngang góc cua', role: 'Đường đi', tone: 'danger' },
      { spriteId: 'wheel_right_full', label: 'Đánh lái phải đều', role: 'Tay lái' },
      { spriteId: 'wheel_return', label: 'Thẳng mới trả lái', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'd-04': {
    batch: 2,
    lessonId: 'd-04',
    frames: [
      { spriteId: 'signal_left', label: 'Xi nhan trái sớm', role: 'Tay lái' },
      { spriteId: 'mirror_left_check', label: 'Soi xe sau vượt', role: 'Quan sát' },
      { spriteId: 'top_left_center', label: 'Ôm qua tâm giao', role: 'Đường đi', tone: 'safe' },
      { spriteId: 'wheel_left_slight', label: 'Rẽ tránh cắt đầu', role: 'Tay lái' },
    ],
  },
  'd-05': {
    batch: 2,
    lessonId: 'd-05',
    frames: [
      { spriteId: 'gear_n_to_1', label: 'Chậm hẳn số 1', role: 'Cần số' },
      { spriteId: 'top_narrow_gate', label: 'Mở rộng góc ngoài', role: 'Đường đi' },
      { spriteId: 'mirror_right_curb', label: 'Canh trụ bên cua', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'pov_narrow_gap', label: 'Song song trả thẳng', role: 'Đường đi', tone: 'safe' },
    ],
  },
  'd-06': {
    batch: 2,
    lessonId: 'd-06',
    frames: [
      { spriteId: 'signal_left', label: 'Kiểm biển cấm quay', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'top_u_turn_1', label: 'Rộng: quay 1 đỏ', role: 'Đường đi', tone: 'safe' },
      { spriteId: 'top_u_turn_k', label: 'Hẹp: 3 đỏ chữ K', role: 'Đường đi' },
      { spriteId: 'gear_to_r', label: 'Dừng hẳn vào R', role: 'Cần số', tone: 'danger' },
      { spriteId: 'foot_clutch_brake_hold', label: 'Đông: nhích côn–phanh', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'pov_blind_spot_school', label: 'Khuất: đi tiếp!', role: 'Quan sát', tone: 'danger' },
    ],
  },
  'd-07': {
    batch: 2,
    lessonId: 'd-07',
    frames: [
      { spriteId: 'foot_brake_firm', label: 'Phanh thẳng ưu tiên', role: 'Chân phải', tone: 'danger' },
      { spriteId: 'wheel_straight', label: 'Không giật lái mù', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'mirror_left_check', label: 'Soi gương khi lách', role: 'Quan sát' },
      { spriteId: 'foot_clutch_down', label: 'Sát dừng: đạp côn', role: 'Chân trái', tone: 'safe' },
    ],
  },

  // === NHÓM G (6 bài) ===
  'g-01': {
    batch: 2,
    lessonId: 'g-01',
    frames: [
      { spriteId: 'foot_clutch_brake_hold', label: 'Dừng hẳn xe', role: 'Chân trái' },
      { spriteId: 'gear_to_r', label: 'Cài số lùi R', role: 'Cần số', tone: 'danger' },
      { spriteId: 'mirror_check_3', label: 'Quét đủ 3 gương', role: 'Quan sát' },
      { spriteId: 'shoulder_check_right', label: 'Ngoái đầu nhìn sau', role: 'Quan sát', tone: 'caution' },
      { spriteId: 'foot_clutch_bite', label: 'Nhả côn thật chậm', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'g-02': {
    batch: 2,
    lessonId: 'g-02',
    frames: [
      { spriteId: 'gear_to_r', label: 'Dừng hẳn vào R', role: 'Cần số', tone: 'danger' },
      { spriteId: 'top_reverse_straight', label: 'Lùi thẳng chậm đều', role: 'Đường đi' },
      { spriteId: 'wheel_left_slight', label: 'Lệch nào chỉnh đó', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'wheel_straight', label: 'Thẳng xe trả ngay', role: 'Tay lái', tone: 'safe' },
    ],
  },
  'g-03': {
    batch: 2,
    lessonId: 'g-03',
    frames: [
      { spriteId: 'top_narrow_gate', label: 'Mở rộng trước cổng', role: 'Đường đi' },
      { spriteId: 'gear_to_r', label: 'Vào số R chậm', role: 'Cần số', tone: 'danger' },
      { spriteId: 'top_reverse_curve', label: 'Canh đầu xe văng', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'mirror_check_3', label: 'Nhìn gương 2 bên', role: 'Quan sát', tone: 'safe' },
    ],
  },
  'g-04': {
    batch: 2,
    lessonId: 'g-04',
    frames: [
      { spriteId: 'signal_right', label: 'Bật xi nhan', role: 'Tay lái' },
      { spriteId: 'top_park_perp', label: 'Mở góc thoáng ô', role: 'Đường đi' },
      { spriteId: 'gear_to_r', label: 'Dừng hẳn vào R', role: 'Cần số', tone: 'danger' },
      { spriteId: 'mirror_check_3', label: 'Canh đều 2 vạch', role: 'Quan sát' },
      { spriteId: 'hand_handbrake_up', label: 'Về N + phanh tay', role: 'Cần số', tone: 'safe' },
    ],
  },
  'g-05': {
    batch: 2,
    lessonId: 'g-05',
    frames: [
      { spriteId: 'top_park_parallel', label: 'Song song xe trước', role: 'Đường đi' },
      { spriteId: 'gear_to_r', label: 'Lùi nghiêng 45°', role: 'Cần số', tone: 'danger' },
      { spriteId: 'wheel_left_full', label: 'Hết lái trái vào', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'mirror_right_curb', label: 'Soi lề gương phải', role: 'Quan sát' },
      { spriteId: 'hand_handbrake_up', label: 'Thẳng xe kéo tay', role: 'Cần số', tone: 'safe' },
    ],
  },
  'g-06': {
    batch: 2,
    lessonId: 'g-06',
    frames: [
      { spriteId: 'top_park_slope_up', label: 'Lên: đánh ra ngoài', role: 'Đường đi', tone: 'safe' },
      { spriteId: 'top_park_slope_down', label: 'Xuống: đánh vào lề', role: 'Đường đi', tone: 'caution' },
      { spriteId: 'gear_n_to_1', label: 'Cài số 1 / R', role: 'Cần số' },
      { spriteId: 'hand_handbrake_up', label: 'Kéo chặt phanh tay', role: 'Cần số', tone: 'safe' },
    ],
  },
};
