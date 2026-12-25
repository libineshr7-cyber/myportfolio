import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { About } from '../sections/About';
import { Achievements } from '../sections/Achievements';
import { Contact } from '../sections/Contact';
import { Experience } from '../sections/Experience';
import { Hero } from '../sections/Hero';
import { Projects } from '../sections/Projects';
import { Services } from '../sections/Services';
import { Skills } from '../sections/Skills';

export function Home() {
  const location = useLocation();
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="relative z-10"
    >
      <Hero />
      <InteractiveTerminal />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <Services onSelectService={setSelectedSubject} />
      <Contact prefilledSubject={selectedSubject} />
    </motion.main>
  );
}
