import { expect, it } from 'vitest';
import { checkMission, missions } from '@/data/missionsData';
import { initialVideos } from '@/data/videosData';
import { defaults, mixTopics, presets, scoreVideos, topicCount } from '@/lib/recommendations';

const first = scoreVideos(initialVideos, defaults);
const [clicks, time, likes] = presets.map(p => scoreVideos(initialVideos, p.weights));
const mixed = mixTopics(first);

it('changes the actual #1 and shows the terms of the same score', () => {
  expect([first, clicks, time, likes].map(list => list[0].id)).toEqual([19, 24, 17, 45]);
  expect(first[0].parts).toEqual({ clicks: 4500, watchTime: 6000, likes: 7500, intensity: 300 });
  expect(first[0].score).toBe(18300);
  expect(scoreVideos(initialVideos, { ...defaults, intensity: -5 })[0].parts.intensity).toBe(-1500);
});

it('moves the best item of each topic ahead without changing scores or losing items', () => {
  expect(first.slice(0, 3).map(v => v.id)).toEqual([19, 22, 17]);
  expect(mixed.slice(0, 3).map(v => v.id)).toEqual([19, 17, 45]);
  expect(topicCount(first.slice(0, 3))).toBe(2);
  expect(topicCount(mixed.slice(0, 3))).toBe(3);
  expect(mixed.slice(3)).toEqual(first.filter(v => ![19, 17, 45].includes(v.id)));
  expect(mixTopics(mixed)).toEqual(mixed);
});

it('handles missing categories and an empty list without counting ads as topics', () => {
  const ads = first.filter(v => v.category === '광고');
  expect(mixTopics(ads)).toEqual(ads);
  expect(topicCount(ads)).toBe(0);
  expect(mixTopics([])).toEqual([]);
});

it('resolves ties in original order and never passes with no signals or too few videos', () => {
  const tied = scoreVideos(initialVideos, { clicks: 0, watchTime: 0, likes: 0, intensity: 0 });
  expect(tied.map(v => v.id)).toEqual(initialVideos.map(v => v.id));
  for (const mission of missions) {
    expect(checkMission(mission, tied, false, false).complete).toBe(false);
    expect(checkMission(mission, [], true, true).complete).toBe(false);
  }
});

missions.forEach((mission, index) => {
  it(`${mission.title} starts unsolved and is reachable with real controls`, () => {
    const solution = [time, likes, clicks, clicks, mixed][index];
    expect(checkMission(mission, first, false, true).complete).toBe(false);
    expect(checkMission(mission, solution, index === 4, true).complete).toBe(true);
  });
});

it('requires trying the mix rule even when the raw ranking has three topics', () => {
  expect(topicCount(likes.slice(0, 3))).toBe(3);
  expect(checkMission(missions[4], likes, false, true).complete).toBe(false);
});
