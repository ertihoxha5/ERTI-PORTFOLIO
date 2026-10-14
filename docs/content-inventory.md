# Portfolio audit — 7 September 2026

Source: https://ertihoxha.com/. Inspected with headless Chrome through Playwright at 1440px and 390px. Raw content and metadata: `public-inventory.json`; screenshots: `public-desktop.png`, `public-mobile.png`.

## Existing content to preserve

- One homepage, with Home, About, Skills, Projects, Contact anchors. No linked case studies, experience route, or published writing.
- Identity: Erti Hoxha, Computer Science Student & Full-Stack Developer. Focus on usable web applications, reliable systems, performance, maintainable architecture.
- Email: hi@ertihoxha.com.
- GitHub: https://github.com/ertihoxha5.
- LinkedIn: https://www.linkedin.com/in/erti-hoxha-0b8726281/.
- Technologies: React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, REST APIs, PostgreSQL, MongoDB, Git, Docker. Local project data additionally lists Three.js and Vite.
- Real portrait shown publicly: `/photos/ertihoxha.jpeg`. Additional local portrait: `/photos/erti-hoxha.png` (green photographic background, not a transparent cutout).
- Local CV: `/cv/erti-hoxha-cv.pdf`. Exists but is not linked on the current homepage; contents not yet verified.

## Project provenance and planned routes

| Project              | Existing source                                                    | Planned local route            |
| -------------------- | ------------------------------------------------------------------ | ------------------------------ |
| Datacenter simulator | https://github.com/ertihoxha5/datacenter-simulator.git             | /projects/datacenter-simulator |
| PetCare              | https://github.com/ertihoxha5/PetCare.git                          | /projects/petcare              |
| Fluxboard            | https://github.com/ertihoxha5/FluxBoard-The-Neural-Load-Kanban.git | /projects/fluxboard            |
| CampusLab Twin       | User brief; no public project URL found                            | /projects/campuslab-twin       |
| Me Lugë              | User brief; no public project URL found                            | /projects/me-luge              |

Existing project descriptions and stack are retained in `lib/projects.ts`. Repository implementations have not been independently verified. The brief calls Fluxboard “FluksBoard”; confirm preferred display spelling at the project stage.

## Missing evidence

No real project screenshots are present. The three files in `public/images/projects` are vector interface illustrations, not verified product captures. Do not present them as screenshots. No dated career history, teaching counts, testimonials, project outcomes, or published articles were found. Do not invent them. Instructor, mobile development, and AI interests are supplied by the user's brief, but organizations/dates are not.

The attachment contains only the written brief, not its referenced mockup. Use the written white/green/navy editorial direction pending a supplied visual.

## Design and technical findings

Current layout is clear but generic: small section headings, identical project cards without product images, circular portrait, limited personal narrative. Mobile must be composed intentionally. Existing Next.js App Router, TypeScript, Tailwind v4, Lucide, image optimization, analytics, and content modules can be reused.

Metadata incorrectly uses https://erti-hoxha.dev as canonical. Correct to https://ertihoxha.com. README references removed components and dependencies; code is the authoritative implementation inventory. No contact backend is implemented.

## Commit stages

1. Audit, design tokens, reusable primitives, route/content contracts.
2. Header and hero; visual review before continuing.
3. Featured projects.
4. About and journey.
5. Project pages.
6. Contact and footer, writing route.
7. Responsive, motion, accessibility, SEO and performance verification.

Stop at each checkpoint as requested. Do not commit automatically.

## Follow-up verification and implementation

The user overrode the commit-stop instruction: continue through all stages without pausing or committing.

The existing CV was read in full. It confirms UBT Computer Science and Engineering studies starting October 2023, Adliens Graphic Designer Intern (July�October 2024), and Tectigon Academy Full Stack Developer Intern (August�October 2025). Only professional information is transcribed into the site. Personal demographic and private contact fields were not added to page content. The already-existing CV download is preserved.

Local source inspection additionally confirmed:

- CampusLab Twin repository: https://github.com/ertihoxha5/campuslab-twin. React/Vite/Tailwind client, Three.js/React Three Fiber, Express/MySQL server, Socket.IO. Source: neighboring `campuslab twin/README.md` and package manifests.
- Data Center Simulator is an educational simulation (React, TypeScript, React Three Fiber, Zustand, Tailwind). Its model is intentionally simplified, not a production engineering calculator. Source: neighboring project's README.
- FluxBoard uses React/React Router and an Express backend. Its actual package manifest does not support the previous portfolio's TypeScript/Tailwind/Vite claims, so the new project record corrects those.

Actual local-build screenshots were captured for CampusLab and the simulator. FluxBoard's public homepage includes unverified marketing numbers, so that capture is not displayed; the portfolio uses a labeled typographic preview. No fabricated product screenshots were created.
