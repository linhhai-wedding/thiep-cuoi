---
phase: 2
title: "Design System & Cover Audio"
status: pending
priority: P1
effort: "2h"
dependencies: [1]
---

# Phase 2: Design System & Cover Audio

## Overview
Reproduce the classic dark-red & warm cream aesthetic (typography, textured paper canvas, floral accents, animations) and build the pre-open Cover Screen integrated with reliable background music playback.

## Requirements
- **Functional**:
  - Pre-open full-screen cover locks page scroll (`overflow-hidden`) until user clicks **"Mở thiệp"**.
  - Clicking **"Mở thiệp"** smoothly fades/slides open the cover, unlocks vertical scroll, and triggers background audio playback within the user gesture (satisfying mobile iOS/Android autoplay policies).
  - Persistent floating music toggle button (bottom-right or top-right) allowing guests to pause/resume music anytime, with graceful fallback if `[PENDING]` audio file is not yet provided.
- **Non-functional**:
  - Full Vietnamese diacritics support across all display, serif, and script fonts.
  - Responsive centered layout (`max-w-[480px]` mobile feel, `md:max-w-[900px]` desktop frame with subtle border `#51141922`).

## Architecture
- **Color Tokens** (in Tailwind theme / CSS variables):
  - `--bg-paper`: `#fff7eb` (warm cream)
  - `--burgundy-primary`: `#511419`
  - `--burgundy-deep`: `#590310`
  - `--cream-surface`: `#ece4d8`
  - `--gold-accent`: `#b58b2f`
- **Typography** (Google Fonts Vietnamese subsets):
  - Display / Couple Script: `The Nautigal`, `Viaoda Libre`
  - Serif Headings: `Cormorant Garamond`, `Lora`
  - Body / UI: `Montserrat`
- **Motion**:
  - Cover floating heart particles (lightweight CSS keyframes, `prefers-reduced-motion` aware).
  - Gentle `drFloat` (`translateY(0)` ↔ `-8px`) on decorative floral clusters and hero polaroid.

## Related Code Files
- Modify: `index.html`, `src/index.css`, `tailwind.config.ts`
- Create: `src/components/CoverOverlay.tsx`
- Create: `src/components/AudioPlayer.tsx`
- Create: `src/components/FloralDecoration.tsx`
- Create: `public/assets/textures/` (vector/SVG or optimized WebP botanical florals, paper grain texture, wax seal icon)

## Implementation Steps
1. Load `Cormorant Garamond`, `Viaoda Libre`, `The Nautigal`, `Lora`, and `Montserrat` (with `vietnamese` subset) in `index.html`.
2. Define color tokens, paper grain overlay CSS, and `@keyframes drFloat` / `@keyframes floatHeart` in `src/index.css`.
3. Create SVG/WebP decorative assets for paper texture, subtle architectural backdrop, botanical floral corners, and wax-seal heart crest (no broken hotlinks to external CDNs).
4. Build `CoverOverlay.tsx`:
   - Deep burgundy backdrop (`#590310`) with floating hearts.
   - Centered cream card (`#fff7eb`) framed by symmetrical floral sprays, wax-seal emblem, couple names, wedding date (`[PENDING]`), `"Thiệp Mời Cưới"`, and pill button **"Mở thiệp"**.
5. Build `AudioPlayer.tsx` exposed via ref/callback to `CoverOverlay`:
   - Starts playback inside the **"Mở thiệp"** click handler.
   - Displays a compact spinning disc / music note toggle button after cover dismissal.
   - Silently hides or disables if `musicUrl` is empty/placeholder.

## Success Criteria
- [ ] All Vietnamese characters render cleanly without fallback system font glitches.
- [ ] Page cannot scroll behind the cover before clicking **"Mở thiệp"**.
- [ ] Clicking **"Mở thiệp"** reliably unlocks scrolling and starts audio on desktop & mobile browsers.
- [ ] Floating music toggle pauses/resumes audio cleanly.

## Risk Assessment
- **External asset hotlinking**: Never hotlink images/audio from the reference repo (`luuquochai.github.io` or `cdn.chungdoi.com`); bundle self-owned SVG/WebP textures locally under `public/assets/textures/`.
- **Mobile Safari autoplay block**: Calling `audio.play()` synchronously inside the `"Mở thiệp"` `onClick` handler ensures Safari/Chrome treats it as user-initiated audio.
