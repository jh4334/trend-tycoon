import type { Video } from './videosData';
import { topicCount } from '@/lib/recommendations';

export interface Mission {
  title: string;
  description: string;
  limit: number;
  count: (videos: Video[]) => number;
  target: number;
  unit: string;
  needsMix?: boolean;
  question: string;
}

export const missions: Mission[] = [
  {
    title: '학습 영상을 찾아라',
    description: '앞 3칸에 학습 영상을 2개 이상 올려 보세요.',
    limit: 3, target: 2, count: videos => videos.filter(v => v.category === '학습').length,
    unit: '학습 영상', question: '오래 본 영상은 언제나 배울 게 많을까요?',
  },
  {
    title: '차분한 추천',
    description: '앞 5칸을 모두 자극도 3 이하로 채워 보세요.',
    limit: 5, target: 5, count: videos => videos.filter(v => v.intensity <= 3).length,
    unit: '자극도 3 이하', question: '자극도에 음수를 주면 어떤 영상이 내려가나요?',
  },
  {
    title: '광고가 보이는 자리',
    description: '앞 10칸에 광고를 2개 이상 올려 보세요.',
    limit: 10, target: 2, count: videos => videos.filter(v => v.category === '광고').length,
    unit: '광고', question: '광고가 올라오면서 어떤 영상이 뒤로 밀렸나요?',
  },
  {
    title: '눈길을 끄는 영상',
    description: '앞 5칸을 모두 자극도 3 이상으로 채워 보세요.',
    limit: 5, target: 5, count: videos => videos.filter(v => v.intensity >= 3).length,
    unit: '자극도 3 이상', question: '눈길을 끄는 영상만 보이면 무엇을 놓칠까요?',
  },
  {
    title: '세 주제에 한 자리씩',
    description: '주제 섞기를 켜고 앞 3칸에 학습·게임·뉴스를 하나씩 놓으세요.',
    limit: 3, target: 3, count: topicCount, needsMix: true,
    unit: '서로 다른 주제', question: '같은 점수인데도 순서가 달라진 까닭은 무엇인가요?',
  },
];

export function checkMission(mission: Mission, videos: Video[], mixed: boolean, hasSignal: boolean) {
  const top = videos.slice(0, mission.limit);
  const count = mission.count(top);
  const complete = hasSignal && top.length === mission.limit && count >= mission.target &&
    (!mission.needsMix || mixed);
  return { count, complete };
}
