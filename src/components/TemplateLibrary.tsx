import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserState, SandboxTemplate, AutomationNode, AutomationConnection } from '../types';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Lock, Zap, Clock, ChevronRight, Search, Filter } from 'lucide-react';
import { cn } from '../lib/utils';
import { COURSES } from '../constants';

interface TemplateLibraryProps {
  tool: string;
  userState: UserState;
  onSelectTemplate: (template: SandboxTemplate) => void;
}

interface GeneratedTemplate {
  name: string;
  description: string;
  nodeCount: number;
  estimatedTime: string;
  difficulty: string;
  unlockLessonId?: string;
  category: 'Beginner' | 'Intermediate' | 'Advanced';
}

export const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ tool, userState, onSelectTemplate }) => {
  const [templates, setTemplates] = useState<GeneratedTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeBucket, setActiveBucket] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const generateTemplates = async () => {
      setLoading(true);
      try {
        const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
        const model = (genAI as any).getGenerativeModel({ 
          model: "gemini-3-flash-preview",
          systemInstruction: `You are an AI Automation Expert. Generate 100 automation templates for ${tool}.
          User Rank: ${userState.rank}
          Completed Lessons: ${userState.completedLessons.join(', ')}
          
          Return a JSON array of exactly 100 objects with:
          {
            "name": "Short catchy name",
            "description": "One line description",
            "nodeCount": number,
            "estimatedTime": "e.g. 5 mins",
            "difficulty": "One of the 10 ranks (RECRUIT, NOVICE, APPRENTICE, AMATEUR, PRACTITIONER, BUILDER, ARCHITECT, ENGINEER, EXPERT, AUTOMATION MASTER)",
            "category": "Beginner" | "Intermediate" | "Advanced",
            "unlockLessonId": "Optional lesson ID from a course that unlocks this"
          }
          
          Buckets:
          - Beginner (40 templates): Single-trigger, single-action flows. No filters, no conditionals. Maximum 2 nodes. Plain language labels. Examples: "Save Gmail attachments to Google Drive", "Post to Slack when a form is submitted."
          - Intermediate (35 templates): Multi-step flows with filters, conditions, or delays. 3–6 nodes. Examples: "Route support emails by keyword to different Slack channels", "Auto-tag new leads in Airtable based on source."
          - Advanced (25 templates): Complex branching logic, webhooks, API calls, error handling paths. 7+ nodes. Examples: "Multi-platform lead enrichment pipeline with fallback routing", "Scheduled report aggregator with conditional email delivery."
          
          CRITICAL RULE: Only surface templates relevant to what the user has already learned based on their Completed Lessons. Do not show webhook templates to someone who hasn't completed the webhooks lesson. Templates the user isn't ready for should have an 'unlockLessonId' set to the lesson they need to complete first.
          Ensure variety and relevance to ${tool}.`
        });

        const result = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: `Generate 100 templates for ${tool} in JSON format.` }] }]
        });
        
        const response = await result.response;
        const text = response.text();
        // Extract JSON from markdown if necessary
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setTemplates(parsed);
        }
      } catch (error) {
        console.error("Error generating templates:", error);
        // Fallback mock data if AI fails
        setTemplates(generateMockTemplates(tool));
      } finally {
        setLoading(false);
      }
    };

    generateTemplates();
  }, [tool, userState.rank, userState.completedLessons.length]);

  const filteredTemplates = templates
    .filter(t => t.category === activeBucket)
    .filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase()));

  const isLocked = (template: GeneratedTemplate) => {
    if (!template.unlockLessonId) return false;
    return !userState.completedLessons.includes(template.unlockLessonId);
  };

  const getUnlockLessonTitle = (lessonId: string) => {
    for (const course of COURSES) {
      for (const unit of course.units) {
        const lesson = unit.lessons.find(l => l.id === lessonId);
        if (lesson) return lesson.title;
      }
    }
    return "Advanced Lesson";
  };

  return (
    <div className="flex flex-col h-full bg-bg">
      {/* Search & Filters */}
      <div className="p-6 border-b border-white/5 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center">
              <Sparkles size={20} className="text-accent-blue" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Template Library</h2>
              <p className="text-xs text-slate-500">AI-curated flows for your expertise</p>
            </div>
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:border-accent-blue outline-none transition-all w-64"
            />
          </div>
        </div>

        <div className="flex gap-2">
          {(['Beginner', 'Intermediate', 'Advanced'] as const).map(bucket => (
            <button
              key={bucket}
              onClick={() => setActiveBucket(bucket)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold transition-all border",
                activeBucket === bucket 
                  ? "bg-accent-blue border-accent-blue text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]" 
                  : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
              )}
            >
              {bucket}
              <span className="ml-2 opacity-50">
                {templates.filter(t => t.category === bucket).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-4">
            <div className="w-12 h-12 border-4 border-accent-blue/20 border-t-accent-blue rounded-full animate-spin" />
            <p className="text-sm font-mono text-slate-500 animate-pulse">AI IS CURATING 100 TEMPLATES...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template, i) => {
              const locked = isLocked(template);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "group relative p-5 glass-card border-white/5 hover:border-accent-blue/30 transition-all cursor-pointer overflow-hidden",
                    locked && "opacity-60 grayscale"
                  )}
                  onClick={() => !locked && onSelectTemplate(convertToSandboxTemplate(template))}
                >
                  {locked && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-bg/40 backdrop-blur-[2px] p-6 text-center">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mb-3">
                        <Lock size={18} className="text-slate-500" />
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Locked</p>
                      <p className="text-[10px] text-slate-500 mt-1">Unlock by completing:<br/><span className="text-accent-blue">{template.unlockLessonId ? getUnlockLessonTitle(template.unlockLessonId) : 'Advanced Course'}</span></p>
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400">
                        {template.difficulty}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500">
                      <div className="flex items-center gap-1">
                        <Zap size={12} />
                        <span className="text-[10px] font-bold">{template.nodeCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span className="text-[10px] font-bold">{template.estimatedTime}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-accent-blue transition-colors">{template.name}</h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">{template.description}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Click to load</span>
                    <ChevronRight size={14} className="text-slate-700 group-hover:text-accent-blue group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// Helper to convert AI response to actual SandboxTemplate
const convertToSandboxTemplate = (t: GeneratedTemplate): SandboxTemplate => {
  // Mocking the actual node structure for now
  return {
    id: `temp-${Date.now()}`,
    name: t.name,
    description: t.description,
    nodeCount: t.nodeCount,
    difficulty: 'RECRUIT', // Simplified for now
    nodes: [],
    connections: []
  };
};

const generateMockTemplates = (tool: string): GeneratedTemplate[] => {
  return Array.from({ length: 100 }).map((_, i) => ({
    name: `${tool} Flow #${i + 1}`,
    description: `Automated workflow for ${tool} to streamline your business operations.`,
    nodeCount: i < 40 ? 2 : i < 75 ? 4 : 8,
    estimatedTime: `${(i % 5) + 5} mins`,
    difficulty: i < 40 ? 'RECRUIT' : i < 75 ? 'AMATEUR' : 'ENGINEER',
    category: i < 40 ? 'Beginner' : i < 75 ? 'Intermediate' : 'Advanced',
    unlockLessonId: i > 20 ? `prompt-eng-unit-1-lesson-${(i % 5) + 1}` : undefined
  }));
};
