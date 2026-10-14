export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      {/* E in reseda, H in grape: the two brand colours. */}
      <path d="M5 6h19v6H11v5h11v6H11v5h13v6H5V6Z" fill="var(--c-main)" />
      <path d="M22 6h6v11h7V6h5v28h-5V23h-7v11h-6V6Z" fill="var(--c-second)" />
    </svg>
  );
}
