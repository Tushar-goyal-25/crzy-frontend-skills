---
name: visual-qa
description: Screenshot-driven QA for animated sites — Playwright captures of every section in desktop and iPhone viewports and both themes (WebGL included), contact sheets with ImageMagick, and scripted interaction checks (drag, buttons, wheel). Use before showing a redesign to the user or after any visual change.
---

# Visual QA

Assets: `assets/shoot.js` (sections × themes × viewports), `assets/car.js` (carousel drag/button/wheel test example).

## Run
1. `npm run build && npx vite preview --host 127.0.0.1 --port 4173 --strictPort` (background).
2. `node shoot.js <outDir> [check|final] [dark,light] [desktop,mobile] [sectionIds]` — sets `localStorage.theme`, skips the preloader via sessionStorage, launches Chromium with SwiftShader flags so WebGL renders.
3. Contact sheet: `montage a.jpg b.jpg -tile 3x1 -geometry 720x450+3+3 sheet.jpg`, then look at it.
4. Interaction checks: read state with `page.evaluate` (scrollLeft, video `paused`/`currentTime`, URL after a drag to prove clicks were suppressed).

## Conventions
- deviceScaleFactor 1 for your own checks, 2 for images the user will see.
- Expect only the analytics 404 and SwiftShader ReadPixels warnings in the console; anything else is a bug.
- Stop the preview server you started when done.
