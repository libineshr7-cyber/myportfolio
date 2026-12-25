import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';
import { skillCategories } from '../data/skills';

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'All Categories' },
    ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
  ];

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeFilter);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          tag="Skills"
          title="Technical Arsenal"
          subtitle="Core languages, frameworks, security tools, and infrastructure foundations I work with—documented honestly without arbitrary percentage bars."
        />

        {/* Skill Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          {filters.map((f) => {
            const selected = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(f.id)}
                className={`relative rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  selected
                    ? 'border-sky-400/60 text-sky-100'
                    : 'border-sky-400/20 bg-[#081020] text-slate-400 hover:border-sky-400/45 hover:text-slate-200'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-sky-500/20 shadow-[0_0_16px_rgba(14,165,233,0.22)]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <SkillCard key={category.id} category={category} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
