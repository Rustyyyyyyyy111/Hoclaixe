import React from 'react';
import {
  DC,
  PovBottle,
  PovCabinShell,
  PovMotorbike,
  PovPothole,
  PovSedan,
  SplitViewFrame,
  StepStripViewer,
  TopDownCar,
  WheelTracks,
} from './svgPrimitives';

const DEP_SEAT = 'Mốc taplo/gạt mưa/vai thay đổi theo chiều cao ghế & từng dòng xe (ví dụ Vios).';

/**
 * 10 sơ đồ Split-view POV + Top-down chuẩn mới cho các bài lõi Nhóm B–D.
 * - Khung TRÁI (POV): vô lăng trái nguyên vẹn, 2 gương cột A, 2 gạt mưa, bóng đổ tiếp đất, 0 chữ đè lên hình!
 * - Khung PHẢI (Top-down): rõ 4 bánh, góc đánh lái, vệt 2 bánh lăn, khoảng hở xanh/đỏ/vàng.
 */
export function renderGroupADCoreSplit(id: string): React.ReactNode | null {
  switch (id) {
    /* ==================== B.10: ĐỀ-PA DỐC, BÁM ĐUÔI & HẦM CHUNG CƯ (5 KHUNG) ==================== */
    case 'hill-start-engine-brake':
      return (
        <StepStripViewer
          dependentNote="Hiệu quả phanh động cơ & độ bám côn khác nhau giữa máy xăng nhỏ, máy dầu và xe cũ."
          frames={[
            {
              title: 'Khung 1 · Đứng giữa dốc: kéo chắc phanh tay & vào số 1',
              tag: 'GIỮ DỐC',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Mặt dốc nghiêng cao phía trước — giữ thẳng vô lăng, kéo chắc phanh tay trước khi nhả chân phanh."
                  topCaption="Xe đứng vững trên dốc nhờ phanh tay khóa bánh sau; không dựa vào rà côn."
                  povContent={
                    <PovCabinShell showRoadLines horizonY={72} roadFill="#475569">
                      <polygon points="82,72 258,72 340,152 0,152" fill="#334155" />
                      <line x1={170} y1={72} x2={170} y2={152} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.65} />
                      <PovSedan x={170} y={96} scale={0.72} bodyColor="#64748B" rear lightsOn />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={30} y={10} width={260} height={212} fill={DC.road} rx={6} />
                      <line x1={160} y1={10} x2={160} y2={222} stroke={DC.sight} strokeWidth={2} strokeDasharray="10 8" />
                      {/* Dấu mũi tên hướng lên dốc */}
                      <path d="M 248 168 L 248 64" stroke={DC.white} strokeWidth={2.5} opacity={0.45} />
                      <polygon points="248,54 240,68 256,68" fill={DC.white} opacity={0.45} />
                      <rect x={188} y={116} width={44} height={18} rx={3} fill={DC.safe} opacity={0.28} stroke={DC.safe} />
                      <TopDownCar x={210} y={112} label="BẠN" fill={DC.guide} />
                      {/* Khóa bánh sau màu đỏ biểu thị phanh tay */}
                      <rect x={184} y={128} width={10} height={16} rx={2} fill={DC.danger} />
                      <rect x={226} y={128} width={10} height={16} rx={2} fill={DC.danger} />
                    </svg>
                  }
                />
              ),
              action: 'Đạp phanh + côn dừng hẳn → KÉO PHANH TAY hết nấc → VÀO SỐ 1 chắc tay.',
            },
            {
              title: 'Khung 2 · Xe sau bám sát đuôi: bình tĩnh mớm ga + nhả côn tìm điểm bắt',
              tag: 'BÁM ĐUÔI',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Gương giữa thấy xe sau đứng rất gần — không cuống, vẫn giữ phanh tay và tập trung nhịp chân."
                  topCaption="Vùng đỏ sát cản sau hẹp — phanh tay giữ chặt giúp xe không tụt lùi dù 1 cm."
                  povContent={
                    <PovCabinShell
                      showRoadLines
                      horizonY={74}
                      roadFill="#475569"
                      leftMirrorContent={
                        <g transform="translate(18, 125) scale(0.45)">
                          <rect x={-18} y={-12} width={36} height={22} rx={5} fill="#DC2626" stroke="#0F172A" strokeWidth={1.6} />
                          <path d="M -13 -12 L -9 -22 L 9 -22 L 13 -12 Z" fill="#93C5FD" />
                          <circle cx={-11} cy={-2} r={3.5} fill="#FEF08A" />
                          <circle cx={11} cy={-2} r={3.5} fill="#FEF08A" />
                        </g>
                      }
                    >
                      <polygon points="82,74 258,74 340,152 0,152" fill="#334155" />
                      <PovSedan x={170} y={96} scale={0.72} bodyColor="#64748B" rear lightsOn />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={30} y={10} width={260} height={212} fill={DC.road} rx={6} />
                      <rect x={182} y={122} width={56} height={24} fill={DC.danger} opacity={0.42} stroke={DC.danger} strokeDasharray="3 2" />
                      <TopDownCar x={210} y={84} w={38} h={68} label="BẠN" fill={DC.guide} />
                      <TopDownCar x={210} y={180} w={38} h={68} label="SAU" fill={DC.danger} />
                    </svg>
                  }
                />
              ),
              action: 'Bỏ qua tiếng còi giục. Chân phải mớm ga nhẹ giữ đều (~1500–1800 rpm tùy xe), chân trái nâng tới điểm bắt côn.',
              caution: 'Chỉ khi mũi xe hơi ngóc lên và tiếng máy ghì trầm mới sẵn sàng sang Khung 3.',
            },
            {
              title: 'Khung 3 · Hạ phanh tay từ từ khi côn đã bám lực',
              tag: 'CHỐNG TRÔI',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Cả hai chân giữ nguyên vị trí — hạ phanh tay mượt giúp xe tiến thẳng dứt khoát."
                  topCaption="Khoảng cách an toàn với xe sau mở rộng dần; vệt bánh tiến thẳng đều."
                  povContent={
                    <PovCabinShell showRoadLines horizonY={74}>
                      <polygon points="82,74 258,74 340,152 0,152" fill="#334155" />
                      <PovSedan x={170} y={92} scale={0.65} bodyColor="#64748B" rear />
                      <line x1={170} y1={144} x2={170} y2={108} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={30} y={10} width={260} height={212} fill={DC.road} rx={6} />
                      <WheelTracks leftD="M 193 128 L 193 48" rightD="M 227 128 L 227 48" color="#34D399" />
                      <TopDownCar x={210} y={76} w={38} h={68} label="TIẾN" fill={DC.safe} />
                      <TopDownCar x={210} y={182} w={38} h={68} label="SAU" fill="#64748B" />
                      <rect x={182} y={114} width={56} height={28} fill={DC.safe} opacity={0.22} stroke={DC.safe} strokeDasharray="4 3" />
                    </svg>
                  }
                />
              ),
              action: 'Hạ phanh tay mượt → giữ yên chân côn thêm 1–2 giây cho xe bò chắc rồi mới nhả hết côn.',
            },
            {
              title: 'Khung 4 · Xuống dốc hầm chung cư: số 1 + phanh từng nhịp ngắn',
              tag: 'PHANH ĐỘNG CƠ',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Dốc hầm tối và dốc đứng — về số 1 trước khi lăn xuống, tuyệt đối không đạp côn trôi."
                  topCaption="Giữ khoảng đệm dài hơn với xe phía trước phòng phanh đột ngột ở cửa kiểm soát thẻ."
                  povContent={
                    <PovCabinShell skyFill="#1E293B" roadFill="#334155" horizonY={98}>
                      {/* Tường hầm hai bên */}
                      <polygon points="0,11 90,62 90,108 0,152" fill="#475569" />
                      <polygon points="340,11 250,62 250,108 340,152" fill="#475569" />
                      {/* Dải vạch vàng phản quang tường hầm */}
                      <polygon points="28,124 88,92 88,98 28,132" fill={DC.sight} opacity={0.65} />
                      <polygon points="312,124 252,92 252,98 312,132" fill={DC.sight} opacity={0.65} />
                      <PovSedan x={170} y={112} scale={0.62} bodyColor="#64748B" rear lightsOn />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-200 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      {/* Tường bê tông hầm 2 bên */}
                      <rect x={28} y={10} width={16} height={212} fill="#94A3B8" />
                      <rect x={276} y={10} width={16} height={212} fill="#94A3B8" />
                      <rect x={132} y={84} width={56} height={46} fill={DC.safe} opacity={0.25} stroke={DC.safe} strokeDasharray="4 3" />
                      <TopDownCar x={160} y={168} w={38} h={68} label="SỐ 1" fill={DC.guide} />
                      <TopDownCar x={160} y={50} w={38} h={68} label="TRƯỚC" fill="#64748B" />
                    </svg>
                  }
                />
              ),
              action: 'Về SỐ 1 từ trên đỉnh dốc hầm. Rà phanh từng nhịp ngắn; nếu cần nhường xe lên dốc (Điều 17), dừng thẳng an toàn.',
            },
            {
              title: 'Khung 5 · Cua gắt trong hầm hẹp: mở rộng góc & canh bánh sau trong',
              tag: 'CUA HẦM HẸP',
              tagTone: 'danger',
              visual: (
                <SplitViewFrame
                  povCaption="Góc tường bê tông và trụ vàng nằm gần hông phải — bò chậm số 1 và liếc gương phải liên tục."
                  topCaption="Vùng đỏ là cung cắt trong của bánh sau dễ quẹt trụ tường nếu đánh lái quá sớm."
                  povContent={
                    <PovCabinShell skyFill="#1E293B" roadFill="#334155" horizonY={84}>
                      <polygon points="215,24 316,24 316,152 215,152" fill="#64748B" />
                      {/* Dải cảnh báo vàng-đen trên trụ góc cua */}
                      <rect x={215} y={86} width={18} height={54} fill={DC.sight} opacity={0.85} />
                      <rect x={215} y={98} width={18} height={10} fill="#0F172A" />
                      <rect x={215} y={118} width={18} height={10} fill="#0F172A" />
                      {/* Đường ngắm vàng ra khoảng thoáng */}
                      <line x1={170} y1={146} x2={125} y2={92} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-200 block">
                      <path d="M 36 222 L 36 24 L 284 24 L 284 116 L 146 116 L 146 222 Z" fill={DC.road} />
                      {/* Trụ tường góc trong */}
                      <rect x={146} y={116} width={138} height={106} fill="#94A3B8" />
                      <rect x={146} y={116} width={16} height={16} fill={DC.sight} />
                      {/* Vùng đỏ cắt cua trong */}
                      <path d="M 116 170 Q 130 100, 190 92" fill="none" stroke={DC.danger} strokeWidth={8} opacity={0.45} />
                      <WheelTracks leftD="M 68 184 Q 76 62, 232 58" rightD="M 102 184 Q 112 90, 232 88" color="#34D399" />
                      <TopDownCar x={86} y={162} w={36} h={64} wheelAngle={22} label="MỞ GÓC" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Ép nhẹ sang trái trước góc cua để mở bán kính, tiến ngang vai/trụ B rồi mới đánh lái phải đều tay.',
            },
          ]}
        />
      );

    /* ==================== C.1: TỰ HIỆU CHUẨN BẰNG CHAI NƯỚC / CỌC MỀM (4 KHUNG) ==================== */
    case 'bottle-self-calibration':
      return (
        <StepStripViewer
          dependentNote={DEP_SEAT}
          frames={[
            {
              title: 'Khung 1 · Hiệu chuẩn đường lăn bánh trước TRÁI',
              tag: 'BÁNH TRÁI',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Đặt 1 chai nước rỗng phía trước. Chỉnh ghế cố định rồi ghi nhớ vị trí chai thẳng xuống taplo/gạt mưa."
                  topCaption="Vệt bánh trái lăn thẳng sát chai nước — xuống xe kiểm lại độ lệch thật."
                  povContent={
                    <PovCabinShell showRoadLines wheelAngle={0}>
                      <PovBottle x={108} y={128} scale={1.1} />
                      <line x1={108} y1={134} x2={108} y2={148} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="4 3" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      <WheelTracks leftD="M 140 202 L 140 32" rightD="M 180 202 L 180 32" color={DC.sight} />
                      <circle cx={140} cy={58} r={7} fill={DC.sight} stroke={DC.navy} strokeWidth={1.5} />
                      <TopDownCar x={160} y={148} label="BẠN" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Đặt chai nước thẳng tim lốp trước trái → ngồi thẳng nhìn mốc trên taplo xe bạn để ghi nhớ.',
            },
            {
              title: 'Khung 2 · Hiệu chuẩn đường lăn bánh trước PHẢI',
              tag: 'BÁNH PHẢI',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Ngồi bên trái nên góc nhìn chéo sang phải rất dễ lệch — luôn kiểm tra lại bằng gương phải."
                  topCaption="Vệt bánh phải đi sát chai nước bên phải; ghi nhớ mốc tương ứng trên gạt mưa/taplo."
                  povContent={
                    <PovCabinShell showRoadLines wheelAngle={0}>
                      <PovBottle x={228} y={128} scale={1.1} />
                      <line x1={228} y1={134} x2={228} y2={148} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="4 3" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      <WheelTracks leftD="M 140 202 L 140 32" rightD="M 180 202 L 180 32" color={DC.sight} />
                      <circle cx={180} cy={58} r={7} fill={DC.sight} stroke={DC.navy} strokeWidth={1.5} />
                      <TopDownCar x={160} y={148} label="BẠN" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Lặp lại tương tự cho bánh phải bằng chai nước mềm bên phải, sau đó đối chiếu thêm trong gương chiếu hậu phải.',
            },
            {
              title: 'Khung 3 · Đo vùng khuất ngay trước MŨI XE',
              tag: 'VÙNG KHUẤT',
              tagTone: 'danger',
              visual: (
                <SplitViewFrame
                  povCaption="Tiến chậm tới khi chân chai nước vừa chìm hẳn khỏi mép capo là bắt đầu vùng khuất mũi xe."
                  topCaption="Vùng đỏ phía trước cản xe dài hay ngắn phụ thuộc độ cao ghế và chiều dài đầu xe."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <PovBottle x={170} y={142} scale={1.05} color="#EF4444" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      <rect x={118} y={66} width={84} height={46} fill={DC.danger} opacity={0.35} stroke={DC.danger} strokeDasharray="4 3" />
                      <circle cx={160} cy={62} r={7} fill={DC.sight} stroke={DC.danger} strokeWidth={1.5} />
                      <TopDownCar x={160} y={150} label="BẠN" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Cho xe tiến chậm số 1 đến khi vừa mất dấu chân chai nước trước mũi → DỪNG HẲN, kéo phanh tay.',
            },
            {
              title: 'Khung 4 · Xuống xe kiểm tra thực tế bằng bước chân',
              tag: 'KIỂM CHỨNG',
              tagTone: 'safe',
              visual: (
                <svg viewBox="0 0 560 155" className="w-full h-auto rounded bg-white border border-slate-200 block">
                  <rect x={24} y={120} width={512} height={8} fill="#94A3B8" rx={2} />
                  {/* Mặt cắt ngang xe + tia mắt + khoảng hở thật */}
                  <rect x={90} y={68} width={175} height={38} rx={7} fill={DC.navy} />
                  <path d="M 124 68 L 154 38 L 230 38 L 252 68 Z" fill={DC.navyLight} />
                  <circle cx={128} cy={110} r={13} fill="#1E293B" />
                  <circle cx={230} cy={110} r={13} fill="#1E293B" />
                  <circle cx={200} cy={52} r={5} fill={DC.sight} />
                  <line x1={200} y1={52} x2={382} y2={120} stroke={DC.safety} strokeWidth={2.5} strokeDasharray="6 4" />
                  <rect x={268} y={102} width={114} height={18} fill={DC.danger} opacity={0.35} />
                  {/* Chai nước */}
                  <rect x={386} y={96} width={10} height={24} rx={2} fill={DC.sight} stroke="#92400E" />
                  <line x1={268} y1={138} x2={386} y2={138} stroke={DC.safe} strokeWidth={2.5} />
                  <text x={327} y={150} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.safe}>
                    Khoảng hở thật từ cản trước tới chai (tùy từng xe)
                  </text>
                  <text x={325} y={88} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>
                    Vùng khuất mũi xe
                  </text>
                </svg>
              ),
              action: 'Đổi ghế hoặc đổi sang xe khác bắt buộc đặt chai đo lại — mất 3 phút nhưng tránh quệt cả năm.',
            },
          ]}
        />
      );

    /* ==================== C.2: CANH BÁNH TRÁI, TRÁNH Ổ GÀ / NẮP CỐNG / GỜ (3 KHUNG) ==================== */
    case 'left-wheel-lane-split':
      return (
        <StepStripViewer
          dependentNote="Khoảng sáng gầm sedan (như Vios) thấp — chỉ kẹp vật thấp giữa 2 bánh."
          frames={[
            {
              title: 'Khung 1 · Giữ làn thẳng chuẩn: nhìn xa giữa làn & đối chiếu gương trái',
              tag: 'GIỮ LÀN',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Tầm mắt phóng xa giữa làn đường; dùng đường ngắm vàng kiểm tra đối xứng hai vạch biên."
                  topCaption="Hai vệt bánh nằm gọn an toàn giữa 2 vạch làn đường."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <line x1={112} y1={146} x2={150} y2={98} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 4" />
                      <line x1={228} y1={146} x2={190} y2={98} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      <line x1={62} y1={10} x2={62} y2={222} stroke={DC.sight} strokeWidth={3} />
                      <line x1={258} y1={10} x2={258} y2={222} stroke={DC.white} strokeWidth={3} />
                      <WheelTracks leftD="M 140 206 L 140 26" rightD="M 180 206 L 180 26" color="#34D399" />
                      <TopDownCar x={160} y={136} label="BẠN" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Giữ tay lái 9–3 thả lỏng, mắt nhìn xa 30 m trở lên thay vì dán mắt sát mép capo.',
            },
            {
              title: 'Khung 2 · Ổ gà / nắp cống nhỏ giữa đường: kẹp gọn VÀO GIỮA 2 bánh',
              tag: 'KẸP GIỮA GẦM',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Phát hiện từ xa → căn để ổ gà/nắp cống thấp đi qua chính giữa hai đường lăn bánh trước."
                  topCaption="Hai vệt bánh xanh ôm hai bên ngoài hố ga/ổ gà — không cấn mâm hay rách lốp."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <PovPothole x={170} y={120} rx={16} ry={6} kind="manhole" />
                      <line x1={170} y1={146} x2={170} y2={128} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="4 3" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      <WheelTracks leftD="M 134 206 L 134 26" rightD="M 186 206 L 186 26" color="#34D399" />
                      <circle cx={160} cy={72} r={12} fill="#64748B" stroke={DC.sight} strokeWidth={2.5} />
                      <TopDownCar x={160} y={154} w={44} h={72} label="KẸP GIỮA" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Chỉ áp dụng cho nắp cống/ổ gà thấp hơn gầm xe. Tuyệt đối KHÔNG kẹp gờ đá cao hoặc vật nhô nhọn.',
            },
            {
              title: 'Khung 3 · Hố ga / ổ gà sâu lớn & gờ giảm tốc: lách nhẹ có liếc gương',
              tag: 'NÉ AN TOÀN',
              tagTone: 'danger',
              visual: (
                <SplitViewFrame
                  povCaption="Ổ gà lớn sát vệt bánh trái — liếc gương xác nhận làn bên trống mới lách nhẹ qua."
                  topCaption="Đường tránh cong mềm sang phải giữ khoảng hở an toàn; qua gờ giảm tốc thì giảm trước, nhả phanh lúc bánh chạm gờ."
                  povContent={
                    <PovCabinShell showRoadLines wheelAngle={14}>
                      <PovPothole x={122} y={122} rx={22} ry={8} kind="pothole" />
                      {/* Gờ giảm tốc ngang xa */}
                      <rect x={92} y={96} width={156} height={5} rx={2} fill={DC.sight} opacity={0.75} />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} rx={6} />
                      <rect x={44} y={32} width={232} height={8} fill={DC.sight} opacity={0.75} />
                      <ellipse cx={116} cy={98} rx={22} ry={14} fill={DC.danger} opacity={0.7} />
                      <WheelTracks leftD="M 122 206 C 122 150, 178 138, 178 36" rightD="M 162 206 C 162 150, 218 138, 218 36" color="#34D399" />
                      <TopDownCar x={170} y={154} wheelAngle={12} label="LÁCH" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Liếc gương trước khi nhích lái nhỏ. Nếu làn bên có xe → giảm tốc tối đa đi thẳng chậm qua, không giật lái.',
            },
          ]}
        />
      );

    /* ==================== C.3: CĂN BÁNH PHẢI, TRÁNH HỐ GA & LEO LỀ CHÉO (4 KHUNG) ==================== */
    case 'right-mirror-curb':
      return (
        <StepStripViewer
          dependentNote="Chỉ leo lề thấp có vát; lề đứng cao trên nửa hông lốp dễ cạ cản hoặc rách lốp."
          frames={[
            {
              title: 'Khung 1 · Đọc đúng gương chiếu hậu PHẢI thật khi căn bó vỉa',
              tag: 'ĐÚNG VS SAI',
              tagTone: 'safe',
              visual: (
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-3 space-y-2">
                    <div className="text-xs font-bold text-[#065F46]">ĐÚNG · Gương chiếu hậu bên PHẢI thật</div>
                    <svg viewBox="0 0 260 112" className="w-full h-auto rounded bg-white border border-[#6EE7B7] block">
                      <rect x={16} y={12} width={228} height={88} rx={18} fill="#BAE6FD" stroke={DC.navy} strokeWidth={4} />
                      <rect x={19} y={54} width={222} height={43} rx={10} fill="#475569" />
                      {/* Thân xe bên TRÁI mặt gương */}
                      <polygon points="19,38 78,44 86,97 19,97" fill={DC.navy} />
                      {/* Bó vỉa bên PHẢI mặt gương */}
                      <polygon points="178,54 241,54 241,97 148,97" fill={DC.curb} />
                      <line x1={86} y1={86} x2={152} y2={86} stroke={DC.sight} strokeWidth={3} strokeDasharray="5 3" />
                    </svg>
                    <p className="text-[11px] text-slate-700">Thân xe ở mép TRÁI mặt gương; bó vỉa nằm bên PHẢI.</p>
                  </div>
                  <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-3 space-y-2">
                    <div className="text-xs font-bold text-[#B91C1C]">SAI · Ảnh lật ngược trái/phải (đừng nhầm!)</div>
                    <svg viewBox="0 0 260 112" className="w-full h-auto rounded bg-white border border-[#FCA5A5] block">
                      <rect x={16} y={12} width={228} height={88} rx={18} fill="#BAE6FD" stroke={DC.danger} strokeWidth={4} />
                      <rect x={19} y={54} width={222} height={43} rx={10} fill="#475569" />
                      {/* Bị lật ngược */}
                      <polygon points="241,38 182,44 174,97 241,97" fill="#64748B" />
                      <polygon points="19,54 82,54 112,97 19,97" fill={DC.curb} />
                      <line x1={55} y1={28} x2={205} y2={88} stroke={DC.danger} strokeWidth={4} />
                    </svg>
                    <p className="text-[11px] text-[#7F1D1D]">Bố cục này thực chất là gương TRÁI — dễ khiến bạn đánh lái ngược.</p>
                  </div>
                </div>
              ),
              action: 'Luôn soi gương phải thật để căn song song lề cách bó vỉa 20–30 cm an toàn.',
            },
            {
              title: 'Khung 2 · Tránh hố ga / miệng cống lún sát mép phải',
              tag: 'TRÁNH HỐ GA',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Miệng hố ga sát mép lề phải thường lún sâu — giữ bánh phải cách ra 20–30 cm."
                  topCaption="Vệt bánh phải đi song song bên trái vùng đỏ hố ga, tuyệt đối không cán sát mép."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <PovPothole x={242} y={124} rx={20} ry={7} kind="manhole" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={28} y={10} width={220} height={212} fill={DC.road} rx={4} />
                      <rect x={248} y={10} width={44} height={212} fill={DC.curb} />
                      <rect x={208} y={70} width={38} height={42} fill={DC.danger} opacity={0.55} stroke={DC.danger} />
                      <WheelTracks leftD="M 134 206 L 134 26" rightD="M 174 206 L 174 26" color="#34D399" />
                      <TopDownCar x={154} y={154} label="AN TOÀN" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Nếu hố ga nằm sát bên phải, lách nhẹ trái vừa đủ (liếc gương trái trước khi lách).',
            },
            {
              title: 'Khung 3 · Leo lề chéo góc ~30–45° (từng bánh lên chậm)',
              tag: 'LEO CHÉO',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Tiếp cận vát lề theo góc xiên ~30–45° bằng số 1 chậm — tránh lao thẳng vuông góc dễ cạ gầm."
                  topCaption="Từng bánh xe lên lề lần lượt giúp phân tán lực và bảo vệ thành lốp."
                  povContent={
                    <PovCabinShell wheelAngle={22}>
                      {/* Đường bó vỉa vát xiên */}
                      <polygon points="168,94 340,126 340,152 108,152" fill={DC.curb} />
                      <line x1={168} y1={94} x2={340} y2={126} stroke={DC.sight} strokeWidth={3} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={16} y={10} width={174} height={212} fill={DC.road} />
                      <rect x={190} y={10} width={114} height={212} fill={DC.curb} />
                      <line x1={190} y1={10} x2={190} y2={222} stroke={DC.sight} strokeWidth={3} strokeDasharray="6 4" />
                      <WheelTracks leftD="M 96 196 L 194 74" rightD="M 134 210 L 232 88" color="#34D399" />
                      <TopDownCar x={156} y={136} angle={38} wheelAngle={16} label="30-45°" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Đừng lấy đà phóng nhanh! Để lốp chạm nhẹ mép vát lề rồi nhả côn êm số 1 cho từng bánh leo lên.',
              caution: 'Tránh góc quá nhọn (<15°) vì cạ chéo hông lốp dễ gây phù/rách lốp.',
            },
            {
              title: 'Khung 4 · Xuống lề chéo chậm rãi để không sập gầm trước',
              tag: 'XUỐNG CHÉO',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Rà phanh nhẹ ở số 1 khi đưa xe xiên góc rời lề cao — đừng để 2 bánh trước rơi xuống cùng lúc."
                  topCaption="Xuống chéo giúp cản trước và gầm xe giữ khoảng sáng an toàn với mép đường."
                  povContent={
                    <PovCabinShell wheelAngle={-18}>
                      <polygon points="0,126 172,94 232,152 0,152" fill={DC.curb} />
                      <line x1={172} y1={94} x2={0} y2={126} stroke={DC.sight} strokeWidth={3} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={16} y={10} width={174} height={212} fill={DC.road} />
                      <rect x={190} y={10} width={114} height={212} fill={DC.curb} />
                      <WheelTracks leftD="M 224 72 L 106 184" rightD="M 252 94 L 136 206" color="#34D399" />
                      <TopDownCar x={182} y={132} angle={-138} wheelAngle={-10} label="CHẬM" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Đưa từng bánh trước rời lề thật chậm bằng rà phanh; xe vừa phẳng hẳn mới trả thẳng lái đi tiếp.',
            },
          ]}
        />
      );

    /* ==================== C.6: LÁCH ĐƯỜNG HẸP XE ĐẬU 2 BÊN (3 KHUNG) ==================== */
    case 'narrow-gate-mirror-rule':
      return (
        <StepStripViewer
          dependentNote='Quy tắc "qua gương là qua thân" chỉ áp dụng khi đi thẳng & không chở hàng nhô ngang.'
          frames={[
            {
              title: 'Khung 1 · Căn thẳng xe từ xa hướng vào chính giữa khe hẹp',
              tag: 'CĂN THẲNG',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Trước khi chui vào khe giữa hai hàng xe đỗ, chỉnh xe thẳng trục từ xa."
                  topCaption="Hai hàng xe đỗ hai bên — ngắm đường giữa cân đối hai khoảng hở."
                  povContent={
                    <PovCabinShell>
                      <PovSedan x={76} y={120} scale={0.78} bodyColor="#64748B" rear />
                      <PovSedan x={264} y={120} scale={0.78} bodyColor="#64748B" rear />
                      <line x1={170} y1={146} x2={170} y2={92} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={24} y={10} width={272} height={212} fill={DC.road} rx={6} />
                      <TopDownCar x={78} y={84} w={36} h={72} label="ĐỖ T" fill="#64748B" />
                      <TopDownCar x={242} y={84} w={36} h={72} label="ĐỖ P" fill="#64748B" />
                      <WheelTracks leftD="M 140 212 L 140 24" rightD="M 180 212 L 180 24" color="#34D399" />
                      <TopDownCar x={160} y={168} label="BẠN" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Đừng vào sát rồi mới đánh ngoặt — về số 1 căn thẳng từ sớm.',
            },
            {
              title: 'Khung 2 · Đi thẳng chậm: "qua gương là qua thân"',
              tag: 'QUY TẮC VÀNG',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Gương chiếu hậu là điểm rộng nhất của sedan khi đi thẳng — chia đều khoảng hở ở hai gương."
                  topCaption="Hai vạch xanh hai bên đầu gương xác nhận toàn bộ thân xe đều lọt gọn."
                  povContent={
                    <PovCabinShell>
                      <PovSedan x={66} y={126} scale={0.9} bodyColor="#64748B" rear />
                      <PovSedan x={274} y={126} scale={0.9} bodyColor="#64748B" rear />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={24} y={10} width={272} height={212} fill={DC.road} rx={6} />
                      <TopDownCar x={78} y={114} w={36} h={72} label="ĐỖ T" fill="#64748B" />
                      <TopDownCar x={242} y={114} w={36} h={72} label="ĐỖ P" fill="#64748B" />
                      <rect x={108} y={84} width={24} height={62} fill={DC.safe} opacity={0.35} />
                      <rect x={188} y={84} width={24} height={62} fill={DC.safe} opacity={0.35} />
                      <TopDownCar x={160} y={114} label="BẠN" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Bò chậm bằng côn số 1; kiểm đều hai gương trái/phải chứ không dán mắt vào một bên.',
            },
            {
              title: 'Khung 3 · Ngoại lệ nguy hiểm: xoay lái gấp hoặc xe máy chen hông',
              tag: 'NGOẠI LỆ',
              tagTone: 'danger',
              visual: (
                <SplitViewFrame
                  povCaption="Khi xe máy luồn ngang hoặc bạn bắt đầu xoay lái, gương qua rồi nhưng hông sau vẫn có thể quệt."
                  topCaption="Vùng đỏ cảnh báo thân sau quét rộng nếu bẻ lái sớm trước khi thoát hẳn xe đỗ."
                  povContent={
                    <PovCabinShell wheelAngle={-18}>
                      <PovSedan x={264} y={124} scale={0.86} bodyColor="#64748B" rear />
                      <PovMotorbike x={98} y={128} scale={0.95} />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={24} y={10} width={272} height={212} fill={DC.road} rx={6} />
                      <TopDownCar x={242} y={118} w={36} h={72} label="ĐỖ P" fill="#64748B" />
                      <rect x={176} y={122} width={38} height={38} fill={DC.danger} opacity={0.42} stroke={DC.danger} />
                      <TopDownCar x={152} y={112} angle={-16} wheelAngle={-16} label="LỆCH" fill={DC.safety} />
                    </svg>
                  }
                />
              ),
              action: 'Giữ xe thẳng đến khi thoát hẳn đuôi xe đậu rồi mới xoay lái. Thấy quá sát -> DỪNG XE lùi ra chỉnh lại.',
            },
          ]}
        />
      );

    /* ==================== C.7: TRÁNH Ô TÔ & XE MÁY NGƯỢC CHIỀU ĐƯỜNG HẸP (3 KHUNG) ==================== */
    case 'oncoming-narrow-yield':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Phát hiện từ xa & tìm ngay túi tránh bên phải',
              tag: 'ĐIỀU 17',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Nhìn xa phát hiện xe ngược chiều sớm để chủ động giảm tốc nép vào khoảng rộng bên phải."
                  topCaption="Ai gần túi tránh hơn chủ động nép vào; đang xuống dốc phải nhường xe đang lên dốc."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <PovSedan x={148} y={102} scale={0.62} bodyColor="#DC2626" rear={false} lightsOn />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={68} y={10} width={184} height={212} fill={DC.road} />
                      <rect x={252} y={108} width={38} height={74} fill={DC.safe} opacity={0.35} stroke={DC.safe} />
                      <TopDownCar x={136} y={62} w={34} h={62} heading="down" label="LÊN" fill={DC.danger} />
                      <TopDownCar x={228} y={146} w={34} h={62} label="NÉ P" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Về số 1/2 giảm tốc sớm, nhường trước nếu xe đối diện đã vào cầu/cống hẹp hoặc đang leo dốc.',
            },
            {
              title: 'Khung 2 · Lách song song ô tô & xe máy ngược chiều chậm rãi',
              tag: 'GIỮ HỞ GƯƠNG',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Giữ tốc độ đi bộ, liếc gương phải tránh mép hố đất và chừa khe hở ngang gương với xe ngược chiều."
                  topCaption="Hai xe qua song song thẳng trục; đề phòng xe máy len sát hai bên."
                  povContent={
                    <PovCabinShell>
                      <PovSedan x={92} y={118} scale={0.85} bodyColor="#DC2626" rear={false} lightsOn />
                      <PovMotorbike x={236} y={120} scale={0.9} />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} />
                      <rect x={144} y={76} width={32} height={74} fill={DC.sight} opacity={0.35} />
                      <TopDownCar x={118} y={112} w={34} h={64} heading="down" label="NGƯỢC" fill={DC.danger} />
                      <TopDownCar x={202} y={112} w={34} h={64} label="BẠN" fill={DC.guide} />
                      <rect x={242} y={96} width={12} height={26} rx={3} fill={DC.safety} />
                    </svg>
                  }
                />
              ),
              action: 'Đi thẳng thật chậm bằng côn số 1, sẵn sàng rà phanh dừng nếu khe hở thu hẹp đột ngột.',
            },
            {
              title: 'Khung 3 · Không chắc đủ chỗ lách → dừng hẳn nhường trước',
              tag: 'AN TOÀN',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Gặp cầu/cống chỉ lọt 1 xe: dừng gọn trước đầu cống chờ xe bên kia thoát hẳn."
                  topCaption="Chờ 10 giây an toàn tuyệt đối thay vì tranh nhau kẹt cứng giữa cầu hẹp."
                  povContent={
                    <PovCabinShell>
                      <rect x={84} y={92} width={16} height={58} fill="#94A3B8" />
                      <rect x={240} y={92} width={16} height={58} fill="#94A3B8" />
                      <PovSedan x={170} y={112} scale={0.78} bodyColor="#DC2626" rear={false} lightsOn />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={232} height={212} fill={DC.road} />
                      {/* Thành cầu hẹp */}
                      <rect x={44} y={66} width={66} height={72} fill="#94A3B8" />
                      <rect x={210} y={66} width={66} height={72} fill="#94A3B8" />
                      <TopDownCar x={160} y={98} w={36} h={64} heading="down" label="ĐANG QUA" fill={DC.danger} />
                      <TopDownCar x={160} y={180} w={36} h={64} label="CHỜ" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Dừng hẳn cách miệng cống hẹp vài mét; chỉ tiến khi xe đối diện đã thoát trọn qua cầu.',
            },
          ]}
        />
      );

    /* ==================== D.3: RẼ PHẢI NGÕ HẸP & CẮT CUA TRONG (3 KHUNG) ==================== */
    case 'right-turn-offtrack':
      return (
        <StepStripViewer
          dependentNote={DEP_SEAT}
          frames={[
            {
              title: 'Khung 1 · Tiến thẳng đến khi vai / trụ B ngang góc bó vỉa phải',
              tag: 'CANH MỐC',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Giữ bánh thẳng và giảm về số 1/2 — chưa vội đánh lái sớm khi vai chưa ngang góc cua."
                  topCaption="Đường ngắm vàng nối từ vai/trụ B sang góc bó vỉa bắt đầu cong."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <polygon points="222,108 340,108 340,152 252,152" fill={DC.curb} />
                      <PovMotorbike x={248} y={118} scale={0.78} />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={44} y={10} width={256} height={212} fill={DC.road} />
                      <rect x={198} y={104} width={102} height={118} fill={DC.curb} />
                      <line x1={150} y1={104} x2={220} y2={104} stroke={DC.sight} strokeWidth={3} strokeDasharray="5 3" />
                      <TopDownCar x={156} y={120} w={36} h={64} label="VAI/B" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Bật xi nhan phải sớm, nhìn gương phải đề phòng xe máy len sát hông.',
            },
            {
              title: 'Khung 2 · Đánh lái phải — hiểu rõ độ cắt cua trong của bánh sau',
              tag: 'CẮT CUA TRONG',
              tagTone: 'danger',
              visual: (
                <SplitViewFrame
                  povCaption="Trong lúc ôm cua phải, mắt luân phiên giữa hướng thoát phía trước và gương chiếu hậu phải."
                  topCaption="Cung xanh = bánh trước · Cung đỏ = bánh sau đi hẹp hơn bên trong, dễ leo lề nếu bẻ sớm."
                  povContent={
                    <PovCabinShell wheelAngle={45}>
                      <polygon points="188,108 340,108 340,152 218,152" fill={DC.curb} />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={28} y={10} width={272} height={212} fill={DC.road} />
                      <rect x={196} y={108} width={104} height={114} fill={DC.curb} />
                      {/* Cung bánh trước (xanh) & cung bánh sau cắt trong (đỏ) */}
                      <path d="M 118 176 Q 118 52, 268 48" fill="none" stroke={DC.safe} strokeWidth={3.5} />
                      <path d="M 156 176 Q 162 96, 268 92" fill="none" stroke={DC.danger} strokeWidth={4} strokeDasharray="6 4" />
                      <TopDownCar x={164} y={108} angle={32} wheelAngle={22} w={36} h={64} label="CUA P" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Đánh lái mượt sau mốc vai/trụ B; xe càng dài (bán tải/SUV) càng cần tiến sâu hơn nửa nhịp.',
            },
            {
              title: 'Khung 3 · Mũi xe gần thẳng làn mới → trả lái mượt & kiểm gương phải',
              tag: 'THOÁT CUA',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Đỡ nhẹ vành vô lăng hồi thẳng đều — không buông hẳn hai tay."
                  topCaption="Cả bốn bánh lọt gọn đúng làn mới, không quệt bó vỉa sau."
                  povContent={
                    <PovCabinShell showRoadLines wheelAngle={8}>
                      <PovSedan x={170} y={98} scale={0.62} bodyColor="#64748B" rear />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={28} y={10} width={272} height={212} fill={DC.road} />
                      <rect x={196} y={108} width={104} height={114} fill={DC.curb} />
                      <WheelTracks leftD="M 122 184 Q 130 56, 268 54" rightD="M 158 184 Q 166 90, 268 88" color="#34D399" />
                      <TopDownCar x={238} y={70} heading="right" w={36} h={64} label="THẲNG" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Khi thân xe gần song song lề mới, chủ động trả lái về thẳng và tắt xi nhan.',
            },
          ]}
        />
      );

    /* ==================== D.4: RẼ TRÁI QUA TÂM GIAO LỘ (NÂNG CẤP POV MỚI) ==================== */
    case 'left-turn-center':
      return (
        <SplitViewFrame
          povCaption="Rẽ trái qua ngã tư: nghiêng đầu nhìn vòng qua sau trụ A trái trước khi ôm cua."
          topCaption="Xanh: tiến gần tâm mới rẽ trái · Đỏ đứt nét: cắt góc sớm dễ đối đầu làn ngược."
          povContent={
            <PovCabinShell showRoadLines wheelAngle={-24}>
              <PovSedan x={188} y={98} scale={0.66} bodyColor="#DC2626" rear={false} lightsOn />
              <line x1={170} y1={144} x2={112} y2={98} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 4" />
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
              <rect x={98} y={10} width={124} height={212} fill={DC.road} />
              <rect x={10} y={64} width={300} height={104} fill={DC.road} />
              <circle cx={160} cy={116} r={7} fill={DC.sight} />
              <path d="M 186 196 Q 124 148, 32 104" fill="none" stroke={DC.danger} strokeWidth={3} strokeDasharray="5 4" />
              <path d="M 186 196 Q 186 104, 32 94" fill="none" stroke="#34D399" strokeWidth={4} />
              <TopDownCar x={186} y={168} w={34} h={60} label="BẠN" fill={DC.safe} />
              <TopDownCar x={132} y={48} w={32} h={56} heading="down" label="NGƯỢC" fill={DC.danger} />
            </svg>
          }
        />
      );

    /* ==================== D.5: RẼ TRÁI/PHẢI VÀO CỔNG & NGÕ HẸP (3 KHUNG) ==================== */
    case 'narrow-gate-turn-2step':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Mở rộng góc bên đối diện trước khi rẽ vào ngõ/cổng hẹp',
              tag: 'MỞ GÓC',
              tagTone: 'action',
              visual: (
                <SplitViewFrame
                  povCaption="Khi phía ngoài an toàn không có xe, dạt nhẹ tạo bán kính rộng hơn trước khi xoay lái vào cổng."
                  topCaption="Quỹ đạo mở rộng trước cửa cổng giúp xe vào thẳng trục, giảm rủi ro quẹt trụ trong."
                  povContent={
                    <PovCabinShell showRoadLines wheelAngle={10}>
                      <rect x={118} y={76} width={14} height={70} fill="#94A3B8" />
                      <rect x={236} y={76} width={14} height={70} fill="#94A3B8" />
                      <line x1={170} y1={146} x2={182} y2={98} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={20} y={128} width={280} height={84} fill={DC.road} />
                      <rect x={114} y={12} width={96} height={116} fill="#CBD5E1" stroke={DC.navy} strokeWidth={2} />
                      <rect x={98} y={108} width={16} height={24} fill={DC.navy} />
                      <rect x={210} y={108} width={16} height={24} fill={DC.navy} />
                      <path d="M 60 184 Q 150 184, 162 126" fill="none" stroke={DC.safe} strokeWidth={3.5} />
                      <TopDownCar x={86} y={180} heading="right" w={32} h={58} label="MỞ" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Về số 1 bò cực chậm tốc độ đi bộ, kiểm tra cả 2 hướng đường chính trước khi mở góc.',
            },
            {
              title: 'Khung 2 · Vào sát trụ cổng: liếc gương trong & góc mũi xe ngoài',
              tag: 'CANH 2 ĐẦU',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Không dán mắt vào mỗi trụ trong — liếc luân phiên gương bên cua và mũi capo ngoài."
                  topCaption="Vùng đỏ là hai góc dễ quẹt nhất: hông bánh sau trụ trong và góc cản trước trụ ngoài."
                  povContent={
                    <PovCabinShell wheelAngle={-32}>
                      <rect x={70} y={70} width={18} height={82} fill="#94A3B8" />
                      <rect x={252} y={70} width={18} height={82} fill="#94A3B8" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={20} y={128} width={280} height={84} fill={DC.road} />
                      <rect x={114} y={12} width={96} height={116} fill="#CBD5E1" stroke={DC.navy} strokeWidth={2} />
                      <rect x={98} y={108} width={16} height={24} fill={DC.danger} />
                      <rect x={210} y={108} width={16} height={24} fill={DC.danger} />
                      <TopDownCar x={172} y={118} angle={-28} wheelAngle={-18} w={34} h={60} label="CỔNG" fill={DC.guide} />
                    </svg>
                  }
                />
              ),
              action: 'Chân trái rà côn nhẹ sẵn sàng chuyển phanh dừng ngay nếu 1 bên quá sát.',
            },
            {
              title: 'Khung 3 · Góc quá gắt không lọt 1 đỏ → dừng lùi trả nửa thân xe',
              tag: 'KHÔNG CỐ ÉP',
              tagTone: 'safe',
              visual: (
                <svg viewBox="0 0 560 155" className="w-full h-auto rounded bg-white border border-slate-200 block">
                  <rect x={24} y={96} width={512} height={46} fill={DC.road} rx={4} />
                  <rect x={228} y={12} width={104} height={84} fill="#CBD5E1" stroke={DC.navy} strokeWidth={2} />
                  <path d="M 332 120 Q 300 120, 290 100" fill="none" stroke={DC.danger} strokeWidth={3} strokeDasharray="5 3" />
                  <path d="M 290 100 Q 345 112, 392 122" fill="none" stroke={DC.sight} strokeWidth={3} strokeDasharray="5 3" />
                  <path d="M 392 122 Q 290 116, 280 34" fill="none" stroke="#34D399" strokeWidth={3.5} />
                  <TopDownCar x={392} y={120} heading="left" angle={16} w={30} h={52} label="LÙI R" fill={DC.safety} />
                  <text x={125} y={48} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.navy}>
                    Thà mất 10 giây lùi thẳng
                  </text>
                  <text x={125} y={66} textAnchor="middle" fontSize={10} fill={DC.safe}>
                    còn hơn cố ép 1 đỏ cà cửa xe
                  </text>
                </svg>
              ),
              action: 'Dừng hẳn → vào số R lùi thẳng nửa thân xe cho thẳng góc → vào số 1 tiến gọn vào cổng.',
            },
          ]}
        />
      );

    /* ==================== D.6: QUAY ĐẦU THỰC CHIẾN (5 KHUNG ĐẦY ĐỦ) ==================== */
    case 'u-turn-3-point':
      return (
        <StepStripViewer
          dependentNote="Bán kính quay đầu sedan (vd Vios ~5,1 m) nhỏ hơn bán tải/SUV dài."
          frames={[
            {
              title: 'Khung 1 · Quay đầu 1 đỏ (đường rộng, bán kính lớn)',
              tag: '1 ĐỎ',
              tagTone: 'safe',
              visual: (
                <SplitViewFrame
                  povCaption="Dạt nhẹ sang phải lấy bán kính, nhường hướng ngược chiều trống hẳn rồi đánh hết trái."
                  topCaption="Đường rộng đủ 1 vòng quay liên tục — kiểm tra vạch đứt & biển cho phép trước khi mở lái."
                  povContent={
                    <PovCabinShell showRoadLines wheelAngle={-55}>
                      <line x1={170} y1={144} x2={86} y2={100} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="6 4" />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={16} y={24} width={288} height={184} fill={DC.road} rx={6} />
                      <line x1={16} y1={116} x2={304} y2={116} stroke={DC.sight} strokeWidth={2} strokeDasharray="10 8" />
                      <path d="M 104 176 L 204 176 C 258 176, 258 58, 198 58 L 88 58" fill="none" stroke="#34D399" strokeWidth={4} />
                      <TopDownCar x={128} y={176} heading="right" w={32} h={56} label="BẠN" fill={DC.safe} />
                    </svg>
                  }
                />
              ),
              action: 'Xi nhan trái → kiểm tra 2 đầu đường trống → đánh hết trái vòng gọn 1 đỏ vào đúng làn.',
            },
            {
              title: 'Khung 2 · Quay đầu 3 đỏ / chữ K (đường hẹp 2 làn)',
              tag: '3 ĐỎ CHỮ K',
              tagTone: 'action',
              visual: (
                <svg viewBox="0 0 560 175" className="w-full h-auto rounded bg-white border border-slate-200 block">
                  <rect x={20} y={22} width={520} height={128} fill={DC.road} rx={6} />
                  <line x1={20} y1={86} x2={540} y2={86} stroke={DC.sight} strokeWidth={2} strokeDasharray="14 10" />
                  {/* 3 đỏ */}
                  <path d="M 98 122 Q 190 122, 240 46" fill="none" stroke="#38BDF8" strokeWidth={4} />
                  <path d="M 240 46 Q 290 88, 372 122" fill="none" stroke="#FDBA74" strokeWidth={4} strokeDasharray="7 4" />
                  <path d="M 372 122 Q 268 58, 108 48" fill="none" stroke="#34D399" strokeWidth={4} />
                  <circle cx={98} cy={122} r={10} fill={DC.guide} />
                  <text x={98} y={126} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>1</text>
                  <circle cx={240} cy={46} r={10} fill={DC.safety} />
                  <text x={240} y={50} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>2</text>
                  <circle cx={372} cy={122} r={10} fill={DC.safe} />
                  <text x={372} y={126} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>3</text>
                  <text x={280} y={166} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.navy}>
                    Đỏ 1: Tiến hết trái → Dừng hẳn · Đỏ 2: Lùi R hết phải → Dừng hẳn · Đỏ 3: Tiến trái thoát làn
                  </text>
                </svg>
              ),
              action: 'Luôn DỪNG HẲN bánh xe trước mỗi lần đổi giữa số 1 và số R để bảo vệ hộp số.',
            },
            {
              title: 'Khung 3 · Quay đầu nơi đông đúc (kẹt xe, xe máy luồn lách)',
              tag: 'PHỐ ĐÔNG',
              tagTone: 'caution',
              visual: (
                <SplitViewFrame
                  povCaption="Xe máy liên tục luồn qua mũi và đuôi — nhích chậm bằng côn số 1, không ép ngang khóa 2 chiều."
                  topCaption="Chờ khe trống rõ ràng; nếu xe máy vây sát thì dừng giữ phanh nhường thoát hẳn."
                  povContent={
                    <PovCabinShell wheelAngle={-30}>
                      <PovMotorbike x={118} y={120} scale={0.95} />
                      <PovMotorbike x={228} y={118} scale={0.9} color="#0284C7" />
                      <PovSedan x={170} y={96} scale={0.58} bodyColor="#64748B" rear={false} lightsOn />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={16} y={24} width={288} height={184} fill={DC.road} rx={6} />
                      <rect x={16} y={98} width={288} height={36} fill={DC.danger} opacity={0.18} />
                      <TopDownCar x={160} y={136} angle={-34} wheelAngle={-22} w={34} h={62} label="NHÍCH" fill={DC.safety} />
                      <rect x={92} y={112} width={12} height={24} rx={3} fill={DC.sight} />
                      <rect x={222} y={90} width={12} height={24} rx={3} fill={DC.sight} />
                    </svg>
                  }
                />
              ),
              action: 'Bật xi nhan sớm, rà côn–phanh từng nhịp ngắn; dừng nhường xe máy qua hẳn mũi xe thay vì cố ép.',
            },
            {
              title: 'Khung 4 · Khuất tầm nhìn (khúc cua, dốc, sau xe tải) → ĐI TIẾP!',
              tag: 'CẤM QUAY MÙ',
              tagTone: 'danger',
              visual: (
                <SplitViewFrame
                  povCaption="Phía trước bị xe tải/khúc cua che kín — không thấy xe đối diện lao tới."
                  topCaption="Vùng đỏ che khuất toàn bộ làn ngược chiều — bắt buộc đi thẳng tìm chỗ mở thoáng."
                  povContent={
                    <PovCabinShell showRoadLines>
                      <PovSedan x={156} y={108} scale={1.1} bodyColor="#64748B" rear />
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
                      <rect x={16} y={24} width={288} height={184} fill={DC.road} rx={6} />
                      <polygon points="118,136 264,34 264,136" fill={DC.danger} opacity={0.38} />
                      <TopDownCar x={144} y={94} w={42} h={74} heading="right" label="XE TẢI" fill="#64748B" />
                      <TopDownCar x={86} y={156} w={34} h={58} heading="right" label="ĐI TIẾP" fill={DC.safe} />
                      <path d="M 122 156 L 284 156" fill="none" stroke="#34D399" strokeWidth={3.5} strokeDasharray="6 4" />
                    </svg>
                  }
                />
              ),
              action: 'TUYỆT ĐỐI KHÔNG quay đầu ngay sau đuôi xe tải hoặc sát khúc cua/đỉnh dốc. Đi tiếp 200–500 m tìm chỗ hợp pháp.',
            },
            {
              title: 'Khung 5 · Các vị trí TUYỆT ĐỐI CẤM quay đầu (Điều 15 Luật 36/2024/QH15)',
              tag: 'LUẬT 2025',
              tagTone: 'danger',
              visual: (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  {[
                    ['Vạch đi bộ', 'Nhường tuyệt đối'],
                    ['Cầu / Gầm cầu', 'Đầu cầu, đường ngầm'],
                    ['Đường sắt', 'Giao đồng mức'],
                    ['Đường hẹp / Dốc', 'Khuất tầm nhìn'],
                    ['Cao tốc', 'Cấm quay & lùi'],
                    ['Hầm đường bộ', 'Nguy hiểm cao'],
                    ['Đường một chiều', 'Ngược dòng xe'],
                    ['Biển cấm P.124', 'Đè vạch liền'],
                  ].map(([t, s]) => (
                    <div key={t} className="rounded-md border border-[#FCA5A5] bg-[#FEF2F2] p-2">
                      <div className="text-[11px] font-bold text-[#B91C1C]">✕ {t}</div>
                      <div className="text-[10.5px] text-slate-700 mt-0.5">{s}</div>
                    </div>
                  ))}
                </div>
              ),
              action: 'Kiểm tra biển báo và vạch kẻ trước khi bật xi nhan. Không chắc được phép → chạy tiếp.',
            },
          ]}
        />
      );

    default:
      return null;
  }
}
