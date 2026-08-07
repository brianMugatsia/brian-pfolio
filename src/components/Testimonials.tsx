import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../constants/portfolioData';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((index + 1) % TESTIMONIALS.length);

  return (
    <section className="py-24 relative z-10 bg-brand-dark/40">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Client & Teammate <span className="text-brand-blue">Feedback</span>
          </h2>
        </div>

        <div className="relative p-8 sm:p-12 rounded-3xl bg-brand-card border border-brand-border">
          <Quote className="w-10 h-10 text-brand-blue/30 mb-4" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <p className="text-slate-300 text-base sm:text-lg italic leading-relaxed">
                "{TESTIMONIALS[index].content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={TESTIMONIALS[index].avatar}
                  alt={TESTIMONIALS[index].name}
                  className="w-12 h-12 rounded-full object-cover border border-brand-cyan/40"
                />
                <div>
                  <div className="font-bold text-white">{TESTIMONIALS[index].name}</div>
                  <div className="text-xs text-slate-400">
                    {TESTIMONIALS[index].role} — {TESTIMONIALS[index].company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-end gap-2 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};