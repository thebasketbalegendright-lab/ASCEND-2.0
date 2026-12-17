// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { username: 'test-player', fullName: 'Test Player' } }),
}));

import AscendRankCard from './AscendRankCard';

describe('AscendRankCard', () => {
  afterEach(cleanup);

  it('renders shared AP and Merit values without loading objective data', () => {
    render(<AscendRankCard ascendPoints={300} meritScore={120} />);

    expect(screen.getByText('Bronze')).toBeTruthy();
    expect(screen.getByText('300 AP')).toBeTruthy();
    expect(screen.getByText('120')).toBeTruthy();
    expect(screen.queryByText('Active Objectives')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
