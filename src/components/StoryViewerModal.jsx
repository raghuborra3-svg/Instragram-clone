import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import { X, ChevronLeft, ChevronRight, Heart, Send, Pause, Play } from 'lucide-react';

const StoryViewerModal = () => {
  const {
    stories,
    activeStoryIndex,
    closeStory,
    nextStory,
    prevStory,
    showToast
  } = useApp();

  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const progressIntervalRef = useRef(null);

  const activeStory = activeStoryIndex !== null ? stories[activeStoryIndex] : null;

  useEffect(() => {
    setProgress(0);
    setIsLiked(false);
    setReplyText('');
  }, [activeStoryIndex]);

  useEffect(() => {
    if (activeStoryIndex === null) return;

    if (isPaused) {
      clearInterval(progressIntervalRef.current);
      return;
    }

    const duration = 5000; // 5 seconds
    const intervalTime = 50;
    const increment = (intervalTime / duration) * 100;

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressIntervalRef.current);
          nextStory();
          return 0;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(progressIntervalRef.current);
  }, [activeStoryIndex, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeStoryIndex === null) return;
      if (e.key === 'Escape') closeStory();
      if (e.key === 'ArrowRight') nextStory();
      if (e.key === 'ArrowLeft') prevStory();
      if (e.key === ' ') setIsPaused((p) => !p);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStoryIndex]);

  if (!activeStory) return null;

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    showToast(`Replied to ${activeStory.user}'s story: "${replyText}"`);
    setReplyText('');
  };

  const handleQuickLike = () => {
    setIsLiked(!isLiked);
    if (!isLiked) {
      showToast(`Liked ${activeStory.user}'s story! ❤️`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/95 flex items-center justify-center backdrop-blur-sm select-none">
      {/* Close button */}
      <button
        onClick={closeStory}
        className="absolute top-4 right-4 z-50 text-white/80 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/60 transition-all cursor-pointer"
        title="Close (Esc)"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Story Button */}
      {activeStoryIndex > 0 && (
        <button
          onClick={prevStory}
          className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-40 text-white/80 hover:text-white p-3 rounded-full bg-neutral-800/80 hover:bg-neutral-700/80 transition-all cursor-pointer shadow-lg"
          title="Previous Story"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Main Story Container */}
      <div
        className="relative w-full max-w-sm sm:max-w-md h-[88vh] max-h-[750px] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between"
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Story Background */}
        <img
          src={activeStory.storyImage}
          alt={activeStory.caption}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10 pointer-events-none" />

        {/* Top: Progress bars and User info */}
        <div className="relative z-20 p-4">
          <div className="flex items-center gap-1.5 mb-3">
            {stories.map((s, idx) => (
              <div
                key={s.id}
                className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white transition-all duration-75 ease-linear rounded-full"
                  style={{
                    width:
                      idx === activeStoryIndex
                        ? `${progress}%`
                        : idx < activeStoryIndex
                        ? '100%'
                        : '0%'
                  }}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Avatar name={activeStory.user} size="md" />
              <div>
                <span className="text-white text-sm font-semibold tracking-wide drop-shadow-sm">
                  {activeStory.user}
                </span>
                <span className="text-white/70 text-xs ml-2">
                  {activeStory.timestamp}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="text-white/70 hover:text-white p-1 cursor-pointer"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Click Zones */}
        <div className="absolute inset-0 z-15 flex">
          <div
            className="w-1/3 h-3/4 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              prevStory();
            }}
          />
          <div className="w-1/3 h-3/4" />
          <div
            className="w-1/3 h-3/4 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              nextStory();
            }}
          />
        </div>

        {/* Bottom Section */}
        <div className="relative z-20 p-4 space-y-3">
          {activeStory.caption && (
            <p className="text-white text-sm drop-shadow-md font-medium px-1">
              {activeStory.caption}
            </p>
          )}

          <div className="flex items-center gap-2 pt-1">
            <form
              onSubmit={handleSendReply}
              className="flex-1 flex items-center bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full px-3.5 py-2 border border-white/20 transition-colors"
            >
              <input
                type="text"
                placeholder={`Reply to ${activeStory.user}...`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full bg-transparent text-white text-xs placeholder:text-white/70 focus:outline-none"
              />
              {replyText.trim() && (
                <button
                  type="submit"
                  className="text-white hover:text-pink-400 font-semibold text-xs ml-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <button
              onClick={handleQuickLike}
              className={`p-2.5 rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer ${
                isLiked
                  ? 'bg-pink-600 text-white scale-110'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              title="Like Story"
            >
              <Heart
                className={`w-5 h-5 ${
                  isLiked ? 'fill-current stroke-pink-600' : 'stroke-white'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Next Story Button */}
      {activeStoryIndex < stories.length - 1 && (
        <button
          onClick={nextStory}
          className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-40 text-white/80 hover:text-white p-3 rounded-full bg-neutral-800/80 hover:bg-neutral-700/80 transition-all cursor-pointer shadow-lg"
          title="Next Story"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default StoryViewerModal;
