import { Fragment } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { Notebook, type NotebookPage } from "./Notebook";
import { PencilFilter } from "./Sketches";
import { LeafCompare } from "./LeafCompare";
import {
  GateSketch,
  LookalikeSketch,
  PlantLetterSketch,
} from "./PetalSketches";

const results = [
  {
    label: "Macro F1",
    before: 0.28,
    after: 0.55,
    format: (v: number) => v.toFixed(2),
  },
  {
    label: "Accuracy of findings shown",
    before: 0.37,
    after: 0.79,
    format: (v: number) => `${Math.round(v * 100)}%`,
  },
];

/**
 * The "to my petal" case study as a notebook (see Notebook.tsx), styled as
 * a plant journal: sketches of leaves and letters, a wipe comparison
 * between two journal entries, and the model results drawn as bar charts.
 */
export function PetalStory({ project }: { project: PortfolioProject }) {
  const pages: NotebookPage[] = [
    {
      tab: "Cover",
      content: (
        <Fragment key="Cover">
          <span className="nb-label">
            <small>Plant journal · latest project</small>
            <strong>{project.title}</strong>
            <em>AI-assisted plant care and visual journaling</em>
          </span>
          <p className="nb-cover-note">
            Notes on giving a leaf photo an honest second look — and saying “I’m
            not sure” when that’s the truth.
          </p>
        </Fragment>
      ),
    },
    {
      tab: "Idea",
      content: (
        <section key="Idea" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 01 — the idea</p>
            <h2>
              Write your plants <mark>a love letter.</mark>
            </h2>
            <p>{project.overview}</p>
            <p className="sb-hand">
              Photograph a leaf, get an honest second look, leave yourself
              notes, and watch each plant’s story grow.
            </p>
          </div>
          <figure className="sb-figure">
            <PlantLetterSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Challenge",
      content: (
        <section
          key="Challenge"
          className="sb-page sb-page--split sb-page--flip"
        >
          <div className="sb-text">
            <p className="sb-kicker">p. 02 — the challenge</p>
            <h2>
              One leaf photo rarely <mark>tells the whole story.</mark>
            </h2>
            <p>
              Symptoms can look alike, growing conditions matter, and models
              trained on controlled photographs can struggle with real garden
              images.
            </p>
            <p className="sb-hand">
              The challenge: make image analysis useful while communicating its
              uncertainty clearly.
            </p>
          </div>
          <figure className="sb-figure">
            <LookalikeSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Journal",
      content: (
        <section key="Journal" className="sb-page">
          <p className="sb-kicker">p. 03 — the solution</p>
          <h2>
            A journal that <mark>remembers how it looked.</mark>
          </h2>
          <div className="sb-cols">
            <div className="sb-text">
              <p>
                A responsive, full-stack app where you manage your plants,
                upload leaf photos, add context about watering and light, and
                save findings to a personal journal.
              </p>
              <p>
                Dated photo comparisons show change over time, while recurring
                reminders and source-backed care guides support ongoing care.
              </p>
            </div>
            <LeafCompare />
          </div>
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
                src={project.image ?? "/images/projects/to-my-petal-home.webp"}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1100px) 90vw, 1000px"
              />
            </div>
            <figcaption className="sb-note">
              the homepage — a letter to Rosa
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
            <p className="sb-kicker">p. 04 — warm, botanical, adaptable</p>
            <h2>
              Ivory, forest green, <mark>editorial type.</mark>
            </h2>
            <p>
              Warm ivory, forest green, editorial typography and subtle motion
              make it feel like a journal rather than a diagnostic tool.
            </p>
            <ul className="sb-checklist">
              <li className="is-done">Mobile navigation</li>
              <li className="is-done">Keyboard-accessible photo comparisons</li>
              <li className="is-done">Reduced-motion preferences</li>
              <li className="is-done">Installable PWA</li>
            </ul>
          </div>
          <figure
            className="sb-figure sb-swatches"
            aria-label="Palette: ivory, forest green and petal pink"
          >
            <span style={{ "--sw": "#F7F3EA" } as React.CSSProperties}>
              <i />
              <em className="sb-note">ivory</em>
            </span>
            <span style={{ "--sw": "#1F3B2D" } as React.CSSProperties}>
              <i />
              <em className="sb-note">forest</em>
            </span>
            <span style={{ "--sw": "#E7B9B2" } as React.CSSProperties}>
              <i />
              <em className="sb-note">petal</em>
            </span>
            <strong className="sb-type sb-type--serif" aria-hidden="true">
              a love letter.
            </strong>
          </figure>
        </section>
      ),
    },
    {
      tab: "Engineering",
      content: (
        <section key="Engineering" className="sb-page">
          <p className="sb-kicker">
            p. 05 — engineering &amp; machine learning
          </p>
          <h2>
            A real backend, <mark>a fine-tuned model.</mark>
          </h2>
          <div className="sb-boxes">
            <div>
              <b>Frontend</b>
              <span>
                React and TypeScript with Vite, Tailwind CSS, React Router,
                TanStack Query and Motion
              </span>
            </div>
            <div>
              <b>FastAPI backend</b>
              <span>
                authenticated sessions, private image storage, SQLAlchemy +
                SQLite, Alembic migrations
              </span>
            </div>
            <div>
              <b>The model</b>
              <span>
                MobileNetV3-Large fine-tuned with PyTorch across 15 classes —
                tomato, potato and bell pepper
              </span>
            </div>
          </div>
          <p className="sb-note sb-center">
            tested with Vitest, Playwright and pytest
          </p>
        </section>
      ),
    },
    {
      tab: "Honest AI",
      content: (
        <section key="Honest AI" className="sb-page">
          <p className="sb-kicker">p. 06 — the analysis flow</p>
          <h2>
            Allowed to say <mark>“inconclusive”.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <GateSketch />
          </figure>
          <p className="sb-lede">
            The analysis keeps model predictions, user observations and curated
            guidance separate. Confidence calibration and input checks let the
            app return an inconclusive result when the evidence is insufficient.
          </p>
        </section>
      ),
    },
    {
      tab: "Results",
      content: (
        <section key="Results" className="sb-page">
          <p className="sb-kicker">p. 07 — results</p>
          <h2>
            Real garden photos <mark>made the difference.</mark>
          </h2>
          <p className="sb-lede">
            Fine-tuning with real-world photographs, measured on a held-out set
            of 310 images:
          </p>
          <div className="sb-bars">
            {results.map((r) => (
              <figure key={r.label} className="sb-bar-group">
                <figcaption>{r.label}</figcaption>
                <div
                  className="sb-bar sb-bar--before"
                  style={{ "--v": r.before } as React.CSSProperties}
                >
                  <span>{r.format(r.before)}</span>
                </div>
                <div
                  className="sb-bar sb-bar--after"
                  style={{ "--v": r.after } as React.CSSProperties}
                >
                  <span>{r.format(r.after)}</span>
                </div>
              </figure>
            ))}
            <p className="sb-bar-key sb-note">
              <i className="sb-bar-swatch sb-bar-swatch--before" /> before
              <i className="sb-bar-swatch sb-bar-swatch--after" /> after
              fine-tuning
            </p>
          </div>
          <aside className="sb-sticky sb-sticky--side">
            Findings were shown for about 22% of the images — the rest came back
            inconclusive. Fewer answers, far more of them right.
          </aside>
        </section>
      ),
    },
    {
      tab: "Learned",
      content: (
        <section key="Learned" className="sb-page sb-page--last">
          <p className="sb-kicker">p. 08 — what I learned</p>
          <blockquote className="sb-quote">
            Communicating uncertainty is <mark>part of building</mark> a useful
            AI product.
          </blockquote>
          <p className="sb-lede">
            to my petal strengthened my experience across product design,
            full-stack development and machine learning evaluation.
          </p>
          <p className="sb-sign sb-note">— with love, E.H.</p>
        </section>
      ),
    },
  ];
  return (
    <div
      className="sketchbook shell"
      style={{ "--nb-cover": "#1F3B2D" } as React.CSSProperties}
    >
      <PencilFilter />
      <Notebook pages={pages} storageKey={project.slug} />
    </div>
  );
}
