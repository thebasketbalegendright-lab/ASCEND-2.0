import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Activity, TrendingUp, Shield, MapPin, CheckCircle, Clock, Target, Trophy } from 'lucide-react';
import SmartArena from '@/components/SmartArena';

export function SmartArenaPage({ showNetwork = false }: { showNetwork?: boolean }) {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const navigate = useNavigate();

  const features = [
    {
      icon: Activity,
      title: 'Real-Time Analytics',
      description: 'Advanced tracking systems monitor every move, providing instant performance data.',
    },
    {
      icon: Zap,
      title: 'Smart Court Tech',
      description: 'Interactive floor displays with dynamic zones and responsive training feedback.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Metrics',
      description: 'Live stats projection, AP tracking, and personalized improvement insights.',
    },
    {
      icon: Shield,
      title: 'AI-Powered Training',
      description: 'Intelligent systems that adapt to your playing style and target skill gaps.',
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://cdn-ai.onspace.ai/onspace/files/Uw5bKCmMrffQ7f47msZNKT/IMG_4106.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/75 to-background/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
        {/* Header */}
        <div className="space-y-6 animate-fade-in">
          <div className="inline-block">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Next-Gen Basketball Experience
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight">
            <span className="block text-foreground">Welcome to the</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 bg-clip-text text-transparent mt-2">
              Smart Arena
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-muted-foreground">
            Track your court analytics, drill performance, and AP progression in real time. 
            Powered by player telemetry and dynamic Merit Scoring.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              <div className={`
                p-6 rounded-2xl backdrop-blur-sm border transition-all duration-300
                ${hoveredFeature === index 
                  ? 'bg-cyan-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/20 scale-105' 
                  : 'bg-card/50 border-border/50 hover:border-cyan-500/30'}
              `}>
                <feature.icon className={`
                  w-12 h-12 mb-4 transition-all duration-300
                  ${hoveredFeature === index ? 'text-cyan-400 scale-110' : 'text-cyan-500/70'}
                `} />
                <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Ascendilab Audience Value */}
        <div className="space-y-10 pt-8 text-left">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-400">For Players</p>
            <h2 className="mt-2 text-3xl font-black text-foreground">Focus on Growth &amp; Value</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  icon: Activity,
                  title: 'Real-Time Telemetry',
                  description: 'Log completed drills and track key court analytics instantly.',
                },
                {
                  icon: TrendingUp,
                  title: 'Merit Score Engine',
                  description: 'Elevate your network rank and tier status through consistent performance and engagement.',
                },
                {
                  icon: Target,
                  title: 'Skill Progression',
                  description: 'Pinpoint development areas, track win rates, and measure your growth over time.',
                },
              ].map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-cyan-500/20 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:bg-cyan-500/10">
                  <feature.icon className="h-8 w-8 text-cyan-400" />
                  <h3 className="mt-4 text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-400">For Fans &amp; Scouts</p>
            <h2 className="mt-2 text-3xl font-black text-foreground">Focus on Transparency &amp; Data</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  icon: Shield,
                  title: 'Verified Player Data',
                  description: 'View real, merit-based performance metrics instead of unverified highlights.',
                },
                {
                  icon: MapPin,
                  title: 'Node Activity Tracking',
                  description: 'Follow local players as they compete and complete drills across active network nodes.',
                },
                {
                  icon: Trophy,
                  title: 'Live Leaderboards',
                  description: 'See who is truly putting in the work and climbing the global network rankings.',
                },
              ].map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-cyan-500/20 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:bg-cyan-500/10">
                  <feature.icon className="h-8 w-8 text-cyan-400" />
                  <h3 className="mt-4 text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Display */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-5xl mx-auto">
          {[
            { value: '360°', label: 'Coverage' },
            { value: '< 1ms', label: 'Response Time' },
            { value: '100+', label: 'Data Points' },
            { value: '4K', label: 'Display Quality' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-2 p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-cyan-500/20">
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Smart Arena Nodes Section */}
        <div className="space-y-8 pt-12">
          <div className="space-y-4">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-medium">
                <MapPin className="w-4 h-4" />
                Testing & Growth Node
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black">
              <span className="text-gradient">Ascension Playground</span>
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
              Centura Parc serves as the Ascension Playground node where testers can go to grow, 
              develop their skills, and experience next-generation basketball training technology.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Centura Parc - Ascension Playground */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative p-8 rounded-2xl bg-card/80 backdrop-blur-sm border-2 border-cyan-500/50 shadow-xl">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <span className="px-4 py-2 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm font-bold">
                    LIVE NOW
                  </span>
                </div>
                <h3 className="text-3xl font-bold mb-3 text-foreground">Centura Parc</h3>
                <p className="text-cyan-400 font-semibold text-lg mb-4">Ascension Playground Node</p>
                <p className="text-muted-foreground mb-6">
                  The premier testing ground for aspiring Ascenders. This is where testers can grow their skills, 
                  track their progress, and experience the future of merit-based basketball development. 
                  Our Smart Arena technology helps athletes excel both on the court and in the classroom.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                    <p className="text-sm text-cyan-400 mb-1">Phase 1</p>
                    <p className="text-lg font-bold text-foreground">Beta Testing</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <p className="text-sm text-blue-400 mb-1">Focus</p>
                    <p className="text-lg font-bold text-foreground">Player Growth</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showNetwork && <div className="space-y-6 pt-12 text-left">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-400">Live Arena Network</p>
            <h2 className="mt-2 text-3xl font-black text-foreground sm:text-4xl">Explore Connected Courts</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Browse active nodes, follow live court activity, and review network metrics.
            </p>
          </div>
          <SmartArena />
        </div>}

        {/* CTA Section */}
        <div className="pt-8">
          <Button 
            size="lg" 
            className="gradient-primary text-lg px-8 group hover:scale-105 hover:shadow-xl hover:shadow-primary/50 transition-all duration-300"
            onClick={() => navigate('/auth')}
          >
            Join the Waitlist
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Phase 1 Beta • Limited Access Available
          </p>
        </div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
}
