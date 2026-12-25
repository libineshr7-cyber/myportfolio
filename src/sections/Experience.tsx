import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { experienceTimeline } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          tag="Experience & Education"
          title="Technical Journey & Milestones"
          subtitle="Academic foundation, Capture The Flag operations, hackathon builds, and security engineering."
        />

        <div className="relative ml-3 pl-6 sm:ml-4 sm:pl-8 space-y-8">
          {/* Animated Vertical Spine */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-sky-400/60 via-cyan-400/35 to-transparent"
          />

          {experienceTimeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-sky-400 bg-[#050a14] shadow-[0_0_12px_rgba(56,189,248,0.5)]"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
              </span>

              <div className="navy-card navy-card-hover rounded-xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-sky-400">
                    {item.period}
                  </span>
                  <span className="rounded-md border border-sky-400/20 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                    {item.type}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-slate-50 sm:text-xl">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-slate-400">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

                <ul className="mt-4 space-y-1.5 border-t border-sky-400/10 pt-3">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
