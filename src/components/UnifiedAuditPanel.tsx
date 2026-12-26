import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { EDITORIAL_AUDIT_REPORT } from '../data/editorialAudit';
import { SOURCE_KIND_LABEL } from '../data/unifiedCurriculum';
import type {
  EditorialDisposition,
  UnifiedChapterNumber,
  UnifiedSourceKind,
} from '../types/unifiedCurriculum';

interface UnifiedAuditPanelProps {
  onJumpToItem: (chapterNumber: UnifiedChapterNumber, newCode: string) => void;
}

const STATUS_META: Record<EditorialDisposition, { label: string; textClass: string }> = {
  kept: { label: 'Giữ & nâng cấp', textClass: 'text-[#0F2942]' },
  merged: { label: 'Đã hợp nhất', textClass: 'text-[#0369A1]' },
  removed: { label: 'Đã loại bỏ trùng', textClass: 'text-[#B84E00]' },
  added: { label: 'Bổ sung mới', textClass: 'text-[#047857]' },
};

export const UnifiedAuditPanel: React.FC<UnifiedAuditPanelProps> = ({ onJumpToItem }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EditorialDisposition>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | UnifiedSourceKind | 'editorial-new'>('all');
  const [chapterFilter, setChapterFilter] = useState<'all' | UnifiedChapterNumber>('all');

  const report = EDITORIAL_AUDIT_REPORT;
  const auditOk =
    report.missingIds.length === 0 &&
    report.duplicateIds.length === 0 &&
    report.keptCount + report.mergedSourceCount + report.removedCount === report.originalTotal;

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return report.rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (sourceFilter !== 'all' && r.sourceKind !== sourceFilter) return false;
      if (chapterFilter !== 'all' && r.chapterNumber !== chapterFilter) return false;
      if (!q) return true;
      return (
        r.legacyId.toLowerCase().includes(q) ||
        r.targetNewCode.toLowerCase().includes(q) ||
        r.originalTitle.toLowerCase().includes(q) ||
        r.targetTitle.toLowerCase().includes(q) ||
        r.reason.toLowerCase().includes(q)
      );
    });
  }, [report.rows, search, statusFilter, sourceFilter, chapterFilter]);

  return (
    <div className="space-y-8">
      {/* Tóm tắt báo cáo biên tập (chỉ đặt trên web theo lựa chọn người dùng) */}
      <section className="space-y-4">
        <div>
          <p className="text-xs text-slate-500">
            Cập nhật {report.generatedAt} · Chỉ hiển thị trên web để bản PDF gộp luôn gọn gàng
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F2942]">
            Báo cáo biên tập chuyên sâu & đối chiếu 309 mã nguồn
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
            Từ {report.originalTotal} mục gốc, giáo trình đã được biên tập, hợp nhất mạnh các bài trùng lặp và bổ sung thêm {report.newlyAddedCount} bài chuyên sâu mới còn lại <strong>{report.remainingCount} bài học sâu, không trùng lặp</strong> trong 9 chương. Mọi mã gốc đã hợp nhất hoặc loại bỏ trùng đều còn tra cứu được tại đây.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Bài sâu còn lại</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#0F2942] tabular-nums">
              {report.remainingCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {report.keptCount} giữ · {report.newlyAddedCount} mới
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Đã hợp nhất</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#0369A1] tabular-nums">
              {report.mergedSourceCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Giữ biến thể & hình gốc</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Đã loại bỏ trùng</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#B84E00] tabular-nums">
              {report.removedCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">Kèm lý do từng mục</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Kiểm tra thất lạc</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#047857] tabular-nums">
              {report.missingIds.length} / {report.duplicateIds.length}
            </p>
            <p className="mt-1 text-xs text-[#047857] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {auditOk ? 'Đủ 309/309 mã nguồn' : 'Cần rà soát lại'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Hình 3D & đồ thị</p>
            <p className="mt-1 text-2xl font-bold font-mono text-[#0369A1] tabular-nums">
              {report.visualsSupplemental}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Gồm 12 hình mới + 77 ảnh cũ
            </p>
          </div>
        </div>
      </section>

      {/* Thống kê trước & sau theo 9 chương */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
          <h2 className="text-sm font-bold text-[#0F2942]">So sánh trước và sau biên tập theo từng chương</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="text-left px-4 py-2.5 font-semibold">Chương</th>
                <th className="text-right px-3 py-2.5 font-semibold">Số mục gốc</th>
                <th className="text-right px-3 py-2.5 font-semibold text-[#0369A1]">Hợp nhất</th>
                <th className="text-right px-3 py-2.5 font-semibold text-[#B84E00]">Loại bỏ trùng</th>
                <th className="text-right px-3 py-2.5 font-semibold text-[#047857]">Bổ sung mới</th>
                <th className="text-right px-4 py-2.5 font-semibold text-[#0F2942]">Bài sâu còn lại</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums font-mono text-[13px]">
              {report.chapterStats.map((c) => (
                <tr key={c.chapterNumber} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-sans font-medium text-[#0F2942]">
                    Chương {c.chapterNumber}. {c.title}
                  </td>
                  <td className="text-right px-3 py-2.5 text-slate-500">{c.originalCount}</td>
                  <td className="text-right px-3 py-2.5 text-[#0369A1]">{c.mergedSourceCount}</td>
                  <td className="text-right px-3 py-2.5 text-[#B84E00]">{c.removedCount}</td>
                  <td className="text-right px-3 py-2.5 text-[#047857]">{c.newlyAddedCount}</td>
                  <td className="text-right px-4 py-2.5 font-bold text-[#0F2942]">{c.remainingCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Nguyên tắc biên tập */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
        <h2 className="text-sm font-bold text-[#0F2942]">Nguyên tắc biên tập đã áp dụng</h2>
        <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
          {report.editorialPrinciples.map((n, i) => (
            <li key={i}>• {n}</li>
          ))}
        </ul>
      </section>

      {/* Bảng đối chiếu chi tiết toàn bộ */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3.5 border-b border-slate-200 bg-slate-50 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#0F2942]">
                Chi tiết xử lý từng mã nguồn ({report.originalTotal} mã cũ + {report.newlyAddedCount} bài mới)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Đang hiển thị {filteredRows.length}/{report.rows.length} dòng
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm mã cũ, lý do, tên bài..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#0369A1]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {(
                [
                  ['all', `Tất cả (${report.rows.length})`],
                  ['kept', `Giữ & nâng cấp (${report.keptCount})`],
                  ['merged', `Đã hợp nhất (${report.mergedSourceCount})`],
                  ['removed', `Loại bỏ trùng (${report.removedCount})`],
                  ['added', `Bổ sung mới (${report.newlyAddedCount})`],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setStatusFilter(k)}
                  className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                    statusFilter === k ? 'bg-white text-[#0F2942]' : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <select
              value={chapterFilter}
              onChange={(e) =>
                setChapterFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as UnifiedChapterNumber))
              }
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700"
            >
              <option value="all">Tất cả 9 chương</option>
              {report.chapterStats.map((c) => (
                <option key={c.chapterNumber} value={c.chapterNumber}>
                  Chương {c.chapterNumber}
                </option>
              ))}
            </select>

            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as 'all' | UnifiedSourceKind | 'editorial-new')}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700"
            >
              <option value="all">Mọi nguồn</option>
              <option value="manual-ah">{SOURCE_KIND_LABEL['manual-ah']}</option>
              <option value="real-world">{SOURCE_KIND_LABEL['real-world']}</option>
              <option value="handbook-120">{SOURCE_KIND_LABEL['handbook-120']}</option>
              <option value="mastery-k">{SOURCE_KIND_LABEL['mastery-k']}</option>
              <option value="editorial-new">Bài biên tập mới</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[600px] overflow-y-auto custom-scroll">
          <table className="w-full text-xs sm:text-[13px]">
            <thead className="sticky top-0 bg-slate-100 border-b border-slate-200 text-slate-600 z-10">
              <tr>
                <th className="text-left px-3 py-2.5 font-semibold">Mã nguồn</th>
                <th className="text-left px-3 py-2.5 font-semibold">Trạng thái</th>
                <th className="text-left px-3 py-2.5 font-semibold">Tên mục gốc</th>
                <th className="text-left px-3 py-2.5 font-semibold">Đích trong 9 chương</th>
                <th className="text-left px-3 py-2.5 font-semibold">Lý do biên tập</th>
                <th className="text-right px-3 py-2.5 font-semibold">Mở</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((r) => {
                const st = STATUS_META[r.status];
                return (
                  <tr key={`${r.sourceKind}:${r.legacyId}`} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-mono font-semibold text-[#0F2942] whitespace-nowrap align-top">
                      {r.legacyId}
                    </td>
                    <td className={`px-3 py-2.5 font-semibold whitespace-nowrap align-top ${st.textClass}`}>
                      {st.label}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 align-top max-w-[230px]">
                      {r.originalTitle}
                    </td>
                    <td className="px-3 py-2.5 text-[#0F2942] font-medium align-top whitespace-nowrap tabular-nums">
                      Mục {r.targetNewCode} (Ch.{r.chapterNumber})
                    </td>
                    <td className="px-3 py-2.5 text-slate-600 align-top max-w-[300px] leading-relaxed">
                      {r.reason}
                    </td>
                    <td className="px-3 py-2.5 text-right align-top">
                      <button
                        type="button"
                        onClick={() => onJumpToItem(r.chapterNumber, r.targetNewCode)}
                        className="inline-flex items-center gap-1 text-[#0369A1] font-medium hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Xem
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
