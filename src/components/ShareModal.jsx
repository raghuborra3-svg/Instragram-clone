import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import { X, Copy, Search } from 'lucide-react';

const ShareModal = () => {
  const { shareModalPost, setShareModalPost, users, showToast } = useApp();
  const [sentMap, setSentMap] = useState({});
  const [searchFilter, setSearchFilter] = useState('');

  if (!shareModalPost) return null;

  const handleSendToFriend = (userId, userName) => {
    setSentMap((prev) => ({ ...prev, [userId]: true }));
    showToast(`Post shared with ${userName}! 🚀`);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + '/#post-' + shareModalPost.id);
    }
    showToast('Post shared successfully! Link copied 📋');
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      u.username.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-neutral-200 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-neutral-900">Share Post</h3>
          <button
            onClick={() => setShareModalPost(null)}
            className="text-neutral-400 hover:text-neutral-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Friend Input */}
        <div className="p-3 border-b border-neutral-100">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3" />
            <input
              type="text"
              placeholder="Search friends..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full bg-neutral-100 text-xs pl-8 pr-3 py-1.5 rounded-lg focus:bg-white focus:outline-none border border-transparent focus:border-neutral-300"
            />
          </div>
        </div>

        {/* Friends List */}
        <div className="p-3 overflow-y-auto custom-scrollbar divide-y divide-neutral-50 max-h-64 space-y-1">
          {filtered.map((user) => (
            <div
              key={user.id}
              className="py-2 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Avatar name={user.name} size="sm" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-neutral-900 truncate">
                    {user.name}
                  </div>
                  <div className="text-[11px] text-neutral-500 truncate">
                    @{user.username}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleSendToFriend(user.id, user.name)}
                className={`text-xs font-bold px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  sentMap[user.id]
                    ? 'bg-neutral-100 text-neutral-500'
                    : 'bg-sky-500 hover:bg-sky-600 text-white shadow-xs'
                }`}
              >
                {sentMap[user.id] ? 'Sent' : 'Send'}
              </button>
            </div>
          ))}
        </div>

        {/* Copy Link Option */}
        <div className="p-3.5 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between">
          <div className="text-xs text-neutral-600 truncate flex-1 mr-2">
            Share via direct link
          </div>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 text-xs font-bold bg-neutral-900 text-white px-3.5 py-1.5 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
          >
            <Copy className="w-3.5 h-3.5" /> Copy Link
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
