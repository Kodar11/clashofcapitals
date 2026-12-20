import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink, PlayStoreButton } from "@/components/button";
import { PageIntro } from "@/components/page-layout";
import { mailto, routes, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a property-trading board game set in Indian cities, made for friend groups to play on their phones.`,
  alternates: { canonical: routes.about },
};

const PRINCIPLES = [
  {
    title: "The people are the point",
    body: "The best part of a board game was never the board. It’s the bargaining, the bluffing and the alliance that lasts exactly one lap.",
  },
  {
    title: "Nobody has to be the banker",
    body: "Rent, taxes, auctions and loans are worked out for you, the same way for everyone. Your table gets on with the scheming.",
  },
  {
    title: "Fair, always",
    body: "Pro removes ads and adds voice chat. It never changes rules, dice or prices, and game money can never be bought.",
  },
  {
    title: "Play money only",
    body: "No real-money betting, no prizes, nothing to cash out. Just bragging rights.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="A board game made for your group chat.">
        <p>
          {site.name} is a property-trading board game set in Indian cities. Roll the dice, buy cities, build houses and hotels, trade and win auctions. Finish
          richer than your friends and you win. 2–8 players, on your phones.
        </p>
      </PageIntro>

      <section aria-labelledby="why-title" className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
        <div className="prose-doc max-w-prose text-lg">
          <h2 id="why-title" className="text-[clamp(1.875rem,5vw,2.75rem)] text-ink">
            Why we made it
          </h2>
          <p>
            Property-trading games have filled family holidays and long evenings with friends for generations. But getting everyone to the same table is hard
            now. Friends live in different cities. Somebody always has to be the banker. Somebody always miscounts.
          </p>
          <p>
            So we put the board on everyone’s phone. Make a private room and share a code, a QR or a link. Pass one phone around the room. Play online with new
            people, or practise against bots when nobody is free. If your friends are in different places, give each turn a day and play over a week.
          </p>
          <p>
            When your group wants more, switch to <strong>Capital Mode</strong>. City prices change every financial year, which is about one lap of the board for each
            player. There are several kinds of bank loan, a credit score, and crises you can insure against. You can auction a city you already own, and chase an
            optional secret objective.
          </p>
          <p>
            Play on the India board in rupees or World Cities in dollars, in English, Hindi or Marathi. New to this kind of game? Start with{" "}
            <Link href={routes.howToPlay}>the 5 rules to know</Link>.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[18rem]">
          <Image
            src="/icon.png"
            alt={`${site.name} app icon: the gold wordmark on an emerald board, with two dice and coloured houses`}
            width={1024}
            height={1024}
            sizes="18rem"
            className="h-auto w-full rounded-[22%] shadow-lg"
          />
        </div>
      </section>

      <section aria-labelledby="principles-title" className="border-y border-line bg-soft">
        <div className="wrap section-y">
          <h2 id="principles-title" className="max-w-2xl text-[clamp(1.875rem,5vw,2.75rem)] text-ink">
            What we care about
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <li key={principle.title} data-reveal style={{ ["--delay" as string]: `${(index % 2) * 80}ms` }}>
                <div className="lift h-full rounded-3xl border border-line bg-surface p-6 sm:p-7">
                  <h3 className="text-2xl text-ink">{principle.title}</h3>
                  <p className="mt-2 text-muted">{principle.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-cta-title" className="wrap section-y text-center">
        <h2 id="about-cta-title" className="text-[clamp(1.875rem,5vw,2.75rem)] text-ink">
          Pull up a chair.
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-lg text-muted">
          Questions, ideas or a rule you’d argue with? Write to{" "}
          <a href={mailto()} className="font-medium break-all text-accent-text underline underline-offset-4">
            {site.supportEmail}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PlayStoreButton />
          <ButtonLink href={routes.howToPlay} variant="ghost" size="lg">
            How to play
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
