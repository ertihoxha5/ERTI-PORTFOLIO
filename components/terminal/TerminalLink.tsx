"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import type { TerminalScript } from "@/lib/terminal";
import { useTerminal } from "./TerminalProvider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  script: TerminalScript;
};

/**
 * A normal link (crawlable, middle-click friendly) that plays a short
 * terminal sequence before client-side navigation on a plain click.
 */
export function TerminalLink({ href, script, onClick, ...rest }: Props) {
  const run = useTerminal();
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        run({ href, ...script });
      }}
      {...rest}
    />
  );
}
