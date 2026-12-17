import React, { useState, useRef } from 'react';
import { Room, createLocalTracks } from 'livekit-client';
import { Radio, Mic, MicOff, Square } from 'lucide-react';

export default function StreamPublisher({ roomToken = '', livekitUrl = '' }) {
  const [isPublishing, setIsPublishing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);
  const roomRef = useRef(null);

  const startBroadcast = async () => {
    try {
      const tracks = await createLocalTracks({
        audio: true,
        video: {
          facingMode: 'user',
          resolution: { width: 1280, height: 720 }
        }
      });

      const videoTrack = tracks.find((t) => t.kind === 'video');
      if (videoTrack && videoRef.current) {
        videoTrack.attach(videoRef.current);
      }

      const room = new Room();
      roomRef.current = room;
      await room.connect(livekitUrl, roomToken);

      for (const track of tracks) {
        await room.localParticipant.publishTrack(track);
      }

      setIsPublishing(true);
    } catch (error) {
      console.error('Failed to initialize stream:', error);
      alert('Camera access denied or browser block. Ensure you are on HTTPS!');
    }
  };

  const stopBroadcast = () => {
    if (roomRef.current) {
      roomRef.current.disconnect();
    }
    setIsPublishing(false);
  };

  return (
    <div className="relative w-full h-[400px] bg-[#04080b] rounded-2xl overflow-hidden border border-cyan-500/30 font-mono shadow-[0_0_25px_rgba(6,182,212,0.15)]">
      {/* Video Preview Frame */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />

      {/* Cyberpunk HUD Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-2 bg-black/70 border border-cyan-900/80 px-3 py-1 rounded-full backdrop-blur-md">
          <Radio className={`w-3.5 h-3.5 ${isPublishing ? 'text-cyan-400 animate-pulse' : 'text-gray-500'}`} />
          <span className="text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
            {isPublishing ? 'SIGNAL LIVE' : 'NODE OFFLINE'}
          </span>
        </div>
      </div>

      {/* Action Controls Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10">
        {!isPublishing ? (
          <button
            type="button"
            onClick={startBroadcast}
            className="w-full bg-cyan-950/90 border border-cyan-400 text-cyan-300 py-3 rounded-xl font-bold tracking-wider hover:bg-cyan-400 hover:text-black transition shadow-[0_0_20px_rgba(6,182,212,0.3)]"
          >
            INITIALIZE CAMERA & GO LIVE
          </button>
        ) : (
          <div className="w-full flex items-center justify-between bg-black/80 border border-cyan-900/60 p-2 rounded-xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className={`p-2.5 rounded-lg border transition ${
                isMuted
                  ? 'bg-cyan-950/40 border-cyan-900 text-cyan-700'
                  : 'bg-cyan-950 border-cyan-400 text-cyan-300'
              }`}
            >
              {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={stopBroadcast}
              className="flex items-center gap-2 bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 px-4 py-2 rounded-lg text-xs font-bold hover:bg-cyan-900 hover:border-cyan-400 transition"
            >
              <Square className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
              <span>TERMINATE RUN</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}