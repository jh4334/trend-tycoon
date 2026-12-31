import type { RankedVideo } from '@/lib/recommendations';

interface VideoCardProps {
  video: RankedVideo;
  rank: number;
  previousRank: number;
  highlighted: boolean;
}

export const VideoCard = ({ video, rank, previousRank, highlighted }: VideoCardProps) => {
  const change = previousRank - rank;
  return (
    <article className={`rounded-xl shadow-sm border overflow-hidden bg-card ${highlighted ? 'border-primary' : 'border-border'}`}>
      <div className={`h-24 ${video.bg} flex items-center justify-center relative`}>
        <span className="absolute top-2 left-2 bg-slate-900 text-white rounded-lg px-2 py-1 text-sm font-bold">{rank}위</span>
        <span className="text-4xl" aria-hidden>{video.emoji}</span>
        <span className="absolute bottom-2 right-2 text-xs font-bold bg-white text-slate-900 rounded-md py-1 px-2">{video.category}</span>
      </div>
      <div className="p-3 text-sm">
        <p className="font-bold text-primary text-xs">{change === 0 ? '순위 유지' : `${previousRank}위에서 ${Math.abs(change)}칸 ${change > 0 ? '상승' : '하락'}`}</p>
        <h3 className="mt-1 mb-2 font-bold min-h-10">{video.title}</h3>
        <div className="grid grid-cols-2 text-xs gap-1 text-muted-foreground">
          <span>클릭 {video.clicks.toLocaleString()}</span>
          <span>시청 {video.watchTime}초</span>
          <span>좋아요 {video.likes.toLocaleString()}</span>
          <span>자극도 {video.intensity}</span>
        </div>
        <details className="border-t mt-3">
          <summary className="py-3 cursor-pointer font-bold">추천 점수 {video.score.toLocaleString()}점</summary>
          <p className="text-xs leading-5 text-muted-foreground">
            클릭 {video.parts.clicks}점 · 시간 {video.parts.watchTime}점 · 좋아요 {video.parts.likes}점 · 자극도 {video.parts.intensity}점
          </p>
        </details>
      </div>
    </article>
  );
};
