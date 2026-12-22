import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  List,
  Maximize2,
  PlaySquare,
  Scale,
  X,
} from 'lucide-react';
import {
  OverlayAnnotation,
  VISUAL_SOURCE_LABEL,
  VISUAL_VIEWPOINT_LABEL,
  VisualComparisonSide,
  VisualSequence,
  VisualSourceKind,
  VisualStepFrame,
} from '../../types/textbook';
import { TEXTBOOK_IMAGES } from '../../data/assets';
import { TopDownTrajectoryDiagram } from './TopDownTrajectoryDiagram';

interface StepSequenceViewerProps {
  sequence: VisualSequence;
  defaultMode?: 'step' | 'strip' | 'compare';
  printAll?: boolean;
}

const TONE_HEX: Record<NonNullable<OverlayAnnotation['tone']>, string> = {
  guide: '#0369A1',
  safety: '#D95F02',
  danger: '#B91C1C',
  pass: '#047857',
  navy: '#0F2942',
};

const SOURCE_TEXT_CLASS: Record<VisualSourceKind, string> = {
  'real-photo': 'text-pass-700',
  'ai-simulated': 'text-safety-700',
  'top-down-diagram': 'text-guide-700',
  placeholder: 'text-slate-600',
};

const OverlayLayer: React.FC<{ annotations?: OverlayAnnotation[]; aspect: '16:9' | '4:3' }> = ({
  annotations,
  aspect,
}) => {
  if (!annotations || annotations.length === 0) return null;
  const h = aspect === '16:9' ? 450 : 600;
  return (
    <svg
      viewBox={`0 0 800 ${h}`}
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        {Object.entries(TONE_HEX).map(([k, hex]) => (
          <marker
            key={k}
            id={`ov-arr-${k}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill={hex} />
          </marker>
        ))}
      </defs>
      {annotations.map((ann, idx) => {
        const tone = ann.tone || 'guide';
        const hex = TONE_HEX[tone];
        if (ann.kind === 'arrow' && ann.x2 !== undefined && ann.y2 !== undefined) {
          return (
            <line
              key={idx}
              x1={ann.x}
              y1={ann.y}
              x2={ann.x2}
              y2={ann.y2}
              stroke={hex}
              strokeWidth={4}
              strokeLinecap="round"
              markerEnd={`url(#ov-arr-${tone})`}
            />
          );
        }
        if (ann.kind === 'circle') {
          return (
            <circle
              key={idx}
              cx={ann.x}
              cy={ann.y}
              r={ann.r ?? 44}
              fill={hex}
              fillOpacity={0.14}
              stroke={hex}
              strokeWidth={3.5}
              strokeDasharray="8 5"
            />
          );
        }
        if (ann.kind === 'zone' && ann.w && ann.h) {
          return (
            <rect
              key={idx}
              x={ann.x}
              y={ann.y}
              width={ann.w}
              height={ann.h}
              rx={8}
              fill={hex}
              fillOpacity={0.12}
              stroke={hex}
              strokeWidth={3}
              strokeDasharray="8 5"
            />
          );
        }
        if (ann.kind === 'label' && ann.text) {
          const width = Math.max(110, ann.w ?? ann.text.length * 8.2 + 24);
          return (
            <g key={idx}>
              <rect
                x={ann.x - width / 2}
                y={ann.y - 16}
                width={width}
                height={32}
                rx={6}
                fill={hex}
                fillOpacity={0.94}
              />
              <text
                x={ann.x}
                y={ann.y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="#FFFFFF"
                fontFamily="'Be Vietnam Pro', sans-serif"
              >
                {ann.text}
              </text>
            </g>
          );
        }
        return null;
      })}
    </svg>
  );
};

const FrameMedia: React.FC<{
  frame: VisualStepFrame;
  showOverlay: boolean;
  onZoom?: () => void;
}> = ({ frame, showOverlay, onZoom }) => {
  const [failed, setFailed] = useState(false);

  const hasPhoto =
    (frame.sourceKind === 'real-photo' || frame.sourceKind === 'ai-simulated') &&
    Boolean(frame.imageKey) &&
    !failed;

  if (hasPhoto && frame.imageKey && frame.diagramId) {
    const aspect = frame.aspect ?? '16:9';
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch">
        <div className="relative w-full overflow-hidden rounded border border-slate-200 bg-slate-100 flex flex-col justify-center">
          <img
            src={TEXTBOOK_IMAGES[frame.imageKey]}
            alt={`Bước ${frame.stepNumber}: ${frame.title}`}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full min-h-[210px] block object-cover"
          />
          {showOverlay && <OverlayLayer annotations={frame.overlays} aspect={aspect} />}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2.5 py-1 rounded bg-navy-900/90 text-white text-xs font-bold tabular-nums">
              Bước {frame.stepNumber}
            </span>
            <span className="px-2.5 py-1 rounded bg-navy-900/85 text-white text-[11px] font-medium">
              {VISUAL_SOURCE_LABEL[frame.sourceKind]}
            </span>
          </div>
          {onZoom && (
            <button
              type="button"
              onClick={onZoom}
              aria-label="Phóng to ảnh bước này"
              className="print:hidden absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-2 rounded bg-white/95 text-navy-900 text-xs font-semibold shadow-sm border border-slate-300 hover:bg-white cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Phóng to
            </button>
          )}
        </div>
        <div className="flex flex-col justify-center rounded border border-slate-200 bg-white overflow-hidden">
          <TopDownTrajectoryDiagram
            diagramId={frame.diagramId}
            caption={undefined}
            compact
          />
        </div>
      </div>
    );
  }

  if (frame.sourceKind === 'top-down-diagram' && frame.diagramId) {
    return (
      <TopDownTrajectoryDiagram
        diagramId={frame.diagramId}
        caption={undefined}
        compact
      />
    );
  }

  if (hasPhoto && frame.imageKey) {
    const aspect = frame.aspect ?? '4:3';
    return (
      <div className="relative w-full overflow-hidden rounded border border-slate-200 bg-slate-100">
        <img
          src={TEXTBOOK_IMAGES[frame.imageKey]}
          alt={`Bước ${frame.stepNumber}: ${frame.title}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-auto block object-cover"
        />
        {showOverlay && <OverlayLayer annotations={frame.overlays} aspect={aspect} />}
        {/* Scrim thanh tiêu đề nhỏ phía trên cùng bên trái */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded bg-navy-900/90 text-white text-xs font-bold tabular-nums">
            Bước {frame.stepNumber}
          </span>
          <span className="px-2.5 py-1 rounded bg-navy-900/85 text-white text-[11px] font-medium">
            {VISUAL_SOURCE_LABEL[frame.sourceKind]}
          </span>
        </div>
        {onZoom && (
          <button
            type="button"
            onClick={onZoom}
            aria-label="Phóng to ảnh bước này"
            className="print:hidden absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-2 rounded bg-white/95 text-navy-900 text-xs font-semibold shadow-sm border border-slate-300 hover:bg-white cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Phóng to
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full rounded border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 flex flex-col items-start gap-2">
      <div className="flex items-center gap-2 text-navy-900 font-bold text-xs">
        <Camera className="w-4 h-4 text-safety-600 shrink-0" />
        <span>
          Bước {frame.stepNumber} · {VISUAL_SOURCE_LABEL.placeholder}
        </span>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">
        {frame.shotBrief || 'Khung hình này đã lên đặc tả chi tiết và đang chờ lượt tạo ảnh / chụp bổ sung.'}
      </p>
    </div>
  );
};

const SevenFieldGrid: React.FC<{ frame: VisualStepFrame }> = ({ frame }) => {
  const rows: Array<{ label: string; value: string; accent?: string }> = [
    { label: 'Đang làm bước nào', value: frame.actionSummary },
    { label: 'Chân trái', value: frame.leftFoot },
    { label: 'Chân phải', value: frame.rightFoot },
    { label: 'Tay đang làm gì', value: frame.hands },
    { label: 'Mắt đang nhìn đâu', value: frame.eyes },
    { label: 'Tốc độ thực hiện', value: frame.tempo },
    { label: 'Lỗi thường gặp', value: frame.commonError, accent: 'text-danger-700' },
  ];

  return (
    <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2.5 text-xs leading-relaxed">
      {rows.map((r) => (
        <div
          key={r.label}
          className={r.label === 'Lỗi thường gặp' ? 'sm:col-span-2 lg:col-span-3 pt-2 border-t border-slate-100' : ''}
        >
          <span className={`block font-bold mb-0.5 ${r.accent ?? 'text-navy-900'}`}>{r.label}</span>
          <span className="text-slate-700">{r.value}</span>
        </div>
      ))}
    </div>
  );
};

const ComparisonCard: React.FC<{ side: VisualComparisonSide }> = ({ side }) => {
  const isRight = side.verdict === 'right';
  return (
    <div
      className={`rounded-md border p-4 flex flex-col gap-2.5 ${
        isRight ? 'border-pass-600/35 bg-pass-50/40' : 'border-danger-600/35 bg-danger-50/40'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className={`font-bold ${isRight ? 'text-pass-700' : 'text-danger-700'}`}>
          {isRight ? 'ĐÚNG · Nên làm' : 'SAI · Dễ mắc lỗi'}
        </span>
        <span className={`text-[11px] font-medium ${SOURCE_TEXT_CLASS[side.sourceKind]}`}>
          {VISUAL_SOURCE_LABEL[side.sourceKind]}
        </span>
      </div>
      <h5 className="text-sm font-bold text-navy-900">{side.headline}</h5>
      {side.diagramId ? (
        <TopDownTrajectoryDiagram diagramId={side.diagramId} compact />
      ) : side.imageKey ? (
        <div className="overflow-hidden rounded border border-slate-200 bg-slate-100">
          <img
            src={TEXTBOOK_IMAGES[side.imageKey]}
            alt={side.headline}
            referrerPolicy="no-referrer"
            className="w-full h-auto block object-cover"
          />
        </div>
      ) : null}
      <p className="text-xs text-slate-700 leading-relaxed">{side.description}</p>
      <p className="text-xs text-navy-900 leading-relaxed pt-2 border-t border-slate-200/80">
        <strong>Hệ quả: </strong>
        {side.outcome}
      </p>
    </div>
  );
};

export const StepSequenceViewer: React.FC<StepSequenceViewerProps> = ({
  sequence,
  defaultMode = 'step',
  printAll = false,
}) => {
  const [mode, setMode] = useState<'step' | 'strip' | 'compare'>(defaultMode);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const [zoomFrame, setZoomFrame] = useState<VisualStepFrame | null>(null);

  const total = sequence.frames.length;
  const activeFrame = sequence.frames[activeIdx] ?? sequence.frames[0];

  useEffect(() => {
    setActiveIdx(0);
  }, [sequence.id]);

  useEffect(() => {
    if (!zoomFrame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomFrame(null);
      if (e.key === 'ArrowRight') {
        setActiveIdx((i) => {
          const next = Math.min(total - 1, i + 1);
          setZoomFrame(sequence.frames[next]);
          return next;
        });
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((i) => {
          const prev = Math.max(0, i - 1);
          setZoomFrame(sequence.frames[prev]);
          return prev;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomFrame, sequence.frames, total]);

  const effectiveMode = printAll ? 'strip' : mode;

  return (
    <section
      className="my-6 bg-white border border-slate-200 rounded-md overflow-hidden print-avoid-break-inside"
      aria-label={sequence.title}
    >
      {/* Đầu mục chuỗi bước — metadata chữ gọn với dấu · */}
      <div className="px-4 sm:px-5 py-4 bg-slate-50 border-b border-slate-200 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-mono font-bold text-safety-700">{sequence.code}</span>
            <span aria-hidden="true">·</span>
            <span>Nhóm {sequence.groupOrder}: {sequence.groupName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{total} khung bước</span>
          </div>
          <span className="text-[11px] font-medium text-navy-900">
            {sequence.statusNote}
          </span>
        </div>

        <h4 className="text-base sm:text-lg font-bold text-navy-900 leading-snug">
          {sequence.title}
        </h4>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{sequence.goal}</p>

        {/* Thanh chuyển chế độ xem & bật/tắt mũi tên */}
        {!printAll && (
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 print:hidden">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setMode('step')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'step'
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-700 hover:text-navy-900'
                }`}
              >
                <PlaySquare className="w-3.5 h-3.5" />
                Từng bước
              </button>
              <button
                type="button"
                onClick={() => setMode('strip')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'strip'
                    ? 'bg-white text-navy-900 shadow-sm'
                    : 'text-slate-700 hover:text-navy-900'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                Toàn chuỗi ({total})
              </button>
              {sequence.comparison && (
                <button
                  type="button"
                  onClick={() => setMode('compare')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'compare'
                      ? 'bg-white text-navy-900 shadow-sm'
                      : 'text-slate-700 hover:text-navy-900'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  Đúng / Sai
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowOverlay((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded border border-slate-300 bg-white text-navy-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              {showOverlay ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showOverlay ? 'Ẩn mũi tên' : 'Hiện mũi tên'}
            </button>
          </div>
        )}
      </div>

      {/* CHẾ ĐỘ 1: XEM TỪNG BƯỚC (MẶC ĐỊNH) */}
      {effectiveMode === 'step' && activeFrame && (
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-bold text-navy-900 tabular-nums">
                Bước {activeFrame.stepNumber} / {total}
              </span>
              <span aria-hidden="true">·</span>
              <span>{VISUAL_VIEWPOINT_LABEL[activeFrame.viewpoint]}</span>
              <span aria-hidden="true">·</span>
              <span className={`font-semibold ${SOURCE_TEXT_CLASS[activeFrame.sourceKind]}`}>
                {VISUAL_SOURCE_LABEL[activeFrame.sourceKind]}
              </span>
            </div>
          </div>

          <h5 className="text-sm sm:text-base font-bold text-navy-900 mb-3">
            {activeFrame.title}
          </h5>

          <FrameMedia
            frame={activeFrame}
            showOverlay={showOverlay}
            onZoom={
              activeFrame.imageKey &&
              (activeFrame.sourceKind === 'real-photo' || activeFrame.sourceKind === 'ai-simulated')
                ? () => setZoomFrame(activeFrame)
                : undefined
            }
          />

          <p className="mt-2.5 text-xs sm:text-sm font-medium text-navy-900 leading-relaxed">
            {activeFrame.shortCaption}
          </p>

          {/* Thanh điều hướng Tiếp / Trước thân thiện iPad */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 py-2.5 px-3 bg-slate-50 rounded-md border border-slate-200 print:hidden">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              disabled={activeIdx === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded border border-slate-300 bg-white text-xs font-bold text-navy-900 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Bước trước
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {sequence.frames.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Xem bước ${f.stepNumber}`}
                  className={`w-9 h-9 rounded text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-navy-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {f.stepNumber}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveIdx((i) => Math.min(total - 1, i + 1))}
              disabled={activeIdx === total - 1}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded bg-navy-900 text-white text-xs font-bold hover:bg-navy-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              Bước tiếp
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <SevenFieldGrid frame={activeFrame} />
          {activeFrame.sourceNote && (
            <p className="mt-2.5 text-[11px] text-slate-500 italic">{activeFrame.sourceNote}</p>
          )}
        </div>
      )}

      {/* CHẾ ĐỘ 2: TOÀN CHUỖI (DỌC 1 -> N, DÙNG CẢ KHI IN A4) */}
      {effectiveMode === 'strip' && (
        <div className="divide-y divide-slate-200">
          {sequence.frames.map((frame, idx) => (
            <div key={frame.id} className="p-4 sm:p-5 print-avoid-break">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 mb-1.5">
                <span className="font-bold text-navy-900 tabular-nums">
                  Bước {frame.stepNumber} / {total}
                </span>
                <span aria-hidden="true">·</span>
                <span>{VISUAL_VIEWPOINT_LABEL[frame.viewpoint]}</span>
                <span aria-hidden="true">·</span>
                <span className={`font-semibold ${SOURCE_TEXT_CLASS[frame.sourceKind]}`}>
                  {VISUAL_SOURCE_LABEL[frame.sourceKind]}
                </span>
              </div>
              <h5 className="text-sm sm:text-base font-bold text-navy-900 mb-3">
                {frame.title}
              </h5>
              <FrameMedia
                frame={frame}
                showOverlay={showOverlay}
                onZoom={
                  !printAll &&
                  frame.imageKey &&
                  (frame.sourceKind === 'real-photo' || frame.sourceKind === 'ai-simulated')
                    ? () => {
                        setActiveIdx(idx);
                        setZoomFrame(frame);
                      }
                    : undefined
                }
              />
              <p className="mt-2.5 text-xs sm:text-sm font-medium text-navy-900 leading-relaxed">
                {frame.shortCaption}
              </p>
              <SevenFieldGrid frame={frame} />
              {frame.sourceNote && (
                <p className="mt-2 text-[11px] text-slate-500 italic">{frame.sourceNote}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* CHẾ ĐỘ 3: SO SÁNH ĐÚNG / SAI */}
      {effectiveMode === 'compare' && sequence.comparison && (
        <div className="p-4 sm:p-5 space-y-3">
          <h5 className="text-sm sm:text-base font-bold text-navy-900">
            {sequence.comparison.title}
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            <ComparisonCard side={sequence.comparison.right} />
            <ComparisonCard side={sequence.comparison.wrong} />
          </div>
        </div>
      )}

      {/* Sơ đồ quỹ đạo từ trên cao đi kèm (nếu có) */}
      {sequence.topDownDiagramId && (
        <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-slate-200 bg-slate-50/60">
          <TopDownTrajectoryDiagram
            diagramId={sequence.topDownDiagramId}
            caption={sequence.topDownCaption}
            compact
          />
        </div>
      )}

      {/* Hộp so sánh Đúng/Sai hiện sẵn khi in A4 */}
      {printAll && sequence.comparison && (
        <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-slate-200 print-avoid-break">
          <h5 className="text-sm font-bold text-navy-900 mb-3">{sequence.comparison.title}</h5>
          <div className="grid grid-cols-2 gap-3">
            <ComparisonCard side={sequence.comparison.right} />
            <ComparisonCard side={sequence.comparison.wrong} />
          </div>
        </div>
      )}

      {/* Hộp phóng to toàn màn hình (Lightbox) */}
      {zoomFrame && zoomFrame.imageKey && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Phóng to bước ${zoomFrame.stepNumber}`}
          className="fixed inset-0 z-50 bg-slate-950/92 flex flex-col p-3 sm:p-6"
          onClick={() => setZoomFrame(null)}
        >
          <div
            className="flex items-center justify-between gap-3 text-white pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs text-slate-300 truncate">
                Bước {zoomFrame.stepNumber}/{total} · {VISUAL_VIEWPOINT_LABEL[zoomFrame.viewpoint]} ·{' '}
                {VISUAL_SOURCE_LABEL[zoomFrame.sourceKind]}
              </p>
              <h5 className="text-sm sm:text-base font-bold truncate">{zoomFrame.title}</h5>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowOverlay((v) => !v)}
                className="px-3 py-2 min-h-[40px] rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
              >
                {showOverlay ? 'Ẩn mũi tên' : 'Hiện mũi tên'}
              </button>
              <button
                type="button"
                onClick={() => setZoomFrame(null)}
                aria-label="Đóng xem phóng to"
                className="w-10 h-10 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 flex items-center justify-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-w-5xl w-full rounded overflow-hidden bg-black">
              <img
                src={TEXTBOOK_IMAGES[zoomFrame.imageKey]}
                alt={zoomFrame.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto block max-h-[72vh] object-contain mx-auto"
              />
              {showOverlay && (
                <OverlayLayer
                  annotations={zoomFrame.overlays}
                  aspect={zoomFrame.aspect ?? '4:3'}
                />
              )}
            </div>
          </div>

          <div
            className="pt-3 flex flex-wrap items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => {
                const prev = Math.max(0, activeIdx - 1);
                setActiveIdx(prev);
                setZoomFrame(sequence.frames[prev]);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded bg-white/15 hover:bg-white/25 disabled:opacity-35 text-xs font-bold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Bước trước
            </button>
            <p className="text-xs text-slate-200 max-w-xl text-center">{zoomFrame.shortCaption}</p>
            <button
              type="button"
              disabled={activeIdx === total - 1}
              onClick={() => {
                const next = Math.min(total - 1, activeIdx + 1);
                setActiveIdx(next);
                setZoomFrame(sequence.frames[next]);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded bg-white/15 hover:bg-white/25 disabled:opacity-35 text-xs font-bold cursor-pointer"
            >
              Bước tiếp
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
