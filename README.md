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

## Install

Personal (all projects):

```bash
git clone https://github.com/Tushar-goyal-25/crzy-frontend-skills.git
mkdir -p ~/.claude/skills && cp -r crzy-frontend-skills/skills/* ~/.claude/skills/
```

Per project: copy the folders you want into `<project>/.claude/skills/`.

Each skill is a folder with a `SKILL.md` (instructions Claude loads when the task matches its description) and an `assets/` folder of working source files to copy from.

## Requirements
Node 18+, Playwright with Chromium, ffmpeg (libx264), ImageMagick (`montage`) for contact sheets.
