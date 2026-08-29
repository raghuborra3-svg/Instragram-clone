import React from 'react';
import { useApp } from '../context/AppContext';
import Stories from '../components/Stories';
import Post from '../components/Post';
import Sidebar from '../components/Sidebar';

const Home = () => {
  const { posts } = useApp();

  return (
    <div className="w-full max-w-[1020px] mx-auto px-2 sm:px-4 py-4 sm:py-6 flex justify-center gap-12">
      {/* Main Feed Column */}
      <main className="w-full max-w-[470px] shrink-0 pb-16 md:pb-6">
        {/* Stories Bar */}
        <Stories />

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post) => (
            <Post key={post.id} post={post} />
          ))}
        </div>
      </main>

      {/* Right Desktop Suggestions Sidebar */}
      <Sidebar />
    </div>
  );
};

export default Home;
