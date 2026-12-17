import WireframePlayer from './WireframePlayer';

type LandingPortalProps = {
  onStartCareer: () => void;
  onBecomeFan: () => void;
};

function CourtLines() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      viewBox="0 0 1000 700"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="court-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g fill="none" stroke="#8cf8ff" strokeWidth="2" filter="url(#court-glow)">
        <path d="M0 170 L135 245 L135 700" opacity=".45" />
        <path d="M0 280 L72 302 L72 700" opacity=".35" />
        <path d="M0 390 L30 398 L30 700" opacity=".25" />
        <path d="M1000 170 L865 245 L865 700" opacity=".45" />
        <path d="M1000 280 L928 302 L928 700" opacity=".35" />
        <path d="M1000 390 L970 398 L970 700" opacity=".25" />

        <path d="M0 430 H1000" opacity=".35" />
        <path d="M0 570 H1000" opacity=".25" />
        <path d="M500 285 V700" opacity=".75" />
        <path d="M170 700 L500 285 L830 700" opacity=".22" />
        <path d="M300 700 L500 285 L700 700" opacity=".18" />
        <path d="M60 700 L500 285 L940 700" opacity=".16" />

        <path d="M250 700 C280 575 360 515 500 515 C640 515 720 575 750 700" />
        <path d="M360 700 C375 610 425 575 500 575 C575 575 625 610 640 700" opacity=".65" />
        <path d="M170 700 H830" opacity=".8" />
      </g>

      <g fill="none" stroke="#c8fbff" strokeWidth="3" filter="url(#court-glow)">
        <path d="M0 35 L110 130 L110 275 L0 235 Z" opacity=".55" />
        <path d="M0 92 H80 M0 157 H60 M0 222 H40" opacity=".6" />
        <path d="M1000 35 L890 130 L890 275 L1000 235 Z" opacity=".55" />
        <path d="M1000 92 H920 M1000 157 H940 M1000 222 H960" opacity=".6" />
      </g>

      <g fill="none" filter="url(#court-glow)">
        <ellipse cx="112" cy="264" rx="36" ry="13" stroke="#f0a4d7" strokeWidth="5" opacity=".72" />
        <path d="M78 265 C84 315 140 315 146 265" stroke="#f0a4d7" strokeWidth="2" opacity=".55" />
        <path d="M78 265 L63 216 H158 L146 265" stroke="#8cf8ff" strokeWidth="2" opacity=".55" />

        <ellipse cx="888" cy="264" rx="36" ry="13" stroke="#f0a4d7" strokeWidth="5" opacity=".9" />
        <path d="M854 265 C860 315 916 315 922 265" stroke="#f0a4d7" strokeWidth="2" opacity=".7" />
        <path d="M854 265 L839 216 H934 L922 265" stroke="#8cf8ff" strokeWidth="2" opacity=".7" />
        <ellipse cx="900" cy="151" rx="55" ry="112" stroke="#d8fdff" strokeWidth="6" opacity=".9" />
        <path d="M864 125 L916 161 L916 252 L864 221 Z" stroke="#8cf8ff" strokeWidth="3" opacity=".85" />
        <path d="M864 125 L890 78 L942 112 L916 161" stroke="#8cf8ff" strokeWidth="2" opacity=".65" />
      </g>
    </svg>
  );
}

function ActionButton({
  kind,
  onClick,
  children,
}: {
  kind: 'career' | 'fan';
  onClick: () => void;
  children: string;
}) {
  const career = kind === 'career';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex min-h-16 items-center justify-center gap-3 rounded-full border px-5 py-3 text-center text-xs font-black uppercase tracking-[0.1em] text-white transition hover:-translate-y-0.5 hover:brightness-125 active:translate-y-1 sm:text-sm ${
        career
          ? 'border-cyan-200/80 bg-[linear-gradient(180deg,rgba(45,225,255,.95),rgba(8,106,157,.92))] shadow-[0_0_18px_rgba(34,211,238,.8),inset_0_1px_0_rgba(255,255,255,.8)]'
          : 'border-fuchsia-200/80 bg-[linear-gradient(180deg,rgba(224,92,244,.95),rgba(105,28,151,.95))] shadow-[0_0_18px_rgba(217,70,239,.8),inset_0_1px_0_rgba(255,255,255,.8)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xl leading-none ${
          career ? 'border-cyan-100/70 text-cyan-50' : 'border-fuchsia-100/70 text-fuchsia-50'
        }`}
      >
        {career ? '♙' : '♛'}
      </span>
      <span>{children}</span>
    </button>
  );
}

export default function LandingPortal({ onStartCareer, onBecomeFan }: LandingPortalProps) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#02050d] p-2 font-sans text-white selection:bg-cyan-400 selection:text-slate-950 sm:p-3">
      <div
        className="relative mx-auto min-h-[calc(100svh-1rem)] max-w-[1200px] overflow-hidden rounded-xl border border-cyan-200/70 bg-[#02050d] shadow-[0_0_45px_rgba(0,229,255,.22),inset_0_0_45px_rgba(0,229,255,.06)] sm:min-h-[calc(100svh-1.5rem)]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,229,255,.14),transparent_47%),linear-gradient(180deg,#02040b_0%,#030915_100%)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(84,237,255,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(84,237,255,.13)_1px,transparent_1px)] [background-size:42px_42px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-15%] bottom-[-13%] h-[63%] origin-bottom bg-[linear-gradient(rgba(82,238,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(82,238,255,.3)_1px,transparent_1px)] [background-size:7%_13%] opacity-50 [transform:perspective(500px)_rotateX(57deg)]"
        />
        <CourtLines />

        <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between font-mono text-[8px] font-black uppercase tracking-[0.14em] text-cyan-200 sm:left-5 sm:right-5 sm:top-5 sm:text-[9px] sm:tracking-[0.18em]">
          <span className="rounded-md border border-cyan-400/40 bg-[#050a14]/80 px-3 py-2 shadow-[0_0_12px_rgba(0,229,255,.14)]">ASCEND ENGINE // INTERACTIVE 3D</span>
          <span className="rounded-md border border-cyan-400/25 bg-[#050a14]/80 px-3 py-2 text-cyan-300">LATENCY: 12MS // P-T-P ACTIVE</span>
        </div>

        <div className="absolute inset-x-0 top-[7%] z-[1] text-center">
          <h1 className="font-black uppercase leading-none tracking-[0.08em] text-cyan-100 drop-shadow-[0_0_18px_rgba(103,232,249,.6)] text-[clamp(3.4rem,10vw,7.5rem)]">
            ASCEND
          </h1>
          <p className="mt-1 font-mono text-[8px] font-black uppercase tracking-[0.35em] text-fuchsia-200 sm:text-[10px]">
            NEXT GEN OF B-BALL
          </p>
        </div>

        <WireframePlayer />

        <div className="absolute bottom-12 left-1/2 z-20 w-[min(92%,42rem)] -translate-x-1/2 rounded-2xl border border-cyan-300/25 bg-[#050b18]/75 p-2 shadow-[0_0_26px_rgba(0,229,255,.16)] backdrop-blur-sm sm:bottom-11 sm:p-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <ActionButton kind="career" onClick={onStartCareer}>
              START UR OWN CAREER
            </ActionButton>
            <ActionButton kind="fan" onClick={onBecomeFan}>
              BECOME A FAN
            </ActionButton>
          </div>
        </div>

        <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-200/60 bg-[#06101d]/90 px-4 py-1.5 font-mono text-[8px] font-black uppercase tracking-[0.18em] text-cyan-200 shadow-[0_0_12px_rgba(0,229,255,.25)] sm:text-[9px]">
          ◉ DRAG ORBIT TO ROTATE 360°
        </div>
      </div>
    </section>
  );
}