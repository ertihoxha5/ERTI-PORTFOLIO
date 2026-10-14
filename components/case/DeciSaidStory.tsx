import { Fragment } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { Notebook, type NotebookPage } from "./Notebook";
import { PencilFilter } from "./Sketches";
import { AmbiguityToy } from "./AmbiguityToy";
import {
  ChainSketch,
  ConversationSketch,
  GaugeSketch,
  GraphSketch,
  InterpretSketch,
  UnblockSketch,
} from "./DeciSaidSketches";

const lifecycle = [
  "confirmed",
  "owner changed",
  "deadline changed",
  "blocked",
  "completed",
  "reopened",
  "rejected",
  "superseded",
];
const signals = [
  "missing ownership",
  "vague deadlines",
  "unresolved prerequisites",
  "conflicts",
  "ambiguity",
  "owner workload",
  "unrealistic timing",
  "low extraction confidence",
];
const areas = [
  "Dashboard",
  "Meetings",
  "Decisions",
  "Dependencies",
  "Tasks",
  "Reports",
  "Teams",
  "Integrations",
  "Settings",
];

/**
 * DeciSaid's case study as a notebook (see Notebook.tsx): conversation →
 * decision, told with pencil sketches, a paper Ambiguity Radar to play with,
 * the cross-meeting conflict from the sample scenario, and honest notes on
 * what is finished and what is still in progress.
 */
export function DeciSaidStory({ project }: { project: PortfolioProject }) {
  const pages: NotebookPage[] = [
    {
      tab: "Cover",
      content: (
        <Fragment key="Cover">
          <span className="nb-label">
            <small>Case study · in progress</small>
            <strong>{project.title}</strong>
            <em>turning team conversations into accountable decisions</em>
          </span>
          <p className="nb-cover-note">
            My latest project, still being built. Notes on keeping a decision
            useful long after the meeting that made it.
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
              A decision should outlive <mark>the meeting.</mark>
            </h2>
            <p>{project.overview}</p>
            <p className="sb-hand">
              Teams need to know why a decision exists, who owns it, what could
              stop it, and whether a later conversation changed it.
            </p>
          </div>
          <figure className="sb-figure">
            <ConversationSketch />
            <figcaption className="sb-note">
              talk in, accountability out
            </figcaption>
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
              Notes capture words, <mark>not agreements.</mark>
            </h2>
            <p>
              “We should aim to launch next week” can look like a commitment
              even when no one accepted responsibility or confirmed a date.
              People leave the same meeting with different understandings.
            </p>
            <p>
              Across meetings it gets worse: one team agrees a launch date while
              another discussion sets a prerequisite that makes it unrealistic —
              both buried in separate transcripts until delivery suffers.
            </p>
          </div>
          <figure className="sb-figure">
            <InterpretSketch />
            <figcaption className="sb-note">
              one sentence, three meetings’ worth of confusion
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Approach",
      content: (
        <section key="Approach" className="sb-page">
          <p className="sb-kicker">p. 03 — the product approach</p>
          <h2>
            One connected chain, <mark>from talk to outcome.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <ChainSketch />
          </figure>
          <div className="sb-cols">
            <div className="sb-text">
              <p>
                Users submit a transcript or notes with meeting details.
                DeciSaid then streams its progress through each stage:
              </p>
              <ol className="sb-steps">
                <li>parse the text</li>
                <li>extract candidate decisions &amp; action items</li>
                <li>check for ambiguous language</li>
                <li>compare with workspace history</li>
                <li>assess execution risk</li>
              </ol>
            </div>
            <div className="sb-text">
              <p>
                Each decision can carry a description, rationale, owner,
                deadline, confidence score, source quote, timestamp, related
                tasks and links to other decisions.
              </p>
              <p className="sb-hand">
                Missing information stays visible — so the team resolves it
                deliberately.
              </p>
            </div>
          </div>
        </section>
      ),
    },
    {
      tab: "Evidence",
      content: (
        <section key="Evidence" className="sb-page">
          <p className="sb-kicker">p. 04 — building trust through evidence</p>
          <h2>
            Every decision points back to <mark>what was actually said.</mark>
          </h2>
          <div className="sb-cols">
            <blockquote className="sb-source">
              <span className="sb-note">
                Alex Kim · Product Strategy Sync · 10:24
              </span>
              “Let’s go ahead and launch the v2 pricing with a 20% annual
              discount. I’ll take ownership of the pricing page and{" "}
              <mark>we should aim to get this live by the end of Q4.</mark>”
            </blockquote>
            <ul className="sb-list">
              <li>
                Source quotes are <b>checked against the transcript</b>.
              </li>
              <li>
                Output that can’t be grounded is{" "}
                <b>re-anchored with lower confidence, or removed</b>.
              </li>
              <li>
                Unknown owners, dates and rationale <b>stay empty</b> — never
                invented.
              </li>
              <li>
                Low confidence, high ambiguity or no owner →{" "}
                <b>needs confirmation</b>. Everything else starts as a{" "}
                <b>draft</b>.
              </li>
            </ul>
          </div>
          <aside className="sb-sticky">
            Human judgment stays in the loop exactly where interpretation
            becomes an operational commitment.
          </aside>
        </section>
      ),
    },
    {
      tab: "Ambiguity",
      content: (
        <section key="Ambiguity" className="sb-page">
          <p className="sb-kicker">p. 05 — ambiguity radar</p>
          <h2>
            Circle the hedges <mark>before they become misses.</mark>
          </h2>
          <p className="sb-lede">
            Phrases like “maybe”, “we should aim to” or “someone from design”
            can signal unresolved intent, timing or ownership. Reviewers then
            confirm, reject, edit or request confirmation — ambiguity becomes a
            review queue. Try it:
          </p>
          <AmbiguityToy />
          <aside className="sb-sticky sb-sticky--side">
            This page only matches keywords. The real radar also weighs context
            — a clear owner and date, or someone confirming, changes what a
            hedge means.
          </aside>
        </section>
      ),
    },
    {
      tab: "Connections",
      content: (
        <section key="Connections" className="sb-page">
          <p className="sb-kicker">
            p. 06 — connecting decisions across meetings
          </p>
          <h2>
            The launch date <mark>that couldn’t happen.</mark>
          </h2>
          <figure className="sb-figure sb-figure--wide">
            <GraphSketch />
          </figure>
          <p className="sb-lede">
            Embeddings and similarity search find potentially related decisions
            in a workspace, then each pair is classified as a dependency,
            blocker, conflict, superseding decision or related item. In the
            sample scenario, “launch enterprise subscriptions next Monday” meets
            an earlier rule: the enterprise plan launches only after SOC 2
            certification. An interactive graph lets users search, filter for
            blockers or conflicts, and open any record.
          </p>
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
                  project.image ?? "/images/projects/decisaid-dashboard.webp"
                }
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1100px) 90vw, 1000px"
              />
            </div>
            <figcaption className="sb-note">
              the dashboard — feed, source grounding, lifecycle and the radar
            </figcaption>
          </figure>
        </section>
      ),
    },
    {
      tab: "Execution",
      content: (
        <section key="Execution" className="sb-page">
          <p className="sb-kicker">p. 07 — after the meeting</p>
          <h2>
            Track what happens <mark>next, and why.</mark>
          </h2>
          <div className="sb-cols">
            <div className="sb-text">
              <p>
                Linked action items carry assignees, due dates, priorities and
                completion states. An append-only history records every change:
              </p>
              <ul className="sb-stamps">
                {lifecycle.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
            <div className="sb-text">
              <p>
                When a prerequisite is completed, its dependents are checked. If
                every prerequisite is done, the decision is unblocked and its
                owner notified — in-app, plus Slack and email when configured.
              </p>
            </div>
          </div>
          <figure className="sb-figure sb-figure--wide">
            <UnblockSketch />
          </figure>
        </section>
      ),
    },
    {
      tab: "Risk",
      content: (
        <section key="Risk" className="sb-page sb-page--split">
          <div className="sb-text">
            <p className="sb-kicker">p. 08 — explaining execution risk</p>
            <h2>
              A score from 0 to 100, <mark>with its reasons.</mark>
            </h2>
            <p>
              The reversal-risk engine reads signals, then explains them and
              recommends a fix — clarify a deadline, assign an owner, resolve a
              conflict.
            </p>
            <ul className="sb-tags">
              {signals.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <figure className="sb-figure">
            <GaugeSketch />
            <aside className="sb-sticky sb-sticky--side">
              A prioritization aid. Its value is in exposing the factors — it is
              not a statistically validated prediction of failure.
            </aside>
          </figure>
        </section>
      ),
    },
    {
      tab: "Workspace",
      content: (
        <section key="Workspace" className="sb-page">
          <p className="sb-kicker">p. 09 — designing a connected workspace</p>
          <h2>
            Nine rooms, <mark>one drawer, one shortcut.</mark>
          </h2>
          <ul className="sb-rooms">
            {areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <div className="sb-cols">
            <p>
              The dashboard brings together decision activity, ambiguity,
              blockers, lifecycle changes, source grounding and risk. A shared{" "}
              <b>decision drawer</b> shows evidence, ownership, risk,
              relationships and history without leaving the current view.
            </p>
            <p>
              The <kbd className="sb-key">Ctrl</kbd>{" "}
              <kbd className="sb-key">K</kbd> command palette searches meetings,
              decisions, tasks and people. Onboarding, sample data, empty and
              loading states carry the first-use experience.
            </p>
          </div>
        </section>
      ),
    },
    {
      tab: "Engineering",
      content: (
        <section key="Engineering" className="sb-page">
          <p className="sb-kicker">p. 10 — engineering the platform</p>
          <h2>
            Services in boxes, <mark>a fallback for everything.</mark>
          </h2>
          <div className="sb-boxes">
            <div>
              <b>Services</b>
              <span>
                extraction · ambiguity · dependencies · risk · lifecycle ·
                notifications
              </span>
            </div>
            <div>
              <b>AI providers</b>
              <span>
                Anthropic or OpenAI behind one abstraction, Zod-validated
                output, offline heuristic fallback
              </span>
            </div>
            <div>
              <b>Data</b>
              <span>
                PostgreSQL via Prisma, pgvector for similarity, a repository
                interface with an in-memory version for tests
              </span>
            </div>
            <div>
              <b>Streaming</b>
              <span>the analysis endpoint streams progress as NDJSON</span>
            </div>
            <div>
              <b>Interface</b>
              <span>
                Next.js App Router, React, TypeScript, Tailwind, Radix UI, React
                Flow, Recharts, Framer Motion
              </span>
            </div>
            <div>
              <b>Access</b>
              <span>
                scrypt hashing, hashed session tokens + httpOnly cookie, admin /
                lead / member / viewer roles, workspace-scoped queries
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
            <p className="sb-kicker">p. 11 — current scope &amp; outcome</p>
            <h2>
              A working foundation — <mark>still being built.</mark>
            </h2>
            <p>
              The MVP connects transcript analysis to review, evidence,
              dependencies, risk, actions, history and notifications, with smoke
              tests and browser end-to-end scripts for key auth and workspace
              flows.
            </p>
            <aside className="sb-sticky">
              No customer adoption, time savings or delivery improvements have
              been measured yet — that needs user research and production data.
            </aside>
          </div>
          <div className="sb-text">
            <ul className="sb-checklist">
              <li className="is-done">Transcript → reviewable decisions</li>
              <li className="is-done">
                Source grounding &amp; Ambiguity Radar
              </li>
              <li className="is-done">
                Dependency graph, risk &amp; lifecycle
              </li>
              <li className="is-done">Slack &amp; email (when configured)</li>
              <li className="is-half">
                Google Calendar — adapter built, OAuth to do
              </li>
              <li className="is-half">Zoom / Teams / Meet — demo recordings</li>
              <li>Automated speech-to-text</li>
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
      style={{ "--nb-cover": "#24202C" } as React.CSSProperties}
    >
      <PencilFilter />
      <Notebook pages={pages} storageKey={project.slug} />
    </div>
  );
}
