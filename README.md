# Erti Hoxha — Portfolio

Premium single-page portfolio for Erti Hoxha — Founder of MokaFlux, full-stack developer, and UBT student in Pristina, Kosovo.

## Tech Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS v4**
- **Framer Motion** — scroll animations, modals, micro-interactions
- **Lucide React** — icons
- **Sonner** — toast notifications
- **React Hook Form + Zod** — contact form validation

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Folder Structure

```
ERTI-PORTFOLIO/
├── app/
│   ├── globals.css              # Theme tokens, utilities
│   ├── layout.tsx               # Fonts, providers, shell
│   └── page.tsx                 # Section composition
├── components/
│   ├── layout/                  # Navbar, Footer, Theme, ScrollProgress
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx       # Roles + UBT education
│   │   ├── Work.tsx             # 6 featured projects + modals
│   │   ├── OtherProjects.tsx    # Compact secondary grid
│   │   ├── Certifications.tsx
│   │   └── Contact.tsx
│   └── ui/                      # Button, modals, cards, animations
├── lib/
│   ├── data.ts                  # ← All content lives here
│   ├── types.ts
│   ├── hooks.ts                 # Scroll spy, counters
│   ├── animations.ts
│   └── utils.ts
└── public/
    ├── cv/                      # Place CV PDF here
    └── projects/                # Project screenshots
```

## Customize Content

Edit `lib/data.ts` for:

- Personal info, social links, email
- Projects, case studies, other projects
- Experience, education, certifications
- Stats and navigation

## Adding Project Screenshots

1. Add images to `public/projects/` (e.g. `mokaflex.png`, `fluxboard.png`)
2. Add the `image` field to each project in `lib/data.ts`:

```ts
{
  id: "mokaflex",
  image: "/projects/mokaflex.png",
  // ...
}
```

3. `ProjectCard.tsx` automatically renders screenshots when `image` is set

**Recommended:** 1200×800px, WebP or PNG, under 200KB

## Connecting the Contact Form

The form simulates submission. To connect a real backend:

### Resend (recommended)

```bash
npm install resend
```

Create `app/api/contact/route.ts` and add `RESEND_API_KEY` to `.env.local`. See the previous README pattern or Resend docs.

### Formspree / EmailJS

Point the `onSubmit` handler in `components/sections/Contact.tsx` to your endpoint.

## Deploy to Vercel

1. Push the repo to GitHub
2. Import at [vercel.com](https://vercel.com) — Next.js is auto-detected
3. Add environment variables (e.g. `RESEND_API_KEY`) in Project Settings
4. Deploy — live at `https://your-project.vercel.app`
5. Optional: add a custom domain in Vercel settings

## Before Going Live

- [ ] Replace `erti.hoxha@example.com` with your real email
- [ ] Update GitHub and LinkedIn URLs
- [ ] Add CV to `public/cv/erti-hoxha-cv.pdf`
- [ ] Add project screenshots to `public/projects/`
- [ ] Connect the contact form to a real service

---

Crafted with care in Pristina, Kosovo.