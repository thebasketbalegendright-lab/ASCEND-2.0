// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { username: 'Nick SFL', userType: 'player' } }),
}));
vi.mock('./AscendicastLobby', () => ({ default: () => null }));
vi.mock('./AscendiClipsPanel', () => ({ default: () => null }));
vi.mock('@/components/LeaderBoardWiget', () => ({ LeaderboardWidget: () => null }));
vi.mock('@/lib/liveBroadcast', () => {
  const state = { isLive: false, isStarting: false, title: '', orientation: 'horizontal', stream: null };
  return {
    getLiveBroadcastState: () => state,
    subscribeToLiveBroadcast: (listener: (value: typeof state) => void) => {
      listener(state);
      return () => {};
    },
  };
});

import UBACourtLobby from './UBACourtLobby';

afterEach(cleanup);

function renderLobby() {
  render(
    <UBACourtLobby
      userName="Nick SFL"
      meritScore={120}
      ascendPoints={1_250}
      playerLevel={1}
      onClipSaved={vi.fn()}
    />,
  );
}

function openPredictions() {
  fireEvent.click(screen.getByRole('button', { name: 'Toggle live predictions' }));
  return screen.getByRole('dialog', { name: 'Live run prediction' });
}

describe('UBACourtLobby chat drawers', () => {
  it('keeps the existing chat emote flow and makes drawers mutually exclusive', () => {
    renderLobby();

    fireEvent.click(screen.getByRole('button', { name: 'Toggle emote drawer' }));
    const emoteDrawer = screen.getByRole('dialog', { name: 'Select a chat emote' });
    fireEvent.click(within(emoteDrawer).getByRole('button', { name: /\[dunk\]/ }));
    expect((screen.getByRole('textbox', { name: 'Chat message' }) as HTMLInputElement).value).toBe('[dunk]');

    const predictionDrawer = openPredictions();
    expect(screen.queryByRole('dialog', { name: 'Select a chat emote' })).toBeNull();
    expect(within(predictionDrawer).getByText('No active prediction')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Toggle emote drawer' }));
    expect(screen.queryByRole('dialog', { name: 'Live run prediction' })).toBeNull();
    expect(screen.getByRole('dialog', { name: 'Select a chat emote' })).toBeTruthy();
  });

  it('renders shortcode emotes as inline SVG badges in chat', () => {
    renderLobby();
    fireEvent.change(screen.getByRole('textbox', { name: 'Chat message' }), {
      target: { value: 'Big play [dunk]!' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send chat message' }));

    expect(screen.getByTestId('emote-dunk').getAttribute('title')).toBe(':dunk:');
    expect(screen.queryByText('[dunk]')).toBeNull();
  });

  it('toggles the secondary tabs and returns to chat when hiding them', () => {
    renderLobby();

    expect(screen.getByRole('button', { name: 'LEADERBOARD' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'LEADERBOARD' }));
    fireEvent.click(screen.getByRole('button', { name: 'Hide leaderboard and status tabs' }));

    expect(screen.queryByRole('button', { name: 'LEADERBOARD' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'STATUS' })).toBeNull();
    expect(screen.getByRole('button', { name: 'LIVE CHAT' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Show leaderboard and status tabs' })).toBeTruthy();
  });

  it('shows the AP balance and adds a selected crowd reaction to chat', () => {
    renderLobby();

    expect(screen.getByRole('button', { name: 'Ascend Points balance: 1,250 AP' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Toggle crowd reactions' }));
    const reactions = screen.getByRole('group', { name: 'Crowd reactions' });
    fireEvent.click(within(reactions).getByRole('button', { name: 'CHEER' }));

    expect(screen.getByText('🙌 CHEER')).toBeTruthy();
    expect(screen.queryByRole('group', { name: 'Crowd reactions' })).toBeNull();
  });

  it('creates a clean prediction with zero totals, records a wager, and refunds it when cleared', () => {
    renderLobby();
    const drawer = openPredictions();
    fireEvent.click(within(drawer).getByRole('button', { name: 'Create Prediction' }));

    const creator = screen.getByRole('dialog', { name: 'Create Prediction' });
    fireEvent.change(within(creator).getByLabelText('Question'), { target: { value: 'Who wins the run?' } });
    fireEvent.change(within(creator).getByLabelText('Option 1'), { target: { value: 'Blue' } });
    fireEvent.change(within(creator).getByLabelText('Option 2'), { target: { value: 'Black' } });
    fireEvent.click(within(creator).getByRole('button', { name: 'Create Prediction' }));

    const predictionDrawer = screen.getByRole('dialog', { name: 'Live run prediction' });
    expect(within(predictionDrawer).getByText('Who wins the run?')).toBeTruthy();
    expect(within(predictionDrawer).getAllByText(/0\s*%/)).toHaveLength(2);
    for (const option of ['Blue', 'Black']) {
      const optionButton = within(predictionDrawer).getByRole('button', { name: new RegExp(`^${option}`) });
      expect(optionButton.textContent).toMatch(/0\s*AP/);
      expect(optionButton.textContent).toMatch(/0\s*votes/);
    }

    fireEvent.click(within(predictionDrawer).getByRole('button', { name: /^Blue/ }));
    fireEvent.click(within(predictionDrawer).getByRole('button', { name: 'Predict' }));

    expect(within(predictionDrawer).getByText(/Total pool: 50 AP/)).toBeTruthy();
    expect(within(predictionDrawer).getByText('100%')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Ascend Points balance: 1,200 AP/ })).toBeTruthy();

    fireEvent.click(within(predictionDrawer).getByRole('button', { name: 'Close / Clear' }));
    expect(within(predictionDrawer).getByText('No active prediction')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Ascend Points balance: 1,250 AP/ })).toBeTruthy();
  });
});
