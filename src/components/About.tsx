import React from 'react';
import { motion } from 'framer-motion';
import { STATS, PERSONAL_INFO } from '../constants/portfolioData';
import { GraduationCap, Briefcase, Target, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
            About <span className="text-brand-cyan">Me</span>
          </h2>
          <div className="mt-2 h-1 w-12 bg-brand-blue mx-auto rounded-full" />
        </div>

        {/* Animated Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-brand-card border border-brand-border text-center hover:border-brand-cyan/40 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-brand-card border border-brand-border relative overflow-hidden"
          >
            <div className="p-3 w-fit rounded-xl bg-brand-blue/10 text-brand-blue mb-4">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Education</h3>
            <p className="text-brand-cyan font-medium text-sm mb-4">Maseno University</p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Pursuing a Bachelor of Science in Mathematics and Computer Science. Combining mathematical logic with software design patterns.
            </p>
          </motion.div>

          {/* Card 2: Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-2xl bg-brand-card border border-brand-border relative overflow-hidden"
          >
            <div className="p-3 w-fit rounded-xl bg-brand-purple/10 text-brand-purple mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Career Focus</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Specializing in scalable full-stack architectures, high-performance backends, native mobile interfaces, and machine learning models.
            </p>
          </motion.div>

          {/* Card 3: Experience Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-2xl bg-brand-card border border-brand-border relative overflow-hidden"
          >
            <div className="p-3 w-fit rounded-xl bg-brand-cyan/10 text-brand-cyan mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Positions</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Software Developer at <span className="text-white font-medium">Roberms Limited</span> and <span className="text-white font-medium">OctalFoundry</span>. Delivering production-ready apps and enterprise solutions.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};