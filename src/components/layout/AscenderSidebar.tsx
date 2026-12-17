import { Home, User, Video, BarChart3, Dumbbell, MessageSquare, Handshake, Settings, Mail, Zap, LogOut, UserPlus, Target, Rocket, Box } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface AscenderSidebarProps {
  playerName: string;
  playerImage: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function AscenderSidebar({ playerName, playerImage, activeTab, onTabChange }: AscenderSidebarProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Ascendilab' },
    { id: 'profile', icon: User, label: 'Accomplishments' },
    { id: 'pilot-progress', icon: Box, label: 'ASCEND CHALLENGES' },
    { id: 'offers', icon: Handshake, label: 'ASCENDIPALACE' },
    { id: 'ascendiclips', icon: Video, label: 'ASCENDICLIPS' },
    { id: 'settings', icon: Settings, label: 'SETTINGS' },
  ];

  const messageItems: Array<{ id: string; icon: typeof Zap; label: string }> = [];

  return (
    <div className="w-80 bg-[#0a0a0f] border-r border-cyan-500/20 h-screen fixed left-0 top-0 overflow-y-auto shadow-[4px_0_20px_rgba(6,182,212,0.1)]">  
      {/* UBA Logo */}
      <div className="p-8 flex items-center justify-center bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-b border-cyan-500/30">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">UBA</span>
          <Rocket className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
        </div>
      </div>

      {/* Player Profile */}
      <div className="p-6 border-b border-cyan-900/30">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-1">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <Rocket className="w-12 h-12 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="font-bold text-2xl text-white">{playerName}</h3>
          <p className="text-lg text-cyan-400 font-medium">Ascender</p>
        </div>
      </div>

      {/* Main Menu */}
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all relative group",
                activeTab === item.id
                  ? "bg-cyan-500/20 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] border border-cyan-500/50"
                  : "text-gray-400 hover:text-white hover:bg-cyan-950/30"
              )}
            >
              <item.icon className={cn(
                "w-6 h-6 flex-shrink-0",
                activeTab === item.id ? "text-cyan-400" : "text-cyan-600"
              )} />
              <span className="font-semibold text-base">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Live Node Status */}
      <div className="p-6 border-t border-b border-cyan-900/30">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <h4 className="text-sm font-bold text-white tracking-wider">LIVE NODE STATUS</h4>
          </div>
          <p className="text-sm text-gray-400">
            ASCENSION Node 1: <span className="text-green-500 font-bold">ONLINE</span>
          </p>
        </div>
      </div>

      {/* Sign Out Button */}
      <div className="p-4 mt-auto border-t border-cyan-900/30">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all text-red-400 hover:text-red-300 hover:bg-red-950/30 border border-red-500/20 hover:border-red-500/40 group"
        >
          <LogOut className="w-6 h-6 flex-shrink-0 group-hover:scale-110 transition-transform" />
          <span className="font-semibold text-base">SIGN OUT</span>
        </button>
      </div>
    </div>
  );
}
