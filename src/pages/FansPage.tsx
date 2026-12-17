import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';
import { Users, Heart, Gift, ShoppingBag, Star, Trophy, Zap, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { TabType } from '../App';

export function FansPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const benefits = [
    {
      icon: Users,
      title: 'Build Your Community',
      description: 'Connect with passionate basketball fans worldwide who share your love for the game. Create lasting friendships, join fan groups, and become part of a movement that\'s changing sports forever.',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Gift,
      title: 'Earn Built-In Rewards',
      description: 'Your engagement matters. Earn rewards for supporting players, participating in the community, attending events, and helping ascenders grow. The more you engage, the more you gain.',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: ShoppingBag,
      title: 'Exclusive Merchandise',
      description: 'Access exclusive UBA merchandise, limited edition player gear, and special fan-only items. Show your support with pride and represent your favorite ascenders in style.',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      icon: Star,
      title: 'Meet Other Ascendites',
      description: 'Join a vibrant community of Ascendites—fans who believe in empowering talent. Network, collaborate, and share your passion with like-minded individuals who are transforming basketball.',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      icon: Trophy,
      title: 'Direct Player Impact',
      description: 'Your support directly influences player growth and success. Through the Merit Ranking Score system, your engagement helps talented players rise and achieve their dreams.',
      gradient: 'from-red-500 to-rose-600',
    },
    {
      icon: Zap,
      title: 'Exclusive Access',
      description: 'Get behind-the-scenes content, early access to events, special meet-and-greets, and direct interaction with your favorite players. Experience basketball like never before.',
      gradient: 'from-teal-500 to-cyan-600',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-24 pb-16">
        {/* Hero Section with Quote */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
            <div className="text-center mb-16 animate-fade-in">
              <div className="inline-block mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium">
                  <Heart className="w-4 h-4 fill-primary" />
                  Powered by Fans
                </span>
              </div>
              
              {/* Quote Section */}
              <div className="max-w-4xl mx-auto mb-12">
                <div className="relative">
                  <div className="absolute -top-8 -left-4 text-8xl text-primary/20 font-serif">"</div>
                  <div className="relative bg-card/50 backdrop-blur-sm border-2 border-primary/20 rounded-2xl p-8 shadow-2xl">
                    <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-relaxed">
                      <span className="text-foreground">Fans have been </span>
                      <span className="text-gradient">ignored</span>
                      <span className="text-foreground"> in the sports world and haven't made an </span>
                      <span className="text-gradient">impact</span>
                      <span className="text-foreground">. It's finally their opportunity to help others </span>
                      <span className="text-gradient">ascend</span>
                      <span className="text-foreground">.</span>
                    </blockquote>
                  </div>
                  <div className="absolute -bottom-8 -right-4 text-8xl text-primary/20 font-serif">"</div>
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6">
                <span className="block text-foreground">Your Voice.</span>
                <span className="block text-gradient mt-2">Your Impact.</span>
              </h1>
              
              <p className="max-w-3xl mx-auto text-lg sm:text-xl text-muted-foreground mb-8">
                For too long, fans have been spectators. At UBA, you're not just watching—you're 
                actively shaping careers, building communities, and changing the game forever.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="gradient-primary text-lg px-8 group"
                  onClick={() => navigate('/ascendite-portal')}
                >
                  Become an Ascendite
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

            {/* Impact Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Heart className="w-12 h-12 text-primary mx-auto mb-4 fill-primary" />
                  <div className="text-3xl font-bold text-gradient mb-2">Real Impact</div>
                  <p className="text-sm text-muted-foreground">Direct influence on player success</p>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gradient mb-2">Community</div>
                  <p className="text-sm text-muted-foreground">Connect with passionate fans</p>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gradient mb-2">Rewards</div>
                  <p className="text-sm text-muted-foreground">Earn for your engagement</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Fan Benefits */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Ascendite <span className="text-gradient">Benefits</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Being an Ascendite means more than just watching basketball—it means transforming the sport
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

        {/* How It Works */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                How Ascendites <span className="text-gradient">Make an Impact</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-fade-in">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Boost Merit Rankings</h3>
                    <p className="text-muted-foreground">
                      Your engagement directly influences player Merit Ranking Scores. Support your favorite 
                      ascenders through likes, shares, and active participation to help them climb the ranks.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary fill-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Build Relationships</h3>
                    <p className="text-muted-foreground">
                      Connect directly with players through the platform. Your support and feedback help 
                      them grow, and you get exclusive access to their journey every step of the way.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Unlock Exclusive Content</h3>
                    <p className="text-muted-foreground">
                      Get behind-the-scenes access, training footage, personal messages, and exclusive 
                      events. Experience basketball from a perspective no traditional fan platform offers.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Join the Community</h3>
                    <p className="text-muted-foreground">
                      Meet other Ascendites who share your passion. Create fan groups, organize watch 
                      parties, and become part of a movement that's revolutionizing sports engagement.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="absolute -top-6 -left-6 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
                <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-accent/20 rounded-full blur-[100px]" />
                <img
                  src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=1000&fit=crop"
                  alt="Basketball fans"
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
              <Heart className="w-16 h-16 text-white mx-auto mb-6 fill-white" />
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to Make an Impact?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of Ascendites who are changing the game. Your support matters. 
                Your voice counts. Your impact is real.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="text-lg px-8 group bg-white text-primary hover:bg-white/90"
                  onClick={() => navigate('/ascendite-portal')}
                >
                  Join as Ascendite
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 border-white text-white hover:bg-white/10"
                  onClick={() => setActiveTab('rising-network')}
                >
                  Explore Community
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
