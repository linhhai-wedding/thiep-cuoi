---
phase: 1
title: "Setup & Pending Content Schema"
status: pending
priority: P1
effort: "1.5h"
dependencies: []
---

# Phase 1: Setup & Pending Content Schema

## Overview
Scaffold a clean React + TypeScript + Vite + Tailwind CSS project inside `F:\Project\ghost project`, and centralize all wedding details, media paths, and bank QR data into a single strongly-typed config file with explicit `PENDING` placeholders.

## Requirements
- **Functional**:
  - Single-page static bundle buildable for GitHub Pages / Vercel / Cloudflare Pages.
  - Zero hardcoded couple/venue strings scattered across UI components; all editable fields live in `src/config/wedding.ts`.
  - Generic greeting mode enabled by default (no `?k=` URL query parsing required).
- **Non-functional**:
  - Fast initial load, clean TypeScript strict types, zero SSR/server dependency.

## Architecture
```
F:\Project\ghost project\
├── index.html                    # Meta tags, title, Google Fonts (Vietnamese)
├── public/
│   └── assets/
│       ├── textures/             # paper.webp, castle-bg.webp, envelope parts, florals
│       ├── photos/               # [PENDING] hero.jpg + gallery-01..N.webp
│       ├── audio/                # [PENDING] bgm.mp3
│       └── qr/                   # [PENDING] optional pre-generated QR images
├── src/
│   ├── config/wedding.ts         # Single source of truth (PENDING placeholders)
│   ├── types/wedding.ts          # TypeScript interfaces
│   ├── components/               # Modular UI sections
│   ├── lib/guestbook.ts          # Guestbook API adapter (Phase 4)
│   └── App.tsx
```

## Related Code Files
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`
- Create: `index.html`
- Create: `src/types/wedding.ts`
- Create: `src/config/wedding.ts`

## Implementation Steps
1. Initialize Vite + React + TypeScript + Tailwind CSS inside `F:\Project\ghost project` (keep `plans/` directory intact).
2. Install lightweight dependencies: `lucide-react` (UI icons), `@supabase/supabase-js` (if using Supabase for Guestbook in Phase 4).
3. Define `WeddingConfig` TypeScript interfaces in `src/types/wedding.ts`:
   - `couple`: `bride`, `groom`, `brideShort`, `groomShort`
   - `parents`: `brideSide` (`father`, `mother`, `address`), `groomSide` (`father`, `mother`, `address`)
   - `ceremony`: `title`, `solarDateISO`, `displayTime`, `receptionTime`, `lunarDateText`
   - `venue`: `name`, `address`, `note`, `googleMapsUrl`, `lat`, `lng`
   - `media`: `musicUrl`, `musicTitle`, `heroPhoto`, `galleryPhotos[]`
   - `gifts`: `enabled`, `accounts[]` (`role`, `name`, `bankId`, `bankName`, `accountNumber`)
   - `invitation`: `genericGreeting` (e.g. `"TRÂN TRỌNG KÍNH MỜI: QUÝ KHÁCH"`)
4. Populate `src/config/wedding.ts` with realistic Vietnamese placeholder values clearly tagged `[PENDING]` so every component renders properly during development.
5. Configure `vite.config.ts` with configurable `base` path (`./` or repo subpath for GitHub Pages compatibility).

## Success Criteria
- [ ] `npm run dev` starts cleanly with zero TypeScript errors.
- [ ] `npm run build` outputs a clean static `dist/` bundle.
- [ ] Updating any field in `src/config/wedding.ts` updates the entire UI without touching component JSX.

## Risk Assessment
- **GitHub Pages subpath asset breaks**: Using relative `./assets/...` or `import.meta.env.BASE_URL` helper prevents broken images/audio when hosted on `username.github.io/repo-name/`.
