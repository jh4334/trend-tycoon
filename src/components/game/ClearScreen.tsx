import { motion } from 'framer-motion';
import { Trophy, RotateCcw, Sparkles, Star, Medal } from 'lucide-react';

interface ClearScreenProps {
  onReset: () => void;
  totalScore: number;
  levelScores: number[];
}

const getGrade = (score: number) => {
  if (score >= 8000) return { grade: 'S', color: 'text-game-yellow', message: '완벽한 알고리즘 마스터!' };
  if (score >= 6500) return { grade: 'A', color: 'text-green-400', message: '훌륭한 알고리즘 전문가!' };
  if (score >= 5000) return { grade: 'B', color: 'text-blue-400', message: '유능한 알고리즘 연구원!' };
  if (score >= 3500) return { grade: 'C', color: 'text-orange-400', message: '성장하는 알고리즘 수습생!' };
  return { grade: 'D', color: 'text-gray-400', message: '아직 배울 것이 많아요!' };
};

export const ClearScreen = ({ onReset, totalScore, levelScores }: ClearScreenProps) => {
  const { grade, color, message } = getGrade(totalScore);
  
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-game-purple via-primary to-game-pink text-primary-foreground p-6 relative overflow-hidden">
      {/* Background sparkles */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              scale: 0 
            }}
            animate={{ 
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 3
            }}
          >
            <Sparkles className="text-white/40" size={16 + Math.random() * 16} />
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 0.8 }}
      >
        <Trophy size={100} className="text-game-yellow mb-6 drop-shadow-2xl" />
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-5xl font-bold mb-4 text-center"
      >
        🎉 알고리즘 마스터 등극! 🎉
      </motion.h1>
      
      {/* 점수 및 등급 표시 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <Medal size={32} className={color} />
          <span className={`text-6xl font-black ${color}`}>{grade}</span>
        </div>
        <p className="text-white/80 text-sm mb-4">{message}</p>
        
        <div className="flex items-center justify-center gap-2 mb-4">
          <Star size={20} className="text-game-yellow fill-game-yellow" />
          <span className="text-3xl font-bold">{totalScore.toLocaleString()}점</span>
        </div>
        
        {/* 레벨별 점수 */}
        <div className="grid grid-cols-5 gap-2 mt-4">
          {levelScores.map((score, idx) => (
            <div key={idx} className="bg-white/10 rounded-lg p-2 text-center">
              <div className="text-xs text-white/60">Lv.{idx + 1}</div>
              <div className="text-sm font-bold">{score.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </motion.div>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-lg mb-6 text-center max-w-lg text-white/90"
      >
        모든 미션을 완벽하게 수행하셨습니다. <br/>
        이제 당신은 어떤 알고리즘도 이해할 수 있는 전문가입니다!
      </motion.p>
      
      <motion.button 
        onClick={onReset}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white text-primary px-8 py-3 rounded-full font-bold text-lg shadow-2xl flex items-center gap-2"
      >
        <RotateCcw /> 처음부터 다시 하기
      </motion.button>
    </div>
  );
};
