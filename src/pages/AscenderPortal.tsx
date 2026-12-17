import { Footer } from '../components/layout/Footer';
import { CareerOptions } from '../components/features/CareerOptions';
import { useAuth } from '@/contexts/AuthContext';
import { Home, User, Award, Crown, ArrowUp, Star, Trophy, Settings as SettingsIcon, Mail, Video, BarChart3, Dumbbell, MessageSquare, Handshake, Camera, Film, Users, TrendingUp, FileText, Gamepad2, Compass, HeartHandshake, Heart, DollarSign, AlertCircle, Target, Calendar, Zap, Settings, MapPin, LogOut } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import MeritProgressionCard from './MeritProgression';
import AscendChallenges, { type PlayerArchetype } from '../components/features/AscendChallenges';
import { UBARunsDashboard } from '../components/features/UBARunsDashboard';
import UBACourtLobby from '../components/features/UBACourtLobby';
import PlayerCommunityHub from '../components/features/PlayerCommunityHub';
import AscenderProfileHud from '../components/features/AscenderProfileHud';
import AscendRankCard from '../components/features/AscendRankCard';
import AscendDashboard from '../components/features/AscendDashboard';
import PlayerSupportDashboard from '../components/features/PlayerSupportDashboard';
import { registerForRun, createNewRun } from '../lib/REGISTRATION';
import { calculateMeritScore } from '../lib/MERIT';
import { useState, useEffect } from 'react';
import { useHighlightClips } from '../hooks/useHighlightClips';
import { trackEvent } from '../lib/analytics';
import { db } from '../lib/firebase';
import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import { submitMatchStat } from '../lib/supabase/courtLobby';
import { getProtectedSupabaseClient } from '../lib/supabase/sessionBridge';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { stopLiveBroadcast } from '../lib/liveBroadcast';
import { meritRatingForScore } from '../lib/meritRating';

type MatchupRequest = {
  id: string;
  playerName: string;
  runName: string;
  direction: 'received' | 'sent';
  status: 'pending' | 'accepted' | 'declined';
};

type SupportUpdate = {
  id: string;
  fanId: string;
  playerId: string;
  playerName: string;
  fanName: string;
  points: number;
  createdAt: string;
};

type MeritProfileStats = {
  ap_balance?: unknown;
  merit_points?: unknown;
  merit_score?: unknown;
  merit_rating?: unknown;
};

const PLAYER_ARCHETYPES: PlayerArchetype[] = [
  '2-Way Perimeter Lockdown',
  '3-Level Shot Creator',
  'Floor General / Playmaker',
  'Slashing Point-Forward',
  'Stretch Rim Protector',
];

const ARCHETYPE_ALIASES: Record<string, PlayerArchetype> = {
  PERIMETER_LOCK: '2-Way Perimeter Lockdown',
  '2-Way Perimeter Lock': '2-Way Perimeter Lockdown',
  '2-Way Defender': '2-Way Perimeter Lockdown',
  THREE_LEVEL_SCORER: '3-Level Shot Creator',
  '3-Level Scorer': '3-Level Shot Creator',
  SLASHING_PLAYMAKER: 'Floor General / Playmaker',
  'Slashing Playmaker': 'Floor General / Playmaker',
  STRETCH_BIG: 'Stretch Rim Protector',
  'Stretch Five': 'Stretch Rim Protector',
  RIM_PROTECTOR: 'Stretch Rim Protector',
  'Rim Protector / Glass Cleaner': 'Stretch Rim Protector',
};

const DRILLS_BY_ARCHETYPE: Record<PlayerArchetype, { name: string; ap: number }[]> = {
  '2-Way Perimeter Lockdown': [
    { name: 'Point-of-Attack Mirror Slides', ap: 15 },
    { name: 'Vision-Blocking Hand Contest', ap: 15 },
    { name: 'Off-Ball Screen Navigation', ap: 15 },
    { name: 'Transition Chase-Down & Box Out', ap: 15 },
  ],
  '3-Level Shot Creator': [
    { name: 'Off-Dribble Pull-Up Midrange', ap: 15 },
    { name: 'Off-Ball Relocation Corner 3s', ap: 15 },
    { name: 'Contested Floater Package', ap: 15 },
    { name: 'Step-Back & Hesitation Separation', ap: 15 },
  ],
  'Floor General / Playmaker': [
    { name: 'Pick & Roll Pocket Pass Read', ap: 15 },
    { name: 'Full Court Press Break', ap: 15 },
    { name: 'Dribble Drive Drift Kickout', ap: 15 },
    { name: 'Hit-Ahead Transition Lead Pass', ap: 15 },
  ],
  'Slashing Point-Forward': [
    { name: 'Downhill Euro-Step & Contact Finish', ap: 15 },
    { name: 'High-Post Short-Roll Playmaking', ap: 15 },
    { name: 'Weak-Side Crash & Putback', ap: 15 },
    { name: 'Coast-to-Coast Grab & Go', ap: 15 },
  ],
  'Stretch Rim Protector': [
    { name: 'Pick & Pop Trail 3-Pointer', ap: 15 },
    { name: 'Verticality Rim Contest', ap: 15 },
    { name: 'Short-Corner Seal & Drop Step', ap: 15 },
    { name: 'Defensive Anchor Switch & Recover', ap: 15 },
  ],
};

const AVAILABLE_RUNS = [
  { id: 'centura-evening', name: 'Centura Evening Run', location: 'Centura Dome', time: 'Tomorrow · 6:00 PM', playerName: 'Tyler Chen' },
  { id: 'south-florida-open', name: 'South Florida Open Run', location: 'Miami-Dade Sportsplex', time: 'Saturday · 10:00 AM', playerName: 'DeAndre Williams' },
  { id: 'thunder-bolts-run', name: 'Thunder Bolts Skill Run', location: 'Northside Courts', time: 'Sunday · 3:00 PM', playerName: 'Marcus Johnson' },
];

function getNonNegativeScore(...values: unknown[]): number | null {
  for (const value of values) {
    if (value === null || value === undefined || value === '') continue;
    const score = Number(value);
    if (Number.isFinite(score) && score >= 0) return score;
  }
  return null;
}

function getMeritRating(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function isMissingProfileColumn(error: { code?: string; message?: string }) {
  return error.code === '42703'
    || error.code === 'PGRST204'
    || /column .* does not exist|could not find .* column/i.test(error.message || '');
}

export function AscenderPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [playerLevel] = useState(1);
  const [crRewards, setCrRewards] = useState(2300);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editAlias, setEditAlias] = useState('');
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editNodeSector, setEditNodeSector] = useState('CENTURA DOME (SOUTH FLORIDA)');
  const [editGlowColor, setEditGlowColor] = useState<'cyan' | 'mono' | 'locked'>('cyan');
  const [moveInSilence, setMoveInSilence] = useState(false);
  const [profileSavedFlash, setProfileSavedFlash] = useState(false);
  const [ascendPoints, setAscendPoints] = useState(0);
  const [playerArchetype, setPlayerArchetype] = useState<PlayerArchetype>(PLAYER_ARCHETYPES[0]);
  const [profileSubTab, setProfileSubTab] = useState<'overview'|'badges'|'games'|'legacy'>('overview');
  const [dashboardSubTab, setDashboardSubTab] = useState<'overview'|'matchups'|'runs'>('overview');
  const [runs, setRuns] = useState<Array<{id: string; name: string; location: string; time: string; status: string; messages: Array<{sender: string; text: string; time: string}>}>>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newRunTitle, setNewRunTitle] = useState('');
  const [newRunLocation, setNewRunLocation] = useState('');
  const [newRunTime, setNewRunTime] = useState('');
  const [isSubmittingRun, setIsSubmittingRun] = useState(false);
  const [createRunError, setCreateRunError] = useState('');
  const [isRegisteringRunId, setIsRegisteringRunId] = useState<string | null>(null);
  const [activeHuddleRunId, setActiveHuddleRunId] = useState<string | null>(null);
  const [huddleMessage, setHuddleMessage] = useState('');
  const [settingsName, setSettingsName] = useState('');
  const [settingsNameFlash, setSettingsNameFlash] = useState(false);
  const [settingsCurrentPw, setSettingsCurrentPw] = useState('');
  const [settingsNewPw, setSettingsNewPw] = useState('');
  const [settingsConfirmPw, setSettingsConfirmPw] = useState('');
  const [settingsPwFlash, setSettingsPwFlash] = useState<'saved'|'mismatch'|null>(null);
  const [marketFilter, setMarketFilter] = useState<'all'|'gear'|'xpboosts'|'badges'|'exclusive'>('all');
  const [profilePic, setProfilePic] = useState<string | null>(() => localStorage.getItem('uba_profile_pic'));
  const [editPicPreview, setEditPicPreview] = useState<string | null>(null);
  const [operatorType, setOperatorType] = useState(() => localStorage.getItem('uba_operator_type') || '2-Way Defender');
  const [wingspan, setWingspan] = useState(() => localStorage.getItem('uba_wingspan') || '');
  const [editPosition, setEditPosition] = useState('');
  const [editHeight, setEditHeight] = useState('');
  const [editWeight, setEditWeight] = useState('');
  const [editWingspan, setEditWingspan] = useState('');
  const [editGender, setEditGender] = useState<'male' | 'female' | ''>('');
  const [editOperatorType, setEditOperatorType] = useState('');
  const [meritScore, setMeritScore] = useState(0);
  const [meritRating, setMeritRating] = useState('');
  const [statSubmissionMessage, setStatSubmissionMessage] = useState('');
  const [isSubmittingStats, setIsSubmittingStats] = useState(false);
  const [supportUpdates, setSupportUpdates] = useState<SupportUpdate[]>([]);
  const [completedArchetypeModules, setCompletedArchetypeModules] = useState<Record<string, string[]>>(() => {
    try {
      const stored = localStorage.getItem('uba_completed_archetype_objective_modules');
      if (stored) return JSON.parse(stored);
      return {};
    } catch {
      return {};
    }
  });
  const [registeredRunIds, setRegisteredRunIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('uba_registered_runs') || '[]');
    } catch {
      return [];
    }
  });
  const [matchupRequests, setMatchupRequests] = useState<MatchupRequest[]>([
    { id: 'request-1', playerName: 'Marcus Johnson', runName: 'Thunder Bolts Skill Run', direction: 'received', status: 'pending' },
    { id: 'request-2', playerName: 'Tyler Chen', runName: 'Centura Evening Run', direction: 'sent', status: 'pending' },
  ]);

  const handleSignOut = async () => {
    await stopLiveBroadcast();
    await logout();
    window.location.href = '/';
  };
  const [matchupHistory, setMatchupHistory] = useState<MatchupRequest[]>([]);
  const { user, updateUser, logout, claimMeritReward } = useAuth();
  const {
    highlightClips,
    clipsLoading,
    clipBusyId,
    uploadProgress,
    clipError,
    handleClipUpload,
    handleClipRemove,
  } = useHighlightClips(user?.role === 'ascender' ? (user.uid ?? user.id) : null);

  useEffect(() => {
    if (!user?.id || user.role !== 'ascender') {
      setSupportUpdates([]);
      return;
    }
    return onSnapshot(
      query(collection(db, 'supportEvents'), where('playerId', '==', user.id)),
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
        console.error('Player support listener error:', error);
        setSupportUpdates([]);
      },
    );
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!user?.id || user.role !== 'ascender') {
      setMeritScore(0);
      setMeritRating('');
      return;
    }
    return onSnapshot(
      doc(db, 'playerDirectory', user.id),
      (snapshot) => {
        const stats = snapshot.exists() ? snapshot.data() : {};
        const score = getNonNegativeScore(stats.merit_score, stats.meritScore, stats.merit_points);
        setMeritScore(score ?? 0);
        setMeritRating(getMeritRating(stats.merit_rating, stats.meritRating, stats.rating));
      },
      (error) => console.error('Player Merit listener error:', error),
    );
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!user?.id || user.role !== 'ascender') {
      setAscendPoints(0);
      return;
    }

    let active = true;
    let channel: RealtimeChannel | undefined;

    void getProtectedSupabaseClient().then(async (supabase) => {
      const { data: resolvedProfileId, error: profileIdError } = await supabase.rpc('get_current_profile_id');
      if (profileIdError) throw profileIdError;
      if (!resolvedProfileId) throw new Error('Supabase profile mapping is missing.');

      const profileResult = await supabase
        .from('profiles')
        .select('id,ap_balance,merit_points,merit_score,merit_rating')
        .eq('id', resolvedProfileId)
        .single();
      let profileStats: MeritProfileStats;
      if (profileResult.error && isMissingProfileColumn(profileResult.error)) {
        const legacyProfile = await supabase
          .from('profiles')
          .select('id,ap_balance,merit_points')
          .eq('id', resolvedProfileId)
          .single();
        if (legacyProfile.error) throw legacyProfile.error;
        profileStats = legacyProfile.data;
      } else if (profileResult.error) {
        throw profileResult.error;
      } else {
        profileStats = profileResult.data;
      }

      if (!active) return;
      setAscendPoints(getNonNegativeScore(profileStats.ap_balance) ?? 0);
      const profileMeritScore = getNonNegativeScore(profileStats.merit_score, profileStats.merit_points);
      if (profileMeritScore !== null) setMeritScore(profileMeritScore);
      const profileMeritRating = getMeritRating(profileStats.merit_rating);
      if (profileMeritRating) setMeritRating(profileMeritRating);

      channel = supabase
        .channel(`profile-balance:${resolvedProfileId}`)
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${resolvedProfileId}` },
          (payload) => {
            const updatedProfile = payload.new as MeritProfileStats;
            setAscendPoints(getNonNegativeScore(updatedProfile.ap_balance) ?? 0);
            const updatedMeritScore = getNonNegativeScore(updatedProfile.merit_score, updatedProfile.merit_points);
            if (updatedMeritScore !== null) setMeritScore(updatedMeritScore);
            const updatedMeritRating = getMeritRating(updatedProfile.merit_rating);
            if (updatedMeritRating) setMeritRating(updatedMeritRating);
          },
        )
        .subscribe((status) => {
          if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            console.error(`Supabase profile subscription status: ${status}`);
          }
        });
    }).catch((error: unknown) => {
      if (active) console.error('Supabase profile balance could not be loaded:', error);
    });

    return () => {
      active = false;
      const activeChannel = channel;
      if (activeChannel) void getProtectedSupabaseClient().then((supabase) => supabase.removeChannel(activeChannel));
    };
  }, [user?.id, user?.uid, user?.role]);

  const handleHudNavigation = (tab: string) => {
    if (tab === 'lobby') {
      setActiveTab('lobby');
      return;
    }
    if (tab === 'community') {
      setActiveTab('community');
      return;
    }
    if (tab === 'home') {
      setActiveTab('dashboard');
      setDashboardSubTab('overview');
      return;
    }
    if (tab === 'exp') {
      setActiveTab('pilot-progress');
      return;
    }
    if (tab === 'support') {
      setActiveTab('offers');
      return;
    }
    setActiveTab('profile');
  };

  // Real physical-identity fields, backed by Firestore `users/{uid}` — with graceful fallbacks
  // for accounts created before these fields existed.
  const position = user?.position || 'Not set';
  const height = (user?.heightFeet != null && user?.heightInches != null) ? `${user.heightFeet}'${user.heightInches}"` : 'Not set';
  const weight = user?.weight != null ? `${user.weight} LBS` : 'Not set';
  const genderLabel = user?.gender ? (user.gender === 'male' ? 'Male' : 'Female') : 'Not set';

  const meritHistory = [
    { month: 'APR', score: Math.max(0, meritScore - 14) },
    { month: 'MAY', score: Math.max(0, meritScore - 10) },
    { month: 'JUN', score: Math.max(0, meritScore - 7) },
    { month: 'JUL', score: Math.max(0, meritScore - 3) },
    { month: 'AUG', score: meritScore },
  ];

  const openEditProfile = () => {
    setEditName(user?.fullName || '');
    setEditEmail(user?.email || '');
    setEditPicPreview(profilePic);
    setEditPosition(user?.position || '');
    setEditHeight(user?.heightFeet != null && user?.heightInches != null ? `${user.heightFeet}'${user.heightInches}"` : '');
    setEditWeight(user?.weight != null ? `${user.weight} LBS` : '');
    setEditWingspan(wingspan);
    setEditGender(user?.gender || '');
    setEditOperatorType(operatorType);
    setEditNodeSector(user?.node || 'Centura Parc');
    setShowEditProfile(true);
  };

  const handleDeployProfile = async () => {
    const updates: Partial<{ fullName: string; email: string; position: string; heightFeet: number; heightInches: number; weight: number; gender: 'male' | 'female'; node: string }> = {};
    const trimmedName = editName.trim();
    const trimmedEmail = editEmail.trim();
    if (trimmedName && trimmedName !== user?.fullName) updates.fullName = trimmedName;
    if (trimmedEmail && trimmedEmail !== user?.email) updates.email = trimmedEmail;
    if (editPosition.trim()) updates.position = editPosition.trim();
    const heightMatch = editHeight.match(/(\d+)\s*'?\s*(\d+)?/);
    if (heightMatch) {
      updates.heightFeet = Number(heightMatch[1]);
      updates.heightInches = Number(heightMatch[2] || 0);
    }
    const weightMatch = editWeight.match(/(\d+)/);
    if (weightMatch) updates.weight = Number(weightMatch[1]);
    if (editGender) updates.gender = editGender;
    if (editNodeSector.trim()) updates.node = editNodeSector.trim();

    if (Object.keys(updates).length) {
      try {
        await updateUser(updates);
        updateMeritScore();
      } catch (error) {
        console.error('Failed to save profile:', error);
        return;
      }
    }
    if (editPicPreview) {
      localStorage.setItem('uba_profile_pic', editPicPreview);
      setProfilePic(editPicPreview);
    }
    if (editOperatorType.trim()) { localStorage.setItem('uba_operator_type', editOperatorType.trim()); setOperatorType(editOperatorType.trim()); }
    if (editWingspan.trim()) {
      localStorage.setItem('uba_wingspan', editWingspan.trim());
      setWingspan(editWingspan.trim());
    }
    trackEvent('player_profile_saved', {
      firestore_fields: Object.keys(updates).length,
      has_profile_photo: Boolean(editPicPreview),
      has_archetype: Boolean(editOperatorType.trim()),
      has_wingspan: Boolean(editWingspan.trim()),
    });
    setProfileSavedFlash(true);
    setTimeout(() => {
      setProfileSavedFlash(false);
      setShowEditProfile(false);
    }, 900);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCrRewards((prev) => prev + Math.floor(Math.random() * 3));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!user?.archetype) return;
    const savedArchetype = PLAYER_ARCHETYPES.find((archetype) => archetype === user.archetype)
      || ARCHETYPE_ALIASES[user.archetype];
    if (savedArchetype) setPlayerArchetype(savedArchetype);
  }, [user?.archetype]);

  const markRunRegisteredLocally = (runId: string) => {
    setRegisteredRunIds(prev => {
      if (prev.includes(runId)) return prev;
      const next = [...prev, runId];
      localStorage.setItem('uba_registered_runs', JSON.stringify(next));
      return next;
    });
  };

  // Recalculates Merit Score from the latest activity/performance stats and pushes the
  // result to Firestore (via calculateMeritScore), then mirrors it into local state so the
  // dashboard reflects the new score immediately. Any stat not passed in defaults to the
  // player's current known values.
  const updateMeritScore = async (statOverrides: Partial<{ drillsCompleted: number; ascendPoints: number; runsRegistered: number; pointsPerGame: number; assists: number; rebounds: number }> = {}) => {
    if (!user?.id) return;
    try {
      const result = await calculateMeritScore(user.id, {
        ascendPoints,
        runsRegistered: registeredRunIds.length,
        pointsPerGame: 24.5,
        assists: 5.2,
        rebounds: 4.8,
        ...statOverrides,
      });
      if (result?.success) setMeritScore(result.meritScore);
    } catch (error) {
      console.error('Failed to recalculate merit score:', error);
    }
  };

  const handleRegisterForRun = async (run: { id: string; name: string; location: string; time: string }) => {
    if (registeredRunIds.includes(run.id) || isRegisteringRunId) return;
    setIsRegisteringRunId(run.id);
    try {
      const result = await registerForRun(run.id, { title: run.name, location: run.location, time: run.time });
      if (result?.success) {
        markRunRegisteredLocally(run.id);
        updateMeritScore({ runsRegistered: registeredRunIds.length + 1 });
        trackEvent('run_registration_completed', {
          run_type: run.id,
          location: 'ascender_portal',
        });
      }
    } catch (error) {
      console.error('Failed to register for run:', error);
    } finally {
      setIsRegisteringRunId(null);
    }
  };

  const handleCreateNewRun = async () => {
    if (!newRunTitle.trim() || !newRunLocation.trim() || !newRunTime.trim()) {
      setCreateRunError('Please fill in title, location, and time.');
      return;
    }
    setIsSubmittingRun(true);
    setCreateRunError('');
    try {
      const result = await createNewRun({ title: newRunTitle.trim(), location: newRunLocation.trim(), time: newRunTime.trim() });
      if (result?.success) {
        setRuns(prev => [...prev, {
          id: result.runId || crypto.randomUUID(),
          name: newRunTitle.trim(),
          location: newRunLocation.trim(),
          time: newRunTime.trim(),
          status: 'Searching for Ascenders...',
          messages: []
        }]);
        setNewRunTitle('');
        setNewRunLocation('');
        setNewRunTime('');
        setIsCreateModalOpen(false);
        trackEvent('run_created', {
          location: 'ascender_portal',
        });
      } else {
        setCreateRunError(result?.error || 'Failed to create run.');
      }
    } catch (error: any) {
      setCreateRunError(error?.message || 'Failed to create run.');
    } finally {
      setIsSubmittingRun(false);
    }
  };

  const sendMatchupRequest = (playerName: string, runName: string) => {
    setMatchupRequests(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        playerName,
        runName,
        direction: 'sent',
        status: 'pending',
      },
    ]);
  };

  const respondToMatchupRequest = (request: MatchupRequest, status: 'accepted' | 'declined') => {
    setMatchupRequests(prev => prev.map(item => item.id === request.id ? { ...item, status } : item));
    setMatchupHistory(prev => [{ ...request, status }, ...prev]);
  };


  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        if (dashboardSubTab === 'overview') {
          return (
            <AscendDashboard
              playerName={user?.fullName || 'UBA Player'}
              playerHandle={user?.username || user?.fullName || 'PLAYER'}
              runs={runs}
              upcomingRuns={AVAILABLE_RUNS}
              registeredRunIds={registeredRunIds}
              registeringRunId={isRegisteringRunId}
              onRegisterRun={(run) => void handleRegisterForRun(run)}
              onOpenRuns={() => setDashboardSubTab('runs')}
              onOpenProfile={() => setActiveTab('profile')}
              onOpenSupport={() => setActiveTab('offers')}
              onOpenCommunity={() => setActiveTab('community')}
            />
          );
        }
        return (
          <>
            {/* Dashboard Sub-Tabs */}
            <div className="flex gap-1 mb-6 rounded-xl p-1" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
              {(['overview','matchups','runs'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDashboardSubTab(tab)}
                  className="flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
                  style={dashboardSubTab === tab
                    ? { background: '#06b6d4', color: '#000' }
                    : { background: 'transparent', color: '#6b7280' }
                  }
                >
                  {tab === 'matchups' ? 'Matchup Requests' : tab === 'runs' ? 'UBA Runs' : tab}
                </button>
              ))}
            </div>

            {dashboardSubTab === 'runs' && (
              <UBARunsDashboard userName={user?.fullName || 'nicholas right'} />
            )}

            {false && (
              <>
                {/* Integrity Score Alert */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.05s' }}>
              <Card className="bg-gradient-to-r from-orange-950/30 to-orange-900/20 border-2 border-orange-500/40 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-600 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                      <AlertCircle className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-black text-white mb-1">INTEGRITY SCORE ALERT</h3>
                      <p className="text-orange-400 text-sm font-bold">Your integrity score is being monitored to maintain fair play standards</p>
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-black text-green-400">100</p>
                      <p className="text-xs text-green-400/70 font-bold">EXCELLENT</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Network Alert - Ascendilab Matchup Requests */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.08s' }}>
              <Card className="bg-[#0d0d15] border border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-orange-500 mt-1.5 shrink-0 animate-pulse" />
                    <div>
                      <p className="text-[10px] font-black tracking-[0.25em] uppercase text-orange-400 mb-3">Network Alert</p>
                      <p className="text-sm font-mono text-zinc-300 leading-relaxed">
                         ASCENDILAB // MATCHUP REQUESTS — Running live network tests. Community metrics, matchup tracking, and run access rolling out. Status: Initializing...
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Merit Ranking Score - Command Center Style */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <Card className="bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-2 border-cyan-500/30 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -translate-y-32 translate-x-32" />
                <CardContent className="p-8 relative">
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Circular Merit Gauge */}
                    <div className="flex items-center justify-center">
                      <div className="relative w-48 h-48">
                        {/* Outer glow ring */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 blur-xl animate-pulse" />
                        
                        {/* SVG Circular Gauge */}
                        <svg className="w-48 h-48 transform -rotate-90 relative z-10" viewBox="0 0 200 200">
                          {/* Background circle */}
                          <circle
                            cx="100"
                            cy="100"
                            r="85"
                            stroke="rgba(6,182,212,0.1)"
                            strokeWidth="12"
                            fill="none"
                          />
                          {/* Progress circle with glow */}
                          <circle
                            cx="100"
                            cy="100"
                            r="85"
                            stroke="url(#cyan-gradient)"
                            strokeWidth="12"
                            fill="none"
                            strokeDasharray={`${((meritScore ?? 0) / 100) * 534} 534`}
                            strokeLinecap="round"
                            className="drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                          />
                          <defs>
                            <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#06b6d4" />
                              <stop offset="100%" stopColor="#3b82f6" />
                            </linearGradient>
                          </defs>
                        </svg>
                        
                        {/* Center content */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <div className="text-6xl font-black bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                            {meritScore ?? 0}
                          </div>
                          <div className="text-cyan-400/60 text-xs font-bold tracking-wider mt-1">MERIT SCORE</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Ranking Info */}
                    <div className="flex flex-col justify-center space-y-4">
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                          <Crown className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <p className="text-cyan-400/80 text-xs font-bold tracking-wider uppercase">Global Rank</p>
                          <div className="flex items-baseline gap-2">
                            <p className="text-4xl font-black text-white">#1</p>
                            <div className="flex items-center gap-1 text-green-400 text-sm font-bold">
                              <ArrowUp className="w-4 h-4" />
                              <span>+2</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                          <Trophy className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <p className="text-yellow-400/80 text-xs font-bold tracking-wider uppercase">Tier Status</p>
                          <p className="text-2xl font-black text-white">UNRANKED</p>
                          <p className="text-yellow-400/60 text-xs mt-0.5">Complete drills to unlock tiers</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="flex flex-col justify-center space-y-3">
                      <div className="p-3 rounded-lg bg-[#0d0d15] border border-cyan-500/20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-cyan-400/70 text-xs font-bold tracking-wider">WIN RATE</span>
                          <span className="text-white font-black text-lg">87%</span>
                        </div>
                        <div className="w-full h-1.5 bg-cyan-950/50 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{width: '87%'}} />
                        </div>
                      </div>
                      
                      <div className="p-3 rounded-lg bg-[#0d0d15] border border-cyan-500/20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-cyan-400/70 text-xs font-bold tracking-wider">CONSISTENCY</span>
                          <span className="text-white font-black text-lg">94%</span>
                        </div>
                        <div className="w-full h-1.5 bg-cyan-950/50 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{width: '94%'}} />
                        </div>
                      </div>
                      
                      <div className="p-3 rounded-lg bg-[#0d0d15] border border-cyan-500/20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-cyan-400/70 text-xs font-bold tracking-wider">DEVELOPMENT</span>
                          <span className="text-white font-black text-lg">91%</span>
                        </div>
                        <div className="w-full h-1.5 bg-cyan-950/50 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{width: '91%'}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Analytics Bar Graph */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.15s' }}>
              <Card className="bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-2 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                <CardHeader className="border-b border-cyan-500/20">
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                      <BarChart3 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-black tracking-tight">PERFORMANCE ANALYTICS</span>
                    <div className="ml-auto flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                      <span className="text-xs text-green-400 font-bold tracking-wider">LIVE DATA</span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            { metric: 'Shooting', score: 0, color: '#06b6d4' },
                            { metric: 'Defense', score: 0, color: '#3b82f6' },
                            { metric: 'Ball Handling', score: 0, color: '#8b5cf6' },
                            { metric: 'Court Vision', score: 0, color: '#10b981' },
                            { metric: 'Conditioning', score: 0, color: '#f59e0b' },
                            { metric: 'Team Play', score: 0, color: '#ec4899' },
                          ]}
                          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,182,212,0.1)" />
                          <XAxis 
                            dataKey="metric" 
                            stroke="#06b6d4" 
                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                          />
                          <YAxis 
                            stroke="#06b6d4" 
                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                            domain={[0, 100]}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#0d0d15', 
                              border: '1px solid rgba(6,182,212,0.3)',
                              borderRadius: '8px',
                              color: '#fff'
                            }}
                            cursor={{ fill: 'rgba(6,182,212,0.1)' }}
                          />
                          <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                            {[
                              { metric: 'Shooting', score: 0, color: '#06b6d4' },
                              { metric: 'Defense', score: 0, color: '#3b82f6' },
                              { metric: 'Ball Handling', score: 0, color: '#8b5cf6' },
                              { metric: 'Court Vision', score: 0, color: '#10b981' },
                              { metric: 'Conditioning', score: 0, color: '#f59e0b' },
                              { metric: 'Team Play', score: 0, color: '#ec4899' },
                            ].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    
                    {/* Stats Summary */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-black/30 border border-cyan-500/20">
                        <p className="text-cyan-400/70 text-xs font-bold tracking-wider mb-1">AVERAGE SCORE</p>
                        <p className="text-2xl font-black text-white">0</p>
                      </div>
                      <div className="p-4 rounded-lg bg-black/30 border border-green-500/20">
                        <p className="text-green-400/70 text-xs font-bold tracking-wider mb-1">TOP SKILL</p>
                        <p className="text-2xl font-black text-white">UNRANKED</p>
                      </div>
                      <div className="p-4 rounded-lg bg-black/30 border border-purple-500/20">
                        <p className="text-purple-400/70 text-xs font-bold tracking-wider mb-1">FOCUS AREA</p>
                        <p className="text-2xl font-black text-white">UNRANKED</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            {/* Merit & Rank Summary Card */}
  <div className="mb-8">
    <MeritProgressionCard 
      player={{
        ascendPoints: ascendPoints,
        meritScore: meritScore
      }} 
    />
  </div>     

            {/* Player Profile Overview — Progression Bars */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.18s' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)' }}>
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-black tracking-tight text-white">PLAYER PROFILE OVERVIEW</h2>
                <span className="text-xs font-black tracking-widest px-3 py-1 rounded-full" style={{ background: '#0a1a00', border: '1px solid #22c55e55', color: '#22c55e' }}>
                  LIVE
                </span>
              </div>

              <div className="rounded-2xl p-5" style={{ background: '#0d0d18', border: '1px solid #1e2035' }}>
                <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-5">Progression</p>
                <div className="space-y-4">
                  {[
                    { name: 'Shooting',      score: 0, color: '#06b6d4', icon: '🏀' },
                    { name: 'Defense',       score: 0, color: '#3b82f6', icon: '🛡️' },
                    { name: 'Ball Handling', score: 0, color: '#a855f7', icon: '⚡' },
                    { name: 'Court Vision',  score: 0, color: '#10b981', icon: '👁️' },
                    { name: 'Conditioning', score: 0, color: '#f59e0b', icon: '🔥' },
                    { name: 'Team Play',     score: 0, color: '#ec4899', icon: '🤝' },
                  ].map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{skill.icon}</span>
                          <span className="text-white font-black text-xs tracking-widest uppercase">{skill.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm" style={{ color: skill.color }}>{skill.score}</span>
                          <span className="text-gray-600 text-xs">/100</span>
                        </div>
                      </div>
                      <div className="w-full rounded-full overflow-hidden" style={{ background: '#1a1a2e', height: '8px' }}>
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${skill.score}%`,
                            background: skill.color,
                            boxShadow: `0 0 8px ${skill.color}88`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals row */}
                <div className="mt-6 pt-4 grid grid-cols-3 gap-3" style={{ borderTop: '1px solid #1e2035' }}>
                  {[
                    { label: 'Avg Score',   value: '0', color: '#00d4ff' },
                    { label: 'Top Skill',   value: 'UNRANKED', color: '#f59e0b' },
                    { label: 'Focus Area',  value: 'UNRANKED', color: '#a855f7' },
                  ].map((s, i) => (
                    <div key={i} className="text-center">
                      <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-1">{s.label}</p>
                      <p className="font-black text-sm" style={{ color: s.color }}>{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Player Progression Stat Bars */}
            <div className="mb-8 animate-fade-in space-y-4" style={{ animationDelay: '0.2s' }}>

              {/* Section header */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #00ffcc)' }}>
                  <User className="w-5 h-5 text-black" />
                </div>
                <h2 className="text-xl font-black tracking-tight text-white">PROGRESSION STATS</h2>
              </div>

              {/* Season Stats */}
              <div className="rounded-2xl p-5" style={{ background: '#0d0d18', border: '1px solid #1e2035' }}>
                <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">Season Stats</p>
                <div className="space-y-4">
                  {[
                    { label: 'Field Goal %',      value: '0%', pct: 0,  color: '#00d4ff' },
                    { label: '3-Point %',          value: '0%', pct: 0,  color: '#a855f7' },
                    { label: 'Game Participation', value: '0%',   pct: 0,  color: '#22c55e' },
                    { label: 'Training Sessions',  value: '0 / wk', pct: 0, color: '#00ffcc' },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-white font-bold text-xs tracking-wider uppercase">{s.label}</span>
                        <span className="font-black text-sm" style={{ color: s.color }}>{s.value}</span>
                      </div>
                      <div className="w-full rounded-full overflow-hidden" style={{ background: '#1a1a2e', height: '8px' }}>
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${s.pct}%`, background: s.color, boxShadow: `0 0 8px ${s.color}88` }} />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Quick stat pills */}
                <div className="flex gap-3 mt-5 flex-wrap">
                  {[
                    { label: 'Games', value: '0',   color: '#00d4ff' },
                    { label: 'MPG',   value: '0', color: '#a855f7' },
                    { label: 'MVPs',  value: '0',    color: '#f59e0b' },
                    { label: 'Hrs',   value: '0', color: '#22c55e' },
                  ].map((p) => (
                    <div key={p.label} className="flex-1 min-w-[60px] rounded-xl p-3 text-center" style={{ background: '#0a0a12', border: '1px solid #ffffff0f' }}>
                      <p className="font-black text-lg leading-none" style={{ color: p.color }}>{p.value}</p>
                      <p className="text-gray-500 text-xs mt-1 tracking-wider uppercase">{p.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Athletic Skills */}
              <div className="rounded-2xl p-5" style={{ background: '#0d0d18', border: '1px solid #1e2035' }}>
                <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">Athletic Skills</p>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                  {[
                    { label: 'Shooting Accuracy', pct: 0, color: '#06b6d4',  icon: '🏀' },
                    { label: 'Ball Handling',      pct: 0, color: '#a855f7',  icon: '⚡' },
                    { label: 'Defense',            pct: 0, color: '#3b82f6',  icon: '🛡️' },
                    { label: 'Court Vision',       pct: 0, color: '#10b981',  icon: '👁️' },
                    { label: 'Conditioning',       pct: 0, color: '#f59e0b',  icon: '🔥' },
                    { label: 'Team Play',          pct: 0, color: '#ec4899',  icon: '🤝' },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{s.icon}</span>
                          <span className="text-white font-bold text-xs tracking-wider uppercase">{s.label}</span>
                        </div>
                        <span className="font-black text-sm" style={{ color: s.color }}>{s.pct}<span className="text-gray-600 text-xs font-normal">/100</span></span>
                      </div>
                      <div className="w-full rounded-full overflow-hidden" style={{ background: '#1a1a2e', height: '8px' }}>
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${s.pct}%`, background: s.color, boxShadow: `0 0 8px ${s.color}88` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Eligibility Requirements */}
              <div className="rounded-2xl p-5" style={{ background: '#0d0d18', border: '1px solid #1e2035' }}>
                <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">Eligibility Requirements</p>
                <div className="space-y-4">
                  {[
                    { label: 'Training Sessions / Week', value: '6 sessions',   pct: 100, color: '#22c55e',  done: true },
                    { label: 'Game Participation',        value: '95%',          pct: 95,  color: '#22c55e',  done: true },
                    { label: 'Physical Assessment',       value: 'Passed ✓',    pct: 100, color: '#22c55e',  done: true },
                    { label: 'Code of Conduct',           value: 'No violations',pct: 100, color: '#22c55e',  done: true },
                    { label: 'Ascend Payment Opportunity',value: '45%',          pct: 45,  color: '#a855f7',  done: false },
                  ].map((r) => (
                    <div key={r.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span style={{ color: r.done ? '#22c55e' : '#a855f7', fontSize: '0.7rem' }}>{r.done ? '✔' : '▶'}</span>
                          <span className="text-white font-bold text-xs tracking-wider uppercase">{r.label}</span>
                        </div>
                        <span className="font-black text-xs" style={{ color: r.color }}>{r.value}</span>
                      </div>
                      <div className="w-full rounded-full overflow-hidden" style={{ background: '#1a1a2e', height: '7px' }}>
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${r.pct}%`, background: r.color, boxShadow: `0 0 6px ${r.color}88` }} />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Overall */}
                <div className="mt-5 pt-4" style={{ borderTop: '1px solid #1e2035' }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-white font-black text-xs tracking-widest uppercase">Overall Eligibility</span>
                    <span className="font-black text-lg" style={{ color: '#00d4ff' }}>96%</span>
                  </div>
                  <div className="w-full rounded-full overflow-hidden" style={{ background: '#1a1a2e', height: '10px' }}>
                    <div className="h-full rounded-full" style={{ width: '96%', background: 'linear-gradient(90deg, #00d4ff, #00ffcc)', boxShadow: '0 0 10px #00d4ff55' }} />
                  </div>
                </div>
              </div>

            </div>

              </>
            )}

            {dashboardSubTab === 'matchups' && (
              <>
                {/* Matchup Requests Network Alert */}
                <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.05s' }}>
                  <Card className="bg-[#0d0d15] border border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className="w-3 h-3 rounded-full bg-orange-500 mt-1.5 shrink-0 animate-pulse" />
                        <div>
                          <p className="text-[10px] font-black tracking-[0.25em] uppercase text-orange-400 mb-3">Network Alert</p>
                          <p className="text-sm font-mono text-zinc-300 leading-relaxed">
                             MATCHUP REQUESTS // RUN COORDINATOR — Active run instances in your node sector. Register for runs and coordinate with other players. Status: Searching for players...
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Available Runs + Run Registration */}
                <div className="mb-6 grid lg:grid-cols-2 gap-4 animate-fade-in">
                  <Card className="bg-[#0d0d15] border border-cyan-500/20">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-white">Available Runs</h3>
                        <Calendar className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div className="space-y-3">
                        {AVAILABLE_RUNS.map((run) => {
                          const isRegistered = registeredRunIds.includes(run.id);
                          return (
                            <div key={run.id} className="rounded-xl border border-zinc-800 bg-[#0a0a12] p-3">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-sm font-black text-white">{run.name}</p>
                                  <p className="text-xs text-zinc-500 mt-1">{run.location} · {run.time}</p>
                                </div>
                                <button
                                  onClick={() => handleRegisterForRun(run)}
                                  disabled={isRegistered || isRegisteringRunId === run.id}
                                  className="shrink-0 px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all disabled:cursor-default disabled:opacity-60"
                                  style={{ background: isRegistered ? '#12352f' : '#06b6d4', color: isRegistered ? '#5eead4' : '#000' }}
                                >
                                  {isRegistered ? 'Registered' : isRegisteringRunId === run.id ? 'Registering...' : 'Register'}
                                </button>
                              </div>
                              <button
                                onClick={() => sendMatchupRequest(run.playerName, run.name)}
                                className="mt-3 w-full py-2 rounded-lg border border-cyan-500/25 text-cyan-400 text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500/10 transition-all"
                              >
                                Send Matchup Request
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-[#0d0d15] border border-yellow-500/20">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-white">Matchup Requests</h3>
                        <Handshake className="w-4 h-4 text-yellow-400" />
                      </div>
                      <div className="space-y-3">
                        {matchupRequests.filter(request => request.status === 'pending').map((request) => (
                          <div key={request.id} className="rounded-xl border border-zinc-800 bg-[#0a0a12] p-3">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-sm font-black text-white">{request.playerName}</p>
                                <p className="text-xs text-zinc-500 mt-1">{request.runName}</p>
                              </div>
                              <span className={`text-[9px] font-black uppercase tracking-wider ${request.direction === 'received' ? 'text-yellow-400' : 'text-cyan-400'}`}>
                                {request.direction === 'received' ? 'Received' : 'Sent'}
                              </span>
                            </div>
                            {request.direction === 'received' && (
                              <div className="flex gap-2 mt-3">
                                <button onClick={() => respondToMatchupRequest(request, 'accepted')} className="flex-1 py-2 rounded-lg bg-emerald-500 text-black text-[10px] font-black uppercase tracking-wider hover:bg-emerald-400 transition-all">Accept</button>
                                <button onClick={() => respondToMatchupRequest(request, 'declined')} className="flex-1 py-2 rounded-lg border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-wider hover:bg-red-500/10 transition-all">Decline</button>
                              </div>
                            )}
                          </div>
                        ))}
                        {matchupRequests.filter(request => request.status === 'pending').length === 0 && (
                          <p className="text-xs text-zinc-600 text-center py-4">No pending requests.</p>
                        )}
                      </div>
                      {matchupHistory.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-zinc-800">
                          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-3">Matchup History</p>
                          <div className="space-y-2">
                            {matchupHistory.map((request) => (
                              <div key={`${request.id}-${request.status}`} className="flex items-center justify-between text-xs">
                                <span className="text-zinc-400">{request.playerName}</span>
                                <span className={request.status === 'accepted' ? 'text-emerald-400' : 'text-red-400'}>{request.status}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {registeredRunIds.length > 0 && (
                  <Card className="mb-6 bg-[#0d0d15] border border-emerald-500/20">
                    <CardContent className="p-5">
                      <h3 className="text-sm font-black uppercase tracking-widest text-white mb-4">Upcoming Registered Runs</h3>
                      <div className="grid md:grid-cols-3 gap-3">
                        {AVAILABLE_RUNS.filter(run => registeredRunIds.includes(run.id)).map((run) => (
                          <div key={run.id} className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                            <p className="text-sm font-black text-white">{run.name}</p>
                            <p className="text-xs text-emerald-300/70 mt-1">{run.time}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Create New Run Section */}
                <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  <button
                    onClick={() => { setCreateRunError(''); setIsCreateModalOpen(true); }}
                    className="w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm tracking-[0.15em] uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Users className="w-5 h-5" />
                    Create New Run
                  </button>
                </div>

                {/* Create New Run Modal */}
                {isCreateModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
                    <Card className="w-full max-w-md bg-[#0d0d15] border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-black text-white tracking-tight">NEW RUN</h3>
                          <button
                            onClick={() => { setIsCreateModalOpen(false); setCreateRunError(''); }}
                            className="text-zinc-500 hover:text-white text-xs font-bold uppercase tracking-wider"
                          >
                            Cancel
                          </button>
                        </div>
                        <div>
                          <label className="text-[9px] font-black uppercase tracking-widest text-cyan-400 block mb-2">Title</label>
                          <input
                            type="text"
                            value={newRunTitle}
                            onChange={e => setNewRunTitle(e.target.value)}
                            placeholder="e.g. Friday Night Run"
                            className="w-full rounded-xl p-3 text-sm font-bold text-white bg-[#0d0d1a] border border-[#1a1f3a] focus:outline-none focus:border-cyan-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-black uppercase tracking-widest text-cyan-400 block mb-2">Location</label>
                          <input
                            type="text"
                            value={newRunLocation}
                            onChange={e => setNewRunLocation(e.target.value)}
                            placeholder="e.g. Centura Dome"
                            className="w-full rounded-xl p-3 text-sm font-bold text-white bg-[#0d0d1a] border border-[#1a1f3a] focus:outline-none focus:border-cyan-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-black uppercase tracking-widest text-cyan-400 block mb-2">Time</label>
                          <input
                            type="text"
                            value={newRunTime}
                            onChange={e => setNewRunTime(e.target.value)}
                            placeholder="e.g. Tomorrow 6:00 PM"
                            className="w-full rounded-xl p-3 text-sm font-bold text-white bg-[#0d0d1a] border border-[#1a1f3a] focus:outline-none focus:border-cyan-500 transition-colors"
                          />
                        </div>
                        {createRunError && (
                          <p className="text-xs text-red-400 font-bold">{createRunError}</p>
                        )}
                        <button
                          onClick={handleCreateNewRun}
                          disabled={isSubmittingRun}
                          className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-sm tracking-[0.15em] uppercase transition-all active:scale-95 disabled:opacity-60 disabled:cursor-default"
                        >
                          {isSubmittingRun ? 'Launching...' : 'Launch Run'}
                        </button>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Active Runs List */}
                {runs.length > 0 && (
                  <div className="mb-6 space-y-4 animate-fade-in" style={{ animationDelay: '0.15s' }}>
                    <h3 className="text-[10px] font-black tracking-[0.25em] uppercase text-zinc-400">Active Runs</h3>
                    {runs.map((run) => (
                      <Card key={run.id} className="bg-[#0d0d15] border border-cyan-500/20 shadow-[0_0_16px_rgba(6,182,212,0.05)]">
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <MapPin className="w-4 h-4 text-cyan-400" />
                                <span className="text-sm font-black text-white">{run.location}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-xs text-zinc-400">{run.time}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                              <span className="text-[10px] font-black uppercase tracking-wider text-orange-400">{run.status}</span>
                            </div>
                          </div>

                          {activeHuddleRunId !== run.id ? (
                            <button
                              onClick={() => setActiveHuddleRunId(run.id)}
                              className="w-full py-2.5 rounded-lg border border-cyan-500/30 text-cyan-400 text-xs font-black uppercase tracking-widest hover:bg-cyan-500/10 transition-all flex items-center justify-center gap-2"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Join Huddle
                            </button>
                          ) : (
                            <div className="mt-3 pt-3 border-t border-zinc-800">
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400">Huddle Chat</span>
                                <button onClick={() => setActiveHuddleRunId(null)} className="text-zinc-600 hover:text-zinc-400 text-xs">Close</button>
                              </div>
                              <div className="space-y-2 max-h-48 overflow-y-auto mb-3 pr-1">
                                {run.messages.length === 0 && (
                                  <p className="text-xs text-zinc-600 italic">No messages yet. Be the first to huddle.</p>
                                )}
                                {run.messages.map((msg, i) => (
                                  <div key={i} className="rounded-lg p-2.5 bg-[#0a0a12] border border-zinc-800">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-[10px] font-black uppercase text-cyan-400">{msg.sender}</span>
                                      <span className="text-[9px] text-zinc-600">{msg.time}</span>
                                    </div>
                                    <p className="text-xs text-zinc-300">{msg.text}</p>
                                  </div>
                                ))}
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={huddleMessage}
                                  onChange={e => setHuddleMessage(e.target.value)}
                                  placeholder="Type a message..."
                                  className="flex-1 rounded-lg p-2.5 text-xs font-bold text-white bg-[#0a0a12] border border-zinc-800 focus:outline-none focus:border-cyan-500 transition-colors"
                                  onKeyDown={e => {
                                    if (e.key === 'Enter' && huddleMessage.trim()) {
                                      setRuns(prev => prev.map(r => r.id === run.id ? {
                                        ...r,
                                        messages: [...r.messages, { sender: 'You', text: huddleMessage, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]
                                      } : r));
                                      setHuddleMessage('');
                                    }
                                  }}
                                />
                                <button
                                  onClick={() => {
                                    if (huddleMessage.trim()) {
                                      setRuns(prev => prev.map(r => r.id === run.id ? {
                                        ...r,
                                        messages: [...r.messages, { sender: 'You', text: huddleMessage, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]
                                      } : r));
                                      setHuddleMessage('');
                                    }
                                  }}
                                  className="px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs uppercase tracking-wider transition-all"
                                >
                                  Send
                                </button>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Empty state */}
                {runs.length === 0 && !isCreateModalOpen && (
                  <div className="text-center py-12 animate-fade-in">
                    <Users className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
                    <p className="text-xs font-black uppercase tracking-widest text-zinc-600">No active runs</p>
                    <p className="text-xs text-zinc-700 mt-1">Create a new run to start coordinating</p>
                  </div>
                )}
              </>
            )}
          </>
        );

      case 'lobby':
        return (
          <UBACourtLobby
            userName={user?.fullName || user?.username || 'Player'}
            meritScore={meritScore}
            ascendPoints={ascendPoints}
            playerLevel={playerLevel}
            onClipSaved={(points) => {
              setAscendPoints((previous) => {
                const next = previous + points;
                localStorage.setItem('uba_ap', String(next));
                updateMeritScore({ ascendPoints: next });
                return next;
              });
            }}
          />
        );

      case 'community':
        return (
          <PlayerCommunityHub
            supportUpdates={supportUpdates.filter((update) => update.playerId === user?.id)}
            onOpenSupport={() => setActiveTab('offers')}
          />
        );

      case 'merit-breakdown':
        return (
          <div className="animate-fade-in space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400 mb-2">Player Profile</p>
                <h1 className="text-2xl font-black uppercase tracking-tight text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>Merit Score Breakdown</h1>
              </div>
              <button onClick={() => setActiveTab('profile')} className="px-4 py-2 rounded-xl border border-cyan-500/30 text-cyan-400 text-[10px] font-black uppercase tracking-widest hover:bg-cyan-500/10 transition-all">
                Back to Profile
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-[#0d0d15] to-[#1a1a2e] border-2 border-cyan-500/30">
                <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Overall Rating</p>
                  <p className="text-7xl font-black text-cyan-400 mt-3" style={{ textShadow: '0 0 20px rgba(6,182,212,0.45)' }}>{meritScore}</p>
                  <p className="text-xs text-emerald-400 font-black uppercase tracking-widest mt-2">Trending Up</p>
                </CardContent>
              </Card>
              <Card className="md:col-span-2 bg-[#0d0d15] border border-cyan-500/20">
                <CardHeader><CardTitle className="text-white text-lg">Rating Details</CardTitle></CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Performance', value: 92 },
                    { label: 'Consistency', value: 94 },
                    { label: 'Development', value: 91 },
                    { label: 'Team Play', value: 88 },
                  ].map((detail) => (
                    <div key={detail.label}>
                      <div className="flex justify-between text-xs font-black uppercase tracking-wider mb-2">
                        <span className="text-zinc-400">{detail.label}</span>
                        <span className="text-cyan-400">{detail.value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" style={{ width: `${detail.value}%` }} />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="bg-[#0d0d15] border border-cyan-500/20">
              <CardHeader><CardTitle className="text-white">Progress Over Time</CardTitle></CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={meritHistory} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,182,212,0.1)" />
                      <XAxis dataKey="month" stroke="#71717a" />
                      <YAxis domain={[0, 100]} stroke="#71717a" />
                      <Tooltip contentStyle={{ backgroundColor: '#0d0d15', border: '1px solid rgba(6,182,212,0.3)', borderRadius: '8px', color: '#fff' }} />
                      <Line type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'profile':
      case 'legacy-profile':
        return (
          <div className="space-y-6">
            <AscendRankCard ascendPoints={ascendPoints} meritScore={getNonNegativeScore(meritScore) ?? 0} />
            <AscenderProfileHud
            playerName={user?.fullName || user?.username || 'Player'}
            playerHandle={user?.username || user?.ascenderId || 'PLAYER'}
            profilePic={profilePic}
            level={playerLevel}
            meritScore={meritScore}
            ascendPoints={ascendPoints}
            height={height}
            position={position}
            wingspan={wingspan || 'Not set'}
            archetype={operatorType}
            homeNode={user?.node || 'Centura Parc'}
            isEditing={showEditProfile}
            isSaved={profileSavedFlash}
            editName={editName}
            editPosition={editPosition}
            editHeight={editHeight}
            editWeight={editWeight}
            editWingspan={editWingspan}
            editGender={editGender}
            editArchetype={editOperatorType}
            editNode={editNodeSector}
            editPicPreview={editPicPreview}
            onStartEditing={openEditProfile}
            onCancelEditing={() => setShowEditProfile(false)}
            onSave={handleDeployProfile}
            onNameChange={setEditName}
            onPositionChange={setEditPosition}
            onHeightChange={setEditHeight}
            onWeightChange={setEditWeight}
            onWingspanChange={setEditWingspan}
            onGenderChange={setEditGender}
            onArchetypeChange={setEditOperatorType}
            onNodeChange={setEditNodeSector}
            onPhotoChange={setEditPicPreview}
            highlightClips={highlightClips}
            clipsLoading={clipsLoading}
            clipBusyId={clipBusyId}
            uploadProgress={uploadProgress}
            clipError={clipError}
            onClipUpload={handleClipUpload}
            onClipRemove={handleClipRemove}
            supportNotifications={supportUpdates
              .filter((update) => update.playerId === user?.id)
              .map(({ id, fanName, points, createdAt }) => ({ id, fanName, points, createdAt }))}
            onBackToCommunity={() => handleHudNavigation('community')}
            />
          </div>
        );

      case 'archived-profile':
        return (
          <div className="animate-fade-in" style={{ fontFamily: "'Inter', sans-serif" }}>

            {/* Breadcrumb */}
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] mb-2" style={{ color: '#4b5563' }}>Profile</p>
            <h1 className="text-2xl font-black uppercase tracking-tight text-white mb-5" style={{ fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.04em' }}>
              Accomplishments
            </h1>

            {/* Profile Header Card */}
            <div className="rounded-2xl p-5 mb-4" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
              <div className="flex items-start justify-between gap-4 flex-wrap">

                {/* Left: avatar + info */}
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center" style={{ background: '#0a1628', border: '2px solid #1d4ed8', boxShadow: '0 0 18px #1d4ed855' }}>
                      {profilePic ? (
                        <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
                        </svg>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0">
                    {/* Ascender ID */}
                    <p className="text-[9px] font-black uppercase tracking-[0.25em] mb-1" style={{ color: '#3b82f6' }}>
                      Ascender ID: <span style={{ color: '#60a5fa' }}>#thebasketbalegendright</span>
                    </p>
                    {/* Name/email */}
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h2 className="text-xl font-black uppercase leading-none text-white" style={{ letterSpacing: '-0.01em' }}>
                        {user?.email || 'No email on file'}
                      </h2>
                      <span style={{ color: '#22c55e', fontSize: '1rem', fontWeight: 900 }}>✓</span>
                    </div>
                    {/* Role */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <span className="text-[9px]" style={{ color: '#3b82f6' }}>⊙</span>
                      <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: '#3b82f6' }}>Two-Way Ascender</p>
                    </div>
                    {/* Physical stats */}
                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-1" style={{ letterSpacing: '0.08em' }}>
                      Position: <span className="text-white">{position}</span>
                      &nbsp;&nbsp;Height: <span className="text-white">{height}</span>
                      &nbsp;&nbsp;Weight: <span className="text-white">{weight}</span>
                      {(user as any)?.age != null && (
                        <>&nbsp;&nbsp;Age: <span className="text-white">{(user as any).age}</span></>
                      )}
                    </p>
                    {/* Node */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px]" style={{ color: '#6b7280' }}>📍</span>
                      <p className="text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-gray-500">Node: </span>
                        <span className="font-black" style={{ color: '#06b6d4' }}>Centura Dome</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Rank + Score boxes */}
                <div className="flex gap-3 flex-shrink-0">
                  {/* Elite rank box */}
                  <div className="rounded-xl p-3 flex flex-col items-center justify-center text-center min-w-[70px]" style={{ background: '#060d1f', border: '1px solid #1d4ed855' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#3b82f6" className="mb-1"><path d="M2 6l10 6 10-6-10-6L2 6zm0 6l10 6 10-6M2 18l10 6 10-6"/><path d="M12 12l-10-6v6l10 6 10-6V6L12 12z" fill="none" stroke="#3b82f6" strokeWidth="2"/></svg>
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-500 mb-0.5">Rank</p>
                    <p className="text-sm font-black uppercase" style={{ color: '#3b82f6' }}>UNRANKED</p>
                  </div>
                  {/* Ascension Score box */}
                  <div className="rounded-xl p-3 flex flex-col items-center justify-center text-center min-w-[90px]" style={{ background: '#060d1f', border: '1px solid #1d4ed855' }}>
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-500 mb-0.5">Ascension Score</p>
                    <p className="text-3xl font-black leading-none" style={{ color: '#06b6d4', textShadow: '0 0 14px #06b6d466' }}>0</p>
                    <p className="text-[8px] font-black uppercase tracking-wider mt-1" style={{ color: '#22c55e' }}>↗ UNRANKED</p>
                  </div>
                </div>
              </div>

              {/* Progress bar row */}
              <div className="mt-5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: '#3b82f6' }}>Elite</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Ascender</span>
                </div>
                <div className="w-full rounded-full overflow-hidden" style={{ background: '#0f172a', height: '8px' }}>
                  <div className="h-full rounded-full" style={{ width: '0%', background: 'linear-gradient(90deg, #1d4ed8, #06b6d4)', boxShadow: '0 0 10px #3b82f655' }} />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-[9px] italic text-gray-500">Keep grinding. Greatness is closer than you think.</p>
                  <span className="text-[9px] font-black" style={{ color: '#3b82f6' }}>0%</span>
                </div>
              </div>
            </div>

            {/* Player Identity Strip */}
            <div className="mb-4 p-4 bg-zinc-950 border border-white/5 rounded-2xl flex justify-between items-center font-mono">
              <div className="space-y-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest block">OPERATOR TYPE</span>
                <span className="text-white font-black italic text-sm uppercase">{operatorType}</span>
              </div>
              <div className="h-8 w-px bg-zinc-900" />
              <div className="space-y-1 text-center">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest block">DIMENSIONS</span>
                <span className="text-[#00ffcc] font-bold text-sm">{height} // {weight}</span>
              </div>
              <div className="h-8 w-px bg-zinc-900" />
              <div className="space-y-1 text-right">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest block">SECTOR REGISTRY</span>
                <span className="text-white font-bold text-sm uppercase">Miami-Dade</span>
              </div>
            </div>

            {/* Real profile identity row: position + gender + Ascender ID, backed by Firestore */}
            <div className="mb-4 p-4 bg-zinc-950 border border-white/5 rounded-2xl flex justify-between items-center font-mono">
              <div className="space-y-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest block">POSITION</span>
                <span className="text-white font-black italic text-sm uppercase">{position}</span>
              </div>
              <div className="h-8 w-px bg-zinc-900" />
              <div className="space-y-1 text-center">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest block">GENDER</span>
                <span className="text-[#00ffcc] font-bold text-sm uppercase">{genderLabel}</span>
              </div>
              <div className="h-8 w-px bg-zinc-900" />
              <div className="space-y-1 text-right">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest block">ASCENDER ID</span>
                <span className="text-white font-bold text-sm uppercase">{user?.ascenderId || 'Not set'}</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-2 mt-6 pt-4 border-t border-white/5 text-center w-full mb-4">
              <div className="min-w-0">
                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block whitespace-nowrap">PPG</p>
                <p className="text-sm font-black mt-0.5 truncate text-white">0</p>
              </div>
              <div className="min-w-0">
                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block whitespace-nowrap">APG</p>
                <p className="text-sm font-black mt-0.5 truncate text-white">0</p>
              </div>
              <div className="min-w-0">
                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block whitespace-nowrap">FG%</p>
                <p className="text-sm font-black mt-0.5 truncate text-[#00ffcc]">0%</p>
              </div>
              <div className="min-w-0">
                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block whitespace-nowrap">3P%</p>
                <p className="text-sm font-black mt-0.5 truncate text-[#00ffcc]">0%</p>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="flex gap-1 mb-5 rounded-xl p-1" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
              {(['overview','badges','games','legacy'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setProfileSubTab(tab)}
                  className="flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
                  style={profileSubTab === tab
                    ? { background: '#06b6d4', color: '#000' }
                    : { background: 'transparent', color: '#6b7280' }
                  }
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* OVERVIEW content */}
            {profileSubTab === 'overview' && (
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">

                  {/* Performance Snapshot */}
                  <div className="rounded-2xl p-5" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">Performance Snapshot</p>
                      <button className="flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg" style={{ background: '#131825', border: '1px solid #1e2a40', color: '#9ca3af' }}>
                        Last 5 Games ▾
                      </button>
                    </div>
                    {/* Simple SVG line chart */}
                    <div className="w-full mb-4" style={{ height: '100px' }}>
                      <svg viewBox="0 0 300 80" className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
                            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        {[0,1,2,3].map(i => (
                          <line key={i} x1="0" y1={i*22+2} x2="300" y2={i*22+2} stroke="#1a1f3a" strokeWidth="0.5" />
                        ))}
                        {/* Area fill */}
                        <path d="M 0,52 L 75,35 L 150,55 L 225,20 L 300,25 L 300,80 L 0,80 Z" fill="url(#chartFill)" />
                        {/* Line */}
                        <polyline
                          points="0,52 75,35 150,55 225,20 300,25"
                          fill="none"
                          stroke="#06b6d4"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        {/* Dots */}
                        {[[0,52],[75,35],[150,55],[225,20],[300,25]].map(([x,y],i) => (
                          <circle key={i} cx={x} cy={y} r="3.5" fill="#06b6d4" stroke="#0d0d1a" strokeWidth="1.5" />
                        ))}
                        {/* Labels */}
                        {[
                          [0,48,'18'],
                          [75,31,'24'],
                          [150,51,'15'],
                          [225,16,'?'],
                          [300,21,'22'],
                        ].map(([x,y,label],i) => (
                          <text key={i} x={Number(x)} y={Number(y)-4} fill="#9ca3af" fontSize="7" textAnchor="middle" fontWeight="bold">{String(label)} PTS</text>
                        ))}
                      </svg>
                    </div>
                    {/* Game chips */}
                    <div className="flex gap-1 justify-between mb-4">
                      {[
                        { result:'W', opp:'vs WEST'   },
                        { result:'W', opp:'vs SOUTH'  },
                        { result:'L', opp:'vs NORTH'  },
                        { result:'W', opp:'vs EAST'   },
                        { result:'W', opp:'vs CENTURA'},
                      ].map((g,i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                          <div className="w-7 h-7 rounded flex items-center justify-center text-[10px] font-black" style={{
                            background: g.result === 'W' ? '#1d4ed8' : '#7f1d1d',
                            color: '#fff'
                          }}>{g.result}</div>
                          <span className="text-[7px] font-bold uppercase text-gray-600 text-center leading-tight" style={{ maxWidth: '40px' }}>{g.opp}</span>
                        </div>
                      ))}
                    </div>
                    {/* Bottom stats */}
                    <div className="grid grid-cols-3 gap-2 pt-3" style={{ borderTop: '1px solid #1a1f3a' }}>
                      {[
                        { label: 'W/L Record',   value: '4-1'  },
                        { label: 'Avg. +/-',      value: '+6.3' },
                        { label: 'Efficiency',    value: '61.2' },
                      ].map((s) => (
                        <div key={s.label} className="text-center">
                          <p className="text-[8px] font-bold uppercase tracking-widest text-gray-500 mb-1">{s.label}</p>
                          <p className="text-lg font-black text-white">{s.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Playstyle Breakdown */}
                  <div className="rounded-2xl p-5" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                    <div className="flex justify-between items-center mb-5">
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">Playstyle Breakdown</p>
                      <span className="text-gray-600 text-xs">ℹ</span>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: 'Scoring',    value: 85, icon: '🏀', color: '#ec4899' },
                        { label: 'Defense',    value: 83, icon: '🛡',  color: '#06b6d4' },
                        { label: 'Playmaking', value: 78, icon: '🔶', color: '#f97316' },
                        { label: 'Hustle',     value: 88, icon: '⚡', color: '#eab308' },
                        { label: 'Clutch',     value: 84, icon: '🔥', color: '#f97316' },
                      ].map((skill) => (
                        <div key={skill.label}>
                          <div className="flex justify-between items-center mb-1.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs">{skill.icon}</span>
                              <span className="text-[10px] font-black uppercase tracking-wider text-white">{skill.label}</span>
                            </div>
                            <span className="text-sm font-black text-white">{skill.value}</span>
                          </div>
                          <div className="w-full rounded-full overflow-hidden" style={{ background: '#131825', height: '6px' }}>
                            <div className="h-full rounded-full" style={{ width: `${skill.value}%`, background: '#06b6d4' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom row */}
                <div className="grid md:grid-cols-2 gap-4">

                  {/* Featured Highlight */}
                  <div className="rounded-2xl overflow-hidden" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                    <div className="p-4 pb-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">Featured Highlight</p>
                    </div>
                    <div className="relative mx-4 mb-4 rounded-xl overflow-hidden" style={{ height: '140px', background: 'linear-gradient(135deg, #1a0a00, #0d0d1a)' }}>
                      {/* Basketball net graphic */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-40">
                        <svg viewBox="0 0 100 80" width="120" height="96">
                          <circle cx="50" cy="20" r="18" fill="none" stroke="#f97316" strokeWidth="2.5"/>
                          <line x1="32" y1="20" x2="68" y2="20" stroke="#f97316" strokeWidth="2"/>
                          {[0,1,2,3,4,5].map(i => (
                            <line key={i} x1={32+i*7} y1="20" x2={34+i*7} y2="70" stroke="#d1d5db" strokeWidth="0.8" opacity="0.6"/>
                          ))}
                          <path d="M32 40 Q50 60 68 40" fill="none" stroke="#d1d5db" strokeWidth="0.8" opacity="0.5"/>
                          <path d="M33 50 Q50 68 67 50" fill="none" stroke="#d1d5db" strokeWidth="0.8" opacity="0.5"/>
                          <circle cx="50" cy="10" r="7" fill="none" stroke="#f97316" strokeWidth="1.5"/>
                          <circle cx="50" cy="10" r="3" fill="#f97316" opacity="0.6"/>
                        </svg>
                      </div>
                      {/* Play button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#06b6d466', backdropFilter: 'blur(4px)', border: '2px solid #06b6d4' }}>
                          <span className="text-white font-black text-lg ml-1">▶</span>
                        </div>
                      </div>
                      {/* Clutch moment badge */}
                      <div className="absolute top-3 right-3 px-2 py-1 rounded text-[8px] font-black uppercase tracking-wider" style={{ background: '#ea580c', color: '#fff' }}>
                        Clutch Moment
                      </div>
                    </div>
                  </div>

                  {/* Rankings */}
                  <div className="rounded-2xl p-5" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white mb-4">Rankings</p>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { rank: '#3',  label: 'Node Rank',  icon: '📍', color: '#06b6d4' },
                        { rank: '#12', label: 'UBA Rank',   icon: '🌐', color: '#6b7280' },
                        { rank: '#87', label: 'Overall',    icon: '🏆', color: '#6b7280' },
                      ].map((r) => (
                        <div key={r.label} className="rounded-xl p-3 flex flex-col items-center justify-center text-center" style={{ background: '#0a0a14', border: '1px solid #1a1f3a' }}>
                          <span className="text-lg mb-1">{r.icon}</span>
                          <p className="text-2xl font-black leading-none mb-1" style={{ color: r.color }}>{r.rank}</p>
                          <p className="text-[8px] font-bold uppercase tracking-widest text-gray-600">{r.label}</p>
                        </div>
                      ))}
                    </div>
                    {/* Edit profile link */}
                    <div className="mt-4 pt-4" style={{ borderTop: '1px solid #1a1f3a' }}>
                      <button
                        onClick={() => (showEditProfile ? setShowEditProfile(false) : openEditProfile())}
                        className="w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105"
                        style={{ background: 'linear-gradient(90deg, #06b6d4, #3b82f6)', color: '#000' }}
                      >
                        {showEditProfile ? '✕ Close Editor' : '✎ Edit Profile'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Profile Calibration Editor (below if open) */}
                {showEditProfile && (
                  <div className="rounded-2xl p-6 animate-fade-in" style={{ background: '#060d1f', border: '1px solid #1d4ed855' }}>
                    <h3 className="text-lg font-black italic uppercase text-white mb-5" style={{ fontFamily: "'Orbitron', sans-serif" }}>Profile Calibration</h3>
                    <div className="space-y-4">

                      {/* Profile Pic Picker */}
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-3" style={{ color: '#06b6d4' }}>Profile Photo</label>
                        <div className="flex items-center gap-4">
                          {/* Preview circle */}
                          <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center" style={{ background: '#0a1628', border: '2px solid #1d4ed8', boxShadow: '0 0 14px #1d4ed855' }}>
                            {editPicPreview ? (
                              <img src={editPicPreview} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
                              </svg>
                            )}
                          </div>
                          <div className="flex flex-col gap-2 flex-1">
                            <label className="cursor-pointer w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-center transition-all hover:opacity-90"
                              style={{ background: 'linear-gradient(90deg, #1d4ed8, #06b6d4)', color: '#fff' }}>
                              📷 Upload Photo
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const reader = new FileReader();
                                  reader.onload = ev => setEditPicPreview(ev.target?.result as string);
                                  reader.readAsDataURL(file);
                                }}
                              />
                            </label>
                            {editPicPreview && (
                              <button type="button"
                                onClick={() => setEditPicPreview(null)}
                                className="w-full py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors text-gray-500 hover:text-red-400"
                                style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                                ✕ Remove Photo
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Full Name</label>
                        <input type="text" value={editName} onChange={e => setEditName(e.target.value)} placeholder="Jaylen Wright"
                          className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                          onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                          onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Email Address</label>
                        <input type="email" value={editEmail} onChange={e => setEditEmail(e.target.value)} placeholder="ascender@uba.com"
                          className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                          onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                          onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Ascender Alias</label>
                        <input type="text" value={editAlias} onChange={e => setEditAlias(e.target.value)} placeholder={user?.fullName?.toUpperCase() || 'YOUR ALIAS'}
                          className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                          onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                          onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                        />
                      </div>

                      {/* Divider */}
                      <div className="border-t border-zinc-800 pt-2">
                        <p className="text-[9px] font-black uppercase tracking-widest mb-3" style={{ color: '#3b82f6' }}>// Physical Identity</p>
                      </div>

                      {/* Position */}
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Position</label>
                        <input type="text" value={editPosition} onChange={e => setEditPosition(e.target.value)} placeholder="e.g. SG / SF"
                          className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                          onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                          onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                        />
                      </div>

                      {/* Gender */}
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Gender</label>
                        <div className="flex gap-2">
                          {(['male', 'female'] as const).map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setEditGender(g)}
                              className="flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                              style={editGender === g
                                ? { background: 'linear-gradient(90deg, #06b6d4, #3b82f6)', color: '#000' }
                                : { background: '#0d0d1a', border: '1px solid #1a1f3a', color: '#6b7280' }}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Height + Weight side by side */}
                      <div className="flex gap-3">
                        <div className="flex-1">
                          <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Height</label>
                          <input type="text" value={editHeight} onChange={e => setEditHeight(e.target.value)} placeholder="e.g. 6'4&quot;"
                            className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                            onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                            onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Weight</label>
                          <input type="text" value={editWeight} onChange={e => setEditWeight(e.target.value)} placeholder="e.g. 185 LBS"
                            className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                            onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                            onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                          />
                        </div>
                      </div>

                      {/* Operator Type */}
                      <div>
                        <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>Operator Type</label>
                        <input type="text" value={editOperatorType} onChange={e => setEditOperatorType(e.target.value)} placeholder="e.g. 2-Way Defender"
                          className="w-full rounded-xl p-3 text-sm font-bold text-white focus:outline-none" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}
                          onFocus={e => e.currentTarget.style.borderColor = '#06b6d4'}
                          onBlur={e => e.currentTarget.style.borderColor = '#1a1f3a'}
                        />
                      </div>

                      <div className="flex gap-3">
                        <button onClick={handleDeployProfile} disabled={profileSavedFlash}
                          className="flex-1 py-3 rounded-xl font-black uppercase text-sm tracking-wider transition-all"
                          style={{ background: profileSavedFlash ? '#22d3ee' : '#06b6d4', color: '#000' }}>
                          {profileSavedFlash ? '✓ Deployed' : 'Deploy Changes'}
                        </button>
                        <button onClick={() => setShowEditProfile(false)}
                          className="px-4 py-3 rounded-xl font-black uppercase text-xs tracking-wider text-gray-500 hover:text-white transition-colors"
                          style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* BADGES placeholder */}
            {profileSubTab === 'badges' && (
              <div className="rounded-2xl p-10 text-center" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                <p className="text-4xl mb-3">🏅</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Badge collection coming soon</p>
              </div>
            )}

            {/* GAMES placeholder */}
            {profileSubTab === 'games' && (
              <div className="rounded-2xl p-10 text-center" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                <p className="text-4xl mb-3">🎮</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Game log coming soon</p>
              </div>
            )}

            {/* LEGACY placeholder */}
            {profileSubTab === 'legacy' && (
              <div className="rounded-2xl p-10 text-center" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
                <p className="text-4xl mb-3">⚡</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Legacy record coming soon</p>
              </div>
            )}

          </div>
        );
      
      
      case 'stats':
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-8 h-8 text-primary" />
              Stats & Performance
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Points Per Game</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">24.5</p>
                  <p className="text-sm text-muted-foreground mt-2">League Average: 18.3</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Assists</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">5.2</p>
                  <p className="text-sm text-muted-foreground mt-2">Per Game</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Rebounds</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">4.8</p>
                  <p className="text-sm text-muted-foreground mt-2">Per Game</p>
                </CardContent>
              </Card>
            </div>
            <Card className="mt-6">
              <CardHeader><CardTitle>Verified Match Report</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Submit this stat line to the active Centura court session for peer verification.</p>
                <Button className="mt-4" disabled={isSubmittingStats || !user?.id} onClick={async () => {
                  if (!user?.id) return;
                  setIsSubmittingStats(true);
                  setStatSubmissionMessage('');
                  try {
                    await submitMatchStat({
                      subjectPlayerId: user.id,
                      statLine: { points: 25, assists: 5, rebounds: 5, fgMade: 10, fgAtt: 20 },
                      apAwarded: 20,
                    });
                    setStatSubmissionMessage('Match report submitted for peer verification.');
                  } catch (error) {
                    setStatSubmissionMessage(error instanceof Error ? error.message : 'Match report could not be verified.');
                  } finally {
                    setIsSubmittingStats(false);
                  }
                }}>{isSubmittingStats ? 'Submitting…' : 'Submit for Verification'}</Button>
                {statSubmissionMessage && <p className="mt-3 text-sm text-muted-foreground">{statSubmissionMessage}</p>}
              </CardContent>
            </Card>
          </div>
        );
      
      case 'training':
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Dumbbell className="w-8 h-8 text-primary" />
              Training & Workouts
            </h2>
            <CareerOptions />
          </div>
        );
      
      case 'pilot-progress': {
        const handleCompleteDrill = (drillName: string, pointsEarned: number) => {
          setAscendPoints((prev: number) => {
            const next = prev + pointsEarned;
            localStorage.setItem('uba_ap', String(next));
            updateMeritScore({ drillsCompleted: 1, ascendPoints: next });
            return next;
          });
          setCompletedArchetypeModules((current) => {
            const archetypeModules = current[playerArchetype] || [];
            if (archetypeModules.includes(drillName)) return current;
            const next = {
              ...current,
              [playerArchetype]: [...archetypeModules, drillName].slice(0, 2),
            };
            localStorage.setItem('uba_completed_archetype_objective_modules', JSON.stringify(next));
            return next;
          });
        };

        const handleClaimObjectiveReward = (pointsEarned: number) => {
          setAscendPoints((previous) => {
            const next = previous + pointsEarned;
            return next;
          });
        };

        const handleClaimMeritReward = async (rewardId: string, points: number, currentMeritScore: number) => {
          const previousScore = getNonNegativeScore(meritScore) ?? 0;
          const previousRating = meritRating;
          const optimisticScore = Math.min(100, previousScore + points);
          setMeritScore(optimisticScore);
          setMeritRating(meritRatingForScore(optimisticScore));
          try {
            const result = await claimMeritReward(rewardId, points, currentMeritScore);
            setMeritScore(result.meritScore);
            setMeritRating(result.meritRating);
            return result;
          } catch (error) {
            setMeritScore(previousScore);
            setMeritRating(previousRating);
            throw error;
          }
        };

        const currentDrills = DRILLS_BY_ARCHETYPE[playerArchetype];

        return (
          <AscendChallenges
            ascendPoints={ascendPoints}
            meritScore={getNonNegativeScore(meritScore) ?? 0}
            meritRating={meritRating}
            claimedMeritRewards={user?.claimedMeritRewards || []}
            archetypes={PLAYER_ARCHETYPES}
            playerArchetype={playerArchetype}
            trainingModules={currentDrills}
            completedModules={(completedArchetypeModules[playerArchetype] || []).length}
            onArchetypeChange={setPlayerArchetype}
            onCompleteTrainingModule={handleCompleteDrill}
            onClaimObjectiveReward={handleClaimObjectiveReward}
            onClaimMeritReward={handleClaimMeritReward}
          />
        );
      }
      case 'upcoming-features':
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Video className="w-8 h-8 text-primary" />
              Upcoming Player Features
            </h2>
            <p className="text-muted-foreground mb-8">
              Revolutionary tools to track your progress, showcase your skills, boost your Merit Score, and get rewarded.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {/* AscendiCam */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 transition-all">
                <CardHeader>
                  <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    AscendiCam
                    <span className="px-2 py-1 text-xs font-bold bg-orange-500 text-white rounded">COMING SOON</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Advanced camera technology to track your workouts and training progression in real-time.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>AI-powered movement analysis</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Track shooting form and accuracy</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Monitor training progress over time</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Get personalized improvement tips</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6 gradient-primary" disabled>
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>

              {/* AscendiClips */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 transition-all">
                <CardHeader>
                  <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <Film className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    AscendiClips
                    <span className="px-2 py-1 text-xs font-bold bg-orange-500 text-white rounded">COMING SOON</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Upload your best highlight clips and performances to boost your Merit Ranking Score.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Share your best plays and highlights</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Get votes from fans and scouts</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Increase your visibility and Merit Score</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Build your highlight reel portfolio</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6 gradient-primary" disabled>
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>

              {/* Ascending Payment Offers */}
              <Card className="border-2 border-primary/20 hover:border-primary/50 transition-all">
                <CardHeader>
                  <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    Ascending Payment Offers
                    <span className="px-2 py-1 text-xs font-bold bg-orange-500 text-white rounded">COMING SOON</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Get paid for your performance and ascension through merit-based payment opportunities.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Performance-based earnings system</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Rewards tied to Merit Score growth</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Sponsorship and partnership opportunities</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      <p>Transparent payment tracking and history</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6 gradient-primary" disabled>
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      
      case 'offers':
        return <PlayerSupportDashboard supportUpdates={supportUpdates.filter((update) => update.playerId === user?.id)} />;
      
      case 'settings':
        return (
          <div className="animate-fade-in space-y-5" style={{ fontFamily: "'Inter', sans-serif" }}>

            {/* Header */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] mb-1" style={{ color: '#4b5563' }}>Account</p>
              <h1 className="text-2xl font-black uppercase text-white" style={{ fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.04em' }}>
                Settings
              </h1>
            </div>

            {/* Profile Name */}
            <div className="rounded-2xl p-6" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#06b6d415', border: '1px solid #06b6d433' }}>
                  <User className="w-4 h-4" style={{ color: '#06b6d4' }} />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">Profile Name</h3>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Update your display name</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>
                    Current Name
                  </label>
                  <div className="w-full rounded-xl px-4 py-3 text-sm font-bold text-gray-500" style={{ background: '#060912', border: '1px solid #1a1f3a' }}>
                    {user?.fullName || 'Not set'}
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#06b6d4' }}>
                    New Name
                  </label>
                  <input
                    type="text"
                    value={settingsName}
                    onChange={e => setSettingsName(e.target.value)}
                    placeholder="Enter new display name"
                    className="w-full rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none transition-all"
                    style={{ background: '#060912', border: '1px solid #1a1f3a' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#06b6d4')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#1a1f3a')}
                  />
                </div>
                <button
                  onClick={() => {
                    const trimmed = settingsName.trim();
                    if (!trimmed) return;
                    updateUser({ fullName: trimmed });
                    setSettingsNameFlash(true);
                    setSettingsName('');
                    setTimeout(() => setSettingsNameFlash(false), 2000);
                  }}
                  disabled={settingsNameFlash || !settingsName.trim()}
                  className="w-full py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all disabled:opacity-50"
                  style={{ background: settingsNameFlash ? '#22d3ee' : 'linear-gradient(90deg,#06b6d4,#3b82f6)', color: '#000' }}
                >
                  {settingsNameFlash ? '✓ Name Updated' : 'Save Name'}
                </button>
              </div>
            </div>

            {/* Password Change */}
            <div className="rounded-2xl p-6" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#a855f715', border: '1px solid #a855f733' }}>
                  <Settings className="w-4 h-4" style={{ color: '#a855f7' }} />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">Change Password</h3>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">Update your account password</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#a855f7' }}>
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={settingsCurrentPw}
                    onChange={e => setSettingsCurrentPw(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none transition-all"
                    style={{ background: '#060912', border: '1px solid #1a1f3a' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#a855f7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#1a1f3a')}
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#a855f7' }}>
                    New Password
                  </label>
                  <input
                    type="password"
                    value={settingsNewPw}
                    onChange={e => setSettingsNewPw(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none transition-all"
                    style={{ background: '#060912', border: '1px solid #1a1f3a' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#a855f7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#1a1f3a')}
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest block mb-2" style={{ color: '#a855f7' }}>
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={settingsConfirmPw}
                    onChange={e => setSettingsConfirmPw(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none transition-all"
                    style={{ background: '#060912', border: '1px solid #1a1f3a' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#a855f7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#1a1f3a')}
                  />
                </div>
                {settingsPwFlash === 'mismatch' && (
                  <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#f87171' }}>
                    ✕ Passwords do not match
                  </p>
                )}
                <button
                  onClick={() => {
                    if (!settingsNewPw || !settingsCurrentPw) return;
                    if (settingsNewPw !== settingsConfirmPw) {
                      setSettingsPwFlash('mismatch');
                      setTimeout(() => setSettingsPwFlash(null), 2500);
                      return;
                    }
                    setSettingsPwFlash('saved');
                    setSettingsCurrentPw('');
                    setSettingsNewPw('');
                    setSettingsConfirmPw('');
                    setTimeout(() => setSettingsPwFlash(null), 2000);
                  }}
                  disabled={settingsPwFlash === 'saved' || !settingsCurrentPw || !settingsNewPw || !settingsConfirmPw}
                  className="w-full py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all disabled:opacity-50"
                  style={{ background: settingsPwFlash === 'saved' ? '#22d3ee' : 'linear-gradient(90deg,#a855f7,#6366f1)', color: '#fff' }}
                >
                  {settingsPwFlash === 'saved' ? '✓ Password Updated' : 'Update Password'}
                </button>
              </div>
            </div>

            {/* Other settings */}
            <div className="rounded-2xl p-6" style={{ background: '#0d0d1a', border: '1px solid #1a1f3a' }}>
              <h3 className="text-sm font-black uppercase tracking-wider text-white mb-4">Privacy & Notifications</h3>
              <div className="space-y-3">
                {[
                  { label: 'Privacy Settings',   desc: 'Control who can see your profile'        },
                  { label: 'Notifications',       desc: 'Manage your notification preferences'    },
                  { label: 'Node Visibility',     desc: 'Set your node appearance to other users' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid #1a1f3a' }}>
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-white">{item.label}</p>
                      <p className="text-[9px] text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                    <span className="text-gray-600 text-sm">›</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        );
      

      case 'ascendiclips':
        return (
          <div className="animate-fade-in">
            <div className="bg-zinc-900/60 border border-purple-500/20 rounded-3xl p-10 flex flex-col items-center justify-center text-center">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-2xl animate-pulse" />
                <div className="relative w-24 h-24 border-2 border-purple-500 rounded-2xl flex items-center justify-center bg-black/40">
                  <span className="text-4xl">🎬</span>
                </div>
              </div>

              <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase">
                Ascendiclips
              </h2>
              <p className="text-purple-400 text-[10px] font-bold tracking-[0.4em] mt-2 mb-6">
                DIGITAL FILM ROOM // LOCKED
              </p>

              <div className="max-w-sm space-y-4">
                <p className="text-zinc-400 text-xs leading-relaxed uppercase font-medium">
                  Highlight archival is active. <br />
                  Full playback and editing suite unlocks after <br />
                  <span className="text-white">Pilot Phase Deployment (Q3 2026).</span>
                </p>
                <div className="pt-4 flex flex-col gap-2">
                  <div className="flex justify-between text-[8px] text-zinc-500 font-bold uppercase tracking-widest">
                    <span>Clips Archived</span>
                    <span className="text-purple-400">0</span>
                  </div>
                  <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500/40 w-0" />
                  </div>
                </div>
              </div>

              <button className="mt-10 px-10 py-3 border border-purple-500/30 text-[10px] text-zinc-500 font-black uppercase tracking-[0.3em] rounded-full cursor-not-allowed">
                Enter Screening Room
              </button>

              <p className="mt-6 text-[8px] text-zinc-700 font-mono italic">
                Secured by UBA Media Protocol // No Playback Credentials Detected
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };
  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <header className="border-b border-cyan-500/25 bg-slate-950/95 px-4 py-4 shadow-[0_4px_24px_rgba(8,145,178,0.12)] backdrop-blur-xl sm:px-6">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-4">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400 bg-cyan-950/70 text-lg font-black text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.3)]">A</div>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">UBA PLAYER CENTRAL <span className="text-slate-600">[ ACCESS NODE: @{(user?.fullName || 'ASCENDER').replace(/\s+/g, '_')} ]</span></p>
                  <h1 className="mt-1 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">Welcome back, <span className="text-cyan-400">@{(user?.fullName || 'Ascender').split(' ')[0]}!</span></h1>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-300 md:flex">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> LIVE SPRINT
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setActiveTab('merit-breakdown')} className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.35)] transition hover:scale-105">
                  <span className="text-sm font-black leading-none">{meritScore}</span><span className="text-[8px] font-bold tracking-wider">MERIT</span>
                </button>
                <button type="button" onClick={handleSignOut} className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2.5 text-[9px] font-black uppercase tracking-widest text-slate-400 transition hover:border-rose-500/50 hover:text-rose-300" aria-label="Sign out of player profile">
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            </div>

            <nav className="flex items-center gap-1 overflow-x-auto rounded-xl border border-cyan-900/60 bg-slate-900/80 p-1.5" aria-label="Player portal navigation">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'lobby', label: 'Lobby', icon: Gamepad2 },
                { id: 'exp', label: 'EXP', icon: Compass },
                { id: 'community', label: 'Community', icon: Users },
                { id: 'support', label: 'Support', icon: HeartHandshake },
                { id: 'profile', label: 'Profile', icon: User },
              ].map(({ id, label, icon: Icon }) => {
                const selected = (id === 'home' && activeTab === 'dashboard') || (id === 'lobby' && activeTab === 'lobby') || (id === 'exp' && activeTab === 'pilot-progress') || (id === 'community' && activeTab === 'community') || (id === 'support' && activeTab === 'offers') || (id === 'profile' && (activeTab === 'profile' || activeTab === 'legacy-profile'));
                return (
                  <button key={id} type="button" onClick={() => handleHudNavigation(id)} className={`flex min-w-[92px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-[10px] font-black tracking-wider transition ${selected ? 'bg-cyan-400 text-slate-950 shadow-[0_0_14px_rgba(34,211,238,0.45)]' : 'text-slate-500 hover:bg-slate-800 hover:text-cyan-300'}`}>
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </button>
                );
              })}
            </nav>
          </div>
      </header>

      <main className="min-h-screen">
        <div className={activeTab === 'dashboard' ? 'min-h-screen' : 'mx-auto min-h-screen max-w-[1500px] p-4 sm:p-6 lg:p-8'}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function RunScheduleCard({ name, location, time, status }: { name: string; location: string; time: string; status: string }) {
  return (
    <article className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10"><Calendar className="h-4 w-4 text-emerald-300" /></div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 text-[8px] font-black uppercase tracking-wider text-emerald-300">{status}</span>
      </div>
      <h3 className="mt-5 text-base font-black text-white">{name}</h3>
      <p className="mt-2 flex items-center gap-2 text-[10px] text-slate-500"><MapPin className="h-3.5 w-3.5 text-emerald-400" /> {location}</p>
      <p className="mt-2 flex items-center gap-2 text-[10px] text-slate-500"><Calendar className="h-3.5 w-3.5 text-emerald-400" /> {time}</p>
    </article>
  );
}

function RunField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[9px] font-black uppercase tracking-widest text-cyan-400">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-500" />
    </label>
  );
}
