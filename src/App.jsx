import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LeftSidebar from './components/LeftSidebar';
import TopHeader from './components/TopHeader';
import BottomNav from './components/BottomNav';
import StoryViewerModal from './components/StoryViewerModal';
import CreatePostModal from './components/CreatePostModal';
import ShareModal from './components/ShareModal';
import EditProfileModal from './components/EditProfileModal';
import PostDetailModal from './components/PostDetailModal';
import Toast from './components/Toast';

import Home from './pages/Home';
import Explore from './pages/Explore';
import Reels from './pages/Reels';
import Messages from './pages/Messages';
import Profile from './pages/Profile';

const MainLayout = () => {
  const { activePage } = useApp();

  return (
    <div className="min-h-screen bg-white md:bg-neutral-50 flex flex-col md:flex-row selection:bg-pink-500 selection:text-white">
      {/* 1. Left Sidebar (Fixed for Desktop and Tablet - Authentic Instagram layout) */}
      <LeftSidebar />

      {/* 2. Mobile Top Header */}
      <TopHeader />

      {/* 3. Main Content Container (Padded left on desktop/tablet to accommodate fixed left sidebar) */}
      <div className="flex-1 w-full md:pl-[72px] xl:pl-60 min-h-screen flex flex-col">
        <main className="flex-1 w-full">
          {activePage === 'home' && <Home />}
          {activePage === 'explore' && <Explore />}
          {activePage === 'reels' && <Reels />}
          {activePage === 'messages' && <Messages />}
          {activePage === 'profile' && <Profile />}
        </main>
      </div>

      {/* 4. Mobile Bottom Navigation Bar */}
      <BottomNav />

      {/* 5. Modals & Overlays */}
      <StoryViewerModal />
      <CreatePostModal />
      <ShareModal />
      <EditProfileModal />
      <PostDetailModal />
      <Toast />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
