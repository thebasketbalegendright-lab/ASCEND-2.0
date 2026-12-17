import React, { useRef, useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, onSnapshot, updateDoc, increment } from 'firebase/firestore';
import { Radio, Zap, Flame, ShieldAlert } from 'lucide-react';
import { useStreamPresence } from './supabase/functions/livekit-voice-room/useStreamPresence';
import { ViewerList } from './supabase/functions/livekit-voice-room/ViewerListModal';

export const AscendicastBroadcaster = ({ streamId = "centura_dome_live_01", userId = "hooper_123" }) => {
  const localVideoRef = useRef(null);
  const [isLive, setIsLive] = useState(false);
  const [mediaStream, setMediaStream] = useState(null);
  const [recentBoost, setRecentBoost] = useState(null);
  const [streamStats, setStreamStats] = useState({ viewers: 0, totalMerit: 0 });
  const [showViewerList, setShowViewerList] = useState(false);
  const { viewerCount, viewers } = useStreamPresence({ streamId, isHost: true });

  // 1. Initialize Browser Camera & Mic
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
        audio: true
      });
      setMediaStream(stream);
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("[ASCENDICAST ERROR] Camera access denied or unavailable:", err);
    }
  };

  // Stop camera tracks cleanly
  const stopCamera = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      setMediaStream(null);
    }
    setIsLive(false);
  };

  // 2. Real-Time Firebase Listener for Live Merit Boosts & Viewers
  useEffect(() => {
    if (!isLive) return;

    const streamRef = doc(db, "active_streams", streamId);
    const unsubscribe = onSnapshot(streamRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setStreamStats({ viewers: data.viewers || 0, totalMerit: data.totalMerit || 0 });

        // Trigger on-screen visual overlay if a new boost event drops
        if (data.latestBoost && data.latestBoost.timestamp !== recentBoost?.timestamp) {
          setRecentBoost(data.latestBoost);
          setTimeout(() => setRecentBoost(null), 3000); // Overlay disappears after 3 seconds
        }
      }
    });

    return () => unsubscribe();
  }, [isLive, streamId]);

  // 3. Toggle Go Live State
  const toggleBroadcast = () => {
    if (isLive) {
      stopCamera();
    } else {
      startCamera();
      setIsLive(true);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl font-sans">
      
      {/* Stream Camera Viewport */}
      <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />

        {/* Non-Active Placeholder */}
        {!mediaStream && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 text-slate-500 space-y-3">
            <Radio className="w-12 h-12 stroke-1 animate-pulse" />
            <p className="text-xs font-mono tracking-widest uppercase">Ascendicast Node Standby</p>
          </div>
        )}

        {/* Live HUD Header Overlay */}
        {isLive && (
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
            <div className="flex items-center space-x-2 bg-red-500/20 border border-red-500/40 backdrop-blur-md px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
              <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">LIVE 2.0</span>
            </div>

            <div className="relative flex items-center space-x-3 bg-slate-900/80 border border-slate-700/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono">
              <button
                type="button"
                onClick={() => setShowViewerList((open) => !open)}
                aria-expanded={showViewerList}
                aria-label={`Toggle viewer list, ${viewerCount} viewers`}
                className="pointer-events-auto text-slate-400 hover:text-cyan-300"
              >
                VIEWERS: <strong className="text-cyan-300">{viewerCount}</strong>
              </button>
              <span className="text-slate-600">|</span>
              <span className="text-amber-400 font-bold">+{streamStats.totalMerit} MERIT</span>
              {showViewerList && (
                <div className="absolute right-0 top-full mt-2">
                  <ViewerList viewers={viewers} onClose={() => setShowViewerList(false)} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* REAL-TIME MERIT BOOST POPUP OVERLAY */}
        {recentBoost && (
          <div className="absolute inset-x-0 bottom-12 flex justify-center pointer-events-none z-20 animate-bounce">
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-6 py-2.5 rounded-full font-black text-sm tracking-wider uppercase flex items-center space-x-2 shadow-lg shadow-amber-500/30 border border-amber-300">
              <Flame className="w-5 h-5 fill-slate-950" />
              <span>{recentBoost.supporterName} BOOSTED +{recentBoost.amount} MERIT!</span>
            </div>
          </div>
        )}
      </div>

      {/* Broadcaster Dashboard Controls */}
      <div className="p-5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">Ascendicast Court Node</h3>
          <p className="text-xs text-slate-400 font-mono">ID: {streamId}</p>
        </div>

        <button
          onClick={toggleBroadcast}
          className={`px-6 py-3 rounded-xl font-mono font-black text-xs tracking-wider uppercase transition-all shadow-lg flex items-center space-x-2 ${
            isLive
              ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/40'
              : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>{isLive ? "[ END BROADCAST ]" : "[ GO LIVE NOW ]"}</span>
        </button>
      </div>
    </div>
  );
};