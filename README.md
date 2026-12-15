# Aneesh Kashyap K S — Portfolio ("Data Terminal")

A technical computer science & data analytics portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Recharts, and Framer Motion — styled as a Green & Blue IDE, terminal, and BI cockpit.

Live Site: [portfolio-ksaneeshkashyap.vercel.app](https://portfolio-ksaneeshkashyap.vercel.app/)

## Architecture

- `/app` — App Router entry (`layout.tsx`, `page.tsx`, `globals.css`, `opengraph-image.tsx`, `providers.tsx`)
- `/components/background` — Layered workstation graph-grid glow (`GridGlow`) and mouse-reactive node canvas (`NetworkCanvas`)
- `/components/cursor` — Desktop fine-pointer `DataCursor` with crosshair guides, chart snap readout, and ripple pings
- `/components/ui` — Workstation primitives (`Button`, `Badge`, `GlowCard`, `KpiCard`, `CountUp`, `Typewriter`, `Toast`, `Modal`, `Tooltip`, `Panel`, `Chip`)
- `/components/layout` — Global shell (`Navbar`, `ScrollProgress`, `StatusBar`, `Minimap`, `CommandPalette`, `BootIntro`, `WorkstationBackground`, `Footer`)
- `/components/sections` — Domain sections (`Hero`, `Competencies`, `Projects`, `ProjectNotebookModal`, `DataLab`, `Stack`, `Certificates`, `CertificateInspectModal`, `Experience`, `Contact`)
- `/components/charts` — Typed Recharts visualization wrappers (`Bar`, `Line`, `Scatter`, `Histogram`, `Heatmap`, `Radar`)
- `/data` — Typed single-source-of-truth modules (`projects.ts`, `certificates.ts`, `resumeData.ts`, `skills.ts`, `experience.ts`, `datalab.ts`, `atsData.ts`)
- `/lib` — Shared motion tokens (`motion.ts`), accessibility/animation hooks (`hooks.ts`), and utilities (`utils.ts`)

## Dependencies & Justification

- `next` / `react` / `tailwindcss` — App Router static rendering, typography (`next/font` Inter & JetBrains Mono + `@fontsource/space-grotesk`), image optimization (`next/image`), and CSS token styling.
- `lenis` — Smooth scrolling cleanly disabled when `prefers-reduced-motion` is enabled.
- `framer-motion` — Motion tokens, spring cursor tracking, scroll reveals, and `layoutId` shared element tabs.
- `recharts` — Composable responsive SVG charts (bar, area/line with brush, scatter + regression trend, radar) for Projects and Data Lab.
- `cmdk` — Accessible fuzzy-search `Ctrl/Cmd + K` command palette with keyboard navigation.
- `d3-scale` / `d3-array` — Continuous diverging color interpolation for correlation visuals.
- `lucide-react` — Lightweight tree-shaken technical and UI icons.
- `next-themes` — Persistent dark-first (`#050A10`) and high-contrast light (`#F4F9FC`) theme switching.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npx tsc --noEmit
npm run build
```
