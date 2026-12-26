import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, AlertTriangle, Ruler } from 'lucide-react';
import {
  DEFAULT_VIOS_CALIBRATION,
  VIOS_SPECS,
  computeViosCalibration,
  type DriverCalibrationParams,
  type ViosVariantId,
} from '../data/viosGeometry';
import { MasteryKVisual } from './MasteryKVisual';

const STORAGE_KEY = 'hoclaixe_vios_calibration_v1';

function loadParams(): DriverCalibrationParams {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_VIOS_CALIBRATION;
    const parsed = JSON.parse(raw) as Partial<DriverCalibrationParams>;
    return {
      variant:
        parsed.variant === 'vios-2018' || parsed.variant === 'vios-2014-2017'
          ? parsed.variant
          : DEFAULT_VIOS_CALIBRATION.variant,
      driverHeightCm:
        typeof parsed.driverHeightCm === 'number'
          ? Math.max(155, Math.min(190, parsed.driverHeightCm))
          : DEFAULT_VIOS_CALIBRATION.driverHeightCm,
      seatHeightDeltaCm:
        typeof parsed.seatHeightDeltaCm === 'number'
          ? Math.max(-3, Math.min(5, parsed.seatHeightDeltaCm))
          : DEFAULT_VIOS_CALIBRATION.seatHeightDeltaCm,
      seatForeAftCm:
        typeof parsed.seatForeAftCm === 'number'
          ? Math.max(-6, Math.min(6, parsed.seatForeAftCm))
          : DEFAULT_VIOS_CALIBRATION.seatForeAftCm,
      targetClearanceCm:
        typeof parsed.targetClearanceCm === 'number'
          ? Math.max(10, Math.min(60, parsed.targetClearanceCm))
          : DEFAULT_VIOS_CALIBRATION.targetClearanceCm,
    };
  } catch {
    return DEFAULT_VIOS_CALIBRATION;
  }
}

export const ViosCalibrationLab: React.FC = () => {
  const [params, setParams] = useState<DriverCalibrationParams>(loadParams);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(params));
    } catch {
      // ignore storage errors
    }
  }, [params]);

  const result = useMemo(() => computeViosCalibration(params), [params]);

  const update = <K extends keyof DriverCalibrationParams>(
    key: K,
    value: DriverCalibrationParams[K]
  ) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-center gap-2.5">
          <Ruler className="w-4 h-4 text-[#0369A1] shrink-0" />
          <div>
            <h3 className="text-[15px] font-bold text-[#0F2942] leading-tight">
              Phòng thử hiệu chỉnh điểm căn Toyota Vios 2014–2018
            </h3>
            <p className="text-[12px] text-slate-600 mt-0.5">
              Chỉnh đời xe, chiều cao người lái và vị trí ghế để xem mốc kính lái & vùng mù thay đổi ra sao.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setParams(DEFAULT_VIOS_CALIBRATION)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-[12px] font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Đặt về chuẩn 1,76 m
        </button>
      </div>

      {/* Bố cục 2 vùng: trái hình trực quan động, phải bảng điều khiển & số liệu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5">
        <div className="lg:col-span-7 space-y-4">
          <MasteryKVisual
            calibration={result}
            compact
            spec={{
              id: 'lab-pov-live',
              kind: 'pov-vios',
              preset: 'align-geometry-why',
              title: 'Góc nhìn ghế lái Vios theo thông số em đang chọn',
              caption:
                'Hai đường chấm biểu diễn vệt bánh trước trái và phải khi đi thẳng trên mặt đường phẳng.',
              referencePoint: 'right-wheel',
            }}
          />
          <MasteryKVisual
            calibration={result}
            compact
            spec={{
              id: 'lab-top-live',
              kind: 'top-down',
              preset: 'align-body-center',
              title: 'Phủ bì thân xe & gương chiếu hậu',
              caption: 'Độ hở mỗi bên thay đổi theo đời xe 2014–2017 (1,70 m) vs 2018 (1,73 m).',
              leftGapCm: params.targetClearanceCm,
              rightGapCm: params.targetClearanceCm,
            }}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Chọn đời xe */}
          <div>
            <div className="text-[12px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Đời xe Toyota Vios
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(['vios-2014-2017', 'vios-2018'] as ViosVariantId[]).map((id) => {
                const active = params.variant === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => update('variant', id)}
                    className={`px-3 py-2 rounded-lg border text-left text-[12.5px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0369A1] bg-[#E0F2FE] text-[#0F2942]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>{id === 'vios-2014-2017' ? '2014–2017' : '2018 nâng cấp'}</div>
                    <div className="text-[11px] font-normal text-slate-600 tabular-nums mt-0.5">
                      Rộng {(VIOS_SPECS[id].widthMm / 1000).toFixed(2)} m · Gầm {VIOS_SPECS[id].groundClearanceMm} mm
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Các thanh trượt có nhãn số tabular */}
          <div className="space-y-3.5 border-t border-slate-100 pt-3.5">
            <SliderField
              label="Chiều cao người lái"
              valueText={`${(params.driverHeightCm / 100).toFixed(2)} m`}
              min={155}
              max={190}
              step={1}
              value={params.driverHeightCm}
              onChange={(v) => update('driverHeightCm', v)}
            />
            <SliderField
              label="Nâng / hạ độ cao ghế"
              valueText={`${params.seatHeightDeltaCm > 0 ? '+' : ''}${params.seatHeightDeltaCm} cm`}
              min={-3}
              max={5}
              step={1}
              value={params.seatHeightDeltaCm}
              onChange={(v) => update('seatHeightDeltaCm', v)}
            />
            <SliderField
              label="Tiến / lùi ghế so với chuẩn"
              valueText={`${params.seatForeAftCm > 0 ? '+' : ''}${params.seatForeAftCm} cm`}
              min={-6}
              max={6}
              step={1}
              value={params.seatForeAftCm}
              onChange={(v) => update('seatForeAftCm', v)}
            />
            <SliderField
              label="Khoảng hở lề mong muốn"
              valueText={`${params.targetClearanceCm} cm`}
              min={10}
              max={60}
              step={5}
              value={params.targetClearanceCm}
              onChange={(v) => update('targetClearanceCm', v)}
            />
          </div>

          {/* Bảng chỉ số kết quả */}
          <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3.5">
            <StatCell label="Cao tầm mắt" value={`${result.eyeHeightMm} mm`} />
            <StatCell label="Vùng mù trước cản" value={`~${result.frontBlindSpotM} m`} />
            <StatCell
              label="Mốc bánh trái"
              value={`${Math.round(result.leftWheelWindshieldRatio * 100)}% kính`}
            />
            <StatCell
              label="Mốc bánh phải"
              value={`${Math.round(result.rightWheelWindshieldRatio * 100)}% kính`}
            />
            <StatCell
              label="Cắt cua 90° bánh sau"
              value={`~${result.offtrackTurnCm.sharp90} cm`}
            />
            <StatCell
              label="Cắt cua hết lái (5,1 m)"
              value={`~${result.offtrackTurnCm.fullLock} cm`}
            />
          </div>

          {/* Nhắc kiểm chứng thực tế */}
          <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-[#B84E00] shrink-0 mt-0.5" />
            <p className="text-[12px] text-[#78350F] leading-relaxed">
              <strong className="font-semibold">Mốc ban đầu cần kiểm chứng: </strong>
              {result.calibrationReminder}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

function SliderField({
  label,
  valueText,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  valueText: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-[12.5px] mb-1">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-mono font-semibold text-[#0F2942] tabular-nums">{valueText}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#0369A1] cursor-pointer"
      />
    </div>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className="text-[14px] font-bold text-[#0F2942] font-mono tabular-nums mt-0.5">
        {value}
      </div>
    </div>
  );
}
