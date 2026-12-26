/**
 * THÔNG SỐ HÌNH HỌC THỰC TẾ — TOYOTA VIOS 2014–2018 (THỊ TRƯỜNG VIỆT NAM)
 * Đã kiểm chứng từ tài liệu kỹ thuật Toyota Việt Nam:
 *  - Bản 2014–2017 (trước nâng cấp giữa vòng đời):
 *      4.410 × 1.700 × 1.475 mm | Trục cơ sở 2.550 mm | Vệt bánh trước/sau 1.470 / 1.460 mm
 *      Khoảng sáng gầm 145 mm | Bán kính quay tối thiểu 5,1 m | Khối lượng bản thân ~1.068–1.110 kg
 *  - Bản nâng cấp cuối 2018 (từ 08/2018):
 *      4.425 × 1.730 × 1.475 mm | Trục cơ sở 2.550 mm | Vệt bánh trước/sau 1.475 / 1.460 mm
 *      Khoảng sáng gầm 133 mm | Bán kính quay tối thiểu 5,1 m
 *
 * Dùng CHUNG cho cả công cụ tương tác SVG trên Web lẫn bộ vẽ PDFKit trong PDF —
 * bảo đảm mọi tỷ lệ, đường chiếu bánh xe và điểm mù thống nhất 100%.
 */

export type ViosVariantId = 'vios-2014-2017' | 'vios-2018';

export interface ViosDimensions {
  id: ViosVariantId;
  label: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  wheelbaseMm: number;
  frontTrackMm: number;
  rearTrackMm: number;
  groundClearanceMm: number;
  minTurningRadiusM: number;
  /** Phần đầu nhô ra phía trước tâm trục bánh trước (ước tính hình học cân đối) */
  frontOverhangMm: number;
  /** Phần đuôi nhô ra phía sau tâm trục bánh sau */
  rearOverhangMm: number;
  /** Bề rộng phủ bì tính cả 2 gương chiếu hậu (ước tính thực tế sedan hạng B) */
  widthWithMirrorsMm: number;
  /** Bề ngang lốp ước lượng (lốp 185/60R15) */
  tireWidthMm: number;
  /** Khoảng cách ngang từ tâm xe tới tâm ghế lái (bên trái) */
  driverLateralOffsetMm: number;
}

export const VIOS_SPECS: Record<ViosVariantId, ViosDimensions> = {
  'vios-2014-2017': {
    id: 'vios-2014-2017',
    label: 'Toyota Vios 2014–2017 (1.5E MT)',
    lengthMm: 4410,
    widthMm: 1700,
    heightMm: 1475,
    wheelbaseMm: 2550,
    frontTrackMm: 1470,
    rearTrackMm: 1460,
    groundClearanceMm: 145,
    minTurningRadiusM: 5.1,
    frontOverhangMm: 880,
    rearOverhangMm: 980,
    widthWithMirrorsMm: 1960,
    tireWidthMm: 185,
    driverLateralOffsetMm: 350,
  },
  'vios-2018': {
    id: 'vios-2018',
    label: 'Toyota Vios 2018 (bản nâng cấp)',
    lengthMm: 4425,
    widthMm: 1730,
    heightMm: 1475,
    wheelbaseMm: 2550,
    frontTrackMm: 1475,
    rearTrackMm: 1460,
    groundClearanceMm: 133,
    minTurningRadiusM: 5.1,
    frontOverhangMm: 885,
    rearOverhangMm: 990,
    widthWithMirrorsMm: 1990,
    tireWidthMm: 185,
    driverLateralOffsetMm: 355,
  },
};

export interface DriverCalibrationParams {
  variant: ViosVariantId;
  /** Chiều cao người lái (cm), tham chiếu mặc định 176 cm (1,75–1,78 m) */
  driverHeightCm: number;
  /** Độ nâng/hạ ghế (-3 cm thấp hơn mức chuẩn .. +5 cm cao hơn) */
  seatHeightDeltaCm: number;
  /** Độ tiến/lùi ghế (-6 cm tiến gần vô lăng .. +6 cm lùi xa) */
  seatForeAftCm: number;
  /** Khoảng hở ngang mong muốn từ mặt ngoài lốp tới mép lề / vạch (cm) */
  targetClearanceCm: number;
}

export const DEFAULT_VIOS_CALIBRATION: DriverCalibrationParams = {
  variant: 'vios-2014-2017',
  driverHeightCm: 176,
  seatHeightDeltaCm: 0,
  seatForeAftCm: 0,
  targetClearanceCm: 30,
};

export interface ViosCalibrationResult {
  spec: ViosDimensions;
  /** Chiều cao mắt ước tính so với mặt đường (mm) */
  eyeHeightMm: number;
  /** Điểm mù ngay trước cản trước tính theo hình học tia mắt qua mép capo (m) */
  frontBlindSpotM: number;
  /** Điểm khuất tối thiểu nhìn qua đáy kính chắn gió trước mũi xe (m) */
  hoodBlindFromFrontM: number;
  /** Khoảng cách từ tâm vô lăng / mắt tới mép ngoài lốp trái (mm) */
  eyeToLeftTireOuterMm: number;
  /** Khoảng cách từ mắt tới mép ngoài lốp phải (mm) */
  eyeToRightTireOuterMm: number;
  /** Vị trí chiếu ngang tương đối của bánh trái trên bề rộng kính chắn gió (0 = mép trái, 1 = mép phải) */
  leftWheelWindshieldRatio: number;
  /** Vị trí chiếu ngang tương đối của bánh phải trên bề rộng kính chắn gió (0 = mép trái, 1 = mép phải) */
  rightWheelWindshieldRatio: number;
  /** Độ cắt cua trong ước tính của bánh sau so với vệt bánh trước ở góc lái trung bình (cm) */
  offtrackTurnCm: { mild: number; sharp90: number; fullLock: number };
  /** Ghi chú nhắc kiểm chứng thực tế */
  calibrationReminder: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Tính toán hình học điểm ngắm & điểm mù tham chiếu cho người lái ngồi ghế trái Toyota Vios.
 * Lưu ý: đây là mô hình hình học tham chiếu ban đầu — khi ra sân tập luôn phải đo lại bằng chai nước/cọc mềm.
 */
export function computeViosCalibration(params: DriverCalibrationParams): ViosCalibrationResult {
  const spec = VIOS_SPECS[params.variant];

  // Tỷ lệ chiều cao mắt khi ngồi (~0.45 * chiều cao đứng + độ cao đệm ghế Vios ~465 mm)
  const seatedEyeAboveCushion = params.driverHeightCm * 10 * 0.43;
  const cushionHeightMm = 470 + params.seatHeightDeltaCm * 10;
  const eyeHeightMm = Math.round(cushionHeightMm + seatedEyeAboveCushion); // ~1.227 mm ở người 1,76 m

  // Khoảng cách từ mắt đến cản trước: phụ thuộc vị trí ghế tiến/lùi
  const eyeToFrontBumperMm = 2120 + params.seatForeAftCm * 10;
  // Mép cao nhất của capo trước mặt mắt người lái (~865 mm trên mặt đường, cách mắt ~1.280 mm)
  const hoodEdgeHeightMm = 865;
  const eyeToHoodEdgeMm = Math.max(900, 1280 + params.seatForeAftCm * 10);

  // Tia thẳng từ mắt qua mép capo chạm mặt đường:
  // d_ground = eyeToHoodEdge * eyeHeight / (eyeHeight - hoodEdgeHeight)
  const deltaH = Math.max(180, eyeHeightMm - hoodEdgeHeightMm);
  const sightGroundFromEyeMm = (eyeToHoodEdgeMm * eyeHeightMm) / deltaH;
  const frontBlindSpotM = Number(
    clamp((sightGroundFromEyeMm - eyeToFrontBumperMm) / 1000, 1.3, 4.4).toFixed(2),
  );
  const hoodBlindFromFrontM = frontBlindSpotM;

  // Khoảng cách ngang từ mắt tới mép ngoài 2 bánh trước
  const halfTrack = spec.frontTrackMm / 2;
  const halfTire = spec.tireWidthMm / 2;
  const eyeToLeftTireOuterMm = Math.round(halfTrack + halfTire - spec.driverLateralOffsetMm);
  const eyeToRightTireOuterMm = Math.round(halfTrack + halfTire + spec.driverLateralOffsetMm);

  // Hình chiếu góc nhìn tại khoảng cách tham chiếu ~5,0 m trước mũi xe (cho cảm nhận thực tế khi đi thẳng)
  // Với người cao 1,76 m ngồi ghế trái lệch ~350 mm, bánh trái chiếu gần góc trái kính lái (~0.18–0.22),
  // bánh phải chiếu gần vùng giữa-phải táp-lô (~0.62–0.68).
  const seatShiftFactor = params.seatForeAftCm * 0.004;
  const heightFactor = (params.driverHeightCm - 176 + params.seatHeightDeltaCm * 1.6) * 0.0018;
  const clearanceFactor = (params.targetClearanceCm - 30) * 0.0015;

  const leftWheelWindshieldRatio = Number(
    clamp(0.20 + seatShiftFactor - heightFactor - clearanceFactor, 0.11, 0.30).toFixed(3),
  );
  const rightWheelWindshieldRatio = Number(
    clamp(0.65 - seatShiftFactor * 0.8 + heightFactor * 0.5 + clearanceFactor, 0.52, 0.78).toFixed(3),
  );

  // Độ cắt cua trong bánh sau = R - sqrt(R^2 - L^2), với L = trục cơ sở 2.550 mm
  const L = spec.wheelbaseMm / 1000;
  const calcOfftrackCm = (R: number) => Math.round((R - Math.sqrt(Math.max(0.1, R * R - L * L))) * 100);

  const offtrackTurnCm = {
    mild: calcOfftrackCm(15), // Cua nhẹ R ~15 m → ~22 cm
    sharp90: calcOfftrackCm(7.5), // Cua 90° phố R ~7,5 m → ~45 cm
    fullLock: calcOfftrackCm(spec.minTurningRadiusM), // Đánh hết lái R = 5,1 m → ~68 cm
  };

  let calibrationReminder =
    'Ở chiều cao 1,75–1,78 m, mốc tham chiếu khá ổn định nhưng vẫn lệch vài cm theo độ ngả lưng. Hãy đặt 2 chai nước rỗng ngoài sân tập để chốt đúng điểm riêng của bạn.';
  if (params.driverHeightCm < 166) {
    calibrationReminder =
      'Bạn ngồi thấp hơn mức tham chiếu nên vùng khuất trước đầu xe dài hơn khoảng 0,4–0,8 m. Nên nâng ghế vừa tầm đạp côn và tập dừng bằng mốc chai nước trước khi ra phố.';
  } else if (params.driverHeightCm > 183) {
    calibrationReminder =
      'Bạn ngồi cao hơn mức tham chiếu nên thấy mép capo rõ hơn, nhưng điểm cắt qua cần gạt mưa sẽ dịch nhẹ về giữa kính. Nhớ kiểm tra lại tư thế tựa đầu và khoảng trống trần xe.';
  }

  return {
    spec,
    eyeHeightMm,
    frontBlindSpotM,
    hoodBlindFromFrontM,
    eyeToLeftTireOuterMm,
    eyeToRightTireOuterMm,
    leftWheelWindshieldRatio,
    rightWheelWindshieldRatio,
    offtrackTurnCm,
    calibrationReminder,
  };
}
