import React, { useState } from 'react';
import { MapPin, CheckCircle } from 'lucide-react';

export const RegisterProfile = () => {
  const [selectedEvent, setSelectedEvent] = useState('centura-showcase');
  const [playerHandle, setPlayerHandle] = useState('');
  const [registered, setRegistered] = useState(false);
  const selectedEventName = selectedEvent === 'centura-showcase'
    ? '3v3 CENTURA-PARC SHOWCASE'
    : 'PINE TRAILS PERIMETER LOCK TRIALS';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerHandle.trim()) {
      setRegistered(true);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-6 text-white font-mono bg-slate-950/80 rounded-xl border border-[#00ffcc]/20 backdrop-blur-md">
      
      {/* Header */}
      <div className="border-b border-[#00ffcc]/20 pb-4 text-center">
        <span className="text-xs text-[#00ffcc] tracking-widest uppercase">// ARENA REGISTRATION</span>
        <h2 className="text-2xl font-black text-white tracking-wide mt-1 uppercase">
          LOCK IN UR EVENT SLOT
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Register for upcoming open node runs, showcase tournaments, and network trials.
        </p>
      </div>

      {!registered ? (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Select Event */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-[#00ffcc] tracking-wider uppercase block">
              SELECT UPCOMING EVENT
            </label>
            <div className="grid grid-cols-1 gap-3">
              <button
                type="button"
                onClick={() => setSelectedEvent('centura-showcase')}
                aria-pressed={selectedEvent === 'centura-showcase'}
                className={`w-full cursor-pointer p-4 rounded-lg border text-left transition-all ${
                  selectedEvent === 'centura-showcase'
                    ? 'bg-slate-900/80 border-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.1)]'
                    : 'bg-slate-900/40 border-slate-800'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-white block">3v3 CENTURA-PARC SHOWCASE</span>
                    <span className="text-[10px] text-slate-400 flex items-center space-x-1 mt-1">
                      <MapPin className="w-3 h-3 text-[#00ffcc]" />
                      <span>Centura Parc Node</span>
                    </span>
                  </div>
                  <span className="text-[10px] bg-[#00ffcc]/10 text-[#00ffcc] px-2 py-0.5 rounded font-bold border border-[#00ffcc]/30">
                    +150 MERIT
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedEvent('pine-trials')}
                aria-pressed={selectedEvent === 'pine-trials'}
                className={`w-full cursor-pointer p-4 rounded-lg border text-left transition-all ${
                  selectedEvent === 'pine-trials'
                    ? 'bg-slate-900/80 border-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.1)]'
                    : 'bg-slate-900/40 border-slate-800'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-white block">PINE TRAILS PERIMETER LOCK TRIALS</span>
                    <span className="text-[10px] text-slate-400 flex items-center space-x-1 mt-1">
                      <MapPin className="w-3 h-3 text-[#00ffcc]" />
                      <span>Pine Trails Node</span>
                    </span>
                  </div>
                  <span className="text-[10px] bg-[#00ffcc]/10 text-[#00ffcc] px-2 py-0.5 rounded font-bold border border-[#00ffcc]/30">
                    +200 MERIT
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Player Tag Confirmation */}
          <div className="space-y-1.5 pt-2">
            <label className="text-[11px] font-bold text-[#00ffcc] tracking-wider uppercase block">
              ENTER PLAYER HANDLE / TAG
            </label>
            <input
              type="text"
              required
              value={playerHandle}
              onChange={(e) => setPlayerHandle(e.target.value)}
              placeholder="e.g. Lockdown_Nick"
              className="w-full bg-[#05080e] border border-cyan-900/60 focus:border-[#00ffcc] rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-[#00ffcc] hover:bg-[#00e6b8] text-slate-950 font-black text-sm py-3.5 px-4 rounded-xl tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,255,204,0.3)] active:scale-[0.99]"
          >
            CONFIRM EVENT REGISTRATION
          </button>
        </form>
      ) : (
        /* Confirmation Screen */
        <div className="mt-8 text-center space-y-4 py-6 bg-slate-900/40 rounded-lg border border-[#00ffcc]/30">
          <CheckCircle className="w-12 h-12 text-[#00ffcc] mx-auto animate-bounce" />
          <h3 className="text-lg font-black text-white uppercase">SLOT RESERVED!</h3>
          <p className="text-xs text-slate-300 max-w-sm mx-auto">
            Handle <strong className="text-[#00ffcc]">{playerHandle}</strong> is registered for <strong className="text-[#00ffcc]">{selectedEventName}</strong>. Telemetry tracking will sync automatically upon node check-in.
          </p>
          <button
            onClick={() => setRegistered(false)}
            className="text-xs text-[#00ffcc] hover:underline pt-2 block mx-auto font-bold uppercase"
          >
            REGISTER ANOTHER PLAYER OR EVENT
          </button>
        </div>
      )}

      {/* Footer Tagline */}
      <div className="text-center pt-6">
        <p className="text-xs text-[#00ffcc] font-bold tracking-widest uppercase">
          "Where players grow, earn, and achieve."
        </p>
      </div>

    </div>
  );
};

export default RegisterProfile;