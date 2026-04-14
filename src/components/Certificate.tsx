import React from 'react';
import { motion } from 'motion/react';
import { Certificate as CertificateType } from '../types';
import { Award, Share2, Download, ShieldCheck, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface CertificateProps {
  certificate: CertificateType;
  userName: string;
  onClose: () => void;
}

export const Certificate: React.FC<CertificateProps> = ({ certificate, userName, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-bg/90 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <div className="max-w-2xl w-full space-y-8">
        {/* Holographic Certificate Card */}
        <motion.div
          initial={{ scale: 0.9, y: 20, rotateY: 15 }}
          animate={{ scale: 1, y: 0, rotateY: 0 }}
          className="relative aspect-[1.6/1] w-full glass-card border-white/10 p-12 overflow-hidden group"
        >
          {/* Holographic Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-gradient-to-tr from-accent-blue via-accent-violet to-accent-cyan animate-pulse" />
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          
          {/* Border Effect */}
          <div className="absolute inset-1 border border-white/10 rounded-[2rem] pointer-events-none" />
          <div className="absolute inset-4 border-2 border-accent-blue/20 rounded-[1.5rem] pointer-events-none" />

          <div className="relative h-full flex flex-col items-center justify-between text-center">
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
                  <Award size={32} className="text-accent-blue" />
                </div>
              </div>
              <h1 className="text-xs font-bold uppercase tracking-[0.5em] text-accent-blue">Certificate of Completion</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">LUMIQ Neural Learning Network</p>
            </div>

            <div className="space-y-4">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest">This is to certify that</div>
              <h2 className="text-4xl font-display font-black text-white italic tracking-tighter uppercase">{userName}</h2>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest">has successfully mastered</div>
              <h3 className="text-2xl font-bold text-accent-cyan">{certificate.courseTitle}</h3>
            </div>

            <div className="w-full flex items-end justify-between pt-8">
              <div className="text-left">
                <div className="text-[8px] font-bold uppercase tracking-widest text-slate-600">Date Issued</div>
                <div className="text-xs font-mono text-slate-400">{certificate.completionDate}</div>
              </div>
              
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck size={24} className="text-accent-blue/40" />
                <div className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">Verified System</div>
              </div>

              <div className="text-right">
                <div className="text-[8px] font-bold uppercase tracking-widest text-slate-600">Verification Code</div>
                <div className="text-xs font-mono text-slate-400">{certificate.verificationCode}</div>
              </div>
            </div>
          </div>

          {/* Shine Effect */}
          <motion.div 
            animate={{ 
              x: ['-100%', '200%'],
              opacity: [0, 0.5, 0]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
          />
        </motion.div>

        {/* Actions */}
        <div className="flex gap-4">
          <button 
            className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold text-white flex items-center justify-center gap-2 transition-all"
          >
            <Download size={18} />
            Export as PNG
          </button>
          <button 
            className="flex-1 py-4 bg-accent-blue text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all"
          >
            <Share2 size={18} />
            Share to Network
          </button>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 text-slate-500 hover:text-white font-bold transition-colors"
        >
          Close Certificate
        </button>
      </div>
    </motion.div>
  );
};
