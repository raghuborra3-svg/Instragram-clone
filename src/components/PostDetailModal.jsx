import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import {
  X,
  Heart,
  MessageCircle,
  Send,
  Bookmark
} from 'lucide-react';

const PostDetailModal = () => {
  const {
    selectedPostForDetail,
    setSelectedPostForDetail,
    handleToggleLike,
    handleAddComment,
    handleToggleSave,
    setShareModalPost,
    currentUser
  } = useApp();

  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPostForDetail(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!selectedPostForDetail) return null;

  const post = selectedPostForDetail;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    handleAddComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-6 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Close Button */}
      <button
        onClick={() => setSelectedPostForDetail(null)}
        className="absolute top-4 right-4 text-white hover:text-neutral-300 p-2 rounded-full bg-black/50 cursor-pointer z-50"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Modal Card */}
      <div className="bg-white rounded-2xl max-w-4xl w-full h-[90vh] max-h-[640px] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-neutral-200">
        
        {/* Left Side: Photo */}
        <div className="md:w-3/5 bg-neutral-950 flex items-center justify-center overflow-hidden h-64 md:h-full">
          <img
            src={post.image}
            alt={post.caption}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side: Comments & Panel */}
        <div className="md:w-2/5 flex flex-col h-full bg-white">
          {/* Header */}
          <div className="p-3.5 border-b border-neutral-100 flex items-center gap-3 shrink-0">
            <Avatar name={post.user?.name || currentUser.name} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-neutral-900 truncate">
                {post.user?.username || currentUser.username}
              </div>
            </div>
          </div>

          {/* Comments and Caption Scroll Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3.5 space-y-3 text-xs">
            {/* Caption */}
            {post.caption && (
              <div className="flex items-start gap-2.5 pb-2 border-b border-neutral-50">
                <Avatar name={post.user?.name || currentUser.name} size="xs" />
                <div>
                  <span className="font-bold text-neutral-900 mr-1.5">
                    {post.user?.username || currentUser.username}
                  </span>
                  <span className="text-neutral-800 leading-relaxed">{post.caption}</span>
                  <div className="text-[10px] text-neutral-400 mt-1">
                    {post.timestamp || 'RECENT'}
                  </div>
                </div>
              </div>
            )}

            {/* Comments List */}
            {post.comments && post.comments.length > 0 ? (
              post.comments.map((c) => (
                <div key={c.id} className="flex items-start gap-2.5">
                  <Avatar name={c.user} size="xs" />
                  <div className="flex-1">
                    <span className="font-bold text-neutral-900 mr-1.5">{c.user}</span>
                    <span className="text-neutral-700 leading-relaxed">{c.text}</span>
                    <div className="text-[10px] text-neutral-400 mt-0.5">
                      {c.timestamp || 'Just now'}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-neutral-400">
                No comments yet. Start the conversation!
              </div>
            )}
          </div>

          {/* Action Row & Likes */}
          <div className="p-3 border-t border-neutral-100 shrink-0 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleToggleLike(post.id)}
                  className="cursor-pointer"
                >
                  <Heart
                    className={`w-6 h-6 transition-colors ${
                      post.isLiked
                        ? 'fill-red-500 stroke-red-500 text-red-500'
                        : 'stroke-neutral-800 hover:stroke-neutral-500'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setShareModalPost(post)}
                  className="text-neutral-800 hover:text-neutral-500 cursor-pointer"
                >
                  <Send className="w-6 h-6 stroke-2" />
                </button>
              </div>

              <button
                onClick={() => handleToggleSave(post.id)}
                className="cursor-pointer"
              >
                <Bookmark
                  className={`w-6 h-6 ${
                    post.isSaved
                      ? 'fill-neutral-900 stroke-neutral-900'
                      : 'stroke-neutral-800 hover:stroke-neutral-500'
                  }`}
                />
              </button>
            </div>

            <div className="text-xs font-bold text-neutral-900">
              {post.likes} {post.likes === 1 ? 'like' : 'likes'}
            </div>
          </div>

          {/* Add Comment Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-neutral-100 flex items-center gap-2 shrink-0 bg-neutral-50"
          >
            <input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 bg-transparent text-xs text-neutral-800 focus:outline-none placeholder:text-neutral-400"
            />
            {commentText.trim() && (
              <button
                type="submit"
                className="text-xs font-bold text-sky-500 hover:text-sky-700 cursor-pointer"
              >
                Post
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostDetailModal;
