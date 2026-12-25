import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Shield,
  Wrench,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { GitHubIcon } from '../components/SocialIcons';
import { projects } from '../data/projects';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="relative z-10 flex min-h-[75vh] items-center justify-center px-4 pt-24 pb-16">
        <div className="navy-card max-w-md rounded-xl p-8 text-center">
          <p className="font-mono text-xs text-sky-400">404 // CASE_STUDY_NOT_FOUND</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-50">Project Not Found</h1>
          <p className="mt-3 text-sm text-slate-400">
            The requested case study does not exist or has been moved.
          </p>
          <div className="mt-6 flex justify-center">
            <Button to="/#projects" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative z-10 pt-24 pb-20 sm:pt-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>

        {/* Header */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
              {project.category}
            </span>
            <span className="rounded-md border border-slate-700 bg-[#081020] px-3 py-1 font-mono text-xs text-slate-300">
              {project.status}
            </span>
            {project.isConcept && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                Honest Status: Product Concept
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-slate-50 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-sky-400 sm:text-base">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={project.githubUrl} external variant="primary">
              <GitHubIcon className="h-4 w-4" />
              View on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
            {project.demoUrl && (
              <Button href={project.demoUrl} external variant="secondary">
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>

        {/* Screenshot / Architecture Visual */}
        <div className="navy-card mt-10 overflow-hidden rounded-xl border border-sky-400/20">
          <img
            src={project.image}
            alt={`${project.title} interface and architecture`}
            className="w-full object-cover"
          />
        </div>

        {/* Problem & Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="navy-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-slate-50">Problem Statement</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.problem}</p>
          </div>
          <div className="navy-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-slate-50">Engineered Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.solution}</p>
          </div>
        </div>

        {/* Architecture & Technologies */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="navy-card rounded-xl p-6 lg:col-span-8">
            <div className="flex items-center gap-2 text-sky-400">
              <Layers className="h-4 w-4" />
              <h2 className="font-display text-xl font-bold text-slate-50">System Architecture</h2>
            </div>
            <ul className="mt-4 space-y-3">
              {project.architecture.map((layer) => (
                <li
                  key={layer}
                  className="flex items-start gap-2.5 rounded-lg border border-sky-400/15 bg-[#050a14]/80 p-3 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{layer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="navy-card rounded-xl p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-sky-400">
              <Wrench className="h-4 w-4" />
              <h2 className="font-display text-xl font-bold text-slate-50">Technologies</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Process, Challenges, Future */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="navy-card rounded-xl p-6">
            <h3 className="font-display text-lg font-bold text-slate-100">Development Process</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {project.developmentProcess.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="navy-card rounded-xl p-6">
            <h3 className="font-display text-lg font-bold text-slate-100">Challenges</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {project.challenges.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="navy-card rounded-xl p-6">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-cyan-400" />
              <h3 className="font-display text-lg font-bold text-slate-100">Future Improvements</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {project.futureImprovements.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-sky-400/15 pt-8">
          <Link
            to="/#projects"
            className="font-mono text-xs text-slate-400 hover:text-sky-300 transition-colors"
          >
            ← All Projects
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sky-300 hover:text-cyan-300 transition-colors"
          >
            Next: {nextProject.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.main>
  );
}
