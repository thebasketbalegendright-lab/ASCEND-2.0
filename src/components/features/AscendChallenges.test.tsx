// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('./UBAChallengeHub', () => ({
  UBAChallengeHub: () => <div>AP Daily &amp; Weekly Objectives</div>,
}));
vi.mock('./AscendActiveObjectives', () => ({
  default: () => <div>Road to Legend Active Objectives</div>,
}));

import AscendChallenges, { type PlayerArchetype } from './AscendChallenges';

const archetype: PlayerArchetype = '2-Way Perimeter Lockdown';
const trainingModules = [{ name: 'Point-of-Attack Mirror Slides', ap: 15 }];

function renderChallenges(options: {
  claimedMeritRewards?: string[];
  onClaimMeritReward?: (rewardId: string, optimisticPoints: number, currentMeritScore: number) => Promise<{
    meritScore: number;
    meritRating: string;
    claimedMeritRewards: string[];
    alreadyClaimed: boolean;
    leaderboardSyncPending: boolean;
  }>;
} = {}) {
  return render(
    <AscendChallenges
      ascendPoints={25}
      meritScore={48}
      meritRating="Rising"
      claimedMeritRewards={options.claimedMeritRewards || []}
      archetypes={[archetype]}
      playerArchetype={archetype}
      trainingModules={trainingModules}
      completedModules={0}
      onArchetypeChange={vi.fn()}
      onCompleteTrainingModule={vi.fn()}
      onClaimObjectiveReward={vi.fn()}
      onClaimMeritReward={options.onClaimMeritReward || vi.fn().mockResolvedValue({
        meritScore: 53,
        meritRating: 'ESTABLISHED',
        claimedMeritRewards: ['merit_training_point_of_attack_mirror_slides'],
        alreadyClaimed: false,
        leaderboardSyncPending: false,
      })}
    />,
  );
}

describe('Ascend challenge tabs', () => {
  afterEach(cleanup);

  it('keeps AP card, drills, and objectives separate from Merit content', () => {
    renderChallenges();

    expect(screen.getByText('Current Ascend Points')).toBeTruthy();
    expect(screen.getByText('Your Archetype')).toBeTruthy();
    expect(screen.getByText('+15 AP')).toBeTruthy();
    expect(screen.getByText('AP Daily & Weekly Objectives')).toBeTruthy();
    expect(screen.getByText('Road to Legend Active Objectives')).toBeTruthy();
    expect(screen.queryByRole('region', { name: 'Current Merit Score' })).toBeNull();
    expect(screen.queryByText('Sportsmanship & Endorsements')).toBeNull();
  });

  it('shows profile Merit score and Merit objectives only after selecting Merit', () => {
    renderChallenges();
    fireEvent.click(screen.getByRole('tab', { name: 'MERIT' }));

    expect(screen.getByRole('region', { name: 'Current Merit Score' })).toBeTruthy();
    expect(screen.getByTestId('merit-score').textContent).toBe('48');
    expect(screen.getByText('Rising')).toBeTruthy();
    expect(screen.getByText('Sportsmanship & Endorsements')).toBeTruthy();
    expect(screen.getByText('Community Court Check-In')).toBeTruthy();
    expect(screen.getByText('Verified Game Completion')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'CLAIM (+5 MERIT)' })).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'CLAIM (+10 MERIT)' })).toBeTruthy();
    expect(screen.queryByText('Current Ascend Points')).toBeNull();
    expect(screen.queryByText('AP Daily & Weekly Objectives')).toBeNull();
    expect(screen.queryByText('+15 AP')).toBeNull();
  });

  it('claims Merit training and objective rewards and disables claimed rewards', async () => {
    const onClaimMeritReward = vi.fn().mockResolvedValue({
      meritScore: 53,
      meritRating: 'ESTABLISHED',
      claimedMeritRewards: ['merit_training_point_of_attack_mirror_slides'],
      alreadyClaimed: false,
      leaderboardSyncPending: false,
    });
    const view = renderChallenges({ onClaimMeritReward });
    fireEvent.click(screen.getByRole('tab', { name: 'MERIT' }));
    fireEvent.click(screen.getAllByRole('button', { name: 'CLAIM (+5 MERIT)' })[0]);

    await waitFor(() => {
      expect(onClaimMeritReward).toHaveBeenCalledWith(
        'merit_training_point_of_attack_mirror_slides',
        5,
        48,
      );
    });

    view.rerender(
      <AscendChallenges
        ascendPoints={25}
        meritScore={53}
        meritRating="ESTABLISHED"
        claimedMeritRewards={['merit_training_point_of_attack_mirror_slides']}
        archetypes={[archetype]}
        playerArchetype={archetype}
        trainingModules={trainingModules}
        completedModules={0}
        onArchetypeChange={vi.fn()}
        onCompleteTrainingModule={vi.fn()}
        onClaimObjectiveReward={vi.fn()}
        onClaimMeritReward={onClaimMeritReward}
      />,
    );
    expect(screen.getByRole('button', { name: 'CLAIMED' }).getAttribute('disabled')).not.toBeNull();
  });

  it('uses a safe rating fallback when no profile rating is available', () => {
    render(
      <AscendChallenges
        ascendPoints={0}
        meritScore={0}
        meritRating=""
        claimedMeritRewards={[]}
        archetypes={[archetype]}
        playerArchetype={archetype}
        trainingModules={trainingModules}
        completedModules={0}
        onArchetypeChange={vi.fn()}
        onCompleteTrainingModule={vi.fn()}
        onClaimObjectiveReward={vi.fn()}
        onClaimMeritReward={vi.fn().mockResolvedValue({
          meritScore: 5,
          meritRating: 'RISING',
          claimedMeritRewards: [],
          alreadyClaimed: false,
          leaderboardSyncPending: false,
        })}
      />,
    );
    fireEvent.click(screen.getByRole('tab', { name: 'MERIT' }));

    expect(screen.getByText('UNRANKED')).toBeTruthy();
  });
});
