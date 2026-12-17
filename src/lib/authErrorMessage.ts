const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/account-exists-with-different-credential': 'This email is already registered with a different sign-in method.',
  'auth/invalid-credential': 'The username/email or password is incorrect.',
  'auth/invalid-email': 'Enter a valid email address or username.',
  'auth/invalid-login-credentials': 'The username/email or password is incorrect.',
  'auth/network-request-failed': 'Unable to reach the sign-in service. Check your connection and try again.',
  'auth/operation-not-allowed': 'This sign-in method is currently unavailable. Try another method or contact support.',
  'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled before it finished.',
  'auth/too-many-requests': 'Too many sign-in attempts. Wait a few minutes and try again.',
  'auth/user-disabled': 'This account has been disabled. Contact support for help.',
  'auth/user-not-found': 'No account was found for that username or email.',
  'auth/wrong-password': 'The username/email or password is incorrect.',
  'auth/email-not-verified': 'Please verify your email address before signing in.',
  'auth/unverified-email': 'Please verify your email address before signing in.',
  'email_not_confirmed': 'Please verify your email address before signing in.',
  'user_not_found': 'No account was found for that username or email.',
  'invalid_credentials': 'The username/email or password is incorrect.',
  'functions/unavailable': 'The sign-in service is temporarily unavailable. Please try again.',
  'functions/internal': 'A temporary sign-in service error occurred. Please try again.',
};

function isErrorWithDetails(error: unknown): error is { code?: unknown; status?: unknown; message?: unknown } {
  return typeof error === 'object' && error !== null;
}

export function getAuthErrorMessage(error: unknown): string {
  if (!isErrorWithDetails(error)) return 'We could not sign you in. Please try again.';

  const code = typeof error.code === 'string' ? error.code : '';
  const message = typeof error.message === 'string' ? error.message.trim() : '';
  const normalizedMessage = message.toLowerCase();

  if (error.status === 0 || error.status === '0'
    || /failed to fetch|networkerror|network request failed|load failed|internal\s*\[0\]/i.test(message)) {
    return 'Unable to reach the sign-in service. Check your connection and try again.';
  }

  const knownMessage = AUTH_ERROR_MESSAGES[code];
  if (knownMessage) return knownMessage;

  if (/\b(internal|service unavailable)\b/.test(normalizedMessage)) {
    return 'A temporary sign-in service error occurred. Please try again.';
  }
  if (message && !/Firebase:\s*Error\s*\(auth\/[^)]+\)\.?/.test(message)) return message;
  return 'We could not sign you in. Please check your credentials and try again.';
}
