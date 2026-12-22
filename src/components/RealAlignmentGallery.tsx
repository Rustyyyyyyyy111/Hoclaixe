import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { TEXTBOOK_IMAGES } from '../data/assets';
import { FIGURE_VIEW_TYPE_LABEL, FigureViewType } from '../types/textbook';
import {
  REAL_ALIGNMENT_SCENES,
  RealAlignmentSceneId,
} from '../data/alignmentRealData';
import { RealPhotoReferenceOverlay } from './diagrams/TechnicalDiagram';

const TYPE_TONE: Record<FigureViewType, string> = {
  A: 'text-guide-700 bg-guide-50 border-guide-600/30',
  B: 'text-safety-700 bg-safety-50 border-safety-600/30',
  C: 'text-pass-700 bg-pass-50 border-pass-600/30',
  D: 'text-navy-900 bg-slate-100 border-slate-300',
};

interface RealAlignmentGalleryProps {
  initialSceneId?: RealAlignmentSceneId;
  compact?: boolean;
  onOpenLesson?: (lessonId: string) => void;
}

export const RealAlignmentGallery: React.FC<RealAlignmentGalleryProps> = ({
  initialSceneId = 'eye-straight',
  compact = false,
  onOpenLesson,
}) => {
  const [activeId, setActiveId] = useState<RealAlignmentSceneId>(initialSceneId);
  // Mặc định BẬT sẵn đường kẻ tham chiếu trên ảnh Loại A theo xác nhận của người dùng
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const scene =
    REAL_ALIGNMENT_SCENES.find((s) => s.id === activeId) || REAL_ALIGNMENT_SCENES[0];

  return (
    <div className="bg-white border border-slate-200 rounded-md overflow-hidden">
      {/* Đầu mục */}
      <div className="px-5 py-4 bg-navy-900 text-white flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className={`${compact ? 'text-sm' : 'text-base'} font-semibold leading-snug`}>
            Bộ 7 ảnh chụp thực tế đã kiểm duyệt phối cảnh (Loại A · C · D)
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Đặt máy đúng tầm mắt nam 1,75 m trên xe số sàn đời cũ tại Việt Nam — không phóng đại tầm nhìn, không tự ý làm lộ mép phải capo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowGuides((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded bg-white/10 hover:bg-white/20 text-white border border-white/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {showGuides ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showGuides ? 'Ẩn đường kẻ (xem ảnh gốc)' : 'Hiện đường kẻ tham chiếu'}
        </button>
      </div>

      {/* Thanh chọn 7 ảnh */}
      <div className="px-3 py-2.5 bg-slate-50 border-b border-slate-200 flex gap-1.5 overflow-x-auto">
        {REAL_ALIGNMENT_SCENES.map((item, idx) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveId(item.id);
                setImgFailed(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                active
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900 hover:text-navy-900'
              }`}
            >
              <span className={`font-mono text-[11px] tabular-nums ${active ? 'text-safety-300' : 'text-safety-600'}`}>
                0{idx + 1}
              </span>
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Ảnh chụp thật + đường kẻ tham chiếu mảnh mặc định bật */}
      <div className="relative w-full aspect-video bg-slate-900 overflow-hidden">
        {!imgFailed ? (
          <>
            <img
              src={TEXTBOOK_IMAGES[scene.photoKey]}
              alt={scene.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover block"
            />
            {showGuides && <RealPhotoReferenceOverlay photoKey={scene.photoKey} />}
          </>
        ) : (
          <div className="w-full h-full bg-navy-50 flex flex-col items-center justify-center p-6 text-center">
            <span className="text-sm font-semibold text-navy-900">Không tải được ảnh thực tế</span>
            <span className="text-xs text-slate-500 mt-1">Vui lòng làm mới trang để tải lại ảnh gốc.</span>
          </div>
        )}
      </div>

      {/* Chú thích 5 mục bắt buộc + hướng dẫn kiểm chứng */}
      <div className="px-5 py-4 border-t border-slate-200 bg-white space-y-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-safety-700">{scene.code}</span>
              <h4 className="text-sm sm:text-base font-bold text-navy-900">{scene.title}</h4>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${TYPE_TONE[scene.viewType]}`}>
                {FIGURE_VIEW_TYPE_LABEL[scene.viewType]}
              </span>
            </div>
            {onOpenLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(scene.relatedLessonId)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-guide-700 hover:text-navy-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                Mở {scene.relatedLessonLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs text-slate-700 leading-relaxed pt-1">
            <p>
              <strong className="text-navy-900">Mô tả tình huống:</strong> {scene.situation}
            </p>
            <p>
              <strong className="text-navy-900">Góc chụp:</strong> {scene.cameraAngle}
            </p>
            <p>
              <strong className="text-navy-900">Chi tiết cần quan sát:</strong> {scene.observePoints}
            </p>
            <p>
              <strong className="text-navy-900">Liên hệ thao tác:</strong> {scene.lessonLink}
            </p>
          </div>

          <p
            className={`text-[11.5px] font-semibold mt-2 ${
              scene.statusTone === 'warning' ? 'text-safety-700' : 'text-guide-700'
            }`}
          >
            Trạng thái kiểm duyệt: {scene.statusLabel}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
          <div className="p-3.5 rounded border border-slate-200 bg-pass-50/60">
            <div className="text-xs font-bold text-pass-700 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              Cách xuống xe đo kiểm chứng thật
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{scene.verifyMethod}</p>
          </div>

          <div className="p-3.5 rounded border border-slate-200 bg-safety-50/70">
            <div className="text-xs font-bold text-safety-700 mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              Lỗi người mới dễ nhầm
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{scene.commonMistake}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Bản in PDF A4: toàn bộ 7 ảnh chụp thật đã kiểm duyệt, đường kẻ mặc định bật */
export const RealAlignmentPrintSheet: React.FC = () => (
  <div className="space-y-4">
    <div className="border-b border-slate-300 pb-2">
      <h3 className="text-[13pt] font-bold text-navy-900">
        Bộ 7 ảnh chụp thực tế phối cảnh căn xe (Loại A · Loại C · Loại D)
      </h3>
      <p className="text-[8.5pt] text-slate-600 mt-0.5">
        Mọi ảnh đều đã qua kiểm duyệt: góc nhìn nam 1,75 m ngồi ghế trái xe số sàn đời cũ, không làm lộ mép phải capo giả tạo. Luôn đối chiếu bằng bài tập đo thực tế trên sân.
      </p>
    </div>

    <div className="space-y-4">
      {REAL_ALIGNMENT_SCENES.map((scene) => (
        <div
          key={scene.id}
          className="border border-slate-300 rounded overflow-hidden print-avoid-break bg-white"
        >
          <div className="px-3 py-1.5 bg-navy-50 border-b border-slate-200 flex justify-between items-center gap-2">
            <span className="text-[9.2pt] font-bold text-navy-900">
              <span className="font-mono text-safety-700 mr-1.5">{scene.code}:</span>
              {scene.title}
            </span>
            <span className="text-[7.5pt] font-semibold text-navy-900 shrink-0">
              {FIGURE_VIEW_TYPE_LABEL[scene.viewType]}
            </span>
          </div>
          <div className="relative w-full aspect-video bg-slate-100 overflow-hidden">
            <img
              src={TEXTBOOK_IMAGES[scene.photoKey]}
              alt={scene.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover block"
            />
            <RealPhotoReferenceOverlay photoKey={scene.photoKey} />
          </div>
          <div className="p-2.5 text-[7.9pt] leading-snug border-t border-slate-200 grid grid-cols-2 gap-x-3 gap-y-1">
            <p><strong>Tình huống:</strong> {scene.situation}</p>
            <p><strong>Góc chụp:</strong> {scene.cameraAngle}</p>
            <p><strong>Quan sát:</strong> {scene.observePoints}</p>
            <p><strong>Liên hệ thao tác:</strong> {scene.lessonLink}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);
