import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, LogOut, User } from 'lucide-react';
import { Button } from '../ui/button';
import { TabType } from '../../App';
import { useAuth } from '@/contexts/AuthContext';

interface NavigationProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const navLinks: { name: string; tab: TabType; route?: string }[] = [
    { name: 'Home', tab: 'home' },
    { name: 'Register Profile', tab: 'register' },
    { name: 'Fan Progression', tab: 'fans' },
    { name: 'Player Progression', tab: 'players' },
    { name: 'About', tab: 'about' },
  ];

  const handleNavClick = (tab: TabType, route?: string) => {
    if (route) {
      navigate(route);
    } else {
      setActiveTab(tab);
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-[53px] left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="/images/uba-logo.png"
              alt="UBA Logo"
              className="h-10 w-auto object-contain rounded-full bg-white/10 p-0.5"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.tab, link.route)}
                aria-current={activeTab === link.tab ? 'page' : undefined}
                className={`rounded-md border px-3 py-2 transition-all duration-200 font-medium hover:scale-105 ${
                  activeTab === link.tab && !link.route
                    ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'border-transparent text-foreground/80 hover:border-cyan-500/30 hover:text-cyan-200'
                }`}
              >
                {link.name}
              </button>
            ))}
            {isAuthenticated ? (
              <div className="relative group">
                <Button className="gradient-primary flex items-center gap-2 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
                  <User className="w-4 h-4" />
                  {user?.fullName}
                  <ChevronDown className="w-4 h-4" />
                </Button>
                <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-2 space-y-1">
                    <button 
                      onClick={() => navigate(user?.role === 'ascender' ? '/ascender-portal' : '/ascendite-portal')}
                      className="w-full text-left px-4 py-3 rounded-md hover:bg-muted transition-colors"
                    >
                      <div className="font-semibold">My Portal</div>
                      <div className="text-xs text-muted-foreground capitalize">{user?.role}</div>
                    </button>
                    <button 
                      onClick={() => {
                        logout();
                        navigate('/');
                      }}
                      className="w-full text-left px-4 py-3 rounded-md hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 transition-colors flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="font-semibold">Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Button 
                className="gradient-primary hover:scale-105 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
                onClick={() => navigate('/auth')}
              >
                Sign In / Sign Up
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.tab, link.route)}
                aria-current={activeTab === link.tab ? 'page' : undefined}
                className={`block w-full rounded-md border px-3 py-2 text-left transition-all duration-200 font-medium hover:translate-x-1 ${
                  activeTab === link.tab && !link.route
                    ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'border-transparent text-foreground/80 hover:border-cyan-500/30 hover:text-cyan-200'
                }`}
              >
                {link.name}
              </button>
            ))}
            {isAuthenticated ? (
              <div className="pt-2 space-y-2 border-t border-border">
                <button 
                  onClick={() => {
                    navigate(user?.role === 'ascender' ? '/ascender-portal' : '/ascendite-portal');
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-md bg-muted hover:bg-muted/70 transition-colors"
                >
                  <div className="font-semibold">My Portal</div>
                  <div className="text-xs text-muted-foreground capitalize">{user?.role}</div>
                </button>
                <button 
                  onClick={() => {
                    logout();
                    navigate('/');
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-md bg-red-50 dark:bg-red-950/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-950/30 transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="font-semibold">Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="pt-2">
                <Button 
                  className="w-full gradient-primary hover:scale-105 hover:shadow-lg transition-all duration-300"
                  onClick={() => {
                    navigate('/auth');
                    setIsOpen(false);
                  }}
                >
                  Sign In / Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
