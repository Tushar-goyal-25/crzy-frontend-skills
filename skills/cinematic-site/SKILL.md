---
name: cinematic-site
description: Redesign a React/Vite/Tailwind (shadcn) site into an Apple-grade, motion-heavy experience — token system, light/dark with a circular theme wipe, Lenis smooth scroll, React Bits-style primitives, drag carousel with video cards. Use when asked to make a site or portfolio "look amazing", add motion, or modernise a shadcn/Lovable project.
---

# Cinematic site

Recipe used to rebuild a portfolio into a premium, animated site. Copy from `assets/` and adapt; do not invent new primitives when one here fits.

## 1. Ask first (one round)
Aesthetic (dark / light / both + toggle), 3D level (WebGL hero vs CSS only), video source (generated promos vs real recordings), branch to work on.

## 2. Foundations
- Fonts: Geist (UI), Geist Mono (labels/eyebrows), Instrument Serif italic (accent words).
- Tokens: copy `assets/index.css` (`:root` = light, `.dark`) and `assets/tailwind.config.ts`. Everything colour-related goes through HSL vars: `--primary`, `--steel`, `--glow-1..4`, `--surface`, glass/hairline vars. Never hardcode hex in components except media that is genuinely fixed.
- Utilities in the CSS: `.glass`, `.hairline`, `.text-gradient`, `.text-fade`, `.eyebrow`, `.section-pad`, `.border-beam`, `.noise`, `.no-scrollbar`, reduced-motion override.
- Theme: next-themes (`attribute="class"`, `enableSystem={false}`), framer `MotionConfig reducedMotion="user"`. Set the default class on `<html>` in index.html to avoid a flash.

## 3. Motion kit (`assets/primitives.tsx`)
`Reveal`, `SplitText` (use `gradient` prop — background-clip text cannot paint through animated child spans, so the gradient goes on each animated word), `RotatingText` (mode="wait" + invisible placeholder to stop layout jump), `ScrollRevealText` (renders plain text under reduced motion), `Magnetic`, `TiltCard`, `SpotlightCard`, `CountUp`, `VelocityMarquee`.

## 4. Chrome (`assets/chrome.tsx`)
Lenis smooth scroll with global `a[href^="#"]` interception, scroll progress bar, preloader (sessionStorage once per session), View Transitions circular theme toggle (`flushSync` + `clip-path`), glass pill navbar with `layoutId` active pill, mobile circular-reveal menu, ⌘K palette.

## 5. Sections that land
Hero (WebGL — see `webgl-hero` skill), About (scroll-reveal statement + stat counters), Experience (scroll-drawn timeline + real logos), Projects (bento with live mini-visuals + filterable index with cursor preview), Products (carousel below), Skills (velocity marquee + CSS 3D tag sphere), Moments (Ken Burns reel + 3D rolling gallery), Contact (shader aurora + floating-label form).

## 6. Products carousel (`assets/Products.tsx`)
Native `overflow-x-auto` + `snap-x snap-mandatory lg:snap-proximity`, mouse click-and-drag (pointer events, disable snap while dragging, suppress the click after a drag), arrow buttons, progress bar, `data-lenis-prevent-wheel` so trackpad swipes reach it. Do NOT use scroll-pinned horizontal tracks — users find them confusing. Cards play `<video muted loop playsInline>` only while ≥25% visible (IntersectionObserver), with a real play/pause + progress bar; landscape video on desktop, portrait on mobile.

## 7. Rules learned the hard way
- Tailwind `duration-[1.4s]` clashes with tailwindcss-animate → use `[transition-duration:1400ms]`.
- Non-default opacity steps (e.g. `/12`) aren't generated → use `/10`, `/15`.
- `vite preview` on `host: "::"` can fail in containers → `--host 127.0.0.1`.
- No custom cursor unless asked; users often find it distracting.
- Run `visual-qa` and `contrast-audit` before calling it done.
