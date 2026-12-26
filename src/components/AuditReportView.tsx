import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, Scale, X } from 'lucide-react';
import {
  AUDIT_METADATA,
  IMAGE_AUDIT_FINDINGS,
  LESSON_AUDIT_ENTRIES,
  OFFICIAL_LEGAL_SOURCES,
} from '../data/auditReport';
import type { AuditStatus, ManualGroupId } from '../types/manual';

interface AuditReportViewProps {
  onClose: () => void;
  onJumpToLesson: (lessonId: string) => void;
}

const STATUS_BADGE: Record<AuditStatus, string> = {
  ĐÚNG: 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]',
  'CẦN SỬA': 'bg-[#F0F9FF] border-[#7DD3FC] text-[#075985]',
  SAI: 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C]',
  'PHỤ THUỘC LOẠI XE': 'bg-[#FFF7ED] border-[#FDBA74] text-[#B84E00]',
  'CHƯA XÁC MINH': 'bg-slate-100 border-slate-300 text-slate-700',
};

export const AuditReportView: React.FC<AuditReportViewProps> = ({
  onClose,
  onJumpToLesson,
}) => {
  const [groupFilter, setGroupFilter] = useState<'ALL' | ManualGroupId>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AuditStatus>('ALL');

  const counts = useMemo(() => {
    const map: Record<AuditStatus, number> = {
      ĐÚNG: 0,
      'CẦN SỬA': 0,
      SAI: 0,
      'PHỤ THUỘC LOẠI XE': 0,
      'CHƯA XÁC MINH': 0,
    };
    for (const item of LESSON_AUDIT_ENTRIES) {
      map[item.status] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    return LESSON_AUDIT_ENTRIES.filter((entry) => {
      if (groupFilter !== 'ALL' && entry.groupId !== groupFilter) return false;
      if (statusFilter !== 'ALL' && entry.status !== statusFilter) return false;
      return true;
    });
  }, [groupFilter, statusFilter]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2942]">
            Báo cáo kiểm định thực tế & đối chiếu pháp luật (2025)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Kiểm tra toàn bộ {AUDIT_METADATA.totalLessons} bài học, đối chiếu văn bản pháp luật Việt Nam có hiệu lực từ 01/01/2025 và ghi nhận minh bạch các giới hạn hình ảnh. Ngày kiểm tra: <strong>{AUDIT_METADATA.checkedDate}</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" /> Đóng
        </button>
      </div>

      {/* Tổng quan nhanh */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs font-semibold text-slate-500">Tổng số bài kiểm định</div>
          <div className="text-2xl font-bold text-[#0F2942] mt-0.5 tabular-nums">
            {AUDIT_METADATA.totalLessons}
          </div>
          <div className="text-xs text-slate-600 mt-0.5">
            {AUDIT_METADATA.lessonsWithLegalBasis} bài có hộp căn cứ luật
          </div>
        </div>
        <div className="rounded-xl border border-[#6EE7B7] bg-[#ECFDF5] p-3.5">
          <div className="text-xs font-semibold text-[#065F46]">ĐÚNG / Đã hoàn thiện</div>
          <div className="text-2xl font-bold text-[#065F46] mt-0.5 tabular-nums">
            {counts['ĐÚNG']} / {counts['CẦN SỬA']}
          </div>
          <div className="text-xs text-[#047857] mt-0.5">
            {counts['ĐÚNG']} đúng sẵn · {counts['CẦN SỬA']} đã sửa
          </div>
        </div>
        <div className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] p-3.5">
          <div className="text-xs font-semibold text-[#991B1B]">Lỗi đã gỡ & thay SVG</div>
          <div className="text-2xl font-bold text-[#B91C1C] mt-0.5 tabular-nums">
            {counts['SAI']} bài · {AUDIT_METADATA.heldOutImages} ảnh
          </div>
          <div className="text-xs text-[#991B1B] mt-0.5">
            +{AUDIT_METADATA.newVectorDiagramsAdded} hình minh họa mới
          </div>
        </div>
        <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-3.5">
          <div className="text-xs font-semibold text-[#B84E00]">Phụ thuộc loại xe</div>
          <div className="text-2xl font-bold text-[#B84E00] mt-0.5 tabular-nums">
            {counts['PHỤ THUỘC LOẠI XE']}
          </div>
          <div className="text-xs text-[#9A3412] mt-0.5">
            Đã gắn lưu ý điều kiện áp dụng
          </div>
        </div>
      </div>

      {/* Ghi chú trung thực về phạm vi kiểm tra hình ảnh */}
      <div className="mt-4 rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 flex items-start gap-2.5 text-sm text-[#7C2D12]">
        <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#D95F02]" />
        <div>
          <strong className="font-bold">Công bố minh bạch về kiểm tra hình ảnh: </strong>
          Trong {AUDIT_METADATA.totalImages} file ảnh của kho, <strong>{AUDIT_METADATA.visuallyInspectedImages} ảnh</strong> đã được mở kiểm tra trực quan từng tấm (phát hiện 4 ảnh lỗi phải tạm loại và 4 ảnh cần lưu ý phụ). <strong>{AUDIT_METADATA.notIndividuallyInspectedImages} ảnh còn lại</strong> chưa được mở xem lẻ từng tấm trong đợt này. Ngoài ra, {AUDIT_METADATA.unverifiedPhotoTotal} ảnh cũ từng ghi &quot;Ảnh chụp thực tế&quot; không đủ căn cứ xác minh nguồn gốc máy ảnh thật nên đã đổi toàn bộ sang nhãn <em>&quot;Ảnh minh họa (chưa xác minh chụp thật)&quot;</em>.
        </div>
      </div>

      {/* Bảng nguồn pháp luật chính thức */}
      <section className="mt-6">
        <h3 className="text-base font-bold text-[#0F2942] flex items-center gap-2 mb-3">
          <Scale className="w-4 h-4 text-[#0369A1]" />
          Văn bản pháp luật Việt Nam đã đối chiếu (nguồn chính thức)
        </h3>
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[700px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-3.5 py-2.5">Văn bản</th>
                <th className="px-3.5 py-2.5">Điều khoản</th>
                <th className="px-3.5 py-2.5">Nội dung áp dụng thực tế</th>
                <th className="px-3.5 py-2.5">Hiệu lực / Kiểm tra</th>
              </tr>
            </thead>
            <tbody>
              {OFFICIAL_LEGAL_SOURCES.map((src) => (
                <tr key={src.document} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-3.5 py-3 font-semibold text-[#0F2942] align-top">
                    {src.document}
                    <div className="text-xs font-normal text-slate-500 mt-0.5">{src.authority}</div>
                  </td>
                  <td className="px-3.5 py-3 text-xs font-mono text-[#0369A1] whitespace-nowrap align-top">
                    {src.articles}
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 leading-relaxed align-top">
                    {src.keyRules}
                  </td>
                  <td className="px-3.5 py-3 text-xs whitespace-nowrap align-top">
                    <div className="inline-flex items-center gap-1 text-[#065F46] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {src.effectiveDate}
                    </div>
                    <div className="text-slate-500 mt-0.5">KT: {src.checkedDate}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Kết quả kiểm định hình ảnh */}
      <section className="mt-6">
        <h3 className="text-base font-bold text-[#0F2942] flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-[#D95F02]" />
          Các hình ảnh tạm loại, lưu ý hoặc đổi nhãn nguồn gốc
        </h3>
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[700px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-3.5 py-2.5">Mã ảnh</th>
                <th className="px-3.5 py-2.5">Xử lý</th>
                <th className="px-3.5 py-2.5">Vấn đề phát hiện</th>
                <th className="px-3.5 py-2.5">Cách khắc phục</th>
              </tr>
            </thead>
            <tbody>
              {IMAGE_AUDIT_FINDINGS.map((img) => (
                <tr key={img.imageId} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-3.5 py-2.5 font-mono text-xs text-[#0F2942] align-top">
                    {img.imageId}
                    <div className="text-[11px] font-sans text-slate-500">Bài: {img.previousLesson}</div>
                  </td>
                  <td className="px-3.5 py-2.5 text-xs whitespace-nowrap align-top">
                    <span
                      className={`inline-block font-semibold px-2 py-0.5 rounded border ${
                        img.verdict === 'Tạm loại (đã gỡ)'
                          ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C]'
                          : 'bg-[#FFF7ED] border-[#FDBA74] text-[#B84E00]'
                      }`}
                    >
                      {img.verdict}
                    </span>
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700 align-top">{img.detail}</td>
                  <td className="px-3.5 py-2.5 text-slate-700 align-top">{img.replacement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bảng kiểm định chi tiết 67 bài học */}
      <section className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h3 className="text-base font-bold text-[#0F2942]">
            Chi tiết kiểm định {LESSON_AUDIT_ENTRIES.length} bài học (A–H)
          </h3>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value as 'ALL' | ManualGroupId)}
              aria-label="Lọc theo nhóm"
              className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs sm:text-sm text-[#0F2942]"
            >
              <option value="ALL">Tất cả A–H</option>
              {(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as ManualGroupId[]).map((g) => (
                <option key={g} value={g}>
                  Nhóm {g}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | AuditStatus)}
              aria-label="Lọc theo trạng thái kiểm định"
              className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs sm:text-sm text-[#0F2942]"
            >
              <option value="ALL">Mọi trạng thái</option>
              <option value="SAI">SAI ({counts['SAI']})</option>
              <option value="CẦN SỬA">CẦN SỬA ({counts['CẦN SỬA']})</option>
              <option value="PHỤ THUỘC LOẠI XE">
                PHỤ THUỘC LOẠI XE ({counts['PHỤ THUỘC LOẠI XE']})
              </option>
              <option value="ĐÚNG">ĐÚNG ({counts['ĐÚNG']})</option>
            </select>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[760px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-3 py-2.5">Mã</th>
                <th className="px-3 py-2.5">Bài học</th>
                <th className="px-3 py-2.5">Trạng thái</th>
                <th className="px-3 py-2.5">Vấn đề phát hiện</th>
                <th className="px-3 py-2.5">Cách sửa đã áp dụng</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.lessonId} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap align-top">
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(item.lessonId)}
                      className="font-semibold text-[#0369A1] hover:underline cursor-pointer"
                    >
                      {item.lessonId.toUpperCase()}
                    </button>
                  </td>
                  <td className="px-3 py-2.5 font-medium text-[#0F2942] align-top">
                    {item.title}
                    {item.source && (
                      <div className="text-[11px] font-normal text-[#0369A1] mt-0.5">
                        Nguồn: {item.source}
                      </div>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-xs whitespace-nowrap align-top">
                    <span
                      className={`inline-block font-semibold px-2 py-0.5 rounded border ${STATUS_BADGE[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 align-top">{item.issue}</td>
                  <td className="px-3 py-2.5 text-slate-700 align-top">{item.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
