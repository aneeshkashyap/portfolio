# Aneesh Kashyap K S — Portfolio ("The Analyst's Workstation")

A technical computer science & data analytics portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Recharts, and Framer Motion — styled as a live IDE, terminal, and BI cockpit.

Live Site: [portfolio-ksaneeshkashyap.vercel.app](https://portfolio-ksaneeshkashyap.vercel.app/)

## Architecture

- `/app` — App Router entry (`layout.tsx`, `page.tsx`, `globals.css`, `opengraph-image.tsx`, `providers.tsx`)
- `/components/ui` — Reusable workstation primitives (`Button`, `Chip`, `Panel`, `KpiTile`, `Sparkline`, `Toast`, `Modal`, `Tooltip`)
- `/components/layout` — Global shell (`Navbar`, `ScrollPipeline`, `CommandPalette`, `Cursor`, `BootScreen`, `WorkstationBackground`, `Footer`)
- `/components/sections` — Domain sections (`Hero`, `Competencies`, `Projects`, `ProjectNotebookModal`, `DataLab`, `Stack`, `Certificates`, `CertificateInspectModal`, `Experience`, `Contact`)
- `/components/charts` — Typed Recharts & D3 visualization wrappers (`Bar`, `Line`, `Scatter`, `Histogram`, `Heatmap`, `Radar`)
- `/data` — Typed single-source-of-truth modules (`projects.ts`, `certificates.ts`, `resumeData.ts`, `skills.ts`, `experience.ts`, `datalab.ts`, `atsData.ts`)
- `/lib` — Shared motion tokens (`motion.ts`), accessibility/animation hooks (`hooks.ts`), and export helpers (`utils.ts`)

## Dependencies & Justification

- `next` / `react` / `tailwindcss` — App Router static rendering, typography (`next/font`), image optimization (`next/image`), and token styling.
- `framer-motion` — Motion tokens, `useSpring` cursor tracking, and `layoutId` shared element pills.
- `recharts` — Composable responsive SVG charts (bar, area/line with brush, scatter + regression trend, radar) for Projects and Data Lab.
- `cmdk` — Accessible fuzzy-search `Ctrl/⌘ + K` command palette with keyboard navigation.
- `@tanstack/react-table` — Headless sorting and filtering for the Data Lab tabular view toggle.
- `d3-scale` / `d3-array` — Continuous diverging color interpolation for the Data Lab correlation heatmap.
- `lucide-react` — Lightweight tree-shaken technical and UI icons.
- `next-themes` — Persistent dark-first (`#0A0E14`) and high-contrast light theme switching.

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
