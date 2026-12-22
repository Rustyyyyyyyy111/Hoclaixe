import React from 'react';
import {
  DC,
  PovCabinShell,
  SafetyLegend,
  SplitViewFrame,
  StepStripViewer,
  TopDownCar,
} from './svgPrimitives';
import { renderGroupEHPovUpgrades } from './groupEHPovUpgrades';

/**
 * Sơ đồ trực quan Pure SVG cho toàn bộ 26 bài bổ sung thuộc Nhóm E, F, G, H.
 * - Ưu tiên Split-view (POV ghế lái sedan tay lái trái kiểu Vios + Top-down 4 bánh)
 * - 1 bước khó = 1 khung riêng biệt trong StepStripViewer
 * - Luôn ghép màu ngữ nghĩa với nhãn tiếng Việt rõ ràng (không chỉ dùng màu).
 */
export function renderGroupEHDiagram(id: string): React.ReactNode | null {
  const povUpgraded = renderGroupEHPovUpgrades(id);
  if (povUpgraded) return povUpgraded;

  switch (id) {
    /* ==================== NHÓM E (10 bài mới) ==================== */
    case 'motorbike-sandwich-split':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV ghế lái giữa dòng xe máy"
          topTitle="PHẢI · Vùng đệm an toàn quanh xe (Top-down)"
          povContent={
            <PovCabinShell showLeftMirror showRightMirror>
              {/* Làn đường */}
              <polygon points="150,92 170,92 275,148 45,148" fill="#475569" />
              <line x1={154} y1={92} x2={58} y2={148} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="7 5" />
              <line x1={166} y1={92} x2={262} y2={148} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="7 5" />
              {/* Xe máy tạt trái & phải */}
              <g transform="translate(88, 120)">
                <rect x={-9} y={-10} width={18} height={22} rx={5} fill={DC.safety} />
                <circle cx={0} cy={-14} r={6} fill="#7C2D12" />
              </g>
              <g transform="translate(232, 120)">
                <rect x={-9} y={-10} width={18} height={22} rx={5} fill={DC.safety} />
                <circle cx={0} cy={-14} r={6} fill="#7C2D12" />
              </g>
              {/* Đường ngắm nhìn xa thẳng trước */}
              <line x1={160} y1={140} x2={160} y2={98} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
              <text x={160} y={84} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.navy}>
                Nhìn xa, giữ tốc độ đều — không đánh lái giật
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-slate-100">
              <rect x={28} y={10} width={264} height={185} fill="#475569" rx={6} />
              <line x1={108} y1={10} x2={108} y2={195} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="8 6" />
              <line x1={212} y1={10} x2={212} y2={195} stroke="#CBD5E1" strokeWidth={1.5} strokeDasharray="8 6" />
              {/* Vùng nguy hiểm sát 2 hông */}
              <rect x={110} y={64} width={26} height={88} fill={DC.danger} opacity={0.35} />
              <rect x={184} y={64} width={26} height={88} fill={DC.danger} opacity={0.35} />
              {/* Đệm an toàn trước */}
              <rect x={132} y={24} width={56} height={44} fill={DC.safe} opacity={0.28} stroke={DC.safe} strokeDasharray="4 3" />
              <TopDownCar x={160} y={110} label="XE BẠN" fill={DC.guide} />
              {/* 2 xe máy */}
              <rect x={84} y={96} width={14} height={28} rx={4} fill={DC.safety} stroke={DC.white} strokeWidth={1} />
              <rect x={222} y={88} width={14} height={28} rx={4} fill={DC.safety} stroke={DC.white} strokeWidth={1} />
              <text x={160} y={48} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#ECFDF5">
                ĐỆM PHANH
              </text>
              <text x={160} y={178} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                Chừa khoảng thoát 2 bên — đi thẳng ổn định
              </text>
            </svg>
          }
          dependentNote="Phụ thuộc kích thước xe: xe thân rộng cần giảm tốc sớm hơn khi lọt giữa 2 dòng xe máy."
        />
      );

    case 'school-market-blindzone':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV qua cổng trường / chợ đông"
          topTitle="PHẢI · Vùng khuất người lao ra bất ngờ"
          povContent={
            <PovCabinShell showLeftMirror={false} showRightMirror>
              {/* Hàng xe máy/quầy hàng che bên phải */}
              <rect x={228} y={68} width={68} height={60} rx={4} fill="#94A3B8" />
              <text x={262} y={95} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.white}>
                CỔNG TRƯỜNG
              </text>
              <text x={262} y={108} textAnchor="middle" fontSize={8} fill="#F1F5F9">
                Xe đỗ che khuất
              </text>
              {/* Vùng đỏ sát mũi */}
              <polygon points="228,128 286,148 188,148 188,128" fill={DC.danger} opacity={0.42} />
              {/* Biển cảnh báo trẻ em */}
              <polygon points="212,56 198,80 226,80" fill={DC.sight} stroke={DC.danger} strokeWidth={2.5} />
              <text x={212} y={76} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.navy}>
                !
              </text>
              <text x={115} y={118} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                Sẵn sàng RÀ PHANH
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-slate-100">
              <rect x={20} y={14} width={210} height={177} fill="#475569" rx={6} />
              <rect x={230} y={14} width={72} height={177} fill="#E2E8F0" />
              <rect x={236} y={32} width={58} height={58} fill="#CBD5E1" stroke={DC.navy} strokeDasharray="4 2" />
              <text x={265} y={64} textAnchor="middle" fontSize={8} fontWeight={700} fill={DC.navy}>
                XE ĐỖ
              </text>
              {/* Vùng khuất chữ tam giác */}
              <polygon points="236,90 236,132 152,132 152,90" fill={DC.danger} opacity={0.38} stroke={DC.danger} strokeDasharray="4 3" />
              <text x={198} y={114} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#FEF2F2">
                KHUẤT TẦM NHÌN
              </text>
              {/* Quỹ đạo trẻ chạy ra */}
              <path d="M 272 104 Q 230 104, 178 108" fill="none" stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
              <circle cx={272} cy={104} r={6} fill={DC.danger} />
              <TopDownCar x={120} y={140} label="XE BẠN" fill={DC.guide} />
              <text x={125} y={34} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                Giảm tốc &lt;20 km/h · Chân chờ bàn phanh
              </text>
            </svg>
          }
          legend={['safe', 'danger', 'sight']}
        />
      );

    case 'unsigned-yield-right':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={0} y={0} width={600} height={220} fill={DC.grass} />
            {/* Ngã tư không biển */}
            <rect x={230} y={0} width={140} height={220} fill={DC.road} />
            <rect x={0} y={62} width={600} height={96} fill={DC.road} />
            <line x1={300} y1={0} x2={300} y2={62} stroke={DC.sight} strokeWidth={2} strokeDasharray="8 6" />
            <line x1={300} y1={158} x2={300} y2={220} stroke={DC.sight} strokeWidth={2} strokeDasharray="8 6" />
            <line x1={0} y1={110} x2={230} y2={110} stroke={DC.sight} strokeWidth={2} strokeDasharray="8 6" />
            <line x1={370} y1={110} x2={600} y2={110} stroke={DC.sight} strokeWidth={2} strokeDasharray="8 6" />
            {/* Vùng nhường đường */}
            <line x1={300} y1={164} x2={364} y2={164} stroke={DC.white} strokeWidth={4} />
            <TopDownCar x={332} y={182} w={36} h={60} label="BẠN" fill={DC.guide} />
            {/* Xe tới từ bên PHẢI (ưu tiên) */}
            <TopDownCar x={445} y={88} w={36} h={60} heading="left" label="ƯU TIÊN" fill={DC.safe} />
            <path d="M 410 88 L 285 88" fill="none" stroke="#34D399" strokeWidth={4} />
            <polygon points="278,88 292,81 292,95" fill="#34D399" />
            {/* Nhãn giải thích luật */}
            <rect x={16} y={12} width={196} height={42} rx={6} fill={DC.white} stroke={DC.safe} strokeWidth={1.5} />
            <text x={114} y={29} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.safe}>
              ĐIỀU 22 · LUẬT 36/2024/QH15
            </text>
            <text x={114} y={44} textAnchor="middle" fontSize={9.5} fill={DC.text}>
              Không vòng xuyến: nhường xe BÊN PHẢI
            </text>
            <rect x={388} y={168} width={196} height={38} rx={6} fill={DC.dangerBg} stroke={DC.dangerBorder} />
            <text x={486} y={185} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.danger}>
              BẠN DỪNG NHƯỜNG XE BÊN PHẢI
            </text>
            <text x={486} y={199} textAnchor="middle" fontSize={9} fill="#7F1D1D">
              Tránh giao cắt đột ngột giữa ngã tư
            </text>
          </svg>
          <SafetyLegend items={['safe', 'danger', 'path']} />
        </div>
      );

    case 'traffic-light-gridlock':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Đèn vàng — dừng trước vạch hay thoát an toàn?',
              tag: 'ĐIỀU 11 K4',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 155" className="w-full h-auto rounded bg-slate-100 border border-slate-200">
                  <rect x={16} y={34} width={528} height={92} fill={DC.road} rx={6} />
                  <line x1={270} y1={34} x2={270} y2={126} stroke={DC.white} strokeWidth={5} />
                  <text x={270} y={24} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
                    VẠCH DỪNG
                  </text>
                  {/* Đèn vàng */}
                  <rect x={256} y={128} width={28} height={24} rx={4} fill={DC.navy} />
                  <circle cx={270} cy={140} r={7} fill={DC.sight} />
                  <TopDownCar x={175} y={80} w={54} h={30} heading="right" label="DỪNG" fill={DC.danger} />
                  <text x={140} y={54} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#FECACA">
                    Chưa qua vạch -&gt; DỪNG LẠI
                  </text>
                  <TopDownCar x={340} y={80} w={54} h={30} heading="right" label="THOÁT" fill={DC.safe} />
                  <text x={425} y={54} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#A7F3D0">
                    Đã trên/qua vạch -&gt; đi tiếp thoát giao lộ
                  </text>
                </svg>
              ),
              action: 'Đèn vàng bật khi chưa vượt vạch dừng thì PHANH dừng trước vạch. Chỉ đi tiếp khi xe đã ở trên hoặc đã vượt qua vạch.',
            },
            {
              title: 'Khung 2 · Đèn xanh nhưng phía trước ùn tắc — KHÔNG khóa ngã tư',
              tag: 'CHỐNG KẸT XE',
              tagTone: 'danger',
              visual: (
                <svg viewBox="0 0 560 155" className="w-full h-auto rounded bg-slate-100 border border-slate-200">
                  <rect x={16} y={26} width={528} height={102} fill={DC.road} rx={6} />
                  {/* Vùng giữa ngã tư gạch chéo vàng */}
                  <rect x={190} y={26} width={150} height={102} fill="#FEF08A" opacity={0.22} stroke={DC.sight} strokeDasharray="6 4" />
                  <text x={265} y={44} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.sight}>
                    GIỮ TRỐNG GIỮA NGÃ TƯ
                  </text>
                  <TopDownCar x={120} y={82} w={54} h={30} heading="right" label="CHỜ Ở ĐÂY" fill={DC.safe} />
                  <TopDownCar x={410} y={82} w={54} h={30} heading="right" label="ÙN TẮC" fill="#64748B" />
                  <TopDownCar x={485} y={82} w={54} h={30} heading="right" label="KẸT" fill="#64748B" />
                  <text x={265} y={144} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.danger}>
                    [Sai] Lao vào giữa ngã tư khi đầu ra chưa thoáng -&gt; khóa cứng cả 4 hướng khi đổi đèn!
                  </text>
                </svg>
              ),
              action: 'Dù đèn XANH, vẫn đứng chờ trước vạch dừng đến khi bên kia giao lộ có đủ chỗ cho trọn thân xe bạn.',
            },
          ]}
        />
      );

    case 'police-railway-order':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Thứ tự hiệu lực báo hiệu đường bộ (Luật 36/2024 Điều 11)',
              tag: 'BẮT BUỘC',
              tagTone: 'action',
              visual: (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  {[
                    ['1', 'CSGT / Người điều khiển', 'CAO NHẤT — làm theo ngay', DC.danger, DC.dangerBg],
                    ['2', 'Đèn tín hiệu', 'Xanh / Vàng / Đỏ', DC.safety, DC.safetyBg],
                    ['3', 'Biển báo đường bộ', 'Cấm, hiệu lệnh, chỉ dẫn', DC.guide, DC.guideBg],
                    ['4', 'Vạch kẻ đường', 'Mũi tên, vạch liền/đứt', DC.safe, DC.safeBg],
                  ].map(([n, t, d, col, bg]) => (
                    <div
                      key={n}
                      style={{ backgroundColor: bg, borderColor: col }}
                      className="rounded-lg border-t-4 border p-2.5"
                    >
                      <div style={{ color: col }} className="text-xs font-mono font-bold">
                        ƯU TIÊN {n}
                      </div>
                      <div className="text-xs font-bold text-[#0F2942] mt-1">{t}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{d}</div>
                    </div>
                  ))}
                </div>
              ),
              action: 'Nếu đèn đỏ nhưng CSGT vẫy đi thì đi theo hiệu lệnh CSGT. Lưu ý tay giơ thẳng đứng của CSGT là dừng mọi hướng.',
            },
            {
              title: 'Khung 2 · Qua đường sắt giao nhau đồng mức (dừng ≥5 m ngoài ray)',
              tag: 'CẤM VƯỢT RÀO',
              tagTone: 'danger',
              visual: (
                <svg viewBox="0 0 560 155" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={42} width={528} height={74} fill={DC.road} rx={6} />
                  {/* Đường ray */}
                  <rect x={340} y={10} width={12} height={135} fill="#94A3B8" />
                  <rect x={386} y={10} width={12} height={135} fill="#94A3B8" />
                  {[16, 36, 56, 76, 96, 116, 136].map((y) => (
                    <rect key={y} x={332} y={y} width={74} height={6} fill="#78350F" />
                  ))}
                  {/* Thanh chắn */}
                  <line x1={300} y1={32} x2={300} y2={126} stroke={DC.danger} strokeWidth={5} strokeDasharray="10 8" />
                  {/* Khoảng dừng ≥5 m */}
                  <line x1={210} y1={134} x2={340} y2={134} stroke={DC.safe} strokeWidth={2.5} />
                  <text x={275} y={149} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.safe}>
                    Dừng cách ray gần nhất ≥ 5 m
                  </text>
                  <TopDownCar x={175} y={79} w={56} h={30} heading="right" label="VỀ SỐ 1" fill={DC.guide} />
                  <text x={470} y={82} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                    KHÔNG ĐỔI SỐ TRÊN RAY
                  </text>
                </svg>
              ),
              action: 'Dừng ≥5 m trước ray khi có chuông/đèn/rào. Khi qua ray luôn đi gọn bằng số thấp ổn định, không đạp côn trôi.',
            },
          ]}
        />
      );

    case 'parked-door-bus-split':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV dãy xe đỗ & xe buýt sát lề phải"
          topTitle="PHẢI · Vùng mở cửa nguy hiểm (1–1,5 m)"
          povContent={
            <PovCabinShell showLeftMirror showRightMirror>
              {/* Xe đỗ sát lề phải */}
              <rect x={218} y={86} width={64} height={46} rx={6} fill="#64748B" />
              <rect x={228} y={92} width={44} height={14} rx={2} fill="#CBD5E1" />
              {/* Vùng đỏ mở cửa */}
              <polygon points="190,132 218,86 218,132" fill={DC.danger} opacity={0.55} />
              <text x={125} y={118} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                Chừa khoảng mở cửa &gt;=1 m
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-slate-100">
              <rect x={16} y={12} width={288} height={181} fill={DC.road} rx={6} />
              <rect x={242} y={12} width={62} height={181} fill={DC.curb} />
              {/* Xe đỗ / xe buýt */}
              <TopDownCar x={210} y={116} w={40} h={84} label="XE ĐỖ" fill="#64748B" />
              {/* Vùng mở cửa nguy hiểm */}
              <rect x={156} y={92} width={34} height={38} fill={DC.danger} opacity={0.45} stroke={DC.danger} strokeDasharray="3 2" />
              <text x={173} y={114} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#FEF2F2">
                CỬA MỞ
              </text>
              {/* Xe bạn tách ra bên trái an toàn */}
              <TopDownCar x={94} y={126} label="XE BẠN" fill={DC.safe} />
              <text x={158} y={32} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                Nhường xe buýt bật xi nhan trái rời trạm
              </text>
              <text x={158} y={182} textAnchor="middle" fontSize={9} fontWeight={700} fill="#A7F3D0">
                Quan sát gương &amp; người trong xe đỗ
              </text>
            </svg>
          }
        />
      );

    case 'priority-vehicle-corridor':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 200" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={12} y={18} width={576} height={122} fill={DC.road} rx={6} />
            <line x1={12} y1={59} x2={588} y2={59} stroke={DC.white} strokeWidth={1.5} strokeDasharray="12 10" />
            <line x1={12} y1={99} x2={588} y2={99} stroke={DC.white} strokeWidth={1.5} strokeDasharray="12 10" />
            {/* Hành lang giữa trống */}
            <rect x={12} y={62} width={576} height={34} fill={DC.safe} opacity={0.22} />
            <TopDownCar x={125} y={79} w={66} h={28} heading="right" label="CẤP CỨU" fill={DC.danger} />
            <path d="M 166 79 L 470 79" fill="none" stroke="#FCA5A5" strokeWidth={3} strokeDasharray="8 6" />
            <polygon points="478,79 464,72 464,86" fill="#FCA5A5" />
            {/* Xe bạn dạt phải */}
            <TopDownCar x={335} y={120} w={54} h={26} heading="right" label="XE BẠN" fill={DC.guide} />
            <TopDownCar x={335} y={38} w={54} h={26} heading="right" label="XE KHÁC" fill="#64748B" />
            <text x={300} y={160} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
              Thứ tự 6 nhóm xe ưu tiên (Điều 27 Luật 36/2024/QH15):
            </text>
            <text x={300} y={178} textAnchor="middle" fontSize={9.5} fill={DC.text}>
              1. Chữa cháy · 2. Quân sự/Công an · 3. Dẫn đoàn · 4. Cấp cứu · 5. Hộ đê/cứu nạn · 6. Đoàn tang
            </text>
          </svg>
        </div>
      );

    case 'lane-arrows-yellow-line':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={16} y={18} width={568} height={132} fill={DC.road} rx={6} />
            {/* Vạch vàng liền đôi chia 2 chiều */}
            <line x1={16} y1={52} x2={584} y2={52} stroke={DC.sight} strokeWidth={3} />
            <line x1={16} y1={58} x2={584} y2={58} stroke={DC.sight} strokeWidth={3} />
            <text x={300} y={39} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.sight}>
              NGƯỢC CHIỀU &lt;- VẠCH VÀNG chia 2 chiều (liền: CẤM đè/vượt)
            </text>
            {/* Vạch trắng đứt cùng chiều */}
            <line x1={16} y1={104} x2={584} y2={104} stroke={DC.white} strokeWidth={2} strokeDasharray="16 12" />
            {/* Mũi tên chỉ hướng */}
            <text x={200} y={86} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.white}>
              ↑ ĐI THẲNG (đúng làn)
            </text>
            <text x={430} y={132} textAnchor="middle" fontSize={12} fontWeight={700} fill="#7DD3FC">
              ↱ RẼ PHẢI (giữ làn sớm)
            </text>
            <text x={180} y={132} textAnchor="middle" fontSize={10} fill="#E2E8F0">
              Vạch TRẮNG cùng chiều
            </text>
            <text x={300} y={172} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
              Vào gần giao lộ (trước 50–100 m): chọn sẵn đúng làn mũi tên — không chuyển làn đè vạch liền!
            </text>
          </svg>
        </div>
      );

    case 'night-highway-unlit':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV đường tối (18h00–06h00 · Điều 20)"
          topTitle="PHẢI · Vật cản không đèn hậu trong vùng chiếu gần"
          povContent={
            <PovCabinShell skyFill="#0F172A" roadFill="#1E293B" showLeftMirror={false} showRightMirror={false}>
              {/* Chùm đèn chiếu gần */}
              <polygon points="105,148 215,148 265,96 55,96" fill={DC.sight} opacity={0.18} />
              {/* Xe tải không đèn lờ mờ */}
              <rect x={128} y={76} width={64} height={40} rx={4} fill="#334155" stroke="#64748B" />
              <text x={160} y={99} textAnchor="middle" fontSize={8} fontWeight={700} fill="#FCA5A5">
                XE TỐI KHÔNG ĐÈN
              </text>
              <text x={160} y={24} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#FEF08A">
                Bật đèn 18h00–06h00 · Không đi quá tầm đèn!
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-slate-900">
              <rect x={44} y={10} width={232} height={185} fill="#1E293B" />
              {/* Tầm chiếu gần đèn cốt */}
              <polygon points="145,126 175,126 228,44 92,44" fill={DC.sight} opacity={0.22} />
              <TopDownCar x={160} y={150} label="XE BẠN" fill={DC.guide} />
              <TopDownCar x={160} y={62} w={44} h={52} label="KHÔNG ĐÈN" fill="#475569" />
              <text x={160} y={28} textAnchor="middle" fontSize={9} fontWeight={700} fill="#FCA5A5">
                Phải phanh dừng được trong vùng đèn sáng
              </text>
            </svg>
          }
          legend={['danger', 'sight']}
        />
      );

    case 'sahinh-overview-map':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 225" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={12} y={12} width={576} height={201} fill={DC.grass} rx={8} />
            {/* Đường chạy liên hoàn đơn giản hóa */}
            <path
              d="M 55 182 L 155 182 L 245 182 L 345 182 L 465 182 L 530 120 L 455 56 L 315 56 L 195 56 L 90 56 L 90 126"
              fill="none"
              stroke={DC.road}
              strokeWidth={28}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [55, 182, '1', 'Xuất phát'],
              [140, 182, '2', 'Đi bộ'],
              [225, 182, '3', 'Đề-pa dốc'],
              [315, 182, '4', 'Vệt bánh'],
              [410, 182, '5', 'Chữ S'],
              [500, 175, '6', 'Ngã tư'],
              [512, 90, '7', 'Ghép dọc'],
              [410, 56, '8', 'Đường sắt'],
              [300, 56, '9', 'Tăng tốc'],
              [190, 56, '10', 'Ghép ngang'],
              [90, 118, '11', 'Kết thúc'],
            ].map(([x, y, n, lbl]) => (
              <g key={String(n)}>
                <circle cx={Number(x)} cy={Number(y)} r={11} fill={DC.navy} stroke={DC.white} strokeWidth={1.5} />
                <text x={Number(x)} y={Number(y) + 3.5} textAnchor="middle" fontSize={9} fontWeight={700} fill={DC.white}>
                  {n}
                </text>
                <text x={Number(x)} y={Number(y) - 16} textAnchor="middle" fontSize={8} fontWeight={700} fill={DC.navy}>
                  {lbl}
                </text>
              </g>
            ))}
            <text x={300} y={208} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.navy}>
              11 bài thi sát hạch liên hoàn B (minh họa trình tự logic — thực tế theo sân thi địa phương)
            </text>
          </svg>
        </div>
      );

    /* ==================== NHÓM F (2 bài mới) ==================== */
    case 'no-overtake-zones':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · 4 vị trí TUYỆT ĐỐI CẤM VƯỢT (Điều 14 Luật 36/2024/QH15)',
              tag: 'CẤM VƯỢT',
              tagTone: 'danger',
              visual: (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  {[
                    ['Cầu hẹp', '1 làn xe'],
                    ['Hầm đường bộ', 'Tối & không thoát'],
                    ['Đường cong / dốc', 'Khuất tầm nhìn'],
                    ['Vạch đi bộ / ray', 'Người & tàu hỏa'],
                  ].map(([t, s]) => (
                    <div key={t} className="rounded-lg border-2 border-[#FCA5A5] bg-[#FEF2F2] p-2.5">
                      <div className="text-xs font-bold text-[#B91C1C]">✕ {t}</div>
                      <div className="text-[11px] text-slate-700 mt-0.5">{s}</div>
                    </div>
                  ))}
                </div>
              ),
              action: 'Không vượt nơi có biển cấm vượt P.125, vạch liền, ngã ba/ngã tư, vòng cua khuất, đỉnh dốc, cầu hẹp, hầm, đường sắt.',
            },
            {
              title: 'Khung 2 · Nguyên tắc vượt bên TRÁI — không vượt phải ẩu',
              tag: 'LUẬT 36/2024',
              tagTone: 'action',
              visual: (
                <svg viewBox="0 0 560 155" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={28} width={528} height={98} fill={DC.road} rx={6} />
                  <line x1={16} y1={77} x2={544} y2={77} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="14 10" />
                  <TopDownCar x={265} y={102} w={72} h={28} heading="right" label="XE TRƯỚC" fill="#64748B" />
                  <TopDownCar x={180} y={53} w={56} h={28} heading="right" label="VƯỢT TRÁI" fill={DC.safe} />
                  <path d="M 118 102 Q 145 53, 215 53" fill="none" stroke="#34D399" strokeWidth={3} strokeDasharray="6 4" />
                  <text x={300} y={144} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
                    Chỉ vượt khi phía trước trống rộng, có xi nhan báo và vạch nét đứt cho phép
                  </text>
                </svg>
              ),
              action: 'Phải vượt về phía bên trái (trừ các ngoại lệ luật định). Khi xe sau xin vượt đủ an toàn, giảm tốc và nhường sát lề phải.',
            },
          ]}
        />
      );

    case 'overtake-5-frames-strip':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Bước 1 · Giữ khoảng lùi để mở tầm nhìn (không bám sát đuôi)',
              tag: 'QUAN SÁT',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={100} fill={DC.road} rx={6} />
                  <line x1={16} y1={70} x2={544} y2={70} stroke={DC.sight} strokeWidth={2} strokeDasharray="14 10" />
                  <polygon points="150,94 250,32 250,108" fill={DC.sight} opacity={0.22} />
                  <TopDownCar x={120} y={95} w={54} h={28} heading="right" label="BẠN" fill={DC.guide} />
                  <TopDownCar x={290} y={95} w={82} h={32} heading="right" label="XE TẢI" fill="#64748B" />
                  <TopDownCar x={495} y={45} w={54} h={26} heading="left" label="NGƯỢC" fill={DC.danger} />
                </svg>
              ),
              action: 'Tụt lại 1 chút so với xe trước để nhìn rõ làn ngược chiều. Chuẩn bị VỀ SỐ THẤP nếu xe tải nặng hoặc dốc.',
            },
            {
              title: 'Bước 2 · Bật xi nhan trái, nhìn gương trái & ngoái vai 1 giây',
              tag: 'KIỂM TRA',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={100} fill={DC.road} rx={6} />
                  <line x1={16} y1={70} x2={544} y2={70} stroke={DC.sight} strokeWidth={2} strokeDasharray="14 10" />
                  <polygon points="135,76 75,38 110,38" fill={DC.danger} opacity={0.4} />
                  <TopDownCar x={165} y={84} w={54} h={28} heading="right" angle={-10} label="XI NHAN" fill={DC.guide} />
                  <TopDownCar x={295} y={95} w={82} h={32} heading="right" label="XE TẢI" fill="#64748B" />
                  <TopDownCar x={480} y={45} w={54} h={26} heading="left" label="NGƯỢC" fill={DC.danger} />
                </svg>
              ),
              action: 'Báo hiệu rõ, kiểm tra gương + điểm mù 7–8h chắc chắn không có xe phía sau đang vượt lên.',
            },
            {
              title: 'Bước 3 · Tăng tốc vượt dứt khoát (không đi song song rề rà)',
              tag: 'ĐANG VƯỢT',
              tagTone: 'action',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={100} fill={DC.road} rx={6} />
                  <line x1={16} y1={70} x2={544} y2={70} stroke={DC.sight} strokeWidth={2} strokeDasharray="14 10" />
                  <TopDownCar x={285} y={45} w={54} h={28} heading="right" label="TĂNG GA" fill={DC.guide} />
                  <TopDownCar x={295} y={95} w={82} h={32} heading="right" label="XE TẢI" fill="#64748B" />
                  <TopDownCar x={470} y={45} w={54} h={26} heading="left" label="NGƯỢC" fill={DC.danger} />
                </svg>
              ),
              action: 'Đạp ga đều ở số có lực kéo tốt để qua ngang hông xe tải nhanh gọn. Có bất thường -> HỦY VƯỢT ngay.',
            },
            {
              title: 'Bước 4 · Thấy TRỌN 2 đèn pha xe sau trong gương giữa mới nhập lại',
              tag: 'ĐỦ KHOẢNG CÁCH',
              tagTone: 'safe',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={100} fill={DC.road} rx={6} />
                  <line x1={16} y1={70} x2={544} y2={70} stroke={DC.sight} strokeWidth={2} strokeDasharray="14 10" />
                  <line x1={262} y1={95} x2={342} y2={68} stroke="#34D399" strokeWidth={2.5} strokeDasharray="5 4" />
                  <TopDownCar x={220} y={95} w={82} h={32} heading="right" label="XE TẢI" fill="#64748B" />
                  <TopDownCar x={372} y={66} w={54} h={28} heading="right" angle={12} label="NHẬP LÀN" fill={DC.safe} />
                </svg>
              ),
              action: 'Bật xi nhan phải, thấy trọn đầu xe bị vượt trong gương trong xe rồi mới đánh lái mượt về làn phải.',
            },
            {
              title: 'Bước 5 · Trả lái thẳng giữa làn, tắt xi nhan & ổn định số',
              tag: 'HOÀN TẤT',
              tagTone: 'safe',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={100} fill={DC.road} rx={6} />
                  <line x1={16} y1={70} x2={544} y2={70} stroke={DC.sight} strokeWidth={2} strokeDasharray="14 10" />
                  <TopDownCar x={180} y={95} w={82} h={32} heading="right" label="XE TẢI" fill="#64748B" />
                  <TopDownCar x={410} y={95} w={54} h={28} heading="right" label="ỔN ĐỊNH" fill={DC.safe} />
                </svg>
              ),
              action: 'Tắt xi nhan, giữ ga ổn định và lên lại số phù hợp với tốc độ đường.',
            },
          ]}
        />
      );

    /* ==================== NHÓM G (3 bài mới) ==================== */
    case 'reverse-golden-rules':
      return (
        <div className="grid sm:grid-cols-3 gap-2.5">
          {[
            ['1. CHẬM HẾT MỨC', 'Chỉ rà côn nhẹ ở số R (không mớm ga bừa). Phải dừng hẳn xe mới vào số R.', DC.guide, DC.guideBg],
            ['2. ĐUÔI ĐI THEO LÁI', 'Đánh lái TRÁI -> đuôi sang TRÁI. Đánh lái PHẢI -> đuôi sang PHẢI.', DC.safe, DC.safeBg],
            ['3. KHÔNG QUÊN MŨI XE', 'Đánh lái lùi sẽ làm mũi đầu xe văng rộng ngược chiều đuôi — luôn liếc 2 góc trước.', DC.danger, DC.dangerBg],
          ].map(([t, d, col, bg]) => (
            <div key={t} style={{ backgroundColor: bg, borderColor: col }} className="rounded-lg border-t-4 border p-3">
              <div style={{ color: col }} className="text-xs font-bold">
                {t}
              </div>
              <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      );

    case 'reverse-straight-correct':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Lùi thẳng: chỉnh vô lăng NHỎ & ĐỀU',
              tag: 'ĐÚNG',
              tagTone: 'safe',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={24} y={24} width={512} height={92} fill={DC.road} rx={6} />
                  <line x1={24} y1={42} x2={536} y2={42} stroke={DC.white} strokeWidth={2} />
                  <line x1={24} y1={98} x2={536} y2={98} stroke={DC.white} strokeWidth={2} />
                  <path d="M 440 70 L 140 70" fill="none" stroke="#34D399" strokeWidth={4} strokeDasharray="8 5" />
                  <TopDownCar x={410} y={70} w={58} h={30} heading="right" label="LÙI R" fill={DC.safe} />
                  <text x={225} y={62} textAnchor="middle" fontSize={10} fontWeight={700} fill="#A7F3D0">
                    Canh 2 gương song song vạch biên
                  </text>
                </svg>
              ),
              action: 'Đuôi lệch bên nào thì xoay nhẹ vô lăng ngược lại 15–30 độ để kéo đuôi vào giữa rồi trả thẳng ngay.',
            },
            {
              title: 'Khung 2 · Đuôi lệch PHẢI -> đánh TRÁI kéo đuôi về giữa',
              tag: 'SỬA LỆCH',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={24} y={24} width={512} height={92} fill={DC.road} rx={6} />
                  <path d="M 410 86 Q 300 84, 150 70" fill="none" stroke={DC.sight} strokeWidth={3.5} strokeDasharray="7 4" />
                  <TopDownCar x={395} y={84} w={58} h={30} heading="right" angle={12} wheelAngle={-18} label="TRẢ ĐUÔI" fill={DC.safety} />
                  <text x={260} y={48} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.sight}>
                    Quy tắc dễ nhớ: muốn đuôi sang bên nào, đánh vô lăng sang bên đó!
                  </text>
                </svg>
              ),
              action: 'Thấy thân xe hẹp dần ở gương phải -> xoay nhẹ sang TRÁI khi lùi. Vừa thẳng lại trả thẳng bánh.',
            },
          ]}
        />
      );

    case 'slope-park-wheel-angle':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Đỗ xe LÊN DỐC có bó vỉa (Điều 18 Luật 36/2024)',
              tag: 'LÊN DỐC',
              tagTone: 'action',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={24} y={14} width={512} height={24} fill={DC.curb} />
                  <text x={280} y={30} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
                    BÓ VỈA LỀ ĐƯỜNG PHẢI (đầu xe hướng ↑ lên dốc)
                  </text>
                  <rect x={24} y={38} width={512} height={86} fill={DC.road} />
                  {/* Bánh đánh ra trái để trôi sau sẽ tỳ vào bó vỉa */}
                  <TopDownCar x={280} y={76} w={68} h={36} heading="right" wheelAngle={-24} label="BÁNH RA TRÁI" fill={DC.safe} />
                  <text x={280} y={114} textAnchor="middle" fontSize={10} fontWeight={700} fill="#A7F3D0">
                    Kéo phanh tay chắc · Cài SỐ 1 (hỗ trợ chống trôi) · Chèn bánh nếu dốc gắt
                  </text>
                </svg>
              ),
              action: 'Đỗ lên dốc có bó vỉa: đánh lái bánh trước RA phía ngoài lòng đường (sang trái) để nếu trôi lùi, lốp trước sẽ tựa chặt vào bó vỉa.',
            },
            {
              title: 'Khung 2 · Đỗ xe XUỐNG DỐC có bó vỉa',
              tag: 'XUỐNG DỐC',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 140" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={24} y={14} width={512} height={24} fill={DC.curb} />
                  <text x={280} y={30} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
                    BÓ VỈA LỀ ĐƯỜNG PHẢI (đầu xe hướng ↓ xuống dốc)
                  </text>
                  <rect x={24} y={38} width={512} height={86} fill={DC.road} />
                  <TopDownCar x={280} y={76} w={68} h={36} heading="right" wheelAngle={24} label="BÁNH VÀO LỀ" fill={DC.safety} />
                  <text x={280} y={114} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FED7AA">
                    Kéo phanh tay chắc · Cài SỐ R · Chèn bánh nếu dốc gắt / không bó vỉa
                  </text>
                </svg>
              ),
              action: 'Đỗ xuống dốc: đánh bánh trước quay VÀO bó vỉa (sang phải). Nếu không có bó vỉa, luôn đánh bánh hướng vào lề đất phía ngoài đường.',
            },
          ]}
        />
      );

    /* ==================== NHÓM H (11 bài mới) ==================== */
    case 'pedestrian-child-cross':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV vạch đi bộ (xe làn bên dừng đột ngột)"
          topTitle="PHẢI · Quy tắc nhường người đi bộ (NĐ 168/2024)"
          povContent={
            <PovCabinShell showLeftMirror={false} showRightMirror>
              {/* Vạch ngựa vằn */}
              {[72, 108, 144, 180, 216].map((x) => (
                <rect key={x} x={x} y={112} width={22} height={28} fill={DC.white} opacity={0.9} />
              ))}
              {/* Xe bên trái dừng che người */}
              <rect x={60} y={78} width={58} height={44} rx={5} fill="#64748B" />
              <circle cx={154} cy={104} r={6} fill={DC.danger} />
              <rect x={148} y={110} width={12} height={18} rx={3} fill={DC.danger} />
              <text x={198} y={76} textAnchor="middle" fontSize={9} fontWeight={700} fill={DC.danger}>
                DỪNG TRƯỚC VẠCH!
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-slate-100">
              <rect x={28} y={12} width={264} height={181} fill={DC.road} rx={6} />
              {[42, 74, 106, 138, 170, 202, 234].map((x) => (
                <rect key={x} x={x} y={66} width={20} height={32} fill={DC.white} />
              ))}
              <TopDownCar x={100} y={134} label="XE BÊN DỪNG" fill="#64748B" />
              <TopDownCar x={205} y={142} label="BẠN PHẢI DỪNG" fill={DC.danger} />
              <circle cx={162} cy={82} r={7} fill={DC.sight} stroke={DC.navy} strokeWidth={1.5} />
              <text x={160} y={36} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                Xe làn bên dừng -&gt; KHÔNG vượt qua vạch!
              </text>
            </svg>
          }
        />
      );

    case 'night-glare-avert':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV tránh chói đèn pha đối diện"
          topTitle="PHẢI · Chuyển điểm nhìn sang mép lề phải"
          povContent={
            <PovCabinShell skyFill="#0F172A" roadFill="#1E293B" showLeftMirror={false} showRightMirror={false}>
              {/* Đèn pha ngược chiều chói */}
              <circle cx={96} cy={98} r={22} fill="#FEF9C3" opacity={0.9} />
              <circle cx={96} cy={98} r={10} fill={DC.white} />
              {/* Vạch trắng mép phải */}
              <line x1={212} y1={92} x2={290} y2={148} stroke={DC.white} strokeWidth={3} />
              {/* Đường ngắm nhìn xuống mép phải */}
              <line x1={160} y1={142} x2={246} y2={120} stroke={DC.sight} strokeWidth={3} strokeDasharray="6 3" />
              <text x={225} y={84} textAnchor="middle" fontSize={9} fontWeight={700} fill={DC.sight}>
                Nhìn mép đường PHẢI
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-slate-900">
              <rect x={30} y={12} width={260} height={181} fill="#1E293B" />
              <line x1={160} y1={12} x2={160} y2={193} stroke={DC.sight} strokeWidth={2} strokeDasharray="8 6" />
              <line x1={282} y1={12} x2={282} y2={193} stroke={DC.white} strokeWidth={3} />
              <TopDownCar x={100} y={56} heading="down" label="PHA CHÓI" fill={DC.danger} />
              <TopDownCar x={218} y={146} label="GIẢM TỐC" fill={DC.guide} />
              <line x1={218} y1={110} x2={278} y2={58} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
              <text x={160} y={182} textAnchor="middle" fontSize={9} fontWeight={700} fill="#E2E8F0">
                Hạ pha (đèn cốt) + giảm ga + nhìn chếch mép phải
              </text>
            </svg>
          }
          legend={['danger', 'sight']}
        />
      );

    case 'fog-rain-smoke-pov':
      return (
        <SplitViewFrame
          povTitle="TRÁI · POV mưa lớn / sương mù / khói rơm rạ"
          topTitle="PHẢI · Quy tắc sống còn khi tầm nhìn dưới 50 m"
          povContent={
            <PovCabinShell skyFill="#CBD5E1" roadFill="#64748B" showLeftMirror={false} showRightMirror={false}>
              <rect x={0} y={0} width={320} height={148} fill="#E2E8F0" opacity={0.55} />
              <text x={160} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.danger}>
                MẤT TẦM NHÌN PHÍA TRƯỚC
              </text>
              <rect x={142} y={98} width={36} height={18} rx={3} fill="#475569" opacity={0.5} />
              <circle cx={148} cy={107} r={3} fill={DC.danger} />
              <circle cx={172} cy={107} r={3} fill={DC.danger} />
            </PovCabinShell>
          }
          topContent={
            <div className="space-y-2 p-2">
              {[
                ['1. GIẢM TỐC SÂU', 'Tốc độ đủ dừng gọn trong quãng mắt còn nhìn thấy.', DC.dangerBg, DC.danger],
                ['2. BẬT ĐÈN CỐT + ĐÈN SƯƠNG MÙ', 'KHÔNG bật pha chiếu xa (ánh sáng phản ngược làm mù hơn).', DC.safetyBg, DC.safety],
                ['3. TĂNG KHOẢNG CÁCH & KHÔNG DỪNG GIỮA ĐƯỜNG', 'Cần dừng phải bật cảnh báo và tấp hẳn ra lề an toàn.', DC.safeBg, DC.safe],
              ].map(([t, d, bg, col]) => (
                <div key={t} style={{ backgroundColor: bg, borderColor: col }} className="rounded border-l-4 p-2">
                  <div style={{ color: col }} className="text-[10.5px] font-bold">
                    {t}
                  </div>
                  <div className="text-[10.5px] text-slate-700">{d}</div>
                </div>
              ))}
            </div>
          }
        />
      );

    case 'hydroplane-wet-road':
      return (
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-3">
            <div className="text-xs font-bold text-[#B91C1C] mb-1">✕ SAI: Đạp phanh gấp &amp; đánh lái</div>
            <svg viewBox="0 0 260 100" className="w-full h-auto rounded bg-white">
              <rect x={8} y={14} width={244} height={72} fill="#334155" rx={4} />
              <ellipse cx={130} cy={50} rx={52} ry={22} fill="#38BDF8" opacity={0.45} />
              <path d="M 45 52 Q 115 24, 195 72" fill="none" stroke={DC.danger} strokeWidth={3} strokeDasharray="5 3" />
              <text x={130} y={92} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>
                Mất bám nước -&gt; quay đầu xe
              </text>
            </svg>
          </div>
          <div className="rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-3">
            <div className="text-xs font-bold text-[#065F46] mb-1">✓ ĐÚNG: Nhả ga từ từ, giữ thẳng lái</div>
            <svg viewBox="0 0 260 100" className="w-full h-auto rounded bg-white">
              <rect x={8} y={14} width={244} height={72} fill="#334155" rx={4} />
              <ellipse cx={130} cy={50} rx={52} ry={22} fill="#38BDF8" opacity={0.45} />
              <path d="M 40 50 L 220 50" fill="none" stroke="#34D399" strokeWidth={4} />
              <text x={130} y={92} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.safe}>
                Chờ lốp tự bám mặt đường trở lại
              </text>
            </svg>
          </div>
        </div>
      );

    case 'flood-water-depth':
      return (
        <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* Mặt đường */}
          <rect x={24} y={142} width={552} height={14} fill="#475569" />
          {/* Xe mặt cắt ngang */}
          <rect x={125} y={76} width={220} height={46} rx={10} fill={DC.navy} />
          <path d="M 165 76 L 195 44 L 285 44 L 315 76 Z" fill={DC.navyLight} />
          <circle cx={172} cy={126} r={20} fill="#1E293B" stroke="#0F172A" strokeWidth={3} />
          <circle cx={298} cy={126} r={20} fill="#1E293B" stroke="#0F172A" strokeWidth={3} />
          {/* Mực nước an toàn (≤ nửa bánh) */}
          <rect x={24} y={126} width={552} height={16} fill="#38BDF8" opacity={0.45} />
          <line x1={360} y1={126} x2={560} y2={126} stroke={DC.safe} strokeWidth={2} strokeDasharray="5 3" />
          <text x={460} y={121} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.safe}>
            Dưới nửa bánh: cân nhắc qua chậm
          </text>
          {/* Vùng nguy hiểm thủy kích */}
          <line x1={360} y1={96} x2={560} y2={96} stroke={DC.danger} strokeWidth={2} strokeDasharray="5 3" />
          <text x={460} y={91} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>
            Trên nửa bánh / họng hút gió: QUAY ĐẦU!
          </text>
          <text x={300} y={174} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
            Chết máy giữa nước: TUYỆT ĐỐI KHÔNG ĐỀ LẠI -&gt; gọi cứu hộ tránh cong tay biên (thủy kích)
          </text>
        </svg>
      );

    case 'fallen-cargo-cattle':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Hàng rơi giữa đường — phanh thẳng, tránh mù là tai nạn kép',
              tag: 'VẬT CẢN',
              tagTone: 'danger',
              visual: (
                <svg viewBox="0 0 560 135" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={95} fill={DC.road} rx={6} />
                  <line x1={16} y1={67} x2={544} y2={67} stroke={DC.white} strokeWidth={2} strokeDasharray="12 10" />
                  <rect x={330} y={76} width={38} height={28} rx={4} fill={DC.safety} stroke={DC.white} />
                  <text x={349} y={93} textAnchor="middle" fontSize={8} fontWeight={700} fill={DC.white}>
                    HÀNG
                  </text>
                  <TopDownCar x={140} y={90} w={56} h={28} heading="right" label="PHANH" fill={DC.guide} />
                  <line x1={174} y1={90} x2={315} y2={90} stroke="#FCA5A5" strokeWidth={3} strokeDasharray="6 4" />
                  <text x={320} y={48} textAnchor="middle" fontSize={10} fontWeight={700} fill="#A7F3D0">
                    Chỉ lách trái khi đã liếc gương thấy làn trống 100%
                  </text>
                </svg>
              ),
              action: 'Đạp phanh thẳng để hạ tốc độ trước; tuyệt đối không giật lái sang làn bên khi chưa kiểm tra gương.',
            },
            {
              title: 'Khung 2 · Gia súc băng đường — giảm tốc sớm, KHÔNG bấm còi to liên tục',
              tag: 'GIA SÚC',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 135" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={16} y={20} width={528} height={95} fill={DC.road} rx={6} />
                  <TopDownCar x={150} y={84} w={56} h={28} heading="right" label="CHẬM LẠI" fill={DC.safe} />
                  <ellipse cx={360} cy={62} rx={24} ry={14} fill="#92400E" />
                  <ellipse cx={412} cy={78} rx={22} ry={13} fill="#92400E" />
                  <text x={386} y={108} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.sight}>
                    Còi to làm trâu/bò hoảng loạn chạy ngược về mũi xe!
                  </text>
                </svg>
              ),
              action: 'Đi chậm chờ qua hẳn hoặc lách xa tốc độ thấp, tránh bấm còi gắt sát đàn gia súc.',
            },
          ]}
        />
      );

    case 'tire-blowout-bulge':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Phát hiện sớm: lốp phồng rộp, rạn nứt thành lốp',
              tag: 'PHÒNG NGỪA',
              tagTone: 'caution',
              visual: (
                <svg viewBox="0 0 560 135" className="w-full h-auto rounded bg-white border border-slate-200">
                  <circle cx={190} cy={68} r={46} fill="#1E293B" />
                  <circle cx={190} cy={68} r={24} fill="#CBD5E1" />
                  <circle cx={238} cy={68} r={11} fill={DC.danger} />
                  <text x={380} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.danger}>
                    LỐP PHỒNG = THAY NGAY
                  </text>
                  <text x={380} y={76} textAnchor="middle" fontSize={10.5} fill={DC.text}>
                    Đứt bố thép bên trong — rất dễ nổ ở tốc độ cao
                  </text>
                  <text x={380} y={96} textAnchor="middle" fontSize={10} fill={DC.muted}>
                    Không cố chạy đường dài / cao tốc
                  </text>
                </svg>
              ),
              action: 'Đi kiểm tra/thay lốp sớm, tuyệt đối không vá nguội mặt bên bị phồng.',
            },
            {
              title: 'Khung 2 · Đang chạy bị NỔ LỐP: giữ chặt vô lăng thẳng — KHÔNG đạp phanh gấp',
              tag: 'KHẨN CẤP',
              tagTone: 'danger',
              visual: (
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    ['1. GIỮ CHẶT LÁI', 'Hai tay giữ thẳng vô lăng 9–3 chống giật lái.', DC.danger, DC.dangerBg],
                    ['2. NHẢ GA TỪ TỪ', 'Để xe giảm tốc tự nhiên theo quán tính.', DC.safety, DC.safetyBg],
                    ['3. TẤP LỀ AN TOÀN', 'Xe chậm hẳn mới rà phanh nhẹ & bật cảnh báo.', DC.safe, DC.safeBg],
                  ].map(([t, d, col, bg]) => (
                    <div key={t} style={{ backgroundColor: bg, borderColor: col }} className="rounded border-t-4 p-2.5">
                      <div style={{ color: col }} className="text-[11px] font-bold">
                        {t}
                      </div>
                      <div className="text-[10.5px] text-slate-700 mt-1">{d}</div>
                    </div>
                  ))}
                </div>
              ),
              action: 'Nổ lốp trước sẽ kéo mạnh vô lăng sang bên nổ — ghì chặt tay lái, thả ga trước, cấm phanh chết.',
            },
          ]}
        />
      );

    case 'brake-fade-mat-jam':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Xuống dốc dài: phòng cháy phanh bằng PHANH ĐỘNG CƠ',
              tag: 'PHANH ĐỘNG CƠ',
              tagTone: 'action',
              visual: (
                <svg viewBox="0 0 560 135" className="w-full h-auto rounded bg-white border border-slate-200">
                  <polygon points="30,30 530,118 30,118" fill="#CBD5E1" />
                  <line x1={30} y1={30} x2={530} y2={118} stroke={DC.road} strokeWidth={8} />
                  <TopDownCar x={240} y={62} w={60} h={28} heading="right" angle={10} label="SỐ THẤP" fill={DC.safe} />
                  <text x={355} y={48} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.navy}>
                    Xuống số nào, lên dốc số đó (Số 2 hoặc Số 3)
                  </text>
                  <text x={355} y={68} textAnchor="middle" fontSize={9.5} fill={DC.danger}>
                    [Sai] Rà phanh liên tục hoặc về mo (N) thả trôi!
                  </text>
                </svg>
              ),
              action: 'Về số thấp trước khi đổ đèo; chỉ rà phanh từng nhịp ngắn để phanh nguội kịp.',
            },
            {
              title: 'Khung 2 · Thảm lót kẹt chân ga — ĐẠP HẾT CÔN + VỀ N trước',
              tag: 'KẸT BÀN ĐẠP',
              tagTone: 'danger',
              visual: (
                <svg viewBox="0 0 560 135" className="w-full h-auto rounded bg-white border border-slate-200">
                  {[
                    [110, 'CÔN', DC.safe, '1. ĐẠP SÁT'],
                    [235, 'PHANH', DC.danger, '2. PHANH ĐỀU'],
                    [360, 'GA', '#64748B', 'KẸT THẢM'],
                  ].map(([x, lbl, col, sub]) => (
                    <g key={String(lbl)}>
                      <rect x={Number(x) - 38} y={32} width={76} height={58} rx={8} fill={String(col)} />
                      <text x={Number(x)} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.white}>
                        {lbl}
                      </text>
                      <text x={Number(x)} y={110} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={String(col)}>
                        {sub}
                      </text>
                    </g>
                  ))}
                  <rect x={315} y={76} width={95} height={18} rx={3} fill={DC.safety} opacity={0.85} />
                  <text x={475} y={65} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
                    Đẩy về N -&gt; tấp lề
                  </text>
                </svg>
              ),
              action: 'Với xe số sàn: đạp sát CÔN để ngắt lực truyền xuống bánh ngay, đẩy cần số về N, đạp phanh tấp lề an toàn.',
            },
          ]}
        />
      );

    case 'engine-overheat-hood':
      return (
        <svg viewBox="0 0 600 175" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={28} y={84} width={220} height={46} rx={8} fill={DC.navy} />
          <path d="M 180 84 L 222 44 L 248 84" fill="none" stroke={DC.navy} strokeWidth={6} />
          {/* Hơi nước nóng */}
          <path d="M 185 72 Q 195 45, 212 32" fill="none" stroke={DC.danger} strokeWidth={4} strokeDasharray="5 3" />
          <path d="M 205 72 Q 222 48, 232 28" fill="none" stroke={DC.safety} strokeWidth={4} strokeDasharray="5 3" />
          <rect x={295} y={24} width={275} height={126} rx={8} fill={DC.dangerBg} stroke={DC.danger} strokeWidth={2} />
          <text x={432} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.danger}>
            KIM NHIỆT ĐỎ / HƠI NƯỚC TRẮNG
          </text>
          <text x={312} y={76} fontSize={10.5} fill={DC.text}>
            1. Tắt điều hòa, bật sưởi tối đa hạ nhiệt.
          </text>
          <text x={312} y={98} fontSize={10.5} fill={DC.text}>
            2. Tấp lề an toàn, tắt máy &amp; chờ nguội hẳn.
          </text>
          <text x={312} y={122} fontSize={10.5} fontWeight={700} fill={DC.danger}>
            3. KHÔNG MỞ NẮP két nước khi còn nóng (bỏng hơi!).
          </text>
        </svg>
      );

    case 'highway-breakdown-150m':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={16} y={22} width={568} height={120} fill={DC.road} rx={6} />
            <line x1={16} y1={62} x2={584} y2={62} stroke={DC.white} strokeWidth={2} strokeDasharray="16 12" />
            <line x1={16} y1={102} x2={584} y2={102} stroke={DC.white} strokeWidth={3} />
            {/* Làn dừng khẩn cấp */}
            <rect x={16} y={104} width={568} height={38} fill="#475569" />
            <text x={80} y={128} textAnchor="middle" fontSize={9} fontWeight={700} fill={DC.sight}>
              LÀN KHẨN CẤP
            </text>
            {/* Tam giác cảnh báo */}
            <polygon points="188,108 175,134 201,134" fill={DC.sight} stroke={DC.danger} strokeWidth={2.5} />
            <text x={188} y={156} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>
              BIỂN CẢNH BÁO
            </text>
            {/* Khoảng cách ≥150 m */}
            <line x1={208} y1={122} x2={428} y2={122} stroke="#34D399" strokeWidth={2.5} />
            <text x={318} y={116} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#A7F3D0">
              &gt;= 150 m (Điều 25 K2 Luật 36/2024/QH15)
            </text>
            {/* Xe sự cố */}
            <TopDownCar x={465} y={122} w={62} h={28} heading="right" label="SỰ CỐ" fill={DC.safety} />
            {/* Người đứng sau lan can */}
            <circle cx={538} cy={158} r={6} fill={DC.safe} />
            <text x={490} y={175} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.safe}>
              Người rời xe đứng NGOÀI lan can thép!
            </text>
          </svg>
        </div>
      );

    case 'drowsy-rest-stop':
      return (
        <svg viewBox="0 0 600 175" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={28} y={24} width={544} height={82} rx={8} fill="#F8FAFC" stroke="#CBD5E1" />
          {/* Thanh thời gian tỉnh táo */}
          <rect x={48} y={54} width={220} height={24} rx={4} fill={DC.safe} />
          <rect x={268} y={54} width={150} height={24} rx={4} fill={DC.sight} />
          <rect x={418} y={54} width={134} height={24} rx={4} fill={DC.danger} />
          <text x={158} y={70} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
            Tỉnh táo (0–2 giờ)
          </text>
          <text x={343} y={70} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
            Mỏi mắt / ngáp nhiều
          </text>
          <text x={485} y={70} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
            Nguy cơ vi giấc ngủ!
          </text>
          <text x={300} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.navy}>
            Chu kỳ nghỉ lái xe an toàn (kinh nghiệm đường dài)
          </text>
          <rect x={28} y={120} width={544} height={42} rx={6} fill={DC.guideBg} stroke={DC.guideBorder} />
          <text x={300} y={138} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#075985">
            Dấu hiệu nguy hiểm: chớp mắt nặng, lệch làn không rõ, quên đoạn đường vừa đi qua.
          </text>
          <text x={300} y={154} textAnchor="middle" fontSize={10} fill={DC.text}>
            Cách xử lý duy nhất hiệu quả: vào trạm dừng nghỉ chợp mắt 15–20 phút (cà phê/mở kính không thay được giấc ngủ).
          </text>
        </svg>
      );

    default:
      return null;
  }
}
