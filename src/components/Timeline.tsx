import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE_EVENTS } from '../constants/portfolioData';

export const Timeline: React.FC = () => {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
            Career <span className="text-brand-cyan">Timeline</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative border-l-2 border-brand-border/60 ml-4 md:ml-auto">
          {TIMELINE_EVENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="mb-10 ml-6 relative"
            >
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-brand-cyan border-4 border-brand-darker" />
              <div className="px-3 py-1 rounded-md bg-brand-card border border-brand-border text-brand-cyan font-mono text-xs w-fit mb-2">
                {item.year}
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};