import type { LucideIcon } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface WeightSliderProps {
  icon: LucideIcon;
  label: string;
  value: number;
  min?: number;
  max?: number;
  colorClass: 'blue' | 'green' | 'pink' | 'purple';
  onChange: (value: number) => void;
  hint?: { left: string; right: string };
}

const colorMap = {
  blue: {
    bg: 'bg-game-blue/10',
    border: 'border-game-blue/20',
    text: 'text-game-blue',
    icon: 'text-game-blue',
  },
  green: {
    bg: 'bg-game-green/10',
    border: 'border-game-green/20',
    text: 'text-game-green',
    icon: 'text-game-green',
  },
  pink: {
    bg: 'bg-game-pink/10',
    border: 'border-game-pink/20',
    text: 'text-game-pink',
    icon: 'text-game-pink',
  },
  purple: {
    bg: 'bg-game-purple/10',
    border: 'border-game-purple/20',
    text: 'text-game-purple',
    icon: 'text-game-purple',
  },
};

export const WeightSlider = ({
  icon: Icon,
  label,
  value,
  min = 0,
  max = 10,
  colorClass,
  onChange,
  hint,
}: WeightSliderProps) => {
  const colors = colorMap[colorClass];
  
  return (
    <div className={`${colors.bg} p-3 rounded-xl border ${colors.border}`}>
      <div className="flex justify-between mb-2">
        <label className={`flex items-center gap-2 font-bold text-sm ${colors.icon}`}>
          <Icon size={16} /> {label}
        </label>
        <span className={`${colors.text} font-mono font-bold text-lg`}>{value}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={1}
        onValueChange={(vals) => onChange(vals[0])}
        className="w-full"
      />
      {hint && (
        <div className="text-[10px] text-muted-foreground mt-1.5 flex justify-between px-1">
          <span>{hint.left}</span>
          <span>{hint.right}</span>
        </div>
      )}
    </div>
  );
};
