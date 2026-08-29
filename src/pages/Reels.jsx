import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from '../components/Avatar';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Music,
  Volume2,
  VolumeX
} from 'lucide-react';

const Reels = () => {
  const { reels, handleToggleReelLike, setShareModalPost, showToast } = useApp();
  const [isMuted, setIsMuted] = useState(false);
  const [savedReels, setSavedReels] = useState({});

  const handleToggleSaveReel = (reelId) => {
    setSavedReels((prev) => {
      const next = !prev[reelId];
      showToast(next ? 'Reel saved to bookmarks 🔖' : 'Removed from bookmarks');
      return { ...prev, [reelId]: next };
    });
  };

  return (
    <div className="max-w-md mx-auto px-2 py-4 pb-24 md:pb-8 flex flex-col items-center gap-6">
      {reels.map((reel) => (
        <div
          key={reel.id}
          className="relative w-full max-w-sm h-[78vh] max-h-[640px] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between select-none"
        >
          {/* Background Image / Video Mock */}
          <img
            src={reel.videoUrl}
            alt={reel.caption}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-10 pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-20 p-4 flex items-center justify-between text-white">
            <span className="font-bold text-lg tracking-wider">Reels</span>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-full bg-black/40 hover:bg-black/60 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>

          {/* Bottom & Side Overlay */}
          <div className="relative z-20 p-4 flex items-end justify-between gap-4">
            
            {/* Creator Info & Caption */}
            <div className="space-y-2.5 max-w-[78%] text-white">
              <div className="flex items-center gap-2.5">
                <Avatar name={reel.user.name} size="sm" />
                <div>
                  <span className="text-sm font-bold block">{reel.user.username}</span>
                  <span className="text-[11px] text-white/80">{reel.user.name}</span>
                </div>
                <button className="text-xs font-semibold px-2.5 py-1 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-lg ml-1 border border-white/20 cursor-pointer">
                  Follow
                </button>
              </div>

              <p className="text-xs sm:text-sm text-white/95 leading-snug drop-shadow-sm font-medium">
                {reel.caption}
              </p>

              <div className="flex items-center gap-2 text-xs text-white/80 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full w-fit">
                <Music className="w-3.5 h-3.5 animate-spin" />
                <span className="truncate max-w-[200px]">{reel.audio}</span>
              </div>
            </div>

            {/* Right Action Column */}
            <div className="flex flex-col items-center gap-4 text-white pb-1">
              <button
                onClick={() => handleToggleReelLike(reel.id)}
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <div className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors">
                  <Heart
                    className={`w-6 h-6 transition-all ${
                      reel.isLiked
                        ? 'fill-red-500 stroke-red-500 text-red-500 scale-110'
                        : 'stroke-white group-hover:scale-110'
                    }`}
                  />
                </div>
                <span className="text-xs font-bold">{reel.likes.toLocaleString()}</span>
              </button>

              <button
                onClick={() => showToast('Opening comments...')}
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <div className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors">
                  <MessageCircle className="w-6 h-6 stroke-white group-hover:scale-110" />
                </div>
                <span className="text-xs font-bold">{reel.comments}</span>
              </button>

              <button
                onClick={() =>
                  setShareModalPost({
                    id: reel.id,
                    image: reel.videoUrl,
                    caption: reel.caption,
                    user: reel.user
                  })
                }
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <div className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors">
                  <Send className="w-6 h-6 stroke-white group-hover:scale-110" />
                </div>
                <span className="text-xs font-bold">{reel.shares}</span>
              </button>

              <button
                onClick={() => handleToggleSaveReel(reel.id)}
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <div className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors">
                  <Bookmark
                    className={`w-6 h-6 transition-colors ${
                      savedReels[reel.id]
                        ? 'fill-white stroke-white'
                        : 'stroke-white group-hover:scale-110'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Reels;
