export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: 'CTF' | 'Hackathon' | 'Workshop' | 'Engineering';
  year: string;
  description: string;
  status: 'Live' | 'Verified' | 'Completed' | 'Shipped';
}

export const achievements: AchievementItem[] = [
  {
    id: 'z0d1ak-ctf-2026',
    title: 'Z0d1ak CTF Qualifiers 2026 — Rank 138 / 1,253',
    issuer: 'Team Zero Tolerance',
    category: 'CTF',
    year: '2026',
    description:
      'Represented Team Zero Tolerance in Z0d1ak CTF Qualifiers 2026 and secured rank 138 among 1,253 participants.',
    status: 'Verified',
  },
  {
    id: 'dca-trinity',
    title: 'Diploma in Computer Applications (DCA) — 90%',
    issuer: 'Trinity Software Technologies',
    category: 'Engineering',
    year: 'Completed',
    description:
      'Completed Diploma in Computer Applications with 90% aggregate, strengthening foundational programming and computing skills.',
    status: 'Completed',
  },
  {
    id: 'xploitx-live',
    title: 'XploitX 2.0 & XploitX International 2027 Platforms',
    issuer: 'Department of Cyber Security, Prathyusha Engineering College',
    category: 'CTF',
    year: '2025 — 2026',
    description:
      'Architected and deployed the official department CTF & hackathon platforms (xploitxctf.me & Vercel) with Express 5 serverless APIs and custom challenge tracks.',
    status: 'Live',
  },
  {
    id: 'mailtrace-sih',
    title: 'Mailtrace AI — Real-Time Email Forensics',
    issuer: 'SIH & Security Engineering',
    category: 'Hackathon',
    year: '2025 — 2026',
    description:
      'Engineered a zero-mock RFC 5322 email forensic analyzer integrating live DNS auth validation, URLhaus, ThreatFox, and SQLite dossier persistence.',
    status: 'Shipped',
  },
  {
    id: 'secops-suite',
    title: 'VoltDefence & NxtGen SOC Tooling',
    issuer: 'Independent Cybersecurity Research',
    category: 'Engineering',
    year: '2025 — 2026',
    description:
      'Built dynamic session trust monitoring (VoltDefence) and Python-based SOC attack ingestion with automated SOAR quarantine workflows.',
    status: 'Verified',
  },
  {
    id: 'vercel-deployments',
    title: 'Full-Stack Production Deployments (HackHub & SmartBus)',
    issuer: 'GitHub & Vercel',
    category: 'Engineering',
    year: '2025 — 2026',
    description:
      'Designed in Figma and shipped multiple TypeScript/React & JavaScript web applications to production with live public endpoints.',
    status: 'Live',
  },
];
