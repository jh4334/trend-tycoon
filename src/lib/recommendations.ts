import type { Video } from '@/data/videosData';

export const defaults = { clicks: 5, watchTime: 5, likes: 5, intensity: 1 };
export type Weights = typeof defaults;
export const signals = {
  clicks: '클릭 수', watchTime: '시청 시간', likes: '좋아요 수', intensity: '자극도',
};
export const presets = [
  { label: '클릭만', weights: { clicks: 10, watchTime: 0, likes: 0, intensity: 0 } },
  { label: '시간만', weights: { clicks: 0, watchTime: 10, likes: 0, intensity: 0 } },
  { label: '좋아요만', weights: { clicks: 0, watchTime: 0, likes: 10, intensity: 0 } },
];

export function scoreVideos(videos: readonly Video[], weights: Weights) {
  // The source order resolves ties. Rank a copy so that earlier experiments cannot affect it.
  return videos.map(video => {
    const parts = {
      clicks: video.clicks / 10 * weights.clicks,
      watchTime: video.watchTime * weights.watchTime,
      likes: video.likes * weights.likes,
      intensity: video.intensity * 100 * weights.intensity,
    };
    return { ...video, parts, score: Object.values(parts).reduce((sum, n) => sum + n, 0) };
  }).sort((a, b) => b.score - a.score);
}

export type RankedVideo = ReturnType<typeof scoreVideos>[number];

export function mixTopics(ranked: RankedVideo[]) {
  const seen = new Set<Video['category']>();
  const first: RankedVideo[] = [];
  const rest: RankedVideo[] = [];
  for (const video of ranked) {
    if (video.category !== '광고' && !seen.has(video.category)) {
      first.push(video);
      seen.add(video.category);
    } else {
      rest.push(video);
    }
  }
  return [...first, ...rest];
}

export function topicCount(videos: Video[]) {
  return new Set(videos.filter(v => v.category !== '광고').map(v => v.category)).size;
}
