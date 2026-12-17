// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';

const mocks = vi.hoisted(() => ({
  useAuth: vi.fn(),
}));

vi.mock('@/contexts/AuthContext', () => ({ useAuth: mocks.useAuth }));

import OnboardingStep2 from './OnboardingStep2';

afterEach(cleanup);

function CurrentPath() {
  const location = useLocation();
  return <p data-testid="current-path">{location.pathname}</p>;
}

describe('protocol clearance onboarding', () => {
  it('requires an age from 14 through 25 and saves verified profile data before launch', async () => {
    const updateUser = vi.fn().mockResolvedValue(undefined);
    mocks.useAuth.mockReturnValue({
      user: {
        id: 'player-1',
        email: 'isabella@example.com',
        fullName: 'Isabella Hooper',
        username: 'isabellahooperz',
        role: 'ascender',
        gender: 'male',
      },
      loading: false,
      updateUser,
    });

    render(
      <MemoryRouter initialEntries={['/onboarding/step-2']}>
        <OnboardingStep2 />
        <CurrentPath />
      </MemoryRouter>,
    );

    const ageInput = screen.getByRole('spinbutton', { name: 'Age' });
    const buildButton = screen.getByRole('button', { name: 'Lock Build & View EXP' });

    expect(screen.getByRole('textbox', { name: 'UBA Handle' })).toHaveProperty('value', 'isabellahooperz');
    expect(buildButton).toHaveProperty('disabled', true);

    fireEvent.change(ageInput, { target: { value: '13' } });
    expect(screen.getByRole('alert').textContent).toContain('Age must be between 14 and 25');
    expect(buildButton).toHaveProperty('disabled', true);

    fireEvent.change(ageInput, { target: { value: '25' } });
    fireEvent.click(screen.getByRole('button', { name: 'open' }));
    expect(buildButton).toHaveProperty('disabled', false);
    fireEvent.click(buildButton);

    await waitFor(() => {
      expect(updateUser).toHaveBeenCalledWith(expect.objectContaining({
        age: 25,
        division: 'open',
        handle: 'isabellahooperz',
        username: 'isabellahooperz',
      }));
      expect(screen.getByRole('button', { name: 'Confirm & Launch Portal' })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Confirm & Launch Portal' }));
    await waitFor(() => {
      expect(updateUser).toHaveBeenLastCalledWith({
        age: 25,
        division: 'open',
        handle: 'isabellahooperz',
        username: 'isabellahooperz',
        eligibilityVerified: true,
      });
      expect(screen.getByTestId('current-path').textContent).toBe('/ascender-portal');
    });
  });

  it('keeps clearance fields available when an existing player resumes at EXP', () => {
    mocks.useAuth.mockReturnValue({
      user: {
        id: 'player-2',
        email: 'player@example.com',
        fullName: 'Player Two',
        username: 'player_two',
        role: 'ascender',
        gender: 'male',
        heightFeet: 6,
        heightInches: 3,
        weight: 195,
        archetype: '2-Way Perimeter Lock',
      },
      loading: false,
      updateUser: vi.fn().mockResolvedValue(undefined),
    });

    render(
      <MemoryRouter initialEntries={['/onboarding/step-2']}>
        <OnboardingStep2 />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'EXP' }).getAttribute('aria-current')).toBe('step');
    expect(screen.getByRole('spinbutton', { name: 'Age' })).toBeTruthy();
    expect(screen.getByRole('textbox', { name: 'UBA Handle' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Confirm & Launch Portal' })).toHaveProperty('disabled', true);
  });
});
