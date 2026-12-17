import { ArrowRight, Gift, Heart, MessageCircle, Play, Share2, Star, Trophy, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const pointActions = [
  { label: 'Watch games & streams', points: '+10', icon: Play },
  { label: 'Like & react', points: '+5', icon: Heart },
  { label: 'Comment', points: '+10', icon: MessageCircle },
  { label: 'Share moments', points: '+15', icon: Share2 },
  { label: 'Support players', points: '+25', icon: Star },
  { label: 'Daily court check-in', points: '+20', icon: Zap },
];

const fanJourney = [
  { step: '01', title: 'Choose Your Persona', detail: 'Start as a Scout, Hype Engine, or Court Analyst and personalize the action you want to follow.' },
  { step: '02', title: 'Show Up & Engage', detail: 'Watch games, react to moments, join conversations, share highlights, and support rising players.' },
  { step: '03', title: 'Earn Fan Points', detail: 'Every eligible action adds points to your supporter profile and moves your level meter forward.' },
  { step: '04', title: 'Level Up', detail: 'Every 100 Fan Points advances your level and builds your standing across the Ascendite network.' },
];

export function FansProgression() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#06030a] px-5 pb-20 pt-36 text-white sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(217,70,239,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,.035)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(217,70,239,.18),transparent_31%),radial-gradient(circle_at_80%_62%,rgba(245,158,11,.1),transparent_28%)]" />

      <div className="relative mx-auto max-w-6xl">
        <header className="max-w-4xl">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-fuchsia-300">
            <Heart className="h-4 w-4 fill-fuchsia-300" />
            The Ascendite Path
          </div>
          <h1 className="mt-5 text-5xl font-black uppercase leading-[.9] tracking-tight sm:text-7xl lg:text-8xl">
            Fans Fuel
            <span className="mt-2 block text-transparent [-webkit-text-stroke:1px_#e879f9] drop-shadow-[0_0_18px_rgba(232,121,249,.5)]">The Rise.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-400">
            Ascendites turn real support into progression. Engage with the game, help players get seen, earn Fan Points, and level up your identity in the UBA network.
          </p>
        </header>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {fanJourney.map((item, index) => (
            <article key={item.title} className="group relative overflow-hidden rounded-2xl border border-fuchsia-400/20 bg-black/45 p-6 transition hover:-translate-y-1 hover:border-fuchsia-300/50 hover:shadow-[0_0_30px_rgba(217,70,239,.1)]">
              <div className="flex items-start gap-5">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-xs font-black ${index === fanJourney.length - 1 ? 'border-amber-300/55 bg-amber-400/10 text-amber-300' : 'border-fuchsia-300/35 bg-fuchsia-400/10 text-fuchsia-300'}`}>{item.step}</div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-600">Fan Stage</p>
                  <h2 className="mt-1 text-xl font-black uppercase tracking-tight">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-500">{item.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-fuchsia-400/30 bg-gradient-to-br from-fuchsia-500/10 via-black/60 to-amber-400/5 p-6 sm:p-8 lg:grid-cols-[1fr_.78fr]">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 fill-amber-300 text-amber-300" />
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-300">Ways To Earn</p>
            </div>
            <h2 className="mt-4 text-3xl font-black uppercase sm:text-4xl">Support Creates Points.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">Your activity builds a visible supporter record. The more consistently you contribute to the basketball community, the faster your fan level grows.</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {pointActions.map(({ label, points, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[.025] px-4 py-3">
                  <Icon className="h-4 w-4 shrink-0 text-fuchsia-300" />
                  <span className="flex-1 text-[11px] font-bold uppercase tracking-wider text-zinc-300">{label}</span>
                  <span className="text-[10px] font-black text-amber-300">{points} FP</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-amber-300/25 bg-black/45 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-amber-300">Level Preview</p>
                <p className="mt-2 text-xl font-black uppercase">Rising Fan</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-fuchsia-400 bg-fuchsia-500/10 text-2xl font-black shadow-[0_0_20px_rgba(217,70,239,.45)]">3</div>
            </div>
            <div className="mt-6 flex items-center justify-between text-[9px] font-black uppercase tracking-widest"><span className="text-zinc-500">250 FP</span><span className="text-fuchsia-300">50 to Level 4</span></div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800"><div className="h-full w-1/2 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-amber-300 shadow-[0_0_10px_#d946ef]" /></div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-white/5 bg-white/[.025] p-3"><Trophy className="mx-auto h-5 w-5 text-amber-300" /><p className="mt-2 text-[8px] font-black uppercase text-zinc-400">Rank</p></div>
              <div className="rounded-lg border border-white/5 bg-white/[.025] p-3"><Star className="mx-auto h-5 w-5 text-fuchsia-300" /><p className="mt-2 text-[8px] font-black uppercase text-zinc-400">Badges</p></div>
              <div className="rounded-lg border border-white/5 bg-white/[.025] p-3"><Gift className="mx-auto h-5 w-5 text-cyan-300" /><p className="mt-2 text-[8px] font-black uppercase text-zinc-400">Drops</p></div>
            </div>
            <p className="mt-5 text-xs leading-5 text-zinc-500">Each 100 FP moves you up one fan level. Keep showing up to build rank and unlock new badges and network rewards.</p>
            <button onClick={() => navigate('/auth?role=ascendite&mode=signup')} className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-fuchsia-100/70 border-b-[5px] border-b-violet-800 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(217,70,239,.3)] transition hover:brightness-110 active:translate-y-1 active:border-b">
              Become A Fan <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}