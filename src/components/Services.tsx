import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants/portfolioData';
import { Code2, Smartphone, Server, Brain, Database, Cloud } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6 text-brand-cyan" />,
  Smartphone: <Smartphone className="w-6 h-6 text-brand-blue" />,
  Server: <Server className="w-6 h-6 text-brand-purple" />,
  Brain: <Brain className="w-6 h-6 text-brand-cyan" />,
  Database: <Database className="w-6 h-6 text-brand-blue" />,
  Cloud: <Cloud className="w-6 h-6 text-brand-purple" />,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Services & <span className="text-brand-cyan">Capabilities</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-8 rounded-2xl bg-brand-card border border-brand-border hover:border-brand-cyan/40 transition-all"
            >
              <div className="p-3 rounded-xl bg-white/5 w-fit mb-4">{ICON_MAP[s.icon]}</div>
              <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};