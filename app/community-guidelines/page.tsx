import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { PageIntro } from "@/components/page-layout";
import { mailto, routes, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community Guidelines",
  description: `What is and isn’t allowed when you play ${site.name} with other people, and how to mute, block or report a player.`,
  alternates: { canonical: routes.communityGuidelines },
};

/**
 * The app's own text, word for word (board-game-bank: src/i18n/locales/en/app.ts → guidelines).
 * Change it there first, then here.
 */
const GUIDELINES = {
  title: "Community Guidelines",
  intro: "Clash of Capitals is for friendly competition. Banter about the game is part of the fun; hurting people is not.",
  rules: [
    "Be respectful: no harassment, bullying, hate speech or slurs.",
    "No threats, and no sexual messages or requests.",
    "No spam, scams or advertising.",
    "Never share or ask for passwords, OTPs or PINs.",
    "Share your own contact details only if you want to.",
  ],
  tools: "You can mute, block or report any player from their menu at the table.",
} as const;

export default function CommunityGuidelinesPage() {
  return (
    <>
      <PageIntro eyebrow="Community" title={GUIDELINES.title}>
        <p>{GUIDELINES.intro}</p>
      </PageIntro>
      <div className="wrap py-10 sm:py-14">
        <div className="mx-auto max-w-[42rem]">
          <ul className="flex flex-col gap-3">
            {GUIDELINES.rules.map((rule) => (
              <li key={rule} className="flex gap-4 rounded-2xl border border-line bg-surface p-5 text-lg text-ink">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                {rule}
              </li>
            ))}
          </ul>
          <div className="prose-doc mt-8">
            <p>{GUIDELINES.tools}</p>
            <p>
              Private messages are checked automatically and may be refused. Reports are reviewed by our team, who can take action under the{" "}
              <Link href={routes.terms}>Terms &amp; Conditions</Link>.
            </p>
          </div>
          <div className="mt-10 flex flex-col items-start gap-3 border-t border-line pt-8 sm:flex-row sm:items-center">
            <ButtonLink href={mailto("Report a player")} variant="secondary">
              Report by email
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="ghost">
              Contact and support
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
