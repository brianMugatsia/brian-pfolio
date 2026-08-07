import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../constants/portfolioData';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative z-10 bg-brand-dark/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
            Technical <span className="text-brand-purple">Skills</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Technologies and frameworks I build scalable systems with
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, categoryIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIdx * 0.1 }}
              className="p-8 rounded-2xl bg-brand-card border border-brand-border"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-cyan" />
                {cat.category}
              </h3>

              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm font-medium mb-1.5">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-brand-cyan font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-brand-darker overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};