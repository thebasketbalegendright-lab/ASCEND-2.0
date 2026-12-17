// /src/components/FanSupportDashboard.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { labels, FanSupportData } from '../utils/SupportDatasets';

// 0. Register necessary Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// 1. Multi-Line Chart Setup (Weekly Hypes/Backing per Player)
const fanSupportConfig = {
  labels,
  datasets: [
    {
      label: 'Player 1: BlacktopHero',
      data: FanSupportData.player1,
      borderColor: 'rgba(34, 211, 238, 1)', // Cyan
      backgroundColor: 'rgba(34, 211, 238, 0.1)',
      fill: true,
      tension: 0.3, // Smoother curve
    },
    {
      label: 'Player 2: CenturaGuard',
      data: FanSupportData.player2,
      borderColor: 'rgba(251, 146, 60, 1)', // Orange
      backgroundColor: 'rgba(251, 146, 60, 0.1)',
      fill: true,
      tension: 0.3,
    },
    {
      label: 'Player 3: AscendPro',
      data: FanSupportData.player3,
      borderColor: 'rgba(168, 85, 247, 1)', // Purple
      backgroundColor: 'rgba(168, 85, 247, 0.1)',
      fill: true,
      tension: 0.3,
    },
  ],
};

const fanSupportOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } }, // Custom legend used in UI
  scales: { x: { grid: { display: false } }, y: { grid: { color: '#1b2f46' } } },
};

// 2. Custom Legend Component (Matching image_6.png)
const SupportLegendItem = ({ player, color }) => (
  <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
    <span className={`w-3 h-3 rounded-full ${color}`} />
    {player}
  </div>
);

// 3. Main Dashboard Component
export default function FanSupportDashboard() {
  return (
    <div className="p-5 font-mono text-slate-100 bg-[#080d14] rounded-xl border border-[#142334] w-full min-h-screen">
      
      {/* HEADER SECTION (image_6.png) */}
      <div className="mb-6 pb-4 border-b border-[#142334]">
        <p className="text-xs font-bold text-cyan-400 tracking-widest uppercase">FAN SUPPORT</p>
        <h1 className="text-2xl font-black text-white tracking-wider uppercase">Fan Support Network</h1>
        <p className="text-xs text-slate-400">
          Track fan interaction across the node network and optimize your supporter engagement.
        </p>
      </div>

      {/* FAN SUPPORT CHART SECTION */}
      <div className="bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46] mb-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-sm font-bold tracking-wider text-slate-300 uppercase">PLAYERS SUPPORTED - WEEKLY TREND</p>
            <p className="text-xs text-slate-500 mt-1">Hypes/TB Contributed per day (PAST WEEK)</p>
          </div>
          <p className="text-xs font-bold text-emerald-400">+18% (NETWORK WIDE GROWTH)</p>
        </div>
        
        {/* CHART CONTAINER */}
        <div className="h-64 mb-4">
          <Line data={fanSupportConfig} options={fanSupportOptions} />
        </div>

        {/* CUSTOM LEGEND GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-[#1b2f46]">
          <SupportLegendItem player="Player 1: BlacktopHero" color="bg-cyan-500" />
          <SupportLegendItem player="Player 2: CenturaGuard" color="bg-orange-500" />
          <SupportLegendItem player="Player 3: AscendPro" color="bg-purple-500" />
        </div>
      </div>

      {/* FOOTER LEADERBOARD (Simple table simulation from image_6.png) */}
      <div className="bg-[#0c1622] p-5 rounded-xl border border-[#1b2f46]">
        <h3 className="text-sm font-bold text-slate-200 tracking-wider mb-3 uppercase">Supported Players Leaderboard</h3>
        <div className="space-y-2 text-xs">
          {/* ... (Leaderboard table rows are simple divs) ... */}
          <div className="grid grid-cols-12 gap-2 bg-[#070c14] border border-[#132234] p-3 rounded-lg text-slate-400">
            <span className="col-span-1">TD</span>
            <span className="col-span-8 font-bold text-white">PLAYER</span>
            <span className="col-span-3 text-right">TOTAL SUPPORT</span>
          </div>
          {[
            { id: 1, player: 'BlacktopHero', support: '45,310 Hypes / 3.1 TB' },
            { id: 2, player: 'CenturaGuard', support: '10,990 Hypes / 3.1 TB' },
            { id: 3, player: 'AscendPro', support: '9,088 Hypes / 3.1 TB' },
          ].map((act) => (
            <div key={act.id} className="grid grid-cols-12 gap-2 p-3 text-slate-300 border-b border-[#1b2f46] last:border-0">
              <span className="col-span-1">{act.id}.</span>
              <span className="col-span-8 font-bold text-slate-100">{act.player}</span>
              <span className="col-span-3 text-right font-bold text-amber-400">{act.support}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}