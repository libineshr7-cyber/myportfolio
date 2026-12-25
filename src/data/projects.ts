export type ProjectCategory = 'Cybersecurity' | 'SIH Project' | 'CTF' | 'Web Platform';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: string;
  isConcept?: boolean;
  summary: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  developmentProcess: string[];
  challenges: string[];
  futureImprovements: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: 'voltdefence',
    title: 'VoltDefence',
    subtitle: 'Dynamic Session Trust Monitoring',
    category: 'Cybersecurity',
    status: 'Active Build',
    summary:
      'Security Operations dashboard built with JavaScript and Chart.js to proactively monitor session trust, detect anomalies, analyze risks, and visualize live stream data.',
    image: '/projects/voltdefence.svg',
    technologies: ['JavaScript', 'HTML/CSS', 'Chart.js', 'Session Telemetry', 'Risk Analytics'],
    githubUrl: 'https://github.com/libineshr7-cyber/voltdefence26',
    overview:
      'VoltDefence is a responsive Security Operations Platform designed to move beyond static login checks. It monitors active sessions, visualizes trust analytics in real time, and surfaces alerts when session risk rises.',
    problem:
      'Traditional web applications validate a session token only at issuance. If a token is stolen via XSS or network interception, attackers can impersonate legitimate users until expiry.',
    solution:
      'VoltDefence provides a dynamic sidebar dashboard with Active Sessions, Trust Analytics, and Alerts & Risks views powered by Chart.js to inspect session trust scores and anomalous behavior.',
    architecture: [
      'Session Telemetry View: Tracks active session states and contextual trust indicators.',
      'Trust Analytics Engine: Visualizes rolling trust scores and risk trends via Chart.js.',
      'Alerts & Risks Module: Highlights suspicious transitions and anomalous session events.',
      'Responsive SecOps UI: Clean dark interface optimized for rapid triage.',
    ],
    developmentProcess: [
      'Modeled session hijacking and token replay indicators.',
      'Built modular dashboard views for Active Sessions, Trust Analytics, and Alerts.',
      'Integrated Chart.js for live visual risk telemetry.',
    ],
    challenges: [
      'Presenting multi-metric session trust data cleanly without cluttering the analyst view.',
      'Keeping dashboard updates responsive with vanilla JS state management.',
    ],
    futureImprovements: [
      'Connect to a live Express/Redis backend for distributed session revocation.',
      'Add WebAuthn step-up verification triggers.',
    ],
  },
  {
    slug: 'mailtrace-ai',
    title: 'Mailtrace AI',
    subtitle: 'Enterprise Forensic Email Analysis Platform',
    category: 'SIH Project',
    status: 'Working Product',
    summary:
      'Real-time RFC 5322 MIME dissector with cryptographic hashing, live DNS SPF/DKIM/DMARC evaluation, IOC extraction, threat intel lookups (URLhaus, ThreatFox, IP-API), and SQLite dossier storage.',
    image: '/projects/mailtrace-ai.svg',
    technologies: ['TypeScript', 'Python', 'SQLite', 'RFC 5322', 'URLhaus & ThreatFox'],
    githubUrl: 'https://github.com/libineshr7-cyber/mailtrace.ai',
    overview:
      'Mailtrace AI is a real-time forensic email analysis platform with zero synthetic/mock data. It dissects raw .eml/.msg MIME streams, verifies DNS authentication records, and enriches extracted IOCs against live threat intelligence feeds.',
    problem:
      'Security analysts and responders waste critical time manually inspecting raw email headers, tracing SMTP hops, and cross-checking URLs and hashes across separate threat intel portals.',
    solution:
      'A unified forensic pipeline that parses RFC 5322 headers, runs live DNS SPF/DKIM/DMARC checks, queries URLhaus, ThreatFox, and IP-API GeoIP, and stores persistent investigation dossiers in SQLite.',
    architecture: [
      'Live Email Ingress: Accepts .eml, .msg, and raw RFC 822 MIME streams.',
      'MIME & Crypto Dissector: Extracts headers, attachments, and SHA-256 hashes.',
      'DNS & Threat Intel Enrichment: Live SPF/DKIM/DMARC + URLhaus, ThreatFox, IP-API GeoIP.',
      'SQLite Dossier Store: Persists structured forensic reports for case tracking.',
    ],
    developmentProcess: [
      'Built an RFC-compliant MIME parser and cryptographic attachment hasher.',
      'Integrated live external threat intel APIs for zero-mock IOC enrichment.',
      'Designed an analyst-focused TypeScript frontend and persistent SQLite dossier layer.',
    ],
    challenges: [
      'Parsing malformed or obfuscated MIME boundaries commonly found in phishing payloads.',
      'Orchestrating multiple live DNS and threat-intel lookups without blocking triage.',
    ],
    futureImprovements: [
      'Add STIX/TAXII threat feed export and batch .eml queue processing.',
      'Support automated YARA rule scanning on extracted attachments.',
    ],
  },
  {
    slug: 'xploitx',
    title: 'XploitX CTF',
    subtitle: 'XploitX 2.0 & International 2027 CTF Platform',
    category: 'CTF',
    status: 'Live Platform',
    summary:
      'Official Cybersecurity CTF & Hackathon platforms built for the Department of Cyber Security, Prathyusha Engineering College—featuring Express 5 serverless APIs, Three.js 3D scenes, and OSINT/Web tracks.',
    image: '/projects/xploitx.svg',
    technologies: ['Python', 'Express 5', 'Three.js', 'Vercel Serverless', 'OSINT & CTF'],
    githubUrl: 'https://github.com/libineshr7-cyber/Xploitx2027',
    demoUrl: 'https://xploitx-2027-sepia.vercel.app',
    overview:
      'Encompasses both XploitX 2.0 (ctf-sitex) and XploitX International 2027—the official Capture The Flag and hackathon platforms hosted by the Department of Cyber Security at Prathyusha Engineering College.',
    problem:
      'Departmental CTF and hackathon events need reliable registration, challenge delivery, and scoreboard infrastructure that handles concurrent student traffic without downtime.',
    solution:
      'Built dual-purpose event and CTF platforms pairing a clean frontend (including Three.js tactical WebGL scenes in XploitX 2.0) with a modular Express 5 backend deployed on Vercel Serverless Functions.',
    architecture: [
      'Frontend Layer: Static high-speed event & challenge UI with Three.js WebGL scenes.',
      'Express 5 Serverless API: Handles event routes, challenges, and team submissions.',
      'Challenge Tracks: Categorized labs across OSINT, Web Exploitation, and Forensics.',
    ],
    developmentProcess: [
      'Architected frontend and Express 5 backend for seamless Vercel Serverless deployment.',
      'Authored and playtested OSINT and web challenges with the Department of Cyber Security.',
      'Deployed live production builds for student participants.',
    ],
    challenges: [
      'Adapting Express routing cleanly between local development and Vercel Serverless Functions.',
      'Balancing rich 3D WebGL atmosphere with fast page load times.',
    ],
    futureImprovements: [
      'Add per-team dynamic Docker challenge instances.',
      'Publish an open archive of post-event challenge writeups.',
    ],
  },
  {
    slug: 'nxtgen-soc',
    title: 'NxtGen SOC',
    subtitle: 'Security Operations Center & Automated SOAR',
    category: 'Cybersecurity',
    status: 'Active Build',
    summary:
      '24/7 Security Operations Center prototype in Python featuring real-time attack ingestion, automated SOAR quarantine workflows, and incident investigation.',
    image: '/projects/voltdefence.svg',
    technologies: ['Python', 'SOAR Automation', 'Log Ingestion', 'Incident Response'],
    githubUrl: 'https://github.com/libineshr7-cyber/SOC',
    overview:
      'NxtGen SOC is a Python-driven Security Operations Center project built to ingest live application telemetry, detect attack patterns, and trigger automated SOAR quarantine actions.',
    problem:
      'Small teams and student web applications lack centralized visibility into brute-force, injection, and anomalous traffic patterns.',
    solution:
      'Created an ingestion and automated response pipeline that correlates application logs, flags suspicious actors, and executes containment workflows.',
    architecture: [
      'Log Ingestion Collector: Streams application and web server events.',
      'Detection Rules Engine: Identifies suspicious patterns and high-risk requests.',
      'SOAR Quarantine Module: Automates blocking and incident ticket generation.',
    ],
    developmentProcess: [
      'Integrated telemetry ingestion against a sample PHP/MySQL web application.',
      'Implemented automated response playbooks in Python.',
    ],
    challenges: [
      'Reducing false-positive blocks during automated SOAR quarantine.',
    ],
    futureImprovements: [
      'Add Syslog/CEF output and Slack/Discord webhook alerting.',
    ],
  },
  {
    slug: 'hackhub',
    title: 'HackHub',
    subtitle: 'Department Hackathon & Teammate Matching Platform',
    category: 'Web Platform',
    status: 'Live on Vercel',
    summary:
      'Mobile-first student platform to discover hackathons, post events, find teammates via skill-matching, and track registration deadlines.',
    image: '/projects/xploitx.svg',
    technologies: ['JavaScript', 'HTML/CSS', 'Skill Matching', 'Vercel'],
    githubUrl: 'https://github.com/libineshr7-cyber/hackhub',
    demoUrl: 'https://hackhub-sigma.vercel.app',
    overview:
      'HackHub helps engineering students discover upcoming hackathons, form balanced teams using skill-matching percentages, and never miss registration deadlines.',
    problem:
      'Students often miss hackathon deadlines or struggle to find teammates with complementary frontend, backend, and security skills.',
    solution:
      'Built a mobile-first event hub with instant event posting, deadline tracking, bookmarking, and a Find Team skill-matching workflow.',
    architecture: [
      'Event Discovery Feed: Filterable hackathons with deadline countdowns.',
      'Find Team Engine: Matches students based on complementary technical skills.',
      'Moderation & Reporting: Allows students to flag outdated or problematic listings.',
    ],
    developmentProcess: [
      'Designed mobile-first UX around rapid team formation.',
      'Deployed live on Vercel and Render for student testing.',
    ],
    challenges: [
      'Keeping event feeds fast and readable on mobile screens.',
    ],
    futureImprovements: [
      'Add college-verified SSO and real-time team chat.',
    ],
  },
  {
    slug: 'smartbus',
    title: 'SmartBus (RouteX)',
    subtitle: 'Smart Bus Tracking & Transit UI',
    category: 'Web Platform',
    status: 'Live Prototype',
    summary:
      'TypeScript and React transit tracking application designed from a custom Figma system to visualize bus routes, live stops, and commuter schedules.',
    image: '/projects/routex.svg',
    technologies: ['TypeScript', 'React', 'Vite', 'Figma Design', 'Vercel'],
    githubUrl: 'https://github.com/libineshr7-cyber/smartbus',
    demoUrl: 'https://smartbus-eight-rho.vercel.app',
    overview:
      'SmartBus translates a custom Figma transit design system into a working TypeScript + React web application for tracking bus routes and commuter schedules.',
    problem:
      'Campus and city commuters lack a clean, unified interface to check route stops and estimated arrival windows on mobile.',
    solution:
      'Designed the interface in Figma and implemented it in TypeScript/React with responsive route cards and deployed it live on Vercel.',
    architecture: [
      'Route State Layer: Manages bus corridors, stop sequences, and schedule windows.',
      'Commuter UI: Clean, high-contrast TypeScript components built with Vite.',
    ],
    developmentProcess: [
      'Prototyped the Smart Bus Tracking System UI in Figma.',
      'Converted the design into a live TypeScript/Vite app on Vercel.',
    ],
    challenges: [
      'Structuring multi-stop route data cleanly for mobile viewports.',
    ],
    futureImprovements: [
      'Integrate live GPS telemetry feeds via WebSockets.',
    ],
  },
];
