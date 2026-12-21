---
name: promo-video
description: Generate seamless looping product promo videos (MP4 + poster, landscape and portrait) from an HTML scene whose every frame is a pure function of time, rendered frame-by-frame with Playwright and encoded with ffmpeg. Use when a site needs product videos and no real screen recordings exist.
---

# Generated promo videos

Assets: `assets/promo.html` (three example scenes: analytics calendar, storefront checkout with cursor, phone teleprompter) and `assets/render.cjs`.

## How it works
1. Each scene exposes `window.__render(t)`; all motion is computed from `t` (0–8 s) with easing helpers (`seg`, `eo`, `eio`) — no CSS animations or timers, so any frame can be rendered exactly.
2. Seamless loop: elements start hidden at t=0, build up, and fade out over 7.3–7.9 s; camera sway uses `sin(2πt/8)`.
3. `?p=<scene>&capture=1` stops the live rAF loop. Landscape vs portrait layout comes from the viewport aspect (`.L` / `.P` classes).
4. `node render.cjs [scene…]` → 240 JPEG frames per variant → `ffmpeg -framerate 30 -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart -an` → `public/videos/<name>-<landscape|portrait>.mp4` + poster JPG at the fully-built frame. ~200–450 KB each.

## Design rules
- Leave the bottom-left of landscape (and bottom ~40% of portrait) empty — the card overlays the title, tagline and player bar there.
- Match the site palette; one accent colour; Geist fonts.
- Check single frames first (render t=3.8 and 5.6 for each scene and orientation) before the full render; fix layout bugs there (e.g. flex children with SVG need `flex: 1 1 0; min-height: 0`).
