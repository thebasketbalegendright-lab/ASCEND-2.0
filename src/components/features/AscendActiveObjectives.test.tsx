// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getProtectedSupabaseClient: vi.fn(),
}));

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'player-1' } }),
}));
vi.mock('@/lib/supabase/sessionBridge', () => ({
  getProtectedSupabaseClient: mocks.getProtectedSupabaseClient,
}));

import AscendActiveObjectives from './AscendActiveObjectives';

describe('AscendActiveObjectives', () => {
  beforeEach(() => {
    mocks.getProtectedSupabaseClient.mockRejectedValue(new Error('Supabase unavailable'));
  });
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('falls back to local active objectives without showing an error banner', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<AscendActiveObjectives />);
    await Promise.resolve();
    await Promise.resolve();

    expect(screen.getByText('Dome Run Performance')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('Local objectives');
    expect(screen.getByText('Training Specialist')).toBeTruthy();
    expect(screen.getByText('Node Supporter')).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(warn).toHaveBeenCalledWith(
      'Live Ascend objectives unavailable; using local objectives:',
      expect.any(Error),
    );
  });
});
