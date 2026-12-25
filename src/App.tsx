import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NetworkBackground } from './components/NetworkBackground';
import { PortfolioAssistant } from './components/PortfolioAssistant';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { Home } from './pages/Home';

const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails').then((m) => ({ default: m.ProjectDetails }))
);
const Resume = lazy(() => import('./pages/Resume').then((m) => ({ default: m.Resume })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense
        fallback={
          <div className="flex min-h-[70vh] items-center justify-center font-mono text-xs text-sky-400">
            Loading module...
          </div>
        }
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#050a14] bg-tech-grid text-slate-100">
        <ScrollProgress />
        <Preloader />
        <Cursor />
        <NetworkBackground />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <PortfolioAssistant />
      </div>
    </BrowserRouter>
  );
}
