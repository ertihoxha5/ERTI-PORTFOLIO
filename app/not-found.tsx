import Link from "next/link";
import { RollText } from "@/components/ui/RollText";

export default function NotFound() {
  return (
    <section className="not-found shell">
      <div className="mini-terminal">
        <div className="terminal-bar">
          <span className="terminal-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>zsh — 404</span>
        </div>
        <div className="terminal-body">
          <p>
            <span className="t-user">erti@portfolio</span>{" "}
            <span className="t-sign">$</span> cd this-page
          </p>
          <p className="t-out t-err">cd: no such file or directory</p>
          <p>
            <span className="t-user">erti@portfolio</span>{" "}
            <span className="t-sign">$</span>
            <span className="t-caret" aria-hidden="true" />
          </p>
        </div>
      </div>
      <h1>
        This page took <em>a different turn.</em>
      </h1>
      <Link className="btn btn--accent" href="/">
        <RollText>Back home</RollText>
      </Link>
    </section>
  );
}
