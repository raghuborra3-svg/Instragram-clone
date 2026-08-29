import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Stories = () => {
  const { stories, openStory, currentUser, setIsCreatePostOpen } = useApp();
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-white border border-neutral-200 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 shadow-xs">
      {/* Scroll Left Button */}
      <button
        onClick={() => handleScroll('left')}
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-white/90 hover:bg-white rounded-full shadow-md items-center justify-center text-neutral-700 hover:scale-110 transition-all cursor-pointer border border-neutral-100"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Stories Carousel */}
      <div
        ref={scrollRef}
        className="flex items-center gap-4 overflow-x-auto no-scrollbar scroll-smooth px-1"
      >
        {/* Your Story */}
        <div
          onClick={() => setIsCreatePostOpen(true)}
          className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
        >
          <div className="relative p-0.5 rounded-full">
            <Avatar
              name={currentUser.name}
              size="xl"
              className="group-hover:scale-105 transition-transform"
            />
            <div className="absolute bottom-0 right-0 bg-sky-500 text-white rounded-full p-0.5 border-2 border-white shadow-xs">
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          </div>
          <span className="text-xs text-neutral-700 font-medium truncate max-w-[70px]">
            Your story
          </span>
        </div>

        {/* Stories List */}
        {stories.map((story, index) => (
          <div
            key={story.id}
            onClick={() => openStory(index)}
            className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
          >
            <div
              className={`p-[2.5px] rounded-full transition-transform group-hover:scale-105 ${
                story.hasSeen ? 'story-ring-seen' : 'story-ring-gradient'
              }`}
            >
              <div className="bg-white p-[2px] rounded-full">
                <Avatar name={story.user} size="xl" />
              </div>
            </div>
            <span className="text-xs text-neutral-800 font-medium truncate max-w-[72px]">
              {story.user}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll Right Button */}
      <button
        onClick={() => handleScroll('right')}
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-white/90 hover:bg-white rounded-full shadow-md items-center justify-center text-neutral-700 hover:scale-110 transition-all cursor-pointer border border-neutral-100"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Stories;
