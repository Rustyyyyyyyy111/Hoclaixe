import React, { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { IMAGE_ORIGIN_LABEL } from '../data/assets';
import { IMAGE_REGISTRY_LIST } from '../data/imageRegistry';
import { getLessonById, runImageAudit } from '../data/manualIndex';
import { CAMERA_ANGLE_LABEL, type ManualGroupId } from '../types/manual';

interface ImageRegistryViewProps {
  onClose: () => void;
  onJumpToLesson: (lessonId: string) => void;
}

export const ImageRegistryView: React.FC<ImageRegistryViewProps> = ({
  onClose,
  onJumpToLesson,
}) => {
  const [groupFilter, setGroupFilter] = useState<'ALL' | ManualGroupId>('ALL');
  const [sourceFilter, setSourceFilter] = useState<'ALL' | 'unverified-photo' | 'ai-simulated'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'approved' | 'held-out'>('ALL');
  const audit = useMemo(() => runImageAudit(), []);

  const rows = useMemo(() => {
    return IMAGE_REGISTRY_LIST.filter((entry) => {
      if (groupFilter !== 'ALL' && entry.topic !== groupFilter) return false;
      if (sourceFilter !== 'ALL' && entry.source !== sourceFilter) return false;
      if (statusFilter !== 'ALL' && entry.auditStatus !== statusFilter) return false;
      return true;
    });
  }, [groupFilter, sourceFilter, statusFilter]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2942]">
            Sổ đăng ký & Kiểm duyệt hình ảnh 1–1
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Ghi nhận trung thực nguồn gốc ảnh (không gắn nhãn &quot;ảnh chụp thật&quot; khi chưa xác minh), các ảnh tạm loại vì lỗi trực quan và thay thế bằng sơ đồ vector chuẩn.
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

      {/* Kết quả kiểm duyệt 1–1 */}
      <div
        className={`mt-4 rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
          audit.passed
            ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
            : 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
        }`}
      >
        <div className="flex items-center gap-2 text-sm font-bold">
          {audit.passed ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <AlertTriangle className="w-5 h-5" />
          )}
          {audit.passed
            ? 'ĐẠT KIỂM DUYỆT 1–1: 0 ảnh lặp · 0 ảnh tạm loại còn gắn bài · 0 sai lệch'
            : `Phát hiện ${audit.duplicateUsages.length} ảnh lặp / ${audit.registryMismatches.length} sai lệch`}
        </div>
        <div className="text-xs sm:text-sm font-mono tabular-nums flex flex-wrap gap-3">
          <span>Tổng: {audit.totalRegistryImages}</span>
          <span>Đang dùng: {audit.approvedCount}</span>
          <span className="text-[#B91C1C]">Tạm loại: {audit.heldOutCount}</span>
          <span>Chưa xác minh chụp thật: {audit.unverifiedPhotoCount}</span>
          <span>Mô phỏng AI: {audit.aiSimulatedCount}</span>
          <span>Sơ đồ vector: {audit.diagramLessonCount} bài</span>
        </div>
      </div>

      {/* Bộ lọc gọn */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
          Nhóm:
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value as 'ALL' | ManualGroupId)}
            className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-sm text-[#0F2942]"
          >
            <option value="ALL">Tất cả A–H</option>
            {(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as ManualGroupId[]).map((g) => (
              <option key={g} value={g}>
                Nhóm {g}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
          Nguồn:
          <select
            value={sourceFilter}
            onChange={(e) =>
              setSourceFilter(e.target.value as 'ALL' | 'unverified-photo' | 'ai-simulated')
            }
            className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-sm text-[#0F2942]"
          >
            <option value="ALL">Tất cả</option>
            <option value="unverified-photo">Ảnh minh họa chưa xác minh</option>
            <option value="ai-simulated">Ảnh mô phỏng AI</option>
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
          Trạng thái:
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'ALL' | 'approved' | 'held-out')
            }
            className="px-2.5 py-1.5 rounded border border-slate-300 bg-white text-sm text-[#0F2942]"
          >
            <option value="ALL">Tất cả</option>
            <option value="approved">Đã duyệt ({audit.approvedCount})</option>
            <option value="held-out">Tạm loại ({audit.heldOutCount})</option>
          </select>
        </label>
        <span className="text-xs text-slate-500 ml-auto">Đang hiển thị {rows.length} ảnh</span>
      </div>

      {/* Bảng sổ đăng ký */}
      <div className="mt-4 bg-white border border-slate-200 rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[780px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-3 py-2.5">Mã ảnh</th>
              <th className="px-3 py-2.5">Tên, mô tả & ghi chú kiểm định</th>
              <th className="px-3 py-2.5">Góc máy</th>
              <th className="px-3 py-2.5">Nguồn</th>
              <th className="px-3 py-2.5">Trạng thái</th>
              <th className="px-3 py-2.5">Gắn bài (1–1)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((entry) => {
              const target = getLessonById(entry.assignedLesson);
              const isHeldOut = entry.auditStatus === 'held-out';
              return (
                <tr
                  key={entry.id}
                  className={`border-b border-slate-100 last:border-b-0 ${
                    isHeldOut ? 'bg-[#FEF2F2]/50' : ''
                  }`}
                >
                  <td className="px-3 py-2.5 font-mono text-xs text-[#0F2942] whitespace-nowrap align-top">
                    {entry.id}
                  </td>
                  <td className="px-3 py-2.5 align-top">
                    <div className="font-semibold text-[#0F2942]">{entry.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{entry.description}</div>
                    {entry.auditNote && (
                      <div
                        className={`text-xs mt-1.5 px-2 py-1 rounded border ${
                          isHeldOut
                            ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'
                            : 'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]'
                        }`}
                      >
                        <strong>Kiểm định:</strong> {entry.auditNote}
                      </div>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-slate-700 whitespace-nowrap align-top">
                    {CAMERA_ANGLE_LABEL[entry.cameraAngle]}
                  </td>
                  <td className="px-3 py-2.5 text-xs whitespace-nowrap align-top">
                    <span
                      className={`font-semibold ${
                        entry.source === 'unverified-photo' ? 'text-[#B84E00]' : 'text-[#075985]'
                      }`}
                    >
                      {IMAGE_ORIGIN_LABEL[entry.source]}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-xs whitespace-nowrap align-top">
                    <span
                      className={`inline-block font-semibold px-2 py-0.5 rounded border ${
                        isHeldOut
                          ? 'bg-[#FEF2F2] border-[#FCA5A5] text-[#B91C1C]'
                          : 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                      }`}
                    >
                      {isHeldOut ? 'Tạm loại' : 'Đã duyệt'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-xs whitespace-nowrap align-top">
                    {target ? (
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(target.id)}
                        className="font-mono font-semibold text-[#0369A1] hover:underline cursor-pointer"
                      >
                        {target.id.toUpperCase()}
                      </button>
                    ) : (
                      <span className="text-slate-400">Đã gỡ</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
