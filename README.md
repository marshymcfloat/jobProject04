# Tømrer Fjellheim AS

Marketing website for **Tømrer Fjellheim AS** — a carpentry workshop in Mjøndalen, Norway. Single-page React application with full Norwegian / English translation, scroll-jacked GSAP animations, Lenis smooth scroll, and a brutalist "Raw Matter" art direction.

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** (custom RAW MATTER design tokens — `char` / `bone` / `tannin` / `rust` palette)
- **GSAP + ScrollTrigger** for scroll-jacked sections
- **Lenis** smooth scroll, bridged to GSAP's ticker so ScrollTrigger stays in sync
- **i18next + react-i18next** for `no` / `en` translation, persisted to `localStorage`

## Develop

```bash
npm install
npm run dev      # dev server on port 8080
npm run build    # production build
npm run preview  # preview the production build
```

## Deploy

Designed for Vercel — the included `vercel.json` rewrites all routes to `index.html` so the SPA's client-side router handles deep links.
