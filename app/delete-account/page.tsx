import { AlertTriangle, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { PageIntro } from "@/components/page-layout";
import { mailto, routes, site, subscriptionLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description: `How to permanently delete your ${site.name} account and its data, in the app or by email. Cancel any Pro subscription first.`,
  alternates: { canonical: routes.deleteAccount },
};

const STEPS = [
  {
    title: "Cancel Pro first, if you have it",
    body: (
      <>
        Deleting your account does not stop a subscription. Cancel it in{" "}
        <a href={subscriptionLinks.googlePlay} target="_blank" rel="noopener noreferrer">
          Google Play
        </a>
        .
      </>
    ),
  },
  {
    title: "Open Settings",
    body: (
      <>
        Open {site.name}. On the home screen, tap your profile (your nickname, at the top) to open <strong>Settings</strong>.
      </>
    ),
  },
  {
    title: "Find the Danger zone",
    body: (
      <>
        Scroll to <strong>Danger zone</strong> and tap <strong>Delete Account</strong>.
      </>
    ),
  },
  {
    title: "Read and continue",
    body: (
      <>
        The app explains what will happen. Tap <strong>Continue</strong>.
      </>
    ),
  },
  {
    title: "Type DELETE to confirm",
    body: (
      <>
        Type <strong>DELETE</strong> and tap <strong>Delete forever</strong>. If your account is linked to Google, you may be asked to{" "}
        <strong>Confirm with Google &amp; delete</strong> first, to prove the account is yours.
      </>
    ),
  },
] as const;

const DELETED = [
  "Your sign-in and every active session",
  "Your profile: your Player ID and nickname",
  "The link to your Google account, if you added one (your Google account itself is not touched)",
  "Your game results and stats",
  "Your friends list, friend requests and blocked players",
  "Your game and party invitations, in-app notifications and the token used to send notifications to your phone",
  "Your place in any matchmaking queue",
  "Your Pro status on our server",
  "The record of which terms you accepted",
] as const;

const REQUEST_BODY = `Please delete my Clash of Capitals account.

Player ID (RR-XXXXXX):
Nickname:
Is the account linked to Google? (yes / no):
Do you have Pro? (yes / no) — if yes, please cancel the subscription in Google Play first.
`;

const h2 = "font-display text-[1.75rem] leading-tight font-bold tracking-tight text-ink sm:text-3xl";

export default function DeleteAccountPage() {
  return (
    <>
      <PageIntro eyebrow="Your data" title="Delete your account" effective={site.legalEffectiveDate}>
        <p>
          You can permanently delete your {site.name} account and its data at any time. The quickest way is in the app. If you can’t open the app, email us.
        </p>
      </PageIntro>

      <div className="wrap grid gap-12 py-10 sm:py-14 lg:grid-cols-[minmax(0,42rem)_20rem] lg:justify-center lg:gap-16">
        <div className="min-w-0">
          {/* Prominent subscription warning */}
          <section
            aria-labelledby="sub-warning-title"
            className="rounded-2xl border-2 border-[#e8a33d] bg-[#fff6e6] p-5 sm:p-6 dark:border-[#a8741f] dark:bg-[#2a1f0c]"
          >
            <div className="flex gap-3">
              <AlertTriangle aria-hidden className="mt-0.5 size-6 shrink-0 text-[#b45309] dark:text-[#f5b454]" />
              <div>
                <h2 id="sub-warning-title" className="font-display text-xl font-bold tracking-tight text-ink">
                  Deleting your account does NOT cancel a Pro subscription.
                </h2>
                <p className="mt-2 text-ink/85">
                  Cancel it first in <strong>Google Play → Payments &amp; subscriptions → Subscriptions</strong>. If you don’t, you will keep being charged.
                </p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <ButtonLink href={subscriptionLinks.googlePlay} variant="secondary" size="sm">
                    Google Play subscriptions
                  </ButtonLink>
                </div>
                <p className="mt-4 text-[0.9375rem] text-ink/85">Deleting the account also deletes its Pro status on our server, including Lifetime.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="who-title" className="prose-doc mt-12">
            <h2 id="who-title" className={h2}>
              Who this is for
            </h2>
            <p>
              Everyone who plays {site.name} has an account, including guests: the app creates one the first time it opens. This page applies to guest accounts
              and to accounts linked to Google.
            </p>
            <p>
              Uninstalling the app is not the same as deleting your account. Uninstalling removes the app from your phone; only the steps below remove your
              account from our servers.
            </p>
          </section>

          <section aria-labelledby="in-app-title" className="mt-12">
            <h2 id="in-app-title" className={h2}>
              Delete it in the app
            </h2>
            <ol className="mt-6 flex flex-col gap-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm font-extrabold text-on-accent"
                  >
                    {index + 1}
                  </span>
                  <div className="[&_a]:font-medium [&_a]:text-accent-text [&_a]:underline [&_a]:underline-offset-4">
                    <h3 className="font-sans text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                    <p className="mt-1 text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-muted">
              Deletion happens straight away. The app tells you once our server has confirmed it, then starts over with a new, empty guest account. If something
              goes wrong, the app says so and your account stays exactly as it was.
            </p>
          </section>

          <section aria-labelledby="what-title" className="prose-doc mt-12">
            <h2 id="what-title" className={h2}>
              What gets deleted
            </h2>
            <ul>
              {DELETED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <strong>This is permanent.</strong> It cannot be undone, and nobody, including you, can get that Player ID back.
            </p>

            <h2 id="kept-title" className={`${h2} mt-12`}>
              What is kept
            </h2>
            <ul>
              <li>
                <strong>A game you are in.</strong> A seat at a table is not part of your account. If you delete your account during a game, the game carries on
                and your seat, with the name you chose for that table, stays. It is no longer linked to your account. The game is deleted about a day after it
                expires.
              </li>
              <li>
                <strong>Private messages.</strong> They belong to the game, not to your account. They are deleted about 24 hours after the game ends.
              </li>
              <li>
                <strong>Reports.</strong> Reports you made, or that others made about you, may be kept for up to 180 days with their evidence. This helps us keep
                players safe.
              </li>
              <li>
                <strong>Purchase records.</strong> Google Play and RevenueCat keep records of your purchases under their own policies. We cannot delete those for
                you.
              </li>
              <li>
                <strong>Advertising data.</strong> Ad partners such as Google keep data under their own policies. You can reset or delete your advertising ID in
                your phone’s settings (see the <Link href={`${routes.privacy}#advertising`}>Privacy Policy</Link>).
              </li>
              <li>
                <strong>Data on your phone.</strong> Financial Learning progress, saved house rules and a few preferences are stored only on your device. Uninstall
                the app or clear its data to remove them.
              </li>
              <li>
                <strong>Operational records.</strong> Limited technical records that do not contain your nickname or email address stay for a while: matchmaking
                records for up to 30 days and voice usage records for 13 months. Our providers’ backups and logs may also remain for a limited time.
              </li>
            </ul>
            <p>
              For the full picture of what the game stores, see the <Link href={routes.privacy}>Privacy Policy</Link>.
            </p>
          </section>
        </div>

        <aside aria-labelledby="request-title" className="h-fit rounded-3xl border border-line bg-soft p-6 lg:sticky lg:top-24">
          <Mail aria-hidden className="size-6 text-accent-text" />
          <h2 id="request-title" className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
            Can’t open the app?
          </h2>
          <p className="mt-2 text-[0.9375rem] text-muted">
            If you no longer have the app, or the in-app steps fail, email us and we will delete the account for you and reply to confirm.
          </p>
          <ButtonLink href={mailto("Account deletion request", REQUEST_BODY)} className="mt-5 w-full">
            Email a deletion request
          </ButtonLink>
          <p className="mt-3 text-center text-sm break-all text-muted">{site.supportEmail}</p>

          <h3 className="mt-6 font-sans text-sm font-semibold tracking-normal text-ink">Include in your email</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.9375rem] text-muted marker:text-accent">
            <li>
              Your Player ID. It starts with <strong className="font-semibold text-ink">RR-</strong> and is shown in the app’s Settings.
            </li>
            <li>Your nickname.</li>
            <li>If the account is linked to Google, send the email from that Google address.</li>
          </ul>
          <p className="mt-4 text-[0.9375rem] text-muted">
            We may ask a question or two to confirm the account is yours. Never send passwords, verification codes, sign-in links or payment details. We will
            never ask for them.
          </p>
        </aside>
      </div>
    </>
  );
}
