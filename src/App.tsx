import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useDarkTheme } from './hooks/useDarkTheme';
import { LoadingScreen } from './components/LoadingScreen';
import { ParticleBackground } from './components/ParticleBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Timeline } from './components/Timeline';
import { Achievements } from './components/Achievements';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const { isDark, toggleTheme } = useDarkTheme();

  return (
    <BrowserRouter>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <div className="min-h-screen bg-brand-darker text-slate-100 relative selection:bg-brand-blue selection:text-white">
        <CustomCursor />
        <ParticleBackground />
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Timeline />
          <Achievements />
          <Services />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
};

export default App;