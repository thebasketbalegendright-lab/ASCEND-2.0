import { describe, expect, it } from 'vitest';
import { emailForSignIn, internalEmailForUsername } from './authIdentifier';

describe('authentication identifiers', () => {
  it('uses the same internal email for player registration and username sign-in', () => {
    const registeredEmail = internalEmailForUsername(' Court.Kai ', 'ascender');
    expect(registeredEmail).toBe('court.kai@players.uba.local');
    expect(emailForSignIn(' Court.Kai ', 'ascender')).toBe(registeredEmail);
  });

  it('uses the same internal email for fan registration and username sign-in', () => {
    const registeredEmail = internalEmailForUsername(' Hoop Vision! ', 'ascendite');
    expect(registeredEmail).toBe('hoopvision@fans.uba.local');
    expect(emailForSignIn(' Hoop Vision! ', 'ascendite')).toBe(registeredEmail);
  });

  it('preserves a saved email address', () => {
    expect(emailForSignIn(' player@example.com ', 'ascender')).toBe('player@example.com');
  });
});