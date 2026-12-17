import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Trophy, Gift, Star, Zap, Award, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';

export function AscendPoints() {
  const rewards = [
    {
      icon: Gift,
      title: 'Exclusive Merchandise',
      points: 1000,
      description: 'Redeem for official UBA gear',
      available: true,
    },
    {
      icon: Star,
      title: 'VIP Game Tickets',
      points: 2500,
      description: 'Court-side seats for any game',
      available: true,
    },
    {
      icon: Award,
      title: 'Meet & Greet Pass',
      points: 5000,
      description: 'Meet your favorite player',
      available: true,
    },
    {
      icon: Trophy,
      title: 'Season Pass',
      points: 10000,
      description: 'Access to all games this season',
      available: false,
    },
  ];

  const activities = [
    { action: 'Watched Game #34', points: '+50', time: '2 hours ago' },
    { action: 'Voted for MVP', points: '+25', time: '1 day ago' },
    { action: 'Shared Highlight', points: '+10', time: '2 days ago' },
    { action: 'Daily Check-in', points: '+5', time: '3 days ago' },
  ];

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Points Balance Card */}
      <Card className="lg:col-span-1 border-2 border-primary/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            Your Points
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <p className="text-5xl font-bold text-gradient mb-2">3,450</p>
            <p className="text-sm text-muted-foreground">Ascend Points</p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">This Month</span>
              <span className="font-semibold text-green-600">+450 pts</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Rank</span>
              <span className="font-semibold">#247 / 12,456</span>
            </div>
          </div>

          <Button className="w-full gradient-primary">
            <TrendingUp className="w-4 h-4 mr-2" />
            Earn More Points
          </Button>
        </CardContent>
      </Card>

      {/* Available Rewards */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Available Rewards</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {rewards.map((reward, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 transition-all ${
                  reward.available
                    ? 'border-primary/20 hover:border-primary/50 bg-card'
                    : 'border-muted bg-muted/30 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    reward.available ? 'gradient-primary' : 'bg-muted'
                  }`}>
                    <reward.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm mb-1">{reward.title}</h4>
                    <p className="text-xs text-muted-foreground">{reward.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">{reward.points} pts</span>
                  <Button
                    size="sm"
                    variant={reward.available ? 'default' : 'outline'}
                    disabled={!reward.available}
                    className={reward.available ? 'gradient-primary' : ''}
                  >
                    {reward.available ? 'Redeem' : 'Locked'}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activities */}
          <div>
            <h4 className="font-semibold mb-3">Recent Activity</h4>
            <div className="space-y-2">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <span className="text-sm font-bold text-green-600">{activity.points}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
