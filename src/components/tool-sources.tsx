interface SourceItem {
  label: string;
  href: string;
}

interface ToolSourcesProps {
  /** Official sources the figures on the page come from. */
  items: SourceItem[];
  /** Month and year the figures were last checked, e.g. "November 2026". */
  verified: string;
  /** Optional extra sentence about what the tool does not model. */
  note?: string;
}

export function ToolSources({ items, verified, note }: ToolSourcesProps) {
  return (
    <section className="max-w-2xl mx-auto mt-10 text-sm text-muted-foreground leading-relaxed">
      <h2 className="text-base font-semibold text-foreground mb-2">Sources and last verified: {verified}</h2>
      <p className="mb-3">
        The rules and figures used by this calculator come from the official sources below. They can change, so check
        the source if a decision depends on the exact number.
        {note ? ` ${note}` : ""}
      </p>
      <ul className="list-disc pl-5 space-y-1">
        {items.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--cyan-brand)] hover:underline"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
