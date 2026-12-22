/**
 * HỆ TỌA ĐỘ HÌNH HỌC CHUẨN DUY NHẤT CHO GÓC NHÌN GHẾ LÁI (POV) — SEDAN TAY LÁI TRÁI VIỆT NAM
 * Tham chiếu trực tiếp cấu trúc cabin thực tế (Toyota Vios):
 *  - Kính chắn gió là hình THANG trung tâm, rộng hơn ở chân kính.
 *  - Hai trụ A vát NGHIÊNG chéo ra ngoài, tách bạch kính lái ở giữa và 2 kính cửa bên trái/phải.
 *  - Gương chiếu hậu NGOÀI trái/phải nằm 100% BÊN NGOÀI hai trụ A (trong vùng kính cửa bên),
 *    gắn bằng chân gương (mirror sail/stalk) vào góc dưới trụ A / cửa trước — KHÔNG BAO GIỜ nằm trong kính lái!
 *  - Gương chiếu hậu TRONG XE nhỏ, treo giữa mép trên trần (tách biệt hẳn với 2 gương ngoài).
 *  - Vô lăng tròn 3 chấu ở góc dưới bên TRÁI (tỷ lệ thật, không bẹt elip ở mọi tỷ lệ khung).
 *  - Bệ trung tâm & CẦN SỐ SÀN (chụp da + cần kim loại + tay nắm tròn) ở vùng dưới TRUNG TÂM.
 *
 * Dùng CHUNG cho cả Pure SVG (web sprite + Split-view) lẫn PDFKit (Storyboard PDF + Split-view PDF).
 */

export type Pt = [number, number];

export interface MirrorBox {
  /** Chân gương / đế tam giác gắn sát mép ngoài trụ A */
  sailPoly: Pt[];
  /** Tay gương nối liền từ chân gương ra vỏ gương */
  stalkPoly: Pt[];
  /** Vỏ gương khí động học (6 điểm bo cong vát ra phía ngoài xe) */
  housingPoly: Pt[];
  /** Mặt kính gương phản chiếu (quay về mắt người lái) */
  glassPoly: Pt[];
  /** Vùng đường chân trời bên trong mặt kính */
  glassHorizonY: number;
  /** Mảng phản chiếu hông xe mình (bên PHẢI gương trái, bên TRÁI gương phải — đúng quang học!) */
  egoFlankPoly: Pt[];
  /** Bounding box phần mặt kính (dùng khi vẽ nội dung phụ như xe sau) */
  glassRect: { x: number; y: number; w: number; h: number };
}

export interface PovLayout {
  x: number;
  y: number;
  w: number;
  h: number;
  horizonY: number;
  vpX: number;
  /** Mép trên táp-lô tại trung tâm kính lái */
  dashCenterY: number;
  /** Mép trên táp-lô hai góc trụ A */
  dashSideY: number;
  /** Phối cảnh mặt đường trong khung kính lái */
  roadSurface: Pt[];
  centerLineTop: Pt;
  centerLineBot: Pt;
  leftLaneTop: Pt;
  leftLaneBot: Pt;
  rightLaneTop: Pt;
  rightLaneBot: Pt;
  /** Kính chắn gió trung tâm (hình thang) */
  windshieldPoly: Pt[];
  /** Hai trụ A vát chéo ra ngoài */
  leftAPillar: Pt[];
  rightAPillar: Pt[];
  /** Dải trần + 2 tấm che nắng */
  roofPoly: Pt[];
  leftVisor: Pt[];
  rightVisor: Pt[];
  /** Gương chiếu hậu TRONG XE (treo trần giữa, khác hoàn toàn 2 gương ngoài) */
  interiorMirrorStem: Pt[];
  interiorMirrorHousing: { x: number; y: number; w: number; h: number; r: number };
  interiorMirrorGlass: { x: number; y: number; w: number; h: number; r: number };
  /** Hai gương chiếu hậu NGOÀI (tính bằng 2 hàm độc lập, 100% ngoài kính chắn gió) */
  leftMirror: MirrorBox;
  rightMirror: MirrorBox;
  /** Hai bệ cửa dưới kính bên (gắn liền không gian dưới 2 gương ngoài) */
  leftDoorPanel: Pt[];
  rightDoorPanel: Pt[];
  /** Mép nắp capo thấp + 2 cần gạt mưa mảnh */
  hoodLip: Pt[];
  wiperLeft: [Pt, Pt];
  wiperRight: [Pt, Pt];
  /** Mặt táp-lô thấp + viền nhấn ngang */
  dashPoly: Pt[];
  dashTopEdge: Pt[];
  /** Hốc đồng hồ sau vô lăng */
  clusterPoly: Pt[];
  gaugeLeft: { cx: number; cy: number; r: number };
  gaugeRight: { cx: number; cy: number; r: number };
  /** Màn hình giải trí nhỏ & cụm điều hòa trung tâm */
  infotainmentRect: { x: number; y: number; w: number; h: number; r: number };
  consolePoly: Pt[];
  acVentRect: { x: number; y: number; w: number; h: number; r: number };
  acKnobXs: [number, number, number];
  acKnobY: number;
  acKnobR: number;
  /** Cần số sàn (nổi bật ở bệ trung tâm dưới — chụp da + cần thép + nắm tròn) */
  shifterBootPoly: Pt[];
  shifterBasePoly: Pt[];
  shifterShaft: [Pt, Pt];
  shifterKnob: { cx: number; cy: number; r: number };
  /** Vô lăng tròn 3 chấu ở góc dưới bên TRÁI (bán kính đồng đều không méo elip) */
  wheel: { cx: number; cy: number; r: number; hubR: number; rimW: number; colW: number };
}

/** Tính hình học gương chiếu hậu NGOÀI TRÁI — hàm ĐỘC LẬP, tuyệt đối không lật mirror */
function buildLeftExteriorMirror(x: number, y: number, w: number, h: number): MirrorBox {
  const px = (u: number) => x + w * u;
  const py = (v: number) => y + h * v;

  // Đế tam giác (mirror sail) bám chắc vào mép ngoài góc dưới trụ A trái (u = 0.125..0.155)
  const sailPoly: Pt[] = [
    [px(0.126), py(0.515)],
    [px(0.152), py(0.49)],
    [px(0.144), py(0.64)],
    [px(0.118), py(0.64)],
  ];
  // Tay gương nối ngang từ đế trụ A ra cạnh TRONG (phải) của vỏ gương trái
  const stalkPoly: Pt[] = [
    [px(0.112), py(0.528)],
    [px(0.132), py(0.522)],
    [px(0.132), py(0.588)],
    [px(0.106), py(0.578)],
  ];
  // Vỏ gương khí động học nằm 100% BÊN TRÁI trụ A (u = 0.004..0.124), thon dần ra mép ngoài x=0
  const housingPoly: Pt[] = [
    [px(0.012), py(0.448)],
    [px(0.068), py(0.428)],
    [px(0.116), py(0.432)],
    [px(0.124), py(0.512)],
    [px(0.116), py(0.566)],
    [px(0.022), py(0.562)],
    [px(0.004), py(0.522)],
    [px(0.004), py(0.478)],
  ];
  // Mặt gương quay về phía mắt người lái
  const glassPoly: Pt[] = [
    [px(0.018), py(0.464)],
    [px(0.068), py(0.446)],
    [px(0.111), py(0.450)],
    [px(0.115), py(0.512)],
    [px(0.108), py(0.550)],
    [px(0.026), py(0.548)],
    [px(0.012), py(0.516)],
  ];
  const gx = px(0.012);
  const gy = py(0.446);
  const gw = px(0.115) - gx;
  const gh = py(0.550) - gy;

  // Mép hông xe mình nằm bên PHẢI mặt gương trái (đúng quang học thực tế!)
  const egoFlankPoly: Pt[] = [
    [px(0.092), py(0.494)],
    [px(0.114), py(0.482)],
    [px(0.108), py(0.550)],
    [px(0.086), py(0.549)],
  ];

  return {
    sailPoly,
    stalkPoly,
    housingPoly,
    glassPoly,
    glassHorizonY: py(0.502),
    egoFlankPoly,
    glassRect: { x: gx, y: gy, w: gw, h: gh },
  };
}

/** Tính hình học gương chiếu hậu NGOÀI PHẢI — hàm ĐỘC LẬP, tuyệt đối không lật mirror */
function buildRightExteriorMirror(x: number, y: number, w: number, h: number): MirrorBox {
  const px = (u: number) => x + w * u;
  const py = (v: number) => y + h * v;

  // Đế tam giác (mirror sail) bám chắc vào mép ngoài góc dưới trụ A phải (u = 0.845..0.875)
  const sailPoly: Pt[] = [
    [px(0.874), py(0.515)],
    [px(0.848), py(0.49)],
    [px(0.856), py(0.64)],
    [px(0.882), py(0.64)],
  ];
  // Tay gương nối ngang từ đế trụ A ra cạnh TRONG (trái) của vỏ gương phải
  const stalkPoly: Pt[] = [
    [px(0.888), py(0.528)],
    [px(0.868), py(0.522)],
    [px(0.868), py(0.588)],
    [px(0.894), py(0.578)],
  ];
  // Vỏ gương khí động học nằm 100% BÊN PHẢI trụ A (u = 0.876..0.996), thon dần ra mép ngoài x=w
  const housingPoly: Pt[] = [
    [px(0.988), py(0.448)],
    [px(0.932), py(0.428)],
    [px(0.884), py(0.432)],
    [px(0.876), py(0.512)],
    [px(0.884), py(0.566)],
    [px(0.978), py(0.562)],
    [px(0.996), py(0.522)],
    [px(0.996), py(0.478)],
  ];
  // Mặt gương quay về phía mắt người lái
  const glassPoly: Pt[] = [
    [px(0.982), py(0.464)],
    [px(0.932), py(0.446)],
    [px(0.889), py(0.450)],
    [px(0.885), py(0.512)],
    [px(0.892), py(0.550)],
    [px(0.974), py(0.548)],
    [px(0.988), py(0.516)],
  ];
  const gx = px(0.885);
  const gy = py(0.446);
  const gw = px(0.988) - gx;
  const gh = py(0.550) - gy;

  // Mép hông xe mình nằm bên TRÁI mặt gương phải (đúng quang học thực tế!)
  const egoFlankPoly: Pt[] = [
    [px(0.908), py(0.494)],
    [px(0.886), py(0.482)],
    [px(0.892), py(0.550)],
    [px(0.914), py(0.549)],
  ];

  return {
    sailPoly,
    stalkPoly,
    housingPoly,
    glassPoly,
    glassHorizonY: py(0.502),
    egoFlankPoly,
    glassRect: { x: gx, y: gy, w: gw, h: gh },
  };
}

/**
 * Tính toàn bộ hình học cabin POV chuẩn sedan cho BẤT KỲ khung chữ nhật (x, y, w, h) nào.
 * Đảm bảo nhất quán 100% giữa:
 *  - Storyboard SVG (160×120)
 *  - Web Split-view (340×246)
 *  - PDF Storyboard (~76×55)
 *  - PDF Split-view (246×122)
 */
export function computePovLayout(
  x: number,
  y: number,
  w: number,
  h: number,
  horizonRatio = 0.36,
): PovLayout {
  const px = (u: number) => x + w * u;
  const py = (v: number) => y + h * v;

  const horizonY = py(horizonRatio);
  const vpX = px(0.5);
  const dashCenterY = py(0.675);
  const dashSideY = py(0.70);

  // Vòng tròn vô lăng KHÔNG méo elip ở mọi tỷ lệ khung hình
  const wheelR = Math.min(w * 0.095, h * 0.142);
  const wheelCx = px(0.305);
  const wheelCy = py(0.848);

  const knobR = Math.max(2.6, Math.min(w * 0.022, h * 0.036));

  return {
    x,
    y,
    w,
    h,
    horizonY,
    vpX,
    dashCenterY,
    dashSideY,
    // Mặt đường phối cảnh từ điểm tụ trải rộng toàn kính lái & lọt nhẹ ra hai kính bên
    roadSurface: [
      [px(0.38), horizonY],
      [px(0.62), horizonY],
      [px(0.92), dashSideY],
      [px(0.08), dashSideY],
    ],
    centerLineTop: [vpX, horizonY],
    centerLineBot: [vpX, dashCenterY],
    leftLaneTop: [px(0.42), horizonY],
    leftLaneBot: [px(0.16), dashSideY],
    rightLaneTop: [px(0.58), horizonY],
    rightLaneBot: [px(0.84), dashSideY],

    // Khung kính chắn gió hình thang trung tâm (rộng & thoáng, tách khỏi 2 gương ngoài)
    windshieldPoly: [
      [px(0.215), py(0.068)],
      [px(0.785), py(0.068)],
      [px(0.848), py(0.688)],
      [px(0.152), py(0.688)],
    ],
    // Hai trụ A vát NGHIÊNG chéo ra phía ngoài — tạo 2 khoảng kính cửa bên chứa gương ngoài!
    leftAPillar: [
      [px(0.184), py(0.055)],
      [px(0.216), py(0.068)],
      [px(0.156), py(0.688)],
      [px(0.125), py(0.678)],
    ],
    rightAPillar: [
      [px(0.784), py(0.068)],
      [px(0.816), py(0.055)],
      [px(0.875), py(0.678)],
      [px(0.844), py(0.688)],
    ],
    // Trần xe mảnh & hai tấm che nắng
    roofPoly: [
      [px(0), py(0)],
      [px(1), py(0)],
      [px(1), py(0.065)],
      [px(0.812), py(0.058)],
      [px(0.785), py(0.07)],
      [px(0.215), py(0.07)],
      [px(0.188), py(0.058)],
      [px(0), py(0.065)],
    ],
    leftVisor: [
      [px(0.23), py(0.014)],
      [px(0.41), py(0.014)],
      [px(0.405), py(0.048)],
      [px(0.222), py(0.048)],
    ],
    rightVisor: [
      [px(0.59), py(0.014)],
      [px(0.77), py(0.014)],
      [px(0.778), py(0.048)],
      [px(0.595), py(0.048)],
    ],
    // Gương chiếu hậu TRONG XE nhỏ treo chính giữa trần (tách hẳn 2 gương ngoài)
    interiorMirrorStem: [
      [px(0.493), py(0.062)],
      [px(0.507), py(0.062)],
      [px(0.505), py(0.095)],
      [px(0.495), py(0.095)],
    ],
    interiorMirrorHousing: {
      x: px(0.442),
      y: py(0.088),
      w: w * 0.116,
      h: h * 0.064,
      r: Math.max(2, h * 0.016),
    },
    interiorMirrorGlass: {
      x: px(0.45),
      y: py(0.097),
      w: w * 0.1,
      h: h * 0.046,
      r: Math.max(1.2, h * 0.011),
    },

    leftMirror: buildLeftExteriorMirror(x, y, w, h),
    rightMirror: buildRightExteriorMirror(x, y, w, h),

    // Bệ tapi cửa trái/phải ngay dưới 2 gương ngoài
    leftDoorPanel: [
      [px(0), py(0.605)],
      [px(0.145), py(0.692)],
      [px(0.11), py(1.0)],
      [px(0), py(1.0)],
    ],
    rightDoorPanel: [
      [px(1.0), py(0.605)],
      [px(0.855), py(0.692)],
      [px(0.89), py(1.0)],
      [px(1.0), py(1.0)],
    ],

    // Mép nắp capo thấp + 2 cần gạt mưa mảnh nằm gọn chân kính lái
    hoodLip: [
      [px(0.155), py(0.688)],
      [px(0.845), py(0.688)],
      [px(0.825), py(0.668)],
      [px(0.175), py(0.668)],
    ],
    wiperLeft: [
      [px(0.24), py(0.686)],
      [px(0.45), py(0.668)],
    ],
    wiperRight: [
      [px(0.52), py(0.686)],
      [px(0.75), py(0.668)],
    ],

    // Táp-lô thấp cong nhẹ (giữ 68–70% kính chắn gió thoáng mở phía trên!)
    dashPoly: [
      [px(0.125), py(0.688)],
      [px(0.305), py(0.666)],
      [px(0.50), py(0.678)],
      [px(0.875), py(0.692)],
      [px(0.90), py(1.0)],
      [px(0.10), py(1.0)],
    ],
    dashTopEdge: [
      [px(0.14), py(0.69)],
      [px(0.305), py(0.67)],
      [px(0.50), py(0.682)],
      [px(0.86), py(0.696)],
    ],
    // Hốc đồng hồ sau vô lăng trái (nằm gọn trong nửa trên vành vô lăng)
    clusterPoly: [
      [px(0.228), py(0.718)],
      [px(0.305), py(0.692)],
      [px(0.382), py(0.718)],
      [px(0.376), py(0.788)],
      [px(0.234), py(0.788)],
    ],
    gaugeLeft: { cx: px(0.278), cy: py(0.744), r: Math.min(w * 0.02, h * 0.03) },
    gaugeRight: { cx: px(0.332), cy: py(0.744), r: Math.min(w * 0.02, h * 0.03) },

    // Cụm màn hình giải trí + điều hòa trung tâm (tách bạch rõ với cần số bên dưới)
    infotainmentRect: {
      x: px(0.456),
      y: py(0.708),
      w: w * 0.132,
      h: h * 0.072,
      r: Math.max(1.5, h * 0.011),
    },
    acVentRect: {
      x: px(0.47),
      y: py(0.788),
      w: w * 0.104,
      h: h * 0.014,
      r: Math.max(1, h * 0.005),
    },
    acKnobXs: [px(0.488), px(0.522), px(0.556)],
    acKnobY: py(0.818),
    acKnobR: Math.max(1.2, Math.min(w * 0.007, h * 0.011)),

    // Bệ trung tâm nối liền xuống giữa 2 ghế trước
    consolePoly: [
      [px(0.454), py(0.848)],
      [px(0.59), py(0.848)],
      [px(0.622), py(1.0)],
      [px(0.424), py(1.0)],
    ],
    // Cần số sàn (bệ viền + chụp da + cần thép + nắm tròn rõ ràng)
    shifterBasePoly: [
      [px(0.48), py(0.908)],
      [px(0.566), py(0.908)],
      [px(0.582), py(0.988)],
      [px(0.466), py(0.988)],
    ],
    shifterBootPoly: [
      [px(0.494), py(0.92)],
      [px(0.552), py(0.92)],
      [px(0.562), py(0.976)],
      [px(0.486), py(0.976)],
    ],
    shifterShaft: [
      [px(0.523), py(0.952)],
      [px(0.523), py(0.902)],
    ],
    shifterKnob: {
      cx: px(0.523),
      cy: py(0.892),
      r: knobR * 1.08,
    },

    // Vô lăng trái (tay lái thuận VN)
    wheel: {
      cx: wheelCx,
      cy: wheelCy,
      r: wheelR,
      hubR: wheelR * 0.34,
      rimW: Math.max(2.6, wheelR * 0.24),
      colW: wheelR * 0.56,
    },
  };
}

/** Chuyển mảng điểm [x,y] sang chuỗi polygon points cho SVG */
export function ptsToSvg(pts: Pt[]): string {
  return pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
}

/** Chuyển mảng điểm [x,y] sang chuỗi path đóng kín cho SVG */
export function ptsToSvgPath(pts: Pt[], closed = true): string {
  if (!pts.length) return '';
  return (
    pts.map(([a, b], i) => `${i === 0 ? 'M' : 'L'}${a.toFixed(1)},${b.toFixed(1)}`).join(' ') +
    (closed ? ' Z' : '')
  );
}
