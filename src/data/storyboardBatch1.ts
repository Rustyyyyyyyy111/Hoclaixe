import type { StoryboardLessonSpec } from '../types/storyboard';

/**
 * LÔ 1 · Nhóm A (7 bài) + Nhóm B (10 bài) = 17 bài
 * Tập trung tách bạch rõ thao tác: Chân trái/Côn (3 pedal) · Chân phải/Ga-Phanh · Tay phải/Cần số chữ H · Vô lăng.
 */
export const STORYBOARD_BATCH_1: Record<string, StoryboardLessonSpec> = {
  // === NHÓM A (7 bài) ===
  'a-01': {
    batch: 1,
    lessonId: 'a-01',
    frames: [
      { spriteId: 'check_walkaround', label: 'Đi vòng 6 điểm', role: 'Kiểm tra' },
      { spriteId: 'check_tire_bulge', label: 'Soi lốp quanh xe', role: 'Kiểm tra', tone: 'caution' },
      { spriteId: 'lights_low_fog', label: 'Thử đèn chiếu', role: 'Tay lái' },
      { spriteId: 'mirror_check_3', label: 'Lau sạch 3 gương', role: 'Quan sát', tone: 'safe' },
    ],
  },
  'a-02': {
    batch: 1,
    lessonId: 'a-02',
    frames: [
      { spriteId: 'check_seat_posture', label: 'Kéo ghế vừa chân', role: 'Kiểm tra' },
      { spriteId: 'foot_clutch_down', label: 'Đạp hết sát sàn', role: 'Chân trái' },
      { spriteId: 'wheel_9_3', label: 'Cổ tay chạm 12h', role: 'Tay lái' },
      { spriteId: 'pov_straight_lane', label: 'Tầm nhìn thoáng', role: 'Quan sát', tone: 'safe' },
    ],
  },
  'a-03': {
    batch: 1,
    lessonId: 'a-03',
    frames: [
      { spriteId: 'mirror_left_check', label: 'Chỉnh gương trái', role: 'Quan sát' },
      { spriteId: 'mirror_right_curb', label: 'Chỉnh gương phải', role: 'Quan sát' },
      { spriteId: 'mirror_check_3', label: 'Trọn kính hậu', role: 'Quan sát' },
      { spriteId: 'shoulder_check_left', label: 'Nhớ kiểm điểm mù', role: 'Quan sát', tone: 'caution' },
    ],
  },
  'a-04': {
    batch: 1,
    lessonId: 'a-04',
    frames: [
      { spriteId: 'wheel_9_3', label: 'Cầm chuẩn 9h–3h', role: 'Tay lái', tone: 'safe' },
      { spriteId: 'wheel_straight', label: 'Nhận vạch thẳng', role: 'Tay lái' },
      { spriteId: 'wheel_left_slight', label: 'Kéo đẩy qua trái', role: 'Tay lái' },
      { spriteId: 'wheel_right_slight', label: 'Kéo đẩy qua phải', role: 'Tay lái' },
    ],
  },
  'a-05': {
    batch: 1,
    lessonId: 'a-05',
    frames: [
      { spriteId: 'foot_clutch_down', label: 'Trái: chỉ Côn', role: 'Chân trái' },
      { spriteId: 'foot_rest_deadpedal', label: 'Rảnh: cất chân', role: 'Chân trái', tone: 'safe' },
      { spriteId: 'foot_brake_tap', label: 'Phải: bàn Phanh', role: 'Chân phải', tone: 'danger' },
      { spriteId: 'foot_gas_light', label: 'Phải: xoay sang Ga', role: 'Chân phải', tone: 'caution' },
    ],
  },
  'a-06': {
    batch: 1,
    lessonId: 'a-06',
    frames: [
      { spriteId: 'foot_clutch_down', label: 'Đạp sát côn', role: 'Chân trái' },
      { spriteId: 'gear_n', label: 'Về mo N trước', role: 'Cần số' },
      { spriteId: 'gear_n_to_1', label: 'Lắc trái lên 1', role: 'Cần số' },
      { spriteId: 'gear_to_r', label: 'Dừng hẳn vào R', role: 'Cần số', tone: 'danger' },
    ],
  },
  'a-07': {
    batch: 1,
    lessonId: 'a-07',
    frames: [
      { spriteId: 'signal_left', label: 'Gạt xi nhan', role: 'Tay lái' },
      { spriteId: 'lights_low_fog', label: 'Bật đèn cốt', role: 'Tay lái' },
      { spriteId: 'signal_hazard', label: 'Nút cảnh báo', role: 'Tay lái', tone: 'caution' },
      { spriteId: 'check_dash_warning', label: 'Đèn đỏ: dừng', role: 'Kiểm tra', tone: 'danger' },
    ],
  },

  // === NHÓM B (10 bài) ===
  'b-01': {
    batch: 1,
    lessonId: 'b-01',
    frames: [
      { spriteId: 'foot_clutch_down', label: 'Đạp dứt sát sàn', role: 'Chân trái' },
      { spriteId: 'foot_clutch_bite', label: 'Tới vùng bám', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'foot_clutch_release', label: 'Nhả êm hết', role: 'Chân trái', tone: 'safe' },
      { spriteId: 'foot_rest_deadpedal', label: 'Cất bàn nghỉ', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'b-02': {
    batch: 1,
    lessonId: 'b-02',
    frames: [
      { spriteId: 'foot_clutch_down', label: 'Đạp hết côn', role: 'Chân trái' },
      { spriteId: 'gear_n_to_1', label: 'Vào số 1', role: 'Cần số' },
      { spriteId: 'foot_clutch_bite', label: 'Giữ điểm bắt', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'foot_gas_light', label: 'Mớm ga nhẹ', role: 'Chân phải', tone: 'safe' },
      { spriteId: 'foot_clutch_release', label: 'Nhả êm hẳn', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'b-03': {
    batch: 1,
    lessonId: 'b-03',
    frames: [
      { spriteId: 'foot_clutch_brake_hold', label: 'Giữ côn + phanh', role: 'Chân trái' },
      { spriteId: 'gear_n_to_1', label: 'Đẩy N -> 1', role: 'Cần số' },
      { spriteId: 'hand_handbrake_down', label: 'Hạ phanh tay', role: 'Cần số' },
      { spriteId: 'foot_clutch_bite', label: 'Nhả tới rung nhẹ', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'foot_gas_light', label: 'Mớm ga lăn bánh', role: 'Chân phải', tone: 'safe' },
      { spriteId: 'foot_rest_deadpedal', label: 'Cất chân trái', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'b-04': {
    batch: 1,
    lessonId: 'b-04',
    frames: [
      { spriteId: 'foot_clutch_bite', label: 'Bằng: chỉ côn', role: 'Chân trái' },
      { spriteId: 'foot_gas_light', label: 'Dốc: thêm ga', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'foot_gas_press', label: 'Nhập làn: ga mạnh', role: 'Chân phải', tone: 'safe' },
      { spriteId: 'foot_clutch_release', label: 'Lăn xong: nhả hết', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'b-05': {
    batch: 1,
    lessonId: 'b-05',
    frames: [
      { spriteId: 'foot_clutch_brake_hold', label: 'Côn + phanh ngay', role: 'Chân trái', tone: 'danger' },
      { spriteId: 'gear_n', label: 'Đẩy về mo N', role: 'Cần số', tone: 'caution' },
      { spriteId: 'check_engine_start', label: 'Đề lại máy', role: 'Kiểm tra' },
      { spriteId: 'gear_n_to_1', label: 'Vào lại số 1', role: 'Cần số', tone: 'safe' },
    ],
  },
  'b-06': {
    batch: 1,
    lessonId: 'b-06',
    frames: [
      { spriteId: 'foot_gas_off', label: 'Nhấc chân ga', role: 'Chân phải' },
      { spriteId: 'foot_clutch_down', label: 'Đạp hết côn', role: 'Chân trái' },
      { spriteId: 'gear_1_to_2', label: 'Kéo 1 -> 2', role: 'Cần số' },
      { spriteId: 'gear_2_to_3', label: 'Lên 2 -> 3', role: 'Cần số' },
      { spriteId: 'foot_clutch_release', label: 'Nhả côn mượt', role: 'Chân trái', tone: 'safe' },
      { spriteId: 'foot_rest_deadpedal', label: 'Cất chân nghỉ', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'b-07': {
    batch: 1,
    lessonId: 'b-07',
    frames: [
      { spriteId: 'foot_to_brake', label: 'Chuyển sang phanh', role: 'Chân phải' },
      { spriteId: 'foot_clutch_down', label: 'Đạp hết côn', role: 'Chân trái' },
      { spriteId: 'gear_downshift_low', label: 'Về số thấp', role: 'Cần số', tone: 'caution' },
      { spriteId: 'foot_clutch_release', label: 'Nhả côn giữ đà', role: 'Chân trái', tone: 'safe' },
    ],
  },
  'b-08': {
    batch: 1,
    lessonId: 'b-08',
    frames: [
      { spriteId: 'foot_gas_off', label: 'Nhả hẳn ga', role: 'Chân phải' },
      { spriteId: 'foot_brake_tap', label: 'Phanh êm trước', role: 'Chân phải', tone: 'caution' },
      { spriteId: 'foot_clutch_down', label: 'Sát dừng: đạp côn', role: 'Chân trái' },
      { spriteId: 'gear_n', label: 'Về N chờ lâu', role: 'Cần số' },
      { spriteId: 'hand_handbrake_up', label: 'Kéo phanh tay', role: 'Cần số', tone: 'safe' },
    ],
  },
  'b-09': {
    batch: 1,
    lessonId: 'b-09',
    frames: [
      { spriteId: 'gear_n_to_1', label: 'Giữ số 1 bò', role: 'Cần số' },
      { spriteId: 'foot_clutch_bite', label: 'Nhả nhẹ lăn chậm', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'pov_front_stop_wheels', label: 'Thấy 2 bánh trước', role: 'Quan sát', tone: 'safe' },
      { spriteId: 'foot_clutch_brake_hold', label: 'Côn + phanh dừng', role: 'Chân trái' },
    ],
  },
  'b-10': {
    batch: 1,
    lessonId: 'b-10',
    frames: [
      { spriteId: 'pov_hill_tailgate', label: 'Bị bám sát đuôi', role: 'Quan sát', tone: 'danger' },
      { spriteId: 'hand_handbrake_up', label: 'Kéo chặt phanh tay', role: 'Cần số', tone: 'caution' },
      { spriteId: 'foot_clutch_bite', label: 'Tìm điểm bắt', role: 'Chân trái', tone: 'caution' },
      { spriteId: 'foot_gas_light', label: 'Mớm ga giữ dốc', role: 'Chân phải' },
      { spriteId: 'hand_handbrake_down', label: 'Hạ tay đi lên', role: 'Cần số', tone: 'safe' },
      { spriteId: 'gear_downshift_low', label: 'Xuống hầm số 1–2', role: 'Cần số', tone: 'safe' },
    ],
  },
};
