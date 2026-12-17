import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';
import { TrendingUp, Users, Target, Globe, Trophy, Heart, Zap, Award, Star, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { TabType } from '../App';

export function PlayersPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const benefits = [
    {
      icon: Trophy,
      title: 'Merit-Based Advancement',
      description: 'No gatekeepers. Your skill, dedication, and performance determine your success. Every player has equal opportunity to rise through the ranks based purely on merit.',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      icon: Users,
      title: 'Fan-Powered Growth',
      description: 'Your fans directly influence your growth. Through engagement, support, and belief in your talent, fans help accelerate your journey to the top.',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Globe,
      title: 'Beyond Traditional Paths',
      description: 'We\'re not the NBA, and that\'s our strength. For talented players overlooked by traditional routes or considering overseas options, UBA offers a revolutionary third path.',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: Target,
      title: 'Opportunity for All',
      description: 'If you\'re a player outside the NBA with limited opportunities beyond overseas leagues, UBA opens new doors. We believe talent deserves a platform, period.',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      icon: Zap,
      title: 'Digital-First Engagement',
      description: 'Build your brand, connect with fans worldwide, and create opportunities that traditional basketball can\'t offer. Your influence extends far beyond the court.',
      gradient: 'from-red-500 to-rose-600',
    },
    {
      icon: Heart,
      title: 'Community Support',
      description: 'Join a community that values growth over politics. Every ascender supports each other, creating an ecosystem where everyone wins together.',
      gradient: 'from-teal-500 to-cyan-600',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
            <div className="text-center mb-16 animate-fade-in">
              <div className="inline-block mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium">
                  <Star className="w-4 h-4 fill-primary" />
                  Your Journey Starts Here
                </span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6">
                <span className="block text-foreground">Your Growth.</span>
                <span className="block text-gradient mt-2">Your Ascend.</span>
              </h1>
              
              <p className="max-w-3xl mx-auto text-lg sm:text-xl text-muted-foreground mb-8">
                UBA is where basketball talent meets limitless opportunity. No traditional gatekeepers. 
                No arbitrary barriers. Just pure, merit-based growth powered by fans who believe in you.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="gradient-primary text-lg px-8 group"
                  onClick={() => navigate('/ascender-portal')}
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8"
                  onClick={() => setActiveTab('about')}
                >
                  Learn More
                </Button>
              </div>
            </div>

            {/* Growth Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gradient mb-2">100% Merit</div>
                  <p className="text-sm text-muted-foreground">Your skill determines your rank</p>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gradient mb-2">Fan Powered</div>
                  <p className="text-sm text-muted-foreground">Community drives your growth</p>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gradient mb-2">Global Access</div>
                  <p className="text-sm text-muted-foreground">Beyond traditional barriers</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Player Benefits */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Player <span className="text-gradient">Benefits</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Why the best players outside traditional paths are choosing UBA as their platform for growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={benefit.title}
                className="card-hover border-2 border-border hover:border-primary/50 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* The UBA Difference */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                  A New Path in <span className="text-gradient">Basketball</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">No Gatekeepers</h3>
                      <p className="text-muted-foreground">
                        Traditional basketball has gatekeepers who control who gets opportunities. 
                        UBA removes all barriers—your talent and effort are the only requirements.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Beyond Overseas</h3>
                      <p className="text-muted-foreground">
                        For players outside the NBA, options are often limited to overseas leagues. 
                        UBA offers a revolutionary alternative—a platform built for the digital age.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Fan-Powered Success</h3>
                      <p className="text-muted-foreground">
                        Your fans aren't just spectators—they're partners in your journey. 
                        Their engagement, support, and belief directly influence your growth and opportunities.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Merit-Based Growth</h3>
                      <p className="text-muted-foreground">
                        Everything in UBA is merit-based. Your ranking, opportunities, and success 
                        are determined by your performance, dedication, and the community you build.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="absolute -top-6 -left-6 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
                <img
                  src="https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&h=1000&fit=crop"
                  alt="Basketball player"
                  className="rounded-2xl shadow-2xl relative z-10 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Card className="gradient-primary relative overflow-hidden animate-fade-in">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-32 -translate-x-32" />
            
            <CardContent className="p-12 text-center relative z-10">
              <Star className="w-16 h-16 text-white mx-auto mb-6 fill-white" />
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to Start Your Ascent?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Join the UBA community and discover what happens when talent meets opportunity 
                without gatekeepers, barriers, or limitations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="text-lg px-8 group bg-white text-primary hover:bg-white/90"
                  onClick={() => navigate('/ascender-portal')}
                >
                  Join as Ascender
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 border-white text-white hover:bg-white/10"
                  onClick={() => setActiveTab('upcoming')}
                >
                  View Upcoming Features
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
