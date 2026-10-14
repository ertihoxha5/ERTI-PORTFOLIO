import { Fragment } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { Notebook, type NotebookPage } from "./Notebook";
import { PencilFilter } from "./Sketches";
import { RackSim } from "./RackSim";
import {
  FacilitySketch,
  FeatureIcon,
  LayersSketch,
  LoopSketch,
  StoryPanel,
} from "./DataCenterSketches";

const features = [
  {
    icon: "explore",
    title: "Interactive 3D exploration",
    text: "Orbit and first-person navigation, searchable infrastructure, and detailed rack inspection.",
  },
  {
    icon: "live",
    title: "Live simulation",
    text: "Adjustable workload, cooling, airflow, and environmental conditions with immediate visual and dashboard feedback.",
  },
  {
    icon: "incident",
    title: "Incident training",
    text: "Failure scenarios with remediation steps that encourage troubleshooting.",
  },
  {
    icon: "learn",
    title: "Guided learning",
    text: "Tutorials, quizzes, achievements, and a technical glossary.",
  },
  {
    icon: "tutor",
    title: "Contextual tutor",
    text: "A rule-based assistant that explains selected components and current simulation conditions.",
  },
  {
    icon: "studio",
    title: "Design studio",
    text: "Tools for experimenting with custom facility layouts.",
  },
] as const;

/**
 * The Data Center Simulator case study as a notebook (see Notebook.tsx):
 * a reseda cover, then pages of pencil sketches, an index-card feature
 * spread, a paper "toy" of the simulation, a storyboard and the taped-in
 * screenshot. Visitors can mark pages up with the red pen.
 */
export function DataCenterStory({ project }: { project: PortfolioProject }) {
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
            Field notes on turning power, heat and airflow into something you
            can explore, break and fix in the browser.
          </p>
        </Fragment>
      ),
    },
    {
      tab: "Challenge",
      content: (
        <section key="Challenge" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 01 — the challenge</p>
            <h2>
              Static diagrams can’t show <mark>what changes what.</mark>
            </h2>
            <p>
              Data center concepts are hard to grasp from static diagrams alone.
              Server load, cooling, airflow and power distribution are
              interconnected — learners need a way to see how changing one
              affects the others.
            </p>
            <p className="sb-hand">
              An interactive 3D learning platform that makes infrastructure
              easier to understand through exploration and experimentation.
            </p>
          </div>
          <figure className="sb-figure">
            <LoopSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Solution",
      content: (
        <section
          key="Solution"
          className="sb-page sb-page--split sb-page--flip"
        >
          <div className="sb-text">
            <p className="sb-kicker">p. 02 — my solution</p>
            <h2>
              A data hall you can <mark>walk into.</mark>
            </h2>
            <p>
              A browser-based simulator that turns these relationships into an
              interactive learning experience. Users explore a 3D facility,
              inspect equipment, adjust operating conditions, and watch
              simulated temperatures, power consumption and system alerts
              respond.
            </p>
          </div>
          <figure className="sb-figure">
            <FacilitySketch />
            <figcaption className="sb-note">the hall, from above</figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Features",
      content: (
        <section key="Features" className="sb-page">
          <p className="sb-kicker">p. 03 — key features</p>
          <h2>
            Six ways in, <mark>pinned to the page.</mark>
          </h2>
          <ul className="sb-cards">
            {features.map((f, i) => (
              <li key={f.title} style={{ "--i": i } as React.CSSProperties}>
                <FeatureIcon name={f.icon} />
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ),
    },
    {
      tab: "Try it",
      content: (
        <section key="Try it" className="sb-page">
          <p className="sb-kicker">p. 04 — try it on paper</p>
          <h2>
            Push the load. <mark>Watch the heat.</mark>
          </h2>
          <p className="sb-lede">
            The heart of the simulator in one rack: utilization drives power and
            heat, cooling pulls the other way. Drag both and see the status
            change.
          </p>
          <RackSim />
          <aside className="sb-sticky sb-sticky--side">
            A toy model on paper, made up for this page — not the simulator’s
            formulas. 27 °C is the top of ASHRAE’s recommended inlet range.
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
                src={
                  project.image ?? "/images/projects/datacenter-simulator.webp"
                }
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1100px) 90vw, 1000px"
              />
            </div>
            <figcaption className="sb-note">
              the real playground — racks in 3D, controls on the side
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Approach",
      content: (
        <section key="Approach" className="sb-page">
          <p className="sb-kicker">p. 05 — technical approach</p>
          <h2>
            Four parts that <mark>don’t step on each other.</mark>
          </h2>
          <div className="sb-cols">
            <figure className="sb-figure">
              <LayersSketch />
            </figure>
            <div className="sb-text">
              <p>
                React and TypeScript structure the interface and the
                infrastructure models; React Three Fiber and Three.js power the
                3D environment. Zustand keeps controls, equipment selection,
                simulation results and learning progress in sync.
              </p>
              <p className="sb-hand">
                Formulas, educational content, state and rendering live apart —
                so each is easier to maintain and extend.
              </p>
            </div>
          </div>
        </section>
      ),
    },
    {
      tab: "Design",
      content: (
        <section key="Design" className="sb-page">
          <p className="sb-kicker">p. 06 — the core design challenge</p>
          <h2>
            Connect every action to <mark>a consequence you can see.</mark>
          </h2>
          <p className="sb-lede">
            The challenge was joining technical detail to a clear learning
            experience. Visual overlays, component inspection and contextual
            explanations link what users do to what happens.
          </p>
          <ol className="sb-storyboard">
            <li>
              <StoryPanel step={1} />
              <span className="sb-note">1. raise rack utilization</span>
            </li>
            <li>
              <StoryPanel step={2} />
              <span className="sb-note">2. simulated power climbs</span>
            </li>
            <li>
              <StoryPanel step={3} />
              <span className="sb-note">
                3. heat shows in the scene &amp; dashboard
              </span>
            </li>
          </ol>
        </section>
      ),
    },
    {
      tab: "Outcome",
      content: (
        <section key="Outcome" className="sb-page sb-page--split sb-page--last">
          <div className="sb-text">
            <p className="sb-kicker">p. 07 — outcome</p>
            <h2>
              A working prototype that <mark>teaches by doing.</mark>
            </h2>
            <p>
              A functional educational prototype that brings infrastructure
              exploration, monitoring and troubleshooting into one experience.
            </p>
            <aside className="sb-sticky">
              The simulation uses simplified educational models; its outputs are
              intended for learning.
            </aside>
          </div>
          <div className="sb-text">
            <p className="sb-note">what it demonstrates:</p>
            <ul className="sb-checklist">
              <li className="is-done">Interactive 3D development</li>
              <li className="is-done">Frontend architecture</li>
              <li className="is-done">State management</li>
              <li className="is-done">
                Turning complex systems into usable interfaces
              </li>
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
      style={{ "--nb-cover": "#4F5A3A" } as React.CSSProperties}
    >
      <PencilFilter />
      <Notebook pages={pages} storageKey={project.slug} />
    </div>
  );
}
