// /src/components/PlayerSupportDashboard.jsx
import React from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';
import { TrendingUp, Users, Target } from 'lucide-react';
import { labels, PlayerSupportData } from '../utils/SupportDatasets';

// 0. Register necessary Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

// 1. Bar Chart Setup (Weekly Hypes)
const hypesBarConfig = {
  labels,
  datasets: [{
    label: 'Weekly Hypes',
    data: PlayerSupportData.hypesBar,
    backgroundColor: 'rgba(34, 211, 238, 0.6)', // Cyan
    borderColor: 'rgba(34, 211, 238, 1)',
    borderWidth: 1,
  }],
};

const hypesBarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: { x: { grid: { display: false } }, y: { grid: { color: '#1b2f46' } } },
};

// 2. Line Chart Setup (Weekly Backing)
const backingLineConfig = {
  labels,
  datasets: [{
    label: 'Backing (TB)',
    data: PlayerSupportData.backingLine,
    borderColor: 'rgba(251, 146, 60, 1)', // Orange
    backgroundColor: 'rgba(251, 146, 60, 0.1)', // Light area fill
    fill: true,
    tension: 0.3, // Smoother curve
  }],
};

const backingLineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: { x: { grid: { display: false } }, y: { grid: { color: '#1b2f46' } } },
};

// 3. Main Dashboard Component
export default function PlayerSupportDashboard() {
  return (
    <div className="p-5 font-mono text-slate-100 bg-[#080d14] rounded-xl border border-[#142334] w-full min-h-screen">
      
      {/* HEADER SECTION (image_3.png) */}
      <div className="mb-6 pb-4 border-b border-[#142334]">
        <p className="text-xs font-bold text-cyan-400 tracking-widest uppercase">SUPPORT NETWORK</p>
        <h1 className="text-2xl font-black text-white tracking-wider">YOUR PLAYER BOOSTS</h1>
        <p className="text-xs text-slate-400">
          See when fans support your rise and how their boosts add momentum to your merit journey.
        </p>
      </div>

      {/* KPI GRID (Bar/Line Summary Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        
        {/* Hypes Bar Card */}
        <div className="bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46]">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-sm font-bold tracking-wider text-slate-300 uppercase">WEEKLY HYPES TOTAL</p>
              <p className="text-xs text-slate-500 mt-1">Total Network Interaction volume</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-white">12,450</p>
              <p className="text-xs text-emerald-400 flex items-center justify-end gap-1">
                <TrendingUp className="w-3 h-3" />
                +18% (PAST WEEK)
              </p>
            </div>
          </div>
          <div className="h-44">
            <Bar data={hypesBarConfig} options={hypesBarOptions} />
          </div>
        </div>

        {/* Backing Line Card */}
        <div className="bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46]">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-sm font-bold tracking-wider text-slate-300 uppercase">WEEKLY BACKING VOLUME</p>
              <p className="text-xs text-slate-500 mt-1">Total Data Volume Contributed</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-white">8.2 TB</p>
              <p className="text-xs text-emerald-400 flex items-center justify-end gap-1">
                <TrendingUp className="w-3 h-3" />
                +22% (PAST WEEK)
              </p>
            </div>
          </div>
          <div className="h-44">
            <Line data={backingLineConfig} options={backingLineOptions} />
          </div>
        </div>

      </div>

      {/* FOOTER COMPONENTS (image_3.png activity/stats) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Recent Node Activity */}
        <div className="lg:col-span-8 bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46]">
          <h3 className="text-sm font-bold text-slate-200 tracking-wider mb-3">RECENT MAJOR NODE ACTIVITY</h3>
          <div className="space-y-4 text-xs">
            {/* ... (Activity entries are simple divs styled like image_3.png) ... */}
            <div className="border-l-2 border-[#1b2f46] pl-4 text-slate-400 relative">
              <span className="w-2 h-2 rounded-full absolute -left-[5px] top-1 bg-cyan-400" />
              User <span className="font-bold text-slate-100">BlacktopHero</span> backed <span className="font-bold text-cyan-400">CENTURA_PARC_CORE</span> with <span className="text-emerald-300">120GB</span>.
              <span className="text-[10px] ml-4 text-slate-600">5m ago</span>
            </div>
          </div>
        </div>

        {/* Network Stats Summary */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-[#0c1622] p-4 rounded-xl border border-[#1b2f46] flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
              <Users className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 tracking-wider">TOTAL CONTRIBUTORS</p>
              <p className="text-2xl font-black text-cyan-400">342</p>
            </div>
          </div>
          <div className="bg-[#0c1622] p-4 rounded-xl border border-[#1b2f46] flex items-center gap-3">
            <div className="p-2.5 bg-orange-500/10 rounded-lg border border-orange-500/30">
              <Target className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 tracking-wider uppercase">Most Hyped Node</p>
              <p className="text-sm font-bold text-white tracking-wider">CENTURA_NORTH_ACCESS</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}