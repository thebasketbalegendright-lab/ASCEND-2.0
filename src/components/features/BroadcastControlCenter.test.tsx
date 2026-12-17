// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getLiveBroadcastErrorMessage: vi.fn(),
  getLiveBroadcastState: vi.fn(),
  setLiveBroadcastOrientation: vi.fn(),
  startLiveBroadcast: vi.fn(),
  stopLiveBroadcast: vi.fn(),
  subscribeToLiveBroadcast: vi.fn(),
}));

vi.mock('@/lib/liveBroadcast', () => ({
  getLiveBroadcastErrorMessage: mocks.getLiveBroadcastErrorMessage,
  getLiveBroadcastState: mocks.getLiveBroadcastState,
  setLiveBroadcastOrientation: mocks.setLiveBroadcastOrientation,
  startLiveBroadcast: mocks.startLiveBroadcast,
  stopLiveBroadcast: mocks.stopLiveBroadcast,
  subscribeToLiveBroadcast: mocks.subscribeToLiveBroadcast,
}));

import { BroadcastControlCenter } from './BroadcastControlCenter';

describe('Broadcast control center', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    const state = {
      isLive: true,
      isStarting: false,
      title: 'Centura Live',
      orientation: 'horizontal',
      stream: null,
      viewerCount: 3,
    };
    mocks.getLiveBroadcastState.mockReturnValue(state);
    mocks.subscribeToLiveBroadcast.mockImplementation((listener) => {
      listener(state);
      return () => undefined;
    });
  });

  afterEach(cleanup);

  it('displays the current LiveKit viewer count beside the live indicator', () => {
    render(<BroadcastControlCenter onBackToCommunity={vi.fn()} />);

    expect(screen.getByText('Live')).toBeTruthy();
    expect(screen.getByLabelText('3 viewers').textContent).toContain('3');
  });

  it('shows the ended overlay after the host ends the stream', async () => {
    const onBackToCommunity = vi.fn();
    mocks.stopLiveBroadcast.mockResolvedValue(undefined);
    render(<BroadcastControlCenter onBackToCommunity={onBackToCommunity} />);

    fireEvent.click(screen.getByRole('button', { name: 'End Broadcast' }));

    expect(await screen.findByText('Live stream ended')).toBeTruthy();
    expect(screen.getByText('Thanks for watching.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Back to Community' }));
    await waitFor(() => expect(onBackToCommunity).toHaveBeenCalledOnce());
  });
});
