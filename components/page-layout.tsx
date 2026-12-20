import type { ReactNode } from "react";

/** The opening of every inner page: eyebrow, title, short intro and (for legal pages) the effective date. */
export function PageIntro({
  eyebrow,
  title,
  children,
  effective,
  narrow = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  effective?: string;
  narrow?: boolean;
}) {
  return (
    <header className="border-b border-line bg-[radial-gradient(60%_100%_at_50%_0%,var(--accent-soft),transparent_75%)]">
      <div className={`wrap pt-12 pb-10 sm:pt-20 sm:pb-14 ${narrow ? "max-w-[50rem]" : ""}`}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-[clamp(2.25rem,8vw,3.75rem)] text-ink">{title}</h1>
        {effective ? (
          <p className="mt-4 inline-flex rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-muted">
            Effective <span className="ml-1 text-ink">{effective}</span>
          </p>
        ) : null}
        {children ? <div className="mt-5 max-w-2xl text-lg text-muted">{children}</div> : null}
      </div>
    </header>
  );
}

export interface DocSection {
  id: string;
  title: string;
  content: ReactNode;
}

function Contents({ sections }: { sections: readonly DocSection[] }) {
  return (
    <ol className="flex flex-col">
      {sections.map((section, index) => (
        <li key={section.id}>
          <a href={`#${section.id}`} className="flex min-h-10 items-baseline gap-3 py-1.5 text-[0.9375rem] leading-snug text-muted transition-colors hover:text-ink">
            <span aria-hidden className="w-5 shrink-0 text-xs font-semibold text-accent-text tabular-nums">
              {index + 1}
            </span>
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * A readable legal document: a narrow column of numbered sections with a table of contents
 * (collapsible above the text on phones, sticky beside it on wide screens).
 */
export function DocumentBody({ sections, before, after }: { sections: readonly DocSection[]; before?: ReactNode; after?: ReactNode }) {
  return (
    <div className="wrap grid gap-8 py-10 sm:py-14 lg:grid-cols-[15rem_minmax(0,42rem)] lg:justify-center lg:gap-16">
      <aside>
        <details className="rounded-2xl border border-line bg-surface lg:hidden">
          <summary className="flex min-h-12 cursor-pointer items-center px-4 font-semibold text-ink">Contents</summary>
          <nav aria-label="Contents" className="border-t border-line px-4 py-2">
            <Contents sections={sections} />
          </nav>
        </details>
        <nav aria-label="Contents" className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto lg:block">
          <p className="mb-2 text-sm font-semibold text-ink">Contents</p>
          <Contents sections={sections} />
        </nav>
      </aside>
      <article className="min-w-0">
        {before}
        {sections.map((section, index) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="prose-doc border-b border-line py-8 first:pt-0 last:border-b-0">
            <h2 id={`${section.id}-title`} className="flex items-baseline gap-3 text-[1.5rem] leading-tight text-ink sm:text-[1.75rem]">
              <span aria-hidden className="font-sans text-sm font-semibold tracking-normal text-accent-text tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              {section.title}
            </h2>
            {section.content}
          </section>
        ))}
        {after}
      </article>
    </div>
  );
}

/** A highlighted box inside a document: summaries and warnings. */
export function Callout({ tone = "info", title, children }: { tone?: "info" | "warning"; title: string; children: ReactNode }) {
  const styles = tone === "warning" ? "border-[#e8a33d] bg-[#fff6e6] dark:border-[#a8741f] dark:bg-[#2a1f0c]" : "border-accent/40 bg-accent-soft";
  return (
    <div role={tone === "warning" ? "note" : undefined} className={`prose-doc rounded-2xl border-2 p-5 sm:p-6 ${styles}`}>
      <p className="!mt-0 font-display text-lg font-bold tracking-tight !text-ink">{title}</p>
      {children}
    </div>
  );
}
