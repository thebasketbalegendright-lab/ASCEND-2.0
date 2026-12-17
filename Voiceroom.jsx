import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Users, Radio, Plus, X, Hand } from 'lucide-react';
import { LiveKitRoom, RoomAudioRenderer, useLocalParticipant } from '@livekit/components-react';
import { getLiveKitAccessToken } from './src/lib/liveVoiceRooms';

export default function VoiceRoomFeed() {
  const livekitUrl = import.meta.env.VITE_LIVEKIT_URL?.trim();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState(null);
  const [liveKitToken, setLiveKitToken] = useState(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hasRaisedHand, setHasRaisedHand] = useState(false);
  const [isJoiningRoom, setIsJoiningRoom] = useState(false);
  const [roomError, setRoomError] = useState('');

  // Mock list of active voice rooms in the community feed
  const [rooms, setRooms] = useState([
    {
      id: 'vr-1',
      title: 'South Florida Gym Runs & Next Run Locations 🏀',
      host: 'Jay_PointGuard',
      speakerCount: 4,
      listenerCount: 32,
      tier: 'Open Stage',
      isLive: true
    },
    {
      id: 'vr-2',
      title: 'Post-Game Telemetry Breakdown: Legend Tier Only',
      host: 'Ascend_Coach',
      speakerCount: 2,
      listenerCount: 18,
      tier: 'Gold+',
      isLive: true
    }
  ]);

  const handleJoinRoom = async (room) => {
    if (isJoiningRoom || activeRoom) return false;
    setIsJoiningRoom(true);
    setRoomError('');
    try {
      if (!livekitUrl) throw new Error('LiveKit URL is not configured.');
      const token = await getLiveKitAccessToken(room.id);
      setLiveKitToken(token);
      setActiveRoom(room);
      setIsMuted(true);
      return true;
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : 'Could not join the voice room.');
      return false;
    } finally {
      setIsJoiningRoom(false);
    }
  };

  const handleLeaveRoom = () => {
    setActiveRoom(null);
    setLiveKitToken(null);
    setIsMuted(true);
    setHasRaisedHand(false);
  };

  const handleCreateRoom = async (roomData) => {
    const newRoom = {
      id: `vr-${Date.now()}`,
      title: roomData.title,
      host: 'You',
      speakerCount: 1,
      listenerCount: 0,
      tier: roomData.tier,
      isLive: true
    };
    if (await handleJoinRoom(newRoom)) {
      setRooms([newRoom, ...rooms]);
      setIsModalOpen(false);
    }
  };

  return (
    <div className="w-full bg-[#060b0e] border border-cyan-900/40 rounded-2xl p-5 font-mono text-gray-100">
      
      {/* SECTION HEADER */}
      <div className="flex items-center justify-between mb-4 border-b border-cyan-950 pb-3">
        <div className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
          <h3 className="text-sm font-black tracking-widest text-white uppercase">
            COMMUNITY VOICE ROOMS
          </h3>
        </div>
        
        <button
          disabled={isJoiningRoom || Boolean(activeRoom)}
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 bg-cyan-950 border border-cyan-500/40 text-cyan-300 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-cyan-400 hover:text-black transition shadow-[0_0_10px_rgba(6,182,212,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>START VOICE ROOM</span>
        </button>
      </div>

      {/* ACTIVE ROOM OVERLAY (IF CURRENTLY IN A ROOM) */}
      {activeRoom && liveKitToken && livekitUrl && (
        <LiveKitRoom
          serverUrl={livekitUrl}
          token={liveKitToken}
          connect
          audio={false}
          video={false}
          onDisconnected={handleLeaveRoom}
          onError={(error) => setRoomError(error.message)}
        >
        <RoomAudioRenderer />
        <div className="mb-6 bg-[#0a141c] border border-cyan-400/50 rounded-xl p-4 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full uppercase">
                CONNECTED LIVE
              </span>
              <h4 className="text-sm font-bold text-white mt-1">{activeRoom.title}</h4>
            </div>
            <button 
              onClick={handleLeaveRoom}
              className="text-gray-400 hover:text-red-400 text-xs font-bold"
            >
              LEAVE
            </button>
          </div>

          {/* SPEAKERS GRID */}
          <div className="grid grid-cols-4 gap-3 my-4">
            {/* Host / User Avatar */}
            <div className="flex flex-col items-center">
              <div className="relative w-12 h-12 rounded-full bg-cyan-950 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                <span className="text-xs font-bold text-cyan-300">YOU</span>
                {!isMuted && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border border-black animate-ping" />
                )}
              </div>
              <span className="text-[10px] text-cyan-400 mt-1">Host</span>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="flex items-center justify-center gap-4 pt-3 border-t border-cyan-950">
            <LiveKitMicToggle isMuted={isMuted} setIsMuted={setIsMuted} onError={setRoomError} />

            <button 
              onClick={() => setHasRaisedHand(!hasRaisedHand)}
              className={`p-2.5 rounded-full border ${
                hasRaisedHand 
                  ? 'bg-yellow-950/80 border-yellow-400 text-yellow-300' 
                  : 'bg-gray-900 border-gray-700 text-gray-400'
              } transition`}
            >
              <Hand className="w-4 h-4" />
            </button>
          </div>
        </div>
        </LiveKitRoom>
      )}
      {roomError && <p role="alert" className="mb-4 text-xs text-red-400">{roomError}</p>}

      {/* FEED ROOM LIST */}
      <div className="space-y-3">
        {rooms.map((room) => (
          <div 
            key={room.id}
            className="flex items-center justify-between bg-[#0a1116] border border-cyan-950 hover:border-cyan-500/40 p-4 rounded-xl transition cursor-pointer"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <h4 className="text-xs font-bold text-white uppercase">{room.title}</h4>
              </div>
              <p className="text-[11px] text-gray-400 font-sans">
                Host: <span className="text-cyan-400 font-mono">{room.host}</span> • Stage: {room.tier}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[11px] text-gray-400">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                <span>{room.speakerCount + room.listenerCount}</span>
              </div>
              <button
                type="button"
                disabled={isJoiningRoom || Boolean(activeRoom)}
                onClick={() => void handleJoinRoom(room)}
                className="bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-[11px] px-3 py-1.5 rounded-lg hover:bg-cyan-400 hover:text-black transition disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isJoiningRoom ? 'CONNECTING' : activeRoom?.id === room.id ? 'CONNECTED' : 'JOIN'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE VOICE ROOM MODAL */}
      {isModalOpen && (
        <CreateVoiceRoomModal 
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateRoom}
          error={roomError}
          isJoining={isJoiningRoom}
        />
      )}
    </div>
  );
}

function LiveKitMicToggle({ isMuted, setIsMuted, onError }) {
  const { localParticipant } = useLocalParticipant();

  const toggleMicrophone = async () => {
    try {
      await localParticipant.setMicrophoneEnabled(isMuted);
      setIsMuted(!isMuted);
      onError('');
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Could not update microphone access.');
    }
  };

  return (
    <button
      type="button"
      onClick={() => void toggleMicrophone()}
      className={`p-2.5 rounded-full border ${
        isMuted
          ? 'bg-red-950/80 border-red-500 text-red-400'
          : 'bg-cyan-950/80 border-cyan-400 text-cyan-300'
      } transition`}
      aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
    >
      {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
    </button>
  );
}

// Modal Component
function CreateVoiceRoomModal({ onClose, onCreate, error, isJoining }) {
  const [title, setTitle] = useState('');
  const [tier, setTier] = useState('Open Stage');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({ title, tier });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-mono">
      <div className="relative w-full max-w-sm bg-[#0a1116] border border-cyan-500/40 rounded-2xl p-6 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-cyan-400">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-base font-black text-white uppercase mb-4">Start Community Voice Room</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-cyan-400 uppercase mb-1">Room Topic</label>
            <input 
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Debate: 5v5 Court Rules"
              className="w-full bg-black/60 border border-cyan-900 rounded-lg px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-cyan-400 uppercase mb-1">Speaker Requirement</label>
            <select 
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="w-full bg-black/60 border border-cyan-900 rounded-lg px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
            >
              <option value="Open Stage">Open Stage (Anyone)</option>
              <option value="Bronze+">Bronze Tier+</option>
              <option value="Gold+">Gold Tier+</option>
              <option value="Legend Only">Legend Only</option>
            </select>
          </div>

          {error && <p role="alert" className="text-xs text-red-400">{error}</p>}

          <button 
            type="submit"
            disabled={isJoining}
            className="w-full bg-cyan-950 border border-cyan-400 text-cyan-300 py-2.5 rounded-xl text-xs font-bold hover:bg-cyan-400 hover:text-black transition"
          >
            {isJoining ? 'CONNECTING...' : 'LAUNCH VOICE ROOM'}
          </button>
        </form>
      </div>
    </div>
  );
}