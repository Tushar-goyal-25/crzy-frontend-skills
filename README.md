# crzy-frontend-skills

Claude Code skills for building motion-heavy, Apple-grade frontends — extracted from a full portfolio redesign (React + Vite + Tailwind + shadcn, react-three-fiber, framer-motion, Lenis).

| Skill | What it does |
| --- | --- |
| [`cinematic-site`](skills/cinematic-site/SKILL.md) | Token system, light/dark with circular wipe, motion primitives, smooth scroll, section patterns, drag/swipe video carousel |
| [`webgl-hero`](skills/webgl-hero/SKILL.md) | Liquid-chrome GLSL orb hero and raw-WebGL animated gradient backgrounds |
| [`promo-video`](skills/promo-video/SKILL.md) | Deterministic HTML scenes → Playwright frames → ffmpeg looping MP4 promos |
| [`palette-explorer`](skills/palette-explorer/SKILL.md) | Visual palette boards (dark + light) for picking a colour scheme |
| [`visual-qa`](skills/visual-qa/SKILL.md) | Playwright screenshots across themes/viewports, contact sheets, interaction tests |
| [`contrast-audit`](skills/contrast-audit/SKILL.md) | axe-core WCAG AA contrast audit in both themes + fix playbook |

## Full frontend template

[`template/`](template/README.md) is the complete, runnable site these skills came from (React + Vite + Tailwind + shadcn, every section, shader, motion primitive, config and the promo video generator). Contact details and personal photos are replaced with placeholders.

## Install

Personal (all projects):

```bash
git clone https://github.com/Tushar-goyal-25/crzy-frontend-skills.git
mkdir -p ~/.claude/skills && cp -r crzy-frontend-skills/skills/* ~/.claude/skills/
```

Per project: copy the folders you want into `<project>/.claude/skills/`.

Each skill is a folder with a `SKILL.md` (instructions Claude loads when the task matches its description) and an `assets/` folder of working source files to copy from.

## Libraries

Versions are the ones the skills were built and tested with.

### App (npm)

| Library | Version | Used for | Skills |
| --- | --- | --- | --- |
| react / react-dom | ^18.3.1 | UI | all |
| vite + @vitejs/plugin-react-swc | ^5.4.19 / ^3.11.0 | Dev server and build | all |
| typescript | ^5.8.3 | Types | all |
| tailwindcss + tailwindcss-animate | ^3.4.17 / ^1.0.7 | Styling, design tokens | cinematic-site |
| shadcn/ui (Radix: @radix-ui/react-dialog ^1.1.14, cmdk ^1.1.1) | — | Dialogs, ⌘K command palette | cinematic-site |
| class-variance-authority, clsx, tailwind-merge | ^0.7.1, ^2.1.1, ^2.6.0 | `cn()` and variants | cinematic-site |
| framer-motion | ^11.15.0 | All motion primitives, scroll-linked effects | cinematic-site |
| lenis | ^1.1.18 | Smooth scroll | cinematic-site |
| next-themes | ^0.3.0 | Light/dark theme | cinematic-site |
| lucide-react | ^0.462.0 | Icons | cinematic-site |
| sonner | ^1.7.4 | Toasts (contact form) | cinematic-site |
| react-router-dom | ^6.30.1 | Routing | cinematic-site |
| @vercel/analytics | ^2.0.1 | Analytics (optional) | cinematic-site |
| three + @types/three | ^0.170.0 | WebGL | webgl-hero |
| @react-three/fiber | ^8.17.10 | React renderer for three (v8 = React 18) | webgl-hero |

```bash
npm i framer-motion@^11.15.0 lenis@^1.1.18 next-themes@^0.3.0 lucide-react sonner three@0.170.0 @react-three/fiber@8.17.10
```

```bash
npm i -D @types/three@0.170.0
```

### Tooling

| Tool | Version | Used for | Skills |
| --- | --- | --- | --- |
| Playwright (Chromium) | 1.63.0 | Frame capture, screenshots, interaction tests | promo-video, visual-qa, palette-explorer, contrast-audit |
| axe-core | 4.9.1 | WCAG colour-contrast audit | contrast-audit |
| ffmpeg (libx264) | 6.1 | Encoding MP4 loops and posters | promo-video |
| ImageMagick (`montage`, `convert`) | 6.9 | Contact sheets, image crops | visual-qa |

```bash
npm i -D playwright axe-core && npx playwright install chromium
```

### Fonts (Google Fonts)
Geist (300–800), Geist Mono (400, 500), Instrument Serif (italic).

## Requirements
Node 18+. ffmpeg and ImageMagick from your OS package manager (`brew install ffmpeg imagemagick` / `apt install ffmpeg imagemagick`).
