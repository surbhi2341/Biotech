# NUCLEA — Biotech Animated Landing Page

A premium, animation-driven landing page for a fictional synthetic-biology company,
built with **React + Vite + Tailwind CSS + Framer Motion**.

A static HTML/CSS/JS preview of the same design is included at the repo root
(`preview.html`) for instant viewing without a build step.

## Setup

```bash
npm install
npm run dev       # local dev server, http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

Deploy `dist/` to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

## Project structure

```
src/
  components/
    Nav.jsx          navigation + mobile menu
    Hero.jsx          hero section, headline, CTA, stat strip
    DnaHelix.jsx       signature animated SVG double-helix visual
    About.jsx           innovation / philosophy section
    CellCluster.jsx      generative cell-cluster background visual
    Technology.jsx      four-stage research pipeline
    Capabilities.jsx     platform capabilities grid
    Impact.jsx           animated count-up statistics
    FinalCta.jsx           closing call to action
    Footer.jsx
    Reveal.jsx             scroll-reveal wrapper (Framer Motion)
  hooks/
    useReveal.js          IntersectionObserver hook (used by the vanilla preview)
  App.jsx
  main.jsx
  index.css
```

## Design approach

**Identity.** NUCLEA is framed as a synthetic-biology research company that treats
biology as a design problem — the visual language reflects a lab notebook crossed
with a research terminal, not a generic SaaS template.

- **Palette** — deep lab-ink background (`#0B1210`) with a warm lab-paper surface
  (`#F2EFE5`) for content sections, a bioluminescent cyan-green accent (`#4CE0B3`)
  standing in for fluorescent tagging used in real genomic imaging, and a data-amber
  (`#E8A33D`) as a secondary strand color. This avoids the generic "cream + terracotta"
  or "black + neon" AI-page defaults in favor of a palette pulled from the subject
  itself (fluorescence microscopy, agar plates, lab paper).
- **Typography** — Fraunces (a warm, editorial serif) carries headlines and gives the
  page a research-journal feel; Inter handles body copy; IBM Plex Mono is used for all
  data-like elements (sequence tags `SEQ.01`–`SEQ.04`, stats, eyebrows) to read like
  instrument output.
- **Structure** — the Technology section's `SEQ.01`–`SEQ.04` numbering is not
  decorative: it mirrors the company's real four-stage pipeline (design → synthesis →
  screening → validation), so the sequence genuinely carries information.
- **Signature element** — the animated double-helix SVG in the hero is procedurally
  generated (not a static asset): it responds to cursor position with a gentle
  rotation and parallaxes on scroll, tying the page's one big "wow" moment directly
  to the subject matter rather than a generic hero animation.

## Animation approach

- **Scroll reveals** — every section uses a shared `Reveal` component
  (`whileInView` + Framer Motion) with staggered delays, so content animates in once,
  on first view, rather than replaying on every scroll pass.
- **Signature helix** — built from scratch in `DnaHelix.jsx` using sine-wave point
  generation for both strands and connecting base-pair rungs; rotation is eased
  toward a cursor-driven target angle every frame, and the whole visual parallaxes
  and fades on scroll.
- **Count-up statistics** — the Impact section's numbers animate from 0 to their
  target value with a cubic ease-out the first time they scroll into view.
- **Micro-interactions** — pipeline rows shift on hover, capability cards lighten,
  buttons lift on hover — kept subtle and consistent rather than scattered.
- **Accessibility** — all animation respects `prefers-reduced-motion`; focus states
  are visible; color contrast follows WCAG AA against both the ink and paper
  backgrounds.

## Tech notes

- Tailwind config (`tailwind.config.js`) defines the full design-token palette and
  type scale used across every component — no ad-hoc hex values in component code.
- Components are function-only, typed via prop usage, and kept single-purpose for
  reuse (`Reveal`, `CountUp` inside `Impact.jsx`, `DnaHelix`, `CellCluster`).
- No external animation libraries beyond Framer Motion — the helix and cell-cluster
  visuals are hand-built SVG for full control and small bundle size.
