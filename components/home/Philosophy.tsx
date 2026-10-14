type Kind = "feel" | "hover" | "rhythm" | "fast" | "useful" | "delightful";

const notes: { kind: Kind; text: string }[] = [
  {
    kind: "feel",
    text: "You rarely see good motion. You notice the moment it’s missing.",
  },
  {
    kind: "hover",
    text: "Around 100 ms between pointer and response still reads as instant.",
  },
  {
    kind: "rhythm",
    text: "Spacing on a steady scale, so the eye can keep the beat.",
  },
  {
    kind: "fast",
    text: "Perceived speed is a design decision as much as an engineering one.",
  },
  { kind: "useful", text: "If it doesn’t help, no animation will save it." },
  {
    kind: "delightful",
    text: "The small surprise that makes people come back.",
  },
];

/** An italic "specimen" word that acts out what it means (hover to replay). */
function Spec({ kind, children }: { kind: Kind; children: string }) {
  const n = notes.findIndex((note) => note.kind === kind) + 1;
  const word =
    kind === "rhythm"
      ? children.split("").map((ch, i) => (
          <span key={i} style={{ "--c": i } as React.CSSProperties}>
            {ch}
          </span>
        ))
      : children;
  return (
    <span className={`spec spec--${kind}`}>
      <span className="spec-word">{word}</span>
      <sup aria-hidden="true">{n}</sup>
      <span className="spec-fx" aria-hidden="true">
        {kind === "hover" && <span className="spec-tag">↖ 100 ms</span>}
        {kind === "fast" && (
          <>
            <i />
            <i />
            <i />
          </>
        )}
        {kind === "useful" && (
          <svg viewBox="0 0 200 24" preserveAspectRatio="none">
            <path d="M4 14 Q60 22 120 12 T196 10" pathLength={1} />
          </svg>
        )}
        {kind === "delightful" &&
          [0, 1, 2, 3, 4].map((i) => (
            <i key={i} style={{ "--s": i } as React.CSSProperties}>
              ✦
            </i>
          ))}
      </span>
    </span>
  );
}

/**
 * The Philosophy section as an editor's page: a statement set in Arial, with
 * six Times-italic specimen words that each perform the detail they name
 * (they play once on arrival and replay on hover), and footnotes that light
 * up with them. The background turns grape here (data-wash).
 */
export function Philosophy() {
  return (
    <section
      className="philo statement-section shell"
      aria-labelledby="philo-title"
      data-wash="#58427C"
    >
      <span className="philo-quote" aria-hidden="true">
        “
      </span>
      <header className="philo-head" data-reveal>
        <p className="eyebrow">
          <span className="num">(✦)</span> Philosophy
        </p>
        <p className="philo-kicker">
          a note on <em>details</em>
        </p>
      </header>

      <h2 id="philo-title" className="philo-text" data-reveal="blur">
        I care about the details people <Spec kind="feel">feel</Spec> but rarely
        notice — the timing of a <Spec kind="hover">hover</Spec>, the{" "}
        <Spec kind="rhythm">rhythm</Spec> of a page, the half-second that makes
        an app feel <Spec kind="fast">fast.</Spec> Good software should be{" "}
        <Spec kind="useful">useful</Spec> first and{" "}
        <Spec kind="delightful">delightful</Spec> always.
      </h2>

      <ol className="philo-notes" data-reveal>
        {notes.map((note, i) => (
          <li key={note.kind} className={`note--${note.kind}`}>
            <span className="philo-note-n">{i + 1}</span>
            <em>{note.kind}</em>
            <span>{note.text}</span>
          </li>
        ))}
      </ol>
      <p className="philo-hint" data-reveal>
        ↖ hover the italic words
      </p>
    </section>
  );
}
