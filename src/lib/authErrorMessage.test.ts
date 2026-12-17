import { describe, expect, it } from 'vitest';
import { getAuthErrorMessage } from './authErrorMessage';

describe('getAuthErrorMessage', () => {
  it('explains invalid credentials without exposing Firebase internals', () => {
    expect(getAuthErrorMessage({
      code: 'auth/invalid-credential',
      message: 'Firebase: Error (auth/invalid-credential).',
    })).toBe('The username/email or password is incorrect.');
  });

  it('provides actionable messages for rate limits and cancelled Google sign-in', () => {
    expect(getAuthErrorMessage({ code: 'auth/too-many-requests' })).toContain('Wait a few minutes');
    expect(getAuthErrorMessage({ code: 'auth/popup-closed-by-user' })).toContain('cancelled');
  });

  it('explains unconfirmed accounts, missing users, and unreachable services', () => {
    expect(getAuthErrorMessage({ code: 'email_not_confirmed' })).toContain('verify your email');
    expect(getAuthErrorMessage({ code: 'auth/unverified-email' })).toContain('verify your email');
    expect(getAuthErrorMessage({ code: 'auth/user-not-found' })).toContain('No account was found');
    expect(getAuthErrorMessage({ status: 0, message: 'internal [0]' })).toContain('Unable to reach');
    expect(getAuthErrorMessage({ code: 'functions/internal', message: 'internal [0]' }))
      .toContain('Unable to reach');
  });

  it('shows useful non-Firebase errors and falls back for unknown Firebase auth errors', () => {
    expect(getAuthErrorMessage(new Error('Missing or insufficient permissions.')))
      .toBe('Missing or insufficient permissions.');
    expect(getAuthErrorMessage({ message: 'Firebase: Error (auth/some-new-code).' }))
      .toContain('check your credentials');
  });
});
