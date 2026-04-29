# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Vite, port 5173)
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

No test runner or linter is configured.

## Architecture

Single-page **React 18 + TypeScript** app built with Vite. Full-page scroll-snap layout with five sections in `src/App.tsx`: `Hero → About → Projects → Skills → Contact`, followed by `Footer`. `ScrollProgress` bar is also rendered in `App.tsx`.

### Styling

**Tailwind CSS v4** via `@tailwindcss/vite` plugin — no `tailwind.config.js`. Tokens are declared in `src/index.css` with `@theme {}`:

- `--color-mauve: #9b7fc7` — accent purple, used as `text-mauve`, `bg-mauve`, `border-mauve`, etc.
- `--color-charcoal: #0a0a0a` — page background
- `--color-off-white: #fcfcfc` — primary text
- `--font-sans`, `--font-display`, `--font-mono` → Inter, Space Grotesk, JetBrains Mono (loaded via Google Fonts in `index.html`)

Custom utilities in `index.css`: `.section-label`, `.snap-section { scroll-snap-align: start }`, `.bg-noise`, `@keyframes blink`.

Scroll-snap: `snap-y snap-proximity` on `<main>`, `.snap-section` on each section.

### Animations

`motion` package (`motion/react`) — **not** `framer-motion`. Always import from `"motion/react"`.

Consistent patterns:
- `useInView(ref, { once: true, margin: '-80px' })` to trigger on scroll
- `useScroll` + `useTransform` for parallax (Hero bgY/textY, Nav opacity/y)
- `variants` + `staggerChildren` for staggered reveals
- `AnimatePresence` for enter/exit (hobby slots, Skills folders, project card)

### Key components

**`ParticleCanvas`** — `<canvas>` with 70 animated mauve particles and connecting lines (distance < 130px). Rendered inside Hero with parallax.

**`Nav`** — fixed pill nav, fades in after 300px scroll via `useTransform`. Highlights active section by checking `getBoundingClientRect`.

**`Hero`** — parallax background (`bgY`) and text (`textY`), staggered reveal, two-line name display.

**`About`** — hovering highlighted hobby keywords (`basketball`, `music`, `electronics`, `video`) triggers `HobbySlot` to appear at fixed viewport corners:
- basketball → `fixed bottom-10 right-8`
- music → `fixed top-28 right-8`
- video → `fixed bottom-10 left-8`
- electronics → `fixed top-28 left-8`

GIFs are loaded as `<img>` with a CSS `filter` chain stored in `MAUVE_FILTER` constant to tint lines to mauve. Slots are transparent (no card background). Only visible on `lg:` screens.

**`Projects`** — sticky left column (card) + scrollable right column (list). Left: `self-start sticky top-32`. `FloatingCard` animates with floating y/rotate loop + enter/exit via `AnimatePresence`. `PreviewMedia` renders `<video autoPlay loop muted>` if `previewVideo` is set, otherwise `<img>`. Both use `absolute inset-0 w-full h-full object-cover` inside a `relative` container, with grayscale/brightness effect on hover. Project data lives in `src/data/projects.ts`.

**`Skills`** — VS Code explorer UI, 5 collapsible folders: Languages / Frontend / Backend & Cloud / AI tools / Tools & Design. `Languages` and `Frontend` open by default. Icons from `react-icons` (`react-icons/si`, `react-icons/fa`, `react-icons/tb`).

**`Contact`** — two `ContactLink` buttons (GitHub, Email) with hover border + bg transition.

**`Footer`** — typewriter effect via `setInterval` triggered by `useInView`. Blinking cursor via CSS `animation: blink`.

**`ScrollProgress`** — fixed 2px mauve bar at top, `scaleX` driven by `useScroll` + `useSpring`.

### Data

`src/data/projects.ts` — exports `Project` interface and `projects` array. Fields:
- `title`, `description`, `tags`, `githubUrl` — required
- `liveUrl?`, `image?`, `previewVideo?` — optional

To add a project: append an entry to the `projects` array. To add a skill: append to the relevant folder in `skillsData` in `Skills.tsx`.

### Assets

- `/videos/*.mp4` — project preview videos (served from `public/`)
- `/gifs/*.gif` — hobby slot GIFs (served from `public/`)
- `img/*.png` — project preview images (served from `public/`)
