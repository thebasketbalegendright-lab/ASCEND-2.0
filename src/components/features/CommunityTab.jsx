import { useState } from 'react';

const UPCOMING_FEATURES = [
  {
    name: 'AscendiClips',
    label: 'Highlight Network',
    description: 'Capture, publish, and discover short-form basketball moments from verified UBA runs, players, and court nodes.',
    accent: '#00d4ff',
    icon: '▶',
  },
  {
    name: 'AscendiCast',
    label: 'Live Game Broadcasts',
    description: 'Follow live games, commentary, player stories, interviews, and court broadcasts from across the Ascend network.',
    accent: '#e879f9',
    icon: '◉',
  },
];

export function CommunityTab() {
  const [posts, setPosts] = useState([]);
  const [draft, setDraft] = useState('');
  const [featureRequests, setFeatureRequests] = useState([]);
  const [featureDraft, setFeatureDraft] = useState('');

  const handlePost = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setPosts((prev) => [
      { id: crypto.randomUUID(), author: 'You', tag: 'Your Node', text, time: 'Just now' },
      ...prev,
    ]);
    setDraft('');
  };

  const handleFeatureRequest = (e) => {
    e.preventDefault();
    const text = featureDraft.trim();
    if (!text) return;
    setFeatureRequests((prev) => [
      { id: crypto.randomUUID(), text, time: 'Submitted just now' },
      ...prev,
    ]);
    setFeatureDraft('');
  };

  return (
    <div className="animate-fade-in space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <span className="w-2.5 h-2.5 rounded-full bg-[#00d4ff] animate-pulse" />
        <h2 className="text-3xl font-black" style={{ fontFamily: "'Orbitron', sans-serif", color: '#00d4ff' }}>
          COMMUNITY
        </h2>
      </div>
      <p className="text-xs text-zinc-500 -mt-3">
        See what other Ascenders across the network are posting and share your own updates.
      </p>

      {/* Composer */}
      <form
        onSubmit={handlePost}
        className="rounded-2xl p-5"
        style={{ background: '#0d0d18', border: '1px solid #1e2035' }}
      >
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">Share an update</p>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What's happening in your run today?"
          rows={3}
          className="w-full rounded-xl p-3 text-sm font-medium text-white bg-[#0a0a12] border border-[#1a1f3a] focus:outline-none focus:border-cyan-500 transition-colors resize-none"
        />
        <div className="flex justify-end mt-3">
          <button
            type="submit"
            disabled={!draft.trim()}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs tracking-[0.15em] uppercase transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Post
          </button>
        </div>
      </form>

      {/* Feed */}
      {posts.length > 0 && <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-2xl p-5"
            style={{ background: '#0d0d18', border: '1px solid #1e2035' }}
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black text-black"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)' }}
                >
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-black text-white leading-none">{post.author}</p>
                  <p className="text-[10px] text-cyan-400/70 mt-1 uppercase tracking-wider">{post.tag}</p>
                </div>
              </div>
              <span className="text-[10px] text-zinc-600 shrink-0">{post.time}</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{post.text}</p>
          </div>
        ))}
      </div>}

      {/* Community feature requests */}
      <section className="rounded-2xl border border-cyan-400/20 bg-[#0d0d18] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.28em] text-cyan-300">Help Shape UBA</p>
            <h3 className="mt-2 text-2xl font-black uppercase text-white">Request A Feature</h3>
            <p className="mt-2 text-xs leading-5 text-zinc-500">Tell us what would make the player or fan experience better.</p>
          </div>
          <span className="w-fit rounded-full border border-cyan-400/20 bg-cyan-500/5 px-3 py-1.5 text-[8px] font-black uppercase tracking-widest text-cyan-400">Community Input</span>
        </div>

        <form onSubmit={handleFeatureRequest} className="mt-5">
          <label htmlFor="community-feature-request" className="sr-only">Describe your feature request</label>
          <textarea
            id="community-feature-request"
            value={featureDraft}
            onChange={(e) => setFeatureDraft(e.target.value)}
            placeholder="What should UBA build next?"
            rows={3}
            maxLength={500}
            className="w-full resize-none rounded-xl border border-[#1a1f3a] bg-[#0a0a12] p-3 text-sm font-medium text-white placeholder:text-zinc-600 focus:border-cyan-500 focus:outline-none"
          />
          <div className="mt-3 flex items-center justify-between gap-4">
            <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-700">{featureDraft.length} / 500</span>
            <button type="submit" disabled={!featureDraft.trim()} className="rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2.5 text-xs font-black uppercase tracking-[0.15em] text-black transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">Submit Request</button>
          </div>
        </form>

        {featureRequests.length > 0 && (
          <div className="mt-5 space-y-2 border-t border-white/5 pt-5">
            <p className="mb-3 text-[9px] font-black uppercase tracking-[0.22em] text-zinc-600">Your Community Requests</p>
            {featureRequests.map((request) => (
              <div key={request.id} className="flex items-start gap-3 rounded-xl border border-white/5 bg-black/30 p-4">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 text-[10px] font-black text-cyan-300">✓</span>
                <div>
                  <p className="text-sm leading-6 text-zinc-300">{request.text}</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-zinc-700">{request.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2027 Roadmap */}
      <section className="relative overflow-hidden rounded-2xl border border-fuchsia-400/25 bg-[#0d0d18] p-5 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(6,182,212,.12),transparent_34%),radial-gradient(circle_at_85%_85%,rgba(217,70,239,.12),transparent_34%)]" />
        <div className="relative">
          <div className="flex flex-col justify-between gap-3 border-b border-white/5 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-300">UBA Roadmap</p>
              <h3 className="mt-2 text-2xl font-black uppercase text-white sm:text-3xl">Upcoming Features</h3>
            </div>
            <div className="w-fit rounded-full border border-fuchsia-400/35 bg-fuchsia-500/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300">Arriving 2027</div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {UPCOMING_FEATURES.map((feature) => (
              <article key={feature.name} className="group rounded-2xl border border-white/10 bg-black/35 p-5 transition hover:-translate-y-1 hover:border-white/20">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border text-lg font-black" style={{ borderColor: `${feature.accent}66`, background: `${feature.accent}14`, color: feature.accent, boxShadow: `0 0 18px ${feature.accent}22` }}>{feature.icon}</div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[8px] font-black uppercase tracking-widest text-zinc-500">In Development</span>
                </div>
                <p className="mt-5 text-[9px] font-black uppercase tracking-[0.22em]" style={{ color: feature.accent }}>{feature.label}</p>
                <h4 className="mt-1 text-xl font-black uppercase text-white">{feature.name}</h4>
                <p className="mt-3 text-sm leading-6 text-zinc-500">{feature.description}</p>
                <div className="mt-5 h-1 overflow-hidden rounded-full bg-zinc-900"><div className="h-full w-1/3 rounded-full" style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CommunityTab;
