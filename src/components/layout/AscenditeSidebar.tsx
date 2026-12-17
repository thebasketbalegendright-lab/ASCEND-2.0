import { Home, Search, User, Megaphone, Zap, Hourglass, Settings, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';

interface AscenditeSidebarProps {
  fanName: string;
  fanImage: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function AscenditeSidebar({ fanName, fanImage, activeTab, onTabChange }: AscenditeSidebarProps) {
  const navigate = useNavigate();

  const handleSignOut = () => {
    // Navigate to home and force a full page reload
    window.location.href = '/';
  };

  const menuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'find-players', icon: Search, label: 'Find Players' },
    { id: 'profile', icon: User, label: 'My Profile' },
    { id: 'news', icon: Megaphone, label: 'News & Updates' },
    { id: 'boosting', icon: Zap, label: 'Boosting Info' },
    { id: 'coming-soon', icon: Hourglass, label: 'Coming Soon', badge: 'COMING SOON' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-80 bg-card border-r border-border h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Fan Profile Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-20 h-20 rounded-full border-4 border-primary overflow-hidden">
            <img 
              src={fanImage}
              alt={fanName}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-bold text-foreground">{fanName}</h3>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div className="p-4">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative",
                activeTab === item.id
                  ? "bg-primary/20 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
              
              {item.badge && (
                <span className="ml-auto px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Sign Out Button */}
      <div className="p-4 border-t border-border mt-auto">
        <Button
          variant="outline"
          className="w-full flex items-center gap-3 justify-center text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
          onClick={handleSignOut}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </Button>
      </div>
    </div>
  );
}
