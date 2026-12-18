import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import type { User as AuthUser } from "../contexts/AuthContext";
import { db } from "../lib/firebase";
import { collection, doc, increment, onSnapshot, query, where, writeBatch, serverTimestamp, type Unsubscribe } from "firebase/firestore";
import { Home, Search, MapPin, Trophy, Settings, Zap, LogOut, UserPlus, UserCheck, Gamepad2, HeartHandshake, User, Globe2, Radio, ShoppingBag, LockKeyhole, Wallet, ChevronRight, TrendingUp, Shield, Activity, BadgeCheck, CalendarDays, CircleGauge, UserRound, MessageSquare, Bell, BellRing } from "lucide-react";
import { trackEvent } from "../lib/analytics";
import { ARENAS } from "../lib/checkins";
import { awardFanPoints, checkInAwardKey, recordFanObjectiveProgress } from "../lib/fanPoints";
import PlayerCommunityHub from "../components/features/PlayerCommunityHub";
import { FanProfileObjectives } from "../components/features/FanProfileObjectives";
import FanSupportDashboard from "../components/features/FanSupportDashboard";
import { sendStreamEmoteToPlayer } from "../lib/supabase/network";
import { getProtectedSupabaseClient } from "../lib/supabase/sessionBridge";
import type { RealtimeChannel } from "@supabase/supabase-js";

interface Player {
  id: string;
  displayName?: string;
  fullName?: string;
  name?: string;
  archetype?: string;
  position?: string;
  node?: string;
  heightFeet?: number;
  heightInches?: number;
  team?: string;
  meritScore?: number;
  status?: string;
}

interface SupportUpdate {
  id: string;
  fanId: string;
  playerId: string;
  playerName: string;
  fanName: string;
  points: number;
  createdAt: string;
}

interface SpectatorQueue {
  arenaId: string;
  queuedAt: string;
}

export default function AscenditePortal() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [positionFilter, setPositionFilter] = useState("");
  const [nodeFilter, setNodeFilter] = useState("");
  const [heightFilter, setHeightFilter] = useState("");
  const [selectedNodeId, setSelectedNodeId] = useState(ARENAS[0]?.id || "");
  const [spectatorQueue, setSpectatorQueue] = useState<SpectatorQueue | null>(null);
  const [queueBusy, setQueueBusy] = useState(false);
  const [queueMessage, setQueueMessage] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [followedIds, setFollowedIds] = useState<string[]>([]);
  const [lobbyFilter, setLobbyFilter] = useState<"live" | "teams" | "players">("live");
  const [notifiedIds, setNotifiedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [fanPoints, setFanPoints] = useState(() => user?.fanPoints ?? 0);
  const [apBalance, setApBalance] = useState(0);
  const [supportUpdates, setSupportUpdates] = useState<SupportUpdate[]>([]);
  const [boostingPlayerId, setBoostingPlayerId] = useState<string | null>(null);
  const [sendingEmote, setSendingEmote] = useState<string | null>(null);
  const [emoteStatus, setEmoteStatus] = useState("");
  const playerSearchUnsubscribe = useRef<Unsubscribe | null>(null);

  useEffect(() => () => playerSearchUnsubscribe.current?.(), []);

  useEffect(() => {
    if (!user?.id) {
      setSpectatorQueue(null);
      return;
    }
    try {
      setSpectatorQueue(JSON.parse(localStorage.getItem(`uba_spectator_queue_${user.id}`) || "null"));
    } catch {
      setSpectatorQueue(null);
    }
  }, [user?.id]);

  useEffect(() => {
    const stored = localStorage.getItem(`uba_following_${user?.id || "guest"}`);
    if (stored) setFollowedIds(JSON.parse(stored));
  }, [user?.id]);

  useEffect(() => {
    const stored = localStorage.getItem(`uba_live_alerts_${user?.id || "guest"}`);
    if (stored) setNotifiedIds(JSON.parse(stored));
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) {
      setFanPoints(0);
      return;
    }

    setFanPoints(user.fanPoints ?? 0);
    return onSnapshot(
      doc(db, "users", user.id),
      (snapshot) => setFanPoints(snapshot.exists() ? snapshot.data().fanPoints ?? 0 : 0),
      (error) => console.error("Fan points listener error:", error),
    );
  }, [user?.id, user?.fanPoints]);

  useEffect(() => {
    if (!user?.id || user.role !== "ascendite") {
      setApBalance(0);
      return;
    }

    let active = true;
    let channel: RealtimeChannel | undefined;
    void getProtectedSupabaseClient().then(async (supabase) => {
      const { data: profileId, error: profileIdError } = await supabase.rpc("get_current_profile_id");
      if (profileIdError) throw profileIdError;
      if (!profileId) throw new Error("Supabase profile mapping is missing.");
      const { data, error } = await supabase
        .from("profiles")
        .select("ap_balance")
        .eq("id", profileId)
        .single();
      if (error) throw error;
      if (!active) return;
      setApBalance(data.ap_balance);
      channel = supabase
        .channel(`fan-ap-balance:${profileId}`)
        .on(
          "postgres_changes",
          { event: "UPDATE", schema: "public", table: "profiles", filter: `id=eq.${profileId}` },
          (payload) => setApBalance(payload.new.ap_balance),
        )
        .subscribe((status) => {
          if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            console.error(`Fan AP subscription status: ${status}`);
          }
        });
    }).catch((error: unknown) => {
      if (active) console.error("Supabase fan AP balance could not be loaded:", error);
    });

    return () => {
      active = false;
      const activeChannel = channel;
      if (activeChannel) void getProtectedSupabaseClient().then((supabase) => supabase.removeChannel(activeChannel));
    };
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!user?.id) {
      setSupportUpdates([]);
      return;
    }
    return onSnapshot(
      query(collection(db, "supportEvents"), where("fanId", "==", user.id)),
      (snapshot) => {
        const updates = snapshot.docs.map((eventDoc) => {
          const data = eventDoc.data();
          return {
            id: eventDoc.id,
            fanId: data.fanId,
            playerId: data.playerId,
            playerName: data.playerName,
            fanName: data.fanName,
            points: data.points,
            createdAt: data.createdAt?.toDate?.()?.toISOString?.() || data.createdAt || new Date().toISOString(),
          } as SupportUpdate;
        }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        setSupportUpdates(updates);
      },
      (error) => {
        console.error("Fan support listener error:", error);
        setSupportUpdates([]);
      },
    );
  }, [user?.id]);

  const fanLevel = Math.floor(fanPoints / 100) + 1;
  const pointsIntoLevel = fanPoints % 100;

  const handleSearch = () => {
    setLoading(true);
    setMessage("");
    playerSearchUnsubscribe.current?.();
    playerSearchUnsubscribe.current = onSnapshot(
      collection(db, "playerDirectory"),
      (snap) => {
      const term = searchQuery.trim().toLowerCase();
      const list = snap.docs
        .map((playerDoc) => ({ id: playerDoc.id, ...playerDoc.data() } as Player))
        .filter((player) => {
          const playerHeight = typeof player.heightFeet === "number"
            ? (player.heightFeet * 12) + (player.heightInches || 0)
            : null;
          const requestedHeight = heightFilter ? Number(heightFilter) : null;
          const searchable = [
            player.displayName,
            player.fullName,
            player.name,
            player.archetype,
            player.position,
            player.team,
            player.node,
          ].filter(Boolean).join(" ").toLowerCase();
          const matchesTerm = !term || searchable.includes(term);
          const matchesPosition = !positionFilter || player.position?.toUpperCase() === positionFilter;
          const matchesNode = !nodeFilter.trim() || player.node?.toLowerCase().includes(nodeFilter.trim().toLowerCase());
          const matchesHeight = requestedHeight === null || playerHeight === requestedHeight;
          return matchesTerm && matchesPosition && matchesNode && matchesHeight;
        });
      setPlayers(list);
      if (list.length === 0) setMessage("No players found. Try a different name, position, or team.");
      setLoading(false);
      },
      (err) => {
        console.error("Player search error:", err);
        setMessage("Player search is temporarily unavailable.");
        setLoading(false);
      },
    );
  };

  useEffect(() => {
    if (activeTab === "checkin" && lobbyFilter !== "live" && players.length === 0) {
      handleSearch();
    }
  }, [activeTab, lobbyFilter]);

  const toggleFollow = (playerId: string) => {
    setFollowedIds((current) => {
      const willFollow = !current.includes(playerId);
      const next = current.includes(playerId)
        ? current.filter((id) => id !== playerId)
        : [...current, playerId];
      localStorage.setItem(`uba_following_${user?.id || "guest"}`, JSON.stringify(next));
      trackEvent("player_follow_changed", {
        action: willFollow ? "followed" : "unfollowed",
        location: "fan_portal",
      });
      return next;
    });
  };

  const toggleLiveAlert = (directoryId: string) => {
    setNotifiedIds((current) => {
      const next = current.includes(directoryId)
        ? current.filter((id) => id !== directoryId)
        : [...current, directoryId];
      localStorage.setItem(`uba_live_alerts_${user?.id || "guest"}`, JSON.stringify(next));
      return next;
    });
  };

  const handleSendEmote = async (player: Player, emoteType: "lockdown" | "swish" | "hype", apCost: number) => {
    if (!user?.id || user.role !== "ascendite") {
      setEmoteStatus("Sign in with a fan profile to send stream emotes.");
      return;
    }
    if (sendingEmote) return;
    setSendingEmote(`${player.id}:${emoteType}`);
    setEmoteStatus("");
    try {
      await sendStreamEmoteToPlayer({
        streamId: "centura-parc-blacktop",
        recipientFirebaseUid: player.id,
        emoteType,
        apCost,
      });
      if (emoteType === "hype") {
        void recordFanObjectiveProgress(user.id, "hypes", "daily").catch((progressError: unknown) => {
          console.error("Could not update daily Hype objective:", progressError);
        });
      }
      setEmoteStatus(`${emoteType} emote sent. ${apCost} AP transferred to the player.`);
    } catch (error) {
      setEmoteStatus(error instanceof Error ? error.message : "The emote could not be sent.");
    } finally {
      setSendingEmote(null);
    }
  };

  const handleBoost = async (player: Player) => {
    if (!user?.id || user.role !== "ascendite") {
      setMessage("Sign in with a fan profile to boost players.");
      return;
    }
    if (boostingPlayerId) return;
    const eventId = crypto.randomUUID();
    try {
      setBoostingPlayerId(player.id);
      const playerRef = doc(db, "playerDirectory", player.id);
      const eventRef = doc(db, "supportEvents", eventId);
      const playerName = player.displayName || player.fullName || player.name || "UBA Player";
      const fanName = user.username || user.fullName || "Ascendite";
      const batch = writeBatch(db);
      batch.update(playerRef, {
        meritScore: increment(10),
        lastBoostEventId: eventId,
      });
      batch.set(eventRef, {
        eventId,
        fanId: user.id,
        fanName,
        playerId: player.id,
        playerName,
        points: 10,
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      setPlayers((prev) =>
        prev.map((p) => (p.id === player.id ? { ...p, meritScore: (p.meritScore || 0) + 10 } : p))
      );
      setMessage("Player boosted by 10 Merit points.");
      trackEvent("player_boost_completed", {
        merit_points: 10,
        location: "fan_portal",
      });
    } catch (err) {
      console.error("Error boosting player:", err);
      setMessage("This player could not be boosted right now.");
    } finally {
      setBoostingPlayerId(null);
    }
  };

  const handleSpectatorQueue = async () => {
    const arena = ARENAS.find((item) => item.id === selectedNodeId);
    if (!arena || !user?.id) return;
    setQueueBusy(true);
    setQueueMessage("");
    const queueEntry = { arenaId: arena.id, queuedAt: new Date().toISOString() };
    localStorage.setItem(`uba_spectator_queue_${user.id}`, JSON.stringify(queueEntry));
    setSpectatorQueue(queueEntry);
    try {
      const result = await awardFanPoints(user.id, {
        awardKey: checkInAwardKey(arena.id),
        points: 10,
      });
      setQueueMessage(result.awarded
        ? `Queued at ${arena.name}. You earned 10 Fan Points.`
        : `Queued at ${arena.name}. Today's node reward was already claimed.`);
    } catch (error) {
      console.error("Spectator queue reward error:", error);
      setQueueMessage(`Queued at ${arena.name}. Your spectator spot is active.`);
    } finally {
      setQueueBusy(false);
    }
    trackEvent("fan_spectator_queue_joined", {
      arena: arena.id,
      location: "fan_portal_lobby",
    });
  };

  const handleLeaveSpectatorQueue = () => {
    if (user?.id) localStorage.removeItem(`uba_spectator_queue_${user.id}`);
    setSpectatorQueue(null);
    setQueueMessage("You left the spectator queue.");
    trackEvent("fan_spectator_queue_left", {
      location: "fan_portal_lobby",
    });
  };

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  const fanHandle = `@${(user?.username || user?.fullName || "FAN_ATIC_00").trim().replace(/\s+/g, "_").toUpperCase()}`;
  const fanTabs = [
    { id: "dashboard", label: "HOME", icon: Home },
    { id: "checkin", label: "LOBBY", icon: Gamepad2 },
    { id: "community", label: "COMMUNITY", icon: MessageSquare },
    { id: "rankings", label: "SUPPORT", icon: HeartHandshake },
    { id: "settings", label: "PROFILE", icon: User },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white selection:bg-cyan-400 selection:text-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(8,145,178,0.2),rgba(2,6,23,0.94)_52%,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(#082f49_1px,transparent_1px),linear-gradient(90deg,#082f49_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] p-4 sm:p-6">
        <header className="flex flex-col gap-4 rounded-2xl border border-cyan-500/30 bg-slate-950/80 p-4 shadow-[0_0_24px_rgba(34,211,238,0.1)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400 bg-cyan-950 text-xl font-black text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.3)]">A</div>
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400">UBA FAN CENTRAL <span className="text-slate-600">[ ACCESS NODE: {fanHandle} ]</span></p>
              <h1 className="mt-1 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">Welcome, <span className="text-cyan-400">{fanHandle}!</span></h1>
              <p className="mt-1 text-[10px] text-slate-500">Welcome to your Fan Dashboard.</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-3 lg:w-auto">
            <div className="min-w-0 flex-1 lg:w-72">
              <div className="mb-1.5 flex justify-between text-[9px] font-black uppercase tracking-wider text-cyan-400">
                <span>Fan Level {fanLevel}</span><span>{pointsIntoLevel} / 100 XP</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full border border-cyan-500/30 bg-slate-900">
                <div className="h-full rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)] transition-all duration-500" style={{ width: `${pointsIntoLevel}%` }} />
              </div>
            </div>
            <button onClick={handleSignOut} className="flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2.5 text-[9px] font-black uppercase tracking-widest text-slate-500 transition hover:border-rose-500/40 hover:text-rose-300" aria-label="Sign out of fan profile"><LogOut className="h-4 w-4" /> Sign Out</button>
          </div>
        </header>

        <nav className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-slate-800 bg-slate-950/80 p-1.5 sm:grid-cols-3 lg:grid-cols-5" aria-label="Fan Central navigation">
          {fanTabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-[10px] font-black uppercase tracking-widest transition ${activeTab === id ? "border border-cyan-300 bg-cyan-400 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.4)]" : "border border-transparent text-slate-500 hover:bg-slate-900 hover:text-cyan-300"}`}>
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
        </nav>

        <main className="mt-4">
        {activeTab === "community" && (
          <PlayerCommunityHub
            supportUpdates={supportUpdates}
            onOpenSupport={() => setActiveTab("rankings")}
          />
        )}

        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
            <div className="space-y-4">
              <FanPanel title="Live Network Match Map" icon={Globe2}>
                <div className="flex min-h-36 flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 p-5 text-center">
                  <Globe2 className="h-9 w-9 text-cyan-500/50" />
                  <p className="mt-3 text-xs font-black uppercase tracking-wider text-slate-400">No court nodes live</p>
                  <p className="mt-1 text-[9px] text-slate-600">Telemetry activates when a match starts.</p>
                </div>
              </FanPanel>
              <FanPanel title="Featured Ascensions" icon={Zap}>
                <EmptyState text="No featured players currently promoted" />
              </FanPanel>
              <FanPanel title="Network News" icon={Radio}>
                <EmptyState text="Live merit feed empty · awaiting node alerts" />
              </FanPanel>
              <FanPanel title="Explore & Rankings" icon={Search}>
                <button onClick={() => { setLobbyFilter("players"); setActiveTab("checkin"); }} className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-left text-[10px] font-bold text-slate-500 transition hover:border-cyan-500/30 hover:text-cyan-300"><span>Search nodes, players, teams...</span><Search className="h-3.5 w-3.5" /></button>
                <EmptyState text="No ranking data available" className="mt-2" />
              </FanPanel>
            </div>

            <div className="space-y-4">
              <FanPanel title="Discover Games" icon={Gamepad2}>
                <EmptyState text="No live team matches scheduled" />
              </FanPanel>
              <FanPanel title="Fan Accomplishments" icon={Trophy}>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((badge) => <div key={badge} className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/70 p-3 opacity-45"><Trophy className="h-5 w-5 text-cyan-500" /><span className="mt-1 text-[8px] font-black text-slate-500">LOCKED</span></div>)}
                </div>
                <p className="mt-4 text-[9px] font-black uppercase tracking-widest text-cyan-400">Player Support</p>
                <EmptyState text={followedIds.length ? `${followedIds.length} followed player${followedIds.length > 1 ? "s" : ""}` : "No followed players to cheer"} className="mt-2" />
                <p className="mt-4 text-[9px] font-black uppercase tracking-widest text-cyan-400">Official UBA Merch</p>
                <div className="mt-2 grid grid-cols-3 gap-2">{[1, 2, 3].map((item) => <div key={item} className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/70 p-3 opacity-50"><ShoppingBag className="h-5 w-5 text-slate-500" /><span className="mt-1 text-[8px] font-black text-slate-600">MERCH</span></div>)}</div>
                <p className="mt-4 text-[9px] font-black uppercase tracking-widest text-cyan-400">Engagement Challenges</p>
                <EmptyState text="No active polls or predictions open" className="mt-2" />
              </FanPanel>
            </div>

            <div className="space-y-4">
              <FanPanel title="Active Ascend Activity" icon={Radio}>
                <EmptyState text="No active fan challenges entered" />
              </FanPanel>
              <FanPanel title="Profile & Level" icon={User}>
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400 bg-cyan-950 text-lg font-black text-cyan-300">{(user?.fullName || "A").slice(0, 1).toUpperCase()}</div>
                  <div><h3 className="text-sm font-black text-white">{fanHandle}</h3><span className="mt-1 inline-block rounded border border-cyan-800 bg-cyan-950 px-2 py-0.5 text-[9px] font-black text-cyan-400">LEVEL {fanLevel} · SUPPORTER</span></div>
                </div>
                <p className="mt-4 text-[9px] font-black uppercase tracking-widest text-slate-500">Fan Badges & Achievements</p>
                <div className="mt-2 grid grid-cols-4 gap-2">{[1, 2, 3, 4, 5, 6, 7, 8].map((badge) => <div key={badge} className="flex aspect-square items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 opacity-45"><LockKeyhole className="h-3.5 w-3.5 text-slate-600" /></div>)}</div>
                <div className="mt-4 grid grid-cols-3 gap-1 text-center text-[8px] font-bold text-slate-600">
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-2">WATCHED<br />GAMES (0)</div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-2">PREDICTIONS<br />(0)</div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 p-2">TRADE<br />HISTORY (0)</div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                  <div><span className="block text-[9px] font-bold uppercase text-slate-500">Fan Points Balance</span><strong className="text-lg text-white">{fanPoints} FP</strong></div>
                  <button onClick={() => setActiveTab("settings")} className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-2 text-[9px] font-black uppercase text-cyan-400"><Wallet className="h-3.5 w-3.5" /> Manage</button>
                </div>
              </FanPanel>
            </div>

            <button onClick={() => setActiveTab("checkin")} className="group flex w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-500 py-4 text-sm font-black uppercase tracking-widest text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.4)] transition hover:from-cyan-400 hover:to-cyan-300 lg:col-span-3">
              <span className="flex items-center gap-2">Enter Node Network Hub <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              <span className="mt-1 text-[9px] tracking-normal opacity-75">(Stream, Predict, Trade)</span>
            </button>
          </div>
        )}

        {activeTab === "checkin" && (
          <div className="mx-auto max-w-4xl space-y-5">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.28em] text-cyan-500">Node Spectator Network</p>
              <h2 className="mt-1 text-2xl font-black uppercase tracking-wider text-white">Queue Up at a Node</h2>
              <p className="mt-2 text-sm text-slate-500">Choose a UBA court node and join its spectator queue. No player QR scan is required.</p>
            </div>

            <div className="flex flex-wrap items-center gap-2" aria-label="Lobby discovery filters">
              {([
                { id: "live", label: "Live", icon: Radio },
                { id: "teams", label: "Teams", icon: Shield },
                { id: "players", label: "Players", icon: User },
              ] as const).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLobbyFilter(id)}
                  aria-pressed={lobbyFilter === id}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-black uppercase tracking-widest transition ${lobbyFilter === id ? "border-cyan-300 bg-cyan-300 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.25)]" : "border-slate-700 bg-slate-950/70 text-slate-500 hover:border-cyan-500/40 hover:text-cyan-300"}`}
                >
                  <Icon className="h-3 w-3" /> {label}
                </button>
              ))}
            </div>

            {lobbyFilter === "live" && (
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-400">Live Streams</p>
                  <span className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-slate-600" /> No broadcasts online</span>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {ARENAS.map((arena) => {
                    const alertId = `live:${arena.id}`;
                    const notified = notifiedIds.includes(alertId);
                    return (
                      <article key={arena.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="flex items-center justify-between">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900"><Radio className="h-4 w-4 text-slate-600" /></span>
                          <button
                            type="button"
                            onClick={() => toggleLiveAlert(alertId)}
                            aria-label={notified ? `Turn off live notifications for ${arena.name}` : `Notify when live: ${arena.name}`}
                            title={notified ? "Live notifications on" : "Notify When Live"}
                            className={`rounded-lg border p-2 transition ${notified ? "border-amber-400/50 bg-amber-400/10 text-amber-300" : "border-slate-700 text-slate-500 hover:border-cyan-500/40 hover:text-cyan-300"}`}
                          >
                            {notified ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                        <h3 className="mt-4 text-sm font-black uppercase text-white">{arena.name}</h3>
                        <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">{arena.location}</p>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {lobbyFilter === "teams" && (
              <section className="rounded-2xl border border-cyan-500/20 bg-slate-950/80 p-4">
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-400">Team Directory</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {Array.from(new Set(players.map((player) => player.team).filter((team): team is string => Boolean(team))))
                    .map((team) => {
                      const alertId = `team:${team}`;
                      const notified = notifiedIds.includes(alertId);
                      const roster = players.filter((player) => player.team === team);
                      return (
                        <article key={team} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                          <div>
                            <h3 className="text-sm font-black uppercase text-white">{team}</h3>
                            <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">{roster.length} player{roster.length === 1 ? "" : "s"} · {roster[0]?.node || "Node not set"}</p>
                          </div>
                          <button type="button" onClick={() => toggleLiveAlert(alertId)} aria-label={notified ? `Turn off live notifications for ${team}` : `Notify when live: ${team}`} className={`rounded-lg border p-2 ${notified ? "border-amber-400/50 bg-amber-400/10 text-amber-300" : "border-slate-700 text-slate-500 hover:text-cyan-300"}`}>
                            {notified ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                          </button>
                        </article>
                      );
                    })}
                  {!players.some((player) => player.team) && <p className="rounded-xl border border-dashed border-slate-800 p-5 text-center text-[10px] font-bold uppercase tracking-wider text-slate-600 sm:col-span-2">No teams in the directory yet</p>}
                </div>
              </section>
            )}

            {lobbyFilter === "players" && (
              <section className="space-y-3 rounded-2xl border border-cyan-500/20 bg-slate-950/80 p-4">
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-400">Player Directory</p>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <input type="text" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Name, archetype, team..." className="rounded-xl border border-gray-800 bg-gray-900/90 px-3 py-2.5 text-sm outline-none focus:border-cyan-500 sm:col-span-2" />
                  <select value={positionFilter} onChange={(event) => setPositionFilter(event.target.value)} className="rounded-xl border border-gray-800 bg-gray-900/90 px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-cyan-500">
                    <option value="">All positions</option>
                    {["PG", "SG", "SF", "PF", "C"].map((position) => <option key={position} value={position}>{position}</option>)}
                  </select>
                  <button onClick={handleSearch} className="rounded-xl bg-cyan-400 px-4 py-2.5 text-[9px] font-black uppercase tracking-widest text-slate-950">{loading ? "Searching…" : "Search"}</button>
                </div>
                {message && <p className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3 text-xs text-cyan-300">{message}</p>}
                <div className="space-y-2">
                  {players.map((player) => {
                    const alertId = `player:${player.id}`;
                    const notified = notifiedIds.includes(alertId);
                    return (
                      <article key={player.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                        <button type="button" onClick={() => setSelectedPlayer(player)} className="min-w-0 text-left">
                          <h3 className="truncate text-sm font-black text-white">{player.displayName || player.fullName || player.name || "UBA Player"}</h3>
                          <p className="mt-1 text-[9px] uppercase tracking-wider text-slate-500">{player.position || "Position not set"}{player.team ? ` · ${player.team}` : ""}</p>
                          <p className="mt-1 text-[9px] text-cyan-400">Merit {player.meritScore || 0}</p>
                        </button>
                        <div className="flex shrink-0 items-center gap-2">
                          <button type="button" onClick={() => toggleFollow(player.id)} className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[9px] font-black uppercase tracking-wider ${followedIds.includes(player.id) ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10"}`} aria-label={followedIds.includes(player.id) ? "Unfollow player" : "Follow player"}>
                            {followedIds.includes(player.id) ? <UserCheck className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />} {followedIds.includes(player.id) ? "Following" : "Follow"}
                          </button>
                          <button type="button" onClick={() => toggleLiveAlert(alertId)} aria-label={notified ? "Turn off live notifications" : "Notify When Live"} title="Notify When Live" className={`rounded-lg border p-2 ${notified ? "border-amber-400/50 bg-amber-400/10 text-amber-300" : "border-slate-700 text-slate-500 hover:text-cyan-300"}`}>
                            {notified ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                  {!loading && players.length === 0 && <p className="rounded-xl border border-dashed border-slate-800 p-5 text-center text-[10px] font-bold uppercase tracking-wider text-slate-600">No players found</p>}
                </div>
                {selectedPlayer && (
                  <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div><p className="text-[9px] font-black uppercase tracking-widest text-cyan-400">Player Profile</p><h3 className="mt-1 text-lg font-black text-white">{selectedPlayer.displayName || selectedPlayer.fullName || selectedPlayer.name}</h3><p className="mt-1 text-xs text-slate-500">{selectedPlayer.position || "Position not set"}{selectedPlayer.team ? ` · ${selectedPlayer.team}` : ""}</p></div>
                      <button type="button" onClick={() => setSelectedPlayer(null)} className="text-[9px] font-black uppercase text-slate-500 hover:text-white">Close</button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {spectatorQueue && (() => {
              const activeArena = ARENAS.find((arena) => arena.id === spectatorQueue.arenaId);
              return (
                <section className="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-5 shadow-[0_0_24px_rgba(52,211,153,0.08)]">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-400/10"><Radio className="h-5 w-5 animate-pulse text-emerald-300" /></div>
                      <div><p className="text-[9px] font-black uppercase tracking-widest text-emerald-400">Spectator Queue Active</p><h3 className="mt-1 text-lg font-black text-white">{activeArena?.name || spectatorQueue.arenaId}</h3><p className="mt-1 text-[10px] text-slate-500">{activeArena?.location} · Joined {new Date(spectatorQueue.queuedAt).toLocaleString()}</p></div>
                    </div>
                    <button onClick={handleLeaveSpectatorQueue} className="rounded-xl border border-rose-400/30 px-4 py-3 text-[9px] font-black uppercase tracking-widest text-rose-300 transition hover:bg-rose-400/10">Leave Queue</button>
                  </div>
                </section>
              );
            })()}

            <div className="grid gap-3 md:grid-cols-3">
              {ARENAS.map((arena) => {
                const selected = selectedNodeId === arena.id;
                const active = spectatorQueue?.arenaId === arena.id;
                return (
                  <button key={arena.id} onClick={() => setSelectedNodeId(arena.id)} className={`rounded-2xl border p-5 text-left transition ${selected ? "border-cyan-300 bg-cyan-300/[0.08] shadow-[0_0_20px_rgba(34,211,238,0.12)]" : "border-slate-800 bg-slate-950/70 hover:border-cyan-500/30"}`}>
                    <div className="flex items-center justify-between"><MapPin className={`h-5 w-5 ${selected ? "text-cyan-300" : "text-slate-600"}`} />{active && <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 text-[8px] font-black uppercase text-emerald-300">Queued</span>}</div>
                    <h3 className="mt-5 text-sm font-black uppercase text-white">{arena.name}</h3>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">{arena.location}</p>
                    <p className="mt-4 text-[9px] leading-relaxed text-slate-600">Join the spectator line for games and activity at this node.</p>
                  </button>
                );
              })}
            </div>

            <section className="rounded-2xl border border-cyan-500/20 bg-slate-950/80 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-[9px] font-black uppercase tracking-widest text-cyan-400">Selected Node</p><h3 className="mt-1 text-lg font-black text-white">{ARENAS.find((arena) => arena.id === selectedNodeId)?.name}</h3><p className="mt-1 text-[10px] text-slate-500">Daily spectator check-in reward: 10 Fan Points</p></div>
                <button disabled={queueBusy || spectatorQueue?.arenaId === selectedNodeId} onClick={handleSpectatorQueue} className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-45"><Gamepad2 className="h-4 w-4" /> {queueBusy ? "Joining Queue..." : spectatorQueue?.arenaId === selectedNodeId ? "Already Queued" : "Queue as Spectator"}</button>
              </div>
              {queueMessage && <p className="mt-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3 text-xs text-cyan-300">{queueMessage}</p>}
            </section>
          </div>
        )}

        {activeTab === "rankings" && (
          <FanSupportDashboard supportUpdates={supportUpdates} />
        )}

        {activeTab === "settings" && (
          <FanProfile
            user={user}
            userId={user?.id || ""}
            fanHandle={fanHandle}
            fanLevel={fanLevel}
            fanPoints={fanPoints}
            pointsIntoLevel={pointsIntoLevel}
            followedCount={followedIds.length}
            supportUpdates={supportUpdates}
            onExplore={() => { setLobbyFilter("players"); setActiveTab("checkin"); }}
            onSupport={() => setActiveTab("rankings")}
            onEnterLobby={() => setActiveTab("checkin")}
          />
        )}

        {activeTab === "clips" && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-black text-cyan-400 tracking-wider uppercase">ASCENDICLIPS</h2>
            <p className="text-sm text-gray-400 mt-2">Player clips and verified highlights launch in Q4 2027.</p>
          </div>
        )}
      </main>
    </div>
    </div>
  );
}

function FanPanel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Home;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-cyan-500/30 bg-slate-950/80 p-4 shadow-[0_0_18px_rgba(34,211,238,0.08)] backdrop-blur">
      <div className="mb-3 flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 text-cyan-400" />
        <h2 className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-400">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function EmptyState({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center text-[10px] font-bold uppercase tracking-wider text-slate-600 ${className}`}>
      {text}
    </div>
  );
}

function FanProfile({
  user,
  userId,
  fanHandle,
  fanLevel,
  fanPoints,
  pointsIntoLevel,
  followedCount,
  supportUpdates,
  onExplore,
  onSupport,
  onEnterLobby,
}: {
  user: AuthUser | null;
  userId: string;
  fanHandle: string;
  fanLevel: number;
  fanPoints: number;
  pointsIntoLevel: number;
  followedCount: number;
  supportUpdates: SupportUpdate[];
  onExplore: () => void;
  onSupport: () => void;
  onEnterLobby: () => void;
}) {
  const [profileView, setProfileView] = useState<"profile" | "community">("profile");
  const meritSent = supportUpdates.reduce((total, update) => total + update.points, 0);
  const displayName = user?.fullName || user?.username || "UBA Supporter";
  const initials = displayName.trim().slice(0, 2).toUpperCase() || "UB";
  const earned = {
    firstSignal: supportUpdates.length > 0,
    rallyPoint: followedCount > 0,
    meritMaker: meritSent >= 100,
    levelTwo: fanLevel >= 2,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-4 font-mono">
      <div className="flex w-fit items-center gap-1 rounded-xl border border-cyan-900/60 bg-slate-900/80 p-1.5">
        {(["profile", "community"] as const).map((view) => (
          <button
            key={view}
            type="button"
            onClick={() => setProfileView(view)}
            className={`rounded-lg px-5 py-2.5 text-[10px] font-black uppercase tracking-widest transition ${profileView === view ? "bg-cyan-400 text-slate-950 shadow-[0_0_14px_rgba(34,211,238,0.45)]" : "text-slate-500 hover:bg-slate-800 hover:text-cyan-300"}`}
          >
            {view}
          </button>
        ))}
      </div>
      {profileView === "community" ? (
        <PlayerCommunityHub onOpenSupport={onSupport} />
      ) : (
        <>
      {userId && (
        <FanProfileObjectives
          userId={userId}
          fanPoints={fanPoints}
          onBackToCommunity={() => setProfileView("community")}
        />
      )}
      <section className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#071016] p-4 shadow-[0_0_45px_rgba(34,211,238,0.08)] sm:p-6">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(34,211,238,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.05)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 pb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
            <span className="flex items-center gap-2 text-cyan-300"><Shield className="h-4 w-4" /> UBA Fan Central <span className="text-slate-700">//</span> Supporter Profile</span>
            <span>Identity record / active session</span>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1.15fr_170px_1fr]">
            <div className="flex min-h-36 items-center gap-4 rounded-xl border border-cyan-300/60 bg-cyan-300/[0.04] p-4 shadow-[inset_0_0_24px_rgba(34,211,238,.07)]">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-cyan-300/60 bg-cyan-950 text-2xl font-black text-cyan-200">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Verified fan identity</p>
                <h1 className="mt-1 truncate text-2xl font-black tracking-tight text-white sm:text-3xl">{fanHandle}</h1>
                <p className="mt-1 truncate text-[10px] font-bold uppercase tracking-wider text-slate-500">{displayName}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded bg-cyan-300 px-2.5 py-1 text-xs font-black text-slate-950">LVL {fanLevel}</span>
                  <span className="rounded-full border border-fuchsia-400/50 bg-fuchsia-400/10 px-2.5 py-1 text-[10px] font-black uppercase text-fuchsia-200">Active supporter</span>
                </div>
              </div>
            </div>
            <div className="flex min-h-36 flex-col items-center justify-center rounded-xl border border-blue-400/50 bg-blue-500/[0.05] p-4 text-center">
              <CircleGauge className="h-14 w-14 text-blue-300" strokeWidth={1.25} />
              <p className="mt-2 text-[9px] font-black uppercase tracking-widest text-blue-200">Fan level signal</p>
              <p className="mt-1 text-xs text-slate-500">{pointsIntoLevel} / 100 to next level</p>
            </div>
            <div className="rounded-xl border border-cyan-300/60 bg-cyan-300/[0.04] p-4 shadow-[inset_0_0_24px_rgba(34,211,238,.07)]">
              <p className="text-[9px] font-black uppercase tracking-widest text-cyan-400">Progress telemetry</p>
              <div className="mt-4 h-3 overflow-hidden rounded-full border border-cyan-500/30 bg-slate-950" role="progressbar" aria-label="Fan level progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pointsIntoLevel}>
                <div className="h-full bg-cyan-300 transition-all duration-500" style={{ width: `${pointsIntoLevel}%` }} />
              </div>
              <div className="mt-2 flex justify-between text-[10px] font-bold text-slate-500"><span>{fanPoints} FP total</span><span>LEVEL {fanLevel + 1} TARGET</span></div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button onClick={onSupport} className="rounded-lg border border-cyan-300/50 px-2 py-2.5 text-[9px] font-black uppercase tracking-wider text-cyan-200 transition hover:bg-cyan-300/10">View support</button>
                <button onClick={onExplore} className="rounded-lg bg-cyan-300 px-2 py-2.5 text-[9px] font-black uppercase tracking-wider text-slate-950 transition hover:bg-cyan-200">Find players</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr_1fr]">
        <FanPanel title="Supporter Record" icon={UserRound}>
          <div className="grid grid-cols-2 gap-2">
            <ProfileMetric label="Fan points" value={`${fanPoints} FP`} />
            <ProfileMetric label="Fan level" value={`Level ${fanLevel}`} />
            <ProfileMetric label="Following" value={`${followedCount} players`} />
            <ProfileMetric label="Merit sent" value={`+${meritSent}`} />
          </div>
          <div className="mt-2 rounded-lg border border-cyan-400/20 bg-cyan-300/[0.04] p-3">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Network role</p>
            <p className="mt-1 text-sm font-black text-cyan-200">Momentum contributor</p>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-500">Your follows and boosts are the visible trail of support across the UBA network.</p>
          </div>
          <div className="mt-auto flex items-center gap-2 border-t border-cyan-500/15 pt-3 text-[9px] font-bold uppercase tracking-wider text-slate-500"><CalendarDays className="h-3.5 w-3.5 text-cyan-400" /> Live account data</div>
        </FanPanel>

        <FanPanel title="Support Activity" icon={Activity}>
          {supportUpdates.length ? (
            <div className="space-y-2">
              {supportUpdates.slice(0, 5).map((update) => (
                <div key={update.id} className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-fuchsia-400/30 bg-fuchsia-500/10"><HeartHandshake className="h-4 w-4 text-fuchsia-300" /></div>
                  <div className="min-w-0 flex-1"><p className="truncate text-xs font-black text-white">{update.playerName}</p><p className="mt-1 text-[9px] uppercase tracking-wider text-slate-600">{new Date(update.createdAt).toLocaleDateString()}</p></div>
                  <span className="text-[10px] font-black text-amber-300">+{update.points}</span>
                </div>
              ))}
              {supportUpdates.length > 5 && <button onClick={onSupport} className="w-full pt-1 text-[9px] font-black uppercase tracking-widest text-cyan-400 hover:text-cyan-200">Open full support log</button>}
            </div>
          ) : (
            <div className="flex min-h-48 flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 p-5 text-center">
              <HeartHandshake className="h-8 w-8 text-slate-600" />
              <p className="mt-3 text-xs font-black uppercase text-slate-400">No support signals yet</p>
              <button onClick={onExplore} className="mt-3 rounded border border-cyan-400/50 px-3 py-2 text-[9px] font-black uppercase tracking-widest text-cyan-300">Explore players</button>
            </div>
          )}
        </FanPanel>

        <FanPanel title="Badges & Milestones" icon={BadgeCheck}>
          <div className="grid grid-cols-2 gap-2">
            <FanBadge label="First signal" earned={earned.firstSignal} icon={Zap} />
            <FanBadge label="Rally point" earned={earned.rallyPoint} icon={UserCheck} />
            <FanBadge label="Merit maker" earned={earned.meritMaker} icon={TrendingUp} />
            <FanBadge label="Level two" earned={earned.levelTwo} icon={Trophy} />
          </div>
          <p className="mt-auto border-t border-cyan-500/15 pt-3 text-center text-[9px] leading-relaxed text-slate-500">Milestones activate from your live follows, boosts, and fan point balance.</p>
        </FanPanel>
      </div>
        </>
      )}
    </div>
  );
}

function ProfileMetric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg border border-cyan-400/25 bg-cyan-300/[0.05] p-3"><p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">{label}</p><p className="mt-1 text-sm font-black text-cyan-200">{value}</p></div>;
}

function FanBadge({ label, earned, icon: Icon }: { label: string; earned: boolean; icon: typeof Zap }) {
  return <div className={`flex min-h-24 flex-col items-center justify-center rounded-lg border p-2 text-center ${earned ? "border-cyan-300/50 bg-cyan-300/[0.08]" : "border-slate-800 bg-slate-900/60 opacity-55"}`}><Icon className={`h-5 w-5 ${earned ? "text-cyan-300" : "text-slate-600"}`} /><span className={`mt-2 text-[9px] font-black uppercase tracking-wider ${earned ? "text-cyan-200" : "text-slate-600"}`}>{label}</span><span className="mt-1 text-[8px] uppercase text-slate-600">{earned ? "active" : "locked"}</span></div>;
}