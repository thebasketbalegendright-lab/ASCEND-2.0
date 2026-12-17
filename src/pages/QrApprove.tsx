import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { approveQrSession, setPendingQrApproval, subscribeToQrSession } from '../lib/qrSessions';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

/**
 * Mobile-side landing page for the "Scan to Sign In" QR flow. The user opens this by scanning
 * the QR code shown on the desktop sign-in screen. If they are already signed in on this device,
 * they can approve the desktop session; the desktop's listener then loads that profile.
 */
export default function QrApprove() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'idle' | 'checking' | 'approved' | 'missing' | 'error'>('checking');

  useEffect(() => {
    if (!sessionId) {
      setStatus('missing');
      return;
    }
    const unsubscribe = subscribeToQrSession(sessionId, (data) => {
      if (!data) {
        setStatus('missing');
        return;
      }
      if (data.status === 'approved') {
        setStatus('approved');
        return;
      }
      setStatus('idle');
    });
    return unsubscribe;
  }, [sessionId]);

  const handleApprove = async () => {
    if (!sessionId || !user) return;
    setStatus('checking');
    try {
      await approveQrSession(sessionId, {
        uid: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      });
      setStatus('approved');
    } catch (error) {
      console.error('Failed to approve QR session:', error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center px-5">
      <div className="w-full max-w-sm rounded-2xl border border-cyan-500/30 bg-[#111118] p-6 text-center shadow-[0_0_35px_rgba(6,182,212,0.15)]">
        <h1 className="text-lg font-black uppercase tracking-widest text-cyan-400">Approve Sign-In</h1>

        {status === 'missing' && (
          <div className="mt-5 flex flex-col items-center gap-3 text-zinc-400">
            <ShieldAlert className="w-8 h-8 text-orange-400" />
            <p className="text-sm">This sign-in code has expired or is invalid. Ask the other device to refresh its QR code.</p>
          </div>
        )}

        {status === 'approved' && (
          <div className="mt-5 flex flex-col items-center gap-3 text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
            <p className="text-sm text-zinc-300">Approved. Your other device is now signing in.</p>
            <p className="text-xs text-zinc-500">You can close this tab.</p>
          </div>
        )}

        {status === 'error' && (
          <p className="mt-5 text-sm text-red-400">Something went wrong approving this session. Please try again.</p>
        )}

        {status === 'idle' && !isAuthenticated && (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-zinc-400">Sign in as an Ascender or Ascendite to approve this login.</p>
            <button
              onClick={() => {
                if (sessionId) setPendingQrApproval(sessionId);
                navigate('/auth');
              }}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs uppercase tracking-widest transition-all"
            >
              Sign In to Approve
            </button>
          </div>
        )}

        {status === 'idle' && isAuthenticated && (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-zinc-400">
              Approve sign-in as <span className="text-white font-bold">{user?.fullName}</span> ({user?.role}) on your other device?
            </p>
            <button
              onClick={handleApprove}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs uppercase tracking-widest transition-all"
            >
              Approve Sign-In
            </button>
          </div>
        )}

        {status === 'checking' && (
          <p className="mt-5 text-sm text-zinc-500">Checking session…</p>
        )}
      </div>
    </div>
  );
}
