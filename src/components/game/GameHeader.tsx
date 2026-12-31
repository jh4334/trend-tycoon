import { Play } from 'lucide-react';

export const GameHeader = ({ level, totalLevels }: { level: number; totalLevels: number }) => (
  <header className="bg-primary text-white">
    <div className="max-w-7xl mx-auto flex justify-between items-center gap-2 p-4">
      <h1 className="flex gap-2 items-center font-bold text-base sm:text-xl">
        <Play className="fill-current shrink-0" size={20} aria-hidden /> YouDev 알고리즘 연구소
      </h1>
      <span className="rounded-full bg-black/20 px-3 py-1 text-sm font-bold shrink-0">
        미션 {level} / {totalLevels}
      </span>
    </div>
  </header>
);
