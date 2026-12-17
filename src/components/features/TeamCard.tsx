import { Card, CardContent } from '../ui/card';
import { TrendingUp } from 'lucide-react';

interface Team {
  id: number;
  name: string;
  wins: number;
  losses: number;
  logo: string;
  color: string;
}

interface TeamCardProps {
  team: Team;
}

export function TeamCard({ team }: TeamCardProps) {
  const winPercentage = ((team.wins / (team.wins + team.losses)) * 100).toFixed(1);

  return (
    <Card className="card-hover overflow-hidden group">
      <div className={`h-32 bg-gradient-to-br ${team.color} flex items-center justify-center`}>
        <span className="text-6xl group-hover:scale-110 transition-transform">{team.logo}</span>
      </div>

      <CardContent className="p-5 space-y-4">
        <div>
          <h3 className="font-bold text-xl mb-1">{team.name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>{winPercentage}% Win Rate</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
          <div>
            <div className="text-2xl font-bold text-primary">{team.wins}</div>
            <div className="text-xs text-muted-foreground">Wins</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-muted-foreground">{team.losses}</div>
            <div className="text-xs text-muted-foreground">Losses</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
