import React, { useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import { PersonalCalibrationProfile, PersonalMarkerEntry } from '../types/textbook';
import { DEFAULT_CALIBRATION_PROFILE } from '../data/masteryFramework';

interface PersonalCalibrationToolProps {
  profile: PersonalCalibrationProfile;
  onChange: (next: PersonalCalibrationProfile) => void;
}

export const PersonalCalibrationTool: React.FC<PersonalCalibrationToolProps> = ({
  profile,
  onChange,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const updateMeta = (field: keyof Omit<PersonalCalibrationProfile, 'entries' | 'updatedAt'>, value: string) => {
    onChange({
      ...profile,
      [field]: value,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    });
  };

  const updateEntry = (id: string, field: keyof Omit<PersonalMarkerEntry, 'id'>, value: string) => {
    onChange({
      ...profile,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
      entries: profile.entries.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      ),
    });
  };

  const addEntry = () => {
    const newItem: PersonalMarkerEntry = {
      id: `pm-${Date.now()}`,
      markerName: '',
      targetPart: '',
      visualPosition: '',
      measuredGapCm: '',
      note: '',
    };
    onChange({
      ...profile,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
      entries: [...profile.entries, newItem],
    });
  };

  const removeEntry = (id: string) => {
    onChange({
      ...profile,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
      entries: profile.entries.filter((entry) => entry.id !== id),
    });
  };

  const handleReset = () => {
    onChange({
      ...DEFAULT_CALIBRATION_PROFILE,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    });
    setConfirmReset(false);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
      <div className="px-5 py-4 bg-navy-50 border-b border-slate-200 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-slate-600 mb-0.5">Chương A4 · Tự lưu trên trình duyệt · Có trong bản in PDF A4</p>
          <h3 className="text-lg font-bold text-navy-900">Bảng mốc căn cá nhân theo chiếc xe đang học</h3>
          <p className="text-xs text-slate-600 mt-1">
            Mốc này chỉ có giá trị với đúng cặp (Người lái + Tư thế ghế + Chiếc xe) dưới đây. Khi đổi xe khác, hãy đo lại bằng cọc tiêu mềm.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 bg-white rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đặt lại mẫu
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-safety-600 hover:bg-safety-700 rounded cursor-pointer whitespace-nowrap shrink-0"
              >
                Xác nhận đặt lại
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-300 bg-white rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Thông tin xe & tư thế lái */}
      <div className="p-5 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="block">
          <span className="text-xs font-semibold text-navy-900">Dòng xe / Biển số tập</span>
          <input
            type="text"
            value={profile.carModel}
            onChange={(e) => updateMeta('carModel', e.target.value)}
            placeholder="Ví dụ: Sedan số sàn tập lái số 12"
            className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-navy-900">Đời xe (nếu biết)</span>
          <input
            type="text"
            value={profile.carYear}
            onChange={(e) => updateMeta('carYear', e.target.value)}
            placeholder="Ví dụ: 2010–2015"
            className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-navy-900">Chiều cao người lái (cm)</span>
          <input
            type="text"
            inputMode="numeric"
            value={profile.driverHeightCm}
            onChange={(e) => updateMeta('driverHeightCm', e.target.value)}
            placeholder="175"
            className="mt-1 w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold text-navy-900">Thiết lập nấc ghế</span>
          <input
            type="text"
            value={profile.seatSetting}
            onChange={(e) => updateMeta('seatSetting', e.target.value)}
            placeholder="Ví dụ: Nấc 4 từ trước"
            className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
          />
        </label>
        <label className="block sm:col-span-2 lg:col-span-4">
          <span className="text-xs font-semibold text-navy-900">Ghi chú chỉnh 3 gương chiếu hậu</span>
          <input
            type="text"
            value={profile.mirrorSetting}
            onChange={(e) => updateMeta('mirrorSetting', e.target.value)}
            className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
          />
        </label>
      </div>

      {/* Bảng các mốc đã đo */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[760px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
            <tr>
              <th className="text-left font-semibold px-4 py-2.5 w-48">Mốc cần ghi</th>
              <th className="text-left font-semibold px-3 py-2.5 w-32">Bộ phận đối chiếu</th>
              <th className="text-left font-semibold px-3 py-2.5">Vị trí nhìn thấy từ mắt người lái</th>
              <th className="text-left font-semibold px-3 py-2.5 w-28">Đo thật (cm)</th>
              <th className="text-left font-semibold px-3 py-2.5 w-48">Ghi chú / Sai số</th>
              <th className="w-12 px-2 py-2.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {profile.entries.map((entry) => (
              <tr key={entry.id} className="align-top">
                <td className="px-3 py-2.5">
                  <input
                    type="text"
                    value={entry.markerName}
                    onChange={(e) => updateEntry(entry.id, 'markerName', e.target.value)}
                    placeholder="Tên mốc..."
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
                  />
                </td>
                <td className="px-2 py-2.5">
                  <input
                    type="text"
                    value={entry.targetPart}
                    onChange={(e) => updateEntry(entry.id, 'targetPart', e.target.value)}
                    placeholder="Lốp trái / phải..."
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
                  />
                </td>
                <td className="px-2 py-2.5">
                  <input
                    type="text"
                    value={entry.visualPosition}
                    onChange={(e) => updateEntry(entry.id, 'visualPosition', e.target.value)}
                    placeholder="Ví dụ: cắt góc chữ A trái..."
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
                  />
                </td>
                <td className="px-2 py-2.5">
                  <input
                    type="text"
                    value={entry.measuredGapCm}
                    onChange={(e) => updateEntry(entry.id, 'measuredGapCm', e.target.value)}
                    placeholder="cm"
                    className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums border border-slate-200 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
                  />
                </td>
                <td className="px-2 py-2.5">
                  <input
                    type="text"
                    value={entry.note}
                    onChange={(e) => updateEntry(entry.id, 'note', e.target.value)}
                    placeholder="Ghi chú kiểm chứng..."
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded bg-white text-navy-900 focus:outline-none focus:border-navy-700"
                  />
                </td>
                <td className="px-2 py-2.5 text-center">
                  <button
                    type="button"
                    aria-label="Xóa dòng mốc"
                    onClick={() => removeEntry(entry.id)}
                    className="p-1.5 text-slate-400 hover:text-safety-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={addEntry}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy-900 bg-white border border-slate-300 rounded hover:bg-navy-50 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Thêm dòng mốc đo thật
        </button>
        <span className="text-xs text-slate-500">
          {profile.updatedAt ? `Cập nhật gần nhất: ${profile.updatedAt}` : 'Chưa chỉnh sửa — sẵn sàng nhập số đo thực tế'}
        </span>
      </div>
    </section>
  );
};

export const PersonalCalibrationPrintSheet: React.FC<{
  profile: PersonalCalibrationProfile;
}> = ({ profile }) => (
  <div className="mt-4 print-avoid-break">
    <h4 className="text-[10.5pt] font-bold text-navy-900 mb-1.5">
      Bảng mốc căn cá nhân (in mang theo lên xe tập lái)
    </h4>
    <p className="text-[8.5pt] text-slate-600 mb-2">
      Xe: <strong>{profile.carModel || 'Chưa ghi'}</strong>
      {profile.carYear ? ` (${profile.carYear})` : ''} · Người lái cao:{' '}
      <strong className="font-mono">{profile.driverHeightCm || '___'} cm</strong> · Ghế:{' '}
      {profile.seatSetting || '___'}
    </p>
    <table className="w-full text-[8.5pt] border border-slate-300">
      <thead className="bg-navy-50">
        <tr>
          <th className="border border-slate-300 p-1.5 text-left w-[22%]">Mốc cần ghi</th>
          <th className="border border-slate-300 p-1.5 text-left w-[15%]">Bộ phận</th>
          <th className="border border-slate-300 p-1.5 text-left">Vị trí nhìn từ mắt người lái</th>
          <th className="border border-slate-300 p-1.5 text-left w-[12%]">Đo thật (cm)</th>
          <th className="border border-slate-300 p-1.5 text-left w-[20%]">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        {profile.entries.map((entry) => (
          <tr key={entry.id}>
            <td className="border border-slate-300 p-1.5 font-medium">{entry.markerName}</td>
            <td className="border border-slate-300 p-1.5">{entry.targetPart}</td>
            <td className="border border-slate-300 p-1.5">{entry.visualPosition}</td>
            <td className="border border-slate-300 p-1.5 font-mono tabular-nums">{entry.measuredGapCm || '______'}</td>
            <td className="border border-slate-300 p-1.5">{entry.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-[7.8pt] text-slate-500 mt-1 italic">
      Cảnh báo: Bảng này chỉ đúng với tư thế ghế và chiếc xe đã ghi ở trên; khi đổi xe phải đo kiểm chứng lại bằng cọc mềm.
    </p>
  </div>
);
