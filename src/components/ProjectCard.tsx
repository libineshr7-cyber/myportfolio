import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../data/projects';
import { GitHubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [mouse, setMouse] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse((m) => ({ ...m, active: false }))}
      className="navy-card navy-card-hover group relative flex flex-col overflow-hidden rounded-xl"
    >
      {/* Dynamic Mouse Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: mouse.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${mouse.x}px ${mouse.y}px, rgba(56, 189, 248, 0.12), transparent 60%)`,
        }}
      />

      <Link
        to={`/projects/${project.slug}`}
        className="relative z-10 block overflow-hidden border-b border-sky-400/15 bg-[#050a14]"
      >
        <img
          src={project.image}
          alt={`${project.title} architecture preview`}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="rounded-md border border-sky-400/35 bg-[#050a14]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-sm">
            {project.category}
          </span>
          {project.isConcept && (
            <span className="rounded-md border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-300 backdrop-blur-sm">
              Concept
            </span>
          )}
        </div>
      </Link>

      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-50 transition-colors group-hover:text-sky-300">
              <Link to={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
            <p className="mt-0.5 font-mono text-xs text-sky-400/90">{project.subtitle}</p>
          </div>
          <span className="shrink-0 rounded border border-slate-700/80 bg-[#050a14] px-2 py-0.5 font-mono text-[10px] text-slate-400">
            {project.status}
          </span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-sky-400/15 bg-sky-500/5 px-2 py-0.5 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-sky-400/30"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-sky-400/10 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-cyan-300"
          >
            Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="flex items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 transition-colors hover:text-sky-200"
              >
                Live
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition-colors hover:text-sky-300"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Repo
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
