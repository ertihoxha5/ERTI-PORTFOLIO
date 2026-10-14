import Link from "next/link";
import { hireLink } from "@/lib/site";
import { RollText } from "./RollText";
import { ArrowSwap } from "./ArrowSwap";

/** The primary "Hire me" call to action — opens the Google Form when set. */
export function HireButton({
  label = "Hire me",
  variant = "accent",
  className = "",
}: {
  label?: string;
  variant?: "accent" | "light" | "ghost";
  className?: string;
}) {
  const content = (
    <>
      <RollText>{label}</RollText>
      <ArrowSwap />
    </>
  );
  const classes = `btn btn--${variant} ${className}`;
  return hireLink.external ? (
    <a className={classes} href={hireLink.href} target="_blank" rel="noreferrer">
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link className={classes} href={hireLink.href}>
      {content}
    </Link>
  );
}
