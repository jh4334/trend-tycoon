import { motion } from 'framer-motion';
import { Trophy, RotateCcw, Sparkles } from 'lucide-react';

interface ClearScreenProps {
  onReset: () => void;
}

export const ClearScreen = ({ onReset }: ClearScreenProps) => {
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
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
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
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-xl mb-8 text-center max-w-lg text-white/90"
      >
        모든 미션을 완벽하게 수행하셨습니다. <br/>
        이제 당신은 어떤 알고리즘도 이해할 수 있는 전문가입니다!
      </motion.p>
      
      <motion.button 
        onClick={onReset}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-white text-primary px-8 py-3 rounded-full font-bold text-lg shadow-2xl flex items-center gap-2"
      >
        <RotateCcw /> 처음부터 다시 하기
      </motion.button>
    </div>
  );
};
