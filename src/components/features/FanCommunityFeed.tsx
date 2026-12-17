import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { StreamVoiceController } from './StreamVoiceController';
import { recordFanObjectiveProgress } from '@/lib/fanPoints';
import { 
  MessageSquare, 
  Mic,
  Share2,
  Heart, 
  Send,
  Bell,
  Sparkles
} from 'lucide-react';

export const FanCommunityFeed: React.FC = () => {
  const { user } = useAuth();
  // Main Sub-Tab State
  const [activeSubTab, setActiveSubTab] = useState<'feed' | 'voice'>('feed');
  // Sample Community Feed Posts
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'CourtVision',
      handle: '@CourtVision',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      time: '12m ago',
      content: 'That 5v5 run at Centura Court 1 was unreal tonight! AlexChen was cooking from deep 🔥🏀',
      likes: 42,
      comments: 8,
      isLiked: false,
    },
    {
      id: 2,
      author: 'HoopMaster99',
      handle: '@HoopMaster',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      time: '45m ago',
      content: 'Who is jumping into the Squad Voice Room before the 8 PM pickup runs start?',
      likes: 19,
      comments: 3,
      isLiked: true,
    },
  ]);
  const [newPostText, setNewPostText] = useState('');
  const [objectiveMessage, setObjectiveMessage] = useState('');
  const fanName = user?.username || user?.fullName || 'You';
  const fanHandle = `@${fanName.replace(/^@/, '').replace(/\s+/g, '')}`;

  // Handle New Post Submission
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    setPosts([
      {
        id: Date.now(),
        author: fanName,
        handle: fanHandle,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        time: 'Just now',
        content: newPostText.trim(),
        likes: 0,
        comments: 0,
        isLiked: false,
      },
      ...posts,
    ]);
    setObjectiveMessage('');
    if (user?.id) {
      void recordFanObjectiveProgress(user.id, 'communityPosts', 'weekly').catch((progressError: unknown) => {
        console.error('Could not update weekly community objective:', progressError);
        setObjectiveMessage('Post published, but objective progress could not be saved.');
      });
    }
    setNewPostText('');
  };

  return (
    <div className="w-full min-h-screen bg-[#030712] text-white font-mono p-4 md:p-6 space-y-6">
      
      {/* HEADER BAR */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
        <div>
          <span className="text-[10px] text-cyan-400 uppercase tracking-widest block font-bold">
            UBA Network
          </span>
          <h1 className="text-xl md:text-2xl font-black uppercase tracking-wider text-white">
            Fan Community Hub
          </h1>
        </div>

        <button className="p-2.5 bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 text-cyan-400 rounded-xl relative transition">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping"></span>
        </button>
      </div>

      {/* SUB-TAB NAVIGATION BAR */}
      <div className="flex items-center gap-2 border-b border-neutral-800 pb-1">
        <button
          onClick={() => setActiveSubTab('feed')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
            activeSubTab === 'feed'
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
              : 'text-neutral-400 hover:text-white border border-transparent hover:bg-neutral-900'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Activity Feed</span>
        </button>

        <button
          onClick={() => setActiveSubTab('voice')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${
            activeSubTab === 'voice'
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
              : 'text-neutral-400 hover:text-white border border-transparent hover:bg-neutral-900'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>Voice Rooms</span>
          <span className="bg-cyan-400 text-black text-[10px] px-2 py-0.5 rounded-full font-black ml-1">
            3
          </span>
        </button>
      </div>

      {/* ==================== SUB-TAB 1: ACTIVITY FEED ==================== */}
      {activeSubTab === 'feed' && (
        <div className="space-y-6 max-w-3xl">
          
          {/* CREATE POST INPUT BOX */}
          <form onSubmit={handleCreatePost} className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Share thoughts or highlights with the league</span>
            </div>
            <textarea
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder="What's happening on the court tonight?"
              rows={3}
              className="w-full bg-neutral-950 border border-neutral-800 focus:border-cyan-500/50 focus:outline-none rounded-xl p-3 text-xs text-white placeholder-neutral-600 resize-none font-mono"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!newPostText.trim()}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                  newPostText.trim()
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-black shadow-lg shadow-cyan-400/20'
                    : 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post</span>
              </button>
            </div>
            {objectiveMessage && <p role="status" className="text-[10px] text-amber-300">{objectiveMessage}</p>}
          </form>

          {/* POSTS FEED LIST */}
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-neutral-900/80 border border-neutral-800 hover:border-neutral-700 rounded-2xl p-4 space-y-3 transition shadow-lg"
              >
                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-8 h-8 rounded-full object-cover border border-cyan-500/40"
                    />
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">{post.author}</p>
                      <p className="text-[10px] text-neutral-500">{post.handle}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-neutral-500">{post.time}</span>
                </div>

                {/* Content */}
                <p className="text-xs text-neutral-200 leading-relaxed">{post.content}</p>

                {/* Interactions */}
                <div className="flex items-center gap-4 pt-2 border-t border-neutral-800/80 text-xs">
                  <button className="flex items-center gap-1.5 text-neutral-400 hover:text-rose-400 transition">
                    <Heart className="w-4 h-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-neutral-400 hover:text-cyan-400 transition">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition ml-auto">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ==================== SUB-TAB 2: VOICE ROOMS ==================== */}
      {activeSubTab === 'voice' && (
        <div className="max-w-4xl space-y-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Live Voice Channels</h3>
            <p className="text-xs text-neutral-400">Join real-time voice hangouts powered by LiveKit.</p>
          </div>
          <StreamVoiceController />
        </div>
      )}

    </div>
  );
};