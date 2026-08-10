import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, FolderGit2, Mail, Github, Linkedin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/portfolioData';
import brianImg from '../constants/brian.jpg';

const TYPING_PHRASES = [
  "Software Developer",
  "AI Enthusiast",
  "Data Science Student",
  "Full Stack Engineer"
];

export const Hero: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (subIndex === TYPING_PHRASES[textIndex].length + 1 && !isDeleting) {
      setTimeout(() => setIsDeleting(true), 1500);
      return;
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, textIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-brand-purple/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-card border border-brand-cyan/30 text-brand-cyan text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dream place to visit silicon valley</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          <div className="h-10 text-xl sm:text-2xl font-mono text-slate-300 flex items-center">
            <span>Building&nbsp;</span>
            <span className="text-brand-cyan font-semibold">
              {TYPING_PHRASES[textIndex].substring(0, subIndex)}
            </span>
            <span className="animate-pulse text-brand-purple ml-1">|</span>
          </div>

          <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {PERSONAL_INFO.about}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-medium shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 hover:scale-[1.02] transition-all flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>View Projects</span>
            </a>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl bg-brand-card border border-brand-border text-white font-medium hover:bg-white/10 hover:border-slate-500 transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </a>
            <a
              href="/cv.pdf"
              download
              className="px-6 py-3.5 rounded-xl bg-brand-card border border-brand-border text-slate-300 hover:text-white font-medium transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-6 border-t border-brand-border/50">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-brand-cyan transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-brand-blue transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-slate-400 hover:text-brand-purple transition-colors"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        {/* Profile Avatar / AI Hologram Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
            {/* Spinning Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-brand-cyan/40 animate-[spin_20s_linear_infinite]" />
            <div className="absolute -inset-4 rounded-full border border-brand-purple/20 animate-pulse" />

            {/* Profile Frame */}
            <div className="w-full h-full rounded-3xl bg-gradient-to-tr from-brand-blue/30 via-brand-purple/20 to-transparent p-1 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group">
              <div className="w-full h-full bg-brand-darker rounded-[22px] overflow-hidden relative flex items-center justify-center">
                <img
                  src={brianImg}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-brand-darker/80 backdrop-blur-md border border-brand-border text-xs text-slate-300 font-mono flex items-center justify-between">
                  <span>Status: Active</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};