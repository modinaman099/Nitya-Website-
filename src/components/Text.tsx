/**
 * Renders copy from the data files. Any "[...]" segment is a fact the brand has
 * not supplied yet; it shows as a dashed "to fill" marker instead of passing as real.
 */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <span key={i} className="fill" title="Placeholder: replace with the real detail">
            {p.slice(1, -1)}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}
