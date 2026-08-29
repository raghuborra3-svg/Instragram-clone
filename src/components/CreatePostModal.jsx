import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { presetPostImages } from '../data/data';
import Avatar from './Avatar';
import { X, Check } from 'lucide-react';

const CreatePostModal = () => {
  const { isCreatePostOpen, setIsCreatePostOpen, handleCreatePost, currentUser } = useApp();

  const [selectedImage, setSelectedImage] = useState(presetPostImages[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [useCustomUrl, setUseCustomUrl] = useState(false);

  if (!isCreatePostOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalImage = useCustomUrl && customImageUrl.trim() ? customImageUrl : selectedImage;
    if (!finalImage) return;

    handleCreatePost({
      image: finalImage,
      caption: caption || 'Capturing moments ✨'
    });

    setCaption('');
    setCustomImageUrl('');
    setUseCustomUrl(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-neutral-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setIsCreatePostOpen(false)}
            className="text-neutral-500 hover:text-neutral-900 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="font-bold text-sm sm:text-base text-neutral-900">
            Create new post
          </h3>
          <button
            type="button"
            onClick={handleSubmit}
            className="text-sky-500 hover:text-sky-700 font-bold text-xs sm:text-sm cursor-pointer"
          >
            Share
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-5 overflow-y-auto custom-scrollbar space-y-4">
          {/* User info */}
          <div className="flex items-center gap-3">
            <Avatar name={currentUser.name} size="md" />
            <div>
              <div className="text-sm font-bold text-neutral-900">{currentUser.username}</div>
              <div className="text-xs text-neutral-500">{currentUser.name}</div>
            </div>
          </div>

          {/* Photo Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide">
              Select Photo
            </label>

            {/* Presets Grid */}
            <div className="grid grid-cols-4 gap-2">
              {presetPostImages.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedImage(item.url);
                    setUseCustomUrl(false);
                  }}
                  className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                    !useCustomUrl && selectedImage === item.url
                      ? 'border-pink-500 ring-2 ring-pink-500/30 scale-95'
                      : 'border-transparent hover:opacity-80'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                  {!useCustomUrl && selectedImage === item.url && (
                    <div className="absolute top-1 right-1 bg-pink-500 text-white rounded-full p-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                  <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] px-1 py-0.5 truncate text-center">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Custom URL Input */}
            <div className="pt-2">
              <input
                type="text"
                placeholder="Or paste any image URL..."
                value={customImageUrl}
                onChange={(e) => {
                  setCustomImageUrl(e.target.value);
                  if (e.target.value.trim()) setUseCustomUrl(true);
                }}
                className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 focus:bg-white focus:outline-none focus:border-pink-500"
              />
            </div>

            {/* Preview Box */}
            <div className="mt-3 relative aspect-video rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200">
              <img
                src={useCustomUrl && customImageUrl ? customImageUrl : selectedImage}
                alt="Post Preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Caption Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide">
              Caption
            </label>
            <textarea
              rows={3}
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full text-xs sm:text-sm bg-neutral-50 border border-neutral-200 rounded-xl p-3 focus:bg-white focus:outline-none focus:border-pink-500 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setIsCreatePostOpen(false)}
            className="px-4 py-2 text-xs font-bold text-neutral-600 hover:text-neutral-900 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 text-xs font-bold bg-gradient-to-r from-pink-500 to-amber-500 hover:opacity-90 text-white rounded-lg shadow-md cursor-pointer transition-all"
          >
            Publish Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;
