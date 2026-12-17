import { Card, CardContent } from '../ui/card';
import { Star, TrendingUp, Activity, Heart, MessageCircle, Bell, UserPlus, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

export function FavoriteAscenders() {
  const [followedPlayers, setFollowedPlayers] = useState<Set<number>>(new Set([0, 1]));
  const [ascendedPlayers, setAscendedPlayers] = useState<Set<number>>(new Set());
  const [descendedPlayers, setDescendedPlayers] = useState<Set<number>>(new Set());

  const toggleFollow = (index: number) => {
    setFollowedPlayers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const toggleAscend = (index: number) => {
    setAscendedPlayers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
    setDescendedPlayers(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const toggleDescend = (index: number) => {
    setDescendedPlayers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
    setAscendedPlayers(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const favorites = [
    {
      name: 'Marcus "Flash" Johnson',
      team: 'Thunder Bolts',
      position: 'Point Guard',
      image: 'https://images.unsplash.com/photo-1599266702643-c2c0e8674e04?w=200&h=200&fit=crop',
      stats: {
        ppg: 24.5,
        apg: 8.2,
        rpg: 4.1,
      },
      recentPerformance: 'up',
      lastGame: '32 pts, 9 ast, 5 reb',
      nextGame: 'Tomorrow vs Storm Riders',
    },
    {
      name: 'DeAndre Williams',
      team: 'Fire Hawks',
      position: 'Center',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=200&h=200&fit=crop',
      stats: {
        ppg: 18.3,
        apg: 2.1,
        rpg: 12.7,
      },
      recentPerformance: 'up',
      lastGame: '22 pts, 15 reb, 3 blk',
      nextGame: 'Friday vs Ice Warriors',
    },
    {
      name: 'Tyler Chen',
      team: 'Storm Riders',
      position: 'Shooting Guard',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=200&h=200&fit=crop',
      stats: {
        ppg: 21.8,
        apg: 3.5,
        rpg: 5.2,
      },
      recentPerformance: 'down',
      lastGame: '15 pts, 4 ast, 6 reb',
      nextGame: 'Tomorrow vs Thunder Bolts',
    },
  ];

  return (
    <div className="grid gap-4">
      {favorites.map((player, index) => (
        <Card key={index} className="card-hover">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-12 gap-6">
              {/* Player Info */}
              <div className="md:col-span-4 flex items-center gap-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-primary shadow-lg">
                    <img
                      src={player.image}
                      alt={player.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center border-2 border-background">
                    <Heart className="w-3 h-3 text-white fill-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{player.name}</h3>
                  <p className="text-sm text-muted-foreground">{player.position}</p>
                  <p className="text-sm font-semibold text-primary">{player.team}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="md:col-span-3 flex items-center">
                <div className="grid grid-cols-3 gap-4 w-full">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gradient">{player.stats.ppg}</p>
                    <p className="text-xs text-muted-foreground">PPG</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gradient">{player.stats.apg}</p>
                    <p className="text-xs text-muted-foreground">APG</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gradient">{player.stats.rpg}</p>
                    <p className="text-xs text-muted-foreground">RPG</p>
                  </div>
                </div>
              </div>

              {/* Recent Performance */}
              <div className="md:col-span-3 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    player.recentPerformance === 'up' ? 'bg-green-500/10' : 'bg-red-500/10'
                  }`}>
                    <TrendingUp className={`w-4 h-4 ${
                      player.recentPerformance === 'up' ? 'text-green-600' : 'text-red-600 rotate-180'
                    }`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Last Game</p>
                    <p className="text-sm font-semibold">{player.lastGame}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs">{player.nextGame}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="md:col-span-2 flex flex-col justify-center gap-2">
                <Button 
                  size="sm" 
                  variant={followedPlayers.has(index) ? "default" : "outline"}
                  className={followedPlayers.has(index) ? "w-full gradient-primary" : "w-full"}
                  onClick={() => toggleFollow(index)}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  {followedPlayers.has(index) ? 'Following' : 'Follow'}
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    size="sm" 
                    variant={ascendedPlayers.has(index) ? "default" : "outline"}
                    className={ascendedPlayers.has(index) ? "gradient-primary" : ""}
                    onClick={() => toggleAscend(index)}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant={descendedPlayers.has(index) ? "destructive" : "outline"}
                    onClick={() => toggleDescend(index)}
                  >
                    <ArrowDown className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Add More Button */}
      <Card className="border-2 border-dashed border-primary/30 hover:border-primary/50 transition-colors cursor-pointer">
        <CardContent className="p-8 flex items-center justify-center">
          <Button variant="ghost" className="text-primary">
            <Star className="w-5 h-5 mr-2" />
            Add More Favorite Ascenders
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
