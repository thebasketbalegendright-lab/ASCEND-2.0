// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  maybeSingle: vi.fn(),
  channel: {
    on: vi.fn(),
    subscribe: vi.fn(),
  },
  removeChannel: vi.fn(),
  connectToLiveKitRoom: vi.fn(),
  roomHandlers: new Map<string, () => void>(),
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(() => ({})),
  onSnapshot: vi.fn((_reference, callback) => {
    callback({
      data: () => ({
        fanObjectiveProgress: {},
        fanObjectiveClaims: [],
      }),
    });
    return () => undefined;
  }),
}));

vi.mock('@/lib/firebase', () => ({ db: {} }));

vi.mock('@/lib/supabase/client', () => ({
  getSupabaseBrowserClient: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          order: () => ({
            limit: () => ({
              maybeSingle: mocks.maybeSingle,
            }),
          }),
        }),
      }),
    }),
    channel: () => mocks.channel,
    removeChannel: mocks.removeChannel,
  }),
}));

vi.mock('@/lib/livekit', () => ({
  connectToLiveKitRoom: mocks.connectToLiveKitRoom,
}));

vi.mock('livekit-client', () => ({
  Room: class {},
  RoomEvent: {
    TrackSubscribed: 'trackSubscribed',
    TrackUnsubscribed: 'trackUnsubscribed',
    Disconnected: 'disconnected',
  },
  Track: { Kind: { Video: 'video' } },
}));

vi.mock('@/lib/fanPoints', () => ({
  claimFanObjectiveReward: vi.fn(),
  getFanObjectivePeriodKey: vi.fn(() => '2026-12-17'),
  recordFanBroadcastWatched: vi.fn(),
  recordFanObjectiveProgress: vi.fn(),
}));

import { FanProfileObjectives } from './FanProfileObjectives';

describe('FanProfileObjectives live stream', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.roomHandlers.clear();
    mocks.channel.on.mockImplementation(() => mocks.channel);
    mocks.channel.subscribe.mockImplementation(() => mocks.channel);
    mocks.maybeSingle.mockResolvedValue({ data: { is_live: true }, error: null });
    mocks.connectToLiveKitRoom.mockResolvedValue({
      on: vi.fn((event: string, handler: () => void) => {
        mocks.roomHandlers.set(event, handler);
      }),
      remoteParticipants: new Map(),
      disconnect: vi.fn(),
    });
  });

  afterEach(cleanup);

  it('shows the ended overlay when the LiveKit room disconnects', async () => {
    const onBackToCommunity = vi.fn();
    render(
      <FanProfileObjectives
        userId="fan-1"
        fanPoints={0}
        onBackToCommunity={onBackToCommunity}
      />,
    );

    fireEvent.click(await screen.findByRole('button', { name: 'Join Broadcast' }));
    await waitFor(() => expect(mocks.connectToLiveKitRoom).toHaveBeenCalledOnce());

    act(() => mocks.roomHandlers.get('disconnected')?.());

    expect(await screen.findByText('Live stream ended')).toBeTruthy();
    expect(screen.getByText('Thanks for watching.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Back to Community' }));
    await waitFor(() => expect(onBackToCommunity).toHaveBeenCalledOnce());
  });
});
