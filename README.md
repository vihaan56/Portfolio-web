# Vihaan Chhabra — Digital Universe Portfolio

A cinematic, responsive 3D developer portfolio built with React, Vite, Three.js, React Three Fiber, Drei, Framer Motion, and GSAP.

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

## Before Launching (Placeholders to Replace)

All personal links and placeholders are centralized in `src/data/portfolio.js`:

1. **Email Address**: Set `PROFILE.emailPlaceholder` to your real email address (currently `null`).
2. **LinkedIn Profile**: Set `PROFILE.linkedinUrl` to your real LinkedIn URL (currently `null`).
3. **Resume PDF**: Place your real resume PDF at `public/resume.pdf` to enable direct downloads from the Hero CTA.
4. **Project GitHub Repositories**: Replace `githubUrl: null` on each project in `PROJECTS` with the exact repository URLs.
5. **Contact Form Backend**: Connect the form in `src/components/Contact.jsx` to a working backend or form service (e.g., Formspree, Web3Forms, or a custom API) if you want direct web submissions instead of `mailto:` / draft copy.
6. **Domain & Sitemap**: Update `public/robots.txt` and `public/sitemap.xml` with your production domain once deployed.
