import { motion } from 'framer-motion';
import { MousePointer, Heart, AlertCircle, Gamepad2, BookOpen, Tv, ShoppingBag, Play, Hash } from 'lucide-react';
import type { Video } from '@/data/videosData';

interface VideoCardProps {
  video: Video & { score: number };
  rank: number;
  isHighlighted?: boolean;
}

const getCategoryIcon = (category: Video['category']) => {
  switch (category) {
    case '게임': return <Gamepad2 size={12} />;
    case '학습': return <BookOpen size={12} />;
    case '뉴스': return <Tv size={12} />;
    case '광고': return <ShoppingBag size={12} />;
    default: return <Play size={12} />;
  }
};

const getCategoryStyles = (category: Video['category']) => {
  switch (category) {
    case '게임': return 'bg-category-game/15 text-category-game';
    case '학습': return 'bg-category-learning/15 text-category-learning';
    case '뉴스': return 'bg-muted text-muted-foreground';
    case '광고': return 'bg-category-ad/15 text-category-ad';
    default: return 'bg-muted text-muted-foreground';
  }
};

export const VideoCard = ({ video, rank, isHighlighted }: VideoCardProps) => {
  const isTopRank = rank <= 3;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: rank * 0.02 }}
      className={`bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col relative border overflow-hidden group
        ${isHighlighted ? 'ring-2 ring-game-green ring-offset-2' : 'border-border'}
      `}
    >
      {/* 순위 배지 */}
      <div className={`absolute top-3 left-3 w-8 h-8 flex items-center justify-center rounded-full font-bold z-10 shadow-lg text-white
        ${isTopRank ? 'bg-primary scale-110' : 'bg-foreground/80'}`}>
        {rank}
      </div>

      {/* 썸네일 영역 */}
      <div className={`h-36 ${video.bg} flex flex-col items-center justify-center relative overflow-hidden`}>
        <motion.span 
          className="text-5xl drop-shadow-md"
          whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.3 }}
        >
          {video.emoji}
        </motion.span>
        <div className="absolute bottom-2 right-2 bg-foreground/80 text-primary-foreground text-[10px] px-1.5 py-0.5 rounded font-mono">
          {Math.floor(video.watchTime / 60)}:{String(video.watchTime % 60).padStart(2, '0')}
        </div>
        {video.category === '광고' && (
          <div className="absolute top-2 right-2 bg-category-ad text-foreground text-[10px] font-bold px-1.5 py-0.5 rounded">
            AD
          </div>
        )}
      </div>

      {/* 정보 영역 */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-bold text-sm leading-tight line-clamp-2 text-card-foreground mb-2 h-10">
          {video.title}
        </h3>
        
        <div className="flex items-center gap-1.5 mb-2 flex-wrap">
          <span className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded ${getCategoryStyles(video.category)}`}>
            {getCategoryIcon(video.category)} {video.category}
          </span>
          {video.intensity >= 4 && (
            <span className="text-[10px] text-destructive font-bold flex items-center gap-0.5">
              <AlertCircle size={10} /> 자극적
            </span>
          )}
        </div>
        
        {/* 해시태그 */}
        <div className="flex items-center gap-1 flex-wrap mb-2">
          {video.tags.slice(0, 3).map((tag, idx) => (
            <span 
              key={idx} 
              className="text-[9px] text-muted-foreground bg-muted/70 px-1.5 py-0.5 rounded flex items-center gap-0.5"
            >
              <Hash size={8} />{tag}
            </span>
          ))}
        </div>

        {/* 스탯 그리드 */}
        <div className="grid grid-cols-2 gap-1 text-[11px] text-muted-foreground mt-auto bg-muted/50 p-1.5 rounded">
          <div className="flex items-center gap-1">
            <MousePointer size={10} /> {video.clicks.toLocaleString()}
          </div>
          <div className="flex items-center gap-1">
            <Heart size={10} /> {video.likes.toLocaleString()}
          </div>
        </div>

        {/* 알고리즘 점수 표시 */}
        <div className="mt-2 pt-2 border-t border-border flex justify-between items-end">
          <span className="text-[10px] text-muted-foreground">Score</span>
          <span className="text-sm font-bold text-primary font-mono">
            {Math.round(video.score).toLocaleString()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
