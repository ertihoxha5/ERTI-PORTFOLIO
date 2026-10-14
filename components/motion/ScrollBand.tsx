/**
 * Two crossing "tape" strips of oversized text that scroll continuously in
 * opposite directions (pure CSS).
 */
export function ScrollBand({
  top,
  bottom,
}: {
  top: string[];
  bottom: string[];
}) {
  const line = (words: string[]) =>
    Array.from({ length: 3 }, () => words)
      .flat()
      .map((word, i) => (
        <span key={i}>
          {word}
          <i>✦</i>
        </span>
      ));
  return (
    <div className="band" aria-hidden="true" data-wash="#322646">
      <div className="band-row band-row--a">
        <div className="band-track">{line(top)}</div>
      </div>
      <div className="band-row band-row--b">
        <div className="band-track">{line(bottom)}</div>
      </div>
    </div>
  );
}
