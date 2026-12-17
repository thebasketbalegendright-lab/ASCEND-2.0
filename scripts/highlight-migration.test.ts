import { describe, expect, it } from 'vitest';
import { classifyHighlights, isCanonicalStoragePath } from './highlight-migration.mjs';

const valid = {
  name: 'clip.mp4',
  storagePath: 'highlightClips/player/legacy.mp4',
  size: 100,
  contentType: 'video/mp4',
  objectExists: true,
  createdAtMillis: 1,
};

describe('highlight migration inventory', () => {
  it('distinguishes canonical objects from every legacy or malformed path', () => {
    expect(isCanonicalStoragePath('highlightClips/player/slot-1/clip')).toBe(true);
    expect(isCanonicalStoragePath('highlightClips/player/legacy.mp4')).toBe(false);
    expect(isCanonicalStoragePath('highlightClips/player/slot-4/clip')).toBe(false);
    expect(isCanonicalStoragePath('highlightClips/player/slot-1/other.mp4')).toBe(false);
  });

  it('assigns legacy records to unoccupied canonical slots in age order', () => {
    const result = classifyHighlights([
      { ...valid, ownerId: 'player', id: 'slot-2', documentPath: 'users/player/highlightClips/slot-2' },
      { ...valid, ownerId: 'player', id: 'newer', documentPath: 'users/player/highlightClips/newer', createdAtMillis: 2 },
      { ...valid, ownerId: 'player', id: 'older', documentPath: 'users/player/highlightClips/older' },
    ]);
    expect(result.migrations.map(({ id, slotId }) => [id, slotId])).toEqual([
      ['older', 'slot-1'],
      ['newer', 'slot-3'],
    ]);
  });

  it('reports extra and invalid clips instead of deleting them', () => {
    const records = ['a', 'b', 'c', 'd', 'e'].map((id) => ({
      ...valid,
      ownerId: 'player',
      id,
      documentPath: `users/player/highlightClips/${id}`,
    }));
    records[0].size = 0;
    const result = classifyHighlights(records);
    expect(result.migrations).toHaveLength(3);
    expect(result.manualReview).toEqual([
      expect.objectContaining({ documentPath: 'users/player/highlightClips/a', reasons: ['invalid size'] }),
      expect.objectContaining({
        documentPath: 'users/player/highlightClips/e',
        reasons: ['more than three clips would remain for this player'],
      }),
    ]);
  });
});