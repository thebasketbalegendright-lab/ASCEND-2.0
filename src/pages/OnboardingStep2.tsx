import { useEffect, useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, Dumbbell, LockKeyhole, Shield, Target, Zap } from 'lucide-react';
import { useAuth, type UserDivision } from '@/contexts/AuthContext';

const ARCHETYPE_OPTIONS = [
  {
    id: 'PERIMETER_LOCK',
    name: '2-Way Perimeter Lock',
    role: 'Guard / Wing',
    icon: Shield,
    drills: ['Defensive Closeout Drill', 'Off-Ball Screen Navigation', 'Full Court Press Break'],
  },
  {
    id: 'SLASHING_PLAYMAKER',
    name: 'Slashing Playmaker',
    role: 'Point Guard',
    icon: Activity,
    drills: ['Dribble Drive Kickout', 'Transition Lead Pass', 'Pick & Roll Read'],
  },
  {
    id: 'THREE_LEVEL_SCORER',
    name: '3-Level Scorer',
    role: 'Wing / Forward',
    icon: Target,
    drills: ['Catch & Shoot Corner', 'Pull-Up Jumper Series', 'Transition Finishing'],
  },
  {
    id: 'STRETCH_BIG',
    name: 'Stretch Five',
    role: 'Center / Forward',
    icon: Zap,
    drills: ['Pick & Pop Shooting', 'Box Out & Rebound', 'Face-Up Drive'],
  },
  {
    id: 'RIM_PROTECTOR',
    name: 'Rim Protector / Glass Cleaner',
    role: 'Center',
    icon: LockKeyhole,
    drills: ['Rim Protection Drill', 'Post Hook Both Hands', 'Outlet Pass Transition'],
  },
] as const;

const ARCHETYPE_STORAGE_KEY = 'uba_player_progression_archetype';

export default function OnboardingStep2() {
  const { user, loading, updateUser } = useAuth();
  const navigate = useNavigate();
  const [age, setAge] = useState(user?.age === undefined ? '' : String(user.age));
  const [division, setDivision] = useState<UserDivision | ''>(user?.division ?? '');
  const [handle, setHandle] = useState(user?.handle || user?.username || user?.fullName || '');
  const [gender, setGender] = useState<'male' | 'female' | ''>(user?.gender ?? '');
  const [heightFeet, setHeightFeet] = useState(String(user?.heightFeet ?? 6));
  const [heightInches, setHeightInches] = useState(String(user?.heightInches ?? 3));
  const [weight, setWeight] = useState(String(user?.weight ?? 195));
  const [archetype, setArchetype] = useState<(typeof ARCHETYPE_OPTIONS)[number]['id']>(
    'PERIMETER_LOCK',
  );
  const [activeTab, setActiveTab] = useState<'build' | 'exp'>('build');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [profileLoaded, setProfileLoaded] = useState(false);
  const parsedAge = age.trim() ? Number(age) : Number.NaN;
  const validAge = Number.isInteger(parsedAge) && parsedAge >= 14 && parsedAge <= 25;
  const validEligibility = validAge && division !== '' && handle.trim().length > 0;
  const ageError = age.trim() && !validAge ? 'Age must be between 14 and 25, inclusive.' : '';
  const selectedArchetype = ARCHETYPE_OPTIONS.find((option) => option.id === archetype)!;
  const ArchetypeIcon = selectedArchetype.icon;

  useEffect(() => {
    if (loading || !user || profileLoaded) return;

    const savedArchetype = ARCHETYPE_OPTIONS.find((option) => option.name === user.archetype);
    setAge(user.age === undefined ? '' : String(user.age));
    setDivision(user.division ?? '');
    setHandle(user.handle || user.username || user.fullName || user.email.split('@')[0]);
    setGender(user.gender ?? '');
    setHeightFeet(String(user.heightFeet ?? 6));
    setHeightInches(String(user.heightInches ?? 3));
    setWeight(String(user.weight ?? 195));
    if (savedArchetype) {
      setArchetype(savedArchetype.id);
      if (user.gender && user.heightFeet && user.heightInches !== undefined && user.weight) {
        setActiveTab('exp');
      }
    }
    setProfileLoaded(true);
  }, [loading, user, profileLoaded]);

  if (loading) {
    return <main className="min-h-screen bg-[#030711]" aria-label="Loading onboarding" />;
  }

  if (!user) {
    return <Navigate to="/auth?role=ascender&mode=signin" replace />;
  }

  const lockBuildAndOpenExp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validAge || !division || !handle.trim()) {
      setError(ageError || 'Enter your age, select a division, and confirm your UBA handle.');
      return;
    }
    if (!gender) {
      setError('Select a gender to complete your player build.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await updateUser({
        age: parsedAge,
        division,
        handle: handle.trim(),
        username: handle.trim(),
        gender,
        heightFeet: Number(heightFeet),
        heightInches: Number(heightInches),
        weight: Number(weight),
        archetype: selectedArchetype.name,
      });
      localStorage.setItem('uba_operator_type', selectedArchetype.name);
      localStorage.setItem(ARCHETYPE_STORAGE_KEY, archetype);
      setActiveTab('exp');
    } catch (saveError) {
      console.error('Unable to save player onboarding build:', saveError);
      setError('Your build could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const launchPortal = async () => {
    if (!validAge || !division || !handle.trim()) {
      setError(ageError || 'Enter your age, select a division, and confirm your UBA handle.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await updateUser({
        age: parsedAge,
        division,
        handle: handle.trim(),
        username: handle.trim(),
        eligibilityVerified: true,
      });
      navigate(user.role === 'ascendite' ? '/ascendite-portal' : '/ascender-portal', { replace: true });
    } catch (saveError) {
      console.error('Unable to save protocol clearance:', saveError);
      setError('Your protocol clearance could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderEligibilityFields = () => (
    <section className="rounded-2xl border border-cyan-300/25 bg-cyan-400/5 p-5">
      <h2 className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Protocol Clearance</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-bold text-zinc-400">
          Age (14–25)
          <input
            aria-label="Age"
            type="number"
            min="14"
            max="25"
            step="1"
            required
            value={age}
            aria-invalid={Boolean(ageError)}
            aria-describedby={ageError ? 'age-validation-message' : undefined}
            onChange={(event) => setAge(event.target.value)}
            className="mt-2 w-full rounded-xl border border-zinc-700 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          />
          {ageError && <span id="age-validation-message" role="alert" className="mt-2 block text-xs text-red-300">{ageError}</span>}
        </label>

        <label className="text-xs font-bold text-zinc-400">
          UBA Handle
          <input
            aria-label="UBA Handle"
            type="text"
            required
            value={handle}
            onChange={(event) => setHandle(event.target.value)}
            className="mt-2 w-full rounded-xl border border-zinc-700 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          />
        </label>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-xs font-bold text-zinc-400">Division Protocol</legend>
          <div className="grid grid-cols-3 gap-2">
            {(['male', 'female', 'open'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={division === option}
                onClick={() => setDivision(option)}
                className={`rounded-xl border py-3 text-xs font-black uppercase tracking-widest transition ${division === option ? 'border-cyan-300 bg-cyan-400/15 text-cyan-200' : 'border-zinc-700 bg-black/30 text-zinc-500 hover:border-cyan-400/50'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );

  if (user.role === 'ascendite') {
    return (
      <main className="min-h-screen w-full bg-[#030711] px-4 py-8 text-white sm:px-6">
        <div className="mx-auto w-full max-w-2xl">
          <header className="mb-8 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-400">Ascendite Onboarding · Step 2</p>
            <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-cyan-200 sm:text-5xl">Protocol Clearance</h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">Confirm your age, division, and UBA handle to continue.</p>
          </header>
          {error && <p role="alert" className="mb-5 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-300">{error}</p>}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void launchPortal();
            }}
            className="space-y-6 rounded-3xl border border-cyan-300/30 bg-[#07101b]/95 p-5 shadow-[0_0_35px_rgba(34,211,238,.12)] sm:p-8"
          >
            {renderEligibilityFields()}
            <button type="submit" disabled={!validEligibility || saving} className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50">
              {saving ? 'Saving Clearance…' : 'Confirm Clearance & Continue'}
              {!saving && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#030711] px-4 py-8 text-white sm:px-6">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(6,182,212,.14),transparent_35%),radial-gradient(circle_at_75%_65%,rgba(217,70,239,.1),transparent_38%)]" />
      <div className="relative mx-auto w-full max-w-5xl">
        <header className="mb-8 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-400">Ascender Onboarding · Step 2</p>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-cyan-200 sm:text-5xl">Protocol Clearance &amp; Build</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">Confirm your eligibility, set your biometrics and archetype, then review your EXP drills.</p>
        </header>

        {error && <p role="alert" className="mb-5 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-300">{error}</p>}
        <div className="mb-6">{renderEligibilityFields()}</div>

        <nav aria-label="Onboarding steps" className="mx-auto mb-6 grid max-w-md grid-cols-2 rounded-xl border border-cyan-500/25 bg-black/50 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('build')}
            aria-current={activeTab === 'build' ? 'step' : undefined}
            className={`rounded-lg py-3 text-xs font-black uppercase tracking-widest transition ${activeTab === 'build' ? 'bg-cyan-400 text-slate-950' : 'text-zinc-500 hover:text-white'}`}
          >
            Biometrics & Archetype
          </button>
          <button
            type="button"
            disabled={activeTab !== 'exp'}
            aria-current={activeTab === 'exp' ? 'step' : undefined}
            className={`rounded-lg py-3 text-xs font-black uppercase tracking-widest transition ${activeTab === 'exp' ? 'bg-cyan-400 text-slate-950' : 'cursor-not-allowed text-zinc-700'}`}
          >
            EXP
          </button>
        </nav>

        {activeTab === 'build' ? (
          <form onSubmit={lockBuildAndOpenExp} className="space-y-6 rounded-3xl border border-cyan-300/30 bg-[#07101b]/95 p-5 shadow-[0_0_35px_rgba(34,211,238,.12)] sm:p-8">
            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Biometrics</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-2 text-xs font-bold text-zinc-400">Gender</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {(['male', 'female'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={gender === option}
                        onClick={() => setGender(option)}
                        className={`rounded-xl border py-3 text-xs font-black uppercase tracking-widest transition ${gender === option ? 'border-cyan-300 bg-cyan-400/15 text-cyan-200' : 'border-zinc-700 bg-black/30 text-zinc-500 hover:border-cyan-400/50'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 text-xs font-bold text-zinc-400">Height</legend>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] text-zinc-500">
                      Feet
                      <input
                        aria-label="Height feet"
                        type="number"
                        min="3"
                        max="8"
                        required
                        value={heightFeet}
                        onChange={(event) => setHeightFeet(event.target.value)}
                        className="mt-1 w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                    <label className="text-[10px] text-zinc-500">
                      Inches
                      <input
                        aria-label="Height inches"
                        type="number"
                        min="0"
                        max="11"
                        required
                        value={heightInches}
                        onChange={(event) => setHeightInches(event.target.value)}
                        className="mt-1 w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                  </div>
                </fieldset>

                <label className="text-xs font-bold text-zinc-400 sm:col-span-2">
                  Weight (lbs)
                  <input
                    aria-label="Weight in pounds"
                    type="number"
                    min="60"
                    max="500"
                    required
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                  />
                </label>
              </div>
            </section>

            <section>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">Select Your Playstyle Archetype</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ARCHETYPE_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = archetype === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setArchetype(option.id)}
                      className={`rounded-2xl border p-4 text-left transition ${isSelected ? 'border-cyan-300 bg-cyan-400/10 shadow-[0_0_20px_rgba(34,211,238,.12)]' : 'border-white/10 bg-black/25 hover:border-cyan-400/40'}`}
                    >
                      <Icon className={`mb-3 h-5 w-5 ${isSelected ? 'text-cyan-300' : 'text-zinc-500'}`} />
                      <span className="block text-sm font-black uppercase text-white">{option.name}</span>
                      <span className="mt-1 block text-[10px] uppercase tracking-wider text-zinc-500">{option.role}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <button type="submit" disabled={!validEligibility || !gender || saving} className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50">
              {saving ? 'Saving Build…' : 'Lock Build & View EXP'}
              {!saving && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        ) : (
          <section className="space-y-6 rounded-3xl border border-cyan-300/30 bg-[#07101b]/95 p-5 shadow-[0_0_35px_rgba(34,211,238,.12)] sm:p-8">
            <div className="rounded-2xl border border-cyan-300/30 bg-cyan-400/5 p-5">
              <div className="flex items-start gap-4">
                <ArchetypeIcon className="mt-1 h-6 w-6 shrink-0 text-cyan-300" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">Archetype Locked</p>
                  <h2 className="mt-2 text-2xl font-black uppercase">{selectedArchetype.name}</h2>
                  <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{selectedArchetype.role} · {heightFeet}&apos;{heightInches}&quot; · {weight} lbs · {gender}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-cyan-200">
                <Dumbbell className="h-4 w-4" />
                Locked Archetype Drills
              </h3>
              <ul className="mt-4 space-y-3">
                {selectedArchetype.drills.map((drill, index) => (
                  <li key={drill} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-4">
                    <span className="text-xs font-black text-cyan-400">0{index + 1}</span>
                    <span className="flex-1 text-sm font-bold text-white">{drill}</span>
                    <LockKeyhole className="h-4 w-4 text-zinc-600" aria-label="Locked" />
                  </li>
                ))}
              </ul>
            </div>

            <button type="button" onClick={() => void launchPortal()} disabled={!validEligibility || saving} className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50">
              {saving ? 'Saving Clearance…' : 'Confirm & Launch Portal'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
