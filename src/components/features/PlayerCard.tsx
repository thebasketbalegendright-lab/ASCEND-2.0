import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

interface Player {
  id: number;
  name: string;
  position: string;
  team: string;
  image: string;
  stats: {
    ppg: number;
    apg: number;
    rpg: number;
  };
}

interface PlayerCardProps {
  player: Player;
}

export function PlayerCard({ player }: PlayerCardProps) {
  return (
    <Card className="card-hover overflow-hidden group">
      <div className="relative h-64 overflow-hidden">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        <Badge className="absolute top-4 right-4 gradient-primary">
          {player.position}
        </Badge>
      </div>

      <CardContent className="p-5 space-y-4">
        <div>
          <h3 className="font-bold text-xl mb-1">{player.name}</h3>
          <p className="text-sm text-muted-foreground">{player.team}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
          <div className="text-center">
            <div className="font-bold text-lg text-primary">{player.stats.ppg}</div>
            <div className="text-xs text-muted-foreground">PPG</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-lg text-primary">{player.stats.apg}</div>
            <div className="text-xs text-muted-foreground">APG</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-lg text-primary">{player.stats.rpg}</div>
            <div className="text-xs text-muted-foreground">RPG</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
