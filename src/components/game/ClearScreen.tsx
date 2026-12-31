import { RotateCcw, Trophy } from 'lucide-react';
import { missions } from '@/data/missionsData';

interface ClearScreenProps {
  onReset: () => void;
  records: string[];
}

export const ClearScreen = ({ onReset, records }: ClearScreenProps) => (
  <main className="mx-auto max-w-xl p-5 my-6">
    <Trophy className="text-primary mb-3" aria-hidden size={36} />
    <h1 tabIndex={-1} ref={node => node?.focus({ preventScroll: true })} className="text-2xl font-bold">다섯 가지 추천 실험을 마쳤어요!</h1>
    <p className="my-3 text-sm">가상 영상으로 해 본 실험이에요. 이 기록으로 사람의 능력이나 취향을 판단할 수 없어요.</p>
    <ol className="grid gap-2">
      {records.map((record, i) => (
        <li className="rounded-xl bg-card p-4 shadow-sm" key={missions[i].title}>
          <h2 className="font-bold">{i + 1}. {missions[i].title}</h2>
          <p className="text-sm my-1 text-muted-foreground">{record}</p>
          <p className="text-sm text-primary font-semibold">{missions[i].question}</p>
        </li>
      ))}
    </ol>
    <p className="my-4 font-bold">짝과 한 미션을 골라 서로 다른 추천 기준으로 다시 도전해 보세요. 1위가 같을까요?</p>
    <button onClick={onReset} className="bg-primary text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2">
      <RotateCcw aria-hidden size={18} /> 처음부터 다시 하기
    </button>
  </main>
);
