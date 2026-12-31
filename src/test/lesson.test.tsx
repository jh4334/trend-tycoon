import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import Index from '@/pages/Index';

it('uses the live feed to gate each mission, records choices and resets for the next pair', () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<Index />);
  const button = (name: string) => screen.getByRole('button', { name });
  const mixed = () => screen.getByRole('checkbox', { name: '주제 섞기' });
  for (const preset of ['시간만', '좋아요만', '클릭만', '클릭만']) {
    expect(button('다음 미션')).toBeDisabled();
    fireEvent.click(button(preset));
    expect(button('다음 미션')).toBeEnabled();
    fireEvent.click(button('다음 미션'));
  }
  expect(button('실험 기록 보기')).toBeDisabled();
  fireEvent.click(mixed());
  expect(screen.getAllByRole('article')[2]).toHaveTextContent('4위에서 1칸 상승');
  fireEvent.click(button('실험 기록 보기'));
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  fireEvent.click(button('처음부터 다시 하기'));
  expect(mixed()).not.toBeChecked();
  expect(button('다음 미션')).toBeDisabled();
  vi.restoreAllMocks();
}, 15000);
