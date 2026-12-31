import type { LucideIcon } from 'lucide-react';

interface WeightSliderProps {
  icon: LucideIcon;
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
}

export const WeightSlider = ({ icon: Icon, label, value, min = 0, onChange }: WeightSliderProps) => (
  <label className="grid grid-cols-[6rem_1fr_2rem] gap-2 items-center text-sm font-bold min-h-12">
    <span className="flex items-center gap-2"><Icon size={16} aria-hidden />{label}</span>
    <input
      type="range" aria-label={label} min={min} max={10} step={1} value={value}
      onChange={event => onChange(event.target.valueAsNumber)}
      className="w-full h-10 accent-primary cursor-pointer"
    />
    <span aria-hidden className="text-right text-primary tabular-nums">{value}</span>
  </label>
);
