---
name: palette-explorer
description: Explore and present colour palettes visually — renders a board of named palettes as mini heroes in dark and light mode with hex swatches, so the user picks by eye. Use when a user dislikes a colour scheme, gives one as an example, or asks for palette options.
---

# Palette explorer

Asset: `assets/board.html` — edit the `P` array and render with Playwright (`deviceScaleFactor` 1.5–2, `fullPage: true`).

## Process
1. Treat a palette the user names as an *example of a mood*, not the answer: offer several families, not just variations of it.
2. Families that work for dark tech/portfolio sites: single accent (lime, orange, blue, magenta), two accents (teal+coral, red+blue, magenta+amber), dark & moody (oxblood, petrol, plum), warm luxury (espresso+gold, champagne, terracotta), near-monochrome (black/white + one neon dot), other (arctic, forest+brass, cyberpunk).
3. Each palette defines dark `{bg, fg, mu(neutral), a(accent), a2, on(text on accent)}` and light equivalents. The light accent must be a darker shade of the dark accent so small text passes WCAG AA (≥4.5:1 on the light bg) — neon accents never work as text on white.
4. Number them, group them, send the image, ask for a number (or a mix).
5. When applying: update CSS tokens, the hero shader palettes, ShaderCanvas colour props, any hardcoded hex in visuals, and re-render generated videos; then run `contrast-audit`.
