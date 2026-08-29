import React from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import { Home, Compass, Film, MessageCircle, PlusSquare } from 'lucide-react';

const BottomNav = () => {
  const { activePage, setActivePage, setIsCreatePostOpen, currentUser } = useApp();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-200 py-2.5 px-6 flex items-center justify-between backdrop-blur-md bg-white/95">
      {/* Home */}
      <button
        onClick={() => setActivePage('home')}
        className={`p-1 flex flex-col items-center cursor-pointer transition-colors ${
          activePage === 'home' ? 'text-neutral-900' : 'text-neutral-500'
        }`}
        title="Home"
      >
        <Home className={`w-6 h-6 ${activePage === 'home' ? 'stroke-[2.8]' : 'stroke-2'}`} />
      </button>

      {/* Explore */}
      <button
        onClick={() => setActivePage('explore')}
        className={`p-1 flex flex-col items-center cursor-pointer transition-colors ${
          activePage === 'explore' ? 'text-neutral-900' : 'text-neutral-500'
        }`}
        title="Explore"
      >
        <Compass className={`w-6 h-6 ${activePage === 'explore' ? 'stroke-[2.8]' : 'stroke-2'}`} />
      </button>

      {/* Create */}
      <button
        onClick={() => setIsCreatePostOpen(true)}
        className="p-1 flex flex-col items-center cursor-pointer text-neutral-800 hover:text-pink-600 transition-colors"
        title="Create"
      >
        <PlusSquare className="w-6 h-6 stroke-2" />
      </button>

      {/* Reels */}
      <button
        onClick={() => setActivePage('reels')}
        className={`p-1 flex flex-col items-center cursor-pointer transition-colors ${
          activePage === 'reels' ? 'text-neutral-900' : 'text-neutral-500'
        }`}
        title="Reels"
      >
        <Film className={`w-6 h-6 ${activePage === 'reels' ? 'stroke-[2.8]' : 'stroke-2'}`} />
      </button>

      {/* Profile */}
      <button
        onClick={() => setActivePage('profile')}
        className={`p-0.5 rounded-full cursor-pointer transition-all ${
          activePage === 'profile'
            ? 'ring-2 ring-neutral-900 ring-offset-1'
            : 'opacity-80 hover:opacity-100'
        }`}
        title="Profile"
      >
        <Avatar name={currentUser.name} size="xs" />
      </button>
    </nav>
  );
};

export default BottomNav;
