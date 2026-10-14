# Design foundation

White canvas, deep navy typography, bright green actions. Geist is self-hosted by Next's font loader. Display headings use 800 weight, section headings 700, labels and controls 600; body uses regular weight.

Use `.page-shell` for shared alignment (1440px content maximum), `.section-space` for vertical rhythm, `.editorial-grid` for the desktop 12-column composition. Gutters: 72px desktop, 40px below 1280, 28px below 1024, 20px below 640. Sections: 120px desktop, 96px tablet, 80px mobile.

Use `--green` for decorative accents and buttons with navy text. Use `--green-text` for readable green text on white. Bright green is not suitable as meaningful text on white, including large headings; use the darker green for readable headline accents or bright green as a highlight behind navy words.

Reusable components live in `components/ui`: Button (link CTA with primary, secondary, dark variants), ArrowLink, SectionLabel, Logo. The decorative Logo must sit inside a link with an accessible name. Interactive controls retain visible keyboard focus and minimum 44px targets.

CSS motion durations and `lib/motion.ts` share 150/260/600/400ms durations and cubic-bezier(0.22,1,0.36,1). Reduced-motion overrides are already global. Integrate reveal animation after the static sections are reviewed; no loader or reveal animation is enabled in this stage.

Planned routes are defined separately in `lib/navigation.ts`; existing working anchors remain until those pages are built. Project data separates `href` (local destination) from `sourceUrl` (original external source). Do not activate unfinished routes in navigation.

Stage 1 deliberately retains the existing page composition. Header/hero, case studies, forms and the other redesigned pages are subsequent commit stages.
