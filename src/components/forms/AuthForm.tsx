import { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, ArrowRight, X, RefreshCw, Smartphone, Heart, MessageCircle, Play, Share2, Star, Trophy, Gift, Zap } from 'lucide-react';
import AgeAndDivisionEligibility, { type EligibilityVerification } from '@/components/AgeAndDivisionEligibility';
import { consumePendingCheckIn } from '@/lib/checkins';
import { approveQrSession, clearPendingQrApproval, createQrSession, deleteQrSession, generateSessionId, getPendingQrApproval, subscribeToQrSession, QR_SESSION_TTL_MS } from '@/lib/qrSessions';
import { internalEmailForUsername } from '@/lib/authIdentifier';
import { getAuthErrorMessage } from '@/lib/authErrorMessage';

function logAuthError(context: string, error: unknown) {
  const details = error && typeof error === 'object'
    ? error as { code?: unknown; status?: unknown; message?: unknown }
    : {};
  console.error(context, {
    code: details.code,
    status: details.status,
    message: details.message,
    error,
  });
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

function generateAscenderId(name: string): string {
  const clean = name.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10);
  const num = Math.floor(100 + Math.random() * 899);
  return `#${clean}${num}`;
}

const FAN_PLAYSTYLES = ['Defensive Locks', 'High-Flyers', 'Floor Generals', 'Shot Creators', 'Paint Beasts'];
const FAN_REGIONS = ['Centura Dome', 'Ascension Playground', 'East Node', 'West Node', 'Global Network'];
const FAN_BADGES = [
  { name: 'Scout', description: 'Spot rising talent before the crowd.' },
  { name: 'Hype Engine', description: 'Fuel momentum and amplify big moments.' },
  { name: 'Court Analyst', description: 'Read the game and break down every possession.' },
];
export function AuthForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    signup,
    login,
    loginWithGoogle,
    loginWithQrProfile,
    updateUser,
    ensureProtectedAccess,
  } = useAuth();

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>(() => searchParams.get('mode') === 'signup' ? 'signup' : 'signin');
  const [systemMessage, setSystemMessage] = useState<{ type: 'idle' | 'success' | 'error'; text: string }>({ type: 'idle', text: '' });
  const [loading, setLoading] = useState(false);
  const [showAgreement, setShowAgreement] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'ascender' | 'ascendite'>(() => searchParams.get('role') === 'ascendite' ? 'ascendite' : 'ascender');
  const [qrSessionId, setQrSessionId] = useState<string | null>(null);
  const [qrExpired, setQrExpired] = useState(false);
  const qrSessionIdRef = useRef<string | null>(null);
  const [gender, setGender] = useState<'male' | 'female' | ''>('');
  const [heightFeet, setHeightFeet] = useState('6');
  const [heightInches, setHeightInches] = useState('3');
  const [weight, setWeight] = useState('195');
  const position = 'PG';
  const [showFanCalibration, setShowFanCalibration] = useState(false);
  const [newFanProfile, setNewFanProfile] = useState<{ id: string; fullName: string; email: string } | null>(null);
  const [favoritePlaystyle, setFavoritePlaystyle] = useState(FAN_PLAYSTYLES[0]);
  const [homeRegion, setHomeRegion] = useState(FAN_REGIONS[0]);
  const [fanBadge, setFanBadge] = useState(FAN_BADGES[0].name);
  const node = 'Ascension Playground';
  const [eligibility, setEligibility] = useState<EligibilityVerification | null>(null);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const clearMessage = () => setSystemMessage({ type: 'idle', text: '' });

  /** Runs after any successful sign-in/sign-up: processes a pending arena check-in (if the user
   *  arrived here from a QR check-in gate) then routes to the correct portal. */
  const completeAuthAndRedirect = async (
    userRole: 'ascender' | 'ascendite',
    userId: string,
    fullName: string,
    email?: string,
  ) => {
    await consumePendingCheckIn(userId, fullName, userRole);

    const pendingQrSessionId = getPendingQrApproval();
    if (pendingQrSessionId && email) {
      await approveQrSession(pendingQrSessionId, {
        uid: userId,
        email,
        fullName,
        role: userRole,
      });
      clearPendingQrApproval();
      navigate(`/qr-approve/${pendingQrSessionId}`);
      return;
    }

    navigate(userRole === 'ascendite' ? '/ascendite-portal' : '/ascender-portal');
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    clearMessage();
    try {
      const profile = await loginWithGoogle(role);
      if (profile.eligibilityVerified !== true) {
        navigate('/onboarding/step-2', { replace: true });
        return;
      }
      await completeAuthAndRedirect(profile.role, profile.id, profile.fullName, profile.email);
    } catch (error) {
      logAuthError('Google sign-in failed:', error);
      setSystemMessage({ type: 'error', text: getAuthErrorMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  const renderGoogleButton = (className: string) => (
    <button
      type="button"
      onClick={() => void handleGoogleSignIn()}
      disabled={loading}
      className={`mt-3 flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-700 bg-[#111318] py-3.5 text-xs font-black uppercase tracking-widest text-white transition hover:border-zinc-500 hover:bg-[#191c22] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <span aria-hidden="true" className="font-sans text-lg font-black text-[#4285f4]">G</span>
      {loading ? 'Connecting...' : 'Continue with Google'}
    </button>
  );

  // ===== "Scan to Sign In" QR session lifecycle =====
  useEffect(() => {
    if (authMode !== 'signin' || showAgreement) return;
    let cancelled = false;

    const openSession = async () => {
      const id = generateSessionId();
      qrSessionIdRef.current = id;
      setQrSessionId(id);
      setQrExpired(false);
      try {
        await createQrSession(id);
      } catch (error) {
        console.error('Unable to open QR sign-in session:', error);
      }
    };

    openSession();

    return () => {
      cancelled = true;
      if (qrSessionIdRef.current) deleteQrSession(qrSessionIdRef.current);
    };
  }, [authMode, showAgreement]);

  // Auto-expire the QR code after the TTL window; the user (or the next effect run) refreshes it.
  useEffect(() => {
    if (!qrSessionId || authMode !== 'signin' || showAgreement) return;
    const timer = setTimeout(() => setQrExpired(true), QR_SESSION_TTL_MS);
    return () => clearTimeout(timer);
  }, [qrSessionId, authMode, showAgreement]);

  useEffect(() => {
    if (!qrSessionId) return;
    const unsubscribe = subscribeToQrSession(qrSessionId, async (data) => {
      if (!data || data.status !== 'approved' || !data.uid) return;
      try {
        await loginWithQrProfile(data.uid);
        setSystemMessage({ type: 'success', text: 'Approved on your other device. Redirecting...' });
        await completeAuthAndRedirect(data.role || 'ascender', data.uid, data.fullName || 'UBA Member', data.email);
      } catch (error) {
        console.error('QR sign-in failed:', error);
        setSystemMessage({ type: 'error', text: 'That approval could not be completed. Please try again.' });
      }
    });
    return unsubscribe;
  }, [qrSessionId]);

  const refreshQrCode = () => {
    if (qrSessionIdRef.current) deleteQrSession(qrSessionIdRef.current);
    setQrExpired(false);
    const id = generateSessionId();
    qrSessionIdRef.current = id;
    setQrSessionId(id);
    createQrSession(id).catch((error) => console.error('Unable to refresh QR sign-in session:', error));
  };

  // Auto-refresh a few seconds after expiry so the code never goes stale for long.
  useEffect(() => {
    if (!qrExpired) return;
    const timer = setTimeout(refreshQrCode, 2000);
    return () => clearTimeout(timer);
  }, [qrExpired]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (systemMessage.type !== 'idle') clearMessage();
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (authMode === 'signin') {
      if (!formData.email || !formData.password) {
        const idLabel = role === 'ascendite' ? 'Username' : 'ID or email';
        setSystemMessage({ type: 'error', text: `Please enter your ${idLabel} and password.` });
        return;
      }
      setLoading(true);
      clearMessage();
      try {
        const profile = await login(formData.email, formData.password, role);
        await ensureProtectedAccess();
        setSystemMessage({ type: 'success', text: 'Access granted. Redirecting...' });
        await completeAuthAndRedirect(profile.role, profile.id, profile.fullName, profile.email);
      } catch (error) {
        logAuthError('Password sign-in failed:', error);
        setSystemMessage({ type: 'error', text: getAuthErrorMessage(error) });
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!eligibility) {
      setSystemMessage({ type: 'error', text: 'Complete age and division verification before registering.' });
      return;
    }

    if (role === 'ascender') {
      if (!formData.username.trim() || !formData.password) {
        setSystemMessage({ type: 'error', text: 'Enter a username and password to register.' });
        return;
      }
      if (formData.password.length < 6) {
        setSystemMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
        return;
      }
      setLoading(true);
      clearMessage();
      try {
        const normalizedUsername = formData.username.trim();
        const internalEmail = internalEmailForUsername(normalizedUsername, 'ascender');
        const ascenderId = generateAscenderId(normalizedUsername);
        await signup({
          email: internalEmail,
          password: formData.password,
          fullName: normalizedUsername,
          role: 'ascender',
          userType: 'player',
          gender: undefined,
          age: eligibility.age,
          division: eligibility.division,
          ascenderId,
          username: normalizedUsername,
          position: 'PG',
          node: 'Centura Dome',
        });
        navigate('/onboarding/step-2', { replace: true });
      } catch (error) {
        logAuthError('Player registration failed:', error);
        setSystemMessage({ type: 'error', text: getErrorMessage(error, 'Registration failed.') });
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!formData.username.trim() || !formData.password) {
      setSystemMessage({ type: 'error', text: 'Enter a username and password to register.' });
      return;
    }
    if (formData.password.length < 6) {
      setSystemMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    setLoading(true);
    clearMessage();
    try {
      const normalizedUsername = formData.username.trim();
      const internalEmail = internalEmailForUsername(normalizedUsername, 'ascendite');
      const profile = await signup({
        email: internalEmail,
        password: formData.password,
        fullName: normalizedUsername,
        role: 'ascendite',
        userType: 'fan',
        username: normalizedUsername,
        age: eligibility.age,
        division: eligibility.division,
      });
      setNewFanProfile({ id: profile.id, fullName: profile.fullName, email: profile.email });
      setShowFanCalibration(true);
    } catch (error) {
      logAuthError('Fan registration failed:', error);
      setSystemMessage({ type: 'error', text: getErrorMessage(error, 'Registration failed.') });
    } finally {
      setLoading(false);
    }
  };

  const lockInFanLoadout = async () => {
    if (!newFanProfile) return;
    if (!gender) {
      setSystemMessage({ type: 'error', text: 'Select male or female to complete your supporter profile.' });
      return;
    }
    setLoading(true);
    clearMessage();
    try {
      await updateUser({ gender, favoritePlaystyle, homeRegion, fanBadge });
      await completeAuthAndRedirect('ascendite', newFanProfile.id, newFanProfile.fullName, newFanProfile.email);
    } catch (error) {
      logAuthError('Fan profile setup failed:', error);
      setSystemMessage({ type: 'error', text: getErrorMessage(error, 'Unable to save your supporter loadout.') });
    } finally {
      setLoading(false);
    }
  };

  const finalizeSignup = async () => {
    if (!agreedToTerms) {
      setSystemMessage({ type: 'error', text: 'You must agree to the terms to continue.' });
      return;
    }
    if (!eligibility) {
      setSystemMessage({ type: 'error', text: 'Complete age and division verification before registering.' });
      return;
    }
    if (!gender) {
      setSystemMessage({ type: 'error', text: 'Select a gender to complete your profile.' });
      return;
    }
    if (role !== 'ascendite' && (!heightFeet || !heightInches || !weight)) {
      setSystemMessage({ type: 'error', text: 'Height and weight are required to complete your profile.' });
      return;
    }
    setLoading(true);
    clearMessage();
    try {
      const ascenderId = generateAscenderId(formData.username);
      const profile = await signup({
        email: formData.email,
        password: formData.password,
        fullName: formData.username,
        role: role,
        userType: role === 'ascender' ? 'player' : 'fan',
        gender,
        age: eligibility.age,
        division: eligibility.division,
        ascenderId,
        username: formData.username,
        position: role === 'ascender' ? position : undefined,
        node: role === 'ascender' ? node : undefined,
        heightFeet: role === 'ascender' ? Number(heightFeet) : undefined,
        heightInches: role === 'ascender' ? Number(heightInches) : undefined,
        weight: role === 'ascender' ? Number(weight) : undefined,
      });
      if (role === 'ascendite') {
        setNewFanProfile({ id: profile.id, fullName: profile.fullName, email: profile.email });
        setShowFanCalibration(true);
      } else {
        navigate('/onboarding/step-2', { replace: true });
      }
    } catch (error) {
      logAuthError('Account registration failed:', error);
      setSystemMessage({ type: 'error', text: getErrorMessage(error, 'Registration failed.') });
    } finally {
      setLoading(false);
    }
  };

  if (showFanCalibration) {
    return (
      <div className="min-h-screen bg-[#05040b] px-5 py-10 text-white">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(217,70,239,.18),transparent_45%)]" />
        <main className="relative mx-auto w-full max-w-4xl">
          <div className="mb-8 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-fuchsia-400">Fan Stage 2</p>
            <h1 className="mt-3 text-3xl font-black uppercase sm:text-5xl">Supporter Persona &amp; Loadout</h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-500">Tune your feed, represent your basketball identity, and enter the network with your first badge.</p>
          </div>

          {systemMessage.type !== 'idle' && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-950/20 p-3 text-xs font-bold text-red-400">{systemMessage.text}</div>
          )}

          <div className="space-y-6 rounded-2xl border border-fuchsia-400/30 bg-[#0c0912]/95 p-5 shadow-[0_0_45px_rgba(217,70,239,.14)] sm:p-8">
            <section>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-fuchsia-300">01 · Profile</p>
              <p className="mb-3 mt-1 text-xs text-zinc-600">Select male or female for your supporter profile.</p>
              <div className="grid grid-cols-2 gap-3">
                {(['male', 'female'] as const).map((option) => <button key={option} type="button" onClick={() => { setGender(option); clearMessage(); }} className={`rounded-xl border px-4 py-4 text-xs font-black uppercase tracking-widest transition ${gender === option ? 'border-fuchsia-300 bg-fuchsia-500/15 text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,.16)]' : 'border-zinc-800 bg-black/30 text-zinc-500 hover:border-zinc-600'}`}>{option}</button>)}
              </div>
            </section>

            <section>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-fuchsia-300">02 · Favorite Playstyle</p>
              <p className="mb-3 mt-1 text-xs text-zinc-600">What type of ballers do you love to watch?</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {FAN_PLAYSTYLES.map((style) => <button key={style} type="button" onClick={() => setFavoritePlaystyle(style)} className={`rounded-xl border px-4 py-3 text-xs font-black uppercase transition ${favoritePlaystyle === style ? 'border-fuchsia-300 bg-fuchsia-500/15 text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,.16)]' : 'border-zinc-800 bg-black/30 text-zinc-500 hover:border-zinc-600'}`}>{style}</button>)}
              </div>
            </section>

            <section>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-fuchsia-300">03 · Home Court / Region</p>
              <p className="mb-3 mt-1 text-xs text-zinc-600">Prioritize nearby active 1v1s and runs in your feed.</p>
              <select value={homeRegion} onChange={(event) => setHomeRegion(event.target.value)} className="w-full rounded-xl border border-fuchsia-500/25 bg-black/50 px-4 py-4 text-sm font-bold text-white focus:border-fuchsia-400 focus:outline-none">
                {FAN_REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
              </select>
            </section>

            <section>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-fuchsia-300">04 · Starting Fan Badge</p>
              <p className="mb-3 mt-1 text-xs text-zinc-600">Choose your initial fandom archetype.</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {FAN_BADGES.map((badge) => <button key={badge.name} type="button" onClick={() => setFanBadge(badge.name)} className={`rounded-xl border p-4 text-left transition ${fanBadge === badge.name ? 'border-amber-300 bg-gradient-to-br from-fuchsia-500/15 to-amber-400/10 shadow-[0_0_18px_rgba(251,191,36,.12)]' : 'border-zinc-800 bg-black/30 hover:border-zinc-600'}`}><Star className={`mb-3 h-5 w-5 ${fanBadge === badge.name ? 'fill-amber-300 text-amber-300' : 'text-zinc-700'}`} /><span className="block text-sm font-black uppercase text-white">{badge.name}</span><span className="mt-1 block text-xs leading-relaxed text-zinc-500">{badge.description}</span></button>)}
              </div>
            </section>

            <div className="flex justify-end border-t border-zinc-800 pt-5">
              <button type="button" onClick={lockInFanLoadout} disabled={loading} className="w-full rounded-xl border border-fuchsia-200/70 border-b-[5px] border-b-violet-800 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 px-7 py-4 text-xs font-black uppercase tracking-[0.18em] text-white shadow-[0_0_25px_rgba(217,70,239,.3)] transition hover:brightness-110 active:translate-y-1 active:border-b disabled:opacity-50 sm:w-auto">{loading ? 'Loading Persona...' : 'Lock In Fan Loadout ›'}</button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (showAgreement) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
        <div className="flex items-center justify-between px-5 pt-5 pb-2">
          <button onClick={() => setShowAgreement(false)} className="text-zinc-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-black tracking-widest text-cyan-400">UBA <span className="text-lg">🚀</span></h1>
          <div className="w-6" />
        </div>
        <div className="flex-1 flex items-center justify-center px-5 pb-8">
          <div className="w-full max-w-md space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-black">Pioneer Agreement</h2>
              <p className="text-zinc-500 text-xs mt-1">Required before completing registration</p>
            </div>
            {systemMessage.type !== 'idle' && (
              <div className={`p-4 rounded-xl text-xs font-bold ${systemMessage.type === 'error' ? 'bg-red-950/20 border border-red-500/30 text-red-400' : 'bg-emerald-950/20 border border-emerald-500/30 text-emerald-400'}`}>
                {systemMessage.text}
              </div>
            )}
            <div className="rounded-xl p-5 h-56 overflow-y-auto text-xs leading-relaxed text-zinc-400 border border-zinc-800 bg-[#111118]">
              I, the unsigned Ascender, hereby agree to the terms and conditions of Project Ascension, including but not limited to: participation in the beta program, media release consent, data collection for performance tracking, attendance requirements, code of conduct compliance, merit-based ranking system, training obligations, and all associated terms.
              <br /><br />
              As a pioneer in the Uplifting Basketball Association, I understand that my participation contributes to the development of merit-based athletic advancement. I agree to maintain academic eligibility, attend required training sessions, and uphold the values of Project Ascension.
              <br /><br />
              This agreement covers participation in all phases of the program, access to Smart Arena facilities, use of tracking technology, and inclusion in the merit ranking system. I acknowledge that continued participation is contingent upon meeting established academic and athletic requirements.
            </div>
            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-zinc-800 bg-[#111118]">
              <input type="checkbox" checked={agreedToTerms} onChange={e => { setAgreedToTerms(e.target.checked); clearMessage(); }} className="w-4 h-4 accent-cyan-500" />
              <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">I acknowledge and sign this Pioneer Agreement</span>
            </label>
            <button onClick={finalizeSignup} disabled={loading} className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm tracking-[0.15em] uppercase transition-all shadow-[0_0_16px_rgba(6,182,212,0.3)] disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Processing...' : 'Finish Ascension'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (authMode === 'signup' && !eligibility) {
    return (
      <div className="min-h-screen bg-[#05070d] px-5 py-10 text-white">
        <div className="mx-auto max-w-md">
          <button
            type="button"
            onClick={() => {
              setAuthMode('signin');
              clearMessage();
            }}
            className="mb-6 text-xs font-bold uppercase tracking-widest text-cyan-400 transition hover:text-cyan-200"
          >
            Back to sign in
          </button>
          <AgeAndDivisionEligibility onVerified={setEligibility} />
        </div>
      </div>
    );
  }

  if (authMode === 'signin') {
    const qrUrl = qrSessionId ? `${window.location.origin}/qr-approve/${qrSessionId}` : '';
    if (role === 'ascendite') {
      const fanActions = [
        { label: 'Watch games & streams', points: '+10 AP', icon: Play },
        { label: 'Like & react', points: '+5 AP', icon: Heart },
        { label: 'Comment', points: '+10 AP', icon: MessageCircle },
        { label: 'Share', points: '+15 AP', icon: Share2 },
        { label: 'Support players', points: '+25 AP', icon: Star },
        { label: 'Daily check-in', points: '+20 AP', icon: Zap },
      ];
      const fanBenefits = [
        { label: 'Watch', detail: 'Live games and highlights', icon: Play, tone: 'text-fuchsia-300' },
        { label: 'Support', detail: 'Cheer for rising players', icon: Heart, tone: 'text-amber-300' },
        { label: 'Earn', detail: 'Collect Ascend Points', icon: Zap, tone: 'text-violet-300' },
        { label: 'Rank', detail: 'Climb the leaderboard', icon: Trophy, tone: 'text-cyan-300' },
        { label: 'Unlock', detail: 'Badges and drops', icon: Gift, tone: 'text-fuchsia-300' },
      ];
      return (
        <div className="min-h-screen overflow-hidden bg-[#03040a] text-white">
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 opacity-35 [background-image:linear-gradient(rgba(217,70,239,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.045)_1px,transparent_1px)] [background-size:42px_42px]" />
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(217,70,239,.16),transparent_32%),radial-gradient(circle_at_18%_54%,rgba(6,182,212,.1),transparent_30%)]" />

          <header className="relative flex items-center justify-between border-b border-fuchsia-400/15 px-5 py-4 sm:px-8">
            <button onClick={() => navigate(-1)} className="rounded-md border border-fuchsia-400/25 px-3 py-2 text-[9px] font-black uppercase tracking-widest text-fuchsia-300 transition hover:bg-fuchsia-400/10">← Back to Home</button>
            <div className="text-center"><p className="text-xl font-black tracking-[0.22em] text-white">ASCEND</p><p className="text-[7px] font-black tracking-[0.5em] text-fuchsia-400">NETWORK</p></div>
            <div className="w-24" />
          </header>

          <main className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-[.82fr_1.18fr]">
              <section>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">Ascendite Network</p>
                <h1 className="mt-3 text-4xl font-black uppercase leading-[.95] tracking-tight sm:text-6xl">Fans<br /><span className="text-transparent [-webkit-text-stroke:1px_#e879f9] drop-shadow-[0_0_15px_rgba(232,121,249,.7)]">Make Ascend.</span></h1>
                <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">Your support fuels the next generation. Watch. Engage. Earn Ascend Points. Help players rise.</p>

                <div className="mt-8 overflow-hidden rounded-2xl border border-fuchsia-400/30 bg-black/55 shadow-[0_0_30px_rgba(217,70,239,.12)]">
                  <div className="border-b border-fuchsia-400/20 bg-gradient-to-r from-fuchsia-500/15 to-transparent px-5 py-4">
                    <p className="text-[9px] font-black uppercase tracking-[0.25em] text-fuchsia-300">Fan Level Preview</p>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-fuchsia-400 bg-fuchsia-500/10 text-2xl font-black text-white shadow-[0_0_20px_rgba(217,70,239,.55)]">3</div>
                      <div className="flex-1"><p className="text-sm font-black uppercase">Rising Fan</p><p className="mt-1 text-[9px] font-bold text-zinc-500">750 / 1,500 AP</p><div className="mt-2 h-1.5 overflow-hidden rounded bg-zinc-800"><div className="h-full w-1/2 bg-gradient-to-r from-violet-500 to-fuchsia-400 shadow-[0_0_8px_#d946ef]" /></div></div>
                    </div>
                  </div>
                  <div className="p-5"><p className="mb-3 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Earn Ascend Points</p>{fanActions.map(({ label, points, icon: Icon }) => <div key={label} className="flex items-center gap-2 border-b border-white/5 py-2 last:border-0"><Icon className="h-3.5 w-3.5 text-amber-300" /><span className="flex-1 text-[10px] font-bold text-zinc-300">{label}</span><span className="text-[9px] font-black text-fuchsia-300">{points}</span></div>)}</div>
                </div>
              </section>

              <section className="rounded-2xl border border-fuchsia-400/45 bg-[#080a12]/90 p-1 shadow-[0_0_45px_rgba(217,70,239,.18)]">
                <div className="rounded-xl border border-white/5 bg-[linear-gradient(145deg,rgba(217,70,239,.08),transparent_35%)] p-5 sm:p-8">
                  <p className="text-xs font-black uppercase tracking-widest text-amber-300">Welcome Back,</p>
                  <h2 className="mt-1 text-4xl font-black uppercase tracking-tight text-fuchsia-300 drop-shadow-[0_0_14px_rgba(217,70,239,.7)]">Ascendite</h2>
                  <p className="mt-1 text-xs text-zinc-500">Sign in to your fan account</p>

                  <div className="mt-6 grid grid-cols-2 rounded-lg border border-zinc-800 bg-black/50 p-1">
                    <button className="border-b-2 border-fuchsia-400 bg-fuchsia-500/10 py-3 text-[10px] font-black uppercase tracking-widest text-fuchsia-300 shadow-[0_8px_18px_rgba(217,70,239,.12)]">Fan Sign In</button>
                    <button onClick={() => { setRole('ascender'); clearMessage(); }} className="py-3 text-[10px] font-black uppercase tracking-widest text-zinc-500 transition hover:text-cyan-300">Player Sign In</button>
                  </div>

                  {systemMessage.type !== 'idle' && <div role={systemMessage.type === 'error' ? 'alert' : 'status'} className={`mt-5 rounded-xl border p-4 text-xs font-bold ${systemMessage.type === 'error' ? 'border-red-500/30 bg-red-950/20 text-red-400' : 'border-emerald-500/30 bg-emerald-950/20 text-emerald-400'}`}>{systemMessage.text}</div>}
                  <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                    <input type="text" name="email" required value={formData.email} onChange={handleInputChange} className="w-full rounded-lg border border-fuchsia-400/20 bg-black/60 px-4 py-4 text-sm text-white placeholder:text-zinc-600 focus:border-fuchsia-400 focus:outline-none focus:shadow-[0_0_15px_rgba(217,70,239,.18)]" placeholder="Email or Username" />
                    <div className="relative">
                      <input type={showPassword ? 'text' : 'password'} name="password" required value={formData.password} onChange={handleInputChange} className="w-full rounded-lg border border-fuchsia-400/20 bg-black/60 px-4 py-4 pr-12 text-sm text-white placeholder:text-zinc-600 focus:border-fuchsia-400 focus:outline-none focus:shadow-[0_0_15px_rgba(217,70,239,.18)]" placeholder="Password" />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-fuchsia-300">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
                    </div>
                    <div className="text-right"><button type="button" className="text-[10px] font-bold text-fuchsia-400 hover:text-fuchsia-300">Forgot Password?</button></div>
                    <button type="submit" disabled={loading} className="w-full rounded-lg border border-fuchsia-200/70 border-b-[5px] border-b-violet-800 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-[0_0_25px_rgba(217,70,239,.35)] transition hover:brightness-110 active:translate-y-1 active:border-b disabled:opacity-50">{loading ? 'Processing...' : 'Sign In'}</button>
                  </form>
                  {renderGoogleButton('')}
                  <div className="my-7 flex items-center gap-3"><div className="h-px flex-1 bg-gradient-to-r from-transparent to-fuchsia-400/30" /><span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">New to Ascend?</span><div className="h-px flex-1 bg-gradient-to-l from-transparent to-fuchsia-400/30" /></div>
                  <button onClick={() => { setAuthMode('signup'); clearMessage(); }} className="w-full rounded-lg border border-fuchsia-400/35 bg-fuchsia-500/5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-fuchsia-300 transition hover:bg-fuchsia-500/15">Join the Network →</button>
                </div>
              </section>
            </div>

            <section className="mt-8 rounded-2xl border border-fuchsia-400/20 bg-black/45 p-5">
              <p className="mb-5 text-center text-[10px] font-black uppercase tracking-[0.28em] text-amber-300">As a Fan, You Can</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{fanBenefits.map(({ label, detail, icon: Icon, tone }) => <div key={label} className="rounded-xl border border-white/5 bg-white/[.02] p-4 text-center"><Icon className={`mx-auto h-7 w-7 ${tone} drop-shadow-[0_0_8px_currentColor]`} /><p className="mt-3 text-[10px] font-black uppercase tracking-widest">{label}</p><p className="mt-1 text-[9px] leading-4 text-zinc-600">{detail}</p></div>)}</div>
            </section>
          </main>
        </div>
      );
    }
    const meritSteps = [
      { title: 'Build Your Archetype', detail: 'Your position and playstyle define the build you begin with.', marker: '01' },
      { title: 'Prove It On Court', detail: 'Verified runs, training, and objectives turn performance into merit.', marker: '02' },
      { title: 'Rise Through Merit', detail: 'Consistency unlocks recognition, rank, opportunities, and tougher competition.', marker: '03' },
    ];
    return (
      <div className="min-h-screen overflow-hidden bg-[#03060a] text-white">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 opacity-40 [background-image:linear-gradient(rgba(34,211,238,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.045)_1px,transparent_1px)] [background-size:42px_42px]" />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_28%,rgba(6,182,212,.16),transparent_34%),radial-gradient(circle_at_82%_58%,rgba(59,130,246,.08),transparent_30%)]" />
        <header className="relative flex items-center justify-between border-b border-cyan-400/15 px-5 py-4 sm:px-8">
          <button onClick={() => navigate(-1)} className="rounded-md border border-cyan-400/25 px-3 py-2 text-[9px] font-black uppercase tracking-widest text-cyan-300 transition hover:bg-cyan-400/10">← Back to Home</button>
          <div className="text-center"><p className="text-xl font-black tracking-[0.22em] text-white">ASCEND</p><p className="text-[7px] font-black tracking-[0.5em] text-cyan-400">PLAYER NETWORK</p></div>
          <div className="w-24" />
        </header>

        <main className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[.92fr_1.08fr]">
            <section>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">Ascender Path</p>
              <h1 className="mt-3 text-4xl font-black uppercase leading-[.95] tracking-tight sm:text-6xl">Your Build<br /><span className="text-transparent [-webkit-text-stroke:1px_#67e8f9] drop-shadow-[0_0_15px_rgba(34,211,238,.6)]">Starts The Story.</span></h1>
              <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">Archetypes describe how you impact the game—not how far you can go. In UBA, players rise through verified merit, not hype.</p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-cyan-400/30 bg-black/55 shadow-[0_0_30px_rgba(6,182,212,.12)]">
                <div className="border-b border-cyan-400/20 bg-gradient-to-r from-cyan-500/15 to-transparent px-5 py-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-cyan-300">How Ascenders Rise</p>
                  <p className="mt-2 text-lg font-black uppercase">Archetype × Work × Results</p>
                </div>
                <div className="p-5">
                  {meritSteps.map((step, index) => <div key={step.title} className="flex gap-4 border-b border-white/5 py-4 first:pt-0 last:border-0 last:pb-0"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-[10px] font-black ${index === 2 ? 'border-amber-300/60 bg-amber-400/10 text-amber-300' : 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'}`}>{step.marker}</div><div><p className="text-xs font-black uppercase tracking-wider text-white">{step.title}</p><p className="mt-1 text-[11px] leading-5 text-zinc-500">{step.detail}</p></div></div>)}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-cyan-400/45 bg-[#080d12]/90 p-1 shadow-[0_0_45px_rgba(6,182,212,.18)]">
              <div className="rounded-xl border border-white/5 bg-[linear-gradient(145deg,rgba(6,182,212,.08),transparent_35%)] p-5 sm:p-8">
                <p className="text-xs font-black uppercase tracking-widest text-amber-300">Welcome Back,</p>
                <h2 className="mt-1 text-4xl font-black uppercase tracking-tight text-cyan-300 drop-shadow-[0_0_14px_rgba(34,211,238,.65)]">Ascender</h2>
                <p className="mt-1 text-xs text-zinc-500">Sign in to continue your merit path</p>

                <div className="mt-6 grid grid-cols-2 rounded-lg border border-zinc-800 bg-black/50 p-1">
                  <button className="border-b-2 border-cyan-400 bg-cyan-500/10 py-3 text-[10px] font-black uppercase tracking-widest text-cyan-300 shadow-[0_8px_18px_rgba(6,182,212,.12)]">Player Sign In</button>
                  <button onClick={() => { setRole('ascendite'); clearMessage(); }} className="py-3 text-[10px] font-black uppercase tracking-widest text-zinc-500 transition hover:text-fuchsia-300">Fan Sign In</button>
                </div>

                {systemMessage.type !== 'idle' && <div role={systemMessage.type === 'error' ? 'alert' : 'status'} className={`mt-5 rounded-xl border p-4 text-xs font-bold ${systemMessage.type === 'error' ? 'border-red-500/30 bg-red-950/20 text-red-400' : 'border-emerald-500/30 bg-emerald-950/20 text-emerald-400'}`}>{systemMessage.text}</div>}
                <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                  <input type="text" name="email" required autoComplete="username" value={formData.email} onChange={handleInputChange} className="w-full rounded-lg border border-cyan-400/20 bg-black/60 px-4 py-4 text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_15px_rgba(6,182,212,.18)]" placeholder="Email or Username" />
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} name="password" required autoComplete="current-password" value={formData.password} onChange={handleInputChange} className="w-full rounded-lg border border-cyan-400/20 bg-black/60 px-4 py-4 pr-12 text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_15px_rgba(6,182,212,.18)]" placeholder="Password" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-cyan-300">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
                  </div>
                  <div className="text-right"><button type="button" className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300">Forgot Credentials?</button></div>
                  <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-100/70 border-b-[5px] border-b-cyan-800 bg-gradient-to-r from-cyan-500 via-cyan-300 to-amber-300 py-4 text-sm font-black uppercase tracking-[0.18em] text-slate-950 shadow-[0_0_25px_rgba(6,182,212,.3)] transition hover:brightness-110 active:translate-y-1 active:border-b disabled:opacity-50">{loading ? 'Processing...' : <>Access Player Central <ArrowRight className="h-5 w-5" /></>}</button>
                </form>
                {renderGoogleButton('')}
                <div className="my-7 flex items-center gap-3"><div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-400/30" /><span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">New Ascender?</span><div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400/30" /></div>
                <button onClick={() => { setAuthMode('signup'); clearMessage(); }} className="w-full rounded-lg border border-cyan-400/35 bg-cyan-500/5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300 transition hover:bg-cyan-500/15">Start Your Career →</button>

                <div className="mt-6 rounded-xl border border-cyan-400/15 bg-black/35 p-4 text-center">
                  <div className="mb-3 flex items-center justify-center gap-2"><Smartphone className="h-4 w-4 text-cyan-400" /><p className="text-[9px] font-black uppercase tracking-[0.2em] text-cyan-300">Scan to Sign In</p></div>
                  <div className="relative mx-auto w-fit rounded-lg bg-white p-2">{qrUrl && <QRCodeSVG value={qrUrl} size={112} />}{qrExpired && <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/80"><RefreshCw className="h-5 w-5 animate-spin text-cyan-400" /></div>}</div>
                  <button type="button" onClick={refreshQrCode} className="mt-3 inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-zinc-600 hover:text-cyan-400"><RefreshCw className="h-3 w-3" /> New Code</button>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  if (String(role) === 'ascender') {
    return (
      <div className="flex min-h-screen flex-col bg-[#05070d] text-white">
        <div className="flex items-center justify-between px-5 pb-2 pt-5">
          <button onClick={() => navigate(-1)} className="text-zinc-500 transition-colors hover:text-white"><X className="h-6 w-6" /></button>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-cyan-400">Ascend Network</p>
          <div className="w-6" />
        </div>
        <div className="flex flex-1 items-center justify-center px-5 py-10">
          <div className="w-full max-w-md rounded-2xl border border-cyan-400/30 bg-[#0a0d15] p-6 shadow-[0_0_35px_rgba(6,182,212,.12)] sm:p-8">
            <div className="mb-7 text-center">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-cyan-500">Player Registration</p>
              <h1 className="mt-2 text-3xl font-black uppercase tracking-tight">Start Ur Own Career</h1>
              <p className="mt-2 text-xs text-zinc-500">Create your player account in seconds.</p>
            </div>

            {systemMessage.type !== 'idle' && (
              <div className={`mb-5 rounded-xl border p-3 text-xs font-bold ${systemMessage.type === 'error' ? 'border-red-500/30 bg-red-950/20 text-red-400' : 'border-emerald-500/30 bg-emerald-950/20 text-emerald-400'}`}>{systemMessage.text}</div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">Username</span>
                <input type="text" name="username" required autoComplete="username" value={formData.username} onChange={handleInputChange} className="w-full rounded-xl border border-cyan-500/25 bg-black/50 px-4 py-4 text-sm text-white placeholder:text-zinc-700 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_14px_rgba(34,211,238,.15)]" placeholder="Choose your username" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">Password</span>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} name="password" required minLength={6} autoComplete="new-password" value={formData.password} onChange={handleInputChange} className="w-full rounded-xl border border-cyan-500/25 bg-black/50 px-4 py-4 pr-12 text-sm text-white placeholder:text-zinc-700 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_14px_rgba(34,211,238,.15)]" placeholder="At least 6 characters" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 transition hover:text-cyan-300">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
                </div>
              </label>
              <button type="submit" disabled={loading} className="w-full rounded-xl border border-cyan-200/70 border-b-[5px] border-b-cyan-700 bg-cyan-400 py-4 text-sm font-black uppercase tracking-[0.18em] text-slate-950 shadow-[0_0_22px_rgba(34,211,238,.28)] transition hover:bg-cyan-300 active:translate-y-1 active:border-b disabled:opacity-50">
                {loading ? 'Creating Player...' : 'Create Player Account'}
              </button>
            </form>
            {renderGoogleButton('border-cyan-400/20')}

            <div className="mt-7 border-t border-zinc-800 pt-5 text-center">
              <button onClick={() => { setRole('ascendite'); clearMessage(); }} className="text-[10px] font-black uppercase tracking-widest text-fuchsia-400 transition hover:text-fuchsia-300">Register as a Fan Instead</button>
              <button onClick={() => { setAuthMode('signin'); clearMessage(); }} className="mt-4 block w-full text-[10px] font-bold uppercase tracking-widest text-zinc-600 transition hover:text-white">Already registered? Sign In</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (String(role) === 'ascendite') {
    return (
      <div className="flex min-h-screen flex-col bg-[#05040b] text-white">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(217,70,239,.13),transparent_42%)]" />
        <div className="relative flex items-center justify-between px-5 pb-2 pt-5">
          <button onClick={() => navigate(-1)} className="text-zinc-500 transition-colors hover:text-white"><X className="h-6 w-6" /></button>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-fuchsia-400">Ascend Network</p>
          <div className="w-6" />
        </div>
        <div className="relative flex flex-1 items-center justify-center px-5 py-10">
          <div className="w-full max-w-md rounded-2xl border border-fuchsia-400/35 bg-[#0c0912] p-6 shadow-[0_0_40px_rgba(217,70,239,.15)] sm:p-8">
            <div className="mb-7 text-center">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-fuchsia-400">Fan Registration</p>
              <h1 className="mt-2 text-3xl font-black uppercase tracking-tight">Become a Fan</h1>
              <p className="mt-2 text-xs text-zinc-500">Join the Ascendite network in seconds.</p>
            </div>

            {systemMessage.type !== 'idle' && (
              <div className={`mb-5 rounded-xl border p-3 text-xs font-bold ${systemMessage.type === 'error' ? 'border-red-500/30 bg-red-950/20 text-red-400' : 'border-emerald-500/30 bg-emerald-950/20 text-emerald-400'}`}>{systemMessage.text}</div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-fuchsia-300">Username</span>
                <input type="text" name="username" required autoComplete="username" value={formData.username} onChange={handleInputChange} className="w-full rounded-xl border border-fuchsia-500/25 bg-black/50 px-4 py-4 text-sm text-white placeholder:text-zinc-700 focus:border-fuchsia-400 focus:outline-none focus:shadow-[0_0_14px_rgba(217,70,239,.18)]" placeholder="Choose your fan username" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-fuchsia-300">Password</span>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} name="password" required minLength={6} autoComplete="new-password" value={formData.password} onChange={handleInputChange} className="w-full rounded-xl border border-fuchsia-500/25 bg-black/50 px-4 py-4 pr-12 text-sm text-white placeholder:text-zinc-700 focus:border-fuchsia-400 focus:outline-none focus:shadow-[0_0_14px_rgba(217,70,239,.18)]" placeholder="At least 6 characters" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 transition hover:text-fuchsia-300">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
                </div>
              </label>
              <button type="submit" disabled={loading} className="w-full rounded-xl border border-fuchsia-200/70 border-b-[5px] border-b-violet-800 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-[0_0_25px_rgba(217,70,239,.3)] transition hover:brightness-110 active:translate-y-1 active:border-b disabled:opacity-50">
                {loading ? 'Creating Fan...' : 'Create Fan Account'}
              </button>
            </form>
            {renderGoogleButton('border-fuchsia-400/20')}

            <div className="mt-7 border-t border-zinc-800 pt-5 text-center">
              <button onClick={() => { setRole('ascender'); clearMessage(); }} className="text-[10px] font-black uppercase tracking-widest text-cyan-400 transition hover:text-cyan-300">Register as a Player Instead</button>
              <button onClick={() => { setAuthMode('signin'); clearMessage(); }} className="mt-4 block w-full text-[10px] font-bold uppercase tracking-widest text-zinc-600 transition hover:text-white">Already registered? Sign In</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===== FAN REGISTER (PROJECT ASCENSION) =====
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <button onClick={() => navigate(-1)} className="text-zinc-500 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
        <div className="w-6" />
      </div>

      <div className="flex-1 flex flex-col px-5 pt-2 pb-8 max-w-md mx-auto w-full">
        {/* Toggle */}
        <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-1 mb-6">
          <button onClick={() => { setAuthMode('signin'); clearMessage(); }} className="flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all text-zinc-500 hover:text-zinc-300">Sign In</button>
          <button onClick={() => { setAuthMode('signup'); clearMessage(); }} className="flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all bg-cyan-500 text-black shadow-[0_0_12px_rgba(6,182,212,0.3)]">Register</button>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black tracking-tight text-cyan-400 drop-shadow-[0_0_12px_rgba(6,182,212,0.4)]">PROJECT<br />ASCENSION</h1>
          <p className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-500 mt-2">{role === 'ascendite' ? 'Ascendite Access Portal' : 'Join the Movement'}</p>
        </div>

        {systemMessage.type !== 'idle' && (
          <div className={`mb-4 p-3 rounded-xl text-xs font-bold ${systemMessage.type === 'error' ? 'bg-red-950/20 border border-red-500/30 text-red-400' : 'bg-emerald-950/20 border border-emerald-500/30 text-emerald-400'}`}>{systemMessage.text}</div>
        )}

        <form onSubmit={handleAuthSubmit} className="space-y-3">

          {/* Name */}
          <div className="relative rounded-xl border border-cyan-500/30 bg-[#0d0d15] shadow-[0_0_12px_rgba(6,182,212,0.08)] focus-within:border-cyan-500/60 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all">
            <span className="absolute top-2 right-3 text-[9px] font-black tracking-[0.15em] uppercase text-cyan-400/60">{role === 'ascendite' ? 'Username' : 'Name'}</span>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <span className="text-lg">🏀</span>
              <input type="text" name="username" required value={formData.username} onChange={handleInputChange} className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none" placeholder={role === 'ascendite' ? 'Your username' : 'Your name'} />
            </div>
          </div>

          {/* Email / Username identifier */}
          <div className="relative rounded-xl border border-cyan-500/30 bg-[#0d0d15] shadow-[0_0_12px_rgba(6,182,212,0.08)] focus-within:border-cyan-500/60 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all">
            <span className="absolute top-2 right-3 text-[9px] font-black tracking-[0.15em] uppercase text-cyan-400/60">{role === 'ascendite' ? 'Login ID' : 'Email'}</span>
            <input type="text" name="email" required value={formData.email} onChange={handleInputChange} className="w-full bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none px-4 py-3.5" placeholder={role === 'ascendite' ? 'Your login identifier' : 'your email'} />
          </div>

          {/* Password */}
          <div className="relative rounded-xl border border-cyan-500/30 bg-[#0d0d15] shadow-[0_0_12px_rgba(6,182,212,0.08)] focus-within:border-cyan-500/60 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all">
            <span className="absolute top-2 right-3 text-[9px] font-black tracking-[0.15em] uppercase text-cyan-400/60">Password</span>
            <input type={showPassword ? 'text' : 'password'} name="password" required value={formData.password} onChange={handleInputChange} className="w-full bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none px-4 py-3.5 pr-12" placeholder="Password" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
          </div>

          {/* Confirm Password */}
          <div className="relative rounded-xl border border-cyan-500/30 bg-[#0d0d15] shadow-[0_0_12px_rgba(6,182,212,0.08)] focus-within:border-cyan-500/60 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all">
            <span className="absolute top-2 right-3 text-[9px] font-black tracking-[0.15em] uppercase text-cyan-400/60">Confirm Password</span>
            <input type="password" name="confirmPassword" required value={formData.confirmPassword} onChange={handleInputChange} className="w-full bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none px-4 py-3.5" placeholder="Confirm Password" />
          </div>

          {/* Role card */}
          <div className="rounded-xl border border-cyan-500/30 bg-[#0d0d15] shadow-[0_0_12px_rgba(6,182,212,0.08)] p-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🏀</span>
              <div>
                <p className="text-xs font-black tracking-wider uppercase text-white">Signing up as: {role === 'ascender' ? 'Player' : 'Fan (Ascendite)'}</p>
                <button type="button" onClick={() => setRole(role === 'ascender' ? 'ascendite' : 'ascender')} className="text-[10px] text-cyan-400 hover:text-cyan-300 font-semibold">Change role</button>
              </div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setRole('ascender')} className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${role === 'ascender' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-zinc-500 border border-zinc-800'}`}>Player</button>
              <button type="button" onClick={() => setRole('ascendite')} className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${role === 'ascendite' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'text-zinc-500 border border-zinc-800'}`}>Fan (Ascendite)</button>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl border border-cyan-500/40 bg-transparent hover:bg-cyan-500/5 text-cyan-400 font-black text-sm tracking-[0.25em] uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] disabled:opacity-50 disabled:cursor-not-allowed mt-2">
            {loading ? 'Processing...' : 'A S C E N D  N O W'}
          </button>
        </form>
      </div>
    </div>
  );
}
