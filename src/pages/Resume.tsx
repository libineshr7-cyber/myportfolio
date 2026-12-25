import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, FileText, Globe, Mail, Phone } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profile } from '../data/profile';

export function Resume() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative z-10 pt-24 pb-20 sm:pt-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Button href={profile.contact.resumePath} external variant="secondary">
              <ExternalLink className="h-4 w-4" />
              Open PDF
            </Button>
            <Button
              href={profile.contact.resumePath}
              download="Libinesh-R-U-Resume.pdf"
              variant="primary"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Online Resume Sheet */}
        <article className="navy-card mt-8 rounded-xl p-6 sm:p-10">
          <header className="border-b border-sky-400/20 pb-6">
            <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
              <FileText className="h-4 w-4" />
              RESUME // CLOUD SECURITY INTERN CANDIDATE
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1 font-mono text-sm text-sky-300">Cloud Security Intern Candidate</p>
            <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-sky-400" />
                {profile.contact.phone}
              </span>
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-300"
              >
                <Mail className="h-3.5 w-3.5 text-sky-400" />
                {profile.contact.email}
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-300"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-300"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-sky-400" />
                GitHub
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Cybersecurity undergraduate with foundational skills in Python, C, Linux/Kali Linux,
              and web development. Interested in cloud security, identity and access management, and
              secure application development. Seeking a Cloud Security Internship to apply current
              technical skills, strengthen cloud-security knowledge, and contribute to practical
              security work.
            </p>
          </section>

          {/* Education */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Education
            </h2>
            <div className="mt-3 space-y-3">
              <div className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    B.E. Computer Science and Engineering (Cybersecurity)
                  </h3>
                  <span className="font-mono text-xs text-sky-300">Expected 2029</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">Prathyusha Engineering College</p>
              </div>
              <div className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    Diploma in Computer Applications (DCA)
                  </h3>
                  <span className="font-mono text-xs text-emerald-300">90%</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">Trinity Software Technologies</p>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Technical Skills
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                ['Programming', 'Python, C'],
                ['Operating Systems', 'Linux, Kali Linux'],
                ['Web Technologies', 'React, TypeScript, Tailwind CSS'],
                ['Tools & Platforms', 'GitHub'],
                ['Career Interest', 'Cloud security, secure web applications, cybersecurity fundamentals'],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 p-3.5"
                >
                  <p className="font-mono text-xs font-semibold text-sky-300">{label}</p>
                  <p className="mt-1 text-xs text-slate-300">{val}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              Projects
            </h2>
            <div className="mt-3 space-y-3">
              {[
                {
                  slug: 'voltdefence',
                  title: 'VoltDefence – Dynamic Session Trust Monitoring',
                  desc: 'Security-focused web dashboard built around dynamic session trust monitoring using React, TypeScript, and Tailwind CSS.',
                },
                {
                  slug: 'hackhub',
                  title: 'HackHub – Student Events and Hackathon Platform',
                  desc: 'Student-focused platform for organizing and sharing department events and hackathon information.',
                },
                {
                  slug: 'mailtrace-ai',
                  title: 'Mailtrace AI – Email Threat Detection and Forensic Intelligence',
                  desc: 'Email-threat investigation platform involving threat detection, geolocation, and forensic intelligence.',
                },
              ].map((proj) => (
                <div
                  key={proj.slug}
                  className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 p-4"
                >
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="font-display text-base font-semibold text-slate-100 hover:text-sky-300"
                  >
                    {proj.title}
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{proj.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTF Experience & Cybersecurity Activities */}
          <section className="mt-8">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              CTF Experience & Cybersecurity Activities
            </h2>
            <div className="mt-3 space-y-3">
              <div className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-slate-100">
                    Z0d1ak CTF Qualifiers 2026 – Participant
                  </h3>
                  <span className="font-mono text-xs text-sky-300">Rank 138 / 1,253</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Represented Team Zero Tolerance and secured rank 138 among 1,253 participants.
                </p>
              </div>
              <div className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 p-4">
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  XploitX CTF – Tech Team
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Member of the XploitX CTF technical team.
                </p>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section className="mt-8">
            <h2 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
              <Globe className="h-3.5 w-3.5" />
              Languages
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {[
                'Tamil: Native / Mother Tongue',
                'English: Good Proficiency',
                'Malayalam: Understand and Speak',
              ].map((lang) => (
                <span
                  key={lang}
                  className="rounded-lg border border-sky-400/15 bg-[#050a14]/75 px-3.5 py-2 font-mono text-xs text-slate-300"
                >
                  {lang}
                </span>
              ))}
            </div>
          </section>
        </article>
      </div>
    </motion.main>
  );
}
