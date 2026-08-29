import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from '../components/Avatar';
import {
  Grid,
  Bookmark,
  Tag,
  Heart,
  MessageCircle,
  PlusSquare,
  ExternalLink,
  Share2
} from 'lucide-react';

const Profile = () => {
  const {
    currentUser,
    setIsEditProfileOpen,
    setIsCreatePostOpen,
    savedPosts,
    setSelectedPostForDetail,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState('posts');

  const handlePostClick = (post) => {
    setSelectedPostForDetail({
      ...post,
      user: {
        name: currentUser.name,
        username: currentUser.username
      }
    });
  };

  const handleShareProfile = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + '/#profile');
    }
    showToast('Profile link copied to clipboard! 📋');
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-8">
      {/* 1. Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-12 pb-8 border-b border-neutral-200">
        {/* Large Initials Avatar */}
        <div className="relative group shrink-0">
          <div className="p-1 rounded-full story-ring-gradient">
            <div className="bg-white p-1 rounded-full">
              <Avatar name={currentUser.name} size="2xl" />
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 text-center sm:text-left space-y-4">
          {/* Username & Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 tracking-tight">
              {currentUser.username}
            </h2>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditProfileOpen(true)}
                className="px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Edit profile
              </button>

              <button
                onClick={handleShareProfile}
                className="p-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg transition-colors cursor-pointer"
                title="Share Profile"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsCreatePostOpen(true)}
                className="px-3.5 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <PlusSquare className="w-4 h-4" /> New Post
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex justify-center sm:justify-start items-center gap-6 sm:gap-9 text-xs sm:text-sm text-neutral-800">
            <div>
              <span className="font-bold text-neutral-900">
                {currentUser.posts ? currentUser.posts.length : currentUser.postsCount}
              </span>{' '}
              posts
            </div>
            <div>
              <span className="font-bold text-neutral-900">
                {currentUser.followersCount.toLocaleString()}
              </span>{' '}
              followers
            </div>
            <div>
              <span className="font-bold text-neutral-900">
                {currentUser.followingCount.toLocaleString()}
              </span>{' '}
              following
            </div>
          </div>

          {/* Bio & Link */}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="font-bold text-neutral-900">{currentUser.name}</div>
            <p className="text-neutral-700 whitespace-pre-line leading-relaxed max-w-lg">
              {currentUser.bio}
            </p>
            {currentUser.website && (
              <a
                href={currentUser.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center sm:justify-start gap-1 text-sky-600 hover:underline font-semibold"
              >
                <ExternalLink className="w-3 h-3" />
                {currentUser.website.replace('https://', '')}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 2. Profile Tabs */}
      <div className="flex justify-center border-b border-neutral-200">
        <div className="flex gap-8 sm:gap-14">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex items-center gap-1.5 py-3 text-xs font-bold uppercase tracking-wider transition-all border-t-2 cursor-pointer ${
              activeTab === 'posts'
                ? 'border-neutral-900 text-neutral-900 -mt-[1px]'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <Grid className="w-4 h-4" /> POSTS
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`flex items-center gap-1.5 py-3 text-xs font-bold uppercase tracking-wider transition-all border-t-2 cursor-pointer ${
              activeTab === 'saved'
                ? 'border-neutral-900 text-neutral-900 -mt-[1px]'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <Bookmark className="w-4 h-4" /> SAVED ({savedPosts.length})
          </button>

          <button
            onClick={() => setActiveTab('tagged')}
            className={`flex items-center gap-1.5 py-3 text-xs font-bold uppercase tracking-wider transition-all border-t-2 cursor-pointer ${
              activeTab === 'tagged'
                ? 'border-neutral-900 text-neutral-900 -mt-[1px]'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <Tag className="w-4 h-4" /> TAGGED
          </button>
        </div>
      </div>

      {/* 3. Tab Contents */}
      <div className="pt-4">
        {/* POSTS TAB */}
        {activeTab === 'posts' && (
          <div>
            {currentUser.posts && currentUser.posts.length > 0 ? (
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4">
                {currentUser.posts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => handlePostClick(post)}
                    className="relative group aspect-square bg-neutral-100 rounded-md overflow-hidden cursor-pointer"
                  >
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Hover Stats */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-5 text-white font-bold text-xs sm:text-sm">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4 fill-white stroke-white" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4 fill-white stroke-white" />
                        <span>{post.commentsCount || (post.comments ? post.comments.length : 0)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full border-2 border-neutral-900 flex items-center justify-center mx-auto text-neutral-800">
                  <Grid className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-neutral-800">No Posts Yet</h3>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                  When you share photos, they will appear here on your profile.
                </p>
                <button
                  onClick={() => setIsCreatePostOpen(true)}
                  className="text-xs font-bold text-sky-500 hover:text-sky-700 cursor-pointer"
                >
                  Share your first photo
                </button>
              </div>
            )}
          </div>
        )}

        {/* SAVED TAB */}
        {activeTab === 'saved' && (
          <div>
            {savedPosts.length > 0 ? (
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4">
                {savedPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => handlePostClick(post)}
                    className="relative group aspect-square bg-neutral-100 rounded-md overflow-hidden cursor-pointer"
                  >
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-5 text-white font-bold text-xs sm:text-sm">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4 fill-white stroke-white" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4 fill-white stroke-white" />
                        <span>{post.comments ? post.comments.length : 0}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full border-2 border-neutral-300 flex items-center justify-center mx-auto text-neutral-400">
                  <Bookmark className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-neutral-700">Save Posts</h3>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                  Save photos you want to see again. No one is notified, and only you can see what you have saved.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAGGED TAB */}
        {activeTab === 'tagged' && (
          <div className="text-center py-16 space-y-3">
            <div className="w-16 h-16 rounded-full border-2 border-neutral-300 flex items-center justify-center mx-auto text-neutral-400">
              <Tag className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-neutral-700">Photos of You</h3>
            <p className="text-xs text-neutral-500 max-w-xs mx-auto">
              When friends tag you in photos, they will show up here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
