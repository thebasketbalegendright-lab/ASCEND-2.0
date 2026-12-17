// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  insert: vi.fn(),
  update: vi.fn(),
  getUserMedia: vi.fn(),
  connectToLiveKitRoom: vi.fn(),
  disconnectFromLiveKitRoom: vi.fn(),
  roomEventHandlers: new Map<string, () => void>(),
  remoteParticipants: new Map<string, { metadata: string }>(),
  order: [] as string[],
}));

vi.mock('livekit-client', () => ({
  LocalAudioTrack: class {
    constructor(readonly mediaStreamTrack: MediaStreamTrack) {}
  },
  LocalVideoTrack: class {
    constructor(readonly mediaStreamTrack: MediaStreamTrack) {}
  },
  RoomEvent: {
    ParticipantConnected: 'participantConnected',
    ParticipantDisconnected: 'participantDisconnected',
    Reconnected: 'reconnected',
    Disconnected: 'disconnected',
  },
}));

vi.mock('./firebase', () => ({
  auth: { currentUser: { uid: 'firebase-player-1' } },
}));

vi.mock('./supabase/client', () => ({
  getSupabaseBrowserClient: () => ({
    from: () => ({
      insert: mocks.insert,
      update: (values: unknown) => ({
        eq: (column: string, value: string) => mocks.update(values, column, value),
      }),
    }),
  }),
}));

vi.mock('./livekit', () => ({
  connectToLiveKitRoom: mocks.connectToLiveKitRoom,
  disconnectFromLiveKitRoom: mocks.disconnectFromLiveKitRoom,
}));

import {
  getLiveBroadcastState,
  startLiveBroadcast,
  stopLiveBroadcast,
  subscribeToLiveBroadcast,
} from './liveBroadcast';

let originalMediaDevices: PropertyDescriptor | undefined;

describe('live broadcast startup', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.order.length = 0;
    mocks.roomEventHandlers.clear();
    mocks.remoteParticipants.clear();
    originalMediaDevices = Object.getOwnPropertyDescriptor(navigator, 'mediaDevices');
    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: { getUserMedia: mocks.getUserMedia },
    });

    const track = { kind: 'video', stop: vi.fn() };
    const stream = { getTracks: () => [track] } as unknown as MediaStream;
    mocks.insert.mockImplementation(async () => {
      mocks.order.push('insert');
      return { error: null };
    });
    mocks.update.mockResolvedValue({ error: null });
    mocks.getUserMedia.mockImplementation(async () => {
      mocks.order.push('media');
      return stream;
    });
    mocks.connectToLiveKitRoom.mockImplementation(async () => {
      mocks.order.push('connect');
      throw new Error('LiveKit is offline.');
    });
    mocks.disconnectFromLiveKitRoom.mockResolvedValue(undefined);
  });

  afterEach(async () => {
    if (getLiveBroadcastState().isLive) await stopLiveBroadcast();
    if (originalMediaDevices) {
      Object.defineProperty(navigator, 'mediaDevices', originalMediaDevices);
    } else {
      delete (navigator as Navigator & { mediaDevices?: MediaDevices }).mediaDevices;
    }
    vi.restoreAllMocks();
  });

  it('inserts presence before LiveKit and keeps the local preview live when LiveKit is offline', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(startLiveBroadcast('  Test Run  ', 'vertical')).resolves.toBeUndefined();

    const [payload] = mocks.insert.mock.calls[0] as [Record<string, unknown>];
    expect(payload).toMatchObject({
      user_id: 'firebase-player-1',
      title: 'Test Run',
      is_live: true,
    });
    expect(payload.room_name).toMatch(/^room-\d+$/);
    expect(mocks.order).toEqual(['insert', 'media', 'connect']);
    expect(getLiveBroadcastState()).toMatchObject({
      isLive: true,
      isStarting: false,
      title: 'Test Run',
      orientation: 'vertical',
    });
    expect(getLiveBroadcastState().stream).not.toBeNull();
    expect(consoleError).toHaveBeenCalledWith(
      'LiveKit is unavailable; continuing with local broadcast preview:',
      expect.objectContaining({ message: 'LiveKit is offline.' }),
    );

    await stopLiveBroadcast();
    consoleError.mockRestore();
  });

  it('tracks unique LiveKit viewers, reconciles after reconnect, and clears on disconnect', async () => {
    const observedViewerCounts: number[] = [];
    const unsubscribe = subscribeToLiveBroadcast((broadcast) => {
      observedViewerCounts.push(broadcast.viewerCount);
    });
    const viewerTrack = { kind: 'video', stop: vi.fn() };
    const sourceTrack = { kind: 'video', stop: vi.fn(), clone: () => viewerTrack };
    const stream = { getTracks: () => [sourceTrack] } as unknown as MediaStream;
    const connectedRoom = {
      localParticipant: { publishTrack: vi.fn().mockResolvedValue(undefined) },
      remoteParticipants: mocks.remoteParticipants,
      on: vi.fn((event: string, handler: () => void) => {
        mocks.roomEventHandlers.set(event, handler);
      }),
    };
    mocks.getUserMedia.mockResolvedValue(stream);
    mocks.connectToLiveKitRoom.mockResolvedValue(connectedRoom);
    mocks.remoteParticipants.set('viewer-1', { metadata: '{"role":"viewer"}' });
    mocks.remoteParticipants.set('host-copy', { metadata: '{"role":"broadcaster"}' });

    await startLiveBroadcast('Viewer count test', 'horizontal');
    expect(getLiveBroadcastState().viewerCount).toBe(1);

    mocks.remoteParticipants.set('viewer-2', { metadata: '{"role":"viewer"}' });
    mocks.roomEventHandlers.get('participantConnected')?.();
    expect(getLiveBroadcastState().viewerCount).toBe(2);

    mocks.remoteParticipants.delete('viewer-1');
    mocks.roomEventHandlers.get('participantDisconnected')?.();
    expect(getLiveBroadcastState().viewerCount).toBe(1);

    mocks.remoteParticipants.set('viewer-1', { metadata: '{"role":"viewer"}' });
    mocks.remoteParticipants.set('viewer-3', { metadata: '{"role":"viewer"}' });
    mocks.roomEventHandlers.get('reconnected')?.();
    expect(getLiveBroadcastState().viewerCount).toBe(3);
    expect(observedViewerCounts).toContain(3);

    mocks.roomEventHandlers.get('disconnected')?.();
    expect(getLiveBroadcastState().viewerCount).toBe(0);
    await stopLiveBroadcast();
    expect(getLiveBroadcastState().viewerCount).toBe(0);
    unsubscribe();
  });

  it('does not request camera access if Supabase presence cannot be inserted', async () => {
    const supabaseError = { message: 'permission denied' };
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.insert.mockResolvedValue({ error: supabaseError });

    await expect(startLiveBroadcast('', 'horizontal')).rejects.toThrow('permission denied');
    expect(consoleError).toHaveBeenCalledWith('Could not update Supabase active broadcast:', supabaseError);
    expect(mocks.getUserMedia).not.toHaveBeenCalled();
    expect(mocks.connectToLiveKitRoom).not.toHaveBeenCalled();
    expect(getLiveBroadcastState().isLive).toBe(false);
  });
});
