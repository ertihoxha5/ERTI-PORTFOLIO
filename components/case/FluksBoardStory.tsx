import { Fragment } from "react";
import Image from "next/image";
import { Notebook, type NotebookPage } from "./Notebook";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { LoadMath } from "./LoadMath";
import {
  ArrowDoodle,
  BrainSketch,
  IngredientsSketch,
  KanbanSketch,
  PencilFilter,
  ScaleSketch,
  StackSketch,
} from "./Sketches";

/**
 * FluksBoard's case study as a notebook: a cover, then ruled paper pages
 * that turn in 3D, with pencil drawings that draw themselves in as each page
 * opens, margin notes, sticky notes and a taped-in screenshot. Visitors can
 * mark pages up with a red pen.
 */
export function FluksBoardStory({ project }: { project: PortfolioProject }) {
  const pages: NotebookPage[] = [
    {
      tab: "Cover",
      content: (
        <Fragment key="Cover">
          <span className="nb-label">
            <small>Case study</small>
            <strong>{project.title}</strong>
            <em>{project.category.toLowerCase()}</em>
          </span>
          <p className="nb-cover-note">
            Nine pages of notes, sketches and maths on how FluksBoard makes team
            workload visible.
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
              Does this person have room for <mark>another task?</mark>
            </h2>
            <p>{project.overview}</p>
            <p className="sb-hand">
              The central question was simple: how can a task management tool
              show whether someone has room for another task?
            </p>
          </div>
          <figure className="sb-figure">
            <BrainSketch level={0.62} label="15 / 24 — balanced" />
            <figcaption className="sb-note">the idea, on one napkin</figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Problem",
      content: (
        <section key="Problem" className="sb-page sb-page--split sb-page--flip">
          <div className="sb-text">
            <p className="sb-kicker">p. 02 — the problem</p>
            <h2>
              A task count tells only <mark>part of the story.</mark>
            </h2>
            <p>
              Two people can have the same number of assignments while facing
              very different demands. A complex task with an urgent deadline can
              require more attention than several smaller tasks.
            </p>
            <p>
              I approached FluksBoard around the idea that workload should be
              visible alongside task progress — a clearer starting point for
              conversations about capacity and ownership.
            </p>
          </div>
          <figure className="sb-figure">
            <ScaleSketch />
            <figcaption className="sb-note">
              same count, different weight
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Approach",
      content: (
        <section key="Approach" className="sb-page">
          <p className="sb-kicker">p. 03 — the approach</p>
          <h2>
            A familiar Kanban, plus a score called <mark>Neural Load.</mark>
          </h2>
          <div className="sb-cols">
            <figure className="sb-figure">
              <KanbanSketch />
              <figcaption className="sb-note">
                every card carries its load
              </figcaption>
            </figure>
            <div className="sb-text">
              <p>Each task gets a score from three inputs:</p>
              <ul className="sb-list">
                <li>
                  <b>Complexity</b> — the estimated difficulty of the work.
                </li>
                <li>
                  <b>Priority</b> — its relative importance.
                </li>
                <li>
                  <b>Deadline pressure</b> — how soon it needs attention.
                </li>
              </ul>
            </div>
          </div>
          <figure className="sb-figure sb-figure--wide">
            <IngredientsSketch />
          </figure>
          <aside className="sb-sticky">
            <b>Note to self:</b> this is a rule-based workload estimate. The
            name describes the product concept — the score does not measure
            brain activity or actual cognitive capacity.
          </aside>
        </section>
      ),
    },
    {
      tab: "Signal",
      content: (
        <section key="Signal" className="sb-page">
          <p className="sb-kicker">p. 04 — score → signal</p>
          <h2>
            Make the calculation <mark>readable at a glance.</mark>
          </h2>
          <p className="sb-lede">
            A brain illustration with changing heat levels represents workload.
            A status label, a number and a remaining-capacity message back it
            up, so the result never depends on colour alone.
          </p>
          <div className="sb-brains">
            <BrainSketch level={0.3} label="plenty of room" />
            <div className="sb-brain-annotated">
              <BrainSketch level={0.62} label="balanced" />
              <ArrowDoodle className="sb-arrow--a" />
              <span className="sb-note sb-callout sb-callout--a">
                status label
              </span>
              <span className="sb-note sb-callout sb-callout--b">
                score: 15/24 NL
              </span>
              <span className="sb-note sb-callout sb-callout--c">
                9 points free
              </span>
            </div>
            <BrainSketch level={1} label="overloaded" />
          </div>
          <p className="sb-hand sb-center">
            An abstract score becomes a practical question: does this assignment
            fit within the person’s remaining capacity?
          </p>
        </section>
      ),
    },
    {
      tab: "Demo",
      content: (
        <section key="Demo" className="sb-page">
          <p className="sb-kicker">p. 05 — the live demo</p>
          <h2>
            Show your working, <mark>like a maths exam.</mark>
          </h2>
          <p className="sb-lede">
            The landing page has a live demo: visitors adjust complexity,
            priority, deadline pressure and current load, and see the
            visualization, the controls and the breakdown side by side. Here is
            its example, worked on paper — try the load.
          </p>
          <LoadMath />
          <aside className="sb-sticky sb-sticky--side">
            24 points is a prototype reference value. Real teams would need it
            validated and customised.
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
                src={project.image ?? "/images/projects/fluksboard-demo.webp"}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1100px) 90vw, 1000px"
              />
            </div>
            <figcaption className="sb-note">
              the real thing — brain, controls and calculation in one view
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Style",
      content: (
        <section key="Style" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 06 — visual direction</p>
            <h2>
              White, charcoal, <mark>one loud red.</mark>
            </h2>
            <p>
              A restrained palette, bold typography and clearly separated cards
              keep the interface easy to scan. Large numbers establish the main
              result; supporting text explains it — an immediate overview and a
              detailed explanation in the same view.
            </p>
          </div>
          <figure
            className="sb-figure sb-swatches"
            aria-label="Palette: white, charcoal and red"
          >
            <span style={{ "--sw": "#FFFFFF" } as React.CSSProperties}>
              <i />
              <em className="sb-note">white</em>
            </span>
            <span style={{ "--sw": "#1F1F22" } as React.CSSProperties}>
              <i />
              <em className="sb-note">charcoal</em>
            </span>
            <span style={{ "--sw": "#E0282E" } as React.CSSProperties}>
              <i />
              <em className="sb-note">red</em>
            </span>
            <strong className="sb-type" aria-hidden="true">
              15/24
            </strong>
          </figure>
        </section>
      ),
    },
    {
      tab: "Build",
      content: (
        <section key="Build" className="sb-page">
          <p className="sb-kicker">p. 07 — implementation</p>
          <h2>
            Boards, members, deadlines — <mark>and the scoring logic.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <StackSketch />
          </figure>
          <p className="sb-lede">
            React and JavaScript with Bootstrap for the interface, Node.js and
            Express.js for the backend, MySQL for persistence and JWT
            authentication for accounts. The scoring logic converts task
            attributes into a consistent value, and the interactive demo makes
            that logic visible before anyone creates an account.
          </p>
        </section>
      ),
    },
    {
      tab: "Outcome",
      content: (
        <section key="Outcome" className="sb-page sb-page--split sb-page--flip">
          <div className="sb-text">
            <p className="sb-kicker">p. 08 — outcome &amp; next steps</p>
            <h2>
              An implemented concept, <mark>not a proven one — yet.</mark>
            </h2>
            <p>
              FluksBoard shows one way to bring workload awareness into task
              planning. Improvements in productivity or reductions in overload
              have not been validated.
            </p>
          </div>
          <ul className="sb-checklist">
            <li className="is-done">Implemented product concept</li>
            <li className="is-done">
              Interactive explanation of the core feature
            </li>
            <li>Test whether teams understand the score</li>
            <li>See if it helps when assigning tasks</li>
            <li>Find out which capacity settings teams need</li>
            <li>Let individual estimates and feedback tune the model</li>
          </ul>
        </section>
      ),
    },
    {
      tab: "Learned",
      content: (
        <section key="Learned" className="sb-page sb-page--last">
          <p className="sb-kicker">p. 09 — what I learned</p>
          <blockquote className="sb-quote">
            A workload indicator needs more than a compelling visual. People
            need to understand <mark>where its value comes from</mark>, what it
            means, and how to act on it.
          </blockquote>
          <p className="sb-lede">
            The strongest design decision was pairing the visual signal with an
            explicit calculation. It makes the concept easier to explore, and
            gives people a basis for judging whether it fits their workflow.
          </p>
          <p className="sb-sign sb-note">— E.H.</p>
        </section>
      ),
    },
  ];
  return (
    <div className="sketchbook shell">
      <PencilFilter />
      <Notebook pages={pages} storageKey={project.slug} />
    </div>
  );
}
