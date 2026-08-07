import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../constants/portfolioData';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-brand-dark/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
            Work <span className="text-brand-blue">Experience</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-brand-card border border-brand-border relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className="text-brand-cyan font-medium">{exp.company}</div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-brand-blue/10 border border-brand-blue/30 text-brand-blue w-fit">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 text-slate-400 text-sm">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-brand-cyan mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};