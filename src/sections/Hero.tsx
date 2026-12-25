import { motion } from 'framer-motion';
import {
  ArrowDown,
  Check,
  Copy,
  Download,
  FolderGit2,
  Mail,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { ScrambleText } from '../components/ScrambleText';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profile } from '../data/profile';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.16),transparent_65%)] blur-2xl"
      />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary Identity Column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-emerald-300">{profile.availability}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="font-mono text-xs tracking-[0.22em] text-sky-400 uppercase sm:text-sm"
            >
              {profile.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-6xl lg:text-7xl"
            >
              {profile.fullName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="mt-3 bg-gradient-to-r from-sky-300 via-cyan-300 to-sky-400 bg-clip-text font-display text-xl font-semibold text-transparent sm:text-3xl"
            >
              <ScrambleText text={profile.headline} delayMs={300} />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {profile.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button variant="primary" onClick={scrollToProjects}>
                <FolderGit2 className="h-4 w-4" />
                Explore Projects
              </Button>
              <Button
                variant="secondary"
                href={profile.contact.resumePath}
                download="Libinesh-R-U-Resume.pdf"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
            </motion.div>

            {/* Socials & Copy Email */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/20 bg-[#0d182d]/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
              >
                <GitHubIcon className="h-4 w-4 text-sky-400" />
                GitHub
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/20 bg-[#0d182d]/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
              >
                <LinkedInIcon className="h-4 w-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Email"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/20 bg-[#0d182d]/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/60 hover:text-sky-300"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-[#050a14]/90 px-3 py-2 font-mono text-xs text-slate-400 transition-colors hover:border-sky-400/50 hover:text-sky-300 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-sky-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Terminal / Pillars Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="lg:col-span-4"
          >
            <div className="navy-card rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-sky-400/15 pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-sky-400" />
                  <span className="font-mono text-xs text-slate-300">sys.identity</span>
                </div>
                <span className="font-mono text-[11px] text-sky-400">v2.0</span>
              </div>

              <div className="mt-4 space-y-3">
                {profile.pillars.map((p, idx) => (
                  <motion.div
                    key={p.num}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.35 + idx * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between rounded-lg border border-sky-400/15 bg-[#050a14]/80 px-4 py-3 transition-colors hover:border-sky-400/45"
                  >
                    <span className="font-mono text-xs font-semibold text-sky-400">{p.num}</span>
                    <span className="font-display text-sm font-semibold text-slate-100">
                      {p.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-sky-400/15 bg-[#050a14]/90 p-3.5 font-mono text-xs leading-relaxed text-slate-400">
                <p>
                  <span className="text-sky-400">$</span> target_role=
                  <span className="text-cyan-300">"Cloud Security Engineer"</span>
                </p>
                <p className="mt-1">
                  <span className="text-sky-400">$</span> degree=
                  <span className="text-slate-300">"B.E. CSE Cybersecurity"</span>
                  <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-sky-400 align-middle" />
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-14 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[11px] tracking-widest text-slate-500 uppercase transition-colors hover:text-sky-400"
          >
            <span>Scroll</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-sky-400/80" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
