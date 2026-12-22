import React, { useState } from 'react';
import { Camera, Eye, EyeOff, MapPin } from 'lucide-react';
import { FIGURE_VIEW_TYPE_LABEL, FigureDef, FigureViewType } from '../../types/textbook';
import { IMAGE_ORIGIN_BY_KEY, IMAGE_ORIGIN_LABEL, TEXTBOOK_IMAGES } from '../../data/assets';
import { getFigureById } from '../../data/figures';

interface TechnicalDiagramProps {
  figureId: string;
  compact?: boolean;
}

const VIEW_TYPE_TONE: Record<FigureViewType, string> = {
  A: 'text-guide-700 bg-guide-50 border-guide-600/30',
  B: 'text-safety-700 bg-safety-50 border-safety-600/30',
  C: 'text-pass-700 bg-pass-50 border-pass-600/30',
  D: 'text-navy-900 bg-slate-100 border-slate-300',
};

const ThinRefLabel: React.FC<{
  x: number;
  y: number;
  w: number;
  text: string;
  bg?: string;
}> = ({ x, y, w, text, bg = '#0F2942' }) => (
  <g>
    <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={4} fill={bg} fillOpacity={0.92} />
    <text
      x={x}
      y={y + 4}
      textAnchor="middle"
      fontSize="12"
      fontWeight="700"
      fill="#FFFFFF"
      fontFamily="'Be Vietnam Pro', sans-serif"
    >
      {text}
    </text>
  </g>
);

/**
 * Chỉ vẽ đường kẻ tham chiếu mảnh chồng trực tiếp lên ảnh chụp thật Loại A/C/D
 * (KHÔNG phải hình minh họa vector thay thế ảnh).
 */
export const RealPhotoReferenceOverlay: React.FC<{ photoKey: FigureDef['photoKey'] }> = ({
  photoKey,
}) => {
  if (photoKey === 'eyeStraight') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Vạch đứt làn đường */}
        <line x1="374" y1="246" x2="506" y2="178" stroke="#0369A1" strokeWidth="3" strokeDasharray="8 5" />
        {/* Trụ A trái */}
        <line x1="24" y1="24" x2="174" y2="232" stroke="#D95F02" strokeWidth="2.5" strokeDasharray="5 4" />
        {/* Dải che khuất capo dưới gạt mưa */}
        <line x1="286" y1="246" x2="796" y2="246" stroke="#B91C1C" strokeWidth="2.5" strokeDasharray="7 5" />
        <ThinRefLabel x={118} y={136} w={162} text="Trụ A che góc chéo" bg="#D95F02" />
        <ThinRefLabel x={476} y={120} w={218} text="Nhìn xa 30–50 m giữ thẳng" bg="#0369A1" />
        <ThinRefLabel x={556} y={272} w={330} text="Capo & mép phải bị che kín (bình thường)" bg="#B91C1C" />
      </svg>
    );
  }

  if (photoKey === 'eyeYardCones') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Hai hàng cọc hội tụ */}
        <line x1="336" y1="248" x2="522" y2="152" stroke="#0369A1" strokeWidth="3" strokeDasharray="7 5" />
        <line x1="742" y1="244" x2="622" y2="152" stroke="#0369A1" strokeWidth="3" strokeDasharray="7 5" />
        {/* Trục giữa hành lang */}
        <line x1="546" y1="248" x2="572" y2="152" stroke="#047857" strokeWidth="2.5" strokeDasharray="4 4" />
        {/* Dải khuất capo */}
        <line x1="268" y1="246" x2="798" y2="246" stroke="#B91C1C" strokeWidth="2.5" strokeDasharray="7 5" />
        <ThinRefLabel x={570} y={114} w={234} text="Hướng thẳng giữa 2 hàng cọc" bg="#047857" />
        <ThinRefLabel x={552} y={274} w={354} text="Khuất cản trước — căn bằng cọc & 2 gương" bg="#B91C1C" />
      </svg>
    );
  }

  if (photoKey === 'alignRight') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="344" y1="184" x2="406" y2="224" stroke="#D95F02" strokeWidth="3.5" strokeDasharray="7 4" />
        <rect
          x="560"
          y="216"
          width="164"
          height="94"
          rx="6"
          fill="none"
          stroke="#047857"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <ThinRefLabel x={312} y={120} w={278} text="Không lộ mép phải capo — đừng cúi tìm" bg="#D95F02" />
        <ThinRefLabel x={632} y={338} w={268} text="Đối chiếu gương phụ: song song ≈ 20 cm" bg="#047857" />
      </svg>
    );
  }

  if (photoKey === 'frontCar') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="250" y1="244" x2="548" y2="244" stroke="#B91C1C" strokeWidth="3" strokeDasharray="8 5" />
        <ThinRefLabel x={406} y={114} w={364} text="CẢNH BÁO: Dừng hơi sát (~0,8–1,0 m)" bg="#B91C1C" />
        <ThinRefLabel x={406} y={316} w={420} text="Đáy lốp sau xe trước đã bị che khuất dưới gạt mưa" bg="#D95F02" />
        <ThinRefLabel x={406} y={354} w={396} text="Nên lùi sớm để thấy dải mặt đường dưới hai lốp sau" bg="#047857" />
      </svg>
    );
  }

  if (photoKey === 'mirrorLeft') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="340" y1="158" x2="352" y2="288" stroke="#0369A1" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="412" cy="252" r="7" fill="none" stroke="#D95F02" strokeWidth="2.5" />
        <ThinRefLabel x={212} y={108} w={244} text="Vạch làn song song bên trái (~30 cm)" bg="#0369A1" />
        <ThinRefLabel x={556} y={336} w={252} text="Tay nắm cửa sau ≈ gần trục bánh sau" bg="#D95F02" />
      </svg>
    );
  }

  if (photoKey === 'rightMirror') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="396" y1="196" x2="364" y2="278" stroke="#D95F02" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="420" cy="242" r="7" fill="none" stroke="#0369A1" strokeWidth="2.5" />
        <ThinRefLabel x={196} y={106} w={254} text="Mép bó vỉa song song ≈ 15–25 cm" bg="#D95F02" />
        <ThinRefLabel x={568} y={346} w={278} text="Tay nắm cửa sau ≈ gần trục bánh sau" bg="#0369A1" />
      </svg>
    );
  }

  if (photoKey === 'pedals') {
    return (
      <svg viewBox="0 0 800 600" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="168" y1="420" x2="118" y2="510" stroke="#0F2942" strokeWidth="2" />
        <ThinRefLabel x={118} y={520} w={132} text="Bệ nghỉ chân trái" bg="#0F2942" />
        <line x1="312" y1="362" x2="262" y2="196" stroke="#0369A1" strokeWidth="2.5" />
        <ThinRefLabel x={262} y={182} w={128} text="1. Chân côn" bg="#0369A1" />
        <line x1="420" y1="364" x2="420" y2="236" stroke="#B91C1C" strokeWidth="2.5" />
        <ThinRefLabel x={420} y={222} w={140} text="2. Chân phanh" bg="#B91C1C" />
        <line x1="510" y1="340" x2="588" y2="210" stroke="#047857" strokeWidth="2.5" />
        <ThinRefLabel x={588} y={196} w={118} text="3. Chân ga" bg="#047857" />
      </svg>
    );
  }

  if (photoKey === 'shifter') {
    return (
      <svg viewBox="0 0 800 600" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="315" y1="120" x2="315" y2="164" stroke="#0F2942" strokeWidth="2.5" />
        <ThinRefLabel x={315} y={104} w={184} text="Cần số 5 cấp + R" bg="#0F2942" />
        <line x1="582" y1="204" x2="582" y2="256" stroke="#D95F02" strokeWidth="2.5" />
        <ThinRefLabel x={582} y={188} w={184} text="Phanh tay cơ khí" bg="#D95F02" />
      </svg>
    );
  }

  if (photoKey === 'wheelRightExt') {
    return (
      <svg viewBox="0 0 800 450" className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="416" y1="350" x2="520" y2="350" stroke="#D95F02" strokeWidth="3.5" />
        <line x1="416" y1="340" x2="416" y2="360" stroke="#D95F02" strokeWidth="2.5" />
        <line x1="520" y1="340" x2="520" y2="360" stroke="#D95F02" strokeWidth="2.5" />
        <ThinRefLabel x={468} y={390} w={252} text="Đo khoảng hở thật bánh trước phải" bg="#D95F02" />
        <ThinRefLabel x={646} y={120} w={182} text="Cọc tiêu mềm kiểm chứng" bg="#047857" />
      </svg>
    );
  }

  return null;
};

export const FigureCaption5Fields: React.FC<{ fig: FigureDef }> = ({ fig }) => (
  <figcaption className="mt-3 pt-3 border-t border-slate-200 space-y-1.5 text-xs leading-relaxed">
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono font-bold text-safety-700">{fig.code}:</span>
      <span className="font-bold text-navy-900">{fig.title}</span>
      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${VIEW_TYPE_TONE[fig.viewType]}`}>
        {FIGURE_VIEW_TYPE_LABEL[fig.viewType]}
      </span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-700 pt-1">
      <p>
        <strong className="text-navy-900">Tình huống:</strong> {fig.situation}
      </p>
      <p>
        <strong className="text-navy-900">Góc chụp:</strong> {fig.cameraAngle}
      </p>
      <p>
        <strong className="text-navy-900">Cần quan sát:</strong> {fig.observePoints}
      </p>
      <p>
        <strong className="text-navy-900">Liên hệ thao tác:</strong> {fig.lessonLink}
      </p>
    </div>
    <p className="text-[11px] text-slate-500 italic">{fig.sourceNote}</p>
  </figcaption>
);

export const TechnicalDiagram: React.FC<TechnicalDiagramProps> = ({ figureId, compact = false }) => {
  const fig = getFigureById(figureId);
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  if (!fig) return null;

  const hasOverlay =
    fig.status === 'photo' &&
    Boolean(
      fig.photoKey &&
        ['eyeStraight', 'eyeYardCones', 'alignRight', 'frontCar', 'mirrorLeft', 'rightMirror', 'pedals', 'shifter', 'wheelRightExt'].includes(
          fig.photoKey
        )
    );

  return (
    <figure className={`bg-white border border-slate-200 rounded-md ${compact ? 'p-3.5 my-3' : 'p-4 my-5'} print-avoid-break`}>
      {fig.status === 'photo' && fig.photoKey && !imgFailed ? (
        <div className="space-y-2">
          {hasOverlay && (
            <div className="flex items-center justify-between gap-2 print:hidden">
              <span className="text-[11px] text-slate-500">
                {fig.viewType === 'A'
                  ? 'Đường kẻ tham chiếu mặc định bật trên ảnh góc nhìn mắt người lái.'
                  : 'Có thể ẩn đường kẻ chú thích để xem ảnh chụp gốc.'}
              </span>
              <button
                type="button"
                onClick={() => setShowOverlay((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded border border-slate-300 bg-white text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                {showOverlay ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                {showOverlay ? 'Ẩn đường kẻ' : 'Hiện đường kẻ'}
              </button>
            </div>
          )}
          <div className="relative w-full overflow-hidden rounded border border-slate-200 bg-slate-100">
            <img
              src={TEXTBOOK_IMAGES[fig.photoKey]}
              alt={fig.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto block object-cover"
            />
            {IMAGE_ORIGIN_BY_KEY[fig.photoKey] === 'ai-simulated' && (
              <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded bg-navy-900/85 text-white text-[11px] font-medium pointer-events-none">
                {IMAGE_ORIGIN_LABEL['ai-simulated']}
              </span>
            )}
            {showOverlay && hasOverlay && <RealPhotoReferenceOverlay photoKey={fig.photoKey} />}
          </div>
        </div>
      ) : (
        /* Ô chờ bổ sung ảnh chụp thực tế (KHÔNG thay thế bằng SVG vẽ giả) */
        <div className="w-full rounded border-2 border-dashed border-slate-300 bg-slate-50 p-5 sm:p-6 flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900">
              <Camera className="w-4 h-4 text-safety-600 shrink-0" />
              Vị trí chờ bổ sung ảnh chụp thực tế
            </span>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${VIEW_TYPE_TONE[fig.viewType]}`}>
              {FIGURE_VIEW_TYPE_LABEL[fig.viewType]}
            </span>
          </div>
          {fig.shotBrief && (
            <p className="text-xs text-slate-700 leading-relaxed flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-guide-700 shrink-0 mt-0.5" />
              <span>
                <strong className="text-navy-900">Hướng dẫn chụp bổ sung: </strong>
                {fig.shotBrief}
              </span>
            </p>
          )}
        </div>
      )}

      <FigureCaption5Fields fig={fig} />
    </figure>
  );
};
