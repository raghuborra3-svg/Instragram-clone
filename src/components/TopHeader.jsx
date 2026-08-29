import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, MessageCircle } from 'lucide-react';

const TopHeader = () => {
  const { setActivePage, showToast } = useApp();

  return (
    <header className="md:hidden sticky top-0 z-30 bg-white border-b border-neutral-200 px-4 h-14 flex items-center justify-between">
      {/* Brand Logo */}
      <button
        onClick={() => setActivePage('home')}
        className="font-logo text-2xl text-neutral-900 tracking-tight select-none cursor-pointer"
      >
        SocialConnect
      </button>

      {/* Action Icons */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => showToast('No new notifications')}
          className="p-1.5 text-neutral-800 hover:text-neutral-500 cursor-pointer"
          title="Notifications"
        >
          <Heart className="w-6 h-6 stroke-2" />
        </button>

        <button
          onClick={() => setActivePage('messages')}
          className="relative p-1.5 text-neutral-800 hover:text-neutral-500 cursor-pointer"
          title="Messages"
        >
          <MessageCircle className="w-6 h-6 stroke-2" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full ring-2 ring-white" />
        </button>
      </div>
    </header>
  );
};

export default TopHeader;
