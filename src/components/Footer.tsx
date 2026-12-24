import React from 'react';
import { PERSONAL_INFO } from '../constants/portfolioData';
import { Github, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-brand-border py-12 relative z-10 bg-brand-darker">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-mono text-lg font-bold text-white">
            Brian<span className="text-brand-cyan">.Mugatsia</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            © {new Date().getFullYear()} Brian Mugatsia. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-400 hover:text-white transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};