import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants/portfolioData';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Get In <span className="text-brand-cyan">Touch</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Have a project or opportunity in mind? Let's connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border flex items-center gap-4">
              <div className="p-3 rounded-xl bg-brand-blue/10 text-brand-blue">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Email</div>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white font-medium hover:text-brand-cyan transition-colors">
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-card border border-brand-border flex items-center gap-4">
              <div className="p-3 rounded-xl bg-brand-cyan/10 text-brand-cyan">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Location</div>
                <div className="text-white font-medium">{PERSONAL_INFO.location}</div>
              </div>
            </div>

            {/* Interactive Map Placeholder */}
            <div className="h-56 rounded-2xl bg-brand-card border border-brand-border overflow-hidden relative flex items-center justify-center p-4 text-center">
              <div className="absolute inset-0 bg-brand-darker/60 backdrop-blur-xs" />
              <div className="relative z-10">
                <MapPin className="w-8 h-8 text-brand-cyan mx-auto mb-2 animate-bounce" />
                <div className="text-sm font-bold text-white">Maseno / Nairobi Tech Hub</div>
                <div className="text-xs text-slate-400 mt-1">Available for remote & local collaborations worldwide</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-brand-card border border-brand-border space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-2">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="Brian Mugatsia"
                    className="w-full px-4 py-3 rounded-xl bg-brand-darker border border-brand-border text-white focus:outline-none focus:border-brand-cyan transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-2">YOUR EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="brian@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-brand-darker border border-brand-border text-white focus:outline-none focus:border-brand-cyan transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-2">SUBJECT</label>
                <input
                  type="text"
                  required
                  placeholder="Project Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-brand-darker border border-brand-border text-white focus:outline-none focus:border-brand-cyan transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-2">MESSAGE</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-brand-darker border border-brand-border text-white focus:outline-none focus:border-brand-cyan transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-medium shadow-lg hover:shadow-brand-blue/30 transition-all flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-emerald-300" />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};