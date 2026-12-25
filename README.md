# Libinesh R U — Cybersecurity + Developer Portfolio

Production-ready personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

## Stack
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router (`/` single-page experience, `/projects/:slug`, `/resume`, `*` 404)
- **Motion:** Framer Motion + GSAP ScrollTrigger (respects `prefers-reduced-motion`)
- **Icons:** Lucide React

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Configuration
- Update personal links, email, and bio in `src/data/profile.ts`
- Replace `public/resume.pdf` with your latest resume PDF if needed
- Optionally set `VITE_CONTACT_ENDPOINT` in `.env` for serverless contact form delivery
