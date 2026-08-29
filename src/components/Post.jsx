import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  Smile
} from 'lucide-react';

const Post = ({ post }) => {
  const {
    handleToggleLike,
    handleAddComment,
    handleToggleSave,
    setShareModalPost,
    showToast
  } = useApp();

  const [commentInput, setCommentInput] = useState('');
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const commentInputRef = useRef(null);

  const quickEmojis = ['❤️', '🔥', '😍', '👏', '☕', '🙌'];

  // Double-tap/double-click to like
  const handleDoubleTap = () => {
    if (!post.isLiked) {
      handleToggleLike(post.id);
    }
    setShowHeartBurst(true);
    setTimeout(() => {
      setShowHeartBurst(false);
    }, 900);
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    handleAddComment(post.id, commentInput);
    setCommentInput('');
  };

  const handleAddEmoji = (emoji) => {
    setCommentInput((prev) => prev + emoji);
    if (commentInputRef.current) {
      commentInputRef.current.focus();
    }
  };

  const handleCommentIconClick = () => {
    if (commentInputRef.current) {
      commentInputRef.current.focus();
    }
  };

  return (
    <article className="bg-white border border-neutral-200 rounded-xl mb-4 sm:mb-6 shadow-xs overflow-hidden transition-all">
      {/* 1. Post Header (No location, clean initials avatar) */}
      <div className="flex items-center justify-between px-3.5 py-3 border-b border-neutral-100">
        <div className="flex items-center gap-3">
          {/* Avatar with subtle ring */}
          <div className="p-0.5 rounded-full story-ring-gradient">
            <div className="bg-white p-[1.5px] rounded-full">
              <Avatar name={post.user.name} size="sm" />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs sm:text-sm font-bold text-neutral-900 hover:underline cursor-pointer">
              {post.user.username}
            </span>
            <span className="text-xs text-neutral-400">•</span>
            <span className="text-xs text-neutral-500 font-normal">
              {post.timestamp ? post.timestamp.toLowerCase() : '1h'}
            </span>
          </div>
        </div>

        {/* 3-dots more menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
            title="Options"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-1 w-44 bg-white rounded-xl shadow-xl border border-neutral-200 py-1.5 z-30 animate-in fade-in duration-150">
              <button
                onClick={() => {
                  setShareModalPost(post);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 text-xs text-neutral-700 hover:bg-neutral-50 cursor-pointer"
              >
                Share to...
              </button>
              <button
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                  }
                  showToast('Link copied to clipboard! 📋');
                  setShowMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 text-xs text-neutral-700 hover:bg-neutral-50 cursor-pointer"
              >
                Copy link
              </button>
              <button
                onClick={() => {
                  handleToggleSave(post.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 text-xs text-neutral-700 hover:bg-neutral-50 cursor-pointer"
              >
                {post.isSaved ? 'Unsave post' : 'Save post'}
              </button>
              <button
                onClick={() => setShowMenu(false)}
                className="w-full text-left px-3.5 py-2 text-xs text-red-600 hover:bg-red-50 cursor-pointer border-t border-neutral-100 mt-1"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Media Image (Double click to like) */}
      <div
        onDoubleClick={handleDoubleTap}
        className="relative aspect-square bg-neutral-950 flex items-center justify-center overflow-hidden cursor-pointer select-none"
      >
        <img
          src={post.image}
          alt={post.caption}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.01]"
          loading="lazy"
        />

        {/* Double-tap heart burst */}
        {showHeartBurst && (
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <Heart className="w-28 h-28 text-white fill-white drop-shadow-2xl animate-heart-burst" />
          </div>
        )}
      </div>

      {/* 3. Action Row */}
      <div className="p-3.5 pb-2">
        <div className="flex items-center justify-between mb-2.5">
          {/* Like, Comment, Share */}
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => handleToggleLike(post.id)}
              className="group p-1 -m-1 focus:outline-none cursor-pointer transition-transform active:scale-125"
              title={post.isLiked ? 'Unlike' : 'Like'}
            >
              <Heart
                className={`w-6 h-6 transition-all duration-200 ${
                  post.isLiked
                    ? 'fill-red-500 stroke-red-500 text-red-500 scale-110'
                    : 'stroke-neutral-800 hover:stroke-neutral-500 group-hover:scale-110'
                }`}
              />
            </button>

            <button
              onClick={handleCommentIconClick}
              className="p-1 -m-1 text-neutral-800 hover:text-neutral-500 transition-transform hover:scale-110 focus:outline-none cursor-pointer"
              title="Comment"
            >
              <MessageCircle className="w-6 h-6 stroke-2" />
            </button>

            <button
              onClick={() => setShareModalPost(post)}
              className="p-1 -m-1 text-neutral-800 hover:text-neutral-500 transition-transform hover:scale-110 focus:outline-none cursor-pointer"
              title="Share"
            >
              <Send className="w-6 h-6 stroke-2" />
            </button>
          </div>

          {/* Bookmark */}
          <button
            onClick={() => handleToggleSave(post.id)}
            className="p-1 -m-1 focus:outline-none cursor-pointer transition-transform active:scale-125"
            title={post.isSaved ? 'Remove from Saved' : 'Save'}
          >
            <Bookmark
              className={`w-6 h-6 transition-all duration-200 ${
                post.isSaved
                  ? 'fill-neutral-900 stroke-neutral-900 text-neutral-900'
                  : 'stroke-neutral-800 hover:stroke-neutral-500'
              }`}
            />
          </button>
        </div>

        {/* 4. Like Count */}
        <div className="text-xs sm:text-sm font-bold text-neutral-900 mb-1.5">
          {post.likes.toLocaleString()} {post.likes === 1 ? 'like' : 'likes'}
        </div>

        {/* 5. Caption */}
        <div className="text-xs sm:text-sm text-neutral-800 leading-relaxed mb-1.5">
          <span className="font-bold text-neutral-900 mr-2 cursor-pointer hover:underline">
            {post.user.username}
          </span>
          <span>{post.caption}</span>
        </div>

        {/* 6. Comments */}
        {post.comments && post.comments.length > 0 && (
          <div className="space-y-1 mt-1 mb-2">
            {post.comments.length > 2 && (
              <button
                onClick={() => setShowAllComments(!showAllComments)}
                className="text-xs text-neutral-500 hover:text-neutral-800 font-medium cursor-pointer block mb-1"
              >
                {showAllComments
                  ? 'Hide older comments'
                  : `View all ${post.comments.length} comments`}
              </button>
            )}

            {(showAllComments ? post.comments : post.comments.slice(-2)).map((c) => (
              <div key={c.id} className="text-xs text-neutral-800 flex items-start gap-1.5">
                <span className="font-bold text-neutral-900 shrink-0">{c.user}</span>
                <span className="text-neutral-700 flex-1">{c.text}</span>
                {c.timestamp && (
                  <span className="text-[10px] text-neutral-400 shrink-0">
                    {c.timestamp}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 7. Timestamp */}
        <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold mb-3">
          {post.timestamp}
        </div>

        {/* Quick Emoji Reaction Bar */}
        <div className="flex items-center gap-2 pb-2 overflow-x-auto no-scrollbar border-b border-neutral-100">
          <span className="text-[11px] text-neutral-400 flex items-center gap-1 shrink-0">
            <Smile className="w-3.5 h-3.5" /> Quick react:
          </span>
          {quickEmojis.map((emoji, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleAddEmoji(emoji)}
              className="text-sm hover:scale-125 transition-transform cursor-pointer p-0.5"
            >
              {emoji}
            </button>
          ))}
        </div>

        {/* 8. Add Comment Form */}
        <form onSubmit={handleSubmitComment} className="flex items-center gap-2 pt-2.5">
          <input
            ref={commentInputRef}
            type="text"
            placeholder="Add a comment..."
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 bg-transparent focus:outline-none"
          />
          {commentInput.trim().length > 0 && (
            <button
              type="submit"
              className="text-xs sm:text-sm font-bold text-sky-500 hover:text-sky-700 transition-colors cursor-pointer shrink-0"
            >
              Post
            </button>
          )}
        </form>
      </div>
    </article>
  );
};

export default Post;
