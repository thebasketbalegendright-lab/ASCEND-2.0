// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within, cleanup } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  fetchChallenges: vi.fn(),
  fetchUserChallengeProgress: vi.fn(),
  subscribeToUserChallengeProgress: vi.fn(() => () => {}),
  updateChallengeProgress: vi.fn(),
  claimChallenge: vi.fn(),
  trackEvent: vi.fn(),
}));

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'local-objective-user' } }),
}));
vi.mock('@/lib/analytics', () => ({ trackEvent: mocks.trackEvent }));
vi.mock('@/lib/supabase/network', () => ({
  claimChallenge: mocks.claimChallenge,
  fetchChallenges: mocks.fetchChallenges,
  fetchUserChallengeProgress: mocks.fetchUserChallengeProgress,
  subscribeToUserChallengeProgress: mocks.subscribeToUserChallengeProgress,
  updateChallengeProgress: mocks.updateChallengeProgress,
}));

import { UBAChallengeHub } from './UBAChallengeHub';

describe('Ascend challenge objective fallback', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.removeItem('uba_local_challenges:local-objective-user');
    mocks.fetchChallenges.mockRejectedValue(new Error('internal [0]'));
    mocks.fetchUserChallengeProgress.mockResolvedValue([]);
    mocks.subscribeToUserChallengeProgress.mockReturnValue(() => {});
  });

  afterEach(cleanup);

  it('shows local starter objectives and keeps local progress and rewards claimable', async () => {
    const onClaimReward = vi.fn();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <UBAChallengeHub
        ascendPoints={45}
        archetypeModulesCompleted={0}
        onClaimReward={onClaimReward}
      />,
    );

    expect(await screen.findByText('Dome Run Performance')).toBeTruthy();
    expect(screen.getByText('Archetype Training Specialist')).toBeTruthy();
    expect(screen.getByText('Node Supporter')).toBeTruthy();
    expect(screen.queryByText('internal [0]')).toBeNull();
    expect(screen.getByText('Showing local beta objectives. Progress and claims are saved on this device.')).toBeTruthy();

    const performanceCard = screen.getByText('Dome Run Performance').closest('article');
    if (!performanceCard) throw new Error('Dome Run objective card was not rendered.');
    fireEvent.click(within(performanceCard).getByRole('button', { name: 'Log Performance' }));

    const claimButton = within(performanceCard).getByRole('button', { name: 'Claim Reward' });
    await waitFor(() => expect(claimButton.hasAttribute('disabled')).toBe(false));
    fireEvent.click(claimButton);

    expect(onClaimReward).toHaveBeenCalledWith(10);
    expect(within(performanceCard).getByRole('button', { name: 'Reward Claimed' })).toBeTruthy();
    expect(mocks.claimChallenge).not.toHaveBeenCalled();
    expect(consoleError).toHaveBeenCalledWith(
      'Live objectives unavailable; using local beta objectives:',
      expect.objectContaining({ message: 'internal [0]' }),
    );
    consoleError.mockRestore();
  });

  it('uses the starter objectives when the database has no configured challenges', async () => {
    mocks.fetchChallenges.mockResolvedValue([]);

    render(
      <UBAChallengeHub
        ascendPoints={0}
        archetypeModulesCompleted={0}
        onClaimReward={vi.fn()}
      />,
    );

    expect(await screen.findByText('Dome Run Performance')).toBeTruthy();
    expect(screen.getByText('Archetype Training Specialist')).toBeTruthy();
    expect(screen.getByText('Node Supporter')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain('local beta objectives');
  });
});
