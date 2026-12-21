---
name: contrast-audit
description: Find and fix WCAG 2 AA colour-contrast failures with axe-core in both light and dark themes, including the usual offenders on designed sites (translucent nav text, small red labels, tinted badges, white text on bright accents, fading 3D/scroll-reveal text). Use when a Vercel toolbar / Lighthouse / axe report lists contrast issues or before shipping a redesign.
---

# Contrast audit

Asset: `assets/axe-contrast.cjs` — `npm i -D axe-core`, start the preview, `node axe-contrast.cjs [url]`. It scrolls the page so in-view animations settle, runs axe `color-contrast` with reduced motion in light and dark, and prints failing selectors with ratios.

## Fix playbook
- Muted text via opacity (`text-foreground/60`) → raise to `/75` or use a muted token with ≥4.5:1.
- Small accent-coloured text on light backgrounds → darken the light-theme `--primary` (e.g. red `357 90% 38%`), keep the vivid one for dark.
- Tinted badges (`bg-primary/15 text-primary`) → lighter tint (`/10`) plus the darker accent.
- White text on a bright accent (e.g. `#ff2929` = 3.7:1) → use a deeper shade behind white text.
- Depth-faded 3D items → keep opacity ≥ ~0.7 and convey depth with scale/blur instead.
- Scroll-reveal text → render fully under `prefers-reduced-motion`; note that axe at page top will still see faded words by design.
Re-run until both themes report 0.
