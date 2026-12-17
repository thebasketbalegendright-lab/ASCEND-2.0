export type SupportEvent = {
  id: string;
  fanId: string;
  playerId: string;
  playerName: string;
  fanName: string;
  points: number;
  createdAt: string;
};

export type WeeklySupportData = {
  labels: string[];
  dailyHypes: number[];
  dailyMerit: number[];
  totalHypes: number;
  totalMerit: number;
  uniqueSupporters: number;
};

export type SupportedPlayerData = {
  playerId: string;
  playerName: string;
  totalHypes: number;
  totalMerit: number;
  dailyMerit: number[];
};

export type PlayerSupportSummary = {
  fanBoosts: number;
  supportMerit: number;
  uniqueSupporters: number;
};

export type FanSupportSummary = {
  playersSupported: number;
  fanBoostsSent: number;
  meritContributed: number;
};

export function getPlayerSupportSummary(events: SupportEvent[]): PlayerSupportSummary {
  return {
    fanBoosts: events.length,
    supportMerit: events.reduce((sum, event) => sum + (Number.isFinite(event.points) ? event.points : 0), 0),
    uniqueSupporters: new Set(events.map((event) => event.fanId)).size,
  };
}

export function getFanSupportSummary(events: SupportEvent[]): FanSupportSummary {
  return {
    playersSupported: buildSupportedPlayersData(events).length,
    fanBoostsSent: events.length,
    meritContributed: events.reduce((sum, event) => sum + (Number.isFinite(event.points) ? event.points : 0), 0),
  };
}

function getDayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export function getSupportWeekLabels(now = new Date()) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    return {
      date,
      key: getDayKey(date),
      label: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date),
    };
  });
}

export function buildWeeklySupportData(events: SupportEvent[], now = new Date()): WeeklySupportData {
  const week = getSupportWeekLabels(now);
  const dailyHypes = Array(week.length).fill(0) as number[];
  const dailyMerit = Array(week.length).fill(0) as number[];
  const weeklyEvents = events.filter((event) => {
    const date = new Date(event.createdAt);
    return !Number.isNaN(date.getTime()) && week.some((day) => day.key === getDayKey(date));
  });

  weeklyEvents.forEach((event) => {
    const dayIndex = week.findIndex((day) => day.key === getDayKey(new Date(event.createdAt)));
    if (dayIndex < 0) return;
    dailyHypes[dayIndex] += 1;
    dailyMerit[dayIndex] += Number.isFinite(event.points) ? event.points : 0;
  });

  return {
    labels: week.map((day) => day.label),
    dailyHypes,
    dailyMerit,
    totalHypes: weeklyEvents.length,
    totalMerit: weeklyEvents.reduce((total, event) => total + (Number.isFinite(event.points) ? event.points : 0), 0),
    uniqueSupporters: new Set(weeklyEvents.map((event) => event.fanId)).size,
  };
}

export function buildSupportedPlayersData(events: SupportEvent[], now = new Date()): SupportedPlayerData[] {
  const week = getSupportWeekLabels(now);
  const players = new Map<string, SupportedPlayerData>();

  events.forEach((event) => {
    const key = event.playerId || event.playerName;
    if (!key) return;
    const player = players.get(key) ?? {
      playerId: key,
      playerName: event.playerName || 'UBA Player',
      totalHypes: 0,
      totalMerit: 0,
      dailyMerit: Array(week.length).fill(0) as number[],
    };
    const points = Number.isFinite(event.points) ? event.points : 0;
    player.totalHypes += 1;
    player.totalMerit += points;

    const createdAt = new Date(event.createdAt);
    const dayIndex = Number.isNaN(createdAt.getTime())
      ? -1
      : week.findIndex((day) => day.key === getDayKey(createdAt));
    if (dayIndex >= 0) player.dailyMerit[dayIndex] += points;
    players.set(key, player);
  });

  return [...players.values()].sort((a, b) => b.totalMerit - a.totalMerit);
}
