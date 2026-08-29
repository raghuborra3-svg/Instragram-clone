import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import {
  Home,
  Search,
  Compass,
  Film,
  MessageCircle,
  Heart,
  PlusSquare,
  Menu,
  Bookmark,
  Settings,
  X
} from 'lucide-react';

const LeftSidebar = () => {
  const {
    activePage,
    setActivePage,
    currentUser,
    setIsCreatePostOpen,
    searchQuery,
    setSearchQuery,
    filteredUsers,
    handleToggleFollow,
    showToast
  } = useApp();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const searchDrawerRef = useRef(null);
  const notifDrawerRef = useRef(null);
  const moreMenuRef = useRef(null);

  // Close drawers when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchDrawerRef.current && !searchDrawerRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
      if (notifDrawerRef.current && !notifDrawerRef.current.contains(e.target)) {
        setIsNotificationsOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      action: () => {
        setActivePage('home');
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    },
    {
      id: 'search',
      label: 'Search',
      icon: Search,
      action: () => {
        setIsSearchOpen(!isSearchOpen);
        setIsNotificationsOpen(false);
      }
    },
    {
      id: 'explore',
      label: 'Explore',
      icon: Compass,
      action: () => {
        setActivePage('explore');
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    },
    {
      id: 'reels',
      label: 'Reels',
      icon: Film,
      action: () => {
        setActivePage('reels');
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageCircle,
      badge: true,
      action: () => {
        setActivePage('messages');
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Heart,
      action: () => {
        setIsNotificationsOpen(!isNotificationsOpen);
        setIsSearchOpen(false);
      }
    },
    {
      id: 'create',
      label: 'Create',
      icon: PlusSquare,
      action: () => {
        setIsCreatePostOpen(true);
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    },
    {
      id: 'profile',
      label: 'Profile',
      isProfile: true,
      action: () => {
        setActivePage('profile');
        setIsSearchOpen(false);
        setIsNotificationsOpen(false);
      }
    }
  ];

  const isCollapsed = isSearchOpen || isNotificationsOpen;

  return (
    <>
      {/* Instagram Fixed Left Navigation Bar */}
      <aside
        className={`hidden md:flex flex-col justify-between fixed top-0 left-0 bottom-0 z-40 bg-white border-r border-neutral-200 transition-all duration-200 ${
          isCollapsed
            ? 'w-[72px] px-3 py-6 items-center'
            : 'w-[72px] xl:w-60 px-3 xl:px-4 py-6'
        }`}
      >
        {/* Top: Logo & Nav Items */}
        <div className="space-y-6 w-full">
          {/* Brand Logo */}
          <div className="px-2">
            <button
              onClick={() => {
                setActivePage('home');
                setIsSearchOpen(false);
                setIsNotificationsOpen(false);
              }}
              className="flex items-center gap-2 cursor-pointer focus:outline-none"
            >
              {isCollapsed ? (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-xs">
                  S
                </div>
              ) : (
                <>
                  <div className="xl:hidden w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-xs">
                    S
                  </div>
                  <span className="hidden xl:inline font-logo text-3xl text-neutral-900 tracking-tight select-none">
                    SocialConnect
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 w-full">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id && !isSearchOpen && !isNotificationsOpen;
              const isSearchActive = item.id === 'search' && isSearchOpen;
              const isNotifActive = item.id === 'notifications' && isNotificationsOpen;
              const highlight = isActive || isSearchActive || isNotifActive;

              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group cursor-pointer ${
                    highlight
                      ? 'font-bold text-neutral-900 bg-neutral-100/80'
                      : 'text-neutral-700 hover:bg-neutral-100/60 hover:text-neutral-900 font-normal'
                  } ${isCollapsed ? 'justify-center' : 'justify-center xl:justify-start'}`}
                  title={item.label}
                >
                  {item.isProfile ? (
                    <div
                      className={`p-0.5 rounded-full ${
                        activePage === 'profile'
                          ? 'ring-2 ring-neutral-900 ring-offset-1'
                          : ''
                      }`}
                    >
                      <Avatar name={currentUser.name} size="xs" />
                    </div>
                  ) : (
                    <div className="relative">
                      <Icon
                        className={`w-6 h-6 transition-transform group-hover:scale-105 ${
                          highlight ? 'stroke-[2.8]' : 'stroke-[2]'
                        }`}
                      />
                      {item.badge && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pink-500 rounded-full ring-2 ring-white" />
                      )}
                    </div>
                  )}

                  {!isCollapsed && (
                    <span className="hidden xl:inline text-sm tracking-wide">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom: More Menu */}
        <div ref={moreMenuRef} className="relative w-full">
          <button
            onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
            className={`w-full flex items-center gap-4 p-3 rounded-xl text-neutral-700 hover:bg-neutral-100/60 hover:text-neutral-900 transition-colors cursor-pointer ${
              isCollapsed ? 'justify-center' : 'justify-center xl:justify-start'
            }`}
            title="More"
          >
            <Menu className="w-6 h-6 stroke-2" />
            {!isCollapsed && <span className="hidden xl:inline text-sm">More</span>}
          </button>

          {/* More Options Dropdown */}
          {isMoreMenuOpen && (
            <div className="absolute bottom-full left-0 mb-2 w-56 bg-white rounded-2xl shadow-2xl border border-neutral-200 p-1.5 z-50 animate-in fade-in duration-150">
              <button
                onClick={() => {
                  setActivePage('profile');
                  setIsMoreMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-xl cursor-pointer"
              >
                <Bookmark className="w-4 h-4" /> Saved
              </button>
              <button
                onClick={() => {
                  showToast('Settings opened (Demo)');
                  setIsMoreMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-xl cursor-pointer"
              >
                <Settings className="w-4 h-4" /> Settings
              </button>
              <div className="h-px bg-neutral-100 my-1" />
              <button
                onClick={() => {
                  showToast('Switched accounts');
                  setIsMoreMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-xl cursor-pointer"
              >
                Switch accounts
              </button>
              <button
                onClick={() => {
                  showToast('Logged out of SocialConnect');
                  setIsMoreMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-xl cursor-pointer"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Slide-out Search Panel (Instagram style drawer) */}
      {isSearchOpen && (
        <div
          ref={searchDrawerRef}
          className="hidden md:flex fixed top-0 bottom-0 left-[72px] w-96 bg-white border-r border-neutral-200 z-30 shadow-2xl flex-col p-6 animate-in slide-in-from-left duration-200"
        >
          <div className="flex items-center justify-between pb-6">
            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">Search</h2>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-neutral-400 hover:text-neutral-700 p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative mb-6">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full bg-neutral-100 text-sm pl-10 pr-4 py-2.5 rounded-xl border border-transparent focus:border-neutral-300 focus:bg-white focus:outline-none transition-all"
            />
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-neutral-100">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="py-3 flex items-center justify-between gap-3 hover:bg-neutral-50 rounded-xl px-2 cursor-pointer transition-colors"
                >
                  <div
                    className="flex items-center gap-3 flex-1 min-w-0"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                      showToast(`Viewing @${user.username}`);
                    }}
                  >
                    <Avatar name={user.name} size="sm" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-neutral-900 truncate">
                        {user.username}
                      </div>
                      <div className="text-[11px] text-neutral-500 truncate">{user.name}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleFollow(user.id)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer ${
                      user.isFollowing
                        ? 'bg-neutral-100 text-neutral-700'
                        : 'bg-sky-500 hover:bg-sky-600 text-white shadow-xs'
                    }`}
                  >
                    {user.isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))
            ) : searchQuery.trim() ? (
              <div className="text-center py-12 text-sm text-neutral-400">
                No results found for "{searchQuery}"
              </div>
            ) : (
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider py-4">
                Recent searches
              </div>
            )}
          </div>
        </div>
      )}

      {/* Slide-out Notifications Panel */}
      {isNotificationsOpen && (
        <div
          ref={notifDrawerRef}
          className="hidden md:flex fixed top-0 bottom-0 left-[72px] w-96 bg-white border-r border-neutral-200 z-30 shadow-2xl flex-col p-6 animate-in slide-in-from-left duration-200"
        >
          <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
            <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">Notifications</h2>
            <button
              onClick={() => setIsNotificationsOpen(false)}
              className="text-neutral-400 hover:text-neutral-700 p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-neutral-100 mt-2">
            <div className="py-3.5 flex items-center gap-3 text-xs">
              <Avatar name="Sravani" size="sm" />
              <div className="flex-1">
                <span className="font-bold text-neutral-900">Sravani Reddy</span> liked your post.
                <div className="text-[10px] text-neutral-400 mt-0.5">2h ago</div>
              </div>
            </div>
            <div className="py-3.5 flex items-center gap-3 text-xs">
              <Avatar name="Ravi" size="sm" />
              <div className="flex-1">
                <span className="font-bold text-neutral-900">Ravi Kumar</span> started following you.
                <div className="text-[10px] text-neutral-400 mt-0.5">5h ago</div>
              </div>
            </div>
            <div className="py-3.5 flex items-center gap-3 text-xs">
              <Avatar name="Keerthi" size="sm" />
              <div className="flex-1">
                <span className="font-bold text-neutral-900">Keerthi</span> commented: "Awesome shot!"
                <div className="text-[10px] text-neutral-400 mt-0.5">1d ago</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LeftSidebar;
