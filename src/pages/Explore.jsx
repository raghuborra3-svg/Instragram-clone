import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { explorePosts } from '../data/data';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';

const categories = ['All', 'Photography', 'Food', 'Tech', 'Travel', 'Architecture', 'Nature', 'Lifestyle'];

const Explore = () => {
  const { setSelectedPostForDetail } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? explorePosts
      : explorePosts.filter((p) => p.category === activeCategory);

  const handlePostClick = (item) => {
    setSelectedPostForDetail({
      id: item.id,
      image: item.image,
      caption: item.caption,
      likes: item.likes,
      isLiked: false,
      isSaved: false,
      timestamp: 'EXPLORE TRENDING',
      user: {
        name: item.user,
        username: item.user.toLowerCase().replace(/\s+/g, '_')
      },
      comments: [
        { id: 'c1', user: 'Ravi Kumar', text: 'Stunning click! Great composition ✨', timestamp: '2h ago' },
        { id: 'c2', user: 'Keerthi', text: 'Love the colors here ❤️', timestamp: '1h ago' }
      ]
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-24 md:pb-8">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-neutral-900 text-white shadow-xs'
                : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200'
            }`}
          >
            {cat === 'All' && <Sparkles className="w-3 h-3 inline mr-1 text-amber-400" />}
            {cat}
          </button>
        ))}
      </div>

      {/* Explore Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-4">
        {filteredPosts.map((post, idx) => {
          const isFeatured = idx === 1 || idx === 6;

          return (
            <div
              key={post.id}
              onClick={() => handlePostClick(post)}
              className={`relative group aspect-square rounded-lg overflow-hidden bg-neutral-200 cursor-pointer ${
                isFeatured ? 'sm:col-span-2 sm:row-span-2 sm:aspect-auto' : ''
              }`}
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-6 text-white font-bold text-sm">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-5 h-5 fill-white stroke-white" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="w-5 h-5 fill-white stroke-white" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Explore;
