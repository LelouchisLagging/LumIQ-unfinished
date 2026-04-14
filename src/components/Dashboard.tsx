import React from 'react';
import { motion } from 'motion/react';
import { UserState, Course } from '../types';
import { COURSES, RANKS } from '../constants';
import { Flame, Trophy, Zap, ChevronRight, Star, MessageSquare, Github, Layers, Shield, Briefcase, Image, PenTool, Puzzle, Link, Code, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

const ICON_MAP: Record<string, any> = {
  MessageSquare, Github, Zap, Layers, Shield, Briefcase, Image, PenTool, Puzzle, Link, Code, TrendingUp, Star
};

interface DashboardProps {
  userState: UserState;
  onSelectCourse: (course: Course) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ userState, onSelectCourse }) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const categories = ['Foundations', 'Automation', 'Development', 'Career'] as const;

  const filteredCourses = COURSES.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-32 px-6 pt-12 max-w-2xl mx-auto space-y-12">
      {/* Catalog Header */}
      <header className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-display font-bold text-white tracking-tight">Course Catalog</h1>
          <p className="text-slate-500 text-sm font-medium">Explore curated AI modules and master the future.</p>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Star size={18} className="text-slate-500 group-focus-within:text-accent-blue transition-colors" />
          </div>
          <input 
            type="text"
            placeholder="Search courses, skills, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-accent-blue/50 focus:bg-white/[0.05] transition-all"
          />
        </div>
      </header>

      {/* Course Categories */}
      {categories.map((category) => {
        const categoryCourses = filteredCourses.filter(c => c.category === category);
        if (categoryCourses.length === 0) return null;

        return (
          <section key={category} className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">{category}</h2>
              <div className="h-px flex-1 bg-white/5" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categoryCourses.map((course, idx) => {
              const Icon = ICON_MAP[course.icon] || Star;
              const allLessonIds = course.units.flatMap(u => u.lessons.map(l => l.id));
              const completedCount = allLessonIds.filter(id => userState.completedLessons.includes(id)).length;
              
              const categoryColors: Record<string, string> = {
                Foundations: 'bg-cyan-500',
                Automation: 'bg-orange-500',
                Development: 'bg-purple-500',
                Career: 'bg-yellow-500'
              };
              const borderColor = categoryColors[course.category] || 'bg-accent-blue';
              
              return (
                <motion.button
                  key={course.id}
                  onClick={() => onSelectCourse(course)}
                  whileHover={{ scale: 1.02, translateY: -4 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group relative overflow-hidden p-6 glass-card border-white/5 hover:border-white/20 hover:bg-white/[0.07] transition-all text-left pt-8"
                >
                  {/* Premium Top Border */}
                  <div className={cn(
                    "absolute top-0 left-0 right-0 h-1",
                    borderColor
                  )} />

                  {/* Background Glow */}
                  <div className={cn(
                    "absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity",
                    borderColor
                  )} />

                  <div className="flex items-start justify-between relative z-10">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className={cn("p-2.5 rounded-xl bg-white/5 w-fit", course.color)}>
                          <Icon size={20} />
                        </div>
                        <span className={cn(
                          "text-[8px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded-md border",
                          course.difficulty === 'RECRUIT' || course.difficulty === 'NOVICE' ? "text-green-500 border-green-500/20 bg-green-500/5" :
                          course.difficulty === 'APPRENTICE' || course.difficulty === 'AMATEUR' || course.difficulty === 'PRACTITIONER' ? "text-blue-500 border-blue-500/20 bg-blue-500/5" :
                          course.difficulty === 'BUILDER' || course.difficulty === 'ARCHITECT' || course.difficulty === 'ENGINEER' ? "text-purple-500 border-purple-500/20 bg-purple-500/5" :
                          "text-yellow-500 border-yellow-500/20 bg-yellow-500/5"
                        )}>
                          {course.difficulty}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-accent-blue transition-colors">{course.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{course.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="text-slate-700 group-hover:text-white transition-colors" size={20} />
                  </div>

                  <div className="mt-6 space-y-3 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        {Math.round((completedCount / course.totalLessons) * 100)}% Complete
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                        {course.estimatedHours}h Total
                      </span>
                    </div>
                    
                    {/* Mini Progress Bar */}
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(completedCount / course.totalLessons) * 100}%` }}
                        className={cn("h-full", course.color.replace('text-', 'bg-'))}
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      );
    })}
  </div>
);
};
