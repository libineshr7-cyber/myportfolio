import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { type ProjectCategory, projects } from '../data/projects';

const categories: ('All' | ProjectCategory)[] = [
  'All',
  'Cybersecurity',
  'SIH Project',
  'CTF',
  'Web Platform',
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          tag="Projects"
          title="Selected Engineering & Security Work"
          subtitle="Security tools, hackathon prototypes, CTF platforms, and web applications—each with full architectural breakdowns."
        />

        {/* Project Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  active
                    ? 'border-sky-400/60 text-sky-100'
                    : 'border-sky-400/20 bg-[#081020] text-slate-400 hover:border-sky-400/45 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-sky-500/20 shadow-[0_0_16px_rgba(14,165,233,0.22)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
