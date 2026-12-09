---
phase: 4
title: "Persistent Guestbook Backend"
status: pending
priority: P1
effort: "2h"
dependencies: [1, 3]
---

# Phase 4: Persistent Guestbook Backend

## Overview
Implement a real, persistent **Sổ Lưu Bút (Guestbook)** so guests can submit wishes that are saved and displayed for everyone—fixing the broken static-only behavior on the reference site.

## Requirements
- **Functional**:
  - Guest submits `name` (required, 1–60 chars) + `message` (required, 2–500 chars).
  - Wishes load automatically on page load, sorted newest-first, with formatted Vietnamese timestamp.
  - Newly submitted wish appears immediately in the list with loading & success/error feedback.
  - Optional: lightweight quick-wish preset chips (3–4 sweet templates guests can tap to prefill, replacing the non-working AI button on the static reference site cleanly without needing paid AI API keys).
- **Non-functional**:
  - Zero dedicated backend server to maintain; works seamlessly from static hosting (GitHub Pages / Vercel).
  - Basic spam/abuse protection (honeypot field, client cooldown, server-side length & rate guard, strict XSS-safe React text rendering).

## Architecture & Provider Options
| Option | Pros | Cons | Recommendation |
|--------|------|------|----------------|
| **A. Supabase (Free Tier)** | Instant Postgres + REST, RLS security, fast reads/writes (<200ms), easy SQL schema & dashboard moderation | Requires creating a free Supabase project & pasting URL/anon key into `.env` | **Recommended** |
| **B. Google Apps Script + Google Sheets** | Couple can read/delete wishes directly in a familiar Google Sheet; zero external DB setup | Slower cold start (1–3s), CORS quirks require `text/plain` POST payload | Good alternative if non-tech moderation via Sheets is preferred |

We will implement a clean adapter in `src/lib/guestbook.ts` targeting **Supabase** by default (with an optional Google Apps Script URL adapter flag so switching takes 1 env var).

### Supabase Schema & RLS
```sql
create table public.wishes (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 60),
  message text not null check (char_length(trim(message)) between 2 and 500),
  created_at timestamptz not null default now()
);

alter table public.wishes enable row level security;

create policy "Anyone can read wishes"
  on public.wishes for select using (true);

create policy "Anyone can insert valid wish"
  on public.wishes for insert with check (
    char_length(trim(guest_name)) between 1 and 60
    and char_length(trim(message)) between 2 and 500
  );
```
*(No `UPDATE` or `DELETE` policies for `anon` role, preventing guests from tampering with others' wishes; couple moderates via Supabase Table Editor.)*

## Related Code Files
- Create: `supabase/schema.sql` (ready-to-run SQL setup script)
- Create: `src/lib/guestbook.ts` (fetch & submit API with local fallback mock mode when `.env` keys are unset during preview)
- Create: `src/components/GuestbookSection.tsx`
- Create: `.env.example` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)

## Implementation Steps
1. Write `supabase/schema.sql` with table constraints and strict `SELECT` + `INSERT`-only RLS policies.
2. Build `src/lib/guestbook.ts`:
   - If `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` are configured: query/insert via `@supabase/supabase-js`.
   - If not yet configured (local preview with `PENDING` env): gracefully operate in `localStorage` demo mode with a subtle dev notice so UI testing works before Supabase setup.
3. Build `GuestbookSection.tsx` styled with paper-note texture (`papernote-background`) + floral accents:
   - Inputs: `Nhập tên*`, `Nhập lời chúc*`, optional quick-fill wish suggestion chips, hidden honeypot input (`website`), and `"GỬI LỜI CHÚC"` button with spinner state.
   - 30-second client-side submit cooldown (`localStorage` timestamp) to prevent accidental double-clicks or spam.
   - Scrollable wishes feed displaying latest wishes with relative/formatted dates.
4. Document a 3-minute Supabase setup guide inside `README.md` (create project -> run `schema.sql` -> copy URL & anon key).

## Success Criteria
- [ ] Submitting a wish persists to Supabase Postgres and survives hard page reload across devices.
- [ ] Invalid/empty inputs, oversized strings (>500 chars), and honeypot-filled bots are rejected.
- [ ] `anon` key cannot delete or overwrite existing wishes (verified via RLS).
- [ ] UI still functions gracefully in demo `localStorage` mode if env vars are not yet set.

## Risk Assessment
- **Spam flooding on public `INSERT` endpoint**: Mitigate with hidden honeypot field, 30s client cooldown, SQL `CHECK` length limits, and optional Cloudflare Turnstile later if public URL gets shared widely.
- **XSS in guest wishes**: Render `guest_name` and `message` strictly as React JSX text nodes (never `dangerouslySetInnerHTML`).
