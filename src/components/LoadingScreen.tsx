import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 1.8 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-darker text-white"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center justify-center"
      >
        <div className="w-24 h-24 rounded-full border-2 border-brand-blue/30 border-t-brand-cyan animate-spin" />
        <span className="absolute text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">
          BM
        </span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 font-mono text-sm tracking-widest text-slate-400 uppercase"
      >
        Initializing AI Environment...
      </motion.p>
    </motion.div>
  );
};