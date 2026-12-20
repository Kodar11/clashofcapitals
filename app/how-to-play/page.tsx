import type { Metadata } from "next";
import { ButtonLink, PlayStoreButton } from "@/components/button";
import { ModeTable } from "@/components/mode-table";
import { PageIntro } from "@/components/page-layout";
import { GLOSSARY, RULE_GROUPS, TOP_RULES } from "@/lib/rules";
import { mailto, routes, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How to Play",
  description: `The 5 rules to know, a short glossary, Classic and Capital Mode compared, and every ${site.name} rule in one line.`,
  alternates: { canonical: routes.howToPlay },
};

const h2 = "text-[clamp(1.875rem,5vw,2.75rem)] text-ink";

const JUMPS = [
  { label: "The 5 rules", href: "#five-rules" },
  { label: "Glossary", href: "#glossary" },
  { label: "Classic or Capital", href: "#modes" },
  { label: "Every rule", href: "#every-rule" },
] as const;

export default function HowToPlayPage() {
  return (
    <>
      <PageIntro eyebrow="Rules" title="How to play">
        <p>Learn 5 rules and you are ready. The app is the banker: it does the maths and tells you what you can do next.</p>
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {JUMPS.map((jump) => (
              <li key={jump.href}>
                <a
                  href={jump.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:border-line-strong"
                >
                  {jump.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <section id="five-rules" aria-labelledby="five-rules-title" className="wrap section-y">
        <h2 id="five-rules-title" className={h2}>
          The 5 rules to know
        </h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {TOP_RULES.map((rule, index) => (
            <li
              key={rule.title}
              data-reveal
              style={{ ["--delay" as string]: `${(index % 3) * 80}ms` }}
              className={`rounded-3xl bg-soft p-6 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${index === 4 ? "sm:max-lg:col-span-2" : ""}`}
            >
              <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-accent font-display text-lg font-extrabold text-on-accent">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl text-ink">{rule.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] text-muted">{rule.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="glossary" aria-labelledby="glossary-title" className="border-y border-line bg-soft">
        <div className="wrap section-y">
          <h2 id="glossary-title" className={h2}>
            Words you will hear
          </h2>
          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {GLOSSARY.map((item) => (
              <div key={item.term}>
                <dt className="text-lg font-semibold text-ink">{item.term}</dt>
                <dd className="mt-1 text-[0.9375rem] text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="modes" aria-labelledby="modes-title" className="wrap section-y">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="modes-title" className={h2}>
            Classic or Capital?
          </h2>
          <p className="mt-4 text-lg text-muted">New to the game? Play Classic first. Capital Mode adds an economy that changes every financial year.</p>
        </div>
        <div className="mt-10">
          <ModeTable />
        </div>
      </section>

      <section id="every-rule" aria-labelledby="every-rule-title" className="border-t border-line bg-soft">
        <div className="wrap section-y">
          <h2 id="every-rule-title" className={h2}>
            Every rule in one line
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Tap a rule for the details. Amounts are for the India board. The World Cities board uses the same numbers in dollars.</p>
          <div className="mt-12 flex flex-col gap-12 sm:gap-16">
            {RULE_GROUPS.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="grid gap-5 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
                <div>
                  <h3 id={`${group.id}-title`} className="text-2xl text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-muted">{group.intro}</p>
                </div>
                <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
                  {group.rules.map((rule) => (
                    <details key={rule.title} className="group">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 outline-offset-[-3px] sm:px-6 [&::-webkit-details-marker]:hidden">
                        <span>
                          <span className="block font-semibold text-ink">{rule.title}</span>
                          <span className="mt-0.5 block text-[0.9375rem] text-muted">{rule.short}</span>
                        </span>
                        <span
                          aria-hidden
                          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xl leading-none text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                        >
                          +
                        </span>
                      </summary>
                      <ul className="flex list-disc flex-col gap-1.5 pr-5 pb-5 pl-10 text-[0.9375rem] text-muted marker:text-accent sm:pl-11">
                        {rule.more.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="ready-title" className="wrap section-y text-center">
        <h2 id="ready-title" className={h2}>
          Ready to roll?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-lg text-muted">
          The full rule book is in the app, under Rules. A rule still unclear?{" "}
          <a href={mailto("Question about a rule")} className="font-medium text-accent-text underline underline-offset-4">
            Email us
          </a>
          .
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PlayStoreButton />
          <ButtonLink href={routes.home} variant="ghost" size="lg">
            Back to home
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
