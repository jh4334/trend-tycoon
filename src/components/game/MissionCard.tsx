import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import type { Mission } from '@/data/missionsData';

interface MissionCardProps {
  mission: Mission;
  isComplete: boolean;
  onNextLevel: () => void;
  progress?: {
    summary: string;
    details: string[];
  };
}

export const MissionCard = ({ mission, isComplete, onNextLevel, progress }: MissionCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-5 border-b-4 transition-colors duration-300 ${
        isComplete 
          ? 'bg-game-green/10 border-game-green' 
          : 'bg-game-yellow/10 border-game-yellow'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg flex items-center gap-2">
          {isComplete 
            ? <CheckCircle className="text-game-green" /> 
            : <AlertCircle className="text-game-yellow" />
          }
          {mission.title}
        </h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
        {mission.description}
      </p>

      {progress && (
        <div className="mb-4 rounded-lg border border-border bg-card/60 p-3">
          <div className="text-xs font-semibold text-foreground">{progress.summary}</div>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {progress.details.map((line, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-muted-foreground/70">{idx + 1}.</span>
                <span className="truncate">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {isComplete ? (
        <motion.button 
          onClick={onNextLevel}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-game-green text-white font-bold py-2.5 px-4 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="flex items-center gap-2"
          >
            다음 레벨로 이동 <ArrowRight size={18} />
          </motion.span>
        </motion.button>
      ) : (
        <div className="w-full bg-secondary text-muted-foreground font-bold py-2.5 px-4 rounded-lg text-center text-sm">
          미션 조건 달성 시 버튼 활성화
        </div>
      )}
    </motion.div>
  );
};
