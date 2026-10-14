import { Fragment } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { Notebook, type NotebookPage } from "./Notebook";
import { PencilFilter } from "./Sketches";
import { ChordButton, DreamToy } from "./DreamToy";
import {
  ConstellationSketch,
  FragmentsSketch,
  LayerStackSketch,
  MotionSketch,
  SleeperSketch,
} from "./DreamSketches";

const explorer = [
  { tab: "Map", text: "locations on a stylized map" },
  { tab: "Characters", text: "who they are and how they connect" },
  { tab: "Symbols", text: "the things that keep coming back" },
  { tab: "Story", text: "fragments to discover" },
  { tab: "Atmosphere", text: "mood, palettes, optional ambient sound" },
  {
    tab: "Interpretation",
    text: "a creative reading — a reflection, not a diagnosis",
  },
];

/**
 * Dream2World's case study as a notebook (see Notebook.tsx): a dream
 * journal of sketches, a paper "create my world" flow to try, an ambient
 * chord to play, and honest notes on what is preview and what is live.
 */
export function Dream2WorldStory({ project }: { project: PortfolioProject }) {
  const pages: NotebookPage[] = [
    {
      tab: "Cover",
      content: (
        <Fragment key="Cover">
          <span className="nb-label">
            <small>Dream journal · in progress</small>
            <strong>{project.title}</strong>
            <em>turning dreams into places to explore</em>
          </span>
          <p className="nb-cover-note">
            A personal project I’m building just for fun — immersive web design,
            creative storytelling and AI, still growing.
          </p>
        </Fragment>
      ),
    },
    {
      tab: "Question",
      content: (
        <section key="Question" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 01 — the question</p>
            <h2>
              What if a dream could become <mark>somewhere you return to?</mark>
            </h2>
            <p>{project.overview}</p>
            <p className="sb-hand">
              Dreams leave fragments behind — a strange city, an unfamiliar
              person, a landscape that feels impossible yet familiar.
            </p>
          </div>
          <figure className="sb-figure">
            <SleeperSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "World",
      content: (
        <section key="World" className="sb-page sb-page--split sb-page--flip">
          <div className="sb-text">
            <p className="sb-kicker">p. 02 — from fragments to a world</p>
            <h2>
              Not a paragraph. <mark>A small fictional world.</mark>
            </h2>
            <p>
              Instead of presenting a dream as one paragraph or one image,
              Dream2World organizes it into locations, characters, symbols,
              story fragments and an overall atmosphere.
            </p>
            <p className="sb-hand">
              The aim: make it feel like opening a doorway into a memory.
            </p>
          </div>
          <figure className="sb-figure">
            <FragmentsSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Try it",
      content: (
        <section key="Try it" className="sb-page">
          <p className="sb-kicker">p. 03 — describe a dream</p>
          <h2>
            One box, one button, <mark>a few examples to start.</mark>
          </h2>
          <p className="sb-lede">
            The homepage keeps the main interaction simple. Example prompts help
            when a blank box feels like a barrier, and an animated sequence —
            understanding the world, creating locations, finding characters,
            connecting symbols — builds anticipation. Try the paper version:
          </p>
          <DreamToy />
          <aside className="sb-sticky sb-sticky--side">
            Keyword matching written for this page, like the project’s offline
            preview mode — not its AI generation.
          </aside>
        </section>
      ),
    },
    {
      tab: "Explorer",
      content: (
        <section key="Explorer" className="sb-page">
          <p className="sb-kicker">p. 04 — the world explorer</p>
          <h2>
            Six tabs, <mark>one dream.</mark>
          </h2>
          <ul className="sb-explorer">
            {explorer.map((e, i) => (
              <li key={e.tab} style={{ "--i": i } as React.CSSProperties}>
                <b>{e.tab}</b>
                <span className="sb-note">{e.text}</span>
              </li>
            ))}
          </ul>
          <aside className="sb-sticky">
            The interpretation is framed as a creative reflection — never a
            psychological conclusion.
          </aside>
        </section>
      ),
    },
    {
      tab: "Screenshot",
      content: (
        <section key="Screenshot" className="sb-page sb-page--photo">
          <figure className="sb-taped">
            <span className="sb-tape sb-tape--l" aria-hidden="true" />
            <span className="sb-tape sb-tape--r" aria-hidden="true" />
            <div
              className="sb-taped-img"
              style={{ aspectRatio: project.imageRatio }}
            >
              <Image
                src={project.image ?? "/images/projects/dream2world-home.webp"}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1100px) 90vw, 1000px"
              />
            </div>
            <figcaption className="sb-note">
              Dream it. Explore it. Live it. — the homepage
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Design",
      content: (
        <section key="Design" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 05 — the design challenge</p>
            <h2>
              Cinematic, <mark>but still easy to use.</mark>
            </h2>
            <p>
              Large fantasy landscapes, dark backgrounds, soft lighting and
              luminous accents set a mysterious, inviting mood. But a rich
              background can’t cost readability.
            </p>
            <p>
              Each part of the world gets its own space, the controls stay
              consistent and the primary actions stay visible — exploration
              without absorbing everything at once.
            </p>
          </div>
          <figure className="sb-figure">
            <LayerStackSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Motion",
      content: (
        <section key="Motion" className="sb-page">
          <p className="sb-kicker">p. 06 — motion &amp; sound</p>
          <h2>
            Atmosphere <mark>without a game engine.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <MotionSketch />
          </figure>
          <div className="sb-cols">
            <p>
              Framer Motion handles entrances, Three.js a subtle particle
              atmosphere, and pointer movement adds depth. The optional
              soundscape synthesizes an ambient chord with the Web Audio API.
              Reduced-motion preferences are respected, and particles stop
              drawing when the tab is hidden.
            </p>
            <div className="sb-text">
              <p className="sb-note">
                a chord in the same spirit, made on this page:
              </p>
              <ChordButton />
            </div>
          </div>
        </section>
      ),
    },
    {
      tab: "Archive",
      content: (
        <section key="Archive" className="sb-page sb-page--split sb-page--flip">
          <div className="sb-text">
            <p className="sb-kicker">p. 07 — gallery, archive &amp; universe</p>
            <h2>
              Dreams that <mark>find each other.</mark>
            </h2>
            <p>
              A gallery of featured worlds, searchable by title, mood or symbol,
              and a personal Dream Archive saved in the browser — no account
              needed to try it.
            </p>
            <p>
              The Dream Universe view connects saved dreams that share symbols:
              an early look at how separate dreams could form a collection of
              recurring ideas.
            </p>
          </div>
          <figure className="sb-figure">
            <ConstellationSketch />
            <figcaption className="sb-note">an example universe</figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Under the hood",
      content: (
        <section key="Under the hood" className="sb-page">
          <p className="sb-kicker">p. 08 — under the hood</p>
          <h2>
            Works without keys. <mark>Honest about what’s live.</mark>
          </h2>
          <div className="sb-boxes">
            <div>
              <b>Preview engine</b>
              <span>
                the default: deterministic, keyword-based, with curated artwork
                — the whole flow works without credentials
              </span>
            </div>
            <div>
              <b>OpenAI (server-side)</b>
              <span>
                structured dream analysis, plus an optional image-provider
                adapter for personalized artwork — when configured
              </span>
            </div>
            <div>
              <b>Supabase</b>
              <span>
                email-link sign-in and private cloud archives, with row-level
                security separating users’ records
              </span>
            </div>
            <div>
              <b>Local first</b>
              <span>
                drafts stay in the browser unless explicitly saved through the
                signed-in flow
              </span>
            </div>
            <div>
              <b>Runtime</b>
              <span>
                Next.js App Router through Vinext, Vite and Cloudflare Workers
              </span>
            </div>
            <div>
              <b>Interface</b>
              <span>
                React, TypeScript, Tailwind CSS, Framer Motion, Three.js, Web
                Audio API
              </span>
            </div>
          </div>
        </section>
      ),
    },
    {
      tab: "Status",
      content: (
        <section key="Status" className="sb-page sb-page--split sb-page--last">
          <div className="sb-text">
            <p className="sb-kicker">p. 09 — where it is now</p>
            <h2>
              Built for fun, <mark>still being dreamed up.</mark>
            </h2>
            <p>
              Dream2World brings together frontend development, visual
              storytelling, interaction design and creative technology. The
              challenge is making artwork, transitions, sound and writing share
              one atmosphere while staying simple to navigate.
            </p>
            <p className="sb-hand">
              Next: better personalized generation, wider exploration, and more
              meaningful links between dreams.
            </p>
          </div>
          <div className="sb-text">
            <ul className="sb-checklist">
              <li className="is-done">Creative preview of the full flow</li>
              <li className="is-done">World exploration &amp; search</li>
              <li className="is-done">Local saving &amp; Dream Universe</li>
              <li className="is-half">
                OpenAI generation — needs config &amp; validation
              </li>
              <li className="is-half">Supabase cloud archive — needs config</li>
              <li>Deeper, more varied worlds</li>
            </ul>
            <p className="sb-sign sb-note">— E.H.</p>
          </div>
        </section>
      ),
    },
  ];
  return (
    <div
      className="sketchbook shell"
      style={{ "--nb-cover": "#2B2440" } as React.CSSProperties}
    >
      <PencilFilter />
      <Notebook pages={pages} storageKey={project.slug} />
    </div>
  );
}
