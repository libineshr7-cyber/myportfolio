export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    code: 'LANG_CORE',
    description: 'Core languages used across security platforms, forensic parsers, and web backends.',
    items: [
      { name: 'Python', detail: 'SOC automation, RFC 5322 email forensics, CTF & OSINT tooling' },
      { name: 'TypeScript & JavaScript', detail: 'Full-stack web apps, Express APIs, interactive security UIs' },
      { name: 'C & Java', detail: 'Systems fundamentals, file encryption utilities, and academic coursework' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: 'UI_STACK',
    description: 'Component-driven interfaces with strict type safety, data visualization, and fast builds.',
    items: [
      { name: 'React & Vite', detail: 'Interactive dashboards, SPA routing, and optimized production bundles' },
      { name: 'Tailwind CSS', detail: 'Responsive dark-mode layouts and design systems' },
      { name: 'Chart.js & Three.js', detail: 'Real-time security telemetry charts and 3D WebGL scenes' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    code: 'SEC_OPS',
    description: 'Hands-on offensive testing, forensic intelligence, and defensive security operations.',
    items: [
      { name: 'Email Forensics & IOCs', detail: 'MIME dissection, SPF/DKIM/DMARC validation, URLhaus & ThreatFox lookups' },
      { name: 'Kali Linux & Burp Suite', detail: 'HTTP interception, web vulnerability testing, and security labs' },
      { name: 'OSINT & CTF Engineering', detail: 'Challenge authoring and platform operations for XploitX CTF' },
      { name: 'SOC & SOAR Concepts', detail: 'Attack ingestion, session trust scoring, and automated quarantine' },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    code: 'SYS_ENV',
    description: 'Daily command-line proficiency and environment administration across platforms.',
    items: [
      { name: 'Linux', detail: 'Shell scripting, permissions, process inspection, and server workflows' },
      { name: 'Windows', detail: 'PowerShell workflows, system diagnostics, and local dev environments' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Backend',
    code: 'DEV_UTILS',
    description: 'Version control, lightweight databases, serverless APIs, and portable CLI tools.',
    items: [
      { name: 'Git & GitHub', detail: 'Repository management, branching, and open-source publishing' },
      { name: 'Express 5 & SQLite', detail: 'REST backends, serverless functions, and persistent dossier storage' },
      { name: 'Termux', detail: 'Portable Linux terminal utilities and mobile scripting' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    code: 'CLOUD_SEC',
    description: 'Foundational cloud security and production web deployment workflows.',
    items: [
      { name: 'AWS Fundamentals', detail: 'IAM concepts, VPC networking basics, EC2 & S3 security hygiene' },
      { name: 'Vercel', detail: 'Production static & serverless deployments with HTTPS and security headers' },
    ],
  },
];
