# Tommy Chi — Portfolio 2026

Static HTML + Tailwind CSS (CDN). No build step.

## Structure

```
/
├─ index.html                                  # Portfolio home (for recruiters)
├─ about.html                                  # Draft, not linked from nav
├─ us-state-gov-public-records-redesign.html   # Case study (URL is shared — don't rename)
├─ us-state-gov-ai-bid-prototype.html          # Case study (URL is shared — don't rename)
├─ services/                                   # Freelance services site (繁體中文, noindex)
│  ├─ index.html                               # Services page
│  └─ work/                                    # Filterable work wall; data in assets/js/works-zh.js, cards in assets/js/work-cards.js
│     ├─ works.html                            # Work wall page
│     └─ _template.html                        # Lite project page template (copy to <slug>.html)
└─ assets/
   ├─ js/tailwind-config.js                    # Shared Tailwind theme, loaded by every page
   ├─ js/layout.js                             # Shared E3 header + footer (<site-header>, <site-footer>)
   ├─ js/site.js                               # Mobile menu + anchor glide
   ├─ css/e3.css                               # E3 component classes
   ├─ Resume_TommyChi.pdf                      # URL is shared — keep this path
   └─ <case-study-slug>/                       # Images per case study
```

## Two audiences

- **Portfolio** (`/`, case studies): for hiring teams. English only. CTAs: resume, email.
- **Services** (`/services/`): for freelance clients. Traditional Chinese only (the old English page and the `/services/zh/` folder are in git history). CTAs: book a call (Google Calendar booking page), email. Unlisted: nothing in the portfolio links to it, and every services page is `noindex`. Reach it by URL only.

The services pages reuse the case-study pages as proof. They link to `../us-state-gov-*.html?from=services-zh` (`../../` from `services/work/`), which keeps the services header and footer on the case study (see DESIGN.md, Services site).

## Conventions

- Use **relative** paths for links and images (`assets/...`, `../assets/...` from `services/`), so pages work both on the host and locally.
- Image filenames: lowercase, hyphenated, no spaces.
- **Design system: read [DESIGN.md](DESIGN.md) before any UI change.** Design tokens (colors, font sizes, radii, spacing) live in `assets/js/tailwind-config.js`; shared menu and scroll behaviour in `assets/js/site.js`. Each page keeps its own `<style type="text/tailwindcss">` block because the Tailwind CDN needs it inline.
- A future Chinese portfolio can live under `/zh/` without changing existing URLs.

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. A server is needed for `services/` (directory URLs) to resolve.
