/** Text that rolls up to a duplicate of itself on hover (pure CSS). */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}
