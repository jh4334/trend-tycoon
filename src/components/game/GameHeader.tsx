import { Play, Trophy } from 'lucide-react';

interface GameHeaderProps {
  level: number;
  totalLevels: number;
}

export const GameHeader = ({ level, totalLevels }: GameHeaderProps) => {
  return (
    <header className="bg-primary text-primary-foreground p-3 md:p-4 shadow-lg flex justify-between items-center z-10 shrink-0">
      <div className="flex items-center gap-2">
        <Play className="fill-current" size={24} />
        <h1 className="text-lg md:text-xl font-bold hidden sm:block">YouDev 알고리즘 연구소</h1>
        <h1 className="text-lg md:text-xl font-bold sm:hidden">YouDev</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-primary-foreground/20 backdrop-blur px-4 py-1.5 rounded-full">
          <Trophy size={16} className="text-game-yellow" />
          <span className="font-bold text-sm">Level {level} / {totalLevels}</span>
        </div>
      </div>
    </header>
  );
};
