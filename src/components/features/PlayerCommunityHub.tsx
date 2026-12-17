import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { Headphones, HeartHandshake, MapPin, MessageCircle, Plus, Radio, Send, Shield, Users, X } from 'lucide-react';
import { db, auth } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { postCommunityMessage } from '@/lib/protectedFunctions';
import {
  createLiveVoiceRoom,
  fetchActiveVoiceRooms,
  joinLiveVoiceRoom,
  type ActiveVoiceRoom,
} from '@/lib/liveVoiceRooms';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { getFanSupportSummary, getPlayerSupportSummary, type SupportEvent } from '@/utils/SupportDatasets';
import { CommunityVoiceRoomSession } from './CommunityVoiceRoomSession';

type CommunityPost = {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  courtTag: string;
  createdAt: string;
};

type CommunityComment = {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
};

type CommunityFilter = 'all' | 'live-voice' | 'posts';
type ComposerMode = 'post' | 'voice';
type VoicePresence = {
  userId?: string;
  displayName?: string;
  avatarUrl?: string;
  role?: 'speaker' | 'listener';
};
type VoiceSession = {
  room: ActiveVoiceRoom;
  accessToken: string;
  isHost: boolean;
};
type FeedItem = { kind: 'post'; post: CommunityPost } | { kind: 'voice'; room: ActiveVoiceRoom };

const POSTS_KEY = 'uba_community_posts';
const COMMENTS_KEY = 'uba_community_comments';
const communityChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('uba-community') : null;

const starterPosts: CommunityPost[] = [
  { id: 'welcome-1', authorId: 'court-kai', authorName: 'COURTSIDE_KAI', title: 'Centura Parc run check', body: 'Who is pulling up for the next open run? Drop your position and availability.', courtTag: 'Centura Parc', createdAt: new Date(Date.now() - 24 * 60 * 1000).toISOString() },
  { id: 'welcome-2', authorId: 'hoopvision', authorName: 'HOOPVISION', title: 'Latest node discussion', body: 'Centura has been active all week. What matchup should go live next?', courtTag: 'Centura Parc', createdAt: new Date(Date.now() - 48 * 60 * 1000).toISOString() },
  { id: 'welcome-3', authorId: 'rim-reader', authorName: 'RIM_READER', title: 'Looking for a 3v3 squad', body: 'Need one guard and one wing for a competitive 3v3 this weekend.', courtTag: 'Coconut Creek', createdAt: new Date(Date.now() - 85 * 60 * 1000).toISOString() },
];

const communityFilters: { id: CommunityFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live-voice', label: 'Live Voice' },
  { id: 'posts', label: 'Posts' },
];

function readLocal<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function dateValue(value: unknown) {
  const candidate = value as { toDate?: () => Date } | string | undefined;
  return typeof candidate === 'object' && candidate?.toDate
    ? candidate.toDate().toISOString()
    : typeof candidate === 'string'
      ? candidate
      : new Date().toISOString();
}

function errorText(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
    return error.message;
  }
  return fallback;
}

export default function PlayerCommunityHub({
  onOpenSupport,
  supportUpdates,
}: {
  onOpenSupport?: () => void;
  supportUpdates?: SupportEvent[];
}) {
  const { user } = useAuth();
  const supabase = getSupabaseBrowserClient();
  const [posts, setPosts] = useState<CommunityPost[]>(() => readLocal(POSTS_KEY, starterPosts));
  const [comments, setComments] = useState<CommunityComment[]>(() => readLocal(COMMENTS_KEY, []));
  const [filter, setFilter] = useState<CommunityFilter>('all');
  const [composerMode, setComposerMode] = useState<ComposerMode>('post');
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [courtTag, setCourtTag] = useState(user?.node || 'Centura Parc');
  const [roomTitle, setRoomTitle] = useState('');
  const [roomTopic, setRoomTopic] = useState(user?.node || 'Centura Parc');
  const [replyByPost, setReplyByPost] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceRooms, setVoiceRooms] = useState<ActiveVoiceRoom[]>([]);
  const [voicePresence, setVoicePresence] = useState<Record<string, VoicePresence[]>>({});
  const [voiceRoomError, setVoiceRoomError] = useState('');
  const [joiningRoom, setJoiningRoom] = useState('');
  const [voiceSession, setVoiceSession] = useState<VoiceSession | null>(null);
  const authorName = (user?.username || user?.fullName || 'UBA_PLAYER').replace(/\s+/g, '_').toUpperCase();
  const supportMetrics = supportUpdates
    ? user?.role === 'ascendite'
      ? (() => {
          const summary = getFanSupportSummary(supportUpdates);
          return [
            { label: 'Players Supported', value: summary.playersSupported.toLocaleString() },
            { label: 'Fan Boosts Sent', value: summary.fanBoostsSent.toLocaleString() },
            { label: 'Merit Contributed', value: `+${summary.meritContributed.toLocaleString()}` },
          ];
        })()
      : (() => {
          const summary = getPlayerSupportSummary(supportUpdates);
          return [
            { label: 'Fan Boosts Received', value: summary.fanBoosts.toLocaleString() },
            { label: 'Support Merit', value: `+${summary.supportMerit.toLocaleString()}` },
            { label: 'Unique Supporters', value: summary.uniqueSupporters.toLocaleString() },
          ];
        })()
    : null;

  useEffect(() => {
    if (!communityChannel) return;
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'community-posts') setPosts(readLocal(POSTS_KEY, starterPosts));
      if (event.data?.type === 'community-comments') setComments(readLocal(COMMENTS_KEY, []));
    };
    communityChannel.addEventListener('message', handleMessage);
    return () => communityChannel.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (!user?.id) return;
    const stopPosts = onSnapshot(
      query(collection(db, 'communityPosts'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        const livePosts = snapshot.docs.map((item) => {
          const data = item.data();
          return {
            id: item.id,
            authorId: data.authorId,
            authorName: data.authorName,
            title: data.title,
            body: data.body,
            courtTag: data.courtTag || '',
            createdAt: dateValue(data.createdAt),
          };
        });
        if (livePosts.length) {
          localStorage.setItem(POSTS_KEY, JSON.stringify(livePosts));
          setPosts(livePosts);
        }
      },
      () => setPosts(readLocal(POSTS_KEY, starterPosts)),
    );
    const stopComments = onSnapshot(
      query(collection(db, 'communityComments'), orderBy('createdAt', 'asc')),
      (snapshot) => {
        const liveComments = snapshot.docs.map((item) => {
          const data = item.data();
          return {
            id: item.id,
            postId: data.postId,
            authorId: data.authorId,
            authorName: data.authorName,
            body: data.body,
            createdAt: dateValue(data.createdAt),
          };
        });
        localStorage.setItem(COMMENTS_KEY, JSON.stringify(liveComments));
        setComments(liveComments);
      },
      () => setComments(readLocal(COMMENTS_KEY, [])),
    );
    return () => { stopPosts(); stopComments(); };
  }, [user?.id]);

  useEffect(() => {
    if (!supabase) {
      setVoiceRoomError('Supabase is not configured for live voice rooms.');
      return;
    }

    let active = true;
    let realtimeUnavailable = false;
    let fallbackRefreshTimer: number | undefined;
    const loadVoiceRooms = async () => {
      try {
        const activeRooms = await fetchActiveVoiceRooms();
        if (active) {
          setVoiceRooms(activeRooms);
          if (!realtimeUnavailable) setVoiceRoomError('');
        }
      } catch (loadError) {
        if (active) setVoiceRoomError(errorText(loadError, 'Could not load active voice rooms.'));
      }
    };

    const startFallbackRefresh = (status: string, error?: Error) => {
      realtimeUnavailable = true;
      if (fallbackRefreshTimer === undefined) {
        setVoiceRoomError('Live updates are unavailable; rooms will refresh every minute.');
        fallbackRefreshTimer = window.setInterval(() => {
          void loadVoiceRooms();
        }, 60_000);
      }
      console.error('Active voice room Realtime subscription failed:', error || status);
    };

    void loadVoiceRooms();
    const channel = supabase
      .channel(`community-active-voice-rooms-${user?.id || 'guest'}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'active_voice_rooms' }, () => {
        void loadVoiceRooms();
      })
      .subscribe((status, error) => {
        if (!active) return;
        if (status === 'SUBSCRIBED') {
          realtimeUnavailable = false;
          if (fallbackRefreshTimer !== undefined) {
            window.clearInterval(fallbackRefreshTimer);
            fallbackRefreshTimer = undefined;
          }
          setVoiceRoomError('');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
          startFallbackRefresh(status, error);
        }
      });

    return () => {
      active = false;
      if (fallbackRefreshTimer !== undefined) window.clearInterval(fallbackRefreshTimer);
      void supabase.removeChannel(channel);
    };
  }, [supabase, user?.id]);

  useEffect(() => {
    if (!supabase || voiceRooms.length === 0) {
      setVoicePresence({});
      return;
    }

    let active = true;
    const channels = voiceRooms.map((room) => {
      const channel = supabase.channel(`voice-room-${room.room_name}`, {
        config: { presence: { key: `community-list:${user?.id || 'guest'}` } },
      });
      channel.on('presence', { event: 'sync' }, () => {
        if (!active) return;
        const state = channel.presenceState() as Record<string, VoicePresence[]>;
        setVoicePresence((current) => ({ ...current, [room.room_name]: Object.values(state).flat() }));
      });
      channel.subscribe((status) => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setVoiceRoomError('Live speaker presence is temporarily unavailable.');
        }
      });
      return channel;
    });

    return () => {
      active = false;
      channels.forEach((channel) => { void supabase.removeChannel(channel); });
    };
  }, [supabase, voiceRooms, user?.id]);

  const commentsByPost = useMemo(() => comments.reduce<Record<string, CommunityComment[]>>((grouped, comment) => {
    (grouped[comment.postId] ||= []).push(comment);
    return grouped;
  }, {}), [comments]);

  const feedItems = useMemo<FeedItem[]>(() => {
    const items: FeedItem[] = [
      ...(filter === 'live-voice' ? [] : posts.map((post): FeedItem => ({ kind: 'post', post }))),
      ...(filter === 'posts' ? [] : voiceRooms.map((room): FeedItem => ({ kind: 'voice', room }))),
    ];
    return items.sort((left, right) => {
      const leftDate = left.kind === 'post' ? left.post.createdAt : left.room.created_at;
      const rightDate = right.kind === 'post' ? right.post.createdAt : right.room.created_at;
      return new Date(rightDate).getTime() - new Date(leftDate).getTime();
    });
  }, [filter, posts, voiceRooms]);

  const speakerCount = voiceRooms.reduce((total, room) => {
    const roomPresence = voicePresence[room.room_name] || [];
    return total + roomPresence.filter((participant) => participant.role === 'speaker').length;
  }, 0);

  const publishPost = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.id || !postTitle.trim() || !postBody.trim() || !courtTag.trim()) return;
    setIsSubmitting(true);
    setMessage('Publishing your post…');
    try {
      await postCommunityMessage({
        kind: 'post',
        title: postTitle.trim(),
        body: postBody.trim(),
        courtTag: courtTag.trim(),
      });
      setPostTitle('');
      setPostBody('');
      setMessage('Post published.');
      setIsComposerOpen(false);
    } catch (error) {
      setMessage(errorText(error, 'The post could not be published.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const publishComment = async (postId: string) => {
    const text = replyByPost[postId]?.trim();
    if (!user?.id || !text) return;
    setMessage('Publishing reply…');
    try {
      await postCommunityMessage({ kind: 'comment', postId, body: text });
      setReplyByPost((current) => ({ ...current, [postId]: '' }));
      setMessage('Reply published.');
    } catch (error) {
      setMessage(errorText(error, 'The reply could not be published.'));
    }
  };

  const startVoiceRoom = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.id || !roomTitle.trim() || !roomTopic.trim()) return;
    setIsSubmitting(true);
    setVoiceRoomError('');
    try {
      const result = await createLiveVoiceRoom({
        title: roomTitle.trim(),
        topic: roomTopic.trim(),
        hostName: user.fullName || user.username || 'UBA Player',
        hostAvatarUrl: auth.currentUser?.photoURL,
      });
      setVoiceRooms((current) => [result.room, ...current.filter((room) => room.room_name !== result.room.room_name)]);
      setVoiceSession({ room: result.room, accessToken: result.token, isHost: true });
      setRoomTitle('');
      setIsComposerOpen(false);
    } catch (createError) {
      setVoiceRoomError(errorText(createError, 'Could not start the voice room.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const joinRoom = async (room: ActiveVoiceRoom) => {
    if (joiningRoom) return;
    setJoiningRoom(room.room_name);
    setVoiceRoomError('');
    try {
      const accessToken = await joinLiveVoiceRoom(room.room_name);
      setVoiceSession({ room, accessToken, isHost: room.user_id === user?.id });
    } catch (joinError) {
      setVoiceRoomError(errorText(joinError, 'Could not join this voice room.'));
    } finally {
      setJoiningRoom('');
    }
  };

  const closeRoomSession = () => {
    if (voiceSession?.isHost) {
      setVoiceRooms((current) => current.filter((room) => room.room_name !== voiceSession.room.room_name));
    }
    setVoiceSession(null);
  };

  return (
    <section className="min-h-screen bg-[#070c14] p-3 font-mono text-white sm:p-5">
      <div className="mx-auto max-w-[1450px] space-y-4">
        <header className="flex flex-col gap-3 rounded-2xl border border-cyan-400/20 bg-[#0b131e] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-400/10"><Shield className="h-5 w-5 text-cyan-300" /></div>
            <div>
              <p className="text-sm font-black tracking-[0.18em]">UBA</p>
              <p className="text-[8px] font-black uppercase tracking-[0.22em] text-cyan-400">Community Hub</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-slate-700 bg-[#070c14] px-4 py-2 text-[9px] font-black">{authorName} · LVL 1</span>
            <span className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-[8px] font-black uppercase text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-300" /> {user?.node || 'Centura Parc'}</span>
          </div>
        </header>

        <nav className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-[#0b131e] p-2" aria-label="Community filters">
          <div className="flex flex-1 flex-wrap gap-2">
            {communityFilters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`rounded-full border px-4 py-2 text-[9px] font-black uppercase tracking-wider transition ${filter === id ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,.2)]' : 'border-slate-700 bg-[#070c14] text-slate-400 hover:border-cyan-400/40 hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { setMessage(''); setIsComposerOpen(true); }}
            className="flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-[9px] font-black uppercase tracking-wider text-slate-950 transition hover:bg-cyan-200"
          >
            <Plus className="h-3.5 w-3.5" /> Create
          </button>
        </nav>
        {message && <p role="status" className="px-1 text-[10px] text-cyan-200">{message}</p>}

        <section className="rounded-2xl border border-slate-800 bg-[#0b131e] p-4" aria-label="Active voice rooms">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100">Active Voice Rooms</h2>
              <p className="mt-1 text-[8px] text-slate-500">Join a live conversation from across the network.</p>
            </div>
            <span className="flex shrink-0 items-center gap-1.5 text-[8px] font-black uppercase tracking-wider text-rose-300"><span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" /> {voiceRooms.length} Live</span>
          </div>
          {voiceRooms.length ? (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {voiceRooms.map((room) => {
                const roomParticipants = voicePresence[room.room_name] || [];
                const speakers = roomParticipants.filter((participant) => participant.role === 'speaker');
                const listeners = roomParticipants.filter((participant) => participant.role !== 'speaker').length;
                const avatars = speakers.slice(0, 3);
                return (
                  <button
                    key={room.room_name}
                    type="button"
                    onClick={() => void joinRoom(room)}
                    disabled={Boolean(joiningRoom)}
                    aria-label={`Join ${room.title}`}
                    className="min-w-[220px] max-w-[260px] flex-1 rounded-xl border border-slate-800 bg-[#070c14] p-3 text-left transition hover:border-cyan-400/40 disabled:cursor-wait disabled:opacity-60"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
                      <span className="truncate text-[8px] font-black uppercase tracking-wider text-rose-300">Live voice</span>
                    </div>
                    <h3 className="mt-2 truncate text-xs font-black text-white">{room.title}</h3>
                    <p className="mt-1 truncate text-[8px] text-cyan-300">{room.topic}</p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex -space-x-2" aria-label={`${speakers.length} active speakers`}>
                        {avatars.map((speaker, index) => <SpeakerAvatar key={`${room.room_name}-${speaker.userId || speaker.displayName}-${index}`} participant={speaker} />)}
                        {speakers.length > 3 && <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#070c14] bg-slate-800 text-[8px] font-black text-white">+{speakers.length - 3}</span>}
                      </div>
                      <span className="flex items-center gap-1 text-[8px] text-slate-400"><Users className="h-3 w-3 text-cyan-300" /> {listeners} listening</span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-800 bg-[#070c14] px-4 py-5 text-center text-[9px] text-slate-500">
              No active voice rooms. Use <span className="font-bold text-cyan-300">+ Create</span> to start one.
            </p>
          )}
          {voiceRoomError && <p role="alert" className="mt-2 text-[9px] text-rose-300">{voiceRoomError}</p>}
        </section>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(250px,.65fr)]">
          <main className="min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-3 px-1">
              <h2 className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-300">
                {filter === 'all' ? 'Community Feed' : filter === 'posts' ? 'Discussion Posts' : 'Live Room Announcements'}
              </h2>
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-600">{feedItems.length} updates</span>
            </div>
            {feedItems.length ? feedItems.map((item) => (
              item.kind === 'post' ? (
                <article key={`post-${item.post.id}`} className="rounded-2xl border border-slate-800 bg-[#0b131e] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-wider text-cyan-300">{item.post.authorName}</p>
                      <h3 className="mt-1 text-sm font-black text-white">{item.post.title}</h3>
                    </div>
                    <span className="flex items-center gap-1 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 text-[8px] font-bold uppercase text-cyan-200"><MapPin className="h-3 w-3" /> {item.post.courtTag || 'Community'}</span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-[10px] leading-5 text-slate-300">{item.post.body}</p>
                  <div className="mt-4 space-y-2 border-t border-slate-800 pt-3">
                    {(commentsByPost[item.post.id] || []).map((comment) => (
                      <div key={comment.id} className="rounded-lg bg-[#070c14] px-3 py-2">
                        <span className="text-[8px] font-black text-violet-300">{comment.authorName}</span>
                        <p className="mt-0.5 text-[9px] text-slate-400">{comment.body}</p>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input
                        value={replyByPost[item.post.id] || ''}
                        onChange={(event) => setReplyByPost((current) => ({ ...current, [item.post.id]: event.target.value }))}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' && !event.shiftKey) {
                            event.preventDefault();
                            void publishComment(item.post.id);
                          }
                        }}
                        placeholder="Reply to players…"
                        aria-label={`Reply to ${item.post.title}`}
                        className="min-w-0 flex-1 rounded-lg border border-slate-800 bg-[#070c14] px-3 py-2 text-[9px] outline-none focus:border-cyan-400/50"
                      />
                      <button type="button" onClick={() => void publishComment(item.post.id)} aria-label="Publish reply" className="rounded-lg border border-cyan-400/30 px-3 text-cyan-300 hover:bg-cyan-400/10"><MessageCircle className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                </article>
              ) : (
                <VoiceAnnouncement
                  key={`voice-${item.room.room_name}`}
                  room={item.room}
                  participants={voicePresence[item.room.room_name] || []}
                  joining={joiningRoom === item.room.room_name}
                  onJoin={() => void joinRoom(item.room)}
                />
              )
            )) : (
              <div className="rounded-2xl border border-dashed border-slate-800 bg-[#0b131e] p-8 text-center">
                <MessageCircle className="mx-auto h-6 w-6 text-slate-600" />
                <p className="mt-3 text-[10px] font-black uppercase text-slate-400">Nothing here yet</p>
                <p className="mt-1 text-[9px] text-slate-600">Create a post or start a voice room to get the conversation going.</p>
              </div>
            )}
          </main>

          <aside className="space-y-3">
            <Panel title="Community Pulse">
              <Quick icon={<Users />} label={`${posts.length} Active Discussions`} />
              <Quick icon={<Headphones />} label={`${speakerCount} Live Speakers`} />
              <Quick icon={<MapPin />} label={`Active Court · ${user?.node || 'Centura Parc'}`} />
            </Panel>
            {supportMetrics && onOpenSupport && (
              <Panel title="Support Network">
                <button type="button" onClick={onOpenSupport} className="w-full rounded-xl border border-slate-800 bg-[#070c14] p-3 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.03]">
                  <div className="mb-3 flex items-center gap-2 text-cyan-300"><HeartHandshake className="h-4 w-4" /><span className="text-[9px] font-black uppercase tracking-widest">Open support portal</span></div>
                  {supportMetrics.map((metric) => <SupportMetric key={metric.label} label={metric.label} value={metric.value} />)}
                </button>
              </Panel>
            )}
          </aside>
        </div>
      </div>

      {isComposerOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !isSubmitting) setIsComposerOpen(false);
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="community-composer-title" className="w-full max-w-xl rounded-2xl border border-cyan-400/30 bg-[#0b131e] p-5 text-white shadow-[0_0_35px_rgba(34,211,238,.12)]">
            <header className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-cyan-300">Community Composer</p>
                <h2 id="community-composer-title" className="mt-1 text-lg font-black">Create something for the network</h2>
              </div>
              <button type="button" disabled={isSubmitting} onClick={() => setIsComposerOpen(false)} aria-label="Close composer" className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:text-white disabled:opacity-40"><X className="h-4 w-4" /></button>
            </header>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-800 bg-[#070c14] p-1.5" role="tablist" aria-label="Create mode">
              {([
                ['post', 'Publish a Post'],
                ['voice', 'Start a Live Voice Room'],
              ] as const).map(([mode, label]) => (
                <button key={mode} type="button" role="tab" aria-selected={composerMode === mode} onClick={() => { setComposerMode(mode); setMessage(''); }} className={`rounded-lg px-3 py-2.5 text-[8px] font-black uppercase tracking-wider transition ${composerMode === mode ? 'bg-cyan-300 text-slate-950' : 'text-slate-500 hover:text-white'}`}>
                  {label}
                </button>
              ))}
            </div>

            {composerMode === 'post' ? (
              <form className="mt-4 space-y-3" onSubmit={(event) => void publishPost(event)}>
                <label className="block text-[8px] font-black uppercase tracking-widest text-slate-400">
                  Post title
                  <input value={postTitle} onChange={(event) => setPostTitle(event.target.value)} required maxLength={120} placeholder="What are we talking about?" className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070c14] px-3 py-2.5 text-[10px] normal-case text-white outline-none focus:border-cyan-400/50" />
                </label>
                <label className="block text-[8px] font-black uppercase tracking-widest text-slate-400">
                  Court tag
                  <input value={courtTag} onChange={(event) => setCourtTag(event.target.value)} required maxLength={60} placeholder="Centura Parc" className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070c14] px-3 py-2.5 text-[10px] normal-case text-white outline-none focus:border-cyan-400/50" />
                </label>
                <label className="block text-[8px] font-black uppercase tracking-widest text-slate-400">
                  Post
                  <textarea value={postBody} onChange={(event) => setPostBody(event.target.value)} required maxLength={1500} rows={5} placeholder="Share an update with the community…" className="mt-1.5 w-full resize-y rounded-lg border border-slate-800 bg-[#070c14] px-3 py-2.5 text-[10px] normal-case leading-5 text-white outline-none focus:border-cyan-400/50" />
                </label>
                {message && <p role="status" className="text-[9px] text-cyan-200">{message}</p>}
                <button type="submit" disabled={isSubmitting || !postTitle.trim() || !postBody.trim() || !courtTag.trim()} className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-300 py-3 text-[9px] font-black uppercase text-slate-950 disabled:cursor-wait disabled:opacity-50"><Send className="h-3.5 w-3.5" /> {isSubmitting ? 'Publishing…' : 'Publish Post'}</button>
              </form>
            ) : (
              <form className="mt-4 space-y-3" onSubmit={(event) => void startVoiceRoom(event)}>
                <label className="block text-[8px] font-black uppercase tracking-widest text-slate-400">
                  Room title
                  <input value={roomTitle} onChange={(event) => setRoomTitle(event.target.value)} required maxLength={120} placeholder="Name your live room" className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070c14] px-3 py-2.5 text-[10px] normal-case text-white outline-none focus:border-cyan-400/50" />
                </label>
                <label className="block text-[8px] font-black uppercase tracking-widest text-slate-400">
                  Topic tag
                  <input value={roomTopic} onChange={(event) => setRoomTopic(event.target.value)} required maxLength={60} placeholder="Centura Parc · Pick-up runs" className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070c14] px-3 py-2.5 text-[10px] normal-case text-white outline-none focus:border-cyan-400/50" />
                </label>
                {voiceRoomError && <p role="alert" className="text-[9px] text-rose-300">{voiceRoomError}</p>}
                <button type="submit" disabled={isSubmitting || !roomTitle.trim() || !roomTopic.trim()} className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-300 py-3 text-[9px] font-black uppercase text-slate-950 disabled:cursor-wait disabled:opacity-50"><Radio className="h-3.5 w-3.5" /> {isSubmitting ? 'Starting…' : 'Start Live Voice Room'}</button>
              </form>
            )}
          </section>
        </div>
      )}

      {voiceSession && (
        <CommunityVoiceRoomSession
          room={voiceSession.room}
          accessToken={voiceSession.accessToken}
          isHost={voiceSession.isHost}
          onClose={closeRoomSession}
        />
      )}
    </section>
  );
}

function SpeakerAvatar({ participant }: { participant: VoicePresence }) {
  const initial = participant.displayName?.trim().slice(0, 1).toUpperCase() || 'U';
  return participant.avatarUrl ? (
    <img src={participant.avatarUrl} alt={participant.displayName || 'Active speaker'} className="h-7 w-7 rounded-full border-2 border-[#070c14] object-cover" />
  ) : (
    <span aria-label={participant.displayName || 'Active speaker'} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#070c14] bg-cyan-950 text-[8px] font-black text-cyan-200">{initial}</span>
  );
}

function VoiceAnnouncement({
  room,
  participants,
  joining,
  onJoin,
}: {
  room: ActiveVoiceRoom;
  participants: VoicePresence[];
  joining: boolean;
  onJoin: () => void;
}) {
  const speakers = participants.filter((participant) => participant.role === 'speaker');
  const listeners = participants.filter((participant) => participant.role !== 'speaker').length;
  return (
    <article className="rounded-2xl border border-rose-400/20 bg-[#0b131e] p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-rose-300"><span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" /> Live room announcement</p>
          <h3 className="mt-2 text-sm font-black text-white">{room.title}</h3>
          <p className="mt-1 flex items-center gap-1 text-[9px] text-cyan-200"><MapPin className="h-3 w-3" /> {room.topic}</p>
        </div>
        <div className="flex items-center gap-1 text-[8px] text-slate-400"><Users className="h-3 w-3 text-cyan-300" /> {listeners} listening</div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-800 pt-3">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {speakers.slice(0, 4).map((speaker, index) => (
              <SpeakerAvatar key={`${room.room_name}-${speaker.userId || speaker.displayName}-${index}`} participant={speaker} />
            ))}
          </div>
          <span className="text-[8px] text-slate-500">{speakers.length} speaker{speakers.length === 1 ? '' : 's'}</span>
        </div>
        <button type="button" onClick={onJoin} disabled={joining} className="rounded-lg bg-cyan-300 px-4 py-2 text-[8px] font-black uppercase text-slate-950 hover:bg-cyan-200 disabled:cursor-wait disabled:opacity-60">{joining ? 'Joining…' : 'Join room'}</button>
      </div>
    </article>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-2xl border border-cyan-400/20 bg-[#0b131e] p-3"><h2 className="mb-3 text-[10px] font-black uppercase tracking-[.15em] text-cyan-100">{title}</h2>{children}</section>;
}

function Quick({ icon, label }: { icon: ReactNode; label: string }) {
  return <div className="mb-2 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#070c14] p-3 last:mb-0"><span className="text-cyan-300 [&>svg]:h-4 [&>svg]:w-4">{icon}</span><p className="text-[9px] font-black">{label}</p></div>;
}

function SupportMetric({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between border-t border-slate-800 py-2 first:border-0 first:pt-0 last:pb-0"><span className="text-[8px] font-bold uppercase tracking-wider text-slate-500">{label}</span><span className="text-xs font-black text-white">{value}</span></div>;
}
