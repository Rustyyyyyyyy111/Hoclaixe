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

  // intersectionGiveWay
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
