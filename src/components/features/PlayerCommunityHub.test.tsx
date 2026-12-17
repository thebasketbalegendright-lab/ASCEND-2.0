// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => {
  const channel = {
    on: vi.fn(),
    subscribe: vi.fn(),
    presenceState: vi.fn(() => ({})),
  };
  channel.on.mockImplementation(() => channel);
  channel.subscribe.mockImplementation((callback?: (status: string) => void) => {
    callback?.('SUBSCRIBED');
    return channel;
  });

  return {
    channel,
    supabase: {
      channel: vi.fn(() => channel),
      removeChannel: vi.fn(async () => undefined),
    },
    fetchActiveVoiceRooms: vi.fn(),
    createLiveVoiceRoom: vi.fn(),
    joinLiveVoiceRoom: vi.fn(),
    closeLiveVoiceRoom: vi.fn(),
    postCommunityMessage: vi.fn(),
  };
});

vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => ({})),
  onSnapshot: vi.fn(() => () => {}),
  orderBy: vi.fn(() => ({})),
  query: vi.fn(() => ({})),
}));

vi.mock('@/lib/firebase', () => ({
  auth: { currentUser: { uid: 'player-1', photoURL: null, getIdToken: vi.fn(async () => 'firebase-token') } },
  db: {},
}));

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'player-1', role: 'ascender', username: 'Court Player', fullName: 'Court Player', node: 'Centura Parc' } }),
}));

vi.mock('@/lib/protectedFunctions', () => ({
  postCommunityMessage: mocks.postCommunityMessage,
}));

vi.mock('@/lib/liveVoiceRooms', () => ({
  closeLiveVoiceRoom: mocks.closeLiveVoiceRoom,
  createLiveVoiceRoom: mocks.createLiveVoiceRoom,
  fetchActiveVoiceRooms: mocks.fetchActiveVoiceRooms,
  joinLiveVoiceRoom: mocks.joinLiveVoiceRoom,
}));

vi.mock('@/lib/supabase/client', () => ({
  getSupabaseBrowserClient: () => mocks.supabase,
}));

vi.mock('./CommunityVoiceRoomSession', () => ({
  CommunityVoiceRoomSession: () => null,
}));

import PlayerCommunityHub from './PlayerCommunityHub';

const activeRoom = {
  id: 'room-row-1',
  user_id: 'player-2',
  room_name: 'voice-room-1',
  title: 'Postgame Breakdown',
  topic: 'Centura Parc',
  host_name: 'Coach',
  host_avatar_url: null,
  is_live: true,
  created_at: '2026-11-18T12:00:00.000Z',
  last_heartbeat_at: '2026-11-18T12:00:00.000Z',
};

describe('Player community hub', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.fetchActiveVoiceRooms.mockResolvedValue([activeRoom]);
    mocks.channel.subscribe.mockImplementation((callback?: (status: string) => void) => {
      callback?.('SUBSCRIBED');
      return mocks.channel;
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('refreshes rooms once a minute while the Realtime subscription is unavailable', async () => {
    let subscriptionStatus: ((status: string, error?: Error) => void) | undefined;
    mocks.fetchActiveVoiceRooms
      .mockReset()
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([activeRoom]);
    mocks.channel.subscribe.mockImplementation((callback?: (status: string, error?: Error) => void) => {
      subscriptionStatus = callback;
      callback?.('SUBSCRIBED');
      return mocks.channel;
    });

    render(<PlayerCommunityHub supportUpdates={[]} />);
    await waitFor(() => expect(mocks.fetchActiveVoiceRooms).toHaveBeenCalledOnce());

    vi.useFakeTimers();
    act(() => subscriptionStatus?.('CHANNEL_ERROR', new Error('Realtime is offline')));
    expect(screen.getByRole('alert').textContent).toContain('refresh every minute');

    await act(async () => {
      vi.advanceTimersByTime(60_000);
      await Promise.resolve();
    });

    expect(mocks.fetchActiveVoiceRooms).toHaveBeenCalledTimes(2);
    expect(screen.getAllByText('Postgame Breakdown').length).toBeGreaterThan(0);
  });

  it('shows live voice in the strip and filters the unified feed', async () => {
    render(
      <PlayerCommunityHub
        supportUpdates={[
          { id: 'support-1', fanId: 'fan-1', playerId: 'player-1', playerName: 'Court Player', fanName: 'Fan One', points: 15, createdAt: '2026-11-18T12:00:00.000Z' },
        ]}
        onOpenSupport={vi.fn()}
      />,
    );

    expect((await screen.findAllByText('Postgame Breakdown')).length).toBe(2);
    expect(screen.getByText('Centura Parc run check')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Live Voice' }));
    expect(screen.getByText('Live room announcement')).toBeTruthy();
    expect(screen.queryByText('Centura Parc run check')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Posts' }));
    expect(screen.getByText('Centura Parc run check')).toBeTruthy();
    expect(screen.queryByText('Live room announcement')).toBeNull();
  });

  it('opens one composer with post and voice modes and links the support summary', async () => {
    const onOpenSupport = vi.fn();
    render(
      <PlayerCommunityHub
        supportUpdates={[
          { id: 'support-1', fanId: 'fan-1', playerId: 'player-1', playerName: 'Court Player', fanName: 'Fan One', points: 15, createdAt: '2026-11-18T12:00:00.000Z' },
          { id: 'support-2', fanId: 'fan-2', playerId: 'player-1', playerName: 'Court Player', fanName: 'Fan Two', points: 20, createdAt: '2026-11-18T13:00:00.000Z' },
        ]}
        onOpenSupport={onOpenSupport}
      />,
    );

    fireEvent.click(await screen.findByRole('button', { name: /Create/ }));
    const dialog = screen.getByRole('dialog', { name: 'Create something for the network' });
    expect(within(dialog).getByLabelText('Post title')).toBeTruthy();
    expect(within(dialog).getByLabelText('Court tag')).toBeTruthy();
    expect(within(dialog).getByLabelText('Post')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Publish Post' })).toBeTruthy();

    fireEvent.click(within(dialog).getByRole('tab', { name: 'Start a Live Voice Room' }));
    expect(within(dialog).getByLabelText('Room title')).toBeTruthy();
    expect(within(dialog).getByLabelText('Topic tag')).toBeTruthy();
    expect(within(dialog).getByRole('button', { name: 'Start Live Voice Room' })).toBeTruthy();

    const supportCard = screen.getByRole('button', { name: /Open support portal/ });
    expect(supportCard.textContent).toContain('Fan Boosts Received');
    expect(supportCard.textContent).toContain('2');
    expect(supportCard.textContent).toContain('+35');
    expect(supportCard.textContent).toContain('Unique Supporters');
    fireEvent.click(supportCard);
    await waitFor(() => expect(onOpenSupport).toHaveBeenCalledOnce());
  });
});
