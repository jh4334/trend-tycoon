import { useState, useMemo, useEffect } from 'react';
import { MousePointer, Clock, Heart, Zap, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { initialVideos } from '@/data/videosData';
import { missions } from '@/data/missionsData';
import { GameHeader } from '@/components/game/GameHeader';
import { MissionCard } from '@/components/game/MissionCard';
import { WeightSlider } from '@/components/game/WeightSlider';
import { VideoCard } from '@/components/game/VideoCard';
import { ClearScreen } from '@/components/game/ClearScreen';

const Index = () => {
  // === 게임 상태 관리 ===
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isMissionComplete, setIsMissionComplete] = useState(false);
  const [showClearScreen, setShowClearScreen] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [levelScores, setLevelScores] = useState<number[]>([]);

  // 초기 가중치 설정 (기본값)
  const [weights, setWeights] = useState({
    clicks: 5,
    watchTime: 5,
    likes: 5,
    intensity: 1, 
  });

  // 추천 점수 계산 및 정렬
  const sortedVideos = useMemo(() => {
    return [...initialVideos].map(video => {
      const score = 
        (video.clicks * weights.clicks * 0.1) + 
        (video.watchTime * weights.watchTime) + 
        (video.likes * weights.likes) + 
        (video.intensity * weights.intensity * 100); 
      return { ...video, score };
    }).sort((a, b) => b.score - a.score);
  }, [weights]);

  const missionProgress = useMemo(() => {
    if (currentLevel !== 1) return undefined;

    const top3 = sortedVideos.slice(0, 3);
    const learningCount = top3.filter(v => v.category === '학습').length;

    return {
      summary: `현재 Top3 중 학습: ${learningCount}개 (목표: 2개 이상)`,
      details: top3.map(v => `${v.category} · ${v.title}`),
    };
  }, [currentLevel, sortedVideos]);

  // 미션 달성 여부 실시간 체크
  useEffect(() => {
    if (currentLevel <= missions.length) {
      const currentMission = missions[currentLevel - 1];
      const isComplete = currentMission.condition(sortedVideos);
      setIsMissionComplete(isComplete);
    }
  }, [sortedVideos, currentLevel]);

  // 레벨 클리어 시 점수 계산
  const calculateLevelScore = () => {
    // 기본 점수: 1000점
    // 보너스: 슬라이더 조작 최소화 (기본값에서 멀어질수록 감점)
    const baseScore = 1000;
    const clicksDiff = Math.abs(weights.clicks - 5);
    const watchTimeDiff = Math.abs(weights.watchTime - 5);
    const likesDiff = Math.abs(weights.likes - 5);
    const intensityDiff = Math.abs(weights.intensity - 1);
    
    const totalDiff = clicksDiff + watchTimeDiff + likesDiff + intensityDiff;
    const efficiencyBonus = Math.max(0, 500 - totalDiff * 30);
    
    // 레벨 보너스
    const levelBonus = currentLevel * 200;
    
    return baseScore + efficiencyBonus + levelBonus;
  };

  const handleNextLevel = () => {
    const levelScore = calculateLevelScore();
    setLevelScores(prev => [...prev, levelScore]);
    setTotalScore(prev => prev + levelScore);
    
    if (currentLevel < missions.length) {
      setCurrentLevel(prev => prev + 1);
      setIsMissionComplete(false);
      // 레벨업 시 가중치 초기화
      setWeights({
        clicks: 5,
        watchTime: 5,
        likes: 5,
        intensity: 1,
      });
    } else {
      setShowClearScreen(true);
    }
  };

  const handleReset = () => {
    setCurrentLevel(1);
    setIsMissionComplete(false);
    setShowClearScreen(false);
    setTotalScore(0);
    setLevelScores([]);
    setWeights({ clicks: 5, watchTime: 5, likes: 5, intensity: 1 });
  };

  if (showClearScreen) {
    return <ClearScreen onReset={handleReset} totalScore={totalScore} levelScores={levelScores} />;
  }

  const currentMission = missions[currentLevel - 1];

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-sans overflow-hidden">
      <GameHeader level={currentLevel} totalLevels={missions.length} score={totalScore} />

      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        {/* 왼쪽: 미션 & 설정 패널 */}
        <aside className="w-full md:w-80 bg-card border-r border-border flex flex-col shadow-lg z-10 shrink-0 overflow-y-auto">
          
          <MissionCard 
            mission={currentMission}
            isComplete={isMissionComplete}
            onNextLevel={handleNextLevel}
            progress={missionProgress}
          />

          {/* 슬라이더 컨트롤 */}
          <div className="p-4 md:p-5 flex flex-col gap-5">
            <div className="mb-1">
              <h2 className="text-base font-bold text-foreground">알고리즘 조정</h2>
              <p className="text-xs text-muted-foreground">슬라이더를 움직여 미션을 해결하세요.</p>
            </div>

            <div className="space-y-4">
              <WeightSlider
                icon={MousePointer}
                label="클릭수 (어그로)"
                value={weights.clicks}
                colorClass="blue"
                onChange={(v) => setWeights(prev => ({ ...prev, clicks: v }))}
              />

              <WeightSlider
                icon={Clock}
                label="시청 시간 (유익함)"
                value={weights.watchTime}
                colorClass="green"
                onChange={(v) => setWeights(prev => ({ ...prev, watchTime: v }))}
              />

              <WeightSlider
                icon={Heart}
                label="좋아요 (인기)"
                value={weights.likes}
                colorClass="pink"
                onChange={(v) => setWeights(prev => ({ ...prev, likes: v }))}
              />

              <WeightSlider
                icon={Zap}
                label="자극도 (도파민)"
                value={weights.intensity}
                min={-5}
                max={10}
                colorClass="purple"
                onChange={(v) => setWeights(prev => ({ ...prev, intensity: v }))}
                hint={{ left: '청정구역', right: '자극적' }}
              />
            </div>
          </div>
        </aside>

        {/* 오른쪽: 추천 영상 피드 */}
        <main className="flex-1 bg-background p-4 md:p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="text-primary" />
                <span>실시간 추천 피드</span>
              </h2>
              <span className="text-xs font-normal text-muted-foreground bg-card px-3 py-1.5 rounded-lg shadow-sm border border-border">
                알고리즘 점수 순 정렬
              </span>
            </div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
              layout
            >
              <AnimatePresence mode="popLayout">
                {sortedVideos.map((video, index) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    rank={index + 1}
                    isHighlighted={isMissionComplete && index < 3}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
