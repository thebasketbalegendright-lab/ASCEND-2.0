import type { ReactNode } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { HeartHandshake, TrendingUp, Users } from 'lucide-react';
import { buildWeeklySupportData, getPlayerSupportSummary, type SupportEvent } from '@/utils/SupportDatasets';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
    y: { beginAtZero: true, grid: { color: '#1b2f46' }, ticks: { color: '#94a3b8', precision: 0 } },
  },
};

export default function PlayerSupportDashboard({ supportUpdates }: { supportUpdates: SupportEvent[] }) {
  const weekly = buildWeeklySupportData(supportUpdates);
  const summary = getPlayerSupportSummary(supportUpdates);
  const recentUpdates = [...supportUpdates].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const weeklyMerit = weekly.totalMerit.toLocaleString();

  return (
    <div className="w-full rounded-xl border border-[#142334] bg-[#080d14] p-5 font-mono text-slate-100">
      <header className="mb-6 border-b border-[#142334] pb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Support Network</p>
        <h1 className="text-2xl font-black tracking-wider text-white">Your Player Boosts</h1>
        <p className="text-xs text-slate-400">Live totals and support activity received by your player account.</p>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <MetricCard icon={<HeartHandshake className="h-5 w-5 text-fuchsia-300" />} label="Fan Boosts Received" value={summary.fanBoosts.toLocaleString()} />
        <MetricCard icon={<TrendingUp className="h-5 w-5 text-amber-300" />} label="Support Merit" value={`+${summary.supportMerit.toLocaleString()}`} />
        <MetricCard icon={<Users className="h-5 w-5 text-cyan-300" />} label="Unique Supporters" value={summary.uniqueSupporters.toLocaleString()} />
      </div>

      <div className="mb-6 grid gap-5 lg:grid-cols-2">
        <ChartCard title="Weekly Hypes" subtitle="Fan boosts received per day · last 7 days" total={`${weekly.totalHypes.toLocaleString()} boosts`}>
          <Bar
            data={{
              labels: weekly.labels,
              datasets: [{
                label: 'Fan boosts',
                data: weekly.dailyHypes,
                backgroundColor: 'rgba(34, 211, 238, 0.6)',
                borderColor: 'rgba(34, 211, 238, 1)',
                borderWidth: 1,
              }],
            }}
            options={chartOptions}
          />
        </ChartCard>
        <ChartCard title="Backing Volume" subtitle="Merit points contributed per day · last 7 days" total={`${weeklyMerit} merit`}>
          <Line
            data={{
              labels: weekly.labels,
              datasets: [{
                label: 'Support merit',
                data: weekly.dailyMerit,
                borderColor: 'rgba(251, 146, 60, 1)',
                backgroundColor: 'rgba(251, 146, 60, 0.1)',
                fill: true,
                tension: 0.3,
              }],
            }}
            options={chartOptions}
          />
        </ChartCard>
      </div>

      <section className="rounded-xl border border-[#1b2f46] bg-[#0c1622] p-5">
        <h2 className="mb-3 text-sm font-bold tracking-wider text-slate-200">Latest Support Activity</h2>
        {recentUpdates.length ? (
          <div className="space-y-3">
            {recentUpdates.map((update) => (
              <article key={update.id} className="flex items-center justify-between gap-3 border-l-2 border-cyan-500/60 pl-4 text-xs">
                <p className="text-slate-300">
                  <span className="font-bold text-white">{update.fanName || 'A fan'}</span> boosted your player profile.
                </p>
                <span className="shrink-0 text-amber-300">+{update.points} merit</span>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500">Fan support activity will appear here when received.</p>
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

function ChartCard({ title, subtitle, total, children }: { title: string; subtitle: string; total: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-[#1b2f46] bg-[#0c1622] p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">{title}</h2>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        <strong className="shrink-0 text-right text-xs text-cyan-300">{total}</strong>
      </div>
      <div className="h-44">{children}</div>
    </section>
  );
}
