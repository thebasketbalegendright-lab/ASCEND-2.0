import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ARENAS, setPendingCheckIn, submitCheckIn } from '../lib/checkins';
import { awardFanPoints, checkInAwardKey } from '../lib/fanPoints';
import { CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';

/**
 * Public landing route for a physical arena's check-in QR code, e.g. /checkin/centura-dome.
 * If the visitor is already signed in, the check-in is processed immediately. Otherwise the
 * arena id is stashed for post-auth processing and the visitor is sent to /auth.
 */
export default function CheckInGate() {
  const { arenaId } = useParams<{ arenaId: string }>();
  const { user, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [state, setState] = useState<'working' | 'done' | 'unknown-arena' | 'error'>('working');
  const [errorMessage, setErrorMessage] = useState('');

  const arena = ARENAS.find((a) => a.id === arenaId);

  useEffect(() => {
    if (loading) return;
    if (!arena) {
      setState('unknown-arena');
      return;
    }
    if (!isAuthenticated) {
      setPendingCheckIn(arena.id);
      navigate('/auth');
      return;
    }
    (async () => {
      try {
        await submitCheckIn({
          playerId: user!.id,
          playerName: user!.fullName,
          arenaId: arena.id,
          arenaName: arena.name,
          role: user!.role === 'ascendite' ? 'fan' : 'player',
        });
        if (user!.role === 'ascendite') {
          await awardFanPoints(user!.id, { awardKey: checkInAwardKey(arena.id) });
        }
        setState('done');
        setTimeout(() => {
          navigate(user!.role === 'ascendite' ? '/ascendite-portal' : '/ascender-portal');
        }, 1200);
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Your location and account could not be verified.');
        setState('error');
      }
    })();
  }, [loading, isAuthenticated, arena, navigate, user]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center px-5">
      <div className="w-full max-w-sm rounded-2xl border border-cyan-500/30 bg-[#111118] p-6 text-center shadow-[0_0_35px_rgba(6,182,212,0.15)]">
        {state === 'unknown-arena' && (
          <div className="flex flex-col items-center gap-3 text-zinc-400">
            <ShieldAlert className="w-8 h-8 text-orange-400" />
            <p className="text-sm">Unrecognized check-in code.</p>
          </div>
        )}
        {state === 'working' && (
          <div className="flex flex-col items-center gap-3 text-zinc-400">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            <p className="text-sm">Checking in at {arena?.name || 'this node'}…</p>
          </div>
        )}
        {state === 'done' && (
          <div className="flex flex-col items-center gap-3 text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
            <p className="text-sm text-zinc-300">Checked in at {arena?.name}. Redirecting to your dashboard…</p>
          </div>
        )}
        {state === 'error' && (
          <div className="flex flex-col items-center gap-3 text-rose-400">
            <ShieldAlert className="w-8 h-8" />
            <p className="text-sm text-zinc-300">{errorMessage}</p>
            <button type="button" onClick={() => window.location.reload()} className="rounded-lg border border-rose-400/40 px-4 py-2 text-xs font-bold uppercase">Try Again</button>
          </div>
        )}
      </div>
    </div>
  );
}
