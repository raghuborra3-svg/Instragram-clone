import React from 'react';
import { User } from 'lucide-react';

// Generates consistent elegant gradient background from username/name
const getGradientFromName = (name = '') => {
  const gradients = [
    'from-pink-500 to-rose-500',
    'from-purple-500 to-indigo-500',
    'from-sky-500 to-blue-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-500',
    'from-violet-500 to-fuchsia-600',
    'from-cyan-500 to-blue-500',
    'from-red-500 to-pink-600'
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
};

const Avatar = ({ name = 'User', size = 'md', className = '', showInitial = true }) => {
  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-9 h-9 text-xs',
    lg: 'w-12 h-12 text-sm',
    xl: 'w-14 h-14 text-base',
    '2xl': 'w-24 h-24 sm:w-36 sm:h-36 text-2xl sm:text-4xl'
  };

  const initial = name.trim().charAt(0).toUpperCase() || 'U';
  const gradient = getGradientFromName(name);

  return (
    <div
      className={`rounded-full bg-gradient-to-tr ${gradient} text-white font-bold flex items-center justify-center select-none shrink-0 shadow-xs ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
    >
      {showInitial ? (
        <span>{initial}</span>
      ) : (
        <User className="w-1/2 h-1/2 stroke-[2.5]" />
      )}
    </div>
  );
};

export default Avatar;
