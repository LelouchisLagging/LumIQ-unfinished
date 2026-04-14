import React from 'react';
import { Home, BookOpen, MessageSquare, User, Sparkles, Trophy } from 'lucide-react';
import { AppView } from '../types';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'playground', label: 'Play', icon: Sparkles },
    { id: 'lux', label: 'LUX', icon: MessageSquare },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-8 pt-4 bg-bg/80 backdrop-blur-lg border-t border-glass-border">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id || 
                          ((activeView === 'lesson' || activeView === 'course-path') && item.id === 'learn');
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as AppView)}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300",
                isActive ? "text-accent-blue scale-110" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
              {isActive && (
                <div className="absolute -bottom-2 w-1 h-1 rounded-full bg-accent-blue shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
