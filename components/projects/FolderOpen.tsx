"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
} from "react";

type Opening = {
  href: string;
  title: string;
  tone: string;
  toneOn: string;
  /** Where the clicked folder sits, as a fraction of the viewport. */
  x: number;
  y: number;
  sx: number;
  sy: number;
};
type Phase = "from" | "run" | "leave";

/** Start loading the page this soon after the click (mid-animation)… */
const NAV_MS = 120;
/** …but keep the overlay up at least until grow + flap + sheet finish. */
const OPEN_MS = 460;
const LEAVE_MS = 280;

const FolderOpenContext = createContext<(opening: Opening) => void>(() => {});

/**
 * Plays the "folder opens to fill the page" transition: the clicked folder is
 * cloned as a fixed overlay at its exact position, grows to cover the
 * viewport, its front flap falls open and a sheet in the page colour rises
 * out of it. Then the route changes underneath and the overlay fades away.
 */
export function FolderOpenProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [opening, setOpening] = useState<Opening | null>(null);
  const [phase, setPhase] = useState<Phase>("from");
  const [ready, setReady] = useState(false);

  const start = useCallback(
    (next: Opening) => {
      router.prefetch(next.href);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(next.href);
        return;
      }
      setOpening(next);
      setReady(false);
      setPhase("from");
    },
    [router],
  );

  // Paint the overlay at the folder's position first, then let it grow.
  useEffect(() => {
    if (!opening || phase !== "from") return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setPhase("run"));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [opening, phase]);

  // Navigate early, while the folder is still opening, so the page loads in
  // parallel with the animation instead of after it.
  useEffect(() => {
    if (!opening || phase !== "run") return;
    const nav = window.setTimeout(() => {
      if (opening.href !== pathname) router.push(opening.href);
    }, NAV_MS);
    const done = window.setTimeout(() => setReady(true), OPEN_MS);
    return () => {
      window.clearTimeout(nav);
      window.clearTimeout(done);
    };
    // pathname is read once at the start of the run on purpose
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opening, phase, router]);

  // The animation is done and the project page is underneath: fade out.
  useEffect(() => {
    if (opening && phase === "run" && ready && pathname === opening.href)
      setPhase("leave");
  }, [pathname, opening, phase, ready]);

  useEffect(() => {
    if (phase !== "leave") return;
    const id = window.setTimeout(() => {
      setOpening(null);
      setPhase("from");
    }, LEAVE_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  return (
    <FolderOpenContext.Provider value={start}>
      {children}
      {opening && (
        <div
          className={`folder-zoom is-${phase}`}
          role="status"
          aria-label={`Opening ${opening.title}`}
          style={
            {
              "--fx": opening.x,
              "--fy": opening.y,
              "--fsx": opening.sx,
              "--fsy": opening.sy,
              "--tone": opening.tone,
              "--tone-on": opening.toneOn,
            } as React.CSSProperties
          }
        >
          <div className="fz-folder" aria-hidden="true">
            <div className="fz-back" />
            <div className="fz-sheet" />
            <div className="fz-front">
              <span className="fz-status">opening folder</span>
              <span className="fz-title">{opening.title}</span>
            </div>
          </div>
        </div>
      )}
    </FolderOpenContext.Provider>
  );
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  title: string;
};

/**
 * A normal link (crawlable, middle-click friendly) wrapping a <Folder />.
 * A plain click plays the folder-open transition before navigating.
 */
export function FolderLink({ href, title, onClick, ...rest }: Props) {
  const open = useContext(FolderOpenContext);
  const router = useRouter();
  // Fetch the project page as soon as someone shows intent, so the click is instant.
  const warm = () => router.prefetch(href);
  return (
    <Link
      href={href}
      prefetch
      onPointerEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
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
        // The visual to grow from: a <Folder /> or a cabinet card (both marked data-folder).
        const folder =
          event.currentTarget.querySelector<HTMLElement>("[data-folder]") ??
          event.currentTarget;
        const rect = folder.getBoundingClientRect();
        const style = getComputedStyle(folder);
        open({
          href,
          title,
          tone: style.getPropertyValue("--tone").trim(),
          toneOn: style.getPropertyValue("--tone-on").trim(),
          x: rect.left / window.innerWidth,
          y: rect.top / window.innerHeight,
          sx: rect.width / window.innerWidth,
          sy: rect.height / window.innerHeight,
        });
      }}
      data-cursor="Open"
      {...rest}
    />
  );
}
