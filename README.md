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

## Profile and contact

Set `PROFILE.instagramUrl`, `PROFILE.linkedinUrl` and `PROFILE.portraitUrl` in `src/data/portfolio.js`. Use a path such as `/portrait.webp` for a file in `public/`. Empty values stay hidden. Only set `PROFILE.publicEmail` if the address should be displayed publicly.

The contact form posts to `api/contact.js`. Set the server-only Vercel variables `CONTACT_RECIPIENT` and `RESEND_API_KEY` and redeploy. Set `CONTACT_FROM` for a verified Resend domain. The default onboarding sender is for testing with your own account email. Submit a test message and verify receipt and reply-to. A provider acknowledgement alone does not prove inbox delivery.

Run `node --test tests/contact.test.js` for offline validation. Use `vercel dev` to run the API locally. Vite preview only serves the frontend.
