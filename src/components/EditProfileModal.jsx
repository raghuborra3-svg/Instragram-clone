import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from './Avatar';
import { X } from 'lucide-react';

const EditProfileModal = () => {
  const { isEditProfileOpen, setIsEditProfileOpen, currentUser, handleUpdateProfile } = useApp();

  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio);
  const [website, setWebsite] = useState(currentUser.website || '');

  if (!isEditProfileOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    handleUpdateProfile({
      name,
      bio,
      website
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-neutral-200 flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
          <button
            onClick={() => setIsEditProfileOpen(false)}
            className="text-neutral-400 hover:text-neutral-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="font-bold text-sm text-neutral-900">Edit Profile</h3>
          <button
            onClick={handleSave}
            className="text-sky-500 hover:text-sky-700 font-bold text-xs sm:text-sm cursor-pointer"
          >
            Done
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSave} className="p-4 sm:p-5 space-y-4">
          {/* Avatar Preview */}
          <div className="flex flex-col items-center gap-2 pb-2">
            <Avatar name={name || 'User'} size="2xl" />
            <span className="text-xs text-neutral-400 font-medium">
              Profile Avatar Badge
            </span>
          </div>

          {/* Name Field */}
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs sm:text-sm bg-neutral-50 border border-neutral-200 rounded-lg p-2.5 focus:bg-white focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Username Field (Readonly) */}
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
              Username
            </label>
            <input
              type="text"
              value={`@${currentUser.username}`}
              disabled
              className="w-full text-xs sm:text-sm bg-neutral-100 border border-neutral-200 rounded-lg p-2.5 text-neutral-500 cursor-not-allowed"
            />
          </div>

          {/* Bio Field */}
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
              Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full text-xs sm:text-sm bg-neutral-50 border border-neutral-200 rounded-lg p-2.5 focus:bg-white focus:outline-none focus:border-pink-500 resize-none"
            />
          </div>

          {/* Website Field */}
          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
              Website / Link
            </label>
            <input
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://..."
              className="w-full text-xs sm:text-sm bg-neutral-50 border border-neutral-200 rounded-lg p-2.5 focus:bg-white focus:outline-none focus:border-pink-500"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setIsEditProfileOpen(false)}
            className="px-4 py-2 text-xs font-bold text-neutral-600 hover:text-neutral-900 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 text-xs font-bold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
