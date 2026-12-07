# Human Projects — website

Landing page for Human Projects: building solutions for a better world.

Built with React 19 + Vite, styled with CSS Modules.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Requires Node.js 18+.

## Structure

```
src/
  data/content.js        all page copy, edit text here
  hooks/                 useInView, useCountUp, useScrolled
  styles/global.css      design tokens (colours, fonts, easing) + resets
  components/
    Section/             shared section shell (eyebrow + title + container)
    Reveal/              scroll-triggered fade-up wrapper
    Button/  Logo/  Icon/
    Navbar/  Hero/  Mission/  Pillars/  Impact/  Approach/  CallToAction/  Footer/
```

Each component owns its `Component.module.css`. Shared values come from the
CSS custom properties in `global.css`, so retheming happens in one place.

## Animations

Kept deliberately calm:

- Hero: headline lines rise from a mask, highlight underline draws in, soft glow drifts, rings breathe
- Sections fade up on scroll (`<Reveal>`), with staggered delays
- Goal numbers count up when visible
- Approach timeline line draws itself
- Small hover details on links, buttons and cards

All motion is switched off for visitors with `prefers-reduced-motion`.
