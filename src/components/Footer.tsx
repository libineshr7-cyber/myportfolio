import { motion } from 'framer-motion';
import { ArrowUp, Mail, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { Logo } from './Logo';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 border-t border-sky-400/15 bg-[#050a14]/95"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Logo size="sm" showText={false} />
              <span className="font-display text-lg font-bold text-slate-50">
                Libinesh <span className="text-sky-400">R U</span>
              </span>
              <span className="h-3.5 w-px bg-sky-400/25" />
              <span className="font-mono text-xs text-slate-400">{profile.role}</span>
            </div>
            <p className="mt-2 flex items-center gap-2 font-mono text-xs text-slate-500">
              <Terminal className="h-3.5 w-3.5 text-sky-400/80" />
              Building. Securing. Exploring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0d182d] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0d182d] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Send Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0d182d] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <Link
              to="/resume"
              className="rounded-lg border border-sky-400/20 bg-[#0d182d] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              Resume
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 font-mono text-xs text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-500/20 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="blue-divider my-6" />

        <div className="flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} Libinesh R U. Engineered with React, TypeScript & Tailwind CSS.</p>
          <p className="font-mono text-[11px] text-slate-500">
            STATUS: <span className="text-emerald-400">ONLINE</span> // SECURE BUILD
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
