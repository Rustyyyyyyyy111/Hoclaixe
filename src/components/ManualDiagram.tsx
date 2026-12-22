import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { ManualDiagramId } from '../types/manual';
import { renderGroupADDiagram } from './diagrams/groupADDiagrams';
import { renderGroupEHDiagram } from './diagrams/groupEHDiagrams';

interface OvertakeStage {
  label: string;
  status: 'safe' | 'caution' | 'action' | 'danger';
  statusText: string;
  egoX: number;
  egoY: number;
  egoAngle: number;
  truckX: number;
  oncomingX: number;
  note: string;
  action: string;
}

const OVERTAKE_STAGES: OvertakeStage[] = [
  {
    label: 'Giai đoạn 1 · Lùi nhẹ lấy tầm nhìn & về số thấp',
    status: 'caution',
    statusText: '▲ QUAN SÁT',
    egoX: 72,
    egoY: 146,
    egoAngle: 0,
    truckX: 205,
    oncomingX: 590,
    note: 'Không bám sát đuôi xe tải vì sẽ bị che kín đường ngược chiều. Xe đối diện cũng đang chạy ngược về phía bạn.',
    action: 'Giữ khoảng đệm, nhìn thẳng xa, VỀ SỐ THẤP trước nếu xe yếu hoặc chở nặng.',
  },
  {
    label: 'Giai đoạn 2 · Xi nhan trái & kiểm tra điểm mù',
    status: 'caution',
    statusText: '▲ KIỂM TRA',
    egoX: 112,
    egoY: 132,
    egoAngle: -10,
    truckX: 235,
    oncomingX: 550,
    note: 'Kiểm tra vạch đứt (được phép vượt), không có xe nào đang vượt bạn ở phía sau bên trái.',
    action: 'BẬT XI NHAN trái, NHÌN GƯƠNG trái và NGOÁI VAI 1 giây trước khi mở làn.',
  },
  {
    label: 'Giai đoạn 3 · Tăng tốc vượt dứt khoát',
    status: 'action',
    statusText: '● ĐANG VƯỢT',
    egoX: 255,
    egoY: 82,
    egoAngle: 0,
    truckX: 255,
    oncomingX: 500,
    note: 'Nếu xe ngược chiều bất ngờ lao nhanh hơn dự tính hoặc có chướng ngại → PHẢI HỦY VƯỢT ngay, không cố đạp liều.',
    action: 'Tăng ga đều, đi dứt khoát qua ngang thân xe bị vượt (không đi song song rề rà).',
  },
  {
    label: 'Giai đoạn 4 · Đủ khoảng cách mới nhập lại làn',
    status: 'safe',
    statusText: '✓ ĐỦ AN TOÀN',
    egoX: 392,
    egoY: 108,
    egoAngle: 10,
    truckX: 270,
    oncomingX: 465,
    note: 'Chưa thấy trọn đầu xe bị vượt trong gương giữa thì tuyệt đối KHÔNG tạt vào để tránh cắt đầu.',
    action: 'Thấy trọn 2 đèn pha xe sau trong GƯƠNG GIỮA → BẬT XI NHAN phải, nhập làn mượt.',
  },
  {
    label: 'Giai đoạn 5 · Ổn định thẳng làn & tắt xi nhan',
    status: 'safe',
    statusText: '✓ HOÀN TẤT',
    egoX: 445,
    egoY: 146,
    egoAngle: 0,
    truckX: 280,
    oncomingX: 425,
    note: 'Hoàn thành vượt gọn gàng trước khi xe đối diện tới gần — không ép xe nào phải phanh gấp.',
    action: 'TRẢ LÁI thẳng giữa làn, tắt xi nhan và lên lại số phù hợp tốc độ đi đều.',
  },
];

function CarRect({
  x,
  y,
  w,
  h,
  fill,
  label,
  angle = 0,
  dir = 'right',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  label: string;
  angle?: number;
  dir?: 'right' | 'left';
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={7} fill={fill} stroke="#0F2942" strokeWidth={1.5} />
      {/* Kính lái chỉ rõ hướng đầu xe */}
      {dir === 'right' ? (
        <rect x={w / 2 - 14} y={-h / 2 + 5} width={8} height={h - 10} rx={2} fill="#BAE6FD" opacity={0.95} />
      ) : (
        <rect x={-w / 2 + 6} y={-h / 2 + 5} width={8} height={h - 10} rx={2} fill="#FECACA" opacity={0.95} />
      )}
      <text
        x={0}
        y={4}
        textAnchor="middle"
        fontSize={10}
        fontWeight={700}
        fill="#FFFFFF"
        fontFamily="Be Vietnam Pro, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

export const ManualDiagram: React.FC<{ id: ManualDiagramId }> = ({ id }) => {
  const [stageIdx, setStageIdx] = useState(0);

  if (id === 'overtake-5-stage') {
    const st = OVERTAKE_STAGES[stageIdx];
    const badgeColor =
      st.status === 'safe'
        ? 'text-[#047857] bg-[#ECFDF5] border-[#6EE7B7]'
        : st.status === 'action'
          ? 'text-[#0369A1] bg-[#F0F9FF] border-[#7DD3FC]'
          : 'text-[#B84E00] bg-[#FFF8F2] border-[#FDBA74]';

    return (
      <figure className="my-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
          <div className="text-sm font-semibold text-[#0F2942]">
            Sơ đồ kỹ thuật vector · Vượt xe 5 giai đoạn (đường hai chiều)
          </div>
          <span className={`text-xs font-semibold px-2 py-0.5 border rounded ${badgeColor}`}>
            {st.statusText}
          </span>
        </div>

        <div className="p-4 bg-[#F8FAFC]">
          <svg viewBox="0 0 640 220" className="w-full h-auto rounded-lg border border-slate-200 bg-[#E2E8F0]">
            {/* Nền lề cỏ trên/dưới */}
            <rect x={0} y={0} width={640} height={36} fill="#DCFCE7" />
            <rect x={0} y={184} width={640} height={36} fill="#DCFCE7" />
            {/* Mặt đường nhựa */}
            <rect x={0} y={36} width={640} height={148} fill="#334155" />
            {/* Vạch biên */}
            <line x1={0} y1={42} x2={640} y2={42} stroke="#F8FAFC" strokeWidth={2.5} />
            <line x1={0} y1={178} x2={640} y2={178} stroke="#F8FAFC" strokeWidth={2.5} />
            {/* Vạch tim đường nét đứt vàng */}
            <line
              x1={0}
              y1={110}
              x2={640}
              y2={110}
              stroke="#FACC15"
              strokeWidth={3}
              strokeDasharray="18 14"
            />
            {/* Chữ hướng làn */}
            <text x={24} y={62} fontSize={10} fill="#E2E8F0" fontWeight={600}>
              ← LÀN NGƯỢC CHIỀU (xe đối diện đang chạy tới)
            </text>
            <text x={24} y={168} fontSize={10} fill="#E2E8F0" fontWeight={600}>
              LÀN CỦA BẠN →
            </text>

            {/* Vùng tầm nhìn & đường dẫn */}
            {stageIdx === 0 && (
              <polygon
                points={`${st.egoX + 26},${st.egoY - 6} ${st.truckX - 42},48 ${st.truckX - 42},160`}
                fill="#FDBA74"
                opacity={0.28}
              />
            )}
            {stageIdx === 3 && (
              <line
                x1={st.egoX - 24}
                y1={st.egoY}
                x2={st.truckX + 42}
                y2={146}
                stroke="#34D399"
                strokeWidth={2.5}
                strokeDasharray="6 5"
              />
            )}

            {/* Quỹ đạo vượt nét mờ */}
            <path
              d="M 72 146 C 145 146, 150 82, 255 82 C 365 82, 370 146, 450 146"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth={2.5}
              strokeDasharray="6 6"
              opacity={0.75}
            />

            {/* Xe tải bị vượt */}
            <CarRect x={st.truckX} y={146} w={84} h={34} fill="#64748B" label="XE TẢI" dir="right" />
            {/* Xe đối diện */}
            <CarRect x={st.oncomingX} y={74} w={60} h={30} fill="#DC2626" label="ĐỐI DIỆN" dir="left" />
            <line
              x1={st.oncomingX - 34}
              y1={74}
              x2={st.oncomingX - 78}
              y2={74}
              stroke="#FCA5A5"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <polygon
              points={`${st.oncomingX - 84},74 ${st.oncomingX - 72},67 ${st.oncomingX - 72},81`}
              fill="#FCA5A5"
            />

            {/* Xe của bạn */}
            <CarRect
              x={st.egoX}
              y={st.egoY}
              w={58}
              h={30}
              fill="#0284C7"
              label="XE BẠN"
              angle={st.egoAngle}
              dir="right"
            />

            {/* Vùng cảnh báo phía sau xe bạn */}
            <text x={320} y={208} textAnchor="middle" fontSize={11} fontWeight={600} fill="#0F2942">
              Khoảng trống cần đủ cho CẢ đoạn vượt + nhập làn khi xe đối diện cũng đang tiến lại
            </text>
          </svg>

          {/* Vùng điều khiển bước 2 vùng chuẩn giáo dục */}
          <div className="mt-4 flex flex-col gap-3 rounded-lg bg-white border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#0F2942]">{st.label}</div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setStageIdx((s) => Math.max(0, s - 1))}
                  disabled={stageIdx === 0}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-white text-[#0F2942] disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Bước trước
                </button>
                <span className="px-2 text-xs font-mono text-slate-600 tabular-nums">
                  {stageIdx + 1}/{OVERTAKE_STAGES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setStageIdx((s) => Math.min(OVERTAKE_STAGES.length - 1, s + 1))}
                  disabled={stageIdx === OVERTAKE_STAGES.length - 1}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border border-[#0F2942] bg-[#0F2942] text-white disabled:opacity-40 hover:bg-[#173A5E] cursor-pointer"
                >
                  Bước tiếp <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setStageIdx(0)}
                  title="Đặt lại về giai đoạn 1"
                  className="p-1.5 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{st.note}</p>
            <div className="text-sm text-[#075985] bg-[#F0F9FF] border-l-3 border-[#0369A1] px-3 py-2">
              <strong className="font-semibold">Thao tác chính:</strong> {st.action}
            </div>
          </div>
        </div>
        <figcaption className="px-4 py-2 text-xs text-slate-600 border-t border-slate-200 bg-white">
          Nguồn: <strong>Sơ đồ kỹ thuật vector</strong> · Hình minh họa nguyên lý chuyển động tương đối (không áp cứng số mét cho mọi tốc độ).
        </figcaption>
      </figure>
    );
  }

  const extendedNode = renderGroupADDiagram(id) ?? renderGroupEHDiagram(id);

  return (
    <figure className="my-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
        <span className="text-sm font-semibold text-[#0F2942]">
          Sơ đồ trực quan vector · {DIAGRAM_TITLES[id]}
        </span>
        <span className="text-xs font-medium text-slate-500">
          {extendedNode ? 'Split-view / Từng bước' : 'Minh họa chuẩn'}
        </span>
      </div>
      <div className="p-4 bg-[#F8FAFC]">{extendedNode ?? renderStaticDiagram(id)}</div>
      <figcaption className="px-4 py-2 text-xs text-slate-600 border-t border-slate-200 bg-white">
        Nguồn: <strong>Sơ đồ kỹ thuật vector</strong> · {DIAGRAM_CAPTIONS[id]}
      </figcaption>
    </figure>
  );
};

const DIAGRAM_TITLES: Record<ManualDiagramId, string> = {
  // Group A (7)
  'walkaround-6-point': 'Kiểm tra 6 điểm quanh xe trước khi lên lái',
  'seat-posture-side': 'Tư thế ngồi chuẩn: khoảng cách chân & cổ tay 12h',
  'mirror-setup': 'Chỉnh 3 gương chiếu hậu giảm điểm mù',
  'steering-hands': 'Vị trí cầm vô lăng chuẩn 9–3',
  'three-pedals-layout': 'Bố trí 3 bàn đạp & quy tắc chân trái–phải',
  'h-pattern-shifter': 'Sơ đồ hộp số sàn chữ H (1–5 và số lùi R)',
  'cockpit-warning-lamps': 'Đèn cảnh báo taplo: ĐỎ dừng ngay vs VÀNG kiểm tra',
  // Group B (10)
  'clutch-travel-guide': '3 vùng hành trình bàn đạp côn',
  'clutch-bite-stages': '4 nhịp nhả côn qua điểm bắt (bài khởi hành)',
  'launch-4-step-strip': 'Khởi hành số 1 mượt — 4 khung thao tác từng nhịp',
  'clutch-gas-balance': 'Khi nào chỉ dùng côn vs khi nào thêm ga',
  'stall-jerk-diagnosis': 'Quy trình 3 giây khi chết máy',
  'upshift-smooth-flow': 'Chu trình chuyển số êm (cắt côn -> vào số -> nhả êm)',
  'gear-shift-guide': 'Quan hệ giữa tốc độ, lực kéo và số',
  'smooth-stop-sequence': 'Dừng xe êm bằng phanh trước, côn sau (2 khung)',
  'traffic-creep-cycle': 'Bò chậm khi tắc đường (côn nhẹ + giữ đệm)',
  'hill-start-engine-brake': 'Đề-pa ngang dốc (xe sau bám đuôi) & hầm chung cư cua gắt (5 khung)',
  // Group C (8)
  'bottle-self-calibration': 'Tự hiệu chuẩn 3 điểm căn bằng chai nước / cọc mềm (4 khung)',
  'left-wheel-lane-split': 'Canh bánh trái, tránh ổ gà / nắp cống / gờ giảm tốc (3 khung)',
  'right-mirror-curb': 'Gương phải Đúng vs Sai, hố ga & leo/xuống lề chéo (4 khung)',
  'car-footprint-calibration': 'Vùng che khuất đầu xe & tâm bánh',
  'front-stop-distance': 'Khoảng dừng sau xe trước (nhìn thấy 2 bánh sau)',
  'narrow-gate-mirror-rule': 'Lách đường hẹp có xe đậu 2 bên: "qua gương là qua thân" (3 khung)',
  'oncoming-narrow-yield': 'Nhường xe ngược chiều đường hẹp & đường dốc (3 khung)',
  'blind-spot-zones': '4 vùng điểm mù quanh xe ô tô con',
  // Group D (7)
  'steering-micro-adjust': 'Nhìn xa giữ làn & góc chỉnh nhỏ',
  'steering-turn-return': 'Đánh lái kéo–đẩy và đỡ trả thẳng',
  'right-turn-offtrack': 'Độ cắt cua trong bánh sau & mốc vai/trụ B (3 khung)',
  'left-turn-center': 'Rẽ trái mở rộng ôm qua tâm giao lộ',
  'narrow-gate-turn-2step': 'Rẽ vào cổng/ngõ hẹp vuông góc (3 khung)',
  'u-turn-3-point': 'Quay đầu thực chiến: 1 đỏ, 3 đỏ chữ K, phố đông & khuất tầm nhìn (5 khung)',
  'avoid-swerve-danger': 'Ưu tiên phanh thẳng thay vì giật lái gấp',
  // Group E (12)
  'motorbike-sandwich-split': 'Đi giữa dòng xe máy (Split-view + vùng đệm 2 hông)',
  'school-market-blindzone': 'Qua cổng trường / chợ đông: vùng khuất người lao ra',
  'unsigned-yield-right': 'Ngã tư không vòng xuyến — nhường xe bên PHẢI',
  'traffic-light-gridlock': 'Đèn vàng & quy tắc không khóa ngã tư khi đèn xanh',
  'roundabout-yield-vn': 'Nhường đường & thoát làn vòng xuyến (Luật 36/2024/QH15)',
  'police-railway-order': 'Thứ tự CSGT > Đèn > Biển > Vạch & dừng đường sắt >=5 m',
  'parked-door-bus-split': 'Tránh vùng mở cửa xe đỗ & nhường xe buýt rời trạm',
  'priority-vehicle-corridor': 'Tạo hành lang nhường 6 nhóm xe ưu tiên (Điều 27)',
  'lane-arrows-yellow-line': 'Phân biệt vạch vàng tim đường & vạch trắng mũi tên',
  'night-highway-unlit': 'Chạy đêm 18h00–06h00 & tránh xe tối không đèn hậu',
  'highway-merge-exit': 'Nhập làn tăng tốc & tách làn ra cao tốc',
  'sahinh-overview-map': 'Bản đồ tổng quan 11 bài thi sát hạch liên hoàn B',
  // Group F (5)
  'no-overtake-zones': '4 vùng cấm vượt & nguyên tắc vượt bên trái',
  'overtake-5-stage': 'Vượt xe 5 giai đoạn trên đường hai chiều',
  'overtake-5-frames-strip': 'Vượt xe 5 bước tách riêng từng khung lớn',
  'overtake-abort-decision': 'Quyết định tiếp tục hay HỦY VƯỢT ngay',
  'following-distance-matrix': 'Giữ khoảng đệm theo điều kiện mặt đường',
  // Group G (6)
  'reverse-golden-rules': '3 nguyên tắc vàng khi lùi xe số sàn',
  'reverse-straight-correct': 'Lùi thẳng & cách chỉnh vô lăng sửa lệch đuôi',
  'reverse-curve-gate': 'Lùi cong vào cổng — canh cả đầu xe văng',
  'perp-park-steps': '4 bước ghép dọc vào ô đỗ vuông góc',
  'parallel-park-steps': '4 bước ghép ngang song song sát lề',
  'slope-park-wheel-angle': 'Góc đánh bánh trước khi đỗ xe lên / xuống dốc',
  // Group H (12)
  'emergency-brake-straight': 'Phanh khẩn cấp thẳng lái tránh xe tạt đầu',
  'pedestrian-child-cross': 'Nhường người đi bộ khi xe làn bên dừng đột ngột',
  'night-glare-avert': 'Tránh chói đèn pha đối diện bằng cách nhìn mép phải',
  'fog-rain-smoke-pov': 'Xử lý mưa lớn, sương mù & khói rơm rạ giảm tầm nhìn',
  'hydroplane-wet-road': 'Phòng & thoát hiện tượng trượt nước (aquaplaning)',
  'flood-water-depth': 'Đánh giá mực nước ngập an toàn vs nguy cơ thủy kích',
  'fallen-cargo-cattle': 'Tránh hàng rơi đột ngột & gia súc băng ngang đường',
  'tire-blowout-bulge': 'Phát hiện lốp phồng & xử lý nổ lốp giữ thẳng lái',
  'brake-fade-mat-jam': 'Phanh động cơ ngừa cháy phanh & xử lý kẹt thảm ga',
  'engine-overheat-hood': 'Xử lý quá nhiệt động cơ — cấm mở nắp két nóng ngay',
  'highway-breakdown-150m': 'Sự cố trên cao tốc: đặt cảnh báo >=150 m (Điều 25 K2)',
  'drowsy-rest-stop': 'Dấu hiệu buồn ngủ & chu kỳ dừng nghỉ an toàn',
};

const DIAGRAM_CAPTIONS: Record<ManualDiagramId, string> = {
  // Group A (7)
  'walkaround-6-point': 'Đi 1 vòng ngược chiều kim đồng hồ kiểm tra lốp, gương, đèn và gầm trước mỗi chuyến đi.',
  'seat-posture-side': 'Đạp hết côn gối vẫn hơi chùng; cổ tay đặt thoải mái lên đỉnh vô lăng 12h.',
  'mirror-setup': 'Chỉnh gương mở rộng sang làn bên cạnh, chỉ thấy khoảng 1/5–1/4 hông xe mình để giảm điểm mù.',
  'steering-hands': 'Giữ tay cân xứng 9 giờ – 3 giờ, ngón cái tỳ nhẹ vành ngoài để dễ xoay trả chính xác.',
  'three-pedals-layout': 'Chân TRÁI chỉ dùng côn (hoặc gác bàn nghỉ); chân PHẢI xoay gót điều khiển phanh và ga.',
  'h-pattern-shifter': 'Dừng hẳn xe trước khi vào số R. Vị trí lùi R có thể khác nhau tùy hãng/dòng xe.',
  'cockpit-warning-lamps': 'Đèn ĐỎ báo nguy hiểm (dừng kiểm tra sớm); đèn VÀNG cảnh báo kỹ thuật cần đưa đi khám.',
  // Group B (10)
  'clutch-travel-guide': 'Vị trí điểm bắt thay đổi theo từng dòng xe và độ mòn lá côn — cảm nhận xe rung nhẹ là dấu hiệu chính xác nhất.',
  'clutch-bite-stages': 'Nhả côn từ từ tới điểm bắt rồi giữ yên chân trái 2–3 giây để xe lăn bánh mượt trước khi nhả hết và cất chân sang bàn nghỉ.',
  'launch-4-step-strip': 'Tách riêng 4 nhịp khởi hành trên đường bằng: vào số 1 -> nhả tới điểm bắt -> giữ 2–3 giây -> nhả hết cất chân.',
  'clutch-gas-balance': 'Đường bằng tốc độ chậm chỉ cần côn nhẹ; dốc, tải nặng hoặc nhập đường nhanh mới mớm ga.',
  'stall-jerk-diagnosis': 'Bình tĩnh xử lý theo đúng thứ tự: Phanh + Côn → Về N → Đề máy → Vào số 1.',
  'upshift-smooth-flow': 'Lên số khi đủ đà động cơ: nhả ga -> đạp hết côn -> chuyển số dứt khoát -> nhả côn êm.',
  'gear-shift-guide': 'Luôn chọn cấp số tương xứng lực kéo cần thiết, tuyệt đối không ép số cao hay thả trôi mo.',
  'smooth-stop-sequence': 'Dừng từ tốc độ trung bình: phanh giảm tốc trước, đạp côn khi xe gần dừng hẳn để tránh mất phanh động cơ.',
  'traffic-creep-cycle': 'Chấp nhận khoảng hở nhỏ khi tắc đường; chỉ nhả côn nhẹ tới điểm bắt để bò từng nhịp ngắn.',
  'hill-start-engine-brake': 'Đề-pa phanh tay giữ chắc khi bị xe sau bám đuôi; xuống dốc và hầm chung cư hẹp luôn cài số thấp rà phanh nhịp nhàng, canh bánh sau cắt cua trong.',
  // Group C (8)
  'bottle-self-calibration': 'Đặt chai nước/cọc mềm trên sân vắng để tự ghi nhớ mốc bánh trái, bánh phải và mũi xe (phụ thuộc chiều cao ghế & từng xe, ví dụ Vios).',
  'left-wheel-lane-split': 'Điểm ngắm trên taplo/gạt mưa chỉ mang tính tham chiếu — luôn đối chiếu vị trí thật qua gương khi tránh ổ gà, nắp cống, gờ giảm tốc.',
  'right-mirror-curb': 'Trong gương phải thật: thân xe nằm mép TRÁI mặt gương, lề/hố ga nằm bên PHẢI. Khi leo hoặc xuống lề luôn tiếp cận chéo 30–45°, không leo vuông góc.',
  'car-footprint-calibration': 'Từ ghế lái luôn có 1 vùng khuất sát trước mũi xe — phải đặt cọc tiêu hiệu chỉnh trên đúng xe tập.',
  'front-stop-distance': 'Dừng khi vẫn thấy rõ hai bánh sau và một dải mặt đường của xe trước để đủ góc đánh lái thoát khi xe trước chết máy.',
  'narrow-gate-mirror-rule': 'Gương là điểm rộng nhất của thân sedan khi đi thẳng ("qua gương là qua thân"); riêng khi đánh lái cua phải đề phòng bánh sau cắt trong.',
  'oncoming-narrow-yield': 'Theo Điều 17 Luật 36/2024/QH15: xe xuống dốc phải nhường đường cho xe đang lên dốc.',
  'blind-spot-zones': 'Hai trụ A và hai góc 4–5h / 7–8h nằm ngoài vùng phủ gương — cần nghiêng đầu và ngoái vai.',
  // Group D (7)
  'steering-micro-adjust': 'Tốc độ càng cao thì góc xoay chỉnh làn càng phải nhỏ và êm.',
  'steering-turn-return': 'Một tay đẩy, một tay đón — khi mũi xe sắp thẳng thì đỡ vành trả đều.',
  'right-turn-offtrack': 'Bánh sau đi cung nhỏ hơn bánh trước (cắt cua trong). Đợi vai/trụ B ngang góc cua mới đánh lái (phụ thuộc chiều dài cơ sở từng xe).',
  'left-turn-center': 'Tiến qua sát tâm ngã tư rồi mới ôm rẽ trái để không cắt chéo làn xe đối diện.',
  'narrow-gate-turn-2step': 'Mở rộng góc trước khi vào cổng/ngõ vuông góc, kết hợp rà chậm số 1 và liếc gương bên cua canh cả trụ trong lẫn mũi ngoài.',
  'u-turn-3-point': 'Gồm quay đầu 1 đỏ, 3 đỏ (chữ K), phố đông xe máy, nơi khuất tầm nhìn (đi tiếp) và 8 vị trí cấm quay đầu (Điều 15 Luật 36/2024/QH15).',
  'avoid-swerve-danger': 'Phanh thẳng tay lái giữ xe ổn định tốt hơn nhiều so với giật lái mù sang làn bên.',
  // Group E (12)
  'motorbike-sandwich-split': 'Giữ tốc độ đều, chừa khoảng thoát 2 bên và nhìn xa khi lưu thông giữa dòng xe máy Việt Nam.',
  'school-market-blindzone': 'Giảm tốc sâu dưới 20 km/h, đặt sẵn chân chờ bàn phanh khi qua nơi có xe đỗ che tầm nhìn.',
  'unsigned-yield-right': 'Theo Điều 22 Luật 36/2024/QH15: tại ngã tư không có biển vòng xuyến, nhường đường cho xe đi đến từ bên PHẢI.',
  'traffic-light-gridlock': 'Điều 11 K4 Luật 36/2024/QH15: đèn vàng dừng trước vạch; đèn xanh nhưng bên kia ùn tắc thì vẫn chờ không khóa giao lộ.',
  'roundabout-yield-vn': 'Theo Điều 22 Luật 36/2024/QH15: có biển vòng xuyến R.303 nhường TRÁI; không có biển nhường PHẢI; lỡ lối đi thêm 1 vòng.',
  'police-railway-order': 'Thứ tự ưu tiên hiệu lệnh: CSGT > Đèn > Biển > Vạch. Dừng cách ray đường sắt gần nhất >=5 m khi có tín hiệu.',
  'parked-door-bus-split': 'Chừa khoảng hở >=1 m cạnh xe đỗ phòng mở cửa bất ngờ; nhường xe buýt bật xi nhan rời trạm.',
  'priority-vehicle-corridor': 'Theo Điều 27 Luật 36/2024/QH15: giảm tốc, dạt sát lề phải tạo hành lang cho 6 nhóm xe ưu tiên phát tín hiệu.',
  'lane-arrows-yellow-line': 'Vạch vàng chia 2 chiều ngược nhau; vạch trắng chia các làn cùng chiều — chọn đúng làn mũi tên sớm.',
  'night-highway-unlit': 'Điều 20 Luật 36/2024/QH15: bật đèn chiếu sáng 18h00–06h00; luôn giữ tốc độ phanh kịp trong tầm đèn cốt.',
  'highway-merge-exit': 'Dùng trọn làn tăng tốc trước khi nhập; lỡ lối ra tuyệt đối không dừng hoặc lùi trên cao tốc.',
  'sahinh-overview-map': 'Trình tự 11 bài thi sát hạch lái xe hạng B — bố trí thực tế khác nhau tùy từng trung tâm sát hạch.',
  // Group F (5)
  'no-overtake-zones': 'Điều 14 Luật 36/2024/QH15: không vượt tại cầu hẹp, hầm, đường cong/dốc khuất tầm nhìn, giao lộ và đường sắt.',
  'overtake-5-stage': 'Luôn chừa khoảng trống cho cả chiều vượt lẫn xe đối diện đang chạy tới.',
  'overtake-5-frames-strip': '5 bước tách khung lớn: mở tầm nhìn -> xi nhan/ngoái vai -> tăng tốc dứt khoát -> thấy đủ 2 đèn xe sau mới nhập -> trả thẳng.',
  'overtake-abort-decision': 'Chỉ cần có 1 yếu tố nghi ngờ (xe ngược chiều, xe trước tăng ga, vật cản) là HỦY VƯỢT ngay.',
  'following-distance-matrix': 'Khoảng cách đệm tăng rõ rệt khi trời mưa, xe nặng tải hoặc chạy ban đêm (xem thêm bảng khoảng cách tối thiểu TT 38/2024 ở bài F.5).',
  // Group G (6)
  'reverse-golden-rules': 'Lùi càng chậm càng dễ sửa; dừng hẳn mới vào R; nhớ luôn liếc cả 2 góc mũi xe văng ngoài.',
  'reverse-straight-correct': 'Muốn đuôi xe kéo về bên nào khi lùi thì xoay nhẹ vô lăng về phía đó, thẳng lại thì trả thẳng.',
  'reverse-curve-gate': 'Khi đánh lái lùi, đuôi chui vào trong còn mũi đầu xe văng rộng sang hướng đối diện.',
  'perp-park-steps': 'Mở góc thoáng trước ô, lùi chậm canh đều hai gương; lệch thì tiến thẳng lên cân lại.',
  'parallel-park-steps': 'Lùi nghiêng 45 độ → trả thẳng lùi sâu → đánh hết trái cho xe song song lề.',
  'slope-park-wheel-angle': 'Lên dốc đánh bánh RA ngoài; xuống dốc đánh bánh VÀO lề; luôn kéo chắc phanh tay và cài số hỗ trợ (1 hoặc R).',
  // Group H (12)
  'emergency-brake-straight': 'Giữ thẳng tay lái, đạp phanh dứt khoát và đạp côn khi xe gần dừng (sát chết máy); không giật lái mù sang làn ngược chiều.',
  'pedestrian-child-cross': 'Thấy xe làn bên dừng sát vạch đi bộ: BẮT BUỘC dừng lại chờ, không vượt mù qua vạch.',
  'night-glare-avert': 'Không nhìn thẳng đèn pha xe đối diện; hạ pha, giảm ga và nhìn chếch xuống vạch mép lề phải.',
  'fog-rain-smoke-pov': 'Bật đèn cốt + sương mù, tuyệt đối không bật pha xa gây lóa phản ngược trong sương/mưa dày.',
  'hydroplane-wet-road': 'Khi cảm giác vô lăng nhẹ bẫng trên mặt nước: nhả ga từ từ, giữ thẳng lái chờ lốp bám lại.',
  'flood-water-depth': 'Chết máy giữa nước sâu TUYỆT ĐỐI KHÔNG ĐỀ LẠI để tránh thủy kích hư hỏng động cơ.',
  'fallen-cargo-cattle': 'Phanh thẳng hạ tốc độ trước khi tránh vật rơi; không bấm còi to liên tục làm gia súc hoảng loạn.',
  'tire-blowout-bulge': 'Lốp phồng rộp phải thay ngay. Khi nổ lốp lúc chạy: giữ chặt vô lăng thẳng, nhả ga từ từ, không phanh gấp.',
  'brake-fade-mat-jam': 'Xuống dốc dài dùng số thấp hãm tốc. Thảm lót kẹt chân ga: đạp sát côn ngay, đẩy về N rồi phanh tấp lề.',
  'engine-overheat-hood': 'Tắt điều hòa, tấp lề tắt máy chờ nguội hẳn — tuyệt đối không mở nắp két nước khi động cơ còn nóng.',
  'highway-breakdown-150m': 'Điều 25 K2 Luật 36/2024/QH15: bật cảnh báo, đặt biển tam giác phía sau >=150 m và rời khỏi xe đứng ngoài lan can.',
  'drowsy-rest-stop': 'Cà phê hay mở kính chỉ tỉnh tạm thời; buồn ngủ phải vào trạm nghỉ chợp mắt an toàn 15–20 phút.',
};

function renderStaticDiagram(id: ManualDiagramId): React.ReactNode {
  switch (id) {
    case 'mirror-setup':
      return (
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* Góc nhìn 3 gương */}
          <polygon points="270,115 110,15 215,15" fill="#E0F2FE" opacity={0.85} />
          <polygon points="330,115 385,15 490,15" fill="#E0F2FE" opacity={0.85} />
          <polygon points="300,110 240,10 360,10" fill="#ECFDF5" opacity={0.7} />
          {/* Xe */}
          <rect x={265} y={70} width={70} height={115} rx={12} fill="#0F2942" />
          <rect x={275} y={88} width={50} height={24} rx={4} fill="#BAE6FD" />
          <rect x={277} y={145} width={46} height={18} rx={4} fill="#BAE6FD" />
          {/* Vùng hông xe nhỏ trong gương */}
          <text x={170} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0369A1">
            GƯƠNG TRÁI
          </text>
          <text x={170} y={56} textAnchor="middle" fontSize={10} fill="#334155">
            1/5 thân xe + mở làn trái
          </text>
          <text x={430} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0369A1">
            GƯƠNG PHẢI
          </text>
          <text x={430} y={56} textAnchor="middle" fontSize={10} fill="#334155">
            1/5 thân xe + mở làn phải
          </text>
          <text x={300} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill="#047857">
            GƯƠNG GIỮA
          </text>
          <text x={300} y={48} textAnchor="middle" fontSize={10} fill="#334155">
            Trọn kính hậu
          </text>
          {/* Chú thích điểm mù */}
          <polygon points="265,140 165,205 235,205" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="4 3" />
          <polygon points="335,140 365,205 435,205" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="4 3" />
          <text x={200} y={196} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#B91C1C">
            ĐIỂM MÙ
          </text>
          <text x={400} y={196} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#B91C1C">
            ĐIỂM MÙ
          </text>
        </svg>
      );

    case 'steering-hands':
      return (
        <svg viewBox="0 0 600 210" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <circle cx={210} cy={105} r={74} fill="none" stroke="#0F2942" strokeWidth={16} />
          <circle cx={210} cy={105} r={22} fill="#1E3A5F" />
          <line x1={136} y1={105} x2={188} y2={105} stroke="#0F2942" strokeWidth={12} />
          <line x1={232} y1={105} x2={284} y2={105} stroke="#0F2942" strokeWidth={12} />
          <line x1={210} y1={127} x2={210} y2={178} stroke="#0F2942" strokeWidth={12} />
          {/* Vị trí tay 9h & 3h */}
          <circle cx={136} cy={105} r={14} fill="#D95F02" opacity={0.95} />
          <circle cx={284} cy={105} r={14} fill="#D95F02" opacity={0.95} />
          <text x={136} y={109} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FFF">
            9h
          </text>
          <text x={284} y={109} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FFF">
            3h
          </text>
          <text x={210} y={20} textAnchor="middle" fontSize={11} fontWeight={700} fill="#64748B">
            12h (mốc thẳng)
          </text>
          <rect x={340} y={32} width={230} height={146} rx={10} fill="#F8FAFC" stroke="#CBD5E1" />
          <text x={358} y={58} fontSize={13} fontWeight={700} fill="#0F2942">
            3 nguyên tắc cầm tay lái
          </text>
          <text x={358} y={86} fontSize={12} fill="#334155">
            1. Hai tay đối xứng 9–3 (hoặc 10–2).
          </text>
          <text x={358} y={114} fontSize={12} fill="#334155">
            2. Ngón cái tỳ ngoài chấu vô lăng.
          </text>
          <text x={358} y={142} fontSize={12} fill="#B91C1C" fontWeight={600}>
            3. Không thò tay vào lòng chấu.
          </text>
        </svg>
      );

    case 'clutch-gas-balance':
      return (
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#7DD3FC] bg-[#F0F9FF] p-4">
            <div className="text-sm font-bold text-[#075985] mb-2 flex items-center gap-1.5">
              <Info className="w-4 h-4" /> CHỈ DÙNG CÔN (ít/không ga)
            </div>
            <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-4">
              <li>Khởi hành chậm trên mặt đường bằng, vắng xe.</li>
              <li>Bò từng mét khi tắc đường ở số 1.</li>
              <li>Lùi xe chầm chậm vào cổng hoặc chuồng đỗ.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-[#FDBA74] bg-[#FFF8F2] p-4">
            <div className="text-sm font-bold text-[#B84E00] mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> PHỐI HỢP CÔN RA + GA VÀO
            </div>
            <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-4">
              <li>Khởi hành nhanh gọn ở ngã tư đông.</li>
              <li>Xe chở đủ người, bật điều hòa hoặc máy nhỏ yếu.</li>
              <li>Lên dốc cầu, dốc hầm hoặc mặt đường gồ ghề.</li>
            </ul>
          </div>
        </div>
      );

    case 'stall-jerk-diagnosis':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
          {[
            ['1', 'ĐẠP PHANH + CÔN', 'Giữ xe đứng gọn an toàn', '#DC2626', '#FEF2F2'],
            ['2', 'VỀ SỐ N', 'Đảm bảo xe không kẹt số', '#B84E00', '#FFF8F2'],
            ['3', 'ĐỀ LẠI MÁY', 'Bình tĩnh vặn chìa/bấm nút', '#0369A1', '#F0F9FF'],
            ['4', 'VÀO SỐ 1 ĐI', 'Nhả côn chậm hơn nhịp trước', '#047857', '#ECFDF5'],
          ].map(([num, title, desc, color, bg]) => (
            <div
              key={num}
              style={{ backgroundColor: bg, borderColor: color }}
              className="rounded-lg border-t-4 border p-3"
            >
              <div style={{ color }} className="text-xs font-mono font-bold mb-1">
                BƯỚC {num}
              </div>
              <div className="text-sm font-bold text-[#0F2942]">{title}</div>
              <div className="text-xs text-slate-600 mt-1">{desc}</div>
            </div>
          ))}
        </div>
      );

    case 'gear-shift-guide':
      return (
        <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {[
            ['Số 1', 'Khởi hành, dốc gắt', 110, '#DC2626'],
            ['Số 2', 'Đông đúc, cua hẹp', 88, '#D95F02'],
            ['Số 3', 'Phố thoáng, đều', 68, '#0284C7'],
            ['Số 4', 'Ngoài phố ổn định', 50, '#0369A1'],
            ['Số 5', 'Đường trường/cao tốc', 34, '#047857'],
          ].map(([gear, use, h, col], i) => {
            const x = 42 + i * 108;
            const barH = Number(h);
            return (
              <g key={String(gear)}>
                <rect x={x} y={132 - barH} width={78} height={barH} rx={6} fill={String(col)} />
                <text x={x + 39} y={122 - barH} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0F2942">
                  {gear}
                </text>
                <text x={x + 39} y={154} textAnchor="middle" fontSize={10} fontWeight={600} fill="#334155">
                  {use}
                </text>
              </g>
            );
          })}
          <text x={300} y={175} textAnchor="middle" fontSize={10.5} fill="#64748B">
            Số càng thấp: LỰC KÉO càng mạnh (tốc độ chậm) · Số càng cao: ÊM & TIẾT KIỆM (khi đã đủ lực)
          </text>
        </svg>
      );

    case 'car-footprint-calibration':
      return (
        <svg viewBox="0 0 600 180" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* Vùng khuất đầu xe nhìn từ ghế lái */}
          <rect x={45} y={138} width={520} height={6} fill="#94A3B8" />
          {/* Xe mặt cắt ngang */}
          <rect x={95} y={84} width={190} height={38} rx={8} fill="#0F2942" />
          <path d="M 135 84 L 165 54 L 245 54 L 268 84 Z" fill="#1E3A5F" />
          <circle cx={136} cy={126} r={14} fill="#334155" stroke="#0F2942" strokeWidth={3} />
          <circle cx={246} cy={126} r={14} fill="#334155" stroke="#0F2942" strokeWidth={3} />
          {/* Mắt người lái */}
          <circle cx={210} cy={69} r={5} fill="#FACC15" />
          {/* Tia nhìn tới mặt đất */}
          <line x1={210} y1={69} x2={415} y2={138} stroke="#D95F02" strokeWidth={2.5} strokeDasharray="6 4" />
          {/* Vùng khuất */}
          <rect x={285} y={116} width={130} height={22} fill="#FEE2E2" opacity={0.9} />
          <text x={350} y={131} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#B91C1C">
            VÙNG KHUẤT MŨI XE
          </text>
          {/* Cọc tiêu */}
          <polygon points="445,138 455,102 465,138" fill="#F97316" />
          <text x={455} y={93} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#B84E00">
            Cọc tiêu thử
          </text>
          <text x={300} y={165} textAnchor="middle" fontSize={11} fill="#334155">
            Chiều dài vùng khuất thay đổi theo từng xe và độ cao ghế ngồi → phải đặt cọc tiêu đo thực tế!
          </text>
        </svg>
      );

    case 'blind-spot-zones':
      return (
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* 4 vùng điểm mù màu đỏ nhạt */}
          <polygon points="278,76 175,18 228,18" fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 3" />
          <polygon points="322,76 372,18 425,18" fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 3" />
          <polygon points="266,125 145,190 225,205" fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 3" />
          <polygon points="334,125 375,205 455,190" fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 3" />
          <rect x={268} y={64} width={64} height={106} rx={12} fill="#0F2942" />
          <rect x={277} y={82} width={46} height={22} rx={4} fill="#BAE6FD" />
          <text x={205} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill="#B91C1C">
            TRỤ A TRÁI
          </text>
          <text x={395} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill="#B91C1C">
            TRỤ A PHẢI
          </text>
          <text x={180} y={180} textAnchor="middle" fontSize={10} fontWeight={700} fill="#B91C1C">
            ĐIỂM MÙ 7–8h
          </text>
          <text x={420} y={180} textAnchor="middle" fontSize={10} fontWeight={700} fill="#B91C1C">
            ĐIỂM MÙ 4–5h
          </text>
          <text x={300} y={208} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#0F2942">
            Rẽ: nghiêng đầu qua trụ A · Chuyển làn: ngoái nhanh qua vai
          </text>
        </svg>
      );

    case 'steering-micro-adjust':
      return (
        <svg viewBox="0 0 600 165" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={20} y={35} width={560} height={95} fill="#334155" rx={8} />
          <line x1={20} y1={82} x2={580} y2={82} stroke="#FACC15" strokeWidth={2.5} strokeDasharray="16 12" />
          {/* Đường sai zig-zag */}
          <path d="M 60 112 Q 150 52, 240 112 T 420 112" fill="none" stroke="#FCA5A5" strokeWidth={3} strokeDasharray="6 4" />
          {/* Đường đúng nhẹ nhàng */}
          <path d="M 60 112 C 180 112, 220 102, 540 102" fill="none" stroke="#34D399" strokeWidth={4} />
          <text x={300} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#0F2942">
            Xanh: nhìn xa + chỉnh nhẹ ổn định · Đỏ: nhìn gần + đánh lái giật cục
          </text>
          <text x={300} y={150} textAnchor="middle" fontSize={11} fill="#334155">
            Phát hiện lệch sớm thì chỉ cần xoay vô lăng 5–10 độ rồi trả thẳng ngay
          </text>
        </svg>
      );

    case 'steering-turn-return':
      return (
        <svg viewBox="0 0 600 175" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <circle cx={155} cy={88} r={54} fill="none" stroke="#0F2942" strokeWidth={12} />
          <path d="M 110 120 A 54 54 0 0 1 110 56" fill="none" stroke="#0369A1" strokeWidth={6} />
          <path d="M 200 56 A 54 54 0 0 1 200 120" fill="none" stroke="#D95F02" strokeWidth={6} />
          <text x={155} y={92} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0F2942">
            Kéo – Đẩy
          </text>
          <text x={155} y={160} textAnchor="middle" fontSize={11} fill="#334155">
            Một tay đẩy lên, tay kia đón kéo
          </text>
          <rect x={285} y={32} width={285} height={112} rx={10} fill="#F8FAFC" stroke="#CBD5E1" />
          <text x={305} y={60} fontSize={13} fontWeight={700} fill="#0F2942">
            Khi trả lái thoát cua:
          </text>
          <text x={305} y={88} fontSize={12} fill="#047857" fontWeight={600}>
            ✓ Chủ động đỡ nhẹ vành để lái hồi mượt.
          </text>
          <text x={305} y={116} fontSize={12} fill="#B91C1C" fontWeight={600}>
            ✕ Không buông hẳn hai tay cho vô lăng tự xoay.
          </text>
        </svg>
      );

    case 'u-turn-3-point':
      return (
        <svg viewBox="0 0 600 190" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={20} y={24} width={560} height={140} fill="#475569" rx={6} />
          <line x1={20} y1={94} x2={580} y2={94} stroke="#FACC15" strokeWidth={2} strokeDasharray="14 10" />
          {/* 3 đỏ */}
          <path d="M 105 135 Q 200 135, 255 52" fill="none" stroke="#38BDF8" strokeWidth={4} />
          <path d="M 255 52 Q 305 100, 385 135" fill="none" stroke="#FDBA74" strokeWidth={4} strokeDasharray="7 4" />
          <path d="M 385 135 Q 280 65, 115 56" fill="none" stroke="#34D399" strokeWidth={4} />
          <circle cx={105} cy={135} r={10} fill="#0284C7" />
          <text x={105} y={139} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FFF">1</text>
          <circle cx={255} cy={52} r={10} fill="#D95F02" />
          <text x={255} y={56} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FFF">2</text>
          <circle cx={385} cy={135} r={10} fill="#047857" />
          <text x={385} y={139} textAnchor="middle" fontSize={10} fontWeight={700} fill="#FFF">3</text>
          <text x={300} y={180} textAnchor="middle" fontSize={11} fontWeight={600} fill="#0F2942">
            Đỏ 1: Tiến hết trái → Dừng · Đỏ 2: Lùi hết phải → Dừng · Đỏ 3: Tiến thoát vào đúng làn
          </text>
        </svg>
      );

    case 'avoid-swerve-danger':
      return (
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#6EE7B7] bg-[#ECFDF5] p-4">
            <div className="text-sm font-bold text-[#065F46] mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> NÊN LÀM: Phanh thẳng trước
            </div>
            <p className="text-sm text-slate-700">
              Giữ thẳng vô lăng, <strong>PHANH DỨT KHOÁT</strong> để hạ tốc độ xuống thấp nhất. Chỉ nhích lái tránh khi mắt thấy làn bên cạnh thật sự trống.
            </p>
          </div>
          <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-4">
            <div className="text-sm font-bold text-[#B91C1C] mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> CẤM LÀM: Giật lái mù ở tốc độ cao
            </div>
            <p className="text-sm text-slate-700">
              Bẻ mạnh vô lăng sang trái khi chưa kiểm tra gương rất dễ khiến xe mất lái, lật xe hoặc đâm trực diện làn ngược chiều.
            </p>
          </div>
        </div>
      );

    case 'highway-merge-exit':
      return (
        <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={15} y={24} width={570} height={92} fill="#334155" />
          <line x1={15} y1={70} x2={585} y2={70} stroke="#F8FAFC" strokeWidth={2} strokeDasharray="16 12" />
          {/* Làn nhập */}
          <polygon points="15,158 190,116 260,116 15,172" fill="#475569" />
          <path d="M 35 160 L 175 122 L 285 96" fill="none" stroke="#38BDF8" strokeWidth={4} />
          <text x={115} y={108} fontSize={10.5} fontWeight={700} fill="#7DD3FC">
            Tăng tốc khớp nhịp → nhập
          </text>
          {/* Làn thoát */}
          <polygon points="360,116 420,116 585,158 585,172" fill="#475569" />
          <path d="M 325 96 L 430 122 L 560 158" fill="none" stroke="#34D399" strokeWidth={4} />
          <text x={450} y={108} fontSize={10.5} fontWeight={700} fill="#6EE7B7">
            Xi nhan → giảm tốc ở làn ra
          </text>
          <text x={300} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill="#F8FAFC">
            CAO TỐC — KHÔNG DỪNG, KHÔNG LÙI, KHÔNG QUAY ĐẦU
          </text>
        </svg>
      );

    case 'overtake-abort-decision':
      return (
        <div className="space-y-3">
          <div className="rounded-lg bg-[#0F2942] text-white text-center px-4 py-2.5 text-sm font-bold">
            Đang mở làn vượt — có dấu hiệu xe đối diện gần / xe trước tăng ga / vật cản?
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-lg border-2 border-[#DC2626] bg-[#FEF2F2] p-4">
              <div className="text-sm font-bold text-[#B91C1C] mb-1">▲ CÓ (hoặc KHÔNG CHẮC)</div>
              <p className="text-sm text-slate-800 leading-relaxed">
                <strong>HỦY VƯỢT NGAY:</strong> nhả ga, phanh nhẹ đều, đánh lái mượt lùi trả về đúng khe trống sau đuôi xe trước. Tắt xi nhan trái.
              </p>
            </div>
            <div className="rounded-lg border-2 border-[#047857] bg-[#ECFDF5] p-4">
              <div className="text-sm font-bold text-[#065F46] mb-1">✓ KHÔNG — ĐƯỜNG TRỐNG DƯ RÕ</div>
              <p className="text-sm text-slate-800 leading-relaxed">
                Tiếp tục tăng ga dứt khoát vượt qua. Chỉ nhập lại làn khi thấy <strong>trọn đầu xe sau trong gương giữa</strong>.
              </p>
            </div>
          </div>
        </div>
      );

    case 'following-distance-matrix':
      return (
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { label: 'Đường khô, ban ngày', dist: 'Đệm tiêu chuẩn', note: 'Đếm mốc thời gian đủ rộng khi xe trước qua cột mốc.', color: 'border-[#047857] bg-[#ECFDF5] text-[#065F46]' },
            { label: 'Trời mưa / đường ướt', dist: 'Kéo giãn XA HƠN', note: 'Mặt đường giảm độ bám, quãng phanh dài rõ rệt.', color: 'border-[#D95F02] bg-[#FFF8F2] text-[#B84E00]' },
            { label: 'Chở nặng / đêm / sương', dist: 'Kéo giãn RẤT XA', note: 'Tầm nhìn ngắn + xe nặng quán tính phanh lớn hơn.', color: 'border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]' },
          ].map((item) => (
            <div key={item.label} className={`rounded-lg border-t-4 border p-3.5 ${item.color}`}>
              <div className="text-xs font-semibold uppercase tracking-wide">{item.label}</div>
              <div className="text-base font-bold mt-1 text-[#0F2942]">{item.dist}</div>
              <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      );

    case 'reverse-curve-gate':
      return (
        <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <rect x={20} y={115} width={560} height={50} fill="#475569" />
          <rect x={240} y={16} width={120} height={99} fill="#CBD5E1" stroke="#0F2942" strokeWidth={2} />
          <rect x={225} y={96} width={16} height={22} fill="#0F2942" />
          <rect x={359} y={96} width={16} height={22} fill="#0F2942" />
          <path d="M 460 140 Q 320 140, 300 48" fill="none" stroke="#38BDF8" strokeWidth={4} strokeDasharray="7 4" />
          <CarRect x={385} y={136} w={60} h={28} fill="#0284C7" label="LÙI R" angle={16} dir="right" />
          <text x={300} y={38} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0F2942">
            CỔNG NHÀ
          </text>
          <text x={135} y={85} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#B91C1C">
            ⚠ Đầu xe văng rộng phía ngoài!
          </text>
          <text x={490} y={85} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0369A1">
            Canh sát trụ cổng bên trong
          </text>
        </svg>
      );

    case 'perp-park-steps':
      return (
        <svg viewBox="0 0 600 185" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* 3 ô đỗ */}
          <rect x={160} y={14} width={90} height={92} fill="#E2E8F0" stroke="#64748B" />
          <rect x={255} y={14} width={90} height={92} fill="#DCFCE7" stroke="#047857" strokeWidth={2.5} />
          <rect x={350} y={14} width={90} height={92} fill="#E2E8F0" stroke="#64748B" />
          <text x={300} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fill="#065F46">
            Ô ĐỖ
          </text>
          {/* Quỹ đạo */}
          <path d="M 135 148 L 285 148 Q 375 148, 395 128" fill="none" stroke="#D95F02" strokeWidth={3} strokeDasharray="5 4" />
          <path d="M 395 128 Q 315 125, 300 48" fill="none" stroke="#0284C7" strokeWidth={4} />
          <text x={300} y={175} textAnchor="middle" fontSize={11} fontWeight={600} fill="#0F2942">
            1. Qua ô đỗ → 2. Mở mũi chéo ~45° → 3. Lùi số R canh đều 2 gương → 4. Lệch thì tiến thẳng cân lại
          </text>
        </svg>
      );

    case 'parallel-park-steps':
      return (
        <svg viewBox="0 0 600 180" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* Bó vỉa */}
          <rect x={20} y={16} width={560} height={24} fill="#CBD5E1" />
          <text x={300} y={32} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#334155">
            VỈA HÈ / LỀ ĐƯỜNG
          </text>
          <CarRect x={140} y={68} w={84} h={34} fill="#64748B" label="XE SAU" dir="right" />
          <CarRect x={420} y={68} w={84} h={34} fill="#64748B" label="XE TRƯỚC" dir="right" />
          {/* Khe đỗ */}
          <rect x={225} y={44} width={110} height={48} fill="#ECFDF5" stroke="#047857" strokeWidth={2} strokeDasharray="6 4" />
          {/* Xe mình */}
          <path d="M 420 124 Q 355 124, 325 96 Q 305 68, 280 68" fill="none" stroke="#0284C7" strokeWidth={4} />
          <CarRect x={420} y={124} w={74} h={32} fill="#0284C7" label="VỊ TRÍ 1" dir="right" />
          <text x={300} y={166} textAnchor="middle" fontSize={11} fontWeight={600} fill="#0F2942">
            Song song xe trước → Lùi phải chéo ~45° → Trả thẳng lùi sâu → Đánh trái song song lề
          </text>
        </svg>
      );

    case 'clutch-travel-guide':
      return (
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <text x={300} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0F2942">
            3 VÙNG HÀNH TRÌNH BÀN ĐẠP CÔN (CHÂN TRÁI)
          </text>
          {/* Thanh hành trình côn */}
          <rect x={45} y={56} width={165} height={54} rx={6} fill="#E0F2FE" stroke="#0369A1" strokeWidth={2} />
          <rect x={218} y={56} width={164} height={54} rx={6} fill="#FFF7ED" stroke="#D95F02" strokeWidth={2.5} />
          <rect x={390} y={56} width={165} height={54} rx={6} fill="#ECFDF5" stroke="#047857" strokeWidth={2} />
          <text x={127} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#075985">
            1. ĐẠP SÁT SÀN
          </text>
          <text x={127} y={96} textAnchor="middle" fontSize={10.5} fill="#334155">
            Ngắt hoàn toàn (vào số / dừng)
          </text>
          <text x={300} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#B84E00">
            2. ĐIỂM BẮT (CÔN BÁM)
          </text>
          <text x={300} y={96} textAnchor="middle" fontSize={10.5} fill="#7C2D12">
            Xe rung nhẹ, bắt đầu kéo
          </text>
          <text x={472} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#065F46">
            3. NHẢ HẾT CÔN
          </text>
          <text x={472} y={96} textAnchor="middle" fontSize={10.5} fill="#334155">
            Cất chân sang bàn nghỉ trái
          </text>
          {/* Mũi tên chiều nhả côn */}
          <line x1={70} y1={126} x2={520} y2={126} stroke="#0F2942" strokeWidth={2.5} />
          <polygon points="530,126 516,119 516,133" fill="#0F2942" />
          <text x={300} y={145} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#0F2942">
            Chiều nhả chân trái từ từ khi khởi hành → qua điểm bắt GIỮ 2–3 giây rồi mới nhả nốt
          </text>
          {/* Khung cảnh báo phụ thuộc xe */}
          <rect x={45} y={160} width={510} height={46} rx={6} fill="#FEF2F2" stroke="#FCA5A5" />
          <text x={300} y={180} textAnchor="middle" fontSize={11} fontWeight={700} fill="#B91C1C">
            ⚠ PHỤ THUỘC TỪNG XE: Độ cao điểm bắt thay đổi theo dòng xe & độ mòn lá côn.
          </text>
          <text x={300} y={197} textAnchor="middle" fontSize={10.5} fill="#7F1D1D">
            Không gác chân lên bàn côn khi chạy đều · Không rà côn giữ xe đứng yên trên dốc lâu.
          </text>
        </svg>
      );

    case 'clutch-bite-stages':
      return (
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          <text x={300} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0F2942">
            4 NHỊP CHÂN TRÁI ĐÚNG KHI KHỞI HÀNH SỐ 1
          </text>
          {[
            { x: 24, num: 'NHỊP 1', title: 'Đạp hết côn', desc: 'Chân trái ép sát sàn.\nVào số 1 chắc tay.', col: '#0369A1', bg: '#F0F9FF', pedalY: 132 },
            { x: 168, num: 'NHỊP 2', title: 'Nâng tới điểm bắt', desc: 'Đợi đầu xe rung nhẹ\nvà nhích tới từ từ.', col: '#D95F02', bg: '#FFF7ED', pedalY: 108 },
            { x: 312, num: 'NHỊP 3', title: 'Giữ yên 2–3 giây', desc: 'Mắt nhìn đường trước.\nKhông giật nhả ngay.', col: '#B45309', bg: '#FFFBEB', pedalY: 104 },
            { x: 456, num: 'NHỊP 4', title: 'Nhả hết & cất chân', desc: 'Xe lăn ổn định thì\nđặt chân lên bàn nghỉ.', col: '#047857', bg: '#ECFDF5', pedalY: 82 },
          ].map((s) => (
            <g key={s.num}>
              <rect x={s.x} y={42} width={128} height={150} rx={8} fill={s.bg} stroke={s.col} strokeWidth={2} />
              <text x={s.x + 64} y={62} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={s.col}>
                {s.num}
              </text>
              <text x={s.x + 64} y={80} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0F2942">
                {s.title}
              </text>
              {/* Biểu tượng bàn đạp côn (đứng) đơn giản */}
              <rect x={s.x + 48} y={96} width={32} height={46} rx={4} fill="#E2E8F0" stroke="#94A3B8" />
              <rect x={s.x + 52} y={s.pedalY - 6} width={24} height={10} rx={2} fill={s.col} />
              {s.desc.split('\n').map((line, idx) => (
                <text key={idx} x={s.x + 64} y={160 + idx * 16} textAnchor="middle" fontSize={10.5} fill="#334155">
                  {line}
                </text>
              ))}
            </g>
          ))}
          <text x={300} y={210} textAnchor="middle" fontSize={10.5} fill="#64748B">
            Minh họa vị trí bàn đạp côn (bàn trái trong 3 bàn đạp Côn – Phanh – Ga) · Không để chân trái nghỉ đè lên côn!
          </text>
        </svg>
      );

    case 'right-mirror-curb':
      return (
        <svg viewBox="0 0 600 225" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* Bên trái: ĐÚNG */}
          <g>
            <rect x={20} y={16} width={268} height={192} rx={10} fill="#ECFDF5" stroke="#047857" strokeWidth={2} />
            <text x={154} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065F46">
              ✓ ĐÚNG (gương chiếu hậu bên PHẢI)
            </text>
            {/* Khung vỏ gương phải */}
            <rect x={44} y={52} width={220} height={112} rx={18} fill="#BAE6FD" stroke="#0F2942" strokeWidth={5} />
            {/* Bầu trời + đường */}
            <rect x={49} y={108} width={210} height={51} rx={6} fill="#475569" />
            {/* Bó vỉa bên PHẢI */}
            <polygon points="188,108 259,108 259,159 235,159" fill="#CBD5E1" />
            <line x1={188} y1={108} x2={235} y2={159} stroke="#FACC15" strokeWidth={3} />
            {/* Thân xe mình ở mép TRÁI mặt gương (~1/5 bề rộng) */}
            <polygon points="49,96 92,102 96,159 49,159" fill="#0F2942" />
            <rect x={76} y={114} width={10} height={3} rx={1} fill="#94A3B8" />
            <text x={71} y={145} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#FFFFFF">
              1/5 xe
            </text>
            <text x={228} y={134} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0F2942">
              Bó vỉa
            </text>
            <text x={154} y={184} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#065F46">
              Thân xe ở mép TRÁI · Bó vỉa & vỉa hè bên PHẢI
            </text>
            <text x={154} y={199} textAnchor="middle" fontSize={10} fill="#334155">
              Đánh lái sang phải → thân xe tiến sát bó vỉa hơn
            </text>
          </g>

          {/* Bên phải: SAI */}
          <g>
            <rect x={312} y={16} width={268} height={192} rx={10} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2} />
            <text x={446} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#B91C1C">
              ✕ SAI (ảnh gương bị đảo ngược trái/phải)
            </text>
            <rect x={336} y={52} width={220} height={112} rx={18} fill="#FEE2E2" stroke="#991B1B" strokeWidth={4} strokeDasharray="6 4" />
            <rect x={341} y={108} width={210} height={51} rx={6} fill="#64748B" />
            {/* Phản xạ sai: bó vỉa trái, xe phải */}
            <polygon points="341,108 412,108 365,159 341,159" fill="#CBD5E1" />
            <polygon points="508,102 551,96 551,159 504,159" fill="#334155" />
            <text x={446} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill="#B91C1C">
              Đây là bố cục của GƯƠNG TRÁI!
            </text>
            <text x={446} y={184} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#B91C1C">
              Thân xe ở mép PHẢI · Bó vỉa bên TRÁI (sai thực tế)
            </text>
            <text x={446} y={199} textAnchor="middle" fontSize={10} fill="#7F1D1D">
              Dễ khiến người mới đánh lái nhầm hướng khi lùi
            </text>
          </g>
        </svg>
      );

    case 'front-stop-distance':
      return (
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* ĐÚNG */}
          <g>
            <rect x={20} y={16} width={268} height={188} rx={10} fill="#ECFDF5" stroke="#047857" strokeWidth={2} />
            <text x={154} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065F46">
              ✓ ĐÚNG: Dừng đủ khoảng thoát
            </text>
            {/* Cảnh nhìn qua kính lái */}
            <rect x={36} y={50} width={236} height={106} rx={6} fill="#E0F2FE" stroke="#0F2942" strokeWidth={2} />
            <rect x={36} y={102} width={236} height={54} fill="#475569" />
            {/* Xe trước ở xa hơn, thấy đủ 2 bánh sau + mặt đường */}
            <rect x={106} y={70} width={96} height={46} rx={8} fill="#64748B" stroke="#0F2942" strokeWidth={1.5} />
            <rect x={118} y={78} width={72} height={16} rx={3} fill="#BAE6FD" />
            <rect x={110} y={110} width={16} height={12} rx={2} fill="#0F172A" />
            <rect x={182} y={110} width={16} height={12} rx={2} fill="#0F172A" />
            {/* Khoảng mặt đường nhìn thấy rõ */}
            <line x1={154} y1={122} x2={154} y2={140} stroke="#34D399" strokeWidth={3} />
            <polygon points="154,120 148,128 160,128" fill="#34D399" />
            <polygon points="154,142 148,134 160,134" fill="#34D399" />
            {/* Mép nắp capo dưới cùng */}
            <path d="M 36 144 Q 154 136 272 144 L 272 156 L 36 156 Z" fill="#0F2942" />
            <text x={154} y={176} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065F46">
              Thấy trọn 2 bánh sau + dải nhựa dưới gầm
            </text>
            <text x={154} y={192} textAnchor="middle" fontSize={10} fill="#334155">
              Nếu xe trước chết máy → vẫn đủ góc lách ra
            </text>
          </g>

          {/* SAI */}
          <g>
            <rect x={312} y={16} width={268} height={188} rx={10} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2} />
            <text x={446} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#B91C1C">
              ✕ SAI: Dí sát mất bánh sau
            </text>
            <rect x={328} y={50} width={236} height={106} rx={6} fill="#E0F2FE" stroke="#991B1B" strokeWidth={2} />
            <rect x={328} y={102} width={236} height={54} fill="#475569" />
            {/* Xe trước phóng to che kín */}
            <rect x={364} y={56} width={164} height={92} rx={10} fill="#64748B" stroke="#0F2942" strokeWidth={1.5} />
            <rect x={384} y={66} width={124} height={28} rx={4} fill="#BAE6FD" />
            <rect x={378} y={108} width={28} height={12} rx={2} fill="#DC2626" />
            <rect x={486} y={108} width={28} height={12} rx={2} fill="#DC2626" />
            {/* Capo cắt che mất bánh sau */}
            <path d="M 328 140 Q 446 130 564 140 L 564 156 L 328 156 Z" fill="#0F2942" />
            <text x={446} y={176} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#B91C1C">
              Khuất sạch bánh sau & biển số/cản sau sát mũi
            </text>
            <text x={446} y={192} textAnchor="middle" fontSize={10} fill="#7F1D1D">
              Dễ va khi xe trước trôi dốc hoặc phải lùi mới thoát
            </text>
          </g>
        </svg>
      );

    case 'roundabout-yield-vn':
      return (
        <svg viewBox="0 0 600 228" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* Nền đường & đảo tròn */}
          <rect x={140} y={12} width={320} height={204} rx={12} fill="#475569" />
          <circle cx={300} cy={114} r={76} fill="#334155" stroke="#F8FAFC" strokeWidth={2} strokeDasharray="8 6" />
          <circle cx={300} cy={114} r={34} fill="#16A34A" stroke="#DCFCE7" strokeWidth={4} />
          <text x={300} y={110} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#FFFFFF">
            ĐẢO TRÒN
          </text>
          <text x={300} y={124} textAnchor="middle" fontSize={8.5} fill="#DCFCE7">
            Ngược kim ĐH
          </text>

          {/* Xe đang đi trong vòng xuyến (ưu tiên từ TRÁI) */}
          <CarRect x={244} y={136} w={42} h={20} fill="#DC2626" label="TRONG" angle={48} dir="right" />
          {/* Xe của bạn chuẩn bị vào từ dưới */}
          <CarRect x={324} y={196} w={42} h={20} fill="#0284C7" label="BẠN" angle={-90} dir="right" />
          {/* Mũi tên nhường */}
          <path d="M 272 162 Q 300 174 316 172" fill="none" stroke="#FACC15" strokeWidth={3} strokeDasharray="5 3" />
          {/* Biển R.303 minh họa */}
          <circle cx={380} cy={176} r={14} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />
          <text x={380} y={180} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#FFFFFF">
            R.303
          </text>

          {/* Khung luật trái/phải */}
          <rect x={14} y={16} width={118} height={92} rx={8} fill="#ECFDF5" stroke="#047857" strokeWidth={2} />
          <text x={73} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065F46">
            CÓ R.303
          </text>
          <text x={73} y={54} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0F2942">
            Nhường BÊN TRÁI
          </text>
          <text x={73} y={72} textAnchor="middle" fontSize={9.5} fill="#334155">
            (xe đang chạy
          </text>
          <text x={73} y={85} textAnchor="middle" fontSize={9.5} fill="#334155">
            trong vòng xuyến)
          </text>
          <text x={73} y={100} textAnchor="middle" fontSize={8.5} fill="#047857" fontWeight={700}>
            Điều 22 Luật 36/2024
          </text>

          <rect x={14} y={120} width={118} height={92} rx={8} fill="#FFF7ED" stroke="#D95F02" strokeWidth={2} />
          <text x={73} y={140} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#B84E00">
            KHÔNG CÓ R.303
          </text>
          <text x={73} y={158} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0F2942">
            Nhường BÊN PHẢI
          </text>
          <text x={73} y={176} textAnchor="middle" fontSize={9.5} fill="#334155">
            (quy tắc giao lộ
          </text>
          <text x={73} y={189} textAnchor="middle" fontSize={9.5} fill="#334155">
            đồng cấp tại VN)
          </text>

          {/* Khung thoát vòng */}
          <rect x={468} y={16} width={118} height={196} rx={8} fill="#F0F9FF" stroke="#0369A1" strokeWidth={2} />
          <text x={527} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#075985">
            QUY TẮC THOÁT
          </text>
          <text x={527} y={66} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="#0F2942">
            1. Chọn làn sớm
          </text>
          <text x={527} y={84} textAnchor="middle" fontSize={9.5} fill="#334155">
            trước khi vào vòng
          </text>
          <text x={527} y={110} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="#0F2942">
            2. Bật xi nhan phải
          </text>
          <text x={527} y={128} textAnchor="middle" fontSize={9.5} fill="#334155">
            nhìn gương + điểm mù
          </text>
          <text x={527} y={154} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#B91C1C">
            ✕ Không cắt chéo
          </text>
          <text x={527} y={170} textAnchor="middle" fontSize={9.5} fill="#7F1D1D">
            2–3 làn ra lối thoát
          </text>
          <text x={527} y={196} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#047857">
            Lỡ lối → thêm 1 vòng
          </text>
        </svg>
      );

    case 'emergency-brake-straight':
      return (
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-lg bg-white border border-slate-200">
          {/* ĐÚNG */}
          <g>
            <rect x={20} y={16} width={268} height={188} rx={10} fill="#ECFDF5" stroke="#047857" strokeWidth={2} />
            <text x={154} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065F46">
              ✓ ĐÚNG: Phanh thẳng + giữ làn
            </text>
            <rect x={36} y={50} width={236} height={102} rx={6} fill="#334155" />
            <line x1={36} y1={101} x2={272} y2={101} stroke="#FACC15" strokeWidth={2} strokeDasharray="10 8" />
            {/* Xe tạt ngang */}
            <CarRect x={198} y={118} w={46} h={22} fill="#F97316" label="XE TẠT" angle={-28} dir="left" />
            {/* Quỹ đạo phanh thẳng */}
            <line x1={94} y1={128} x2={166} y2={128} stroke="#34D399" strokeWidth={4} />
            <CarRect x={76} y={128} w={50} h={22} fill="#0284C7" label="BẠN" dir="right" />
            <text x={154} y={172} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#065F46">
              Giữ thẳng vô lăng · Phanh dứt khoát
            </text>
            <text x={154} y={189} textAnchor="middle" fontSize={10} fill="#334155">
              Đạp thêm CÔN sát lúc dừng hẳn để không chết máy
            </text>
          </g>

          {/* SAI */}
          <g>
            <rect x={312} y={16} width={268} height={188} rx={10} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2} />
            <text x={446} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#B91C1C">
              ✕ SAI: Giật lái sang làn ngược chiều
            </text>
            <rect x={328} y={50} width={236} height={102} rx={6} fill="#334155" />
            <line x1={328} y1={101} x2={564} y2={101} stroke="#FACC15" strokeWidth={2} strokeDasharray="10 8" />
            {/* Xe ngược chiều */}
            <CarRect x={498} y={76} w={48} h={22} fill="#DC2626" label="NGƯỢC" dir="left" />
            {/* Đường giật lái nguy hiểm */}
            <path d="M 380 128 Q 426 128, 444 76" fill="none" stroke="#FCA5A5" strokeWidth={4} strokeDasharray="6 4" />
            <CarRect x={368} y={128} w={48} h={22} fill="#0284C7" label="BẠN" angle={-18} dir="right" />
            <text x={446} y={172} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#B91C1C">
              Không nhìn gương mà bẻ lái trái đột ngột
            </text>
            <text x={446} y={189} textAnchor="middle" fontSize={10} fill="#7F1D1D">
              Nguy cơ trượt lật hoặc đâm trực diện làn đối diện
            </text>
          </g>
        </svg>
      );
  }
}
