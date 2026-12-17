import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export function PortalStats() {
  const stats = [
    {
      title: 'Points Per Game',
      value: '24.5',
      change: '+2.3',
      trend: 'up',
      icon: Activity,
    },
    {
      title: 'Assists Per Game',
      value: '8.2',
      change: '+0.8',
      trend: 'up',
      icon: Activity,
    },
    {
      title: 'Rebounds Per Game',
      value: '4.1',
      change: '-0.3',
      trend: 'down',
      icon: Activity,
    },
    {
      title: 'Field Goal %',
      value: '47.8%',
      change: '+3.2%',
      trend: 'up',
      icon: Activity,
    },
    {
      title: 'Free Throw %',
      value: '84.5%',
      change: '+1.5%',
      trend: 'up',
      icon: Activity,
    },
    {
      title: 'Player Efficiency',
      value: '22.8',
      change: '+4.1',
      trend: 'up',
      icon: Activity,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="card-hover">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              <span>{stat.title}</span>
              <stat.icon className="w-4 h-4 text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-bold text-gradient">{stat.value}</div>
              <div
                className={`flex items-center gap-1 text-sm font-semibold ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{stat.change}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">vs last month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
