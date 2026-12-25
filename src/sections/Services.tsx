import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleEnquire = (title: string) => {
    onSelectService?.(`Enquiry: ${title}`);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          tag="Services"
          title="Freelance & Technical Services"
          subtitle="Available for focused engineering builds, automation scripts, CTF labs, and authorized security assessments."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="navy-card navy-card-hover flex flex-col justify-between rounded-xl p-5 sm:p-6"
            >
              <div>
                <span className="font-mono text-[11px] tracking-wider text-sky-400">
                  {service.tag}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-50">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-sky-400/10 pt-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 font-mono text-xs text-slate-300">
                      <span className="h-1 w-1 rounded-full bg-cyan-400" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleEnquire(service.title)}
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-300 transition-colors hover:text-cyan-300 cursor-pointer"
              >
                Request {service.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
