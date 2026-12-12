/** The opening of every inner page: a large title and one line. */
export function PageHead({ title, line, children }: { title: string; line?: string; children?: React.ReactNode }) {
  return (
    <header className="pagehead container">
      <h1 className="pagehead__title">{title}</h1>
      {line && <p className="pagehead__line">{line}</p>}
      {children}
    </header>
  );
}
