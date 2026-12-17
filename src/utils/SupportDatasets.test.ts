import { describe, expect, it } from 'vitest';
import { getFanSupportSummary, getPlayerSupportSummary, type SupportEvent } from './SupportDatasets';

describe('player support summary', () => {
  it('uses the same fan boost, merit, and unique supporter totals as the support dashboard', () => {
    const updates: SupportEvent[] = [
      { id: 'one', fanId: 'fan-a', playerId: 'player', playerName: 'Player', fanName: 'Fan A', points: 15, createdAt: '2026-11-18T12:00:00.000Z' },
      { id: 'two', fanId: 'fan-a', playerId: 'player', playerName: 'Player', fanName: 'Fan A', points: 20, createdAt: '2026-11-18T13:00:00.000Z' },
      { id: 'three', fanId: 'fan-b', playerId: 'player', playerName: 'Player', fanName: 'Fan B', points: Number.NaN, createdAt: '2026-11-18T14:00:00.000Z' },
    ];

    expect(getPlayerSupportSummary(updates)).toEqual({
      fanBoosts: 3,
      supportMerit: 35,
      uniqueSupporters: 2,
    });
  });

  it('uses the same player, boost, and merit totals as the fan support dashboard', () => {
    const updates: SupportEvent[] = [
      { id: 'one', fanId: 'fan-a', playerId: 'player-a', playerName: 'Player A', fanName: 'Fan A', points: 15, createdAt: '2026-11-18T12:00:00.000Z' },
      { id: 'two', fanId: 'fan-a', playerId: 'player-a', playerName: 'Player A', fanName: 'Fan A', points: 20, createdAt: '2026-11-18T13:00:00.000Z' },
      { id: 'three', fanId: 'fan-a', playerId: 'player-b', playerName: 'Player B', fanName: 'Fan A', points: 5, createdAt: '2026-11-18T14:00:00.000Z' },
    ];

    expect(getFanSupportSummary(updates)).toEqual({
      playersSupported: 2,
      fanBoostsSent: 3,
      meritContributed: 40,
    });
  });
});
