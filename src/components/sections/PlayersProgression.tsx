import { ArrowRight, BarChart3, Crosshair, ShieldCheck, Sparkles, Target, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const progressionSteps = [
  {
    number: '01',
    title: 'Choose Your Build',
    description: 'Set your position, physical profile, and archetype. Your build defines how you begin—not how high you can rise.',
    icon: Crosshair,
  },
  {
    number: '02',
    title: 'Create Verified Merit',
    description: 'Compete in recorded runs, finish training objectives, check in at court nodes, and produce results that can be verified.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Develop Your Game',
    description: 'Merit rewards consistency, growth, team impact, and execution—not popularity or empty highlights.',
    icon: BarChart3,
  },
  {
    number: '04',
    title: 'Unlock The Next Level',
    description: 'Strong performance opens tougher competition, higher standing, recognition, and new opportunities across the UBA network.',
    icon: Trophy,
  },
];

const meritSignals = [
  'Verified game performance',
  'Training objective completion',
  'Court attendance and consistency',
  'Position-specific impact',
  'Sportsmanship and team contribution',
  'Growth over time',
];

export function PlayersProgression() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#03070b] px-5 pb-20 pt-36 text-white sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(34,211,238,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.04)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(6,182,212,.17),transparent_30%),radial-gradient(circle_at_82%_64%,rgba(217,70,239,.09),transparent_28%)]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="max-w-4xl">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-cyan-300">
            <Sparkles className="h-4 w-4" />
            The Ascender Path
          </div>
          <h1 className="mt-5 text-5xl font-black uppercase leading-[.9] tracking-tight sm:text-7xl lg:text-8xl">
            Players Rise
            <span className="mt-2 block text-transparent [-webkit-text-stroke:1px_#67e8f9] drop-shadow-[0_0_18px_rgba(34,211,238,.45)]">Through Merit.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-400">
            Every Ascender starts with an archetype, but no player is trapped inside a label. UBA progression is earned through verified work, measurable growth, and real impact on the court.
          </p>
        </header>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {progressionSteps.map(({ number, title, description, icon: Icon }, index) => (
            <article key={title} className="group relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-black/45 p-6 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:shadow-[0_0_30px_rgba(6,182,212,.1)]">
              <div aria-hidden="true" className="absolute right-0 top-0 h-28 w-28 bg-cyan-400/5 blur-3xl transition group-hover:bg-cyan-400/10" />
              <div className="relative flex items-start gap-5">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${index === progressionSteps.length - 1 ? 'border-amber-300/50 bg-amber-400/10 text-amber-300' : 'border-cyan-300/35 bg-cyan-400/10 text-cyan-300'}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-600">Stage {number}</p>
                  <h2 className="mt-1 text-xl font-black uppercase tracking-tight">{title}</h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-500">{description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 via-black/60 to-fuchsia-500/5 p-6 sm:p-8 lg:grid-cols-[1fr_.8fr]">
          <div>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-cyan-300" />
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-300">What Creates Merit</p>
            </div>
            <h2 className="mt-4 text-3xl font-black uppercase sm:text-4xl">Proof Over Hype.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">Merit is a living record of what a player does, how consistently they do it, and how their game develops. Highlights can get attention. Verified progress creates advancement.</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {meritSignals.map((signal) => (
                <div key={signal} className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[.025] px-4 py-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-300">{signal}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-amber-300/25 bg-black/45 p-6">
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-amber-300">Your Archetype Is The Start</p>
            <p className="mt-4 text-2xl font-black uppercase leading-tight">Floor General. Lockdown. High-Flyer. Shot Creator.</p>
            <p className="mt-4 text-sm leading-6 text-zinc-500">Your archetype gives your development a direction. Your merit determines where that direction takes you.</p>
            <button onClick={() => navigate('/auth?role=ascender&mode=signup')} className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-cyan-100/70 border-b-[5px] border-b-cyan-800 bg-gradient-to-r from-cyan-500 via-cyan-300 to-amber-300 px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-slate-950 shadow-[0_0_24px_rgba(6,182,212,.25)] transition hover:brightness-110 active:translate-y-1 active:border-b">
              Start Your Career <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}