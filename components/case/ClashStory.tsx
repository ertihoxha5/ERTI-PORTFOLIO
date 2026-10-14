import { Fragment } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { Notebook, type NotebookPage } from "./Notebook";
import { PencilFilter } from "./Sketches";
import { BugHunt } from "./BugHunt";
import { DuelSketch, SandboxSketch, ThirdPersonSketch } from "./ClashSketches";

const modes = [
  {
    name: "Bug identification",
    text: "Find the faulty lines in a code snippet.",
  },
  {
    name: "Write the function",
    text: "Code against test cases until every one goes green.",
  },
  { name: "Code audit", text: "Hunt a hidden defect inside a larger module." },
  {
    name: "Rival battles",
    text: "Timed duels against NPC rivals add pressure.",
  },
  { name: "Bug Hunter", text: "Debugging tasks inside an arcade game." },
];
const leaderboard = [
  ["CodeNinja", 1950],
  ["SyntaxStorm", 1820],
  ["DevQueen", 1740],
] as const;

/**
 * Clash of Errors' case study as a notebook (see Notebook.tsx), written like
 * a quest log: pencil sketches, game-style mode cards, a playable
 * "find the faulty line" round and the progression system drawn out.
 */
export function ClashStory({ project }: { project: PortfolioProject }) {
  const pages: NotebookPage[] = [
    {
      tab: "Cover",
      content: (
        <Fragment key="Cover">
          <span className="nb-label">
            <small>Quest log · season 01</small>
            <strong>{project.title}</strong>
            <em>gamifying the debugging experience</em>
          </span>
          <p className="nb-cover-note">
            How debugging practice became an arena — with real code, a clock and
            rivals.
          </p>
        </Fragment>
      ),
    },
    {
      tab: "Goal",
      content: (
        <section key="Goal" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 01 — the challenge</p>
            <h2>
              Make debugging fun, <mark>keep the code real.</mark>
            </h2>
            <p>{project.overview}</p>
            <p className="sb-hand">
              Different ways to practise, clear feedback, and every activity
              tied to progress that means something.
            </p>
          </div>
          <figure className="sb-figure">
            <DuelSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Modes",
      content: (
        <section key="Modes" className="sb-page">
          <p className="sb-kicker">p. 02 — the solution</p>
          <h2>
            Three ways to learn, <mark>two ways to fight.</mark>
          </h2>
          <ul className="sb-modes">
            {modes.map((m, i) => (
              <li key={m.name} style={{ "--i": i } as React.CSSProperties}>
                <span className="sb-modes-num">0{i + 1}</span>
                <b>{m.name}</b>
                <span>{m.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ),
    },
    {
      tab: "Play",
      content: (
        <section key="Play" className="sb-page">
          <p className="sb-kicker">p. 03 — try a round</p>
          <h2>
            Click the line <mark>that lies.</mark>
          </h2>
          <BugHunt />
          <aside className="sb-sticky sb-sticky--side">
            A mini round made for this page. In the real game, bug and audit
            answers are graded on the server.
          </aside>
        </section>
      ),
    },
    {
      tab: "Progress",
      content: (
        <section key="Progress" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 04 — progression</p>
            <h2>
              One account, <mark>one climb.</mark>
            </h2>
            <p>
              XP, rank badges, leaderboards and unlockable rewards connect every
              mode. Angled panels, bold type and game-style interfaces carry the
              same visual language across the dashboard, challenges and
              profiles.
            </p>
          </div>
          <div className="sb-progress">
            <div className="sb-xp">
              <span className="sb-note">level 24 → 25</span>
              <span className="sb-xp-bar">
                <i />
              </span>
            </div>
            <ul className="sb-badges" aria-label="Rank badges (illustration)">
              <li>I</li>
              <li>II</li>
              <li>III</li>
            </ul>
            <ol className="sb-board" aria-label="Leaderboard">
              {leaderboard.map(([name, score]) => (
                <li key={name}>
                  <span>{name}</span>
                  <b>{score}</b>
                </li>
              ))}
            </ol>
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
                src={
                  project.image ?? "/images/projects/clash-of-errors-home.webp"
                }
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1100px) 90vw, 1000px"
              />
            </div>
            <figcaption className="sb-note">
              the arena — a code duel and the rival leaderboard
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Fair play",
      content: (
        <section key="Fair play" className="sb-page">
          <p className="sb-kicker">p. 05 — technical approach</p>
          <h2>
            Run code safely, <mark>grade it honestly.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <SandboxSketch />
          </figure>
          <div className="sb-cols">
            <p>
              Coding exercises run in browser Web Workers with timeouts, so an
              endless loop can’t freeze the page. Bug identification and audit
              answers are graded on the server.
            </p>
            <p>
              React and TypeScript with vinext and Vite, on Cloudflare Workers,
              D1 and Drizzle ORM. Persistent sessions handle sign-in, and a
              database-backed reward ledger prevents duplicate awards.
            </p>
          </div>
        </section>
      ),
    },
    {
      tab: "3D",
      content: (
        <section key="3D" className="sb-page">
          <p className="sb-kicker">p. 06 — gameplay foundations</p>
          <h2>
            A third-person world, <mark>ready to grow.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <ThirdPersonSketch />
          </figure>
          <p className="sb-lede">
            A Three.js third-person movement preview with collision detection,
            camera controls, jumping and dodging — a foundation for further
            gameplay.
          </p>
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
              Real exercises, <mark>real game mechanics.</mark>
            </h2>
            <p>
              Clash of Errors brings practical coding exercises and game
              mechanics into one cohesive product.
            </p>
          </div>
          <div className="sb-text">
            <p className="sb-note">what it demonstrates:</p>
            <ul className="sb-checklist">
              <li className="is-done">Full-stack development</li>
              <li className="is-done">Interactive interface design</li>
              <li className="is-done">Browser-based code execution</li>
              <li className="is-done">3D gameplay foundations</li>
            </ul>
            <p className="sb-sign sb-note">— GG, E.H.</p>
          </div>
        </section>
      ),
    },
  ];
  return (
    <div
      className="sketchbook shell"
      style={{ "--nb-cover": "#2A2216" } as React.CSSProperties}
    >
      <PencilFilter />
      <Notebook pages={pages} storageKey={project.slug} />
    </div>
  );
}
