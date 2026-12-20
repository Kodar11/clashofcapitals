import type { Metadata } from "next";
import Link from "next/link";
import { Callout, DocumentBody, PageIntro, type DocSection } from "@/components/page-layout";
import { mailto, proPlans, routes, site, subscriptionLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms for playing ${site.name}: accounts, fair play, Clash of Capitals Pro, subscriptions and refunds, ads, messages, voice chat and play money.`,
  alternates: { canonical: routes.terms },
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

const Summary = (
  <div className="mb-10">
    <Callout title="The short version">
      <ul>
        <li>The game is free to play, with ads. All money in the game is play money: no betting, no prizes, nothing to cash out.</li>
        <li>Pro is optional. Subscriptions renew automatically until you cancel them in Google Play. Cancel a free trial before it ends and you pay nothing.</li>
        <li>Refunds follow Google Play’s policy and your legal rights. Pro never changes rules, dice or prices in the game.</li>
        <li>
          Be decent to other players, in names, messages and voice. Don’t cheat. See the <Link href={routes.communityGuidelines}>Community Guidelines</Link>.
        </li>
      </ul>
    </Callout>
  </div>
);

const sections: readonly DocSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    content: (
      <>
        <p>
          These terms are an agreement between you and the developer of {site.name} (“we”, “us”). They apply to the {site.name} mobile game and this website
          (together, the “service”), including {site.name} Pro.
        </p>
        <p>
          By downloading, opening or playing the game you agree to these terms and to our <Link href={routes.privacy}>Privacy Policy</Link>. If you do not
          agree, please do not use the service. Google Play’s own terms also apply to your download and purchases.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility",
    content: (
      <p>
        You may use the service only if you can form a binding agreement under the law that applies to you. If you are under the age of majority where you
        live, you need a parent’s or guardian’s permission, including for any purchase, and they agree to these terms on your behalf. The game is not directed
        at children under 13.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Accounts and guest accounts",
    content: (
      <>
        <p>
          The game creates a guest account for you the first time you open it. A guest account lives only on the device that created it. If you uninstall the
          game, clear its data or lose your device before linking a Google account, you may permanently lose access to that account, and we may be unable to
          recover it.
        </p>
        <p>
          You can link a Google account to keep the same Player ID and nickname on another device. Two accounts are never merged. You are responsible for keeping your device and your Google account secure, and
          for what happens under your account.
        </p>
      </>
    ),
  },
  {
    id: "play-money",
    title: "Play money, not gambling",
    content: (
      <>
        <p>
          <strong>All money in the game is play money.</strong> It has no real-world value. It cannot be bought, sold, transferred or exchanged for real money,
          goods or anything outside the game, and it can never be bought with real money, including with Pro.
        </p>
        <p>
          {site.name} is not a real-money game. There is no betting with real money, there are no prizes, and nothing can be cashed out. Do not arrange
          real-money bets or payments with other players based on the game. Doing so breaks these terms.
        </p>
      </>
    ),
  },
  {
    id: "conduct",
    title: "Nicknames and player conduct",
    content: (
      <>
        <p>You choose a nickname and the name you use at each table. Names must not:</p>
        <ul>
          <li>be offensive, hateful, sexually explicit or harassing;</li>
          <li>impersonate another person, or suggest you are staff, a moderator or an administrator; or</li>
          <li>include personal information about you or anyone else.</li>
        </ul>
        <p>
          Treat other players with respect. Do not harass, threaten, bully or abuse anyone, and do not record other players without their permission. The{" "}
          <Link href={routes.communityGuidelines}>Community Guidelines</Link> say what this means in practice.
        </p>
        <p>
          These rules also apply to private messages, voice and the notes in reports. We may filter or remove content and limit messaging or voice for anyone who
          breaks them. We may refuse or change a name that breaks these rules.
        </p>
      </>
    ),
  },
  {
    id: "fair-play",
    title: "Fair play and misuse",
    content: (
      <>
        <p>To keep the game fair and available for everyone, you agree not to:</p>
        <ul>
          <li>cheat, or use bots, scripts, modified versions of the game or other automation;</li>
          <li>exploit bugs instead of reporting them;</li>
          <li>interfere with other players’ games, or with our servers and networks;</li>
          <li>attempt to access accounts, data or systems that are not yours;</li>
          <li>tamper with ads, purchases or Pro status, or try to get Pro without paying;</li>
          <li>reverse engineer the game, except where the law expressly allows it; or</li>
          <li>use the service for anything unlawful.</li>
        </ul>
      </>
    ),
  },
  {
    id: "multiplayer",
    title: "Multiplayer interactions",
    content: (
      <>
        <p>
          {site.name} is played with other people. Other players can see the name you use, your moves and the state of your game. In private games, players can send
          each other text messages, which are filtered automatically. Public tables have preset messages and reactions only.
        </p>
        <p>
          We do not control what other players say or do, and we are not responsible for their conduct. You can block or report a player in the app: tap them at
          the table and choose <strong>Report</strong>. You can also write to us at <a href={mailto("Report a player")}>{site.supportEmail}</a>. A report keeps
          evidence for up to 180 days, as the <Link href={`${routes.privacy}#messages`}>Privacy Policy</Link> explains.
        </p>
        <p>
          Games played over days (12, 24 or 48-hour turns) depend on everyone taking their turn. If a player runs out of time, the game handles their turn as
          its rules say.
        </p>
      </>
    ),
  },
  {
    id: "pro",
    title: "Pro and payments",
    content: (
      <>
        <h3>What Pro is</h3>
        <p>
          {site.name} Pro is an optional upgrade. It is one Pro with three ways to pay. While your Pro is active you get: no ads for you; no ads for everyone at
          tables you host; and voice at private tables you host, for the whole table or one to one, with an allowance of 5 hours a month in total (the same on
          every plan).
        </p>
        <p>
          <strong>Pro gives no gameplay advantage.</strong> It never changes rules, dice, prices or results, and in-game money can never be bought. Pro cannot be
          exchanged for money.
        </p>

        <h3>Plans and prices</h3>
        <ul>
          {proPlans.map((plan) => (
            <li key={plan.id}>
              <strong>{plan.name}</strong>: {plan.inr} / {plan.usd} {plan.per === "once" ? "one-time" : plan.per.replace("/ ", "per ")}
              {plan.id === "yearly" ? ", with a 7-day free trial" : ""}.
            </li>
          ))}
        </ul>
        <p>
          You buy Pro in the app and pay through Google Play. The price you pay is the one Google Play shows when you buy. It may be in your local currency, may
          differ by country, and may include or add taxes. We may change prices in future. If a subscription price changes, Google Play tells you beforehand as
          its rules require, and you can cancel before the new price applies.
        </p>

        <h3>Free trial</h3>
        <p>
          The Yearly plan starts with a 7-day free trial for eligible accounts, as decided by Google Play.{" "}
          <strong>The subscription starts and you are charged when the trial ends, unless you cancel before then.</strong> Cancel before the trial ends and you
          pay nothing.
        </p>

        <h3>Automatic renewal and cancelling</h3>
        <p>
          Subscriptions <strong>renew automatically</strong> at the end of each period, at the price shown when you subscribed, until you cancel. Cancel any time
          in {ext(subscriptionLinks.googlePlay, "Google Play → Payments & subscriptions → Subscriptions")}. You keep Pro until the end of the period you paid for.
        </p>
        <p>
          <strong>Uninstalling the game or deleting your account does not cancel a subscription.</strong>
        </p>

        <h3>Refunds</h3>
        <p>
          Payments are processed by Google Play, not by us, so refunds follow{" "}
          {ext("https://support.google.com/googleplay/answer/2479637", "Google Play’s refund policy")} and the rights the law gives you. Request a refund from
          Google Play. Nothing in these terms limits those legal rights.
        </p>

        <h3>Lifetime</h3>
        <p>
          Lifetime is a one-time payment for Pro for as long as {site.name} is offered, not for the lifetime of a person or a device. If we ever stop offering the
          game, Lifetime Pro ends with it.
        </p>

        <h3>Your account and restoring Pro</h3>
        <p>
          Pro belongs to the {site.name} account you bought it on. Link Google to that account so you can keep it. If you change phones or reinstall, bring the
          same account back with <strong>Restore with Google</strong>, then use <strong>Restore purchases</strong> in the app if Pro does not show. Billing is
          managed by RevenueCat on our behalf.
        </p>

        <h3>Changes to Pro</h3>
        <p>
          We may improve or change what Pro includes. If we make a change that materially reduces Pro for an active subscription, we will tell you in advance
          and you can cancel.
        </p>
      </>
    ),
  },
  {
    id: "ads",
    title: "Ads",
    content: (
      <>
        <p>The free version of {site.name} is supported by ads, shown through Google AdMob. Players without Pro see:</p>
        <ul>
          <li>at most one full-screen ad as a game starts: never during play, none in your first game, and not twice within 5 minutes; and</li>
          <li>a small banner in the lobby.</li>
        </ul>
        <p>
          There are no ads for players with Pro, or for anyone at a table hosted by a Pro player. We block gambling and real-money-game ads. Ads are provided
          by third parties, and we do not control every ad. If you see an ad that seems wrong, tell us at{" "}
          <a href={mailto("Report an ad")}>{site.supportEmail}</a>. How ads use data is explained in the <Link href={`${routes.privacy}#advertising`}>Privacy
          Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "voice",
    title: "Voice chat",
    content: (
      <>
        <p>
          Voice is available only at <strong>Pro tables</strong>, which are private tables hosted by a player with Pro. You can talk to the whole table while you
          hold the talk button, or call one other player privately. In a private call your microphone can stay on until you mute it or hang up. Voice is audio
          only.
        </p>
        <p>
          Each Pro host has <strong>5 hours of voice a month</strong>. Group voice and private calls at all their tables share it. Voice may be limited, interrupted or changed, for
          example when the monthly allowance is used up, for technical reasons, or to protect players. The conduct rules above apply to everything you say.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property and permitted use",
    content: (
      <>
        <p>
          The game, including its name, logo, artwork, text and software, belongs to us or our licensors and is protected by law. We give you a personal,
          non-exclusive, non-transferable and revocable permission to install and play the game for your own non-commercial entertainment.
        </p>
        <p>You may not copy, modify, redistribute, sell or rent the game or any part of it, or use our name and logo in a way that suggests we endorse you.</p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Service availability and updates",
    content: (
      <>
        <p>
          We work to keep the game running, but we do not promise that it will always be available, uninterrupted or free of errors. Games are temporary and
          may be removed after they end or after a period of inactivity. Features may change, be limited or be withdrawn.
        </p>
        <p>We may release updates, and you may need to install them to keep playing.</p>
      </>
    ),
  },
  {
    id: "suspension",
    title: "Suspension and termination",
    content: (
      <p>
        If you seriously or repeatedly break these terms, we may limit features, remove you from games, or suspend or close your account. Where it is reasonable
        to do so, we will tell you why. If we close your account for breaking these terms, you may lose access to Pro; your refund rights then depend on Google
        Play’s policy and the law. You can stop using the service at any time.
      </p>
    ),
  },
  {
    id: "account-deletion",
    title: "Account deletion",
    content: (
      <>
        <p>
          You can permanently delete your account from inside the game at any time. The steps, and what is removed, are on the{" "}
          <Link href={routes.deleteAccount}>Delete Account page</Link>. Deleting your account cannot be undone, and your Player ID cannot be recovered.
        </p>
        <p>
          <strong>Deleting your account does not cancel a subscription.</strong> Cancel it in Google Play first. Deleting your account also deletes its Pro status
          on our server.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-party services",
    content: (
      <p>
        The service relies on services provided by others, including Google Play for distribution and payments, Google for optional sign-in, Google AdMob for ads,
        RevenueCat for managing purchases, Supabase for our backend, Agora for voice, Sentry for crash reports, Expo and Google Firebase for notifications, and
        Vercel for this website. Your use of those
        services may be subject to their own terms and privacy policies. We are not responsible for services we do not operate.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers and limitation of liability",
    content: (
      <>
        <p>
          The service is provided “as is” and “as available”. To the extent the law allows, we make no promises about it beyond those in these terms, including
          that it will meet your expectations or that game data will always be preserved.
        </p>
        <p>
          To the extent the law allows, we are not liable for indirect or consequential losses, or for loss of data, arising from your use of the service, and
          our total liability to you is limited to the amount you paid us for Pro in the 12 months before the claim. Nothing in these terms limits any liability
          that cannot be limited by law, or any rights you have as a consumer that cannot be waived.
        </p>
        <p>
          The Financial Learning stories and the game’s loans, credit scores, insurance and markets are simplified for play. They are for entertainment and
          general learning only, and are not financial advice.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms as the game changes. We will post the new version on this page and update the effective date at the top. If a change is
        significant, we will take reasonable steps to let players know. If you keep playing after a change takes effect, you accept the updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>
        Questions about these terms? Email <a href={mailto("Question about the terms")}>{site.supportEmail}</a> or visit the{" "}
        <Link href={routes.contact}>Contact page</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Terms & Conditions" effective={site.legalEffectiveDate}>
        <p>The ground rules for playing {site.name}, in plain language.</p>
      </PageIntro>
      <DocumentBody sections={sections} before={Summary} />
    </>
  );
}
