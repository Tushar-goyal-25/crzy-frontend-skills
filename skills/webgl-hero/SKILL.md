---
name: webgl-hero
description: Add a performant WebGL hero (react-three-fiber liquid-chrome orb with GLSL noise displacement, orbit rings, particles) and a raw-WebGL ShaderCanvas for animated gradient backgrounds (aurora, silk, waves, orbs). Use when a site needs a 3D hero or shader backgrounds.
---

# WebGL hero + shader backgrounds

Assets: `assets/HeroScene.tsx` (r3f), `assets/ShaderCanvas.tsx` (no three.js, one fullscreen quad).

## Install
`npm i three@0.170.0 @react-three/fiber@8.17.10` and `npm i -D @types/three@0.170.0` (React 18 → fiber 8).

## HeroScene
- Lazy-load it (`React.lazy`) with a CSS radial-gradient fallback; it is the biggest chunk (~225 KB gzip).
- Orb: icosahedron (detail 72 desktop / 40 mobile), Ashima simplex-noise vertex displacement, normals recomputed in the shader, fake studio-environment chrome in the fragment shader with an accent rim light. Palette per theme in `PALETTE` / `PARTICLES` — change those when re-theming.
- Performance: IntersectionObserver toggles `frameloop` between `always` and `never`; `dpr={[1, 1.8]}` (1.5 mobile); smaller/pushed-aside orb on mobile so it never covers the headline; add a bottom gradient overlay on mobile.

## ShaderCanvas
`<ShaderCanvas shader="aurora|silk|waves|orbs" colors={[a,b,c]} speed={1} />`. Pauses off-screen, freezes under reduced motion, caps DPR at 1.5, releases the GL context on unmount. Keep bands away from headlines (aurora centre ≈ y 0.34) so text stays readable.

## Verify
Headless Chromium needs `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist` to render WebGL in screenshots.
