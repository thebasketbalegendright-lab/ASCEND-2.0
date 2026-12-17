import { Trophy, TrendingUp, Users, Zap, Crown, Star, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

export function Stats() {
  const navigate = useNavigate();

  const playerRankings = [
    { 
      rank: 1, 
      player: 'Marcus "Flash" Johnson', 
      team: 'Thunder Bolts', 
      position: 'Point Guard',
      image: 'https://images.unsplash.com/photo-1599266702643-c2c0e8674e04?w=200&h=200&fit=crop',
      ppg: 24.5,
      apg: 8.2,
      rpg: 4.1,
      risingScore: 98
    },
    { 
      rank: 2, 
      player: 'Alex Chen', 
      team: 'Phoenix Risers', 
      position: 'Shooting Guard',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=200&h=200&fit=crop',
      ppg: 21.8,
      apg: 3.5,
      rpg: 5.2,
      risingScore: 95
    },
    { 
      rank: 3, 
      player: 'DeAndre Williams', 
      team: 'Steel Giants', 
      position: 'Center',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=200&h=200&fit=crop',
      ppg: 18.3,
      apg: 2.1,
      rpg: 12.7,
      risingScore: 92
    },
    { 
      rank: 4, 
      player: 'Dante Martinez', 
      team: 'Arctic Wolves', 
      position: 'Small Forward',
      image: 'https://images.unsplash.com/photo-1607003992635-85edb2bbb739?w=200&h=200&fit=crop',
      ppg: 19.6,
      apg: 4.8,
      rpg: 6.3,
      risingScore: 89
    },
    { 
      rank: 5, 
      player: 'Chris Thompson', 
      team: 'Solar Knights', 
      position: 'Power Forward',
      image: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?w=200&h=200&fit=crop',
      ppg: 17.2,
      apg: 3.1,
      rpg: 9.8,
      risingScore: 87
    },
    { 
      rank: 6, 
      player: 'Tyler "Ice" Jackson', 
      team: 'Ice Warriors', 
      position: 'Point Guard',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&h=200&fit=crop',
      ppg: 16.9,
      apg: 7.5,
      rpg: 3.8,
      risingScore: 85
    },
    { 
      rank: 7, 
      player: 'Jamie Rodriguez', 
      team: 'Storm Riders', 
      position: 'Shooting Guard',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      ppg: 15.4,
      apg: 4.2,
      rpg: 4.9,
      risingScore: 83
    },
    { 
      rank: 8, 
      player: 'Sam "Spark" Lee', 
      team: 'Fire Hawks', 
      position: 'Small Forward',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
      ppg: 14.8,
      apg: 3.9,
      rpg: 5.5,
      risingScore: 81
    },
  ];

  const networkStats = [
    { icon: Users, label: 'Active Ascenders', value: '150', color: 'from-blue-500 to-cyan-500' },
    { icon: TrendingUp, label: 'Rising Stars', value: '42', color: 'from-green-500 to-emerald-500' },
    { icon: Trophy, label: 'Top Performers', value: '28', color: 'from-yellow-500 to-orange-500' },
    { icon: Zap, label: 'Network Score', value: '9.2', color: 'from-purple-500 to-pink-500' },
  ];

  const handlePlayerClick = () => {
    navigate('/ascender-portal');
  };

  return (
    <section className="section-padding bg-gradient-to-br from-[#0a0a0f] via-[#0f0f1a] to-[#0a0a0f] min-h-screen pt-24 animate-fade-in relative">
      {/* Tactical Grid */}
      <div className="absolute inset-0 z-0" style={{ backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-lg bg-[#0d0d15] border border-cyan-500/30 mb-4">
            <Trophy className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400/80 text-xs font-bold tracking-[0.2em] uppercase">Performance Intelligence</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-4 text-white">
            Rising <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Network</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-mono text-sm">
            Real-time athlete performance tracking • Merit-based ranking system • Elite talent identification
          </p>
        </div>

        {/* Network Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {networkStats.map((item, index) => (
            <div
              key={item.label}
              className="p-6 rounded-xl bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-2 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:scale-105 hover:border-cyan-500/50 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${item.color} mx-auto mb-4 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2 text-center">{item.value}</div>
              <div className="text-xs text-cyan-400/60 font-bold tracking-wider uppercase text-center">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Player Rankings */}
        <div className="rounded-xl bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-2 border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)] animate-fade-in overflow-hidden">
          <div className="p-6 border-b border-cyan-500/20 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">Elite Ascenders</h3>
                  <p className="text-xs text-cyan-400/60 font-mono">Merit-Based Performance Rankings</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-cyan-400 font-bold">LIVE DATA</div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  Updating
                </div>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {playerRankings.map((player) => (
                <div
                  key={player.rank}
                  onClick={handlePlayerClick}
                  className="flex items-center justify-between p-4 rounded-lg bg-[#0d0d15] hover:bg-[#1a1a2e] border border-cyan-500/20 hover:border-cyan-500/40 transition-all cursor-pointer group shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_25px_rgba(6,182,212,0.2)]"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center font-black text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] ${
                        player.rank === 1
                          ? 'bg-gradient-to-br from-yellow-400 to-yellow-600'
                          : player.rank === 2
                          ? 'bg-gradient-to-br from-gray-300 to-gray-500'
                          : player.rank === 3
                          ? 'bg-gradient-to-br from-orange-400 to-orange-600'
                          : 'bg-gradient-to-br from-primary to-accent'
                      }`}
                    >
                      {player.rank}
                    </div>
                    <div className="w-14 h-14 rounded-lg overflow-hidden border-2 border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                      <img
                        src={player.image}
                        alt={player.player}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-lg flex items-center gap-2 text-white">
                        {player.player}
                        {player.rank <= 3 && (
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                        )}
                      </div>
                      <div className="text-xs text-gray-500 font-mono">
                        {player.position} • {player.team}
                      </div>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex items-center gap-6">
                    <div className="text-center px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
                      <div className="text-lg font-black text-cyan-400">{player.ppg}</div>
                      <div className="text-[10px] text-gray-500 font-mono">PPG</div>
                    </div>
                    <div className="text-center px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
                      <div className="text-lg font-black text-cyan-400">{player.apg}</div>
                      <div className="text-[10px] text-gray-500 font-mono">APG</div>
                    </div>
                    <div className="text-center px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
                      <div className="text-lg font-black text-cyan-400">{player.rpg}</div>
                      <div className="text-[10px] text-gray-500 font-mono">RPG</div>
                    </div>
                    <div className="text-center px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                      <div className="text-xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{player.risingScore}</div>
                      <div className="text-[10px] text-cyan-400/60 font-mono">MERIT</div>
                    </div>
                  </div>
                  
                  <ChevronRight className="w-5 h-5 text-cyan-500/40 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all ml-4" />
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center pt-6 border-t border-cyan-500/20">
              <Button variant="outline" className="group border-2 border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/60 font-bold">
                Access Full Intel
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
