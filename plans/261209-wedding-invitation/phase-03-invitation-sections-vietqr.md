---
phase: 3
title: "Invitation Sections & VietQR"
status: pending
priority: P1
effort: "3h"
dependencies: [1, 2]
---

# Phase 3: Invitation Sections & VietQR

## Overview
Implement all visual and interactive sections of the invitation: Hero Save The Date envelope + polaroid, Wedding Info card, 3D Photo Gallery + Lightbox, Countdown & Monthly Calendar, Venue Map & Directions, and the VietQR Gift Box Modal.

## Requirements
- **Functional**:
  - **Hero Banner**: `"SAVE THE DATE"`, open dark-red envelope with gold heart wax seal, tilted polaroid hero photo, couple names with oversized `&` watermark.
  - **Wedding Info Card**: Two-column Nhà Gái / Nhà Trai details, couple full names, ceremony title, solar + lunar date/time.
  - **3D Album Ảnh + Lightbox**: Smooth 3D perspective carousel (auto-play with pause-on-hover + Prev/Next controls + `X / N` counter); clicking opens full-screen Lightbox with keyboard (`Esc`, `←`, `→`) and bottom thumbnail strip.
  - **Countdown & Calendar**: Generic greeting (*"TRÂN TRỌNG KÍNH MỜI: QUÝ KHÁCH"*), live countdown (`Ngày / Giờ / Phút / Giây`), dynamic monthly calendar grid auto-computed from `ceremony.solarDateISO` with burgundy heart highlight on the wedding date, and **"Thêm vào lịch"** Google Calendar link.
  - **Venue & Map**: Venue card + reliable map embed (OpenStreetMap/Leaflet or Google Maps `q=lat,lng` embed without broken Place API keys) + **"Chỉ đường"** CTA button.
  - **Hộp Quà Mừng (VietQR Modal)**: Tilted red envelopes (`Nhấn Để Mở`) opening a modal displaying Bride & Groom bank cards, dynamic/static VietQR code (`img.vietqr.io/image/<BANK>-<ACC>-compact2.png` or custom QR image), **"Sao chép STK"**, and **"Lưu QR"** download button.
- **Non-functional**:
  - Touch-friendly swipe/tap on mobile; lazy-loading on gallery images.

## Related Code Files
- Create: `src/components/HeroSection.tsx`
- Create: `src/components/WeddingInfoSection.tsx`
- Create: `src/components/PhotoGallery.tsx`
- Create: `src/components/PhotoLightbox.tsx`
- Create: `src/components/CountdownCalendarSection.tsx`
- Create: `src/components/VenueMapSection.tsx`
- Create: `src/components/GiftBoxModal.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/App.tsx`

## Implementation Steps
1. Build `HeroSection.tsx` with layered envelope SVG/WebP, wax seal, floating floral spray, tilted polaroid card (`aspect-[3/4]`), and watermarked couple names.
2. Build `WeddingInfoSection.tsx` rendering Nhà Gái / Nhà Trai in a rounded `#511419` card with cream text (`#ece4d8`) and bottom-right floral overlay.
3. Build `PhotoGallery.tsx` + `PhotoLightbox.tsx`:
   - Compute 3D perspective offsets (`translateX`, `scale`, `rotateY`, `zIndex`, `opacity`) for active ±2 slides.
   - Support touch swipe, Prev/Next buttons, and auto-advance (pauses when Lightbox is open).
   - Lightbox supports Esc/Arrow keys, backdrop click close, and active-bordered thumbnail strip.
4. Build `CountdownCalendarSection.tsx`:
   - `useEffect` 1-second interval calculating remaining days/hours/minutes/seconds to `ceremony.solarDateISO` (displays `"Hôn lễ đang diễn ra / Đã diễn ra"` cleanly once past).
   - Dynamic calendar generator (`T2`–`CN`) for any month/year in `wedding.ts` with a heart SVG behind the wedding day.
   - Helper generating valid Google Calendar URL (`calendar.google.com/calendar/render?action=TEMPLATE...`).
5. Build `VenueMapSection.tsx`:
   - Avoid the `PERMISSION_DENIED` error seen in the reference site's Places embed by using standard `maps.google.com/maps?q=LAT,LNG&z=15&output=embed` (or OpenStreetMap iframe fallback when coordinates are `PENDING`) + **"Chỉ đường"** link.
6. Build `GiftBoxModal.tsx`:
   - Two tilted red envelope triggers with subtle sparkle accents.
   - Modal shows Bride & Groom bank details, renders VietQR (`https://img.vietqr.io/image/{bankId}-{accountNumber}-compact2.png` with fallback to local QR image), plus **"Sao chép STK"** (with copied toast) and **"Lưu QR"** (fetch blob + trigger download, fallback open new tab).

## Success Criteria
- [ ] All 6 sections render cleanly on `375px` mobile and `1280px` desktop with no horizontal overflow.
- [ ] Gallery carousel + Lightbox work smoothly via mouse, touch, and keyboard.
- [ ] Calendar dynamically highlights the configured wedding date and "Thêm vào lịch" opens pre-filled Google Calendar event.
- [ ] Map iframe loads without console `PERMISSION_DENIED` errors.
- [ ] VietQR modal opens/closes smoothly, copies account number, and downloads QR image.

## Risk Assessment
- **CORS on "Lưu QR" download**: Downloading external `img.vietqr.io` images via `fetch` may hit CORS depending on headers; mitigate by trying `fetch` -> Blob download first and falling back to `<a target="_blank" download>` or storing static QR PNGs locally in `public/assets/qr/`.
