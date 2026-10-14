import { ArrowUpRight } from "lucide-react";

/**
 * Two stacked arrows inside a clipped box: on hover of the parent link the
 * visible arrow shoots out up-right and its twin slides in from bottom-left.
 */
export function ArrowSwap({ size = 16 }: { size?: number }) {
  return (
    <span className="btn-icon arrow-swap" aria-hidden="true">
      <ArrowUpRight size={size} />
      <ArrowUpRight size={size} />
    </span>
  );
}
