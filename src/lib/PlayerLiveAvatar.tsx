import React from 'react';

interface PlayerProfileLiveAvatarProps {
  src: string;
  playerName: string;
  isLive?: boolean;
  sizLe?: 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

export const PlayerProfileLiveAvatar: React.FC<PlayerProfileLiveAvatarProps> = ({
  src,
  playerName,
  isLive = false,
  size = 'lg',
  onClick,
}) => {
  // Dimensions tailored for Profile Headers
  const sizeMap = {
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
    xl: 'w-36 h-36',
  };

  const badgeSizeMap = {
    md: 'text-[9px] px-2 py-0.5 -bottom-2',
    lg: 'text-[10px] px-2.5 py-0.5 -bottom-2.5',
    xl: 'text-xs px-3 py-1 -bottom-3',
  };

  return (
    <div 
      onClick={onClick}
      className={`relative inline-flex items-center justify-center ${onClick ? 'cursor-pointer' : ''}`}
    >
      {/* 1. Double-Layer Live Pulse Rings */}
      {isLive && (
        <>
          {/* Outer Expanding Wave */}
          <span 
            className={`absolute rounded-full bg-red-600 animate-ping opacity-40 ${sizeMap[size]}`} 
            style={{ animationDuration: '2.5s' }}
          />
          
          {/* Inner Glowing Aura Ring */}
          <span 
            className={`absolute -inset-1.5 rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 animate-pulse opacity-90 blur-[2px]`}
          />
        </>
      )}

      {/* 2. Avatar Container with Dark Border Gap */}
      <div className={`relative rounded-full p-[3px] ${isLive ? 'bg-gradient-to-tr from-red-600 to-amber-400' : 'bg-slate-800'} ${sizeMap[size]}`}>
        <img
          src={src}
          alt={playerName}
          className="w-full h-full rounded-full object-cover border-4 border-slate-950 bg-slate-900"
        />
      </div>

      {/* 3. Sleek LIVE Badge overlay at the base */}
      {isLive && (
        <div className={`absolute z-10 flex items-center gap-1.5 bg-red-600 text-white font-black tracking-widest uppercase rounded-full border-2 border-slate-950 shadow-xl backdrop-blur-md ${badgeSizeMap[size]}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span>LIVE</span>
        </div>
      )}
    </div>
  );
}; 