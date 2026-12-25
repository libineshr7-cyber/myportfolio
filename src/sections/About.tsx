import { motion } from 'framer-motion';
import { Cloud, Flag, GraduationCap, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function About() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          tag="About"
          title="Security Mindset. Engineering Discipline."
          subtitle="Understanding systems deeply enough to build them—and break them—responsibly."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="navy-card rounded-xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-slate-200">{profile.about.intro}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              {profile.about.focus}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-sky-400/15 bg-[#050a14]/80 p-4">
                <div className="flex items-center gap-2 text-sky-400">
                  <Flag className="h-4 w-4" />
                  <span className="font-mono text-xs font-semibold uppercase">CTF Engineering</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Creating realistic OSINT and web challenges that teach investigation methodology
                  over guesswork.
                </p>
              </div>
              <div className="rounded-lg border border-sky-400/15 bg-[#050a14]/80 p-4">
                <div className="flex items-center gap-2 text-cyan-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-mono text-xs font-semibold uppercase">Secure Builds</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Applying defensive principles—session trust, input validation, and least
                  privilege—into full-stack software.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="navy-card rounded-xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-sky-400 uppercase">Education</span>
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {profile.about.education.degree}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-300">
                {profile.about.education.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                {profile.about.education.period}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="navy-card rounded-xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-400">
                  <Cloud className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-cyan-400 uppercase">
                    Career Ambition
                  </span>
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    {profile.about.ambition}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {profile.about.ambitionDetail}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
