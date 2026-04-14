import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, User, Bot, Zap } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { UserState } from '../types';
import { handleGeminiError } from '../lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface LUXChatProps {
  userState: UserState;
}

export const LUXChat: React.FC<LUXChatProps> = ({ userState }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'lux'; text: string }[]>([
    { role: 'lux', text: `Yo! I'm LUX. Congrats on being a ${userState.rank}. What's on your mind? I can help with prompts, automation, or just explain AI stuff in plain English.` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (customInput?: string) => {
    const messageToSend = customInput || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg = messageToSend.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await (ai as any).models.generateContent({
        model: "gemini-1.5-flash",
        contents: userMsg,
        config: {
          systemInstruction: `
            You are LUX, the AI Coach for LUMIQ. 
            Persona: Confident, Gen-Z friendly, "cool", never robotic. Use slang occasionally but keep it professional enough to be a coach.
            Context: The user is a ${userState.rank} on a 10-tier AI progression ladder. 
            Memory: They have completed ${userState.completedLessons.length} lessons: [${userState.completedLessons.join(', ')}].
            Behavior: If a user asks about a topic they've already completed (e.g. few-shot, zero-shot), acknowledge it! Say "You already crushed this in lesson X - here's a quick refresher" instead of explaining from scratch.
            Goal: Answer AI questions instantly, provide personalized tips, and keep them hyped about learning.
            Tone: High-energy, supportive, and direct. No fluff. Keep responses concise for mobile.
          `
        }
      });

      const luxText = response.text || "My bad, I'm glitching out. Try again?";
      setMessages(prev => [...prev, { role: 'lux', text: luxText }]);
    } catch (error) {
      console.error("LUX Error:", error);
      setMessages(prev => [...prev, { role: 'lux', text: handleGeminiError(error) }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "Explain zero-shot in 30s",
    "Fix my prompt",
    "What is chain-of-thought?",
    "AI career advice"
  ];

  return (
    <div className="h-screen flex flex-col pt-12 pb-32 max-w-md mx-auto bg-[#0D0D12]">
      <header className="px-6 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 rounded-full bg-gradient-to-tr from-accent-blue via-accent-violet to-accent-blue opacity-50 blur-sm"
            />
            <div className="relative w-10 h-10 rounded-full bg-bg border border-white/10 flex items-center justify-center shadow-xl animate-breathing">
              <Bot size={20} className="text-accent-blue" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-display font-bold text-white tracking-tight">LUX</h2>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">Neural Link Active</span>
            </div>
          </div>
        </div>
        <Zap size={18} className="text-accent-blue animate-pulse" />
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 space-y-4 scroll-smooth relative"
      >
        {/* Decorative Background */}
        <AnimatePresence>
          {messages.length <= 1 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
            >
              <motion.div 
                animate={{ 
                  opacity: [0.08, 0.15, 0.08],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full absolute flex items-center justify-center"
              >
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-20">
                  <defs>
                    <pattern id="neural-net" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                      <circle cx="20" cy="20" r="3" fill="#06b6d4" />
                      <circle cx="80" cy="40" r="4" fill="#4f46e5" />
                      <circle cx="40" cy="80" r="3" fill="#06b6d4" />
                      <circle cx="90" cy="90" r="2" fill="#4f46e5" />
                      <path d="M20,20 L80,40 L40,80 L20,20" stroke="url(#grad)" strokeWidth="1" fill="none" />
                      <path d="M80,40 L90,90 L40,80" stroke="url(#grad)" strokeWidth="1" fill="none" />
                    </pattern>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#neural-net)" />
                </svg>
              </motion.div>
              {/* Neural Network Nodes Simulation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[500px] h-[500px] border border-accent-blue/5 rounded-full animate-pulse" />
                <div className="absolute w-[300px] h-[300px] border border-accent-blue/5 rounded-full animate-breathing" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {messages.map((msg, idx) => (
          <React.Fragment key={idx}>
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-accent-blue text-white rounded-tr-none shadow-lg' 
                  : 'bg-white/[0.03] border border-white/5 text-slate-200 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </motion.div>
            
            {/* Suggested Chips - Only after first LUX message and if no user messages yet */}
            {idx === 0 && messages.length === 1 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-2 pt-2"
              >
                {suggestions.map((s, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(s)}
                    className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] text-[10px] font-bold text-slate-400 hover:text-accent-blue hover:border-accent-blue/30 transition-all"
                  >
                    {s}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </React.Fragment>
        ))}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl rounded-tl-none flex gap-1.5">
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
            </div>
          </motion.div>
        )}
      </div>

      <footer className="px-6 mt-4">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask LUX anything..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-accent-blue/50 transition-colors text-white"
          />
          <button 
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center text-white disabled:opacity-50 transition-opacity"
          >
            <Send size={18} />
          </button>
        </div>
      </footer>
    </div>
  );
};
