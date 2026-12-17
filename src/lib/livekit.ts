import { Room } from 'livekit-client';
import { getLiveKitAccessToken } from './liveVoiceRooms';

const liveKitUrl = import.meta.env.VITE_LIVEKIT_URL?.trim();

export async function connectToLiveKitRoom(roomName: string, accessToken?: string): Promise<Room> {
  if (!liveKitUrl) {
    throw new Error('LiveKit URL is not configured.');
  }
  const liveKitAccessToken = accessToken || await getLiveKitAccessToken(roomName);

  const room = new Room({
    adaptiveStream: true,
    dynacast: true,
  });

  try {
    await room.connect(liveKitUrl, liveKitAccessToken);
    return room;
  } catch (error) {
    await room.disconnect();
    throw error instanceof Error ? error : new Error('LiveKit connection failed.');
  }
}

export async function disconnectFromLiveKitRoom(room: Room | null): Promise<void> {
  if (room) {
    await room.disconnect();
  }
}