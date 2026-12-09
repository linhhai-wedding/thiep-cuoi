---
phase: 5
title: "Pending Assets Testing & Deploy"
status: pending
priority: P2
effort: "1.5h"
dependencies: [1, 2, 3, 4]
---

# Phase 5: Pending Assets Testing & Deploy

## Overview
Create a streamlined handoff workflow for swapping in Group 1 (event details) & Group 2 (photos, music, VietQR) once ready, run cross-device visual/functional QA, and deploy the static bundle online.

## Requirements
- **Functional**:
  - Clear `README.md` checklist mapping every `[PENDING]` field in `src/config/wedding.ts` and `public/assets/`.
  - Automated build + TypeScript check passes cleanly.
  - Deployable via GitHub Pages (GitHub Actions workflow) or Vercel/Cloudflare Pages with zero manual server maintenance.
- **Non-functional**:
  - Photos compressed (`webp`, max width `1600px`, total page weight reasonable on 4G mobile).
  - Proper OpenGraph (`og:title`, `og:description`, `og:image`) tags in `index.html` so sharing the link on Zalo / Messenger / Facebook shows a clean wedding preview card.

## Related Code Files
- Create: `README.md` (step-by-step `[PENDING]` swap guide + Supabase setup + deploy steps)
- Create: `.github/workflows/deploy.yml` (optional GitHub Pages auto-deploy workflow)
- Modify: `index.html` (OpenGraph / Zalo link preview metadata)

## Implementation Steps
1. Add OpenGraph & Zalo/Messenger preview meta tags (`og:title`, `og:description`, `og:image`, `theme-color: #511419`) in `index.html`.
2. Write `README.md` with:
   - Exact checklist of Group 1 & Group 2 `[PENDING]` items to replace.
   - Image optimization guideline (e.g., Squoosh/Sharp to WebP <= 300KB per gallery photo).
   - Supabase setup steps (3 minutes).
   - GitHub Pages / Vercel deploy instructions.
3. Run pre-launch verification pass once real assets are added:
   - `npm run build` & `npm run preview`
   - Mobile viewport (`375×812`) & desktop (`1280×800`) layout check
   - Test Cover -> `"Mở thiệp"` -> Audio play/pause -> Gallery Lightbox -> Calendar link -> Map directions -> Guestbook submit + reload -> VietQR modal + Save QR.
4. Deploy to chosen static host (GitHub Pages or Vercel) and verify live HTTPS URL + Zalo link preview.

## Success Criteria
- [ ] Zero `[PENDING]` placeholders remain in `src/config/wedding.ts` or `index.html`.
- [ ] Production build passes with zero console errors across Chrome/Safari mobile & desktop.
- [ ] Live site loads under HTTPS, Guestbook saves/loads wishes from production DB, and VietQR scans accurately in banking apps.

## Risk Assessment
- **Large unoptimized wedding photos slowing mobile load**: Raw photographer JPEGs (5–15MB each) will stall mobile loading; enforce resizing/compressing to WebP (<300KB/photo) before final deploy.
- **Zalo / Messenger caching old preview image**: Add version query or clean `og:image` before sharing the link publicly.
