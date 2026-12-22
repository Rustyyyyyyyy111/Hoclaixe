import React from 'react';
import { TopDownDiagramId } from '../../types/textbook';

interface TopDownTrajectoryDiagramProps {
  diagramId: TopDownDiagramId;
  caption?: string;
  compact?: boolean;
}

export const TOP_DOWN_TITLES: Record<TopDownDiagramId, string> = {
  rightTurn: 'Sơ đồ quỹ đạo rẽ phải: mở góc tránh cắt cua bánh sau',
  leftTurn: 'Sơ đồ rẽ trái đúng tâm giao lộ (không cắt góc sớm)',
  narrowGate: 'Sơ đồ mở góc vào cổng nhà phố / ngõ hẹp',
  tightUTurn: 'Sơ đồ quay đầu chữ U đường hẹp (3 nhịp tiến – lùi)',
  reverseStraight: 'Sơ đồ lùi xe thẳng và hướng văng đầu xe ngược chiều',
  perpendicularPark: 'Sơ đồ lùi chuồng vuông góc (4 pha chuẩn)',
  parallelPark: 'Sơ đồ ghép xe song song sát lề phải (4 pha)',
  roundabout: 'Sơ đồ vòng xuyến: nhường xe bên trái & phân làn ra vào',
  overtakeAbort: 'Sơ đồ vượt xe & hủy vượt 5 pha trên đường hai chiều',
  narrowOncoming: 'Sơ đồ tránh xe ngược chiều trong đường hẹp có chướng ngại',
  intersectionGiveWay: 'Sơ đồ quan sát nhường đường tại giao lộ không đèn',
  laneChangeBlindSpot: 'Sơ đồ vùng điểm mù hai hông & chuyển làn an toàn',
  mountainHairpin: 'Sơ đồ ôm cua đèo dốc đúng làn, không cắt vạch liền',
  wetBrakingDistance: 'So sánh quãng đường phanh đường khô vs trời mưa trơn',
  floodedRoadAvoid: 'Mặt cắt mực nước ngập: ngưỡng an toàn so với nửa bánh xe',
  emergencyPullOver: 'Sơ đồ tấp lề khẩn cấp & đặt tam giác phản quang cảnh báo',
  trafficLightStop: 'Sơ đồ tiến gần đèn vàng & dừng đèn đỏ đúng vạch dừng',
  parkedDoorHazard: 'Sơ đồ đi giữa hai hàng xe đỗ, cảnh giác mở cửa xe bất ngờ',
  motorbikeSandwich: 'Sơ đồ xử lý xe máy kẹp sát hai hông & tạt đầu cắt ngang',
  creepTrafficQueue: 'Sơ đồ kẹt xe nhích từng mét: giữ khoảng đệm, tránh rà côn',
};

const CarTop: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  rot?: number;
  fill?: string;
  stroke?: string;
  label?: string;
  frontWheelDeg?: number;
  dashed?: boolean;
}> = ({
  x,
  y,
  w = 42,
  h = 84,
  rot = 0,
  fill = '#0F2942',
  stroke = '#FFFFFF',
  label,
  frontWheelDeg = 0,
  dashed = false,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {/* Bánh trước (xoay theo góc lái) */}
    <g transform={`translate(${-w / 2 - 2} ${-h / 2 + 16}) rotate(${frontWheelDeg})`}>
      <rect x={-3} y={-8} width={6} height={16} rx={2} fill="#1E293B" />
    </g>
    <g transform={`translate(${w / 2 + 2} ${-h / 2 + 16}) rotate(${frontWheelDeg})`}>
      <rect x={-3} y={-8} width={6} height={16} rx={2} fill="#1E293B" />
    </g>
    {/* Bánh sau */}
    <rect x={-w / 2 - 5} y={h / 2 - 24} width={6} height={16} rx={2} fill="#1E293B" />
    <rect x={w / 2 - 1} y={h / 2 - 24} width={6} height={16} rx={2} fill="#1E293B" />
    {/* Thân xe */}
    <rect
      x={-w / 2}
      y={-h / 2}
      width={w}
      height={h}
      rx={9}
      fill={fill}
      fillOpacity={dashed ? 0.22 : 1}
      stroke={stroke}
      strokeWidth={dashed ? 2 : 1.5}
      strokeDasharray={dashed ? '5 4' : undefined}
    />
    {/* Kính lái phía trước */}
    {!dashed && (
      <>
        <path
          d={`M ${-w / 2 + 5} ${-h / 2 + 18} Q 0 ${-h / 2 + 12} ${w / 2 - 5} ${-h / 2 + 18} L ${w / 2 - 7} ${-h / 2 + 30} Q 0 ${-h / 2 + 27} ${-w / 2 + 7} ${-h / 2 + 30} Z`}
          fill="#93C5FD"
          fillOpacity={0.85}
        />
        <rect
          x={-w / 2 + 7}
          y={h / 2 - 22}
          width={w - 14}
          height={10}
          rx={3}
          fill="#93C5FD"
          fillOpacity={0.65}
        />
      </>
    )}
    {label && (
      <text
        x={0}
        y={6}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill={dashed ? '#0F2942' : '#FFFFFF'}
        fontFamily="'Be Vietnam Pro', sans-serif"
      >
        {label}
      </text>
    )}
  </g>
);

const Tag: React.FC<{
  x: number;
  y: number;
  text: string;
  w?: number;
  bg?: string;
  fg?: string;
}> = ({ x, y, text, w = 140, bg = '#0F2942', fg = '#FFFFFF' }) => (
  <g>
    <rect x={x - w / 2} y={y - 11} width={w} height={22} rx={4} fill={bg} />
    <text
      x={x}
      y={y + 4}
      textAnchor="middle"
      fontSize="11"
      fontWeight="700"
      fill={fg}
      fontFamily="'Be Vietnam Pro', sans-serif"
    >
      {text}
    </text>
  </g>
);

const DiagramSvgBody: React.FC<{ id: TopDownDiagramId }> = ({ id }) => {
  const arrowDefs = (
    <defs>
      <marker id="arr-guide" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#0369A1" />
      </marker>
      <marker id="arr-pass" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#047857" />
      </marker>
      <marker id="arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#B91C1C" />
      </marker>
      <marker id="arr-safety" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#D95F02" />
      </marker>
    </defs>
  );

  if (id === 'rightTurn') {
    return (
      <svg viewBox="0 0 680 340" className="w-full h-auto block bg-[#E2E8F0]">
        {arrowDefs}
        {/* Đường ngang + đường dọc giao góc */}
        <rect x="0" y="0" width="680" height="340" fill="#CBD5E1" />
        <rect x="190" y="0" width="180" height="340" fill="#475569" />
        <rect x="190" y="70" width="490" height="160" fill="#475569" />
        {/* Vỉa hè góc cua */}
        <path d="M 370 230 L 680 230 L 680 340 L 370 340 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
        <path d="M 370 230 Q 370 230 370 230" fill="none" />
        {/* Vạch tim đường */}
        <line x1="280" y1="0" x2="280" y2="340" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        <line x1="370" y1="150" x2="680" y2="150" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        {/* Vùng điểm mù / bánh sau cắt cua */}
        <path d="M 346 250 Q 362 210 410 202" fill="none" stroke="#B91C1C" strokeWidth="3" strokeDasharray="5 4" markerEnd="url(#arr-danger)" />
        {/* Quỹ đạo chuẩn xe ta */}
        <path d="M 328 286 L 328 205 Q 332 162 420 162 L 600 162" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        {/* Xe máy sát lề phải */}
        <rect x="352" y="246" width="11" height="24" rx={4} fill="#D95F02" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M 357 244 L 357 215" fill="none" stroke="#D95F02" strokeWidth="2.5" markerEnd="url(#arr-safety)" />
        {/* Xe ta */}
        <CarTop x={328} y={272} w={36} h={66} label="TA" frontWheelDeg={20} />
        <CarTop x={470} y={162} w={36} h={66} rot={90} dashed stroke="#047857" label="ĐÍCH" />
        {/* Vùng nguy hiểm cắt góc */}
        <circle cx="370" cy="230" r="22" fill="#B91C1C" fillOpacity="0.24" stroke="#B91C1C" strokeWidth="1.8" strokeDasharray="4 3" />
        <Tag x={538} y={266} text="Bánh sau bó sát góc cua" w={178} bg="#B91C1C" />
        <Tag x={508} y={110} text="Tiến đủ xa rồi mới đánh lái" w={204} bg="#047857" />
        <Tag x={100} y={262} text="Quan sát xe máy sát phải" w={172} bg="#D95F02" />
      </svg>
    );
  }

  if (id === 'leftTurn') {
    return (
      <svg viewBox="0 0 680 340" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="340" fill="#CBD5E1" />
        <rect x="240" y="0" width="200" height="340" fill="#475569" />
        <rect x="0" y="80" width="680" height="170" fill="#475569" />
        <line x1="340" y1="0" x2="340" y2="80" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
        <line x1="340" y1="250" x2="340" y2="340" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
        <line x1="0" y1="165" x2="240" y2="165" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
        <line x1="440" y1="165" x2="680" y2="165" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
        {/* Tâm giao lộ */}
        <circle cx="340" cy="165" r="7" fill="#FACC15" stroke="#0F2942" strokeWidth="2" />
        {/* Đường SAI cắt góc sớm */}
        <path d="M 384 268 Q 305 225 180 128" fill="none" stroke="#B91C1C" strokeWidth="3" strokeDasharray="6 5" markerEnd="url(#arr-danger)" />
        {/* Đường ĐÚNG ôm qua tâm giao lộ */}
        <path d="M 384 268 L 384 185 Q 382 122 300 122 L 105 122" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        {/* Xe ngược chiều */}
        <CarTop x={294} y={48} w={34} h={62} rot={180} fill="#64748B" label="ĐỐI" />
        <path d="M 294 84 L 294 148" fill="none" stroke="#D95F02" strokeWidth="2.5" strokeDasharray="4 3" markerEnd="url(#arr-safety)" />
        <CarTop x={384} y={272} w={36} h={66} label="TA" frontWheelDeg={-18} />
        <Tag x={140} y={44} text="ĐÚNG: vòng qua tâm giao lộ" w={198} bg="#047857" />
        <Tag x={140} y={292} text="SAI: cắt góc lấn làn đối diện" w={206} bg="#B91C1C" />
        <Tag x={556} y={44} text="Nhường xe đi thẳng đối diện" w={198} bg="#D95F02" />
      </svg>
    );
  }

  if (id === 'narrowGate') {
    return (
      <svg viewBox="0 0 680 320" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="320" fill="#CBD5E1" />
        {/* Đường chính ngang */}
        <rect x="0" y="150" width="680" height="130" fill="#475569" />
        <line x1="0" y1="215" x2="680" y2="215" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="8 6" />
        {/* Cổng hẹp bên trên */}
        <rect x="330" y="0" width="110" height="150" fill="#64748B" />
        {/* Hai trụ cổng */}
        <rect x="314" y="132" width="18" height="22" fill="#B91C1C" />
        <rect x="440" y="132" width="18" height="22" fill="#B91C1C" />
        {/* Quỹ đạo mở góc rộng */}
        <path d="M 110 242 L 245 242 Q 368 242 385 110 L 385 26" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        {/* Quỹ đạo sai bám sát */}
        <path d="M 110 202 Q 320 202 332 128" fill="none" stroke="#B91C1C" strokeWidth="3" strokeDasharray="5 4" markerEnd="url(#arr-danger)" />
        <CarTop x={150} y={242} w={34} h={62} rot={90} label="TA" />
        <CarTop x={385} y={76} w={34} h={62} dashed stroke="#047857" label="VÀO" />
        <Tag x={155} y={72} text="Mở góc rộng sang bên đối diện" w={218} bg="#047857" />
        <Tag x={560} y={102} text="Coi chừng sườn phải va trụ" w={194} bg="#B91C1C" />
      </svg>
    );
  }

  if (id === 'tightUTurn') {
    return (
      <svg viewBox="0 0 680 320" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="320" fill="#CBD5E1" />
        <rect x="0" y="44" width="680" height="232" fill="#475569" />
        <line x1="0" y1="160" x2="680" y2="160" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        {/* Nhịp 1 tiến rẽ trái */}
        <path d="M 120 222 Q 210 222 250 112" fill="none" stroke="#0369A1" strokeWidth="4" markerEnd="url(#arr-guide)" />
        {/* Nhịp 2 lùi đánh lái phải */}
        <path d="M 255 104 Q 290 156 365 204" fill="none" stroke="#D95F02" strokeWidth="3.5" strokeDasharray="6 4" markerEnd="url(#arr-safety)" />
        {/* Nhịp 3 tiến thẳng thoát làn */}
        <path d="M 358 202 Q 260 118 110 100" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        <CarTop x={112} y={222} w={34} h={62} rot={90} label="1" />
        <CarTop x={252} y={96} w={34} h={62} rot={25} dashed stroke="#0369A1" label="2" />
        <CarTop x={386} y={208} w={34} h={62} rot={130} dashed stroke="#D95F02" label="3" />
        <Tag x={556} y={92} text="Nhịp 1: tiến đánh hết trái" w={184} bg="#0369A1" />
        <Tag x={556} y={136} text="Nhịp 2: lùi đánh hết phải" w={184} bg="#D95F02" />
        <Tag x={556} y={180} text="Nhịp 3: tiến trả thẳng lái" w={184} bg="#047857" />
      </svg>
    );
  }

  if (id === 'reverseStraight') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#CBD5E1" />
        <rect x="190" y="0" width="300" height="300" fill="#475569" />
        <line x1="205" y1="0" x2="205" y2="300" stroke="#F8FAFC" strokeWidth="3" />
        <line x1="475" y1="0" x2="475" y2="300" stroke="#F8FAFC" strokeWidth="3" />
        {/* Xe ở trên lùi xuống */}
        <CarTop x={340} y={88} w={42} h={82} label="TA" />
        <path d="M 340 138 L 340 242" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        {/* Đuôi xe văng khi đánh lái phải */}
        <path d="M 340 134 Q 375 186 432 232" fill="none" stroke="#0369A1" strokeWidth="3" strokeDasharray="5 4" markerEnd="url(#arr-guide)" />
        {/* Đầu xe văng ngược sang trái */}
        <path d="M 314 58 Q 280 42 252 62" fill="none" stroke="#B91C1C" strokeWidth="3" strokeDasharray="5 4" markerEnd="url(#arr-danger)" />
        <Tag x={100} y={66} text="Đầu xe văng ngược chiều" w={172} bg="#B91C1C" />
        <Tag x={578} y={224} text="Đánh lái phải → đuôi sang phải" w={194} bg="#0369A1" />
        <Tag x={340} y={272} text="Lùi thẳng: nhìn đều hai gương bên" w={236} bg="#047857" />
      </svg>
    );
  }

  if (id === 'perpendicularPark') {
    return (
      <svg viewBox="0 0 680 340" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="340" fill="#CBD5E1" />
        <rect x="0" y="34" width="680" height="145" fill="#475569" />
        {/* Chuồng đỗ vuông góc */}
        <rect x="190" y="179" width="90" height="145" fill="#475569" stroke="#F8FAFC" strokeWidth="2.5" />
        <rect x="280" y="179" width="90" height="145" fill="#334155" stroke="#FACC15" strokeWidth="3" />
        <rect x="370" y="179" width="90" height="145" fill="#475569" stroke="#F8FAFC" strokeWidth="2.5" />
        {/* Xe đậu 2 bên */}
        <CarTop x={235} y={252} w={38} h={74} fill="#64748B" />
        <CarTop x={415} y={252} w={38} h={74} fill="#64748B" />
        {/* Quỹ đạo 4 pha */}
        <path d="M 165 110 L 420 110" fill="none" stroke="#0369A1" strokeWidth="3" markerEnd="url(#arr-guide)" />
        <path d="M 426 110 Q 456 96 476 68" fill="none" stroke="#D95F02" strokeWidth="3" strokeDasharray="5 4" markerEnd="url(#arr-safety)" />
        <path d="M 476 68 Q 345 92 325 220" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        <CarTop x={165} y={110} w={36} h={66} rot={90} dashed stroke="#0369A1" label="1" />
        <CarTop x={486} y={76} w={36} h={66} rot={42} dashed stroke="#D95F02" label="2" />
        <CarTop x={325} y={252} w={38} h={74} fill="#0F2942" label="4" />
        <Tag x={115} y={248} text="Pha 1: bám song song chuồng" w={194} bg="#0369A1" />
        <Tag x={568} y={66} text="Pha 2: tiến chếch 45° mở góc" w={194} bg="#D95F02" />
        <Tag x={568} y={112} text="Pha 3–4: lùi chậm, trả thẳng" w={194} bg="#047857" />
      </svg>
    );
  }

  if (id === 'parallelPark') {
    return (
      <svg viewBox="0 0 680 310" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="310" fill="#CBD5E1" />
        <rect x="0" y="65" width="680" height="190" fill="#475569" />
        {/* Ô ghép song song */}
        <rect x="210" y="185" width="165" height="62" fill="#334155" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="6 4" />
        {/* Xe trước và xe sau */}
        <CarTop x={125} y={216} w={38} h={78} rot={90} fill="#64748B" />
        <CarTop x={465} y={216} w={38} h={78} rot={90} fill="#64748B" />
        {/* Quỹ đạo ghép chữ S */}
        <path d="M 465 130 Q 375 132 325 182 Q 292 216 250 216" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        <CarTop x={465} y={130} w={36} h={68} rot={90} dashed stroke="#0369A1" label="1" />
        <CarTop x={358} y={160} w={36} h={68} rot={42} dashed stroke="#D95F02" label="2" />
        <CarTop x={288} y={216} w={38} h={78} rot={90} fill="#0F2942" label="4" />
        <Tag x={150} y={40} text="1. Dừng song song xe trước ~60 cm" w={228} bg="#0369A1" />
        <Tag x={402} y={40} text="2. Lùi phải ~45° rồi trả thẳng" w={204} bg="#D95F02" />
        <Tag x={340} y={282} text="3–4. Lùi trái ép song song bó vỉa ~20 cm" w={268} bg="#047857" />
      </svg>
    );
  }

  if (id === 'roundabout') {
    return (
      <svg viewBox="0 0 680 340" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="340" fill="#CBD5E1" />
        {/* Đường chữ thập */}
        <rect x="260" y="0" width="160" height="340" fill="#475569" />
        <rect x="0" y="90" width="680" height="160" fill="#475569" />
        {/* Mặt vòng xuyến */}
        <circle cx="340" cy="170" r="128" fill="#475569" stroke="#F8FAFC" strokeWidth="2.5" />
        <circle cx="340" cy="170" r="88" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="8 6" />
        <circle cx="340" cy="170" r="50" fill="#64748B" stroke="#FACC15" strokeWidth="3" />
        {/* Làn chạy ngược chiều kim đồng hồ */}
        <path d="M 380 284 A 110 110 0 0 0 434 114" fill="none" stroke="#047857" strokeWidth="3.5" markerEnd="url(#arr-pass)" />
        <path d="M 426 108 A 110 110 0 0 0 248 114" fill="none" stroke="#0369A1" strokeWidth="3.5" markerEnd="url(#arr-guide)" />
        {/* Xe đã trong vòng xuyến */}
        <CarTop x={300} y={248} w={30} h={54} rot={112} fill="#D95F02" label="TR" />
        <CarTop x={384} y={306} w={30} h={54} label="TA" />
        <Tag x={122} y={54} text="Xe đã vào trong có quyền đi trước" w={218} bg="#D95F02" />
        <Tag x={556} y={54} text="Xi-nhan phải trước khi rời đảo" w={210} bg="#047857" />
        <Tag x={556} y={288} text="Nhường xe đến từ bên TRÁI" w={194} bg="#B91C1C" />
      </svg>
    );
  }

  if (id === 'overtakeAbort') {
    return (
      <svg viewBox="0 0 680 320" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="320" fill="#CBD5E1" />
        <rect x="0" y="64" width="680" height="192" fill="#475569" />
        <line x1="0" y1="160" x2="680" y2="160" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="12 8" />
        {/* Xe tải phía trước */}
        <rect x="275" y="182" width="110" height="50" rx={6} fill="#64748B" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="330" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">XE TẢI</text>
        {/* Xe ngược chiều bất ngờ */}
        <CarTop x={580} y={114} w={36} h={66} rot={-90} fill="#B91C1C" label="ĐỐI" />
        <path d="M 540 114 L 420 114" fill="none" stroke="#B91C1C" strokeWidth="3.5" markerEnd="url(#arr-danger)" />
        {/* Đường lấn sang vượt */}
        <path d="M 110 208 Q 165 208 202 128 L 236 120" fill="none" stroke="#0369A1" strokeWidth="3.5" markerEnd="url(#arr-guide)" />
        {/* Đường hủy vượt quay lại làn */}
        <path d="M 244 128 Q 225 190 156 208" fill="none" stroke="#047857" strokeWidth="3.5" strokeDasharray="6 4" markerEnd="url(#arr-pass)" />
        <CarTop x={102} y={208} w={34} h={62} rot={90} label="TA" />
        <CarTop x={238} y={116} w={34} h={62} rot={90} dashed stroke="#0369A1" label="2" />
        <Tag x={115} y={36} text="1. Giữ khoảng cách lùi lấy tầm" w={204} bg="#0369A1" />
        <Tag x={352} y={36} text="2–3. Thấy xe ngược → hủy ngay" w={212} bg="#B91C1C" />
        <Tag x={560} y={286} text="4–5. Nhẹ phanh lùi về sau xe tải" w={214} bg="#047857" />
      </svg>
    );
  }

  if (id === 'narrowOncoming') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#CBD5E1" />
        <rect x="0" y="80" width="680" height="140" fill="#475569" />
        <line x1="0" y1="150" x2="680" y2="150" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="8 8" />
        {/* Xe đỗ chắn bên ta */}
        <CarTop x={330} y={190} w={36} h={68} rot={90} fill="#94A3B8" label="ĐỖ" />
        {/* Xe đối diện đi thẳng */}
        <CarTop x={560} y={114} w={36} h={68} rot={-90} fill="#047857" label="ĐỐI" />
        <path d="M 516 114 L 180 114" fill="none" stroke="#047857" strokeWidth="3.5" markerEnd="url(#arr-pass)" />
        {/* Xe ta dừng chờ */}
        <CarTop x={150} y={188} w={36} h={68} rot={90} label="TA" />
        <line x1="196" y1="156" x2="196" y2="218" stroke="#B91C1C" strokeWidth="4" />
        <Tag x={152} y={48} text="Bên có vật cản phải dừng nhường" w={224} bg="#B91C1C" />
        <Tag x={516} y={48} text="Xe làn thông thoáng đi qua trước" w={220} bg="#047857" />
        <Tag x={330} y={268} text="Không lấn sang đấu đầu khi thiếu khoảng hở" w={278} bg="#0F2942" />
      </svg>
    );
  }

  if (id === 'intersectionGiveWay') {
    return (
      <svg viewBox="0 0 680 320" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="320" fill="#CBD5E1" />
        <rect x="255" y="0" width="170" height="320" fill="#475569" />
        <rect x="0" y="85" width="680" height="150" fill="#475569" />
        {/* Vạch giảm tốc */}
        <line x1="340" y1="242" x2="425" y2="242" stroke="#FACC15" strokeWidth="4" />
        {/* Xe từ bên phải tới */}
        <CarTop x={530} y={124} w={36} h={64} rot={-90} fill="#D95F02" label="PHẢI" />
        <path d="M 488 124 L 300 124" fill="none" stroke="#D95F02" strokeWidth="3.5" markerEnd="url(#arr-safety)" />
        {/* Xe ta dừng nhường */}
        <CarTop x={382} y={272} w={34} h={62} label="TA" />
        {/* Tầm nhìn trái phải */}
        <path d="M 382 232 L 155 170" fill="none" stroke="#0369A1" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#arr-guide)" />
        <path d="M 382 232 L 545 162" fill="none" stroke="#0369A1" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#arr-guide)" />
        <Tag x={122} y={48} text="Rà phanh, quét trái → phải → trái" w={224} bg="#0369A1" />
        <Tag x={556} y={48} text="Nhường xe bên phải (đồng cấp)" w={212} bg="#D95F02" />
      </svg>
    );
  }

  if (id === 'laneChangeBlindSpot') {
    return (
      <svg viewBox="0 0 680 320" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="320" fill="#CBD5E1" />
        <rect x="130" y="0" width="420" height="320" fill="#475569" />
        <line x1="270" y1="0" x2="270" y2="320" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        <line x1="410" y1="0" x2="410" y2="320" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        {/* Vùng điểm mù hai hông xe ta */}
        <path d="M 318 168 L 200 185 L 185 268 L 318 232 Z" fill="#B91C1C" fillOpacity="0.32" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M 362 168 L 480 185 L 495 268 L 362 232 Z" fill="#B91C1C" fillOpacity="0.32" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 4" />
        {/* Vùng thấy qua gương trái/phải */}
        <path d="M 318 176 L 235 316 L 298 316 Z" fill="#0369A1" fillOpacity="0.28" stroke="#0369A1" strokeWidth="1.5" />
        <path d="M 362 176 L 445 316 L 382 316 Z" fill="#0369A1" fillOpacity="0.28" stroke="#0369A1" strokeWidth="1.5" />
        {/* Quỹ đạo chuyển làn an toàn */}
        <path d="M 340 160 Q 340 110 210 62" fill="none" stroke="#047857" strokeWidth="3.5" strokeDasharray="6 4" markerEnd="url(#arr-pass)" />
        {/* Xe máy lọt điểm mù trái */}
        <rect x="218" y="210" width="13" height="28" rx={4} fill="#D95F02" stroke="#FFFFFF" strokeWidth="1.2" />
        {/* Xe ta */}
        <CarTop x={340} y={196} w={42} h={82} label="TA" />
        <Tag x={115} y={120} text="Điểm mù trụ B/C trái" w={162} bg="#B91C1C" />
        <Tag x={565} y={120} text="Điểm mù bên phải" w={152} bg="#B91C1C" />
        <Tag x={340} y={34} text="Xi-nhan → Gương → Liếc vai kiểm tra điểm mù → Chuyển" w={354} bg="#047857" />
        <Tag x={115} y={280} text="Vùng nhìn thấy qua gương" w={184} bg="#0369A1" />
      </svg>
    );
  }

  if (id === 'mountainHairpin') {
    return (
      <svg viewBox="0 0 680 320" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="320" fill="#CBD5E1" />
        {/* Đường đèo cua chữ U */}
        <path d="M 60 278 L 360 278 Q 570 278 570 160 Q 570 42 360 42 L 60 42" fill="none" stroke="#475569" strokeWidth="96" strokeLinecap="round" />
        {/* Vạch vàng liền cấm lấn làn */}
        <path d="M 60 278 L 360 278 Q 570 278 570 160 Q 570 42 360 42 L 60 42" fill="none" stroke="#FACC15" strokeWidth="3.5" />
        {/* Quỹ đạo ĐÚNG bám làn phải */}
        <path d="M 110 302 L 358 302 Q 594 302 594 160 Q 594 18 358 18 L 120 18" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        {/* Quỹ đạo SAI cắt vạch liền */}
        <path d="M 280 288 Q 520 220 350 68" fill="none" stroke="#B91C1C" strokeWidth="3" strokeDasharray="6 4" markerEnd="url(#arr-danger)" />
        {/* Xe ta & xe ngược chiều */}
        <CarTop x={210} y={302} w={30} h={56} rot={90} label="TA" />
        <CarTop x={410} y={70} w={30} h={56} rot={-90} fill="#D95F02" label="ĐỐI" />
        <Tag x={198} y={142} text="SAI: cắt cua qua vạch vàng liền" w={224} bg="#B91C1C" />
        <Tag x={198} y={182} text="ĐÚNG: giảm tốc số thấp, bám sát làn phải" w={268} bg="#047857" />
        <Tag x={535} y={160} text="Khuất tầm nhìn!" w={122} bg="#D95F02" />
      </svg>
    );
  }

  if (id === 'wetBrakingDistance') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#F8FAFC" />
        {/* Làn trên: Đường khô */}
        <rect x="24" y="42" width="632" height="92" rx={6} fill="#475569" />
        <line x1="250" y1="42" x2="250" y2="134" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="6 4" />
        <CarTop x={82} y={88} w={34} h={62} rot={90} fill="#0F2942" label="60" />
        <line x1="120" y1="88" x2="246" y2="88" stroke="#0369A1" strokeWidth="5" />
        <line x1="250" y1="88" x2="365" y2="88" stroke="#047857" strokeWidth="5" markerEnd="url(#arr-pass)" />
        <Tag x={184} y={24} text="Đường khô (60 km/h): ~30–35 m tổng dừng" w={278} bg="#047857" />
        <Tag x={184} y={118} text="Phản xạ" w={82} bg="#0369A1" />
        <Tag x={308} y={118} text="Phanh khô" w={92} bg="#047857" />
        {/* Làn dưới: Đường mưa trơn */}
        <rect x="24" y="182" width="632" height="92" rx={6} fill="#334155" />
        <line x1="250" y1="182" x2="250" y2="274" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="6 4" />
        <CarTop x={82} y={228} w={34} h={62} rot={90} fill="#0F2942" label="60" />
        <line x1="120" y1="228" x2="246" y2="228" stroke="#0369A1" strokeWidth="5" />
        <line x1="250" y1="228" x2="578" y2="228" stroke="#B91C1C" strokeWidth="5" strokeDasharray="10 5" markerEnd="url(#arr-danger)" />
        <rect x="592" y="206" width="38" height="44" rx={4} fill="#D95F02" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x={611} y={232} textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">XE</text>
        <Tag x={238} y={164} text="Trời mưa trơn (60 km/h): tăng 1,5–2× (~50–65 m)" w={322} bg="#B91C1C" />
        <Tag x={412} y={258} text="Giữ cách xa tối thiểu 4 giây & hạ tốc độ" w={252} bg="#D95F02" />
      </svg>
    );
  }

  if (id === 'floodedRoadAvoid') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#F1F5F9" />
        {/* Mặt đường ngập */}
        <rect x="0" y="218" width="680" height="82" fill="#475569" />
        {/* Nước ngập nửa bánh bên trái (an toàn hơn) */}
        <rect x="0" y="182" width="340" height="36" fill="#0EA5E9" fillOpacity="0.45" />
        <line x1="0" y1="182" x2="340" y2="182" stroke="#0369A1" strokeWidth="2.5" strokeDasharray="8 5" />
        {/* Nước ngập sâu quá nửa bánh bên phải (nguy hiểm thủy kích) */}
        <rect x="340" y="140" width="340" height="78" fill="#0284C7" fillOpacity="0.65" />
        <line x1="340" y1="140" x2="680" y2="140" stroke="#B91C1C" strokeWidth="3" />
        {/* Sedan 1: dưới nửa bánh */}
        <g transform="translate(88 122)">
          <rect x="0" y="26" width="160" height="44" rx={8} fill="#0F2942" />
          <path d="M 28 26 L 48 0 L 116 0 L 138 26 Z" fill="#1E3A5F" />
          <circle cx="38" cy="70" r="24" fill="#1E293B" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="38" cy="70" r="8" fill="#94A3B8" />
          <circle cx="122" cy="70" r="24" fill="#1E293B" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="122" cy="70" r="8" fill="#94A3B8" />
          {/* Lỗ hút gió đầu xe */}
          <circle cx="146" cy="40" r="6" fill="#FACC15" />
        </g>
        {/* Sedan 2: quá nửa bánh */}
        <g transform="translate(425 122)">
          <rect x="0" y="26" width="160" height="44" rx={8} fill="#64748B" />
          <path d="M 28 26 L 48 0 L 116 0 L 138 26 Z" fill="#475569" />
          <circle cx="38" cy="70" r="24" fill="#1E293B" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="38" cy="70" r="8" fill="#94A3B8" />
          <circle cx="122" cy="70" r="24" fill="#1E293B" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="122" cy="70" r="8" fill="#94A3B8" />
          <circle cx="146" cy="40" r="8" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
        <line x1="340" y1="24" x2="340" y2="290" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 5" />
        <Tag x={168} y={42} text="Dưới nửa bánh: số 1 ga đều, không tạo sóng" w={278} bg="#047857" />
        <Tag x={510} y={42} text="Quá nửa bánh: QUAY ĐẦU — nguy cơ thủy kích" w={296} bg="#B91C1C" />
        <Tag x={170} y={262} text="Đường VN thường trũng hơn ở sát lề phải" w={262} bg="#0369A1" />
        <Tag x={510} y={262} text="Chết máy giữa nước: TUYỆT ĐỐI KHÔNG đề lại!" w={292} bg="#B91C1C" />
      </svg>
    );
  }

  if (id === 'emergencyPullOver') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#CBD5E1" />
        <rect x="0" y="48" width="680" height="196" fill="#475569" />
        {/* Làn khẩn cấp bên phải */}
        <rect x="0" y="186" width="680" height="58" fill="#334155" />
        <line x1="0" y1="186" x2="680" y2="186" stroke="#F8FAFC" strokeWidth="3.5" />
        <line x1="0" y1="116" x2="680" y2="116" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="12 8" />
        {/* Đường tấp lề */}
        <path d="M 110 148 Q 210 152 290 212 L 480 212" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        {/* Xe tấp gọn lề khẩn cấp + đèn Hazard */}
        <CarTop x={522} y={214} w={36} h={68} rot={90} fill="#0F2942" label="H" />
        <circle cx="486" cy="200" r="6" fill="#FACC15" />
        <circle cx="486" cy="228" r="6" fill="#FACC15" />
        <circle cx="558" cy="200" r="6" fill="#FACC15" />
        <circle cx="558" cy="228" r="6" fill="#FACC15" />
        {/* Tam giác phản quang đặt sau đuôi */}
        <polygon points="348,200 364,226 332,226" fill="#D95F02" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="368" y1="214" x2="480" y2="214" stroke="#D95F02" strokeWidth="2" strokeDasharray="5 4" />
        {/* Người rời khỏi xe đứng ngoài hộ lan */}
        <circle cx="522" cy="272" r="9" fill="#047857" stroke="#FFFFFF" strokeWidth="2" />
        <Tag x={156} y={28} text="1. Bật đèn khẩn cấp & giảm tốc dần" w={236} bg="#0369A1" />
        <Tag x={496} y={28} text="2. Tấp gọn sát lề phải, kéo phanh tay" w={248} bg="#047857" />
        <Tag x={265} y={272} text="3. Đặt tam giác phản quang cách sau xe 30–100 m" w={310} bg="#D95F02" />
        <Tag x={596} y={272} text="Đứng sau lan can" w={128} bg="#047857" />
      </svg>
    );
  }

  if (id === 'trafficLightStop') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#CBD5E1" />
        <rect x="0" y="64" width="680" height="172" fill="#475569" />
        {/* Vạch người đi bộ + vạch dừng trắng */}
        <rect x="468" y="64" width="46" height="172" fill="#64748B" />
        {[82, 114, 146, 178, 210].map((yy) => (
          <rect key={yy} x="476" y={yy - 8} width="30" height="14" fill="#F8FAFC" />
        ))}
        <line x1="450" y1="64" x2="450" y2="236" stroke="#F8FAFC" strokeWidth="6" />
        {/* Cột đèn tín hiệu (Vàng sáng) */}
        <rect x="556" y="88" width="42" height="114" rx={8} fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="577" cy="112" r="11" fill="#450A0A" />
        <circle cx="577" cy="145" r="12" fill="#FACC15" />
        <circle cx="577" cy="178" r="11" fill="#052E16" />
        {/* Vùng phanh an toàn */}
        <rect x="196" y="138" width="248" height="44" rx={4} fill="#047857" fillOpacity="0.22" stroke="#047857" strokeWidth="2" strokeDasharray="6 4" />
        <CarTop x={156} y={160} w={36} h={68} rot={90} label="TA" />
        <path d="M 196 160 L 395 160" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        <CarTop x={402} y={160} w={36} h={68} rot={90} dashed stroke="#047857" label="DỪNG" />
        <Tag x={180} y={34} text="Đèn vàng: dừng nếu còn đủ quãng đường" w={268} bg="#D95F02" />
        <Tag x={498} y={34} text="Cản trước sau vạch trắng" w={184} bg="#047857" />
        <Tag x={338} y={272} text="Chân phải rà phanh từ xa · Liếc gương giữa đề phòng xe sau" w={374} bg="#0369A1" />
      </svg>
    );
  }

  if (id === 'parkedDoorHazard') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#CBD5E1" />
        <rect x="0" y="48" width="680" height="204" fill="#475569" />
        {/* Hàng xe đỗ trái & phải */}
        <CarTop x={210} y={84} w={36} h={72} rot={90} fill="#64748B" label="ĐỖ" />
        <CarTop x={430} y={84} w={36} h={72} rot={90} fill="#64748B" label="ĐỖ" />
        <CarTop x={360} y={218} w={36} h={72} rot={90} fill="#64748B" label="ĐỖ" />
        {/* Cánh cửa bất ngờ mở ra 1m */}
        <line x1="364" y1="200" x2="342" y2="164" stroke="#B91C1C" strokeWidth="5" strokeLinecap="round" />
        <circle cx="352" cy="180" r="24" fill="#B91C1C" fillOpacity="0.26" stroke="#B91C1C" strokeWidth="2" strokeDasharray="5 3" />
        {/* Xe ta giữ cách ít nhất 1 m */}
        <CarTop x={128} y={148} w={36} h={68} rot={90} label="TA" />
        <path d="M 168 148 L 570 148" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        <Tag x={182} y={26} text="Giữ tốc độ chậm 15–25 km/h & cách cửa xe ≥ 1 m" w={312} bg="#0369A1" />
        <Tag x={536} y={26} text="Cảnh giác mở cửa đột ngột!" w={194} bg="#B91C1C" />
        <Tag x={340} y={278} text="Rà sẵn phanh · Quét xem có người ngồi ghế lái trong xe đỗ" w={366} bg="#D95F02" />
      </svg>
    );
  }

  if (id === 'motorbikeSandwich') {
    return (
      <svg viewBox="0 0 680 300" className="w-full h-auto block">
        {arrowDefs}
        <rect x="0" y="0" width="680" height="300" fill="#CBD5E1" />
        <rect x="130" y="0" width="420" height="300" fill="#475569" />
        <line x1="270" y1="0" x2="270" y2="300" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        <line x1="410" y1="0" x2="410" y2="300" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
        {/* Hai xe máy kẹp sát hai hông */}
        <rect x="282" y="136" width="14" height="32" rx={5} fill="#D95F02" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="384" y="136" width="14" height="32" rx={5} fill="#D95F02" stroke="#FFFFFF" strokeWidth="1.5" />
        {/* Xe máy tạt đầu chéo */}
        <rect x="448" y="88" width="14" height="30" rx={5} fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M 444 102 Q 390 88 352 72" fill="none" stroke="#B91C1C" strokeWidth="3" strokeDasharray="5 4" markerEnd="url(#arr-danger)" />
        {/* Xe ta giữ thẳng ổn định */}
        <CarTop x={340} y={162} w={42} h={82} label="TA" />
        <path d="M 340 116 L 340 44" fill="none" stroke="#047857" strokeWidth="4" markerEnd="url(#arr-pass)" />
        <Tag x={118} y={84} text="Không giật lái trái/phải" w={172} bg="#047857" />
        <Tag x={566} y={84} text="Xe máy tạt đầu: rà phanh" w={184} bg="#B91C1C" />
        <Tag x={340} y={272} text="Giữ tốc độ đều, rà nhẹ phanh, KHÔNG còi gấp gây hoảng" w={364} bg="#0F2942" />
      </svg>
    );
  }

  // creepTrafficQueue
  return (
    <svg viewBox="0 0 680 280" className="w-full h-auto block">
      {arrowDefs}
      <rect x="0" y="0" width="680" height="280" fill="#CBD5E1" />
      <rect x="0" y="64" width="680" height="152" fill="#475569" />
      <line x1="0" y1="140" x2="680" y2="140" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
      {/* Hàng xe nối đuôi */}
      <CarTop x={560} y={176} w={36} h={68} rot={90} fill="#64748B" label="XE" />
      <CarTop x={392} y={176} w={36} h={68} rot={90} fill="#64748B" label="TR" />
      {/* Khoảng đệm an toàn 2m */}
      <rect x="228" y="158" width="122" height="36" rx={4} fill="#047857" fillOpacity="0.28" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
      <CarTop x={182} y={176} w={36} h={68} rot={90} label="TA" />
      <text x={289} y={180} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ECFDF5">~2 m đệm</text>
      {/* Dòng xe nhanh làn bên trái */}
      <CarTop x={110} y={102} w={34} h={62} rot={90} fill="#94A3B8" />
      <CarTop x={320} y={102} w={34} h={62} rot={90} fill="#94A3B8" />
      <Tag x={184} y={34} text="Giữ đệm ~2 m · Nhích theo nhịp lớn" w={252} bg="#047857" />
      <Tag x={496} y={34} text="Tránh rà nửa côn liên tục gây cháy côn" w={274} bg="#B91C1C" />
      <Tag x={340} y={252} text="Dừng trên 10 giây: về mo N + giữ phanh cho nghỉ chân trái" w={368} bg="#0369A1" />
    </svg>
  );
};

export const TopDownTrajectoryDiagram: React.FC<TopDownTrajectoryDiagramProps> = ({
  diagramId,
  caption,
  compact = false,
}) => (
  <figure className={`bg-white border border-slate-200 rounded-md overflow-hidden print-avoid-break ${compact ? 'my-2.5' : 'my-4'}`}>
    <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
      <span className="font-bold text-navy-900">{TOP_DOWN_TITLES[diagramId]}</span>
      <span className="text-[11px] font-medium text-slate-600">
        Góc 4 · Sơ đồ từ trên cao
      </span>
    </div>
    <div className="w-full overflow-hidden">
      <DiagramSvgBody id={diagramId} />
    </div>
    {caption && (
      <figcaption className="px-3.5 py-2.5 border-t border-slate-200 text-xs text-slate-700 leading-relaxed bg-white">
        {caption}
      </figcaption>
    )}
  </figure>
);
