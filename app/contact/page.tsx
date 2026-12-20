import { ArrowRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { PageIntro } from "@/components/page-layout";
import { mailto, routes, site, subscriptionLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description: `Get help with ${site.name}: bugs, account help, Pro and purchases, reporting a player, and privacy requests.`,
  alternates: { canonical: routes.contact },
};

const TOPICS = [
  { title: "Something isn’t working", body: "A bug, a stuck game, or voice chat that won’t connect. Tell us what happened and which phone you use." },
  { title: "Account help", body: "Linking Google, keeping your player on a new phone, or deleting your account." },
  { title: "Pro and purchases", body: "Restoring Pro on a new phone or a question about your plan. Refunds and cancellations are handled by Google Play." },
  { title: "Rules and gameplay", body: "How a rule works in Classic or Capital Mode, house rules, or playing over days." },
  { title: "Reporting a player or an ad", body: "The quickest way is in the app: tap the player at the table, then Report. You can also email us. For a bad ad, send a screenshot if you can." },
  { title: "Privacy and data", body: "What the game stores, or a request about your information." },
] as const;

const LINKS = [
  { label: "How to play", href: routes.howToPlay, body: "The 5 rules to know, a glossary and every rule in one line." },
  { label: "Community Guidelines", href: routes.communityGuidelines, body: "What is okay at the table, and what is not." },
  { label: "Privacy Policy", href: routes.privacy, body: "What the game stores and why." },
  { label: "Terms & Conditions", href: routes.terms, body: "Pro, subscriptions, refunds and fair play." },
  { label: "Delete Account", href: routes.deleteAccount, body: "Remove your account and its data." },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="Contact & support">
        <p>Support is by email. A real person reads every message and replies as soon as they can.</p>
      </PageIntro>

      <div className="wrap grid gap-12 py-10 sm:py-14 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
        <section aria-labelledby="email-title" className="h-fit rounded-3xl bg-accent p-7 text-on-accent">
          <Mail aria-hidden className="size-7" />
          <h2 id="email-title" className="mt-4 text-3xl">
            Email us
          </h2>
          <p className="mt-2 opacity-90">For anything about the game, your account, Pro or your data.</p>
          <a
            href={mailto(`${site.name} support`)}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-bg px-5 font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Write an email
          </a>
          <p className="mt-4 text-center text-[0.9375rem] break-all">
            <a href={mailto(`${site.name} support`)} className="underline underline-offset-4">
              {site.supportEmail}
            </a>
          </p>
          <p className="mt-6 border-t border-current/20 pt-5 text-sm opacity-90">
            Including your Player ID (it starts with RR- and is shown in the app’s Settings) helps us find your account. Never send passwords, verification codes
            or payment details.
          </p>
        </section>

        <div>
          <section aria-labelledby="topics-title">
            <h2 id="topics-title" className="text-3xl text-ink">
              What we can help with
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {TOPICS.map((topic) => (
                <li key={topic.title} className="rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-sans text-base font-semibold tracking-tight text-ink">{topic.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-muted">{topic.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="links-title" className="mt-12">
            <h2 id="links-title" className="text-3xl text-ink">
              Useful pages
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block font-semibold text-ink">{link.label}</span>
                      <span className="block text-[0.9375rem] text-muted">{link.body}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-accent-text transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Want to cancel a subscription? Do it in{" "}
              <ButtonLink href={subscriptionLinks.googlePlay} variant="ghost" size="sm" className="!px-1 underline">
                Google Play
              </ButtonLink>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
