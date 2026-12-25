import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { achievements } from '../data/certificates';

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          tag="Achievements"
          title="Events, CTFs & Credentials"
          subtitle="Verified participation, hands-on security labs, and technical community contributions."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="navy-card navy-card-hover rounded-xl p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-sky-400 uppercase">
                      {item.category} // {item.year}
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-100 sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {item.status}
                </span>
              </div>

              <p className="mt-2 font-mono text-xs text-slate-400">{item.issuer}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
