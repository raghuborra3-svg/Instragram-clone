import React from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';

const Sidebar = () => {
  const { currentUser, users, handleToggleFollow, setActivePage, showToast } = useApp();

  return (
    <aside className="hidden lg:block w-80 shrink-0 sticky top-6 self-start space-y-5">
      {/* Current User Card */}
      <div className="flex items-center justify-between">
        <div
          onClick={() => setActivePage('profile')}
          className="flex items-center gap-3.5 cursor-pointer group"
        >
          <Avatar name={currentUser.name} size="lg" className="group-hover:opacity-90" />
          <div>
            <div className="text-sm font-bold text-neutral-900 leading-snug hover:underline">
              {currentUser.username}
            </div>
            <div className="text-xs text-neutral-500 font-medium">{currentUser.name}</div>
          </div>
        </div>

        <button
          onClick={() => {
            setActivePage('profile');
            showToast('Switched to your profile!');
          }}
          className="text-xs font-bold text-sky-500 hover:text-sky-700 cursor-pointer"
        >
          Switch
        </button>
      </div>

      {/* Suggested for you */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs font-bold text-neutral-500 tracking-wide">
          Suggested for you
        </span>
        <button
          onClick={() => setActivePage('explore')}
          className="text-xs font-bold text-neutral-800 hover:text-neutral-500 cursor-pointer"
        >
          See All
        </button>
      </div>

      {/* Suggested Users */}
      <div className="space-y-3">
        {users.slice(0, 5).map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar name={user.name} size="sm" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-neutral-900 truncate hover:underline cursor-pointer">
                  {user.username}
                </div>
                <div className="text-[11px] text-neutral-400 truncate">
                  Suggested for you
                </div>
              </div>
            </div>

            <button
              onClick={() => handleToggleFollow(user.id)}
              className={`text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                user.isFollowing
                  ? 'text-neutral-400 hover:text-neutral-600'
                  : 'text-sky-500 hover:text-sky-700'
              }`}
            >
              {user.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        ))}
      </div>

      {/* Footer Links & SocialConnect Copyright */}
      <footer className="text-[11px] text-neutral-400 space-y-3 pt-4 border-t border-neutral-100">
        <div className="flex flex-wrap gap-x-2 gap-y-1">
          <a href="#" className="hover:underline">About</a> •
          <a href="#" className="hover:underline">Help</a> •
          <a href="#" className="hover:underline">Press</a> •
          <a href="#" className="hover:underline">API</a> •
          <a href="#" className="hover:underline">Jobs</a> •
          <a href="#" className="hover:underline">Privacy</a> •
          <a href="#" className="hover:underline">Terms</a>
        </div>
        <div className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
          © 2026 SOCIALCONNECT FROM META INSPIRATION
        </div>
      </footer>
    </aside>
  );
};

export default Sidebar;
