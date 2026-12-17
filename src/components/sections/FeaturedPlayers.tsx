import { PlayerCard } from '../features/PlayerCard';

const players = [
  {
    id: 1,
    name: 'Marcus "Flash" Johnson',
    position: 'Point Guard',
    team: 'Thunder Bolts',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=400&fit=crop',
    stats: { ppg: 24.5, apg: 8.2, rpg: 4.1 },
  },
  {
    id: 2,
    name: 'Jordan "The Wall" Williams',
    position: 'Center',
    team: 'Steel Giants',
    image: 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=400&h=400&fit=crop',
    stats: { ppg: 18.3, apg: 2.1, rpg: 12.7 },
  },
  {
    id: 3,
    name: 'Alex "Sniper" Chen',
    position: 'Shooting Guard',
    team: 'Phoenix Risers',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=400&fit=crop',
    stats: { ppg: 21.8, apg: 3.5, rpg: 5.2 },
  },
  {
    id: 4,
    name: 'Dante "Ice" Martinez',
    position: 'Small Forward',
    team: 'Arctic Wolves',
    image: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&h=400&fit=crop',
    stats: { ppg: 19.6, apg: 4.8, rpg: 6.9 },
  },
];

export function FeaturedPlayers() {
  return (
    <section id="players" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Players</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Meet the exceptional athletes who bring energy, skill, and passion to the court every game.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {players.map((player, index) => (
            <div
              key={player.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PlayerCard player={player} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
