import React from 'react';
import {
  DC,
  PovCabinShell,
  PovMotorbike,
  PovSedan,
  SplitViewFrame,
  TopDownCar,
} from './svgPrimitives';

/**
 * 7 sơ đồ Split-view POV chuẩn mới cho Nhóm E và Nhóm H:
 * - Khung TRÁI (POV): vô lăng trái nguyên vẹn, 2 gương cột A, 2 gạt mưa, bóng đổ tiếp đất, 0 chữ đè lên hình!
 * - Toàn bộ chú thích đưa ra thanh tiêu đề & dòng mô tả bên ngoài khung.
 */
export function renderGroupEHPovUpgrades(id: string): React.ReactNode | null {
  switch (id) {
    case 'motorbike-sandwich-split':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn ghế lái giữa dòng xe máy"
          topTitle="Phải · Vùng đệm an toàn quanh xe (Top-down)"
          povCaption="Nhìn xa thẳng trước, giữ tốc độ đều — tuyệt đối không giật lái khi xe máy đi sát hai bên."
          topCaption="Vùng đỏ = hai bên hông dễ va quẹt · Vùng xanh = đệm phanh phía trước."
          povContent={
            <PovCabinShell showRoadLines>
              <PovMotorbike x={96} y={120} scale={0.92} />
              <PovMotorbike x={244} y={120} scale={0.92} color="#0284C7" />
              <line x1={170} y1={146} x2={170} y2={98} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 4" />
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
              <rect x={28} y={10} width={264} height={212} fill={DC.road} rx={6} />
              <line x1={108} y1={10} x2={108} y2={222} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="8 6" />
              <line x1={212} y1={10} x2={212} y2={222} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="8 6" />
              <rect x={112} y={76} width={24} height={88} fill={DC.danger} opacity={0.38} />
              <rect x={184} y={76} width={24} height={88} fill={DC.danger} opacity={0.38} />
              <rect x={134} y={32} width={52} height={44} fill={DC.safe} opacity={0.28} stroke={DC.safe} strokeDasharray="4 3" />
              <TopDownCar x={160} y={122} label="BẠN" fill={DC.guide} />
              <rect x={84} y={104} width={13} height={28} rx={4} fill={DC.safety} stroke={DC.white} />
              <rect x={223} y={96} width={13} height={28} rx={4} fill={DC.safety} stroke={DC.white} />
            </svg>
          }
          dependentNote="Xe thân rộng cần giảm tốc sớm hơn khi lọt giữa hai dòng xe máy."
        />
      );

    case 'school-market-blindzone':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn qua cổng trường / chợ đông"
          topTitle="Phải · Vùng khuất người lao ra bất ngờ"
          povCaption="Giảm tốc sâu dưới 20 km/h, chân sẵn sàng chờ bàn phanh khi hàng xe đỗ che khuất lề phải."
          topCaption="Vùng đỏ cạnh hàng xe đỗ là nơi trẻ em hoặc người đi bộ có thể bước ra bất ngờ."
          povContent={
            <PovCabinShell showRoadLines>
              <PovSedan x={242} y={114} scale={0.95} bodyColor="#94A3B8" rear />
              <polygon points="200,148 258,128 290,148" fill={DC.danger} opacity={0.42} />
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
              <rect x={20} y={12} width={210} height={208} fill={DC.road} rx={6} />
              <rect x={230} y={12} width={72} height={208} fill="#E2E8F0" />
              <rect x={238} y={32} width={56} height={64} fill="#94A3B8" rx={4} />
              <rect x={156} y={96} width={80} height={44} fill={DC.danger} opacity={0.4} stroke={DC.danger} strokeDasharray="4 3" />
              <path d="M 272 114 Q 230 114, 178 118" fill="none" stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
              <circle cx={272} cy={114} r={6.5} fill={DC.danger} />
              <TopDownCar x={118} y={154} label="BẠN" fill={DC.guide} />
            </svg>
          }
          legend={['safe', 'danger', 'sight']}
        />
      );

    case 'parked-door-bus-split':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn hàng xe đỗ sát lề phải"
          topTitle="Phải · Vùng mở cửa nguy hiểm (≥1 m)"
          povCaption="Chừa khoảng hở ≥1 m cạnh xe đỗ phòng mở cửa bất ngờ; nhường xe buýt bật xi nhan trái rời trạm."
          topCaption="Vùng đỏ bên trái xe đỗ là phạm vi cửa mở đột ngột."
          povContent={
            <PovCabinShell showRoadLines>
              <PovSedan x={246} y={120} scale={0.95} bodyColor="#64748B" rear />
              <polygon points="186,144 214,104 214,144" fill={DC.danger} opacity={0.48} />
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
              <rect x={16} y={12} width={288} height={208} fill={DC.road} rx={6} />
              <rect x={242} y={12} width={62} height={208} fill={DC.curb} />
              <TopDownCar x={210} y={124} w={40} h={84} label="XE ĐỖ" fill="#64748B" />
              <rect x={156} y={98} width={34} height={42} fill={DC.danger} opacity={0.48} stroke={DC.danger} strokeDasharray="3 2" />
              <TopDownCar x={94} y={136} label="BẠN" fill={DC.safe} />
            </svg>
          }
        />
      );

    case 'night-highway-unlit':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn đêm (18h00–06h00 · Điều 20)"
          topTitle="Phải · Khoảng dừng trong vùng chiếu gần"
          povCaption="Bật đèn chiếu sáng 18h00–06h00; luôn giữ tốc độ phanh kịp trong tầm sáng đèn cốt."
          topCaption="Chướng ngại không đèn hậu chỉ hiện rõ khi vào sát vùng sáng màu vàng."
          povContent={
            <PovCabinShell skyFill="#0F172A" roadFill="#1E293B" horizonY={92}>
              <polygon points="105,148 235,148 278,96 62,96" fill={DC.sight} opacity={0.18} />
              <PovSedan x={170} y={108} scale={0.78} bodyColor="#334155" rear lightsOn={false} />
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-900 block">
              <rect x={44} y={10} width={232} height={212} fill="#1E293B" />
              <polygon points="145,142 175,142 228,50 92,50" fill={DC.sight} opacity={0.22} />
              <TopDownCar x={160} y={168} label="BẠN" fill={DC.guide} />
              <TopDownCar x={160} y={66} w={44} h={54} label="TỐI" fill="#475569" />
            </svg>
          }
          legend={['danger', 'sight']}
        />
      );

    case 'pedestrian-child-cross':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn vạch đi bộ bị che khuất"
          topTitle="Phải · Dừng chờ ngang xe bên (NĐ 168/2024)"
          povCaption="Xe làn bên dừng ngay sát vạch đi bộ — bắt buộc dừng chờ vì có người đang khuất sau đầu xe đó."
          topCaption="Cấm vượt qua vạch đi bộ khi xe cùng chiều ở làn bên đã dừng nhường."
          povContent={
            <PovCabinShell showRoadLines>
              {[72, 108, 144, 180, 216, 252].map((x) => (
                <rect key={x} x={x} y={120} width={22} height={22} fill={DC.white} opacity={0.85} />
              ))}
              <PovSedan x={96} y={114} scale={0.92} bodyColor="#64748B" rear lightsOn />
              {/* Người đi bộ đứng trên mặt đường có bóng đổ */}
              <g transform="translate(166, 118)">
                <ellipse cx={0} cy={12} rx={8} ry={2.5} fill="#020617" opacity={0.42} />
                <rect x={-5} y={-5} width={10} height={16} rx={3} fill={DC.danger} />
                <circle cx={0} cy={-11} r={5} fill="#7F1D1D" />
              </g>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-100 block">
              <rect x={28} y={12} width={264} height={208} fill={DC.road} rx={6} />
              {[42, 74, 106, 138, 170, 202, 234].map((x) => (
                <rect key={x} x={x} y={76} width={20} height={34} fill={DC.white} />
              ))}
              <TopDownCar x={100} y={154} label="XE DỪNG" fill="#64748B" />
              <TopDownCar x={208} y={158} label="PHẢI DỪNG" fill={DC.danger} />
              <circle cx={162} cy={92} r={7} fill={DC.sight} stroke={DC.navy} strokeWidth={1.5} />
            </svg>
          }
        />
      );

    case 'night-glare-avert':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn tránh chói đèn pha đối diện"
          topTitle="Phải · Chuyển điểm nhìn về mép lề phải"
          povCaption="Không nhìn thẳng vào đèn pha ngược chiều — hạ pha, giảm ga và nhìn chếch xuống vạch trắng mép phải."
          topCaption="Đường ngắm vàng hướng xuống mép phải giữ xe không lệch làn khi bị lóa mắt."
          povContent={
            <PovCabinShell skyFill="#0F172A" roadFill="#1E293B" horizonY={92}>
              <PovSedan x={96} y={108} scale={0.78} bodyColor="#DC2626" rear={false} lightsOn />
              <circle cx={82} cy={108} r={16} fill="#FEF9C3" opacity={0.55} />
              <circle cx={110} cy={108} r={16} fill="#FEF9C3" opacity={0.55} />
              <line x1={216} y1={92} x2={302} y2={152} stroke={DC.white} strokeWidth={3} />
              <line x1={170} y1={146} x2={264} y2={122} stroke={DC.sight} strokeWidth={3} strokeDasharray="6 4" />
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 232" className="w-full h-auto rounded bg-slate-900 block">
              <rect x={30} y={12} width={260} height={208} fill="#1E293B" />
              <line x1={160} y1={12} x2={160} y2={220} stroke={DC.sight} strokeWidth={2} strokeDasharray="8 6" />
              <line x1={282} y1={12} x2={282} y2={220} stroke={DC.white} strokeWidth={3} />
              <TopDownCar x={100} y={62} heading="down" label="PHA" fill={DC.danger} />
              <TopDownCar x={218} y={164} label="BẠN" fill={DC.guide} />
              <line x1={218} y1={126} x2={278} y2={62} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
            </svg>
          }
          legend={['danger', 'sight']}
        />
      );

    case 'fog-rain-smoke-pov':
      return (
        <SplitViewFrame
          povTitle="Trái · Góc nhìn mưa lớn / sương mù / khói rơm rạ"
          topTitle="Phải · Quy tắc sống còn khi tầm nhìn dưới 50 m"
          povCaption="Màn sương/khói che kín phía trước — chỉ còn thấy lờ mờ 2 đèn hậu xe trước."
          topCaption="Bật đèn cốt + sương mù; tuyệt đối không bật pha xa gây lóa phản ngược."
          povContent={
            <PovCabinShell skyFill="#CBD5E1" roadFill="#64748B" horizonY={92}>
              <PovSedan x={170} y={114} scale={0.74} bodyColor="#475569" rear lightsOn />
              <rect x={0} y={11} width={340} height={140} fill="#E2E8F0" opacity={0.55} />
            </PovCabinShell>
          }
          topContent={
            <div className="space-y-2 p-2 w-full">
              {[
                ['1. Giảm tốc sâu', 'Đi đủ chậm để phanh dừng trong quãng mắt còn nhìn thấy.', DC.dangerBg, DC.danger],
                ['2. Bật đèn cốt + sương mù', 'KHÔNG bật đèn pha chiếu xa (phản ngược gây mù hơn).', DC.safetyBg, DC.safety],
                ['3. Không dừng giữa đường', 'Cần dừng phải bật cảnh báo và tấp hẳn ra lề an toàn.', DC.safeBg, DC.safe],
              ].map(([t, d, bg, col]) => (
                <div key={t} style={{ backgroundColor: bg, borderColor: col }} className="rounded-md border p-2.5">
                  <div style={{ color: col }} className="text-[11px] font-bold">
                    {t}
                  </div>
                  <div className="text-[11px] text-slate-700 mt-0.5">{d}</div>
                </div>
              ))}
            </div>
          }
        />
      );

    default:
      return null;
  }
}
