// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { HighlightClip } from '../../lib/highlightClips';
import AscenderProfileHud from './AscenderProfileHud';

const clip: HighlightClip = {
  id: 'slot-1',
  name: 'game-winner.mp4',
  url: 'https://example.com/game-winner.mp4',
  storagePath: 'highlightClips/player/slot-1/clip',
  size: 1024,
  contentType: 'video/mp4',
  uploadId: 'upload-1',
  status: 'ready',
};

function renderHud(overrides: Partial<React.ComponentProps<typeof AscenderProfileHud>> = {}) {
  const noop = vi.fn();
  render(
    <AscenderProfileHud
      playerName="Test Player"
      playerHandle="tester"
      profilePic={null}
      level={1}
      meritScore={0}
      ascendPoints={0}
      height={'6\'2"'}
      wingspan={'6\'5"'}
      archetype="Guard"
      homeNode="Centura"
      isEditing={false}
      isSaved={false}
      editName=""
      editPosition=""
      editHeight=""
      editWeight=""
      editWingspan=""
      editGender=""
      editArchetype=""
      editNode=""
      editPicPreview={null}
      onStartEditing={noop}
      onCancelEditing={noop}
      onSave={noop}
      onNameChange={noop}
      onPositionChange={noop}
      onHeightChange={noop}
      onWeightChange={noop}
      onWingspanChange={noop}
      onGenderChange={noop}
      onArchetypeChange={noop}
      onNodeChange={noop}
      onPhotoChange={noop}
      highlightClips={[clip]}
      clipsLoading={false}
      clipBusyId={clip.id}
      uploadProgress={42}
      clipError="The video transfer stopped. Check your connection and try again."
      onClipUpload={noop}
      onClipRemove={noop}
      {...overrides}
    />,
  );
}

describe('AscenderProfileHud highlight reel', () => {
  it('visibly announces upload progress and failure while preserving the current clip', () => {
    renderHud();

    expect(screen.getByRole('alert').textContent).toContain('Check your connection');
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('42');
    expect(screen.getByText('Uploading 42%')).toBeTruthy();
    expect(screen.getByText(clip.name)).toBeTruthy();
    expect((screen.getByRole('button', { name: `Remove ${clip.name}` }) as HTMLButtonElement).disabled).toBe(true);
  });
});