export function meritRatingForScore(score: number): string {
  if (score >= 75) return 'LEGEND';
  if (score >= 50) return 'ELITE';
  if (score >= 25) return 'ESTABLISHED';
  if (score > 0) return 'RISING';
  return 'UNRANKED';
}
