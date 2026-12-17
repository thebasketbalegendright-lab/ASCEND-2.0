import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export function RegisterCard() {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#0d0d15] p-5 mb-4 shadow-[0_0_16px_rgba(6,182,212,0.08)]">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
          <span className="text-2xl">🏀</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-green-400">Registration Open</span>
          </div>
          <h3 className="text-lg font-black text-white tracking-tight">REGISTER AS A PLAYER</h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            Join the Ascension Network — compete, train, and rise through the rankings.
          </p>
        </div>
      </div>
      <button
        onClick={() => navigate('/auth')}
        className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm tracking-[0.15em] uppercase transition-all shadow-[0_0_16px_rgba(6,182,212,0.3)] active:scale-95"
      >
        <UserPlus className="w-4 h-4 inline mr-2" />
        Register Now
      </button>
    </div>
  );
}
