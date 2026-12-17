// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  onSnapshot: vi.fn(),
  collection: vi.fn(() => ({ collection: 'playerDirectory' })),
}));

vi.mock('firebase/firestore', () => ({
  collection: mocks.collection,
  onSnapshot: mocks.onSnapshot,
}));

vi.mock('@/lib/firebase', () => ({ db: {} }));

import { LeaderboardWidget } from './LeaderBoardWiget';

describe('LeaderboardWidget', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.onSnapshot.mockImplementation((_reference, onNext) => {
      onNext({
        docs: [
          {
            id: 'founder',
            data: () => ({
              ubaHandle: 'founder-player',
              meritScore: 10,
              ascendPoints: 20,
              isFounder: true,
            }),
          },
          {
            id: 'member',
            data: () => ({
              displayName: 'regular-player',
              meritScore: 5,
              ascendPoints: 10,
              isFounder: false,
            }),
          },
        ],
      });
      return vi.fn();
    });
  });

  afterEach(cleanup);

  it('shows the founders badge only beside founder usernames', async () => {
    render(<LeaderboardWidget />);
    const founderHandle = await screen.findByText('founder-player');
    const regularHandle = await screen.findByText('regular-player');

    const founderRow = founderHandle.closest('tr');
    const regularRow = regularHandle.closest('tr');
    if (!founderRow || !regularRow) throw new Error('Leaderboard player row was not rendered.');

    expect(within(founderRow).getByRole('img', { name: 'Founders // Season Zero' }).getAttribute('src'))
      .toBe('/badges/founders-season-zero.png');
    expect(within(regularRow).queryByRole('img', { name: 'Founders // Season Zero' })).toBeNull();
  });

  it('renders a scored player and updates when the listener receives a new score', async () => {
    let onNext: ((snapshot: { docs: Array<{ id: string; data: () => Record<string, unknown> }> }) => void) | undefined;
    mocks.onSnapshot.mockImplementation((_reference, callback) => {
      onNext = callback;
      callback({
        docs: [{
          id: 'player-1',
          data: () => ({ displayName: 'Court Star', meritScore: 42, ascendPoints: 90 }),
        }],
      });
      return vi.fn();
    });

    render(<LeaderboardWidget />);
    expect(await screen.findByText('Court Star')).toBeTruthy();
    expect(screen.getByText('42')).toBeTruthy();
    expect(screen.getByText('90 AP')).toBeTruthy();

    onNext?.({
      docs: [{
        id: 'player-1',
        data: () => ({ displayName: 'Court Star', meritScore: 67, ascendPoints: 95 }),
      }],
    });

    expect(await screen.findByText('67')).toBeTruthy();
    expect(screen.getByText('95 AP')).toBeTruthy();
  });

  it('shows the empty state only when no scored players exist', async () => {
    mocks.onSnapshot.mockImplementation((_reference, callback) => {
      callback({
        docs: [
          { id: 'zero-score', data: () => ({ displayName: 'Zero', meritScore: 0 }) },
          { id: 'missing-score', data: () => ({ displayName: 'Missing' }) },
        ],
      });
      return vi.fn();
    });

    render(<LeaderboardWidget />);
    expect(await screen.findByText('No players are ranked yet.')).toBeTruthy();
  });
});
