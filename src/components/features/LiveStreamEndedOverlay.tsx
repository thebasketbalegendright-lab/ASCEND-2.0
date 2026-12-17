type Props = {
  onBackToCommunity: () => void;
};

export function LiveStreamEndedOverlay({ onBackToCommunity }: Props) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#070c14] p-6 text-center">
      <h3 className="text-sm font-black uppercase tracking-[0.18em] text-cyan-100">Live stream ended</h3>
      <p className="mt-2 text-xs text-slate-400">Thanks for watching.</p>
      <button
        type="button"
        onClick={onBackToCommunity}
        className="mt-5 rounded-lg border border-cyan-300/50 bg-cyan-300 px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-950 transition hover:bg-cyan-200"
      >
        Back to Community
      </button>
    </div>
  );
}
