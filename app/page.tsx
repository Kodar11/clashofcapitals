import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Globe2,
  ShieldCheck,
  Shuffle,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, PlayStoreButton } from "@/components/button";
import { HeroBoard } from "@/components/home/hero-board";
import { AuctionScreen, CapitalScreen, HouseRulesScreen, OverDaysScreen, Screenshot, TradeScreen } from "@/components/home/screens";
import { ModeTable } from "@/components/mode-table";
import { mailto, proPlans, routes, site } from "@/lib/site";

/* -------------------------------------------------------------------------- */
/* Shared bits                                                                 */
/* -------------------------------------------------------------------------- */

function Heading({ eyebrow, title, children, center = false, id }: { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean; id: string }) {
  return (
    <div data-reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-[clamp(2rem,6vw,3.25rem)] text-ink">
        {title}
      </h2>
      {children ? <div className="mt-4 text-lg text-muted">{children}</div> : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(60%_60%_at_70%_20%,var(--accent-soft),transparent_70%)]"
      />
      <div className="wrap grid items-center gap-10 pt-6 pb-16 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[0.8125rem] font-medium text-muted shadow-sm">
            <span className="size-1.5 rounded-full bg-accent" />
            The board game for your friend group
          </p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2.3rem,9.5vw,4.25rem)] leading-[1.02] text-balance text-ink">
            <span className="block">Build an empire</span>
            <span className="block text-balance text-accent-text">before dinner gets cold.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted sm:mt-5 sm:text-xl lg:mx-0">
            Roll the dice, buy Indian cities, trade and outbid each other. A property-trading game for 2–8 players, right on your phones.
          </p>
          <div className="mt-6 flex flex-col items-center gap-2 sm:mt-8 sm:flex-row sm:gap-3 sm:justify-center lg:justify-start">
            <PlayStoreButton />
            <ButtonLink href={routes.howItWorks} variant="ghost" size="lg" className="group">
              How it works
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 sm:mt-7 gap-y-2 text-sm text-muted lg:justify-start">
            {["Free to play", "2–8 players", "No sign-up needed"].map((fact) => (
              <li key={fact} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4 text-accent-text" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <HeroBoard />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Three ways to play                                                          */
/* -------------------------------------------------------------------------- */

const WAYS = [
  {
    icon: Users,
    title: "Play with friends",
    body: "A private room. Join with a 6-digit code, a QR or an invite link. Or pass one phone around.",
  },
  {
    icon: Globe2,
    title: "Play online",
    body: "Public tables with new people. Short, fast games. You can let bots fill the empty seats.",
  },
  {
    icon: Bot,
    title: "Play vs bots",
    body: "Easy, Normal and Hard bots on your phone. Great practice, even offline.",
  },
] as const;

function WaysToPlay() {
  return (
    <section aria-labelledby="ways-title" className="wrap section-y">
      <Heading id="ways-title" eyebrow="Three ways to play" title="Your friends, the internet, or the bots." center />
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {WAYS.map((way, index) => (
          <li key={way.title} data-reveal style={{ ["--delay" as string]: `${index * 80}ms` }}>
            <div className="lift flex h-full gap-4 rounded-3xl border border-line bg-surface p-5 sm:p-7 md:block">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                <way.icon aria-hidden className="size-6" />
              </span>
              <div>
                <h3 className="text-xl text-ink md:mt-5 md:text-2xl">{way.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] text-muted md:mt-2 md:text-base">{way.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Numbers                                                                     */
/* -------------------------------------------------------------------------- */

const NUMBERS = [
  { value: 8, label: "players at one table" },
  { value: 2, label: "boards: India ₹ and World $" },
  { value: 8, label: "house rules, saved on your phone" },
  { value: 3, label: "languages: English, Hindi, Marathi" },
] as const;

function Numbers() {
  return (
    <section aria-label="The game in numbers" className="border-y border-line bg-soft">
      <ul className="wrap grid grid-cols-2 gap-y-8 py-12 md:grid-cols-4">
        {NUMBERS.map((item) => (
          <li key={item.label} className="px-2 text-center">
            <span data-count={item.value} className="font-display text-5xl font-extrabold tracking-tight text-ink tabular-nums sm:text-6xl">
              {item.value}
            </span>
            <span className="mx-auto mt-1 block max-w-[11rem] text-sm text-muted">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* How a game goes                                                             */
/* -------------------------------------------------------------------------- */

const STEPS = [
  { title: "Create a room", body: "Pick Classic or Capital Mode, the board and how long to play." },
  { title: "Share the code", body: "Send the 6-digit code, QR or invite link to the group chat." },
  { title: "Roll, buy, trade", body: "Buy cities, build houses and hotels, make deals, win auctions." },
  { title: "The richest player wins", body: "When time is up, the highest net worth wins. Or be the last player who isn’t bankrupt." },
] as const;

const GAME_LENGTH = [
  {
    term: "How long is a game?",
    body: "The host picks 3 to 10 financial years. A standard game has 5. A financial year is about one lap of the board for each player.",
  },
  {
    term: "How does it end?",
    body: "After the last year, everyone votes: finish, or play one more year. You only play on if everyone says yes. Public games always end after 3 years.",
  },
  {
    term: "What is net worth?",
    body: "Everything you own, minus everything you owe: your cash, cities and buildings, less your loans and mortgages. A mortgage is cash the bank gives you for a city.",
  },
] as const;

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="wrap section-y">
      <Heading id="how-title" eyebrow="How a game goes" title="From group chat to game night in a minute." />
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.title} data-reveal style={{ ["--delay" as string]: `${index * 80}ms` }} className="relative rounded-3xl bg-soft p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent font-display text-lg font-extrabold text-on-accent">{index + 1}</span>
            <h3 className="mt-5 text-xl text-ink">{step.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <dl data-reveal className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-3 sm:gap-8">
        {GAME_LENGTH.map((item) => (
          <div key={item.term}>
            <dt className="font-semibold text-ink">{item.term}</dt>
            <dd className="mt-1 text-[0.9375rem] text-muted">{item.body}</dd>
          </div>
        ))}
      </dl>
      <div data-reveal className="mt-8">
        <ButtonLink href={routes.howToPlay} variant="secondary" className="group">
          The 5 rules to know
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </ButtonLink>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Feature showcase                                                            */
/* -------------------------------------------------------------------------- */

const FEATURES = [
  {
    id: "auctions",
    eyebrow: "Auctions",
    title: "Bid fast. Bluff faster.",
    body: "Don’t want the city you landed on? It goes to auction. Everyone bids against the clock. Sometimes the best deal is letting your friend overpay.",
    points: ["Quick, timed bidding", "Every player can jump in"],
    file: "auction.webp",
    alt: "A live auction for Delhi, with the top bid, a countdown bar and bid buttons",
    screen: <AuctionScreen />,
  },
  {
    id: "trades",
    eyebrow: "Trades and deals",
    title: "“I don’t have the money. Take my property.”",
    body: "Swap cities, add cash, make offers. Don’t like an offer? Send a counter-offer. Short on rent? Offer a city instead. If the owner agrees, the rent is settled.",
    points: ["Cities and cash in one deal", "Counter-offers in one tap", "Pay rent with property"],
    file: "trade-pay-with-property.webp",
    alt: "The rent screen, offering two cities instead of cash to pay rent on Mumbai",
    screen: <TradeScreen />,
  },
  {
    id: "capital",
    eyebrow: "Capital Mode",
    title: "A living economy on your board.",
    body: "City prices go up and down every financial year. Pay your loans on time and the next one can get cheaper. Now and then a crisis hits one city. Its owner pays the bill, unless the city is insured.",
    points: ["Prices that change every year", "Loans, credit scores and insurance", "Optional secret objectives, with a bonus at the end"],
    file: "capital-mode-market.webp",
    alt: "Capital Mode at a new financial year: market prices going up and down, a bank loan credit score and insurance",
    screen: <CapitalScreen />,
  },
  {
    id: "house-rules",
    eyebrow: "House rules",
    title: "Your table, your rules.",
    body: "Play as printed, or add the rules your group grew up with. Start from a preset, such as Family favourites, then switch single rules on or off. Your phone remembers them for next time.",
    points: ["8 house rules, 4 presets", "Saved for next time"],
    file: "house-rules.webp",
    alt: "The house rules screen with four presets and named on/off switches, such as Club jackpot and Double on Start",
    screen: <HouseRulesScreen />,
  },
  {
    id: "over-days",
    eyebrow: "Play over days",
    title: "Friends in different cities? Take your time.",
    body: "Give each turn 12, 24 or 48 hours. Turn on notifications and your phone tells you when it’s your turn. Miss a turn and the game plays it for you. There are no live auctions.",
    points: ["My games: all of them in one place", "Remind the player everyone is waiting for", "Continue later: stop tonight, finish over the next days"],
    file: "play-over-days.webp",
    alt: "Play over days: 24-hour turns selected, a My games list with the time left for each turn, and a Remind button",
    screen: <OverDaysScreen />,
  },
] as const;

function Features() {
  return (
    <section aria-labelledby="features-title" className="bg-soft">
      <div className="wrap section-y">
        <Heading id="features-title" eyebrow="What makes it fun" title="All the drama of game night. None of the maths." center>
          <p>The app is the banker. You just do the scheming.</p>
        </Heading>
        <div className="mt-16 flex flex-col gap-20 sm:gap-28">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.id}
              aria-labelledby={`${feature.id}-title`}
              className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <div data-reveal className={index % 2 ? "md:order-2" : ""}>
                <p className="eyebrow">{feature.eyebrow}</p>
                <h3 id={`${feature.id}-title`} className="mt-3 text-[clamp(1.75rem,5vw,2.5rem)] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-4 text-lg text-muted">{feature.body}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 font-medium text-ink">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                        <Check aria-hidden className="size-3.5" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal style={{ ["--delay" as string]: "120ms" }} className={index % 2 ? "md:order-1" : ""}>
                <Screenshot file={feature.file} alt={feature.alt}>
                  {feature.screen}
                </Screenshot>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Classic vs Capital                                                          */
/* -------------------------------------------------------------------------- */

function Modes() {
  return (
    <section id="modes" aria-labelledby="modes-title" className="wrap section-y">
      <Heading id="modes-title" eyebrow="Two modes" title="Classic, or Capital?" center>
        <p>Start with the game you know. Switch to Capital Mode when your group wants more to think about.</p>
      </Heading>
      <div className="mt-12">
        <ModeTable />
      </div>
      <p className="mt-6 text-center text-sm text-muted">Both modes play on either board: India (₹) or World Cities ($).</p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Optional extras                                                              */
/* -------------------------------------------------------------------------- */

const OPTIONS = [
  {
    icon: Clock,
    title: "Fit it to your evening",
    items: [
      { name: "Blitz", body: "A whole game in about 30 minutes. Everyone is dealt 2 properties, Start pays ₹2,500 and auctions are faster." },
      { name: "Turn timer", body: "Finish a turn early and you save time. Spend it on one big decision." },
      { name: "Finish by", body: "Set a time for a live game, like 10:30 pm. When it comes, everyone votes: finish, or play 30 more minutes." },
      { name: "Let a bot play", body: "Someone walked away? The host can let a bot play for them until they are back." },
    ],
  },
  {
    icon: Shuffle,
    title: "Change how it plays",
    items: [
      { name: "Teams", body: "Teammates pay each other no rent. The team with the highest combined net worth wins." },
      { name: "Yearly headlines", body: "One news headline a year changes the money for everyone, like a year with no taxes." },
      { name: "Tycoon powers", body: "Everyone gets one lasting advantage: Builder, Landlord, Collector or Negotiator." },
      { name: "Open or hidden finances", body: "Show everyone’s money, or keep it private until the game ends." },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Good to know",
    items: [
      { name: "No sign-up", body: "Start as a guest. Link Google to keep your player on a new phone." },
      { name: "Safe to chat", body: "Private games have one-to-one text messages, filtered automatically. Public tables have preset messages and reactions only. You can block or report any player." },
      { name: "Voice chat (Pro)", body: "When the host has Pro, talk to the whole table or call one player privately." },
      { name: "Financial Learning", body: "16 short stories about cash, debt and deals, in English. Fun, not financial advice." },
    ],
  },
] as const;

function Options() {
  return (
    <section aria-labelledby="options-title" className="border-t border-line">
      <div className="wrap section-y">
        <Heading id="options-title" eyebrow="Make it yours" title="Every group plays differently.">
          <p>All of this is optional. Leave it alone and you get a great game.</p>
        </Heading>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {OPTIONS.map((group, index) => (
            <li key={group.title} data-reveal style={{ ["--delay" as string]: `${index * 80}ms` }} className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                <group.icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-5 text-2xl text-ink">{group.title}</h3>
              <dl className="mt-4 grid gap-4 sm:max-lg:grid-cols-2">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="font-semibold text-ink">{item.name}</dt>
                    <dd className="mt-0.5 text-[0.9375rem] text-muted">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-8">
          <ButtonLink href={routes.howToPlay} variant="secondary" className="group">
            See all the rules
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Pricing                                                                     */
/* -------------------------------------------------------------------------- */

const FREE_POINTS = [
  "Every mode, board and house rule",
  "Private games with friends are free",
  "Play online and vs bots",
] as const;

const FREE_ADS = [
  "At most one full-screen ad as a game starts. Never during play.",
  "No ad in your first game, and never twice within 5 minutes.",
  "A small banner in the lobby.",
] as const;

const PRO_POINTS = [
  "No ads for you",
  "Every table you host is ad-free for everyone at it",
  "Voice chat at your tables, for the whole table or one to one: 5 hours a month in total",
] as const;

const PRICING_FAQ = [
  {
    q: "Can I cancel?",
    a: "Yes, any time, in Google Play subscriptions. Pro stays until the end of the period you paid for. Cancel a free trial before it ends and you pay nothing.",
  },
  { q: "Is it gambling?", a: "No. All money in the game is play money. No real-money betting, no prizes, nothing to cash out." },
  { q: "Does Pro make me win?", a: "No. Pro never changes rules, dice or prices. In-game money can never be bought." },
] as const;

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="border-t border-line bg-soft">
      <div className="wrap section-y">
        <Heading id="pricing-title" eyebrow="Pricing" title="Free to play. Pro if you host." center>
          <p>
            <strong className="font-semibold text-ink">One Pro host = no ads for the whole table.</strong>
          </p>
        </Heading>

        <div className="mx-auto mt-12 grid max-w-5xl gap-5 lg:grid-cols-[1fr_1.25fr]">
          {/* Free */}
          <div data-reveal className="flex flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-2xl text-ink">Free</h3>
            <p className="mt-2 font-display text-5xl font-extrabold tracking-tight text-ink">
              ₹0 <span className="text-base font-semibold tracking-normal text-muted">/ $0</span>
            </p>
            <p className="mt-2 text-muted">The whole game. With ads.</p>
            <ul className="mt-6 flex flex-col gap-3">
              {FREE_POINTS.map((point) => (
                <li key={point} className="flex gap-2.5 text-ink">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-surface-2 p-4">
              <p className="text-sm font-semibold text-ink">The free version has ads:</p>
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted marker:text-muted">
                {FREE_ADS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-ink">
                <ShieldCheck aria-hidden className="size-4 text-accent-text" />
                Gambling and real-money-game ads are blocked.
              </p>
            </div>
          </div>

          {/* Pro */}
          <div data-reveal style={{ ["--delay" as string]: "100ms" }} className="flex flex-col rounded-3xl border-2 border-accent bg-surface p-6 shadow-md sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-2xl text-ink">Clash of Capitals Pro</h3>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent-text">For hosts</span>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {PRO_POINTS.map((point) => (
                <li key={point} className="flex gap-2.5 text-ink">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-7 text-sm font-semibold text-ink">One Pro, three ways to pay</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {proPlans.map((plan) => {
                const best = plan.id === "yearly";
                return (
                  <li
                    key={plan.id}
                    className={`flex items-center justify-between gap-3 rounded-2xl p-4 ${best ? "bg-accent-soft ring-2 ring-accent" : "ring-1 ring-line"}`}
                  >
                    <div>
                      <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                        {plan.name}
                        {plan.badge ? <span className="rounded-full bg-accent px-2 py-0.5 text-[0.6875rem] font-bold text-on-accent">{plan.badge}</span> : null}
                      </p>
                      <p className="text-sm text-muted">{plan.note}</p>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="block font-display text-2xl leading-none font-extrabold tracking-tight text-ink">{plan.inr}</span>
                      <span className="mt-1 block text-sm whitespace-nowrap text-muted">
                        {plan.usd} {plan.per}
                      </span>
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-sm text-muted">
              Buy inside the app, through Google Play. Google Play shows the final price in your currency. Yearly and monthly renew automatically until you cancel.
              Lifetime is one payment. Pro never changes rules, dice or prices in the game, and in-game money can never be bought.
            </p>
          </div>
        </div>

        <dl className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
          {PRICING_FAQ.map((item) => (
            <div key={item.q}>
              <dt className="font-semibold text-ink">{item.q}</dt>
              <dd className="mt-1 text-[0.9375rem] text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

const FAQ: readonly { q: string; a: ReactNode; text: string }[] = [
  {
    q: "Is it free?",
    text: "Yes. The whole game is free to play, with ads. Private games with friends are free. Pro removes ads and is optional.",
    a: (
      <>
        Yes. The whole game is free to play, with ads. Private games with friends are free. <Link href={routes.pricing}>Pro</Link> removes ads and is optional.
      </>
    ),
  },
  {
    q: "How many players?",
    text: "2 to 8 players per game. You can add bots to your own table. At public tables, bots fill empty seats only if everyone there chose that.",
    a: "2 to 8 players per game. You can add bots to your own table. At public tables, bots fill empty seats only if everyone there chose that.",
  },
  {
    q: "How long does a game take?",
    text: "A Blitz game takes about 30 minutes. A standard game has 5 financial years, which is about 5 laps of the board for each player. The host can choose 3 to 10. You can also play over days, with 12, 24 or 48 hours for each turn.",
    a: (
      <>
        A Blitz game takes about 30 minutes. A standard game has 5 financial years, which is about 5 laps of the board for each player. The host can choose 3 to 10. You
        can also play over days, with 12, 24 or 48 hours for each turn. <Link href={routes.howToPlay}>How to play</Link>.
      </>
    ),
  },
  {
    q: "Can strangers message me?",
    text: "No. Public tables have preset messages and reactions only. Text messages work only in private games, between two players, and are filtered automatically. You can turn them off, and block or report any player.",
    a: (
      <>
        No. Public tables have preset messages and reactions only. Text messages work only in private games, between two players, and are filtered automatically. You can
        turn them off, and block or report any player. <Link href={routes.communityGuidelines}>Community Guidelines</Link>.
      </>
    ),
  },
  {
    q: "Can I play offline or alone?",
    text: "Yes. Play against Easy, Normal or Hard bots on your phone, even offline. Pass & Play lets friends share one phone.",
    a: "Yes. Play against Easy, Normal or Hard bots on your phone, even offline. Pass & Play lets friends share one phone.",
  },
  {
    q: "Which languages?",
    text: "English, Hindi and Marathi. The Financial Learning stories are in English only for now.",
    a: "English, Hindi and Marathi. The Financial Learning stories are in English only for now.",
  },
  {
    q: "Is there real money?",
    text: "No. All money in the game is play money. There is no real-money betting, there are no prizes, and nothing can be cashed out.",
    a: "No. All money in the game is play money. There is no real-money betting, there are no prizes, and nothing can be cashed out.",
  },
  {
    q: "How do I delete my account?",
    text: "In the app: Settings, Danger zone, Delete Account. Deleting your account does not cancel a subscription, so cancel Pro in Google Play first.",
    a: (
      <>
        In the app: Settings → Danger zone → Delete Account. Deleting your account does not cancel a subscription, so cancel Pro in Google Play first.{" "}
        <Link href={routes.deleteAccount}>Full steps</Link>.
      </>
    ),
  },
  {
    q: "Is it on iPhone?",
    text: "Not yet. The game is on Google Play for Android. An iPhone version comes later.",
    a: "Not yet. The game is on Google Play for Android. An iPhone version comes later.",
  },
  {
    q: "Do I need an account?",
    text: "You don’t need to sign up. The app starts you as a guest. Link Google if you want to keep your player.",
    a: "You don’t need to sign up. The app starts you as a guest. Link Google if you want to keep your player.",
  },
  {
    q: "What if I change phones?",
    text: "Link Google in Settings first. On the new phone, choose “Restore with Google” and your Player ID and nickname come back. A guest account that was never linked can be lost for good. Accounts are never merged.",
    a: "Link Google in Settings first. On the new phone, choose “Restore with Google” and your Player ID and nickname come back. A guest account that was never linked can be lost for good. Accounts are never merged.",
  },
];

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="wrap section-y">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Heading id="faq-title" eyebrow="FAQ" title="Questions, answered.">
          <p>
            Something else? <a href={mailto(`${site.name} question`)} className="font-medium text-accent-text underline underline-offset-4">Email us</a>.
          </p>
        </Heading>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xl leading-none text-muted transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 text-muted [&_a]:font-medium [&_a]:text-accent-text [&_a]:underline [&_a]:underline-offset-4">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Final CTA                                                                   */
/* -------------------------------------------------------------------------- */

function DecoDie({ pips, className }: { pips: readonly number[]; className: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute hidden size-32 sm:block ${className}`}>
      <span className="float grid size-full grid-cols-3 grid-rows-3 gap-2 rounded-[1.75rem] border-2 border-current p-5 opacity-20">
        {Array.from({ length: 9 }, (_, pip) => (
          <span key={pip} className={`rounded-full ${pips.includes(pip) ? "bg-current" : ""}`} />
        ))}
      </span>
    </span>
  );
}

function FinalCta() {
  return (
    <section id="download" aria-labelledby="cta-title" className="wrap pb-[var(--section-y)]">
      <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-14 text-center text-on-accent sm:px-12 sm:py-20">
        <DecoDie pips={[0, 4, 8]} className="-top-8 -right-8 rotate-12" />
        <DecoDie pips={[0, 2, 4, 6, 8]} className="-bottom-10 -left-8 -rotate-12 [animation-delay:-3s]" />
        <h2 id="cta-title" className="relative mx-auto max-w-2xl text-[clamp(2.1rem,7vw,3.75rem)]">
          Your group chat needs this.
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-lg opacity-90">Free to play. 2–8 players. Ready when your friends are.</p>
        <div className="relative mt-8 flex justify-center">
          <PlayStoreButton tone="contrast" />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Structured data (no ratings, counts or reviews: only facts)                 */
/* -------------------------------------------------------------------------- */

function StructuredData() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: site.name,
      description: site.description,
      operatingSystem: "Android",
      applicationCategory: "GameApplication",
      inLanguage: ["en", "hi", "mr"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      downloadUrl: site.playStoreUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [...FAQ, ...PRICING_FAQ.map((item) => ({ q: item.q, text: item.a }))].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.text },
      })),
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <WaysToPlay />
      <Numbers />
      <HowItWorks />
      <Features />
      <Modes />
      <Options />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
