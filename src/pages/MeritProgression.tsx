import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

interface MeritProgressionCardProps {
  player?: { ascendPoints?: number; meritScore?: number };
  lastMatchResult?: { meritAdjustment: number };
}

export default function MeritProgressionCard({ player, lastMatchResult }: MeritProgressionCardProps) {
  // Ensure Ascend points stay cleanly capped between 0 and 100
  const ascendPoints = Math.min(Math.max(player?.ascendPoints || 0, 0), 100);

  return (
    <Card className="bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-2 border-cyan-500/30 text-white shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold tracking-tight text-cyan-400">
          Rank & Merit Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Merit Score Section */}
        <div className="flex justify-between items-center p-4 bg-gray-900/50 rounded-lg border border-cyan-500/20">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">Current Merit Score</p>
            <p className="text-3xl font-black text-white">{player?.meritScore ?? 0}</p>
          </div>
          {lastMatchResult && (
            <div className="text-right">
              <p className="text-xs text-gray-400 uppercase tracking-wider">Last Adjustment</p>
              <p className={`text-lg font-bold ${lastMatchResult.meritAdjustment >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {lastMatchResult.meritAdjustment >= 0 ? `+${lastMatchResult.meritAdjustment}` : lastMatchResult.meritAdjustment}
              </p>
            </div>
          )}
        </div>

        {/* 0 to 100 Ascend Points Progression */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-semibold">
            <span className="text-gray-300">Ascend Progression</span>
            <span className="text-cyan-400">{ascendPoints} / 100 AP</span>
          </div>
          <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden p-0.5 border border-cyan-500/30">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${ascendPoints}%` }}
            />
          </div>
        </div>

      </CardContent>
    </Card>
  );
}