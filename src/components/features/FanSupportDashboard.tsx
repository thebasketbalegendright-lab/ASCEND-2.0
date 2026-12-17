import type { ReactNode } from 'react';
import { Line } from 'react-chartjs-2';
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { HeartHandshake, TrendingUp, Users } from 'lucide-react';
import { buildSupportedPlayersData, getFanSupportSummary, getSupportWeekLabels, type SupportEvent } from '@/utils/SupportDatasets';

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend);

const playerColors = [
  { border: 'rgba(34, 211, 238, 1)', fill: 'rgba(34, 211, 238, 0.1)', swatch: 'bg-cyan-500' },
  { border: 'rgba(251, 146, 60, 1)', fill: 'rgba(251, 146, 60, 0.1)', swatch: 'bg-orange-500' },
  { border: 'rgba(168, 85, 247, 1)', fill: 'rgba(168, 85, 247, 0.1)', swatch: 'bg-purple-500' },
];

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
    y: { beginAtZero: true, grid: { color: '#1b2f46' }, ticks: { color: '#94a3b8', precision: 0 } },
  },
};

export default function FanSupportDashboard({ supportUpdates }: { supportUpdates: SupportEvent[] }) {
  const players = buildSupportedPlayersData(supportUpdates);
  const summary = getFanSupportSummary(supportUpdates);
  const weekLabels = getSupportWeekLabels().map((day) => day.label);
  const totalMerit = summary.meritContributed;
  const chartPlayers = players.slice(0, 3);

  return (
    <div className="w-full rounded-xl border border-[#142334] bg-[#080d14] p-5 font-mono text-slate-100">
      <header className="mb-6 border-b border-[#142334] pb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Fan Support</p>
        <h1 className="text-2xl font-black tracking-wider text-white">Your Support Network</h1>
        <p className="text-xs text-slate-400">Track your contributions and the players you have supported.</p>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <MetricCard icon={<Users className="h-5 w-5 text-cyan-300" />} label="Players Supported" value={summary.playersSupported.toLocaleString()} />
        <MetricCard icon={<HeartHandshake className="h-5 w-5 text-fuchsia-300" />} label="Fan Boosts Sent" value={summary.fanBoostsSent.toLocaleString()} />
        <MetricCard icon={<TrendingUp className="h-5 w-5 text-amber-300" />} label="Merit Contributed" value={`+${totalMerit.toLocaleString()}`} />
      </div>

      <section className="mb-6 rounded-xl border border-[#1b2f46] bg-[#0c1622] p-5">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">Players Supported · Weekly Trend</h2>
            <p className="mt-1 text-xs text-slate-500">Merit points contributed per day · last 7 days</p>
          </div>
          <p className="text-xs font-bold text-slate-400">{chartPlayers.length} players shown</p>
        </div>
        <div className="h-64">
          <Line
            data={{
              labels: weekLabels,
              datasets: chartPlayers.map((player, index) => ({
                label: player.playerName,
                data: player.dailyMerit,
                borderColor: playerColors[index].border,
                backgroundColor: playerColors[index].fill,
                fill: true,
                tension: 0.3,
              })),
            }}
            options={chartOptions}
          />
        </div>
        {chartPlayers.length ? (
          <div className="mt-4 grid gap-3 border-t border-[#1b2f46] pt-3 sm:grid-cols-3">
            {chartPlayers.map((player, index) => (
              <div key={player.playerId} className="flex items-center gap-2 text-xs text-slate-300">
                <span className={`h-3 w-3 rounded-full ${playerColors[index].swatch}`} />
                <span className="truncate">{player.playerName}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="border-t border-[#1b2f46] pt-3 text-xs text-slate-500">Support a player to start building your weekly trend.</p>
        )}
      </section>

      <section className="rounded-xl border border-[#1b2f46] bg-[#0c1622] p-5">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-200">Supported Players Leaderboard</h2>
        {players.length ? (
          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-12 gap-2 rounded-lg border border-[#132234] bg-[#070c14] p-3 text-slate-400">
              <span className="col-span-1">#</span>
              <span className="col-span-6 font-bold text-white">PLAYER</span>
              <span className="col-span-2 text-right">BOOSTS</span>
              <span className="col-span-3 text-right">MERIT</span>
            </div>
            {players.map((player, index) => (
              <div key={player.playerId} className="grid grid-cols-12 gap-2 border-b border-[#1b2f46] p-3 text-slate-300 last:border-0">
                <span className="col-span-1">{index + 1}.</span>
                <span className="col-span-6 truncate font-bold text-slate-100">{player.playerName}</span>
                <span className="col-span-2 text-right">{player.totalHypes.toLocaleString()}</span>
                <span className="col-span-3 text-right font-bold text-amber-400">+{player.totalMerit.toLocaleString()}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-slate-700 p-6 text-center text-xs text-slate-500">Your supported players will appear here.</p>
        )}
      </section>
    </div>
  );
}

function MetricCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <article className="rounded-xl border border-[#1b2f46] bg-[#0c1622] p-5">
      {icon}
      <p className="mt-4 text-3xl font-black text-white">{value}</p>
      <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
    </article>
  );
}
