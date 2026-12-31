# Portfolio Bart Luttels

Brutalist portfolio op https://bartluttels.nl. React 18 + Vite + TypeScript + Framer Motion, geen trackers, geen cookies, fonts self-hosted (Space Grotesk, JetBrains Mono, OFL).

- `npm install && npm run dev` voor lokaal werken
- `npm run build` bouwt naar `dist/`
- `/windjbuujels` stuurt door naar de chat op windjbuujels.bartluttels.nl (QR-code in De Windjbuujel), route in `nginx.conf`
- Docker: `Dockerfile` (node build, nginx op poort 80), deploy via Coolify bij push naar `main`

Beelden in `public/img` zijn AVIF + WebP, gegenereerd uit screenshots van publieke sites en gepubliceerde posts. Teksten en vertalingen in `src/i18n/text.ts`, portfolio-items in `src/data/projects.ts`, ervaring in `src/data/experience.ts`.
