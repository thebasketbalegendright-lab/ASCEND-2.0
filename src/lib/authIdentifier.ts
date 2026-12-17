import type { UserRole } from '@/contexts/AuthContext';

export function usernameSlug(username: string): string {
  return username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
}

export function internalEmailForUsername(username: string, role: UserRole): string {
  const slug = usernameSlug(username);
  if (!slug) throw new Error('Username must include at least one letter or number.');
  const domain = role === 'ascender' ? 'players.uba.local' : 'fans.uba.local';
  return `${slug}@${domain}`;
}

export function emailForSignIn(identifier: string, role: UserRole): string {
  const normalized = identifier.trim();
  if (normalized.includes('@')) return normalized;
  return internalEmailForUsername(normalized, role);
}