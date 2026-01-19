import type { Video } from './videosData';

export interface Mission {
  level: number;
  title: string;
  description: string;
  condition: (videos: (Video & { score: number })[]) => boolean;
}

export const missions: Mission[] = [
  {
    level: 1,
    title: "학부모의 항의 📞",
    description: "학부모님들이 아이들이 게임만 본다고 항의합니다. '학습' 영상을 상위권(1~3위)에 2개 이상 올리세요!",
    condition: (videos) => {
      const top3 = videos.slice(0, 3);
      const learningCount = top3.filter(v => v.category === '학습').length;
      return learningCount >= 2;
    }
  },
  {
    level: 2,
    title: "클린 인터넷 캠페인 🧹",
    description: "자극적인 썸네일이 너무 많습니다. 상위 5위 안에 '자극도 4 이상'인 영상이 하나도 없게 만드세요.",
    condition: (videos) => {
      const top5 = videos.slice(0, 5);
      const highIntensityCount = top5.filter(v => v.intensity >= 4).length;
      return highIntensityCount === 0;
    }
  },
  {
    level: 3,
    title: "광고주의 압박 💰",
    description: "수익이 부족합니다. 욕을 먹더라도 '광고' 영상 2개를 상위 10위 안에 억지로 끼워 넣으세요.",
    condition: (videos) => {
      const top10 = videos.slice(0, 10);
      const adCount = top10.filter(v => v.category === '광고').length;
      return adCount >= 2;
    }
  },
  {
    level: 4,
    title: "도파민 중독 ⚡",
    description: "사람들이 지루해합니다. 상위 5위 영상을 모두 '자극도 3 이상'인 영상으로 채워 조회수를 폭발시키세요!",
    condition: (videos) => {
      const top5 = videos.slice(0, 5);
      return top5.every(v => v.intensity >= 3);
    }
  },
  {
    level: 5,
    title: "황금 밸런스 ⚖️",
    description: "가장 어려운 미션입니다. 상위 5위 안에 '학습', '게임', '뉴스' 카테고리가 각각 최소 1개씩 포함되게 하세요.",
    condition: (videos) => {
      const top5 = videos.slice(0, 5);
      const hasLearning = top5.some(v => v.category === '학습');
      const hasGame = top5.some(v => v.category === '게임');
      const hasNews = top5.some(v => v.category === '뉴스');
      return hasLearning && hasGame && hasNews;
    }
  }
];
