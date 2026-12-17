import { useState } from 'react';
import { Clock3, Coins, Eye, Scissors, Sparkles, Tag, Video } from 'lucide-react';

export type ClipRequest = {
  id: number;
  title: string;
  tags: string[];
  duration: 15 | 30 | 60;
};

export type RecentAscendiClip = ClipRequest & {
  createdAt: string;
  views: number;
  boosted: boolean;
};

type AscendiClipsPanelProps = {
  isLive: boolean;
  isCreating: boolean;
  recentClips: RecentAscendiClip[];
  className?: string;
  onCreateClip: (request: ClipRequest) => void;
  onBoostClip?: (clip: RecentAscendiClip, amount: number) => Promise<void> | void;
};

export default function AscendiClipsPanel({
  isLive,
  isCreating,
  recentClips,
  className = 'xl:w-[330px] xl:shrink-0',
  onCreateClip,
  onBoostClip,
}: AscendiClipsPanelProps) {
  const [duration, setDuration] = useState<15 | 30 | 60>(15);
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [status, setStatus] = useState('');

  const createClip = () => {
    const trimmedTitle = title.trim();
    if (!isLive) {
      setStatus('Start the broadcast before creating a clip.');
      return;
    }
    if (!trimmedTitle) {
      setStatus('Add a clip title first.');
      return;
    }
    onCreateClip({
      id: Date.now(),
      title: trimmedTitle,
      tags: tags.split(/[\s,]+/).filter(Boolean).map((tag) => tag.startsWith('#') ? tag : `#${tag}`),
      duration,
    });
    setStatus(`Capturing the next ${duration} seconds…`);
    setTitle('');
    setTags('');
  };

  const boostClip = async (clip: RecentAscendiClip) => {
    if (!onBoostClip) {
      setStatus('Connect a UBA Token wallet to boost clips.');
      return;
    }
    try {
      await onBoostClip(clip, 100);
      setStatus('Clip boosted to the Community feed.');
    } catch {
      setStatus('The clip boost could not be completed.');
    }
  };

  return (
    <aside className={`flex h-full min-h-[520px] w-full flex-col border border-cyan-400/30 bg-[#050d16]/95 shadow-[0_0_24px_rgba(34,211,238,0.12)] backdrop-blur-xl ${className}`}>
      <header className="flex items-center justify-between border-b border-cyan-400/20 px-4 py-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white">Ascendiclips</p>
          <p className="mt-1 text-[8px] font-bold uppercase tracking-wider text-cyan-400">Centura Parc Live</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center border border-cyan-300/50 bg-cyan-400/10">
          <Scissors className="h-4 w-4 text-cyan-200" />
        </div>
      </header>

      <div className="space-y-3 border-b border-cyan-400/20 p-3">
        <div>
          <div className="mb-2 flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-slate-500">
            <span>Clip length</span><span className="text-cyan-300">{duration}s</span>
          </div>
          <div className="relative mb-2 h-1 overflow-hidden bg-slate-800">
            <div className={`h-full bg-cyan-300 shadow-[0_0_10px_#67e8f9] transition-all ${duration === 15 ? 'w-1/4' : duration === 30 ? 'w-1/2' : 'w-full'}`} />
          </div>
          <div className="grid grid-cols-3 gap-1">
            {([15, 30, 60] as const).map((seconds) => (
              <button key={seconds} type="button" onClick={() => setDuration(seconds)} className={`border py-1.5 text-[8px] font-black ${duration === seconds ? 'border-cyan-300 bg-cyan-400/15 text-cyan-200' : 'border-slate-700 text-slate-500 hover:text-white'}`}>{seconds} SEC</button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1 text-[8px] font-black uppercase tracking-widest text-slate-500"><Video className="h-3 w-3" />Clip title</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={80} placeholder="Name this moment" className="w-full border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-[10px] text-white outline-none transition focus:border-cyan-300 placeholder:text-slate-700" />
        </label>
        <label className="block">
          <span className="mb-1.5 flex items-center gap-1 text-[8px] font-black uppercase tracking-widest text-slate-500"><Tag className="h-3 w-3" />Tags optional</span>
          <input value={tags} onChange={(event) => setTags(event.target.value)} placeholder="#AnkleBreaker #GameWinner" className="w-full border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-[10px] text-white outline-none transition focus:border-cyan-300 placeholder:text-slate-700" />
        </label>
        <button type="button" onClick={createClip} disabled={isCreating} className="flex w-full items-center justify-center gap-2 border border-cyan-200 bg-cyan-400 py-2.5 text-[9px] font-black uppercase tracking-widest text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.25)] transition hover:bg-cyan-300 disabled:opacity-50">
          <Scissors className="h-3.5 w-3.5" />{isCreating ? 'Creating Clip…' : 'Create Clip'}
        </button>
        {status && <p className="text-center text-[8px] font-bold text-slate-400">{status}</p>}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[9px] font-black uppercase tracking-widest text-white">Recent Clips</p>
          <span className="flex items-center gap-1 text-[8px] font-bold uppercase text-emerald-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />Live</span>
        </div>
        <div className="space-y-2">
          {recentClips.length === 0 ? (
            <div className="border border-dashed border-slate-700 px-4 py-8 text-center">
              <Sparkles className="mx-auto h-5 w-5 text-cyan-500" />
              <p className="mt-2 text-[9px] font-black uppercase text-slate-400">No clips this session</p>
              <p className="mt-1 text-[8px] text-slate-600">Create the first Centura Parc highlight.</p>
            </div>
          ) : recentClips.map((clip) => (
            <article key={clip.id} className="border border-slate-800 bg-slate-950/70 p-2.5">
              <div className="flex gap-2.5">
                <div className="flex h-14 w-20 shrink-0 items-center justify-center border border-cyan-400/20 bg-cyan-400/5"><Video className="h-5 w-5 text-cyan-500" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] font-black text-white">{clip.title}</p>
                  <p className="mt-1 flex items-center gap-2 text-[8px] text-slate-500"><span className="flex items-center gap-1"><Eye className="h-3 w-3" />{clip.views}</span><span className="flex items-center gap-1"><Clock3 className="h-3 w-3" />{clip.duration}s</span></p>
                  <p className="mt-1 truncate text-[8px] text-cyan-500">{clip.tags.join(' ') || '#CenturaParc'}</p>
                </div>
              </div>
              <button type="button" onClick={() => boostClip(clip)} className="mt-2 flex w-full items-center justify-center gap-1.5 border border-amber-300/40 bg-amber-400/10 py-1.5 text-[8px] font-black uppercase tracking-wider text-amber-200 hover:bg-amber-400/20"><Coins className="h-3 w-3" />Boost with 100 UBA Tokens</button>
            </article>
          ))}
        </div>
      </div>
    </aside>
  );
}