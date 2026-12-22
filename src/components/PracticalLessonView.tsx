import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Hand,
  Lightbulb,
  MapPin,
  Scale,
  ShieldAlert,
  Wrench,
  XCircle,
} from 'lucide-react';
import { IMAGE_ORIGIN_LABEL } from '../data/assets';
import { getImageMeta, getImageUrl } from '../data/imageRegistry';
import { getLessonStoryboard } from '../data/storyboardManifest';
import { CAMERA_ANGLE_LABEL, type ManualGroupMeta, type PracticalLesson } from '../types/manual';
import { ActionText } from './ActionText';
import { ManualDiagram } from './ManualDiagram';
import { StoryboardStrip } from './StoryboardStrip';

interface PracticalLessonViewProps {
  group: ManualGroupMeta;
  lesson: PracticalLesson;
  lessonIndex: number;
  totalInGroup: number;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  prevLesson?: PracticalLesson;
  nextLesson?: PracticalLesson;
  onSelectLesson: (lesson: PracticalLesson) => void;
}

const TAG_STYLE: Record<PracticalLesson['knowledgeTag'], string> = {
  Luật: 'text-[#B91C1C] border-[#B91C1C]',
  'Kỹ thuật': 'text-[#075985] border-[#0369A1]',
  'Kinh nghiệm': 'text-[#B84E00] border-[#D95F02]',
};

export const PracticalLessonView: React.FC<PracticalLessonViewProps> = ({
  group,
  lesson,
  lessonIndex,
  totalInGroup,
  isCompleted,
  onToggleComplete,
  prevLesson,
  nextLesson,
  onSelectLesson,
}) => {
  const [showDetailedDiagram, setShowDetailedDiagram] = useState(false);
  const storyboard = getLessonStoryboard(lesson.id);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Đường dẫn gọn (không pill soup) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-xs sm:text-sm text-slate-600">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono font-semibold text-[#0F2942]">
            {group.id}.{lessonIndex + 1}
          </span>
          <span className="text-slate-300">/</span>
          <span className="truncate font-medium">{group.shortTitle}</span>
          <span className="text-slate-300">·</span>
          <span className={`font-semibold border-b-2 ${TAG_STYLE[lesson.knowledgeTag]}`}>
            {lesson.knowledgeTag}
          </span>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Bài {lessonIndex + 1}/{totalInGroup} nhóm {group.id}
        </span>
      </div>

      {/* Tiêu đề bài học lớn, thoáng */}
      <header className="mt-5 mb-5">
        <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#0F2942] leading-snug">
          {lesson.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600">{group.focusRule}</p>
      </header>

      {/* Cảnh báo giám sát an toàn (nếu có) */}
      {lesson.supervisionRequired && (
        <div className="mb-5 flex items-start gap-2.5 border-l-4 border-[#DC2626] bg-[#FEF2F2] px-4 py-3 text-sm text-[#7F1D1D]">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
          <div>
            <strong className="font-bold">Lưu ý an toàn: </strong>
            {lesson.supervisionNote ??
              'Tập bài này ở khu vực an toàn dưới sự giám sát trực tiếp của giáo viên.'}
          </div>
        </div>
      )}

      {/* Ghi chú phạm vi áp dụng (không nói chung chung) */}
      {lesson.safetyDisclaimer && (
        <div className="mb-5 border-l-4 border-[#D95F02] bg-[#FFF8F2] px-4 py-3 text-sm text-[#7C2D12]">
          <strong className="font-bold">Lưu ý quan trọng: </strong>
          {lesson.safetyDisclaimer}
        </div>
      )}

      {/* Dấu hiệu sớm (riêng Nhóm H) */}
      {lesson.earlyWarning && (
        <section className="mb-5 border-l-4 border-[#D95F02] bg-[#FFF8F2] px-4 py-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#B84E00] mb-1">
            Dấu hiệu nhận biết sớm
          </div>
          <p className="text-[15px] text-slate-800 leading-relaxed">
            <ActionText text={lesson.earlyWarning} />
          </p>
        </section>
      )}

      {/* 1. TÌNH HUỐNG */}
      <section className="mb-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
          <MapPin className="w-4 h-4 text-[#0369A1]" />
          Tình huống · Khi nào gặp?
        </div>
        <p className="text-[15.5px] text-slate-800 leading-relaxed">
          <ActionText text={lesson.situation} />
        </p>
      </section>

      {/* HÌNH ẢNH MINH HỌA 1–1 (KHÔNG CẮT XÉN, GHI RÕ NGUỒN THẬT/AI) */}
      {lesson.imageIds.length > 0 && (
        <div
          className={`mb-6 grid gap-4 ${
            lesson.imageIds.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {lesson.imageIds.map((imgId) => {
            const meta = getImageMeta(imgId);
            const caption = lesson.imageCaptions?.[imgId] ?? meta.description;
            const isUnverifiedPhoto = meta.source === 'unverified-photo';
            return (
              <figure
                key={imgId}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="bg-slate-900/5 flex items-center justify-center">
                  <img
                    src={getImageUrl(imgId)}
                    alt={meta.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[420px] object-contain"
                  />
                </div>
                <figcaption className="p-3.5 text-sm text-slate-700 border-t border-slate-200 bg-white leading-snug">
                  <div className="font-semibold text-[#0F2942] mb-1">{caption}</div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
                    <span>
                      Nguồn:{' '}
                      <strong className={isUnverifiedPhoto ? 'text-[#B84E00]' : 'text-[#075985]'}>
                        {IMAGE_ORIGIN_LABEL[meta.source]}
                      </strong>
                    </span>
                    <span>·</span>
                    <span>{CAMERA_ANGLE_LABEL[meta.cameraAngle]}</span>
                    <span>·</span>
                    <span className="font-mono text-[11px]">Mã: {meta.id}</span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}

      {/* STORYBOARD THAO TÁC 4–6 KHUNG (ưu tiên asset tĩnh theo manifest, tự fallback SVG) */}
      {storyboard && <StoryboardStrip spec={storyboard} />}

      {/* SƠ ĐỒ KỸ THUẬT VECTOR CHI TIẾT (POV / Top-down mở rộng khi cần xem sâu) */}
      {lesson.diagramId && (
        <div className="mb-5">
          <button
            type="button"
            onClick={() => setShowDetailedDiagram((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-[#0F2942] hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <span>
              {showDetailedDiagram
                ? 'Ẩn sơ đồ POV / Top-down chi tiết'
                : 'Xem sơ đồ POV / Top-down chi tiết'}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${
                showDetailedDiagram ? 'rotate-180' : ''
              }`}
            />
          </button>
          {showDetailedDiagram && <ManualDiagram id={lesson.diagramId} />}
        </div>
      )}

      {/* 2. CÁCH LÀM (Bước 1, 2, 3, 4...) */}
      <section className="mb-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-3">
          Cách làm · Từng bước rõ ràng
        </h2>
        <ol className="space-y-3">
          {lesson.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold w-6 h-6 rounded bg-[#0F2942] text-white flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-[15.5px] sm:text-base text-slate-900 leading-relaxed">
                <ActionText text={step} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Bảng tham khảo gọn nhẹ (chỉ hiện khi bài thực sự cần) */}
      {lesson.referenceTable && (
        <section className="mb-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
            <h3 className="text-sm font-bold text-[#0F2942]">{lesson.referenceTable.title}</h3>
            <p className="text-xs text-slate-600 mt-0.5">{lesson.referenceTable.note}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70">
                  {lesson.referenceTable.headers.map((h) => (
                    <th key={h} className="px-4 py-2 font-semibold text-[#0F2942]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lesson.referenceTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-slate-100 last:border-b-0">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 text-slate-800 ${
                          cIdx === 0 ? 'font-semibold text-[#0F2942]' : ''
                        } ${cIdx === 2 ? 'font-mono text-xs sm:text-sm tabular-nums' : ''}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* CĂN CỨ PHÁP LUẬT VIỆT NAM HIỆN HÀNH (KHI ĐÃ KIỂM CHỨNG) */}
      {lesson.legalBasis && (
        <section className="mb-5 rounded-xl border border-[#7DD3FC] bg-[#F0F9FF] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#075985]">
              <Scale className="w-4 h-4" />
              Căn cứ pháp luật Việt Nam hiện hành
            </div>
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                lesson.legalBasis.status === 'verified'
                  ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                  : 'bg-[#FFF7ED] border-[#FDBA74] text-[#B84E00]'
              }`}
            >
              {lesson.legalBasis.status === 'verified' ? 'Đã kiểm chứng' : 'Chưa xác minh'}
            </span>
          </div>
          <p className="text-[14.5px] text-slate-900 leading-relaxed">
            <strong className="text-[#0F2942]">Quy tắc cần nhớ: </strong>
            {lesson.legalBasis.rule}
          </p>
          <p className="mt-1.5 text-[14.5px] text-slate-800 leading-relaxed">
            <strong className="text-[#0F2942]">Hành động phải làm: </strong>
            {lesson.legalBasis.action}
          </p>
          <div className="mt-2.5 pt-2 border-t border-[#BAE6FD] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
            <span>
              <strong className="text-[#0F2942]">Nguồn chính thức:</strong> {lesson.legalBasis.source}
            </span>
            <span>·</span>
            <span>{lesson.legalBasis.effectiveDate}</span>
          </div>
        </section>
      )}

      {/* 3. NHÌN & 4. CHÂN / TAY */}
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <section className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#075985] mb-1.5">
            <Eye className="w-4 h-4" /> Nhìn vào đâu?
          </div>
          <p className="text-[15px] text-slate-800 leading-relaxed">
            <ActionText text={lesson.lookAt} />
          </p>
        </section>
        <section className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-1.5">
            <Hand className="w-4 h-4 text-[#0F2942]" /> Chân / tay làm gì?
          </div>
          <p className="text-[15px] text-slate-800 leading-relaxed">
            <ActionText text={lesson.handsFeet} />
          </p>
        </section>
      </div>

      {/* 5. DẤU HIỆU ĐÚNG */}
      <section className="mb-4 border-l-4 border-[#047857] bg-[#ECFDF5] px-4 py-3.5 rounded-r-xl">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065F46] mb-1">
          <CheckCircle2 className="w-4 h-4" /> Dấu hiệu đang làm đúng
        </div>
        <p className="text-[15px] text-slate-900 leading-relaxed">
          <ActionText text={lesson.rightSigns} />
        </p>
      </section>

      {/* 6. LỖI THƯỜNG GẶP & 7. SỬA LỖI */}
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <section className="bg-white border border-slate-200 border-t-4 border-t-[#DC2626] rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B91C1C] mb-1.5">
            <AlertTriangle className="w-4 h-4" /> Lỗi thường gặp
          </div>
          <p className="text-[15px] text-slate-800 leading-relaxed">
            <ActionText text={lesson.commonMistakes} />
          </p>
        </section>
        <section className="bg-white border border-slate-200 border-t-4 border-t-[#0369A1] rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#075985] mb-1.5">
            <Wrench className="w-4 h-4" /> Cách sửa lỗi
          </div>
          <p className="text-[15px] text-slate-800 leading-relaxed">
            <ActionText text={lesson.howToFix} />
          </p>
        </section>
      </div>

      {/* Tuyệt đối tránh (riêng Nhóm H) */}
      {lesson.avoidAction && (
        <section className="mb-5 border-2 border-[#DC2626] bg-[#FEF2F2] rounded-xl px-4 py-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B91C1C] mb-1">
            <XCircle className="w-4 h-4" /> Hành động cần tránh
          </div>
          <p className="text-[15px] font-medium text-[#7F1D1D] leading-relaxed">
            <ActionText text={lesson.avoidAction} />
          </p>
        </section>
      )}

      {/* 8. MẸO NHỚ NHANH */}
      <section className="mb-4 rounded-xl bg-[#0F2942] text-white px-5 py-4 flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#BAE6FD] mb-0.5">
            Mẹo nhớ nhanh
          </div>
          <p className="text-base sm:text-[17px] font-semibold leading-snug">{lesson.quickTip}</p>
        </div>
      </section>

      {/* 9. THỰC HÀNH */}
      <section className="mb-6 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 flex items-start gap-2.5">
        <Compass className="w-4 h-4 text-[#0F2942] shrink-0 mt-1" />
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-0.5">
            Thực hành
          </div>
          <p className="text-[15px] text-slate-800 leading-relaxed">{lesson.practiceGuide}</p>
        </div>
      </section>

      {/* Thanh hành động đáy bài */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border cursor-pointer transition-colors ${
            isCompleted
              ? 'bg-[#ECFDF5] border-[#047857] text-[#065F46]'
              : 'bg-white border-[#0F2942] text-[#0F2942] hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Đã nắm vững bài này' : 'Đánh dấu đã nắm vững'}
        </button>

        <div className="flex items-center gap-2">
          {prevLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-[#0F2942] hover:bg-slate-50 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Bài trước
            </button>
          )}
          {nextLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] cursor-pointer"
            >
              Bài tiếp <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
