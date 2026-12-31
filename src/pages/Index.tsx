import { useState } from 'react';
import { Clock, Heart, MousePointer, RefreshCw, Shuffle, Zap } from 'lucide-react';
import { initialVideos } from '@/data/videosData';
import { checkMission, missions } from '@/data/missionsData';
import { defaults, mixTopics, presets, scoreVideos, signals, topicCount } from '@/lib/recommendations';
import { GameHeader } from '@/components/game/GameHeader';
import { MissionCard } from '@/components/game/MissionCard';
import { WeightSlider } from '@/components/game/WeightSlider';
import { VideoCard } from '@/components/game/VideoCard';
import { ClearScreen } from '@/components/game/ClearScreen';

const controls = [
  ['clicks', MousePointer], ['watchTime', Clock], ['likes', Heart], ['intensity', Zap],
] as const;
const baseline = scoreVideos(initialVideos, defaults);
const firstThree = (list: typeof baseline) => list.slice(0, 3).map(v => v.category).join(' · ');

const Index = () => {
  const [records, setRecords] = useState<string[]>([]);
  const [weights, setWeights] = useState(defaults);
  const [mixed, setMixed] = useState(false);
  const mission = missions[records.length];

  function resetRules() {
    setWeights(defaults);
    setMixed(false);
  }

  function goTo(nextRecords: string[]) {
    resetRules();
    setRecords(nextRecords);
    window.scrollTo(0, 0);
  }

  if (!mission) {
    return <ClearScreen records={records} onReset={() => goTo([])} />;
  }

  const hasSignal = Object.values(weights).some(n => n !== 0);
  const scored = scoreVideos(initialVideos, weights);
  const ranked = mixed ? mixTopics(scored) : scored;
  const before = mixed ? scored : baseline;
  const previousRanks = new Map(before.map((v, i) => [v.id, i + 1]));
  const { count, complete } = checkMission(mission, ranked, mixed, hasSignal);
  const beforeLabel = mixed ? '같은 기준의 점수순' : '처음 순서';

  function next() {
    if (!complete) return;
    const rule = controls.map(([key]) => `${signals[key]} ${weights[key]}`).join(' · ');
    goTo([...records, `${rule} · 섞기 ${mixed ? '켬' : '끔'} / 앞 3칸은 ${firstThree(ranked)} / 1위는 ${ranked[0].title}`]);
  }

  return (
    <>
      <GameHeader level={records.length + 1} totalLevels={missions.length} />
      <main className="max-w-7xl mx-auto grid items-start md:grid-cols-[19rem_1fr] lg:grid-cols-[21rem_1fr] gap-5 p-3 md:p-5">
        <aside aria-labelledby="mission-heading" className="grid gap-3 min-w-0 md:sticky md:top-3 md:max-h-[calc(100dvh-1.5rem)] md:overflow-y-auto p-1">
          <MissionCard key={mission.title} mission={mission} count={count} complete={complete} hasSignal={hasSignal}
            last={records.length + 1 === missions.length} onNextLevel={next} />
          <section className="rounded-2xl bg-card shadow-sm p-4 border">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">추천 기준</h2>
              <button onClick={resetRules} className="flex items-center text-sm gap-1 min-h-10 text-primary font-bold">
                <RefreshCw size={14} aria-hidden /> 처음 값
              </button>
            </div>
            <p className="text-sm mb-3">무엇을 중요하게 볼까요? 1위를 예상하고 눌러 보세요.</p>
            <div className="grid grid-cols-3 gap-1.5">
              {presets.map(preset => (
                <button key={preset.label} className="py-3 text-sm font-bold rounded-lg bg-red-50 text-red-900 hover:bg-red-100"
                  onClick={() => setWeights(preset.weights)}>{preset.label}</button>
              ))}
            </div>
            <a href="#feed-title" className="mt-3 block rounded-lg bg-slate-900 text-white text-sm p-3 md:hidden">
              <b>지금 1위 · {ranked[0].title}</b><br />
              {firstThree(ranked)} · 순위 보기 ↓
            </a>
            <div className="my-2 divide-y">
              {controls.map(([key, icon]) => (
                <WeightSlider key={key} icon={icon} label={signals[key]} value={weights[key]} min={key === 'intensity' ? -5 : 0}
                  onChange={value => setWeights({ ...weights, [key]: value })} />
              ))}
            </div>
            <p className="text-xs leading-5 text-muted-foreground">0은 무시해요. 자극도에 음수(−)를 주면 자극이 강할수록 점수가 더 깎여요.</p>
            <label className="mt-3 block p-3 rounded-lg bg-indigo-50 text-indigo-950 cursor-pointer">
              <span className="flex items-center gap-2 font-bold text-sm">
                <input type="checkbox" aria-label="주제 섞기" checked={mixed} onChange={e => setMixed(e.target.checked)} className="size-5 accent-indigo-700" />
                주제 섞기 <Shuffle size={16} aria-hidden />
              </span>
              <span className="block mt-1 text-sm">학습·게임·뉴스에서 최고점 영상을 하나씩 골라 앞에 놓아요. 그 뒤에는 광고도 넣어요. 두 묶음 안에서는 점수순이에요.</span>
            </label>
          </section>
        </aside>
        <section className="min-w-0 p-1" aria-labelledby="feed-title">
          <h2 id="feed-title" tabIndex={-1} className="text-xl font-bold">실시간 추천 피드</h2>
          <p className="text-sm text-muted-foreground mt-1">가상 영상으로 만든 수업용 규칙이에요. 추천 점수는 순서를 정할 때만 써요.</p>
          <div className="grid gap-2 sm:grid-cols-2 mt-4" role="status" aria-atomic="true">
            {([before, ranked]).map((list, i) => (
              <div key={i} className={`p-4 rounded-xl ${i ? 'bg-slate-900 text-white' : 'bg-card border'}`}>
                <p className="text-xs font-bold">{i ? '지금 추천' : beforeLabel} · 앞 3칸 · 주제 {topicCount(list.slice(0, 3))}개(광고 제외)</p>
                <p className="text-lg leading-8 font-bold">{firstThree(list)}</p>
                <p className="text-sm">1위 {list[0].title}</p>
              </div>
            ))}
          </div>
          <details className="text-sm text-muted-foreground my-2">
            <summary className="cursor-pointer py-3 font-bold">점수와 순위는 어떻게 정할까요?</summary>
            <p>클릭 수는 10으로 나누고, 자극도(1~5)는 100을 곱해요. 시청 시간(초)과 좋아요 수는 그대로 써요. 각각에 슬라이더 값을 곱해 더해요. 동점은 처음 자료 순서대로 놓아요. 카드의 추천 점수를 눌러 계산을 확인하세요.</p>
          </details>
          <p className="text-sm mb-3 font-bold">{beforeLabel} 대비 · 앞 {mission.limit}칸은 빨간 테두리</p>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ranked.map((video, i) => (
              <VideoCard key={video.id} video={video} rank={i + 1}
                previousRank={previousRanks.get(video.id)!} highlighted={i < mission.limit} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
