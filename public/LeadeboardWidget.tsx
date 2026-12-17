import { useMemo, useState } from 'react';
import { Search, Flame, Shield, Zap, Server, Award, ChevronRight, X } from 'lucide-react';

const INITIAL_PLAYERS = [
  { rank: 1, handle: '@T_Sniper_SG', pos: 'SG', meritPts: 2840, hype: 1420, openRunsWon: 38, node: 'NODE-US-EAST-01', ping: '12ms', uptime: '99.98%', poaDef: 94, threePct: 46.2, trend: '+120 pts this week' },
  { rank: 2, handle: '@MVance_PG', pos: 'PG', meritPts: 2715, hype: 1890, openRunsWon: 42, node: 'NODE-US-EAST-02', ping: '18ms', uptime: '99.95%', poaDef: 91, threePct: 42.8, trend: '+95 pts this week' },
  { rank: 3, handle: '@D_Booker_PG', pos: 'PG', meritPts: 2590, hype: 1105, openRunsWon: 31, node: 'NODE-US-SOUTH-01', ping: '22ms', uptime: '99.91%', poaDef: 88, threePct: 44.1, trend: '+80 pts this week' },
  { rank: 4, handle: '@J_Wall_SF', pos: 'SF', meritPts: 2420, hype: 960, openRunsWon: 29, node: 'NODE-US-WEST-01', ping: '34ms', uptime: '99.89%', poaDef: 96, threePct: 38.5, trend: '+110 pts this week' },
  { rank: 5, handle: '@K_Lockdown_C', pos: 'C', meritPts: 2310, hype: 840, openRunsWon: 27, node: 'NODE-EU-CENTRAL', ping: '88ms', uptime: '99.85%', poaDef: 97, threePct: 31.0, trend: '+65 pts this week' },
  { rank: 6, handle: '@A_Flash_PF', pos: 'PF', meritPts: 2180, hype: 720, openRunsWon: 24, node: 'NODE-US-EAST-03', ping: '15ms', uptime: '99.92%', poaDef: 85, threePct: 39.4, trend: '+45 pts this week' },
];

const NODE_RANKINGS = [
  { rank: 1, node: 'NODE-US-EAST-01', handle: '@T_Sniper_SG', meritPts: 2840, ping: '12ms', uptime: '99.98%', status: 'APEX ARCHON', load: '32%' },
  { rank: 2, node: 'NODE-US-EAST-03', handle: '@A_Flash_PF', meritPts: 2180, ping: '15ms', uptime: '99.92%', status: 'OPTIMAL', load: '41%' },
  { rank: 3, node: 'NODE-US-EAST-02', handle: '@MVance_PG', meritPts: 2715, ping: '18ms', uptime: '99.95%', status: 'QUANTUM CORE', load: '58%' },
  { rank: 4, node: 'NODE-US-SOUTH-01', handle: '@D_Booker_PG', meritPts: 2590, ping: '22ms', uptime: '99.91%', status: 'ONLINE', load: '64%' },
  { rank: 5, node: 'NODE-US-WEST-01', handle: '@J_Wall_SF', meritPts: 2420, ping: '34ms', uptime: '99.89%', status: 'ONLINE', load: '71%' },
];

export function LeaderboardWidget() {
  const [activeTab, setActiveTab] = useState('merit'); // 'merit', 'hype', 'nodes'
  const [search, setSearch] = useState('');
  const [posFilter, setPosFilter] = useState('ALL');
  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleHypeIncrement = (e, handle) => {
    e.stopPropagation();
    setPlayers(prev =>
      prev.map(p => p.handle === handle ? { ...p, hype: p.hype + 1 } : p)
    );
  };

  const filteredPlayers = useMemo(() => {
    const list = [...players];

    if (activeTab === 'merit') {
      list.sort((a, b) => b.meritPts - a.meritPts);
    } else if (activeTab === 'hype') {
      list.sort((a, b) => b.hype - a.hype);
    }

    return list.filter(p => {
      const matchesSearch = p.handle.toLowerCase().includes(search.toLowerCase());
      const matchesPos = posFilter === 'ALL' || p.pos === posFilter;
      return matchesSearch && matchesPos;
    });
  }, [players, activeTab, search, posFilter]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-neutral-950 border border-cyan-500/30 rounded-2xl p-6 text-neutral-100 shadow-2xl shadow-cyan-950/40 relative overflow-hidden font-sans">
      {/* Background Accent Glows */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-neutral-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
            <Shield className="w-4 h-4" /> ASCEND NETWORK LEADERBOARD
          </div>
          <h2 className="text-2xl font-black italic tracking-wide text-white mt-1">
            NETWORK RANKINGS
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 bg-neutral-900/80 p-1.5 rounded-xl border border-neutral-800">
          <button
            onClick={() => setActiveTab('merit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'merit'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-sm shadow-cyan-500/30'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            MERIT PTS
          </button>

          <button
            onClick={() => setActiveTab('hype')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'hype'
                ? 'bg-pink-500/20 text-pink-300 border border-pink-400/50 shadow-sm shadow-pink-500/30'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-pink-400" />
            HYPE LEADERS
          </button>

          <button
            onClick={() => setActiveTab('nodes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'nodes'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-400/50 shadow-sm shadow-purple-500/30'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Server className="w-3.5 h-3.5 text-purple-400" />
            NODE RANKINGS
          </button>
        </div>
      </div>

      {/* Filter Bar (Only show for Merit and Hype tabs) */}
      {activeTab !== 'nodes' && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-5">
          {/* Search by Username */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-neutral-500" />
            <input
              type="text"
              placeholder="Filter by @username..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-neutral-900/90 border border-neutral-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-cyan-500/60 transition-all"
            />
          </div>

          {/* Position Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['ALL', 'PG', 'SG', 'SF', 'PF', 'C'].map(pos => (
              <button
                key={pos}
                onClick={() => setPosFilter(pos)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all ${
                  posFilter === pos
                    ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TABLE DATA */}
      <div className="space-y-2">
        {activeTab === 'nodes' ? (
          /* Node Rankings View */
          NODE_RANKINGS.map((n, idx) => (
            <div
              key={n.node}
              onClick={() => setSelectedItem({ type: 'node', data: n })}
              className="flex items-center justify-between bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800/80 hover:border-purple-500/40 p-3 rounded-xl transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 text-center font-mono font-bold text-xs text-neutral-500 group-hover:text-purple-400">
                  #{idx + 1}
                </span>
                <div>
                  <div className="text-sm font-bold font-mono text-purple-300 flex items-center gap-2">
                    {n.node}
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      {n.status}
                    </span>
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    Anchor: <span className="text-cyan-400 font-semibold">{n.handle}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-xs font-mono text-cyan-400 font-bold">{n.meritPts} MERIT PTS</div>
                  <div className="text-[10px] text-neutral-500">Latency: {n.ping}</div>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-mono text-green-400">{n.uptime}</div>
                  <div className="text-[10px] text-neutral-500">Load: {n.load}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))
        ) : (
          /* Hooper Rankings View (Sorted by Merit Points or Hype) */
          filteredPlayers.map((p, idx) => {
            const displayRank = idx + 1;
            return (
              <div
                key={p.handle}
                onClick={() => setSelectedItem({ type: 'player', data: p })}
                className="flex items-center justify-between bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800/80 hover:border-cyan-500/40 p-3 rounded-xl transition-all cursor-pointer group"
              >
                {/* Left: Rank & Username */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs border ${
                      displayRank === 1
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm shadow-amber-500/30'
                        : displayRank === 2
                        ? 'bg-slate-300/20 text-slate-200 border-slate-300/50'
                        : displayRank === 3
                        ? 'bg-amber-700/20 text-amber-500 border-amber-700/50'
                        : 'bg-neutral-900 text-neutral-500 border-neutral-800'
                    }`}
                  >
                    #{displayRank}
                  </div>

                  <div>
                    <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                      {p.handle}
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-neutral-800 text-cyan-400 border border-neutral-700">
                        {p.pos}
                      </span>
                    </div>
                    <div className="text-[10px] text-neutral-500 font-mono mt-0.5">
                      Node: {p.node}
                    </div>
                  </div>
                </div>

                {/* Right: Stats & Quick Hype */}
                <div className="flex items-center gap-5">
                  {/* Merit Points Display */}
                  <div className="text-right">
                    <div className="text-xs font-mono font-black text-cyan-300 flex items-center justify-end gap-1">
                      <Zap className="w-3 h-3 text-cyan-400 fill-cyan-400" />
                      {p.meritPts.toLocaleString()} PTS
                    </div>
                    <div className="text-[10px] text-neutral-500">{p.trend}</div>
                  </div>

                  {/* Flame Hype Button */}
                  <button
                    onClick={(e) => handleHypeIncrement(e, p.handle)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-neutral-900 border border-pink-500/30 hover:border-pink-400 hover:bg-pink-500/10 text-pink-400 transition-all active:scale-95"
                  >
                    <Flame className="w-3.5 h-3.5 fill-pink-500" />
                    <span className="text-xs font-bold font-mono">{p.hype}</span>
                  </button>

                  <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* INSPECTOR DRAWER / MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-950 border border-cyan-500/40 rounded-2xl max-w-md w-full p-6 relative shadow-2xl shadow-cyan-500/20">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedItem.type === 'player' ? (
              <div>
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase">
                  <Shield className="w-4 h-4" /> HOOPER PROFILE METRICS
                </div>
                <h3 className="text-2xl font-black text-white mt-1">{selectedItem.data.handle}</h3>
                <p className="text-xs text-neutral-400 font-mono mb-4">Position: {selectedItem.data.pos} | Linked Node: {selectedItem.data.node}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Merit Points</div>
                    <div className="text-xl font-black text-cyan-300 font-mono mt-1">{selectedItem.data.meritPts}</div>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Total Hype</div>
                    <div className="text-xl font-black text-pink-400 font-mono mt-1">{selectedItem.data.hype}</div>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">POA Defense Rating</div>
                    <div className="text-lg font-bold text-neutral-200 mt-1">{selectedItem.data.poaDef} / 99</div>
                  </div>
                  <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">3PT Accuracy</div>
                    <div className="text-lg font-bold text-neutral-200 mt-1">{selectedItem.data.threePct}%</div>
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 p-3 rounded-xl text-xs text-cyan-300 font-mono flex items-center justify-between">
                  <span>Weekly Merit Growth</span>
                  <span className="font-bold">{selectedItem.data.trend}</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-purple-400 text-xs font-mono uppercase">
                  <Server className="w-4 h-4" /> NODE DIAGNOSTICS
                </div>
                <h3 className="text-2xl font-black text-white mt-1">{selectedItem.data.node}</h3>
                <p className="text-xs text-neutral-400 font-mono mb-4">Anchor Username: {selectedItem.data.handle}</p>

                <div className="space-y-2 font-mono text-xs mb-4">
                  <div className="flex justify-between p-2 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500">Node Status</span>
                    <span className="text-purple-400 font-bold">{selectedItem.data.status}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500">Merit Weight</span>
                    <span className="text-cyan-400 font-bold">{selectedItem.data.meritPts} PTS</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500">Realtime Ping</span>
                    <span className="text-green-400">{selectedItem.data.ping}</span>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500">Uptime</span>
                    <span className="text-neutral-200">{selectedItem.data.uptime}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}