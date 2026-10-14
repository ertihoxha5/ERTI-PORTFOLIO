import { Fragment } from "react";

/** Splits a line into masked words that slide up in sequence (CSS only). */
export function Words({
  text,
  start = 0,
  className = "",
}: {
  text: string;
  start?: number;
  className?: string;
}) {
  return (
    <span className={`words ${className}`} aria-hidden="true">
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="word">
            <span style={{ "--i": start + i } as React.CSSProperties}>{word}</span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
