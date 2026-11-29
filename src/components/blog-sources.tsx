interface SourceItem {
  label: string;
  href: string;
}

interface BlogSourcesProps {
  /** The external sources the facts in the article come from. */
  items: SourceItem[];
  /** Month and year the sources were last checked, e.g. "November 2026". */
  verified: string;
  /** Optional sentence about what the article does not claim. */
  note?: string;
}

export function BlogSources({ items, verified, note }: BlogSourcesProps) {
  return (
    <section className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
      <h2 className="!text-xl sm:!text-2xl !mt-0 !mb-3">Sources and last verified: {verified}</h2>
      <p>
        The facts, figures and studies mentioned in this article come from the sources below.
        Figures and rules can change, so check the original if a decision depends on an exact
        number.
        {note ? ` ${note}` : ""}
      </p>
      <ul>
        {items.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
