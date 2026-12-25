export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'Education' | 'Cybersecurity' | 'Hackathon' | 'Development';
  description: string;
  highlights: string[];
}

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'be-cybersecurity',
    period: 'Expected 2029',
    title: 'B.E. CSE (Cybersecurity)',
    organization: 'Prathyusha Engineering College (Autonomous), Tiruvallur',
    type: 'Education',
    description:
      'Pursuing undergraduate engineering in Computer Science with specialization in Cybersecurity, building strong foundations in networks, operating systems, cryptography, and secure software design.',
    highlights: [
      'Active builder in the Department of Cyber Security technical community',
      'Diploma in Computer Applications (DCA) — Trinity Software Technologies (90%)',
    ],
  },
  {
    id: 'z0d1ak-ctf',
    period: '2026',
    title: 'Z0d1ak CTF Qualifiers 2026 — Participant',
    organization: 'Team Zero Tolerance',
    type: 'Cybersecurity',
    description:
      'Competed in Z0d1ak CTF Qualifiers 2026 representing Team Zero Tolerance across web, OSINT, and forensic challenges.',
    highlights: [
      'Secured Rank 138 among 1,253 participants',
    ],
  },
  {
    id: 'xploitx-platform',
    period: '2025 — 2026',
    title: 'CTF Platform Engineer & Event Organizer',
    organization: 'XploitX 2.0 & XploitX International 2027 (PEC)',
    type: 'Cybersecurity',
    description:
      'Engineered the official Capture The Flag and hackathon web platforms for the Department of Cyber Security at Prathyusha Engineering College.',
    highlights: [
      'Built Express 5 serverless backends on Vercel and tactical Three.js Warzone UIs',
      'Authored and validated OSINT, web exploitation, and forensics CTF challenges',
    ],
  },
  {
    id: 'mailtrace-forensics',
    period: '2025 — 2026',
    title: 'Forensic Security Developer — Mailtrace AI',
    organization: 'Smart India Hackathon & Independent Research',
    type: 'Hackathon',
    description:
      'Built Mailtrace AI, a zero-mock enterprise email forensic platform performing live RFC 5322 MIME dissection, DNS SPF/DKIM/DMARC checks, and threat-intel lookups.',
    highlights: [
      'Integrated live URLhaus, ThreatFox, and IP-API GeoIP enrichment with SQLite dossier storage',
      'Engineered cryptographic attachment hashing and hop-by-hop SMTP trace analysis',
    ],
  },
  {
    id: 'secops-fullstack',
    period: '2025 — 2026',
    title: 'Security & Full-Stack Builder',
    organization: 'VoltDefence, NxtGen SOC, HackHub & SmartBus',
    type: 'Development',
    description:
      'Shipped 20+ public GitHub repositories spanning SecOps dashboards, Python SOAR automation, and student-centric React/TypeScript web apps deployed on Vercel.',
    highlights: [
      'Built VoltDefence for dynamic session trust monitoring and NxtGen SOC for automated quarantine',
      'Deployed live TypeScript/JavaScript platforms including HackHub and SmartBus on Vercel',
    ],
  },
];
