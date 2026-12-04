# CLAUDE.md

Tommy Chi's portfolio. Static HTML + Tailwind CDN, no build step. See README.md for structure and PRODUCT.md for audience and positioning.

## Before any UI edit
- Read [DESIGN.md](DESIGN.md). It's the E3 cold-grey design system, and its rules are binding.
- Use tokens from `assets/js/tailwind-config.js` (mirrored as CSS variables in `assets/css/e3.css`) only: `ink`, `muted`, `quiet`, `surface`, `surface-2`, `surface-3`, `hair`, `accent`, plus the type, radius and spacing tokens.
  - No raw hex in HTML.
  - No Tailwind `gray-*` / `neutral-*`.
  - No warm greys.
- `accent` (#1F4FD8) goes on proof numbers and the focus ring only.
- Body text is 16px; nothing renders below 14px. Muted text must keep 4.5:1 contrast.
- Reuse the component classes in `assets/css/e3.css` (pill, chip, tile, two-tone, proof, xp, flink, and the case-study `cs-*`, card, stat, shot) and `assets/js/site.js` for the mobile menu and anchor glide.
- If a new token or component is needed, add it to the config and to DESIGN.md in the same change.

## Content
- Only resume-backed claims (`assets/Resume_TommyChi.md`). Never invent testimonials, logos, awards or metrics.
- Real work is the only imagery. Record the source of any new crop in `assets/home/SOURCES.md`.
  - One exception: the services Work card may sit on one shared, blurred, licensed scene photo (`assets/work/_scene/scene.webp`). It is a backdrop only, never presented as work, and never used on the English homepage.
- The homepage stays in English. Chinese copy lives only in `services/`.
- Keep the shared URLs in README.md unchanged.

## Outreach portfolio work (A bid / B hire / C local)
The requirements live in `~/Desktop/Annual Progress`; keep one copy there, never duplicate them here. Before starting or resuming outreach work, read:
1. `/Users/logikco.admin/Desktop/Annual Progress/03_Resume_and_Portfolio/Outreach_Portfolio_Plan.md`: pieces per line, order, and the 進度 table.
2. `/Users/logikco.admin/Desktop/Annual Progress/02_Job_Search/Service_Packages.md`: packages, prices, buyers, and pitch for A, B, and C.
3. `/Users/logikco.admin/Desktop/Annual Progress/02_Job_Search/Outreach_Leads.md`: A and C leads.
4. `/Users/logikco.admin/Desktop/Annual Progress/02_Job_Search/Search_History.tsv`: the `outreach-hire` rows are the B leads.

Working rules:
- Before you build anything, confirm with Tommy, in Traditional Chinese, which piece is next and where it goes on the site.
- When a piece is done, update the 進度 table in Outreach_Portfolio_Plan.md.
- When a requirement changes, edit those files directly.
- Concept or redesign pieces are allowed for outreach.
  - Each one must be labelled "concept" or "2026 視覺重製".
  - Each one must use a fictional company name.
  - Never present one as shipped client work.
- Per-company 健檢 sent to a prospect stay private. They never go on the site.

## Check
- Run `python3 -m http.server 8000` and look at 1440px, 768px and 375px.
