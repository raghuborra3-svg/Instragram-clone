import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

const Toast = () => {
  const { toast } = useApp();

  if (!toast.show) return null;

  return (
    <div className="fixed bottom-20 md:bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-bounce transition-all duration-300">
      <div className="bg-neutral-900/95 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-neutral-700/50 backdrop-blur-md">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
        <span className="text-sm font-medium tracking-wide">{toast.message}</span>
      </div>
    </div>
  );
};

export default Toast;
