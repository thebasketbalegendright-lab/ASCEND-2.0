import { describe, expect, it } from 'vitest';
import { meritRatingForScore } from './meritRating';

describe('merit rating tiers', () => {
  it('updates rating at score thresholds', () => {
    expect(meritRatingForScore(0)).toBe('UNRANKED');
    expect(meritRatingForScore(1)).toBe('RISING');
    expect(meritRatingForScore(25)).toBe('ESTABLISHED');
    expect(meritRatingForScore(50)).toBe('ELITE');
    expect(meritRatingForScore(75)).toBe('LEGEND');
  });
});
