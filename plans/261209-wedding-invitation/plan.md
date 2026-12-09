---
title: "Thiep Cuoi Online - Classic Dark Red & Cream"
description: "Interactive classic dark-red & cream wedding invitation site with persistent guestbook and centralized pending-data config"
status: pending
priority: P2
effort: 10h
branch: ""
tags: [frontend, wedding-invitation, react, vietqr, guestbook]
blockedBy: []
blocks: []
created: "2026-12-09T08:22:26.610Z"
createdBy: "ck:plan"
source: skill
---

# Thiep Cuoi Online - Classic Dark Red & Cream

## Overview

Build a responsive, single-page wedding invitation website matching the classic dark-red (`#511419` / `#590310`) and warm cream (`#fff7eb`) visual style of the reference site, enhanced with reliable audio controls, working map/directions, and a **real persistent Guestbook ("Sổ lưu bút")**.

### Scope Decisions Locked
- **Visual theme**: Keep reference palette, Vietnamese serif/script typography, paper textures, floral clusters, floating hearts, 3D photo gallery, and VietQR gift modal.
- **Guest personalization (`?k=...`)**: Not required (`chưa cần`); display a clean generic invitation greeting (*"Trân trọng kính mời Quý khách"*).
- **Guestbook ("Sổ lưu bút")**: Persist real wishes (`lưu lại đi`) using a lightweight serverless backend (Supabase free tier recommended; Google Sheets Apps Script fallback).
- **Pending inputs (Group 1 & Group 2)**: Couple/parents/date/venue details, wedding photos, background MP3, and VietQR bank details are marked `PENDING` and isolated in a single config file (`src/config/wedding.ts`) + `public/assets/` so the app can be built and previewed immediately with placeholders.

## Pending Inputs Checklist (To Supply Later)
- **Group 1 — Event Info**: Bride & Groom names, parents' names & hometowns, ceremony type (Lễ Vu Quy / Lễ Thành Hôn / Lễ Cưới), solar & lunar dates/times, venue name/address, Google Maps share URL & coordinates.
- **Group 2 — Media & Gift**: Hero polaroid photo, gallery photos (6–15 images), background `.mp3` track (name + audio file), Bride & Groom bank name / account number / account holder (or VietQR images).

## Phases

| Phase | Name | Status |
|-------|------|--------|
| 1 | [Setup & Pending Content Schema](./phase-01-setup-pending-content-schema.md) | Pending |
| 2 | [Design System & Cover Audio](./phase-02-design-system-cover-audio.md) | Pending |
| 3 | [Invitation Sections & VietQR](./phase-03-invitation-sections-vietqr.md) | Pending |
| 4 | [Persistent Guestbook Backend](./phase-04-persistent-guestbook-backend.md) | Pending |
| 5 | [Pending Assets Testing & Deploy](./phase-05-pending-assets-testing-deploy.md) | Pending |

## Dependencies

- Node.js 20+ & npm/pnpm
- Google Fonts (loaded via HTML/CSS with Vietnamese subset)
- Guestbook persistence provider (Supabase project URL + anon key, or Google Apps Script Web App URL)
- Static hosting target (GitHub Pages, Vercel, or Cloudflare Pages)

## Post-Plan Next Steps
- **Option A**: Start building immediately with placeholder `PENDING` data (`/ck:cook`) so layout, animations, and guestbook DB are ready before photos/info arrive.
- **Option B**: Supply Group 1 & Group 2 details first, then execute.
