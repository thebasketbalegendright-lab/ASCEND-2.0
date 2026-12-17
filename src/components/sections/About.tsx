import {
  Activity,
  BadgeCheck,
  Crosshair,
  Database,
  MapPinned,
  Radio,
  Ruler,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';

export function About() {
  const specs = [
    {
      label: 'Real-World Sync',
      value: '100%',
      icon: Radio,
    },
    {
      label: 'Merit Rating Engine',
      value: 'Active',
      icon: Activity,
    },
    {
      label: 'Court Node Coverage',
      value: 'Live',
      icon: MapPinned,
    },
    {
      label: 'Archetype Calibration',
      value: 'Multi-Tier',
      icon: Crosshair,
    },
  ];

  const modules = [
    {
      code: 'MODULE_01',
      icon: Ruler,
      title: 'Physical Telemetry & Calibration',
      description: (
        <>
          Real hoopers map their <strong className="text-white">height, wingspan, position, and playstyle</strong> into a
          living player build. Calibrate an identity such as <strong className="text-cyan-300">POA Lockdown</strong>,
          <strong className="text-cyan-300"> Floor General</strong>, or another court-tested archetype that reflects
          how you actually impact the game.
        </>
      ),
    },
    {
      code: 'MODULE_02',
      icon: MapPinned,
      title: 'Court Node Network',
      description: (
        <>
          Physical parks become <strong className="text-white">connected digital lobbies</strong>. Discover open runs,
          check into local court nodes, enter live sessions, and build a verified game history tied to the places
          where your basketball story happens.
        </>
      ),
    },
    {
      code: 'MODULE_03',
      icon: Trophy,
      title: 'Merit-Based Progression',
      description: (
        <>
          Your rank is earned through <strong className="text-white">real-world participation, performance, and
          reputation</strong>. The Merit Rating Engine tracks your ascent independently from traditional fantasy
          sports—this is progression for the athletes putting in work on actual courts.
        </>
      ),
    },
    {
      code: 'MODULE_04',
      icon: Users,
      title: 'Fan & Community Backing',
      description: (
        <>
          Fans become active members of the network by <strong className="text-white">discovering, following, and
          backing local hoopers</strong>. Community support powers player visibility, strengthens local basketball,
          and helps athletes unlock real-world gear for the next run.
        </>
      ),
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#05070b] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,211,238,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-16 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl animate-fade-in">
        <header className="mb-10 border-b border-cyan-500/20 pb-8">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan-300" />
              <span className="text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
                UBA System Dossier
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-600">
              Network Status // Online
            </span>
          </div>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.3em] text-fuchsia-400">
            System Mission / Core Directive
          </p>
          <h1 className="max-w-5xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Blacktop culture.
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-500 bg-clip-text text-transparent">
              Digitized ascension.
            </span>
          </h1>
          <p className="mt-7 max-w-4xl text-base leading-8 text-slate-300 sm:text-lg">
            The <strong className="text-white">Uplifting Basketball Association</strong> bridges the raw energy of
            physical blacktop pickup culture with the <strong className="text-cyan-300">Ascend Network</strong>—a
            digitized, merit-based ranking system built for real hoopers. Every check-in, matchup, and verified run
            becomes progression data, transforming local courts into a connected arena where your game creates your
            identity, your reputation, and your path upward.
          </p>
        </header>

        <section className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <Database className="h-4 w-4 text-cyan-300" />
            <h2 className="font-mono text-xs font-black uppercase tracking-[0.25em] text-cyan-300">
              Platform Player Stats / Specs
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/40 to-transparent" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {specs.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="group relative overflow-hidden rounded-xl border border-cyan-500/25 bg-slate-950/80 p-5 shadow-[0_0_24px_rgba(34,211,238,0.06)] transition hover:border-cyan-300/60"
              >
                <div className="absolute right-0 top-0 h-16 w-16 bg-cyan-400/5 blur-2xl transition group-hover:bg-cyan-400/15" />
                <Icon className="mb-6 h-5 w-5 text-cyan-400" />
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <strong className="font-mono text-lg uppercase text-white">{value}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-center gap-3">
            <Zap className="h-4 w-4 text-fuchsia-400" />
            <h2 className="font-mono text-xs font-black uppercase tracking-[0.25em] text-fuchsia-300">
              Core Features / Abilities & System Modules
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-fuchsia-500/40 to-transparent" />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {modules.map(({ code, icon: Icon, title, description }) => (
              <article
                key={code}
                className="group relative rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/95 to-slate-900/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10">
                    <Icon className="h-5 w-5 text-cyan-300" />
                  </div>
                  <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-slate-600">{code}</span>
                </div>
                <h3 className="mb-3 text-xl font-black uppercase tracking-tight text-white">{title}</h3>
                <p className="text-sm leading-7 text-slate-400">{description}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-400/40 via-fuchsia-500/20 to-transparent" />
              </article>
            ))}
          </div>
        </section>

        <section className="relative mt-12 overflow-hidden rounded-2xl border border-cyan-300/40 bg-cyan-400/[0.07] p-7 shadow-[0_0_45px_rgba(34,211,238,0.1)] sm:p-10">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-fuchsia-300" />
                <p className="font-mono text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300">
                  System Directive / Call to Action
                </p>
              </div>
              <p className="max-w-4xl text-xl font-black uppercase leading-snug text-white sm:text-2xl">
                Lock in your build. Check into your local node.{' '}
                <strong className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                  Ascend the ranks.
                </strong>
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              <BadgeCheck className="h-5 w-5" />
              Access Granted
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
