import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Navigation } from './components/layout/Navigation';
import { Stats } from './components/sections/Stats';
import { About } from './components/sections/About';
import { Footer } from './components/layout/Footer';
import { AscenderPortal } from './pages/AscenderPortal';
import AscenditePortal from './pages/AscenditePortal';
import { SmartArenaPage } from './pages/SmartArenaPage';
import { AuthForm } from './components/forms/AuthForm';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';
import UBAPortal from './pages/UBAPortal';
import RegisterPage from './pages/RegisterPage';
import QrApprove from './pages/QrApprove';
import CheckInGate from './pages/CheckInGate';
import { CyberCourtHome } from './components/sections/CyberCourtHome';
import { PlayersProgression } from './components/sections/PlayersProgression';
import { FansProgression } from './components/sections/FansProgression';
import OnboardingStep2 from './pages/OnboardingStep2';
import { BetaFeedbackModal } from '../attached_assets/BETAFEEDBACKMODAL';
export type TabType = 'home' | 'players' | 'fans' | 'rising-network' | 'upcoming' | 'about' | 'ascension-playground' | 'register';

function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = activeTab === 'home';

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const targetTab = params.get('tab');

    if (targetTab === 'ascension-playground' || location.pathname === '/ascension-playground') {
      setActiveTab('ascension-playground');
    } else if (targetTab && [
      'home', 'players', 'fans', 'rising-network', 'upcoming', 'about',
      'ascension-playground', 'register'
    ].includes(targetTab)) {
      setActiveTab(targetTab as TabType);
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      {!isLanding && <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />}
      <main className="min-h-screen">
        {activeTab === 'home' && (
          <CyberCourtHome
            setActiveTab={setActiveTab}
            onStartCareer={() => navigate('/auth?role=ascender&mode=signup&next=/ascender-portal')}
            onBecomeFan={() => navigate('/auth?role=ascendite&mode=signup&next=/ascendite-portal')}
          />
        )}
        {activeTab === 'players' && <PlayersProgression />}
        {activeTab === 'fans' && <FansProgression />}
        {activeTab === 'rising-network' && <SmartArenaPage />}
        {activeTab === 'about' && <About />}
        {activeTab === 'ascension-playground' && <SmartArenaPage />}
        {activeTab === 'register' && <RegisterPage setActiveTab={setActiveTab} />}
      </main>
      {!isLanding && <Footer />}
    </div>
  );
}
  


function PWABanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [show, setShow] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShow(true);
    };
    const installedHandler = () => {
      setDeferredPrompt(null);
      setShow(false);
    };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', installedHandler);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleDownload = async () => {
    if (!deferredPrompt) {
      alert("To install: Tap the browser share menu (iOS Safari) or options menu (Chrome) and select 'Add to Home Screen'.");
      return;
    }
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShow(false);
  };

  useEffect(() => {
    const handleInstallRequest = () => {
      void handleDownload();
    };
    window.addEventListener('uba:install-app', handleInstallRequest);
    return () => window.removeEventListener('uba:install-app', handleInstallRequest);
  }, [deferredPrompt]);

  if (!show || (location.pathname === '/' && !location.search)) return null;
  if (location.pathname === '/onboarding/step-2') return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[60] bg-zinc-950/95 border-b border-cyan-500/40 px-4 py-3 shadow-[0_4px_20px_rgba(6,182,212,0.15)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-lg animate-pulse shrink-0">📲</span>
          <div className="min-w-0">
            <h4 className="text-xs font-black tracking-wider text-white uppercase font-sans truncate">UBA ECOSYSTEM</h4>
            <p className="text-[10px] text-cyan-400 font-mono tracking-tight truncate">Bypass App Stores. Install Instantly.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleDownload}
            className="bg-cyan-500 hover:bg-cyan-400 text-black text-[10px] font-black tracking-widest uppercase px-3.5 py-2 rounded-md transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] active:scale-95"
          >
            [ DOWNLOAD UBA APP ]
          </button>
          <button
            onClick={() => setShow(false)}
            className="text-zinc-500 hover:text-white font-mono text-sm p-1 transition-colors"
            aria-label="Close banner"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PWABanner />
        <BetaFeedbackModal />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ascension-playground" element={<HomePage />} />
          <Route path="/uba-portal" element={<UBAPortal />} />
          <Route path="/auth" element={<AuthForm />} />
          <Route path="/onboarding/step-2" element={<OnboardingStep2 />} />
          <Route path="/qr-approve/:sessionId" element={<QrApprove />} />
          <Route path="/checkin/:arenaId" element={<CheckInGate />} />
          <Route
            path="/ascender-portal"
            element={
              <ProtectedRoute requiredRole="ascender">
                <AscenderPortal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ascendite-portal"
            element={
              <ProtectedRoute requiredRole="ascendite">
                <AscenditePortal />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
