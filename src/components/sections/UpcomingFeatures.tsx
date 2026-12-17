import { ArrowUp, Camera, Settings, Clock } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

export function UpcomingFeatures() {
  const features = [
    {
      icon: ArrowUp,
      title: 'RISING ZONE',
      description: 'THE FAN ENGAGEMENT HUB',
      launchYear: '2027',
      gradient: 'from-cyan-500 to-blue-600',
      borderGlow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]'
    },
    {
      icon: Camera,
      title: 'ASCENDICAM',
      description: 'WORKOUTS & TRAINING PROGRESSION + ASCENDICLIPS TO BOOST MERIT SCORE',
      launchYear: '2028',
      gradient: 'from-purple-500 to-pink-600',
      borderGlow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]'
    },
    {
      icon: Settings,
      title: 'LEAGUE STRUCTURE',
      description: 'DAO GOVERNANCE & EQUITY',
      launchYear: '2030',
      gradient: 'from-cyan-400 to-teal-600',
      borderGlow: 'group-hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]'
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden bg-gradient-to-b from-background via-background/95 to-background min-h-screen pt-24 animate-fade-in">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            COMING SOON TO <span className="text-gradient">UBA</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Revolutionary features designed to transform the basketball experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <Card className={`relative overflow-hidden bg-card/40 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-500 ${feature.borderGlow} h-full`}>
                {/* Decorative Circuit Pattern */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
                <div className="absolute bottom-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-accent to-transparent opacity-50" />
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary/30" />
                <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-primary/30" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-primary/30" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary/30" />

                <CardContent className="p-8 flex flex-col items-center text-center h-full">
                  {/* Icon Circle */}
                  <div className="relative mb-6 group-hover:scale-110 transition-transform duration-500">
                    {/* Outer Ring with Animation */}
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${feature.gradient} opacity-20 blur-xl group-hover:opacity-40 transition-opacity animate-pulse`} />
                    
                    {/* Middle Ring */}
                    <div className={`relative w-32 h-32 rounded-full border-4 border-dashed bg-gradient-to-br ${feature.gradient} p-[3px] animate-spin-slow`}>
                      <div className="w-full h-full rounded-full bg-background/90 backdrop-blur-sm" />
                    </div>
                    
                    {/* Icon Container */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}>
                        <feature.icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-3 text-gradient tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium mb-6 tracking-wide">
                      {feature.description}
                    </p>
                  </div>

                  {/* Launch Badge */}
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${feature.gradient} bg-opacity-10 border border-current text-sm font-semibold`}>
                    <Clock className="w-4 h-4" />
                    <span>LAUNCHING {feature.launchYear}</span>
                  </div>
                </CardContent>

                {/* Bottom Glow Effect */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-muted-foreground text-sm tracking-wider">
            The future of basketball is being built. Stay tuned for revolutionary innovations.
          </p>
        </div>
      </div>
    </section>
  );
}
