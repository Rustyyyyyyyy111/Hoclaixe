import React from 'react';
import {
  DC,
  PovCabinShell,
  SafetyLegend,
  SplitViewFrame,
  StepStripViewer,
  TopDownCar,
} from './svgPrimitives';
import { renderGroupADCoreSplit } from './groupADCoreSplit';

const VEHICLE_DEP = 'Mốc taplo/gạt mưa/vai thay đổi theo chiều cao ghế & từng dòng xe (ví dụ Vios).';

export function renderGroupADDiagram(id: string): React.ReactNode | null {
  const coreSplit = renderGroupADCoreSplit(id);
  if (coreSplit) return coreSplit;

  switch (id) {
    /* ==================== NHÓM A: LÀM QUEN XE ==================== */
    case 'walkaround-6-point':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 225" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={20} y={18} width={560} height={188} rx={10} fill="#F8FAFC" stroke="#CBD5E1" />
            <text x={300} y={40} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DC.navy}>
              6 ĐIỂM ĐI VÒNG KIỂM TRA NHANH QUANH XE (30 GIÂY)
            </text>
            {/* Quỹ đạo đi vòng */}
            <ellipse cx={300} cy={120} rx={165} ry={60} fill="none" stroke={DC.guide} strokeWidth={2} strokeDasharray="6 4" />
            <TopDownCar x={300} y={120} w={54} h={108} heading="right" fill={DC.navyLight} label="XE BẠN" />
            {[
              { x: 112, y: 80, n: '1', t: 'Đèn & biển số trước', align: 'middle' as const },
              { x: 215, y: 50, n: '2', t: 'Lốp trái trước', align: 'middle' as const },
              { x: 390, y: 50, n: '3', t: 'Gầm & vệt rò rỉ', align: 'middle' as const },
              { x: 488, y: 120, n: '4', t: 'Đèn hậu & cốp', align: 'middle' as const },
              { x: 390, y: 192, n: '5', t: 'Lốp phải & trẻ em', align: 'middle' as const },
              { x: 210, y: 192, n: '6', t: 'Gương & kính lái', align: 'middle' as const },
            ].map((p) => (
              <g key={p.n}>
                <circle cx={p.x} cy={p.y - 4} r={11} fill={DC.safety} />
                <text x={p.x} y={p.y} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
                  {p.n}
                </text>
                <text x={p.x} y={p.y + (p.y > 160 ? 18 : -18)} textAnchor={p.align} fontSize={10} fontWeight={700} fill={DC.navy}>
                  {p.t}
                </text>
              </g>
            ))}
          </svg>
          <SafetyLegend items={['sight', 'path']} />
        </div>
      );

    case 'seat-posture-side':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 210" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={25} y={165} width={550} height={14} rx={4} fill="#CBD5E1" />
            {/* Ghế lái mặt cắt ngang */}
            <path d="M 185 162 L 265 162 L 265 144 L 200 144 L 180 68 L 160 72 Z" fill="#475569" />
            {/* Vô lăng */}
            <line x1={380} y1={142} x2={415} y2={62} stroke={DC.navy} strokeWidth={8} strokeLinecap="round" />
            <line x1={408} y1={74} x2={445} y2={92} stroke={DC.navyLight} strokeWidth={10} strokeLinecap="round" />
            {/* Bàn đạp côn sát sàn */}
            <line x1={452} y1={164} x2={470} y2={132} stroke={DC.safety} strokeWidth={6} strokeLinecap="round" />
            {/* Người lái chuẩn */}
            <circle cx={210} cy={52} r={16} fill="#0284C7" />
            <line x1={210} y1={68} x2={220} y2={132} stroke="#0284C7" strokeWidth={12} strokeLinecap="round" />
            {/* Tay chạm cổ tay đỉnh vô lăng */}
            <line x1={215} y1={84} x2={292} y2={96} stroke="#0284C7" strokeWidth={8} strokeLinecap="round" />
            <line x1={292} y1={96} x2={376} y2={66} stroke="#0284C7" strokeWidth={8} strokeLinecap="round" />
            {/* Chân đạp hết côn vẫn hơi gập gối */}
            <line x1={222} y1={132} x2={338} y2={120} stroke="#0284C7" strokeWidth={10} strokeLinecap="round" />
            <line x1={338} y1={120} x2={450} y2={150} stroke="#0284C7" strokeWidth={10} strokeLinecap="round" />
            {/* Đánh dấu chuẩn */}
            <circle cx={376} cy={66} r={8} fill="none" stroke={DC.safe} strokeWidth={3} />
            <text x={365} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.safe}>
              ✓ Cổ tay đặt vừa đỉnh 12h
            </text>
            <circle cx={338} cy={120} r={10} fill="none" stroke={DC.safe} strokeWidth={3} />
            <text x={342} y={102} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.safe}>
              ✓ Gối hơi chùng khi đạp hết côn
            </text>
            <text x={110} y={115} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>
              Lưng tựa chắc
            </text>
            <text x={110} y={130} textAnchor="middle" fontSize={9.5} fill={DC.muted}>
              (không ngả quá xa)
            </text>
            <text x={485} y={122} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.safety}>
              Đạp hết côn
            </text>
            <text x={300} y={196} textAnchor="middle" fontSize={10.5} fill={DC.muted}>
              Tầm mắt nhìn qua trên đỉnh vô lăng thấy thoáng mặt đường — luôn chỉnh ghế trước khi chỉnh 3 gương
            </text>
          </svg>
        </div>
      );

    case 'three-pedals-layout':
      return (
        <div className="space-y-2">
          <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <rect x={24} y={16} width={552} height={188} rx={10} fill="#1E293B" />
            <text x={300} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DC.white}>
              SÀN XE SỐ SÀN TAY LÁI TRÁI: CHỈ 2 CHÂN — KHÔNG BAO GIỜ DÙNG CHÂN TRÁI ĐẠP PHANH
            </text>
            {/* Vùng chân trái */}
            <rect x={48} y={54} width={220} height={134} rx={8} fill="#0F172A" stroke={DC.guide} strokeWidth={2} strokeDasharray="5 3" />
            <text x={158} y={72} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7DD3FC">
              CHÂN TRÁI (CHỈ DÙNG CÔN)
            </text>
            {/* Bàn nghỉ chân */}
            <rect x={68} y={96} width={44} height={68} rx={6} fill="#334155" stroke="#64748B" />
            <text x={90} y={133} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#E2E8F0">
              Bàn nghỉ
            </text>
            {/* Bàn đạp côn */}
            <rect x={165} y={92} width={56} height={64} rx={8} fill={DC.guide} stroke={DC.white} strokeWidth={2} />
            <text x={193} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={DC.white}>
              CÔN
            </text>
            <text x={193} y={140} textAnchor="middle" fontSize={9.5} fill="#E0F2FE">
              (Clutch)
            </text>
            {/* Vùng chân phải */}
            <rect x={294} y={54} width={258} height={134} rx={8} fill="#0F172A" stroke={DC.safety} strokeWidth={2} strokeDasharray="5 3" />
            <text x={423} y={72} textAnchor="middle" fontSize={11} fontWeight={700} fill="#FDBA74">
              CHÂN PHẢI (PHANH + GA)
            </text>
            {/* Bàn đạp phanh */}
            <rect x={324} y={92} width={66} height={64} rx={8} fill={DC.danger} stroke={DC.white} strokeWidth={2} />
            <text x={357} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={DC.white}>
              PHANH
            </text>
            <text x={357} y={140} textAnchor="middle" fontSize={9.5} fill="#FEE2E2">
              (Brake)
            </text>
            {/* Bàn đạp ga */}
            <rect x={448} y={102} width={48} height={68} rx={8} fill={DC.safe} stroke={DC.white} strokeWidth={2} />
            <text x={472} y={134} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DC.white}>
              GA
            </text>
            <text x={472} y={150} textAnchor="middle" fontSize={9} fill="#DCFCE7">
              (Gas)
            </text>
            {/* Điểm tựa gót chân phải */}
            <circle cx={386} cy={176} r={9} fill={DC.sight} />
            <text x={436} y={179} fontSize={9.5} fontWeight={700} fill={DC.sight}>
              Gót chân xoay trục
            </text>
            <path d="M 366 164 Q 410 156 446 164" fill="none" stroke={DC.sight} strokeWidth={2.5} strokeDasharray="4 3" />
          </svg>
        </div>
      );

    case 'h-pattern-shifter':
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <svg viewBox="0 0 300 210" className="w-full h-auto rounded-lg bg-white border border-slate-200">
            <text x={150} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.navy}>
              SƠ ĐỒ CHỮ H PHỔ BIẾN (5 SỐ + R)
            </text>
            {/* Các rãnh chữ H */}
            <line x1={68} y1={58} x2={68} y2={156} stroke="#94A3B8" strokeWidth={12} strokeLinecap="round" />
            <line x1={150} y1={58} x2={150} y2={156} stroke="#94A3B8" strokeWidth={12} strokeLinecap="round" />
            <line x1={232} y1={58} x2={232} y2={156} stroke="#94A3B8" strokeWidth={12} strokeLinecap="round" />
            <line x1={68} y1={107} x2={232} y2={107} stroke="#475569" strokeWidth={12} strokeLinecap="round" />
            {/* Nút giữa N */}
            <circle cx={150} cy={107} r={14} fill={DC.sight} stroke={DC.navy} strokeWidth={2} />
            <text x={150} y={111} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.navy}>N</text>
            {/* Các cửa số */}
            {[
              { x: 68, y: 58, l: '1', c: DC.navy },
              { x: 68, y: 156, l: '2', c: DC.navy },
              { x: 150, y: 58, l: '3', c: DC.guide },
              { x: 150, y: 156, l: '4', c: DC.guide },
              { x: 232, y: 58, l: '5', c: DC.safe },
              { x: 232, y: 156, l: 'R', c: DC.danger },
            ].map((g) => (
              <g key={g.l}>
                <circle cx={g.x} cy={g.y} r={16} fill={g.c} />
                <text x={g.x} y={g.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={DC.white}>
                  {g.l}
                </text>
              </g>
            ))}
            <text x={150} y={194} textAnchor="middle" fontSize={10} fill={DC.muted}>
              Đẩy thẳng qua N — không gồng cứng cổ tay
            </text>
          </svg>
          <div className="rounded-lg border border-[#FDBA74] bg-[#FFF7ED] p-3.5 space-y-2 text-xs text-slate-800">
            <div className="text-sm font-bold text-[#B84E00]">
              Phụ thuộc loại xe: 3 kiểu khóa số lùi (R)
            </div>
            <div className="rounded bg-white border border-slate-200 p-2">
              <strong className="text-[#0F2942]">1. Hộp 5 cấp thường (như Vios):</strong> R nằm góc dưới bên phải (kéo hết phải rồi về sau).
            </div>
            <div className="rounded bg-white border border-slate-200 p-2">
              <strong className="text-[#0F2942]">2. Có lẫy kéo hoặc ấn xuống:</strong> phải bóp/kéo vòng dưới núm hoặc ấn cần xuống mới đẩy sang R.
            </div>
            <div className="rounded bg-white border border-slate-200 p-2">
              <strong className="text-[#0F2942]">3. Hộp 6 cấp:</strong> R thường nằm góc trên bên trái cạnh số 1.
            </div>
            <p className="font-semibold text-[#B91C1C]">
              Luôn nhìn sơ đồ in trên núm cần số & dừng hẳn xe mới vào số R!
            </p>
          </div>
        </div>
      );

    case 'cockpit-warning-lamps':
      return (
        <svg viewBox="0 0 600 205" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <text x={300} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DC.navy}>
            4 ĐÈN CẢNH BÁO ĐỎ PHẢI XỬ LÝ DỪNG AN TOÀN NGAY
          </text>
          {[
            { x: 24, t: 'Áp suất dầu máy', s: 'Màu đỏ bình dầu', d: 'Dừng tắt máy ngay —\ntránh bó hỏng máy' },
            { x: 168, t: 'Nhiệt độ nước cao', s: 'Màu đỏ nhiệt kế', d: 'Tấp lề tắt máy —\nCẤM mở nắp két nước' },
            { x: 312, t: 'Phanh / phanh tay', s: 'Màu đỏ (!) / (P)', d: 'Kiểm tra đã hạ phanh\ntay hết chưa / dầu phanh' },
            { x: 456, t: 'Ắc quy / sạc điện', s: 'Màu đỏ [+ -]', d: 'Máy phát lỗi — tắt\nđiều hòa & tìm chỗ đỗ' },
          ].map((lamp) => (
            <g key={lamp.t}>
              <rect x={lamp.x} y={44} width={128} height={140} rx={8} fill={DC.dangerBg} stroke={DC.danger} strokeWidth={2} />
              <circle cx={lamp.x + 64} cy={78} r={20} fill={DC.danger} />
              <text x={lamp.x + 64} y={83} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.white}>
                !
              </text>
              <text x={lamp.x + 64} y={114} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.navy}>
                {lamp.t}
              </text>
              <text x={lamp.x + 64} y={129} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={DC.danger}>
                {lamp.s}
              </text>
              {lamp.d.split('\n').map((ln, idx) => (
                <text key={idx} x={lamp.x + 64} y={150 + idx * 14} textAnchor="middle" fontSize={9.5} fill={DC.muted}>
                  {ln}
                </text>
              ))}
            </g>
          ))}
        </svg>
      );

    /* ==================== NHÓM B: CÔN – GA – PHANH ==================== */
    case 'launch-4-step-strip':
      return (
        <StepStripViewer
          dependentNote="Độ cao điểm bắt côn thay đổi tùy dòng xe và độ mòn lá côn."
          frames={[
            {
              title: 'Bước 1 · Đạp hết côn sát sàn & vào số 1',
              tag: 'CHUẨN BỊ',
              tagTone: 'action',
              action: 'Chân trái ép sát bàn côn xuống sàn, chân phải giữ nhẹ phanh, tay phải đẩy chắc vào số 1.',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={30} y={20} width={150} height={95} rx={8} fill="#E0F2FE" stroke={DC.guide} strokeWidth={2} />
                  <text x={105} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.guide}>CÔN: SÁT SÀN</text>
                  <rect x={75} y={84} width={60} height={18} rx={4} fill={DC.guide} />
                  <rect x={225} y={20} width={150} height={95} rx={8} fill="#FEE2E2" stroke={DC.danger} strokeWidth={2} />
                  <text x={300} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.danger}>PHANH: GIỮ NHẸ</text>
                  <rect x={270} y={76} width={60} height={18} rx={4} fill={DC.danger} />
                  <rect x={420} y={20} width={150} height={95} rx={8} fill="#F1F5F9" stroke={DC.navy} strokeWidth={2} />
                  <text x={495} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.navy}>CẦN SỐ: SỐ 1</text>
                  <circle cx={495} cy={78} r={20} fill={DC.navy} />
                  <text x={495} y={83} textAnchor="middle" fontSize={14} fontWeight={700} fill={DC.white}>1</text>
                </svg>
              ),
            },
            {
              title: 'Bước 2 · Nâng côn từ từ tới điểm bắt (xe rung nhẹ)',
              tag: 'ĐIỂM BẮT',
              tagTone: 'caution',
              action: 'Nhấc chân trái chậm rãi tới khi cảm thấy đầu xe rung nhẹ / vòng tua tụt nhẹ → giữ nguyên vị trí chân trái.',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={30} y={20} width={180} height={95} rx={8} fill={DC.safetyBg} stroke={DC.safety} strokeWidth={2.5} />
                  <text x={120} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.safety}>CÔN: ĐIỂM BẮT (GIỮ)</text>
                  <rect x={90} y={64} width={60} height={18} rx={4} fill={DC.safety} />
                  <text x={120} y={102} textAnchor="middle" fontSize={10} fill={DC.muted}>Chân trái đứng yên!</text>
                  <rect x={240} y={20} width={330} height={95} rx={8} fill="#F8FAFC" stroke="#CBD5E1" />
                  <TopDownCar x={400} y={70} w={48} h={96} heading="right" fill="#0284C7" label="RUNG NHẸ" />
                  <line x1={460} y1={70} x2={520} y2={70} stroke={DC.safety} strokeWidth={3} strokeDasharray="6 4" />
                  <text x={320} y={73} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.safety}>Mũi xe bắt đầu ngóc</text>
                </svg>
              ),
            },
            {
              title: 'Bước 3 · Hạ phanh tay & giữ côn 2–3 giây cho xe lăn',
              tag: 'BẮT ĐẦU LĂN',
              tagTone: 'action',
              action: 'Nhả phanh chân/hạ phanh tay hoàn toàn, mắt nhìn thẳng đường phía trước (thêm chút ga nếu dốc/đông).',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={30} y={20} width={165} height={95} rx={8} fill={DC.safeBg} stroke={DC.safe} strokeWidth={2} />
                  <text x={112} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.safe}>PHANH TAY: HẠ HẾT</text>
                  <line x1={70} y1={84} x2={155} y2={84} stroke={DC.safe} strokeWidth={8} strokeLinecap="round" />
                  <rect x={215} y={20} width={175} height={95} rx={8} fill={DC.safetyBg} stroke={DC.safety} strokeWidth={2} />
                  <text x={302} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.safety}>CÔN: GIỮ 2–3 GIÂY</text>
                  <text x={302} y={78} textAnchor="middle" fontSize={10.5} fill={DC.muted}>Đừng bật chân trái lên sớm</text>
                  <rect x={410} y={20} width={160} height={95} rx={8} fill="#ECFDF5" stroke={DC.safe} strokeWidth={2} />
                  <text x={490} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.safe}>GA: MỚM NHẸ</text>
                  <text x={490} y={78} textAnchor="middle" fontSize={10.5} fill={DC.muted}>(khi chở nặng / lên dốc)</text>
                </svg>
              ),
            },
            {
              title: 'Bước 4 · Nhả hết côn mượt & cất chân sang bàn nghỉ',
              tag: 'HOÀN TẤT',
              tagTone: 'safe',
              action: 'Khi xe đã lăn bánh ổn định đều, nhấc hẳn chân trái ra khỏi bàn côn và đặt lên bàn nghỉ bên trái.',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={30} y={20} width={220} height={95} rx={8} fill={DC.safeBg} stroke={DC.safe} strokeWidth={2} />
                  <text x={140} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DC.safe}>✓ CHÂN TRÁI LÊN BÀN NGHỈ</text>
                  <text x={140} y={76} textAnchor="middle" fontSize={10.5} fill={DC.muted}>Không tỳ nhẹ lên bàn đạp côn</text>
                  <rect x={275} y={20} width={295} height={95} rx={8} fill="#334155" />
                  <line x1={275} y1={68} x2={570} y2={68} stroke={DC.sight} strokeWidth={2} strokeDasharray="12 10" />
                  <TopDownCar x={445} y={92} w={34} h={66} heading="right" fill={DC.safe} label="LĂN ÊM" />
                  <line x1={320} y1={92} x2={400} y2={92} stroke="#34D399" strokeWidth={4} />
                </svg>
              ),
            },
          ]}
        />
      );

    case 'upshift-smooth-flow':
      return (
        <svg viewBox="0 0 600 175" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <text x={300} y={24} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DC.navy}>
            CHU TRÌNH LÊN SỐ KHÔNG GIẬT (4 NHỊP MƯỢT)
          </text>
          {[
            { x: 20, t: '1. Nhả hết ga', d: 'Chân phải nhấc khỏi ga\ntrước khi cắt côn', c: DC.safety, bg: DC.safetyBg },
            { x: 165, t: '2. Đạp hết côn', d: 'Chân trái ép sát sàn\ndứt khoát & gọn', c: DC.guide, bg: DC.guideBg },
            { x: 310, t: '3. Lên 1 cấp số', d: 'Ví dụ 1→2→3\n(về qua N mượt)', c: DC.navy, bg: '#F1F5F9' },
            { x: 455, t: '4. Côn ra ga vào', d: 'Nhả côn đều chậm nhịp\nqua điểm bắt rồi ga', c: DC.safe, bg: DC.safeBg },
          ].map((s, idx) => (
            <g key={s.t}>
              <rect x={s.x} y={44} width={125} height={92} rx={8} fill={s.bg} stroke={s.c} strokeWidth={2} />
              <text x={s.x + 62} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={s.c}>
                {s.t}
              </text>
              {s.d.split('\n').map((ln, i) => (
                <text key={i} x={s.x + 62} y={95 + i * 16} textAnchor="middle" fontSize={10} fill={DC.muted}>
                  {ln}
                </text>
              ))}
              {idx < 3 && (
                <polygon points={`${s.x + 131},84 ${s.x + 141},90 ${s.x + 131},96`} fill={DC.navy} />
              )}
            </g>
          ))}
          <text x={300} y={158} textAnchor="middle" fontSize={10.5} fill="#B84E00" fontWeight={600}>
            * Ngưỡng tốc độ lên số thay đổi theo dung tích máy, xăng/dầu và độ dốc/tải trọng xe.
          </text>
        </svg>
      );

    case 'smooth-stop-sequence':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Rà phanh giảm tốc trước (chưa vội cắt côn)',
              tag: 'GIẢM TỐC',
              tagTone: 'action',
              action: 'Nhả ga, đặt chân phải sang phanh rà đều lực từ xa để tận dụng lực hãm động cơ.',
              visual: (
                <svg viewBox="0 0 600 120" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={24} y={24} width={552} height={72} rx={6} fill={DC.road} />
                  <line x1={500} y1={24} x2={500} y2={96} stroke={DC.white} strokeWidth={5} />
                  <TopDownCar x={180} y={60} w={36} h={72} heading="right" fill={DC.guide} label="PHANH NHẸ" />
                  <line x1={230} y1={60} x2={480} y2={60} stroke={DC.sight} strokeWidth={3} strokeDasharray="8 6" />
                  <text x={355} y={48} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.sight}>
                    Hãm đều — chân trái chưa đạp côn
                  </text>
                </svg>
              ),
            },
            {
              title: 'Khung 2 · Gần dừng hẳn mới đạp hết côn + nới nhẹ phanh giây cuối',
              tag: 'DỪNG ÊM',
              tagTone: 'safe',
              action: 'Khi xe sắp dừng hẳn (sắp rung tắt máy), đạp hết côn và nới nhẹ 1 nhịp phanh ở mét cuối để xe không chúi đầu.',
              visual: (
                <svg viewBox="0 0 600 120" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={24} y={24} width={552} height={72} rx={6} fill={DC.road} />
                  <line x1={500} y1={24} x2={500} y2={96} stroke={DC.white} strokeWidth={5} />
                  <TopDownCar x={445} y={60} w={36} h={72} heading="right" fill={DC.safe} label="DỪNG ÊM" />
                  <text x={240} y={56} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6EE7B7">
                    Đạp hết côn + Về N + Kéo phanh tay (nếu đèn đỏ lâu)
                  </text>
                  <text x={240} y={76} textAnchor="middle" fontSize={10} fill="#E2E8F0">
                    Nới nhẹ phanh mét cuối giúp hành khách không giật người về trước
                  </text>
                </svg>
              ),
            },
          ]}
        />
      );

    case 'traffic-creep-cycle':
      return (
        <svg viewBox="0 0 600 190" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={20} y={22} width={560} height={84} rx={8} fill={DC.road} />
          <line x1={20} y1={64} x2={580} y2={64} stroke={DC.sight} strokeWidth={2} strokeDasharray="12 10" />
          <TopDownCar x={470} y={84} w={30} h={64} heading="right" fill="#64748B" label="XE TRƯỚC" />
          <TopDownCar x={260} y={84} w={30} h={64} heading="right" fill={DC.guide} label="SỐ 1" />
          <line x1={305} y1={84} x2={420} y2={84} stroke="#34D399" strokeWidth={3} strokeDasharray="5 4" />
          <text x={362} y={76} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#6EE7B7">
            Đệm an toàn
          </text>
          {/* Chu kỳ chân trái */}
          <rect x={24} y={120} width={170} height={54} rx={6} fill={DC.safetyBg} stroke={DC.safety} strokeWidth={2} />
          <text x={109} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.safety}>1. Nhích côn tới điểm bắt</text>
          <text x={109} y={160} textAnchor="middle" fontSize={10} fill={DC.muted}>Xe bò chậm 1–2 mét</text>
          <rect x={215} y={120} width={170} height={54} rx={6} fill={DC.guideBg} stroke={DC.guide} strokeWidth={2} />
          <text x={300} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.guide}>2. Đạp côn cắt + trôi nhẹ</text>
          <text x={300} y={160} textAnchor="middle" fontSize={10} fill={DC.muted}>Tránh rà côn liên tục nóng lá</text>
          <rect x={406} y={120} width={170} height={54} rx={6} fill={DC.dangerBg} stroke={DC.danger} strokeWidth={2} />
          <text x={491} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={DC.danger}>3. Dừng hẳn → Phanh + N</text>
          <text x={491} y={160} textAnchor="middle" fontSize={10} fill={DC.muted}>Nghỉ chân trái khi chờ lâu</text>
        </svg>
      );

    case 'hill-start-engine-brake':
      return (
        <StepStripViewer
          dependentNote="Hiệu quả phanh động cơ khác nhau giữa máy xăng nhỏ, máy dầu và xe cũ."
          frames={[
            {
              title: 'Khung 1 · Dừng trên dốc: Kéo phanh tay giữ xe đứng yên',
              tag: 'GIỮ XE',
              tagTone: 'caution',
              action: 'Đạp hết côn + phanh chân dừng gọn, kéo chặt phanh tay (về số 1 sẵn sàng đi).',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <polygon points="40,120 560,120 560,30" fill="#475569" />
                  <g transform="translate(260, 74) rotate(-10)">
                    <rect x={-48} y={-22} width={96} height={32} rx={7} fill={DC.navy} />
                    <circle cx={-30} cy={12} r={10} fill="#0F172A" />
                    <circle cx={30} cy={12} r={10} fill="#0F172A" />
                    <text x={0} y={-2} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
                      PHANH TAY KÉO
                    </text>
                  </g>
                  <text x={150} y={50} fontSize={11} fontWeight={700} fill={DC.danger}>Chống tụt dốc an toàn</text>
                </svg>
              ),
            },
            {
              title: 'Khung 2 · Mớm ga nhẹ & nhả côn tới điểm bắt (đầu xe hơi ngóc)',
              tag: 'TÌM LỰC KÉO',
              tagTone: 'action',
              action: 'Chuyển chân phải sang ga nhẹ, nâng chân trái chậm tới điểm bắt thấy xe rung/ngóc nhẹ.',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <polygon points="40,120 560,120 560,30" fill="#475569" />
                  <g transform="translate(275, 72) rotate(-11)">
                    <rect x={-48} y={-22} width={96} height={32} rx={7} fill={DC.safety} />
                    <circle cx={-30} cy={12} r={10} fill="#0F172A" />
                    <circle cx={30} cy={12} r={10} fill="#0F172A" />
                    <text x={0} y={-2} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.white}>
                      CÔN BÁM + GA
                    </text>
                  </g>
                  <text x={135} y={48} fontSize={11} fontWeight={700} fill={DC.safety}>Giữ yên chân trái!</text>
                </svg>
              ),
            },
            {
              title: 'Khung 3 · Hạ phanh tay dứt khoát & xuống dốc bằng SỐ THẤP',
              tag: 'VƯỢT DỐC',
              tagTone: 'safe',
              action: 'Hạ phanh tay mượt để xe bò lên dốc không tụt. Khi xuống dốc dài: về số 2/1 hãm động cơ — cấm thả mo/cắt côn!',
              visual: (
                <svg viewBox="0 0 600 135" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <polygon points="40,120 300,45 560,120" fill="#475569" />
                  <text x={165} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.safe}>
                    Lên: hạ phanh tay mượt
                  </text>
                  <text x={440} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.danger}>
                    Xuống: SỐ THẤP (CẤM về N)
                  </text>
                  <text x={300} y={108} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
                    Điều 17 Luật 36/2024: Xe XUỐNG dốc phải nhường xe ĐANG LÊN dốc
                  </text>
                </svg>
              ),
            },
          ]}
        />
      );

    /* ==================== NHÓM C: CĂN XE (SPLIT-VIEW!) ==================== */
    case 'bottle-self-calibration':
      return (
        <StepStripViewer
          dependentNote={VEHICLE_DEP}
          frames={[
            {
              title: 'Khung 1 · Đặt chai nước mềm dò đường bánh trái & bánh phải',
              tag: 'SPLIT-VIEW',
              tagTone: 'caution',
              action: 'Đặt 2 chai nhựa mềm trước bánh trái/phải. Ngồi đúng ghế lái ghi nhớ đường ngắm vàng cắt qua taplo/cần gạt mưa → xuống xe kiểm tra tận mắt.',
              visual: (
                <SplitViewFrame
                  dependentNote={VEHICLE_DEP}
                  povContent={
                    <PovCabinShell showRightMirror={true}>
                      <line x1={38} y1={148} x2={125} y2={92} stroke={DC.white} strokeWidth={2} />
                      <line x1={282} y1={148} x2={195} y2={92} stroke={DC.white} strokeWidth={2} />
                      {/* 2 chai nước mềm */}
                      <rect x={96} y={118} width={10} height={20} rx={2} fill="#38BDF8" stroke={DC.navy} strokeWidth={1} />
                      <rect x={212} y={120} width={10} height={20} rx={2} fill="#38BDF8" stroke={DC.navy} strokeWidth={1} />
                      {/* Đường ngắm màu vàng từ mắt */}
                      <line x1={92} y1={192} x2={101} y2={136} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
                      <line x1={92} y1={192} x2={217} y2={136} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
                      <text x={101} y={112} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.sight}>Chai T</text>
                      <text x={217} y={114} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.sight}>Chai P</text>
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
                      <rect x={45} y={10} width={230} height={185} fill="#475569" />
                      <TopDownCar x={160} y={136} w={52} h={94} fill={DC.guide} label="XE BẠN" />
                      {/* Đường chạy của 2 bánh trước */}
                      <line x1={134} y1={10} x2={134} y2={185} stroke={DC.sight} strokeWidth={2} strokeDasharray="5 4" />
                      <line x1={186} y1={10} x2={186} y2={185} stroke={DC.sight} strokeWidth={2} strokeDasharray="5 4" />
                      {/* 2 chai nước mềm đặt đúng vệt bánh */}
                      <circle cx={134} cy={52} r={8} fill="#38BDF8" stroke={DC.navy} strokeWidth={1.5} />
                      <circle cx={186} cy={52} r={8} fill="#38BDF8" stroke={DC.navy} strokeWidth={1.5} />
                      <text x={94} y={55} textAnchor="end" fontSize={9.5} fontWeight={700} fill={DC.white}>Chai bánh T</text>
                      <text x={224} y={55} fontSize={9.5} fontWeight={700} fill={DC.white}>Chai bánh P</text>
                      <text x={160} y={28} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.sight}>
                        Lăn thử xem bánh có chạm đúng chai không
                      </text>
                    </svg>
                  }
                />
              ),
            },
            {
              title: 'Khung 2 · Dò vùng khuất mũi xe bằng chai nước đặt chính giữa',
              tag: 'SPLIT-VIEW',
              tagTone: 'danger',
              action: 'Tiến cực chậm tới khi chai nước trước mũi vừa khuất dưới mép capo → kéo phanh tay, xuống xe đo thực tế.',
              visual: (
                <SplitViewFrame
                  dependentNote={VEHICLE_DEP}
                  povContent={
                    <PovCabinShell showRightMirror={false}>
                      {/* Chai nước sát ngưỡng khuất capo */}
                      <rect x={154} y={128} width={12} height={22} rx={2} fill={DC.danger} stroke={DC.white} strokeWidth={1} />
                      <line x1={92} y1={190} x2={160} y2={136} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
                      <text x={160} y={120} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#FCA5A5">
                        Vừa khuất mép capo!
                      </text>
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
                      <rect x={35} y={145} width={250} height={10} fill="#94A3B8" />
                      {/* Mặt cắt xe */}
                      <rect x={48} y={96} width={118} height={34} rx={6} fill={DC.navy} />
                      <path d="M 74 96 L 94 70 L 146 70 L 158 96 Z" fill={DC.navyLight} />
                      <circle cx={75} cy={134} r={11} fill="#0F172A" />
                      <circle cx={143} cy={134} r={11} fill="#0F172A" />
                      <circle cx={120} cy={83} r={4} fill={DC.sight} />
                      <line x1={120} y1={83} x2={252} y2={145} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
                      <rect x={166} y={124} width={86} height={21} fill={DC.dangerBg} opacity={0.95} />
                      <text x={209} y={138} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.danger}>
                        VÙNG KHUẤT
                      </text>
                      <rect x={250} y={122} width={10} height={23} rx={2} fill="#38BDF8" stroke={DC.navy} strokeWidth={1.2} />
                      <text x={255} y={114} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.navy}>
                        Chai nước
                      </text>
                      <text x={160} y={180} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>
                        XUỐNG XE đo khoảng trống thật từ cản trước!
                      </text>
                    </svg>
                  }
                />
              ),
            },
          ]}
        />
      );

    case 'left-wheel-lane-split':
      return (
        <SplitViewFrame
          dependentNote={VEHICLE_DEP}
          povContent={
            <PovCabinShell showLeftMirror={true} showRightMirror={false}>
              {/* Vạch kẻ trái & phải phối cảnh */}
              <line x1={42} y1={148} x2={132} y2={92} stroke={DC.sight} strokeWidth={3} />
              <line x1={276} y1={148} x2={188} y2={92} stroke={DC.white} strokeWidth={2} />
              {/* Điểm ngắm xa giữa làn */}
              <circle cx={160} cy={92} r={5} fill="#34D399" />
              <line x1={160} y1={134} x2={160} y2={94} stroke="#34D399" strokeWidth={2} strokeDasharray="4 3" />
              <text x={160} y={82} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#6EE7B7">
                Nhìn xa giữa làn
              </text>
              {/* Đường ngắm chân trái */}
              <line x1={92} y1={188} x2={68} y2={138} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="5 3" />
              <text x={82} y={128} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.sight}>
                Mốc bánh T
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
              <rect x={45} y={10} width={230} height={185} fill={DC.road} />
              {/* Vạch tim vàng bên trái */}
              <line x1={108} y1={10} x2={108} y2={195} stroke={DC.sight} strokeWidth={4} />
              <line x1={230} y1={10} x2={230} y2={195} stroke={DC.white} strokeWidth={3} />
              <TopDownCar x={169} y={115} w={50} h={92} fill={DC.safe} label="CÂN LÀN" />
              {/* Khoảng hở đều 2 bên */}
              <line x1={110} y1={115} x2={140} y2={115} stroke="#34D399" strokeWidth={3} />
              <line x1={198} y1={115} x2={228} y2={115} stroke="#34D399" strokeWidth={3} />
              <text x={125} y={104} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#6EE7B7">Đều</text>
              <text x={213} y={104} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#6EE7B7">Đều</text>
              <text x={169} y={32} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
                Bánh trái cách gọn vạch vàng
              </text>
            </svg>
          }
        />
      );

    case 'narrow-gate-mirror-rule':
      return (
        <SplitViewFrame
          dependentNote='Quy tắc "qua gương là qua thân" chỉ đúng khi đi thẳng và không chở hàng nhô ngang.'
          povContent={
            <PovCabinShell showLeftMirror={true} showRightMirror={true}>
              {/* 2 trụ cổng / xe đỗ 2 bên */}
              <rect x={28} y={66} width={34} height={82} fill={DC.danger} opacity={0.85} />
              <rect x={258} y={66} width={34} height={82} fill={DC.danger} opacity={0.85} />
              {/* Khe đi thẳng giữa */}
              <line x1={160} y1={94} x2={160} y2={138} stroke="#34D399" strokeWidth={3} strokeDasharray="5 3" />
              <line x1={74} y1={110} x2={160} y2={110} stroke={DC.sight} strokeWidth={2} strokeDasharray="4 3" />
              <line x1={160} y1={110} x2={246} y2={110} stroke={DC.sight} strokeWidth={2} strokeDasharray="4 3" />
              <text x={160} y={84} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#6EE7B7">
                Chia đều 2 khe gương!
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
              <rect x={20} y={10} width={280} height={185} fill={DC.road} />
              {/* 2 xe đỗ / trụ cổng */}
              <rect x={38} y={32} width={58} height={122} rx={6} fill={DC.dangerBg} stroke={DC.danger} strokeWidth={2} />
              <text x={67} y={96} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>CỘT/XE</text>
              <rect x={224} y={32} width={58} height={122} rx={6} fill={DC.dangerBg} stroke={DC.danger} strokeWidth={2} />
              <text x={253} y={96} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.danger}>CỘT/XE</text>
              {/* Xe đi thẳng giữa khe */}
              <TopDownCar x={160} y={116} w={54} h={92} fill={DC.safe} label="ĐI THẲNG" />
              {/* Mũi tên bề rộng gương */}
              <line x1={98} y1={96} x2={126} y2={96} stroke="#34D399" strokeWidth={3} />
              <line x1={194} y1={96} x2={222} y2={96} stroke="#34D399" strokeWidth={3} />
              <text x={160} y={28} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.white}>
                Đầu gương rộng nhất xe → QUA GƯƠNG = QUA THÂN
              </text>
              <text x={160} y={182} textAnchor="middle" fontSize={9} fontWeight={700} fill={DC.sight}>
                Ngoại lệ: chở hàng nhô ngang / đang bẻ lái
              </text>
            </svg>
          }
        />
      );

    case 'oncoming-narrow-yield':
      return (
        <SplitViewFrame
          dependentNote="Kết hợp Điều 17 Luật 36/2024: nhường xe vào trước, xe phía có vật cản & xe đang lên dốc."
          povContent={
            <PovCabinShell showRightMirror={true}>
              <rect x={22} y={76} width={118} height={60} rx={8} fill="#DC2626" stroke={DC.navy} strokeWidth={1.5} />
              <text x={81} y={110} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.white}>
                XE NGƯỢC
              </text>
              <line x1={270} y1={148} x2={212} y2={92} stroke={DC.sight} strokeWidth={2.5} />
              <text x={242} y={72} textAnchor="middle" fontSize={9} fontWeight={700} fill={DC.sight}>
                Canh gương phải lọt
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
              <rect x={68} y={10} width={184} height={185} fill={DC.road} />
              {/* Túi tránh bên phải */}
              <polygon points="252,70 296,86 296,154 252,170" fill={DC.safeBg} stroke={DC.safe} strokeWidth={2} />
              <text x={274} y={120} textAnchor="middle" fontSize={8} fontWeight={700} fill={DC.safe}>Túi</text>
              <text x={274} y={131} textAnchor="middle" fontSize={8} fontWeight={700} fill={DC.safe}>tránh</text>
              {/* Xe đối diện đi xuống */}
              <TopDownCar x={118} y={66} w={46} h={80} heading="down" fill={DC.danger} label="ĐỐI DIỆN" />
              {/* Xe bạn ép phải dừng gọn */}
              <TopDownCar x={222} y={126} w={46} h={80} heading="up" fill={DC.safe} label="BẠN" />
              <line x1={146} y1={96} x2={192} y2={96} stroke={DC.sight} strokeWidth={2.5} strokeDasharray="4 3" />
              <text x={169} y={88} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.sight}>Hở gương</text>
            </svg>
          }
        />
      );

    /* ==================== NHÓM D: VÔ LĂNG & RẼ ==================== */
    case 'right-turn-offtrack':
      return (
        <StepStripViewer
          dependentNote="Mốc vai/trụ B ngang góc cua tham khảo cho sedan (như Vios); xe trục cơ sở dài hơn cần tiến sâu hơn."
          frames={[
            {
              title: 'Khung 1 · Tiến thẳng cho VAI / TRỤ B ngang góc vỉa hè mới bắt đầu đánh lái',
              tag: 'SPLIT-VIEW · BƯỚC 1',
              tagTone: 'caution',
              action: 'Chậm về số 2/1, nhìn gương phải check xe máy len lên hông. Chưa ngang góc → chưa bẻ lái!',
              visual: (
                <SplitViewFrame
                  dependentNote={VEHICLE_DEP}
                  povContent={
                    <PovCabinShell showRightMirror={true}>
                      <path d="M 190 92 L 296 144 L 320 144 L 320 92 Z" fill={DC.curb} />
                      <line x1={190} y1={92} x2={296} y2={144} stroke={DC.sight} strokeWidth={3} />
                      <text x={242} y={76} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DC.sight}>
                        Góc lề ngang vai/trụ B
                      </text>
                    </PovCabinShell>
                  }
                  topContent={
                    <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
                      <rect x={20} y={18} width={280} height={170} fill={DC.road} />
                      <rect x={175} y={108} width={125} height={80} rx={12} fill={DC.curb} stroke={DC.navy} />
                      {/* Đường mốc trụ B */}
                      <line x1={105} y1={108} x2={182} y2={108} stroke={DC.sight} strokeWidth={3} strokeDasharray="5 3" />
                      <TopDownCar x={126} y={118} w={46} h={84} heading="up" fill={DC.guide} label="TIẾN ĐỦ" />
                      <text x={238} y={150} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.navy}>VỈA HÈ</text>
                      <text x={112} y={38} fontSize={9.5} fontWeight={700} fill={DC.white}>
                        Đủ mốc → Bắt đầu bẻ phải
                      </text>
                    </svg>
                  }
                />
              ),
            },
            {
              title: 'Khung 2 · Đánh lái rẽ phải: bánh sau luôn CẮT TRONG nhỏ hơn bánh trước',
              tag: 'ĐỘ CẮT CUA TRONG',
              tagTone: 'safe',
              action: 'Liếc gương phải thấy bánh sau lướt gọn cách bó vỉa — rẽ sớm sẽ khiến bánh sau leo lề ngay.',
              visual: (
                <svg viewBox="0 0 600 200" className="w-full h-auto rounded bg-white border border-slate-200">
                  <rect x={20} y={16} width={560} height={168} rx={8} fill={DC.road} />
                  <rect x={285} y={102} width={295} height={82} rx={16} fill={DC.curb} stroke={DC.navy} strokeWidth={2} />
                  <text x={432} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill={DC.navy}>BÓ VỈA HÈ GÓC PHẢI</text>
                  {/* Quỹ đạo SAI: rẽ sớm -> bánh sau leo lề (đỏ) */}
                  <path d="M 180 164 Q 210 72 340 62" fill="none" stroke={DC.danger} strokeWidth={3.5} strokeDasharray="6 4" />
                  <text x={135} y={128} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#FCA5A5">✕ Bẻ sớm leo lề</text>
                  {/* Quỹ đạo ĐÚNG: bánh trước (xanh lam) & bánh sau (xanh lá) */}
                  <path d="M 225 166 Q 236 42 480 42" fill="none" stroke="#38BDF8" strokeWidth={3.5} />
                  <path d="M 235 166 Q 272 78 480 68" fill="none" stroke="#34D399" strokeWidth={3.5} />
                  <TopDownCar x={295} y={66} w={36} h={68} angle={55} wheelAngle={18} fill={DC.safe} label="ĐÚNG" />
                  <text x={385} y={32} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#7DD3FC">Cung bánh trước (rộng hơn)</text>
                  <text x={392} y={88} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#6EE7B7">Cung bánh sau (hẹp hơn — cắt trong)</text>
                </svg>
              ),
            },
          ]}
        />
      );

    case 'left-turn-center':
      return (
        <SplitViewFrame
          povContent={
            <PovCabinShell showLeftMirror={true} showRightMirror={false}>
              <rect x={165} y={70} width={52} height={36} rx={5} fill={DC.danger} />
              <text x={191} y={92} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.white}>
                Xe ngược
              </text>
              <path d="M 160 138 Q 145 104 92 94" fill="none" stroke="#34D399" strokeWidth={3} strokeDasharray="5 3" />
              <text x={82} y={76} textAnchor="middle" fontSize={9} fontWeight={700} fill="#6EE7B7">
                Nghiêng qua trụ A trái
              </text>
            </PovCabinShell>
          }
          topContent={
            <svg viewBox="0 0 320 205" className="w-full h-auto rounded bg-[#F8FAFC]">
              <rect x={100} y={10} width={120} height={185} fill={DC.road} />
              <rect x={10} y={56} width={300} height={92} fill={DC.road} />
              <circle cx={160} cy={102} r={8} fill={DC.sight} />
              <text x={160} y={90} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={DC.sight}>Tâm giao lộ</text>
              {/* Sai: cắt góc sớm */}
              <path d="M 185 180 Q 120 140 30 92" fill="none" stroke={DC.danger} strokeWidth={3} strokeDasharray="5 4" />
              <text x={72} y={138} fontSize={8.5} fontWeight={700} fill={DC.danger}>✕ Cắt đầu</text>
              {/* Đúng: vòng qua gần tâm */}
              <path d="M 185 180 Q 185 96 30 82" fill="none" stroke="#34D399" strokeWidth={3.5} />
              <TopDownCar x={186} y={156} w={34} h={60} fill={DC.safe} label="BẠN" />
              <TopDownCar x={132} y={40} w={32} h={56} heading="down" fill={DC.danger} label="NGƯỢC" />
            </svg>
          }
        />
      );

    case 'narrow-gate-turn-2step':
      return (
        <StepStripViewer
          frames={[
            {
              title: 'Khung 1 · Mở rộng góc bên ngoài trước khi rẽ vào cổng hẹp',
              tag: 'MỞ GÓC',
              tagTone: 'action',
              action: 'Nếu cổng bên phải, bám lệch nhẹ sang trái (trong làn an toàn) để tạo góc mở thoáng.',
              visual: (
                <svg viewBox="0 0 600 145" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={20} y={66} width={560} height={68} fill={DC.road} />
                  <rect x={260} y={8} width={110} height={58} fill={DC.safeBg} stroke={DC.safe} strokeWidth={2} />
                  <text x={315} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DC.safe}>CỔNG HẸP</text>
                  <TopDownCar x={140} y={108} w={32} h={64} heading="right" fill={DC.guide} label="MỞ RỘNG" />
                  <path d="M 176 108 Q 275 110 315 58" fill="none" stroke="#34D399" strokeWidth={3.5} strokeDasharray="6 4" />
                  <text x={450} y={104} textAnchor="middle" fontSize={10} fill="#E2E8F0">Tránh ép sát trụ ngay trước khi xoay lái</text>
                </svg>
              ),
            },
            {
              title: 'Khung 2 · Ôm cua chậm số 1, canh song song hông trong & cản ngoài',
              tag: 'THOÁT GỌN',
              tagTone: 'safe',
              action: 'Canh gương phải không chạm trụ trong, liếc góc trước trái không quẹt bờ tường đối diện.',
              visual: (
                <svg viewBox="0 0 600 145" className="w-full h-auto rounded bg-slate-50 border border-slate-200">
                  <rect x={20} y={66} width={560} height={68} fill={DC.road} />
                  <rect x={260} y={8} width={110} height={58} fill={DC.safeBg} stroke={DC.safe} strokeWidth={2} />
                  <rect x={244} y={50} width={16} height={18} fill={DC.navy} />
                  <rect x={370} y={50} width={16} height={18} fill={DC.navy} />
                  <TopDownCar x={315} y={54} w={34} h={62} angle={-12} fill={DC.safe} label="VÀO CỔNG" />
                  <text x={150} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.danger}>Canh cản trước trái</text>
                  <text x={470} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill={DC.safe}>Canh gương phải + trụ</text>
                </svg>
              ),
            },
          ]}
        />
      );

    default:
      return null;
  }
}
