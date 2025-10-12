# Leadership Cards – Base

Production-ready Vite + React + TS + Tailwind + Supabase + Router + TanStack Query + i18n + Framer Motion.

## Setup

1. pnpm i
2. .env aus .env.example kopieren und VITE*SUPABASE*\* setzen
3. pnpm dev

## Quality

- ESLint/Prettier, strict TS
- Husky pre-commit (lint-staged)

## Deploy (Vercel)

- Repo mit Vercel verknüpfen
- Environment Variables (VITE\_\*) setzen
- PRs erzeugen Preview Deployments automatisch

## i18n

- JSON unter /public/locales/{de|en}/common.json
- Language Switch im Header, persistiert (falls eingeloggt) zu user_profiles.preferred_language

## Security/DSGVO

- Nur VITE\_\* im Frontend
- Cookie-Banner: nur essenzielle Cookies, Analytics opt-in Platzhalter

## Nächste Schritte

- Auth Pages (Register/Reset) und Routen schützen
- DB-Schema + RLS (siehe Projekt-Briefing)
- Cards & Streak Features implementieren
