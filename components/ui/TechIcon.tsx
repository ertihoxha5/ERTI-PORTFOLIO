import type { ReactNode } from "react";

/**
 * Hand-drawn badge icons: one simple 24×24 line glyph per technology, all in
 * the same 1.6px stroke style and `currentColor`, so they sit together as a
 * single personal set rather than a mix of brand logos.
 */
const glyphs: Record<string, ReactNode> = {
  react: (
    <>
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  next: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 16V8l7 9.5M15.5 8v5" />
    </>
  ),
  typescript: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7 10.5h5M9.5 10.5V17M17.5 11.2c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 1.9 3.7 1 3.7 3.2 0 .9-.8 1.5-1.9 1.5-.9 0-1.6-.4-2-1" />
    </>
  ),
  javascript: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M11 10v5.2c0 1.1-.7 1.8-1.8 1.8-.7 0-1.2-.3-1.5-.8M17.5 11.2c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 1.9 3.7 1 3.7 3.2 0 .9-.8 1.5-1.9 1.5-.9 0-1.6-.4-2-1" />
    </>
  ),
  tailwind: (
    <path d="M3 11c1.3-3.3 3.3-4.6 6-4 1.6.4 2.4 2 4 2.6 2.4.8 4.6-.2 6-2.6M5 17c1.3-3.3 3.3-4.6 6-4 1.6.4 2.4 2 4 2.6 2.4.8 4.6-.2 6-2.6" />
  ),
  zustand: (
    <>
      <circle cx="12" cy="13" r="7.5" />
      <circle cx="6.5" cy="6.5" r="2.5" />
      <circle cx="17.5" cy="6.5" r="2.5" />
      <path d="M9 11h6l-6 5h6" />
    </>
  ),
  three: (
    <>
      <path d="M12 3 21 20H3Z" />
      <path d="M12 3 7.5 11.5 12 20l4.5-8.5Z" />
      <path d="M7.5 11.5h9" />
    </>
  ),
  r3f: (
    <>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9Z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
  node: (
    <>
      <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4Z" />
      <path d="M10 9.5v5.5M10 9.5l4 5.5v-5.5" />
    </>
  ),
  express: (
    <>
      <path d="M4 7h9M4 12h6M4 17h9" />
      <path d="m15 9 5 6M20 9l-5 6" />
    </>
  ),
  rest: (
    <>
      <path d="M8 4H7a2 2 0 0 0-2 2v3.5L3.5 12 5 14.5V18a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3.5l1.5 2.5-1.5 2.5V18a2 2 0 0 1-2 2h-1" />
      <path d="M9 10h6l-2-2M15 14H9l2 2" />
    </>
  ),
  socket: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M13 5.5 8.5 13H12l-1 5.5 4.5-7.5H12Z" />
    </>
  ),
  php: (
    <>
      <ellipse cx="12" cy="12" rx="10" ry="6.5" />
      <path d="M6.5 15l1-6h2a1.5 1.5 0 0 1 0 3H7.2M11 8l-1.2 7M10.5 11.5h2.2l-.6 3.5M14.5 15l1-6h2a1.5 1.5 0 0 1 0 3h-2.3" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
    </>
  ),
  mysql: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
      <path d="M8.5 15.5c1.5-3 4.5-4 7-2.5-1.2.3-1.8 1-2 2" />
    </>
  ),
  postgres: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
      <path d="M12 10.5v7M9.5 12.5h5" />
    </>
  ),
  mongo: (
    <>
      <path d="M12 2.5c3.5 3.6 5 6.8 5 9.6 0 3.6-2.3 6.1-5 7.4-2.7-1.3-5-3.8-5-7.4 0-2.8 1.5-6 5-9.6Z" />
      <path d="M12 6v15.5" />
    </>
  ),
  native: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
      <ellipse cx="12" cy="10.5" rx="4" ry="1.7" />
      <ellipse
        cx="12"
        cy="10.5"
        rx="4"
        ry="1.7"
        transform="rotate(60 12 10.5)"
      />
      <ellipse
        cx="12"
        cy="10.5"
        rx="4"
        ry="1.7"
        transform="rotate(120 12 10.5)"
      />
    </>
  ),
  router: (
    <>
      <circle cx="5.5" cy="12" r="2.2" />
      <circle cx="18.5" cy="6" r="2.2" />
      <circle cx="18.5" cy="18" r="2.2" />
      <path d="M7.7 12h3.3c2 0 2.5-6 5.3-6M11 12c2 0 2.5 6 5.3 6" />
    </>
  ),
  java: (
    <>
      <path d="M5 11h11v3.5A5.5 5.5 0 0 1 10.5 20h0A5.5 5.5 0 0 1 5 14.5Z" />
      <path d="M16 12.5h1.5a2.2 2.2 0 0 1 0 4.4H15.5M9 4c-1 1.2 1 1.8 0 3M12.5 3.5c-1 1.2 1 1.8 0 3" />
    </>
  ),
  csharp: (
    <>
      <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4Z" />
      <path d="M12.5 9.6a3 3 0 1 0 0 4.8M15 10v4.5M17 10v4.5M14.3 11.3h3.4M14.3 13.2h3.4" />
    </>
  ),
  git: (
    <>
      <circle cx="6.5" cy="5.5" r="2.2" />
      <circle cx="6.5" cy="18.5" r="2.2" />
      <circle cx="17.5" cy="9.5" r="2.2" />
      <path d="M6.5 7.7v8.6M17.5 11.7c0 3-4 3.5-9.4 5.6" />
    </>
  ),
  docker: (
    <>
      <path d="M3 13h16.5c.5-1.5 1.5-2.2 2.5-2.2-.4 1.8-1.3 2.9-2.6 3.3C18 18.3 14.5 20.5 10 20.5c-3.8 0-6.2-2.3-7-7.5Z" />
      <path d="M6 13V10.5h3V13M9 13V10.5h3V13M12 13V10.5h3V13M9 10.5V8h3v2.5" />
    </>
  ),
  wordpress: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M5.5 9l3.3 9.5L11.5 11M9.5 9l4.7 10.5L17.5 9M8 9h3M13 9h3" />
    </>
  ),
  photoshop: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 16.5V8h2.3a2.2 2.2 0 0 1 0 4.4H7.5M17 11c-.4-.5-.9-.7-1.5-.7-.8 0-1.4.4-1.4 1 0 1.5 3.1.8 3.1 2.8 0 .8-.7 1.3-1.6 1.3-.8 0-1.3-.3-1.7-.8" />
    </>
  ),
  illustrator: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M6.5 16.5 9.3 8h.4l2.8 8.5M7.4 13.8h4.2M16 11v5.5M16 8.4v.2" />
    </>
  ),
  design: (
    <>
      <path d="M12 3 18 9l-3.5 10h-5L6 9Z" />
      <circle cx="12" cy="11.5" r="1.6" />
      <path d="M12 3v7M9.5 21h5" />
    </>
  ),
  algorithm: (
    <>
      <rect x="9" y="3" width="6" height="4.5" rx="1" />
      <rect x="3" y="16.5" width="6" height="4.5" rx="1" />
      <rect x="15" y="16.5" width="6" height="4.5" rx="1" />
      <path d="M12 7.5V12M6 16.5V12h12v4.5" />
    </>
  ),
  teaching: (
    <>
      <path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1V19c-3-1-6-1-9 1-3-2-6-2-9-1Z" />
      <path d="M12 6.5V20" />
    </>
  ),
  devops: (
    <path d="M12 12c-2-2.6-3.8-4-5.6-4a4 4 0 0 0 0 8c1.8 0 3.6-1.4 5.6-4Zm0 0c2 2.6 3.8 4 5.6 4a4 4 0 0 0 0-8c-1.8 0-3.6 1.4-5.6 4Z" />
  ),
  folder: (
    <path d="M3 7.5V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-7L10 5H5a2 2 0 0 0-2 2.5Z" />
  ),
  bootstrap: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M9 7.5h4a2.25 2.25 0 0 1 0 4.5H9Zm0 4.5h4.6a2.5 2.5 0 0 1 0 5H9Z" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5V17" />
    </>
  ),
  spark: (
    <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" />
  ),
};

/** Which glyph a badge label maps to (checked in order, first match wins). */
const rules: [RegExp, keyof typeof glyphs][] = [
  [/react ?native/, "native"],
  [/react ?router/, "router"],
  [/react ?three ?fiber|^r3f$/, "r3f"],
  [/^react( \d+)?$/, "react"],
  [/^vite$/, "spark"],
  [/lucide/, "design"],
  [/drei/, "three"],
  [/next/, "next"],
  [/typescript/, "typescript"],
  [/javascript/, "javascript"],
  [/tailwind/, "tailwind"],
  [/bootstrap/, "bootstrap"],
  [/cloudflare|worker/, "devops"],
  [/drizzle|\bd1\b/, "database"],
  [/python|fastapi|pytorch|torch|mobilenet/, "algorithm"],
  [/vitest|playwright|pytest/, "devops"],
  [/jwt|auth/, "lock"],
  [/zustand/, "zustand"],
  [/three/, "three"],
  [/node/, "node"],
  [/express/, "express"],
  [/rest|api/, "rest"],
  [/socket/, "socket"],
  [/php/, "php"],
  [/mysql/, "mysql"],
  [/postgres/, "postgres"],
  [/mongo/, "mongo"],
  [/sql|database/, "database"],
  [/^java$/, "java"],
  [/c#/, "csharp"],
  [/git/, "git"],
  [/docker/, "docker"],
  [/wordpress/, "wordpress"],
  [/photoshop/, "photoshop"],
  [/illustrator/, "illustrator"],
  [/ui|ux|design/, "design"],
  [/algorithm|software eng/, "algorithm"],
  [/teach/, "teaching"],
  [/devops/, "devops"],
  [
    /campuslab|fluksboard|fluxboard|simulator|decisaid|dream2world|petal|clash/,
    "folder",
  ],
];

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const key = name.toLowerCase().trim();
  const glyph = rules.find(([re]) => re.test(key))?.[1] ?? "spark";
  return (
    <svg
      className="tech-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyphs[glyph]}
    </svg>
  );
}

/** A row of badges, each with its icon. */
export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="tag-list">
      {items.map((item) => (
        <li key={item}>
          <TechIcon name={item} size={14} />
          {item}
        </li>
      ))}
    </ul>
  );
}
