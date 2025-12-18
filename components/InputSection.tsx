
import React from 'react';

interface InputSectionProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}

export const InputSection: React.FC<InputSectionProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  prefix,
  suffix
}) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-semibold text-slate-600 uppercase tracking-wider">{label}</label>
        <div className="flex items-center bg-white border border-slate-200 rounded-lg px-3 py-1 shadow-sm">
          {prefix && <span className="text-slate-400 mr-1">{prefix}</span>}
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-24 outline-none font-bold text-slate-800"
          />
          {suffix && <span className="text-slate-400 ml-1">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
      <div className="flex justify-between text-[10px] text-slate-400 mt-1">
        <span>{prefix}{min.toLocaleString()}{suffix}</span>
        <span>{prefix}{max.toLocaleString()}{suffix}</span>
      </div>
    </div>
  );
};
