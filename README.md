# Erti Hoxha � portfolio

A white, green, and navy editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Geist, Lucide, and Framer Motion.

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

`scripts/verify-portfolio.mjs` runs browser checks for routes, metadata, eight responsive widths, mobile navigation, contact validation, reduced motion, and WCAG A/AA rules through axe. It uses locally installed Chrome. Set `PORTFOLIO_TEST_URL` to the running server URL (default `http://127.0.0.1:3111`).

`PORTFOLIO_DIST_DIR` optionally isolates Next build output from another running development session. Use the same value when building and starting that instance.

## Routes

- `/` � hero, technologies, featured projects, about, journey, contact CTA
- `/about` � personal introduction, approach, and existing downloadable CV
- `/projects` � all projects
- `/projects/[slug]` � five data-driven project pages
- `/experience` � education and internships supported by the existing CV
- `/blog` � honest unpublished-writing state
- `/contact` � validated email preparation form

Unknown project slugs return 404. Sitemap, robots, canonical metadata, structured Person data, favicon, and generated Open Graph image are included.

## Content and assets

- `lib/portfolio-projects.ts`: project content, technology, original source URLs, screenshot paths
- `lib/experience.ts`: verified dates and roles from the CV
- `lib/navigation.ts`: shared internal navigation
- `lib/site.ts`: identity and contact URLs
- `lib/blog.ts`: published writing only; currently empty
- `components/home`: homepage sections
- `components/ui`: shared visual primitives
- `app/globals.css`: design tokens, layouts, breakpoints, motion, and accessibility overrides
- `docs/content-inventory.md`: source audit and content provenance

The original portraits, CV, and vector assets are preserved. The hero uses an optimized WebP derived from the existing real portrait. CampusLab Twin and Data Center Simulator visuals are captures of their existing local builds. FluxBoard, Me Lug�, and PetCare use explicitly labeled typographic previews while suitable project images are unavailable. No invented metrics, testimonials, articles, career dates, project results, or lessons learned are published.

## Contact behavior

The form validates name, email, subject, and message, then offers an encoded `mailto:` link and copy fallback. The visitor reviews and sends through their email app. No backend submission occurs, no message is stored, and no delivery claim is shown. Direct email remains available. A delivery service and server-side anti-abuse controls are needed if direct form sending is required later.

## Remaining content inputs

- The reference mockup mentioned in the brief was not attached.
- Me Lug� has only the user-supplied project name and category; its page intentionally stays short.
- Add real FluxBoard/Me Lug�/PetCare screenshots and a more detailed Me Lug� case study when available.
- Teaching organization and dates were not supplied; no dated teaching role is invented.
- The current blog has no published posts. Add an article route and actual content before adding entries to `lib/blog.ts`.

No deployment or Git commit is performed automatically.
