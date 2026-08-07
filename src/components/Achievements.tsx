import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../constants/portfolioData';
import { Trophy } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section className="py-20 relative z-10 bg-brand-dark/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Key <span className="text-brand-purple">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-brand-card border border-brand-border flex items-start gap-4 hover:border-brand-purple/40 transition-colors"
            >
              <div className="p-3 rounded-xl bg-brand-purple/10 text-brand-purple shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <p className="text-slate-200 text-sm font-medium leading-snug">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};