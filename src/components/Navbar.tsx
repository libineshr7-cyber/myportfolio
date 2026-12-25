import { motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useActiveSection } from '../hooks/useActiveSection';
import { Logo } from './Logo';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(navLinks.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(location.pathname);
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    setMobileOpen(false);
  }

  const handleSectionClick = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-sky-400/20 bg-[#050a14]/88 backdrop-blur-md shadow-[0_8px_30px_rgba(2,6,23,0.65)]'
          : 'border-b border-sky-400/10 bg-[#050a14]/50 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <Logo size="md" showText />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-sky-200' : 'text-slate-300 hover:text-sky-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-md border border-sky-400/30 bg-sky-500/15"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop Resume Action */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-300 transition-all hover:border-sky-400 hover:bg-sky-500/20"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-sky-400/25 bg-[#0d182d] p-2 text-slate-200 hover:border-sky-400/60 hover:text-sky-300 cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sky-400/15 bg-[#050a14]/96 backdrop-blur-lg px-4 py-4">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-300 border border-sky-400/30'
                      : 'text-slate-300 hover:bg-sky-500/10 hover:text-sky-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <Link
              to="/resume"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-sky-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-sky-300"
            >
              <FileText className="h-4 w-4" />
              View & Download Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
