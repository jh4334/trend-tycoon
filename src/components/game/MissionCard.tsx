import { ArrowRight, CheckCircle } from 'lucide-react';
import type { Mission } from '@/data/missionsData';

function focusMission(node: HTMLHeadingElement | null) {
  node?.focus({ preventScroll: true });
}

interface MissionCardProps {
  mission: Mission;
  complete: boolean;
  count: number;
  hasSignal: boolean;
  last: boolean;
  onNextLevel: () => void;
}

export const MissionCard = ({ mission, complete, count, hasSignal, last, onNextLevel }: MissionCardProps) => (
  <section className="rounded-2xl border bg-card p-4 shadow-sm">
    <h2 ref={focusMission} id="mission-heading" tabIndex={-1} className="text-lg font-bold">{mission.title}</h2>
    <p className="mt-1 text-sm">{mission.description}</p>
    <div className="my-3 text-sm font-bold" role="status" aria-atomic="true">
      {hasSignal ? (
        <p className={complete ? 'text-emerald-800' : 'text-red-800'}>
          {mission.unit} {count}개 · 목표 {mission.target}개 {complete && '✓ 달성'}
        </p>
      ) : '모두 0이면 점수가 같아요. 기준을 하나 이상 바꿔 보세요.'}
    </div>
    {complete && <p className="mb-3 text-sm flex gap-2"><CheckCircle aria-hidden size={18} className="shrink-0 text-emerald-700" />{mission.question}</p>}
    <button
      disabled={!complete}
      onClick={onNextLevel}
      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white disabled:bg-muted disabled:text-muted-foreground rounded-lg font-bold p-3 flex items-center justify-center gap-2 text-sm"
    >
      {last ? '실험 기록 보기' : '다음 미션'} <ArrowRight size={18} aria-hidden />
    </button>
  </section>
);
