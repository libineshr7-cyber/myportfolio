export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  tag: string;
}

export const profile = {
  logo: 'LRU.',
  name: 'Libinesh R U',
  fullName: 'LIBINESH R U',
  role: 'Cybersecurity + Developer',
  headline: 'Building. Securing. Exploring.',
  pillars: [
    { num: '01', label: 'Security' },
    { num: '02', label: 'Development' },
    { num: '03', label: 'Research' },
  ],
  availability: 'Open to Internships, Cloud Security & Collaborative Builds',
  summary:
    'Cybersecurity undergraduate and AI & Web Development enthusiast at Prathyusha Engineering College. Focused on email forensics, dynamic session trust monitoring, SOC automation, CTF platform engineering, and modern full-stack web apps.',
  about: {
    intro:
      'I am Libinesh R U, a B.E. Computer Science & Engineering (Cybersecurity) student at Prathyusha Engineering College (Autonomous), Tiruvallur. I bridge defensive security engineering—from RFC 5322 email forensics and SOC automation to session trust monitoring—with modern TypeScript and React development.',
    focus:
      'Across 20+ public repositories, I have built real-time security dashboards, Capture The Flag event platforms (XploitX 2.0 & XploitX International 2027), and student-focused web platforms deployed on Vercel.',
    education: {
      degree: 'B.E. CSE (Cybersecurity)',
      institution: 'Prathyusha Engineering College (Autonomous)',
      period: 'Expected 2029',
    },
    ambition: 'Cloud Security Engineer',
    ambitionDetail:
      'Focused on securing cloud-native infrastructure, IAM boundaries, automated SOC/SOAR pipelines, and zero-trust session architectures across AWS and Linux environments.',
  },
  contact: {
    email: 'libineshr7@gmail.com',
    phone: '9514159632',
    location: 'Tiruvallur / Chennai, India',
    github: 'https://github.com/libineshr7-cyber',
    linkedin: 'https://www.linkedin.com/in/libinesh-r-u-59496a370',
    resumePath: '/resume.pdf',
  },
  services: [
    {
      id: 'web-dev',
      title: 'Web Development',
      tag: '01 // FULL-STACK',
      description:
        'Modern, responsive web applications built with React, TypeScript, Vite, Tailwind CSS, and Express/Vercel serverless backends.',
      deliverables: ['Responsive UI', 'TypeScript architecture', 'Vercel deployment & SEO'],
    },
    {
      id: 'python-automation',
      title: 'Python & SOC Automation',
      tag: '02 // SCRIPTING',
      description:
        'Custom Python tooling for forensic email parsing, log ingestion, IOC enrichment, and automated security workflows.',
      deliverables: ['Forensic parsers', 'Threat intel lookups', 'CLI & API utilities'],
    },
    {
      id: 'osint-ctf',
      title: 'OSINT & CTF Platform Engineering',
      tag: '03 // OFFENSIVE LABS',
      description:
        'End-to-end Capture The Flag platforms and challenge design across OSINT, web exploitation, and digital forensics.',
      deliverables: ['Custom CTF challenges', 'Scoreboard & flag APIs', 'Event operations'],
    },
    {
      id: 'security-assessments',
      title: 'Authorized Security Assessments',
      tag: '04 // APPSEC',
      description:
        'Structured vulnerability assessments for web apps and APIs under explicit written authorization using Burp Suite and manual testing.',
      deliverables: ['OWASP-aligned findings', 'Reproduction steps', 'Remediation guidance'],
    },
    {
      id: 'technical-docs',
      title: 'Technical Documentation',
      tag: '05 // ARCHITECTURE',
      description:
        'Clear system architecture diagrams, security runbooks, threat model summaries, and engineering case studies.',
      deliverables: ['Architecture specs', 'Setup & API guides', 'Incident & audit reports'],
    },
  ] as ServiceItem[],
};
