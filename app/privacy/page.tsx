import type { Metadata } from "next";
import Link from "next/link";
import { Callout, DocumentBody, PageIntro, type DocSection } from "@/components/page-layout";
import { mailto, routes, site, subscriptionLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, shares and deletes information, including ads, Pro purchases, private messages, voice chat and crash reports.`,
  alternates: { canonical: routes.privacy },
};

const Email = () => <a href={mailto("Privacy question")}>{site.supportEmail}</a>;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

const Summary = (
  <div className="mb-10">
    <Callout title="The short version">
      <ul>
        <li>You can play as a guest. We create a random account ID; you don’t give us your name or email unless you link Google.</li>
        <li>
          The free version shows ads through <strong>Google AdMob</strong>, which uses your advertising ID, device info, IP address and approximate location.
          Where the law requires it, you are asked for consent first.
        </li>
        <li>
          Pro is bought through <strong>Google Play</strong>. We never see your card or UPI details. <strong>RevenueCat</strong> manages billing for us.
        </li>
        <li>
          Private games have one-to-one text messages. They are filtered automatically and deleted about 24 hours after the game ends. If you report a player, the
          report and its evidence are kept for up to 180 days.
        </li>
        <li>Voice is only at Pro tables, for the whole table or one to one. Audio is carried live by Agora and we never record it.</li>
        <li>
          If the app crashes, <strong>Sentry</strong> receives a crash report. It says what went wrong and on which phone model, not who you are. There is no
          analytics tool.
        </li>
        <li>We do not sell personal information. All game money is play money.</li>
        <li>
          You can delete your account at any time. See <Link href={routes.deleteAccount}>Delete Account</Link>.
        </li>
      </ul>
    </Callout>
  </div>
);

const sections: readonly DocSection[] = [
  {
    id: "scope",
    title: "Scope",
    content: (
      <>
        <p>
          This policy explains what information the {site.name} mobile game (the “app”) and this website handle, why, who it is shared with, and the choices
          you have. “We” and “us” mean the developer of {site.name}.
        </p>
        <p>
          It covers the app and this website. Services run by others that work inside the app, such as Google sign-in, Google AdMob and Google Play, also have
          their own privacy policies, linked below.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>The app is built to work with very little personal information. In summary, it handles:</p>
        <ul>
          <li>
            <strong>An account record</strong>: a randomly generated account identifier, a public Player ID (for example <em>RR-ABC234</em>), a nickname, and the
            dates the account was created and updated.
          </li>
          <li>
            <strong>Sign-in details, only if you link Google</strong>: the Google account identity you choose to connect.
          </li>
          <li>
            <strong>Gameplay data</strong>: the games you join, what happens in them, and your results, such as games played and won.
          </li>
          <li>
            <strong>Social data</strong>: friends, friend requests, blocks, invitations, parties and in-app notifications.
          </li>
          <li>
            <strong>Private messages</strong>: the text messages you send to another player in a private game. See <a href="#messages">Messages and reports</a>.
          </li>
          <li>
            <strong>Reports</strong>: the reason, your note, and the evidence needed to review it.
          </li>
          <li>
            <strong>A notification token</strong>, only if you turn on turn notifications, so we can send them to your phone.
          </li>
          <li>
            <strong>Your choices and agreements</strong>: whether you accept private messages and calls, and which version of our terms you accepted and when.
          </li>
          <li>
            <strong>Advertising data</strong>, for players without Pro: your device’s advertising ID, device information, IP address and approximate location,
            collected by Google AdMob to show and measure ads. See <a href="#advertising">Advertising</a>.
          </li>
          <li>
            <strong>Purchase data</strong>, if you buy Pro: your plan, when you bought it, whether it is active and when it ends. See{" "}
            <a href="#purchases">Purchases and Pro</a>.
          </li>
          <li>
            <strong>Voice data</strong>, only at Pro tables: live audio, and records of who connected, when and for how long.
          </li>
          <li>
            <strong>Crash reports</strong>: the error, where in the code it happened, your phone model, and the system and app version.
          </li>
          <li>
            <strong>Technical data</strong> that our infrastructure providers process to deliver the service, such as IP address and request times. To stop abuse
            we also keep a one-way hash of your network address for about two days.
          </li>
        </ul>
        <p>
          The app does not include an analytics tool. It does not ask for your contacts, precise location, photos or files. We do not sell personal information.
        </p>
      </>
    ),
  },
  {
    id: "information-you-provide",
    title: "Information you provide",
    content: (
      <ul>
        <li>
          <strong>Nickname.</strong> A nickname is generated for you and you can change it (3 to 20 characters). Nicknames are checked against a list of
          disallowed words. Please do not use your real full name or other personal details as a nickname.
        </li>
        <li>
          <strong>Name in a game.</strong> When you create or join a game you enter the name shown at that table (up to 20 characters).
        </li>
        <li>
          <strong>Player IDs you enter</strong> to find and add friends.
        </li>
        <li>
          <strong>Private messages</strong> you send to another player in a private game (up to 500 characters each).
        </li>
        <li>
          <strong>Reports.</strong> If you report a player, we receive the reason you pick, your note if you write one, and the evidence described in{" "}
          <a href="#messages">Messages and reports</a>.
        </li>
        <li>
          <strong>Messages you send us.</strong> If you email support, we receive your email address and whatever you include in the message.
        </li>
      </ul>
    ),
  },
  {
    id: "accounts",
    title: "Guest accounts and optional sign-in",
    content: (
      <>
        <p>
          You do not need to sign in to play. The first time you open the app it creates an anonymous guest account and a profile for it. The session for that
          account is kept in your device’s secure storage.
        </p>
        <p>
          A guest account exists only on the device that created it. If you uninstall the app or lose that session before linking Google, you may permanently
          lose access to the account, and any Pro status tied to it.
        </p>
        <p>
          You can choose to <strong>link a Google account</strong>. Your Player ID and nickname stay the same, and “Restore with Google” brings them back on a new
          phone. Two accounts are never merged. Sign-in happens through Google and our authentication provider. When you link Google, the authentication provider stores the Google identity you connected, which includes the email
          address and basic profile information Google shares for sign-in. The app uses it only to recognise you when you sign in. It never shows your email
          address to other players, and we never receive your Google password.
        </p>
      </>
    ),
  },
  {
    id: "gameplay",
    title: "Gameplay and multiplayer information",
    content: (
      <>
        <h3>Games</h3>
        <p>
          To run a game, our servers store the game itself: its code and settings (mode, board, house rules, turn length and any “Finish by” time), each
          player’s seat and chosen name, balances, positions, properties, buildings, loans, insurance, auctions and bids, trade offers, and a history of the
          actions and in-game money transfers. In-game money is play money and has no real-world value. We also record whether a table was a Pro table.
        </p>
        <p>
          When an online game ends, we save your result to your account so the app can show you your own stats. Results of games against bots on your phone stay on
          your phone.
        </p>
        <p>
          Your seat at a table is tied to a random token created on your device. Our servers store only a one-way hash of that token, never the token itself.
          Games against bots can be played on your phone, offline.
        </p>
        <h3>Friends, invitations and presence</h3>
        <p>
          If you use the social features, we store your friendships, pending friend requests, the players you have blocked, game and party invitations, and
          in-app notifications. While the app is open, your friends can see whether you are online.
        </p>
        <h3>Turn notifications</h3>
        <p>
          If you turn on notifications, we store a notification token for your phone. We use it to tell you about games played over days, such as when it is your
          turn. <strong>Expo</strong> and <strong>Google Firebase</strong> deliver the notification. If you don’t turn notifications on, we store no token.
        </p>
        <h3>Play online</h3>
        <p>
          If you queue for a public table, we store your place in the queue, your party if you are in one, and the match you were placed in. We keep
          operational records of matchmaking to keep the system working; these do not contain nicknames or email addresses.
        </p>
        <h3>Information stored only on your device</h3>
        <p>
          Your Financial Learning progress, your language, your saved house rules, the settings of your last game and a few preferences, such as whether you have
          seen the introduction, stay on your device. The house rules of a game you create are stored with that game.
        </p>
      </>
    ),
  },
  {
    id: "messages",
    title: "Messages and reports",
    content: (
      <>
        <h3>Reactions and preset messages</h3>
        <p>
          Quick reactions and preset messages are sent to the other players in your game and are not stored. We keep only the time you last sent one, to
          enforce a short cooldown. Public tables have no other kind of message.
        </p>
        <h3>Private messages</h3>
        <p>
          In private games you can send text messages to one other player at a time. Messages are filtered automatically for abusive language. A message the filter
          refuses is not stored. Other messages are stored on our servers and deleted about 24 hours after the game ends.
        </p>
        <p>You can turn off private messages and private calls in the app. Your choice is kept on your phone and with your seat in each game.</p>
        <h3>Reports</h3>
        <p>If you report a player, the report keeps:</p>
        <ul>
          <li>the reason you chose and your note, if you wrote one;</li>
          <li>the account identifiers and seats of both players;</li>
          <li>the last private messages that player sent you in the game, up to 20;</li>
          <li>records of private calls between the two of you, and of when you each joined or left group voice, but never audio; and</li>
          <li>what we decided and did about it.</li>
        </ul>
        <p>
          Reports are kept for up to 180 days, even if an account or the game is deleted in the meantime. We use them to review what happened and to keep players
          safe.
        </p>
      </>
    ),
  },
  {
    id: "advertising",
    title: "Advertising (Google AdMob)",
    content: (
      <>
        <p>
          The free version of the app shows ads through <strong>Google AdMob</strong>: at most one full-screen ad as a game starts (never during play) and a
          small banner in the lobby. Players with Pro never see ads, and nobody sees ads at a table hosted by a Pro player. We block gambling and
          real-money-game ads.
        </p>
        <h3>What AdMob collects</h3>
        <p>To show ads, measure them, limit how often you see the same ad, and prevent fraud, the AdMob software in the app collects:</p>
        <ul>
          <li>your device’s Google advertising ID;</li>
          <li>device information, such as model, operating system, language and screen size;</li>
          <li>your IP address and the approximate location derived from it; and</li>
          <li>ad interactions, such as whether an ad was shown or tapped.</li>
        </ul>
        <p>
          We do not give Google your nickname, Player ID, friends list or gameplay. Google processes this data under its own policies:{" "}
          {ext("https://policies.google.com/technologies/ads", "how Google uses information in advertising")} and{" "}
          {ext("https://policies.google.com/technologies/partner-sites", "how Google uses information from apps that use its services")}.
        </p>
        <h3>Consent and personalised ads</h3>
        <ul>
          <li>
            Where the law requires it, including in the EEA and the UK, the app shows <strong>Google’s consent form</strong>. We ask for your choice before any ad
            is requested. You can accept or decline.
          </li>
          <li>
            Where the law gives you this choice, you can change it later in the app, under <strong>Settings → Ad privacy choices</strong>. If you don’t see that
            row, it does not apply where you are.
          </li>
          <li>
            If you do not give consent, you see <strong>non-personalised ads</strong>. These are chosen from context, such as the app and your approximate
            location, not from a profile of you. Google may still use limited data to deliver ads, cap frequency and prevent fraud.
          </li>
        </ul>
        <h3>Resetting or opting out of the advertising ID</h3>
        <p>
          On your phone, open <em>Settings → Privacy → Ads</em> (on some phones, <em>Settings → Google → Ads</em>) to reset or delete your advertising ID. Deleting
          it opts you out of personalised ads across apps.
        </p>
        <p>Buying Pro removes ads for you. Playing at a table hosted by a Pro player removes ads at that table.</p>
      </>
    ),
  },
  {
    id: "purchases",
    title: "Purchases and Pro",
    content: (
      <>
        <p>
          {site.name} Pro is optional and is sold as a yearly or monthly subscription or a one-time Lifetime purchase. <strong>Google Play</strong> handles the
          payment, and <strong>we never see your card, UPI or bank details</strong>.
        </p>
        <ul>
          <li>
            <strong>RevenueCat</strong> manages billing for us. It receives Google Play’s purchase receipt, the plan you bought, when you bought it and when it
            ends, linked to your random account ID. It uses them to confirm the purchase, handle renewals and let you restore it.
          </li>
          <li>
            <strong>We store</strong> your Pro status (plan, when it was bought, whether it is active and when it ends) on your account, and whether a table was a
            Pro table, so we can remove ads at your tables and apply the voice allowance.
          </li>
          <li>Google Play and RevenueCat keep their own records of your purchase under their policies.</li>
        </ul>
        <p>
          You can manage or cancel a subscription in {ext(subscriptionLinks.googlePlay, "Google Play subscriptions")}. Deleting your account does not cancel a
          subscription.
        </p>
      </>
    ),
  },
  {
    id: "voice-and-permissions",
    title: "Voice chat and device permissions",
    content: (
      <>
        <h3>Voice chat and private calls</h3>
        <p>
          Voice is optional. It is available in private games whose host has Pro (<strong>Pro tables</strong>), never in public matches. It is audio only. You can
          talk to the whole table, or call one other player at the table privately.
        </p>
        <ul>
          <li>
            <strong>Talking to the table</strong> is push-to-talk. Your microphone is sent only while you hold the talk button.
          </li>
          <li>
            <strong>In a private call</strong> your microphone can stay on until you mute it or hang up. A call starts only if the other player accepts it.
          </li>
        </ul>
        <p>
          Live audio is carried by our voice provider, <strong>Agora</strong>, and heard by the players in that voice channel or call.{" "}
          <strong>Nothing is recorded</strong>: we do not record or store voice audio, and we do not use Agora’s recording features. Agora processes audio and
          connection data in real time to deliver the call, under its own privacy policy. Other players could record what they hear with their own devices; we
          cannot control that.
        </p>
        <p>
          Each Pro host has a monthly voice allowance shared by their tables. To apply it, we count the voice minutes used at each Pro host’s tables, and keep
          basic usage records: which game and seat connected, when, for how long, and how many times it reconnected. For a private call we record which two
          players were in it, when, and how it ended. These records do not contain audio.
        </p>
        <h3>Permissions the app requests</h3>
        <ul>
          <li>
            <strong>Microphone</strong>: only for voice chat and private calls. If you decline, you can still play.
          </li>
          <li>
            <strong>Notifications</strong>: only if you turn them on, for games played over days.
          </li>
          <li>
            <strong>Camera</strong>: only to scan a game’s QR code so you can join it. The camera view is read on your device to find the code; the app does not
            save or upload photos or video.
          </li>
          <li>
            <strong>Audio settings and Bluetooth</strong>: so voice chat can use your speaker or a connected headset.
          </li>
        </ul>
        <p>You can withdraw any permission at any time in your device settings.</p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    content: (
      <>
        <p>We use the information described above to:</p>
        <ul>
          <li>create and maintain your account and let you restore it;</li>
          <li>run games fairly: apply the rules on the server, keep every player’s view in sync, and prevent cheating;</li>
          <li>provide friends, invitations, matchmaking, private messages, voice, play over days and turn notifications;</li>
          <li>show ads to players without Pro, through Google AdMob, as described above;</li>
          <li>provide Pro: confirm purchases, make tables ad-free, restore purchases and count voice minutes;</li>
          <li>protect the service and its players, for example through rate limits, nickname checks, message filtering, blocking and reports;</li>
          <li>find and fix crashes, and keep the service reliable;</li>
          <li>respond when you contact us; and</li>
          <li>comply with legal obligations, including tax and accounting rules for purchases.</li>
        </ul>
        <p>We do not use your gameplay, messages, friends or nickname to target ads.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Service providers and data sharing",
    content: (
      <>
        <h3>What other players can see</h3>
        <ul>
          <li>the name you use at a table, and your nickname and Player ID where you share them or appear in a lobby, friends list or invitation;</li>
          <li>
            everything you do in a game you share with them: your moves, balance, properties, bids and trades. With hidden finances, your balance stays private
            until the game ends;
          </li>
          <li>your reactions and preset messages, and the private messages you send to them;</li>
          <li>whether you are online, if they are your friend;</li>
          <li>that a table is a Pro table; and</li>
          <li>your voice at a Pro table: the whole table while you hold the talk button, or one player in a private call.</li>
        </ul>
        <p>Your email address, account identifier, sign-in and purchase details are never shown to other players.</p>
        <h3>Providers that process data</h3>
        <ul>
          <li>
            <strong>Supabase</strong>: authentication, database, real-time updates and server functions. Account, gameplay, social, message, report and Pro
            status data is stored there. {ext("https://supabase.com/privacy", "Privacy policy")}
          </li>
          <li>
            <strong>Agora</strong>: carries live voice chat and private calls at Pro tables. {ext("https://www.agora.io/en/privacy-policy/", "Privacy policy")}
          </li>
          <li>
            <strong>Google</strong>: optional sign-in, app distribution and payments through Google Play, ads through AdMob, and delivery of notifications through
            Firebase. {ext("https://policies.google.com/privacy", "Privacy policy")}
          </li>
          <li>
            <strong>Expo</strong>: sends turn notifications, if you turn them on. {ext("https://expo.dev/privacy", "Privacy policy")}
          </li>
          <li>
            <strong>Sentry</strong>: receives crash reports. We do not send it your nickname, Player ID or account ID.{" "}
            {ext("https://sentry.io/privacy/", "Privacy policy")}
          </li>
          <li>
            <strong>RevenueCat</strong>: manages Pro subscriptions and purchases. {ext("https://www.revenuecat.com/privacy/", "Privacy policy")}
          </li>
          <li>
            <strong>Vercel</strong>: hosts this website and processes standard request data, such as IP addresses, to serve it.{" "}
            {ext("https://vercel.com/legal/privacy-policy", "Privacy policy")}
          </li>
        </ul>
        <p>
          <strong>We do not sell personal information.</strong> Some providers process data on our behalf; others, such as Google for advertising and payments,
          also process it under their own terms and privacy policies. We may also disclose information if the law requires it, or to
          protect the rights and safety of players and the service.
        </p>
        <p>
          Some US state laws treat personalised advertising as “sharing” or “targeted advertising”. You can opt out of it under{" "}
          <strong>Settings → Ad privacy choices</strong> in the app where it is shown, or by deleting or resetting your advertising ID as described in <a href="#advertising">Advertising</a>.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Data storage and security",
    content: (
      <>
        <p>We take reasonable steps to protect your information, including:</p>
        <ul>
          <li>keeping your session in your device’s secure, encrypted storage;</li>
          <li>encrypting connections between the app and our servers;</li>
          <li>storing only a one-way hash of the token that identifies your seat in a game;</li>
          <li>database access rules that stop the app from reading other players’ account data;</li>
          <li>running the game’s rules on the server, so balances and ownership cannot be changed from a phone; and</li>
          <li>never handling payment details ourselves.</li>
        </ul>
        <p>No system is perfectly secure, and we cannot guarantee absolute security.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Retention",
    content: (
      <ul>
        <li>
          <strong>Your account, profile, game results and Pro status</strong> are kept until you delete your account.
        </li>
        <li>
          <strong>Games</strong> are deleted about a day after they expire. A live game expires after 12 hours without a move, and a game played over days after 7
          days without a move.
        </li>
        <li>
          <strong>Private messages</strong> are deleted about 24 hours after the game ends or expires.
        </li>
        <li>
          <strong>Records of private calls</strong> are deleted after 7 days, or with the game if that is sooner.
        </li>
        <li>
          <strong>Voice usage records</strong> are kept for 13 months, to count the monthly allowance.
        </li>
        <li>
          <strong>Reports</strong>, with their evidence, are kept for up to 180 days, even if an account or the game is deleted.
        </li>
        <li>
          <strong>Friend requests</strong> expire after 30 days and <strong>invitations</strong> after 15 minutes if they are not answered. Routine clean-up
          deletes the expired ones later.
        </li>
        <li>
          <strong>In-app notifications</strong> are deleted 30 days after you read them, and after 90 days at most.
        </li>
        <li>
          <strong>Matchmaking records</strong> are kept for up to 30 days.
        </li>
        <li>
          <strong>Network addresses used to stop abuse</strong> are stored only as a one-way hash and deleted within about two days.
        </li>
        <li>
          <strong>Crash reports</strong> are kept by Sentry for a limited time, under its own retention rules.
        </li>
        <li>
          <strong>Purchase records</strong> are kept by Google Play and RevenueCat under their own policies.
        </li>
        <li>
          <strong>Advertising data</strong> is kept by Google under its own policies.
        </li>
        <li>
          <strong>Support emails</strong> are kept for as long as needed to handle your request.
        </li>
      </ul>
    ),
  },
  {
    id: "account-deletion",
    title: "Account deletion and associated data",
    content: (
      <>
        <p>
          You can delete your account at any time in the app, under <strong>Settings → Danger zone → Delete Account</strong>. Deletion is permanent and takes
          effect as soon as the server confirms it. It removes your sign-in, your profile (Player ID and nickname), any link to Google, your game results,
          your friends, requests, blocks, invitations and notifications, your notification token, and your Pro status on our server.
        </p>
        <p>Private messages belong to the game and are deleted with it. Reports may be kept for up to 180 days.</p>
        <p>
          <strong>Deleting your account does not cancel a subscription.</strong> Cancel it first in Google Play → Payments &amp; subscriptions → Subscriptions.
        </p>
        <p>
          Full steps, exactly what is and is not removed, and how to request deletion if you cannot open the app are on the{" "}
          <Link href={routes.deleteAccount}>Delete Account page</Link>.
        </p>
      </>
    ),
  },
  {
    id: "your-choices",
    title: "Your rights and choices",
    content: (
      <>
        <ul>
          <li>Play as a guest without linking any other account.</li>
          <li>Change your nickname in the app’s Settings.</li>
          <li>Block or report another player, or remove a friend.</li>
          <li>Turn off private messages and private calls.</li>
          <li>
            Accept or decline personalised ads in Google’s consent form, and change your mind under Settings → Ad privacy choices, where they are shown. Reset or
            delete your advertising ID.
          </li>
          <li>Decline or withdraw the microphone, camera and notification permissions in your device settings.</li>
          <li>Cancel a subscription in Google Play.</li>
          <li>
            Delete your account and its data, as described on the <Link href={routes.deleteAccount}>Delete Account page</Link>.
          </li>
        </ul>
        <p>
          You can also ask us what information we hold about your account, or ask us to correct or delete it, by emailing <Email />. Depending on where you
          live, including the EEA, the UK, India and some US states, the law may give you additional rights, such as access, correction, deletion, objection,
          portability and the right to complain to a data protection authority. Contact us and we will respond to your request.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children’s privacy",
    content: (
      <p>
        {site.name} is a general-audience game and is not directed at children under 13. We do not knowingly collect personal information from children under
        13. If you believe a child has given us personal information, contact us at <Email /> and we will delete it.
      </p>
    ),
  },
  {
    id: "international",
    title: "International processing",
    content: (
      <p>
        Our service providers may store and process information on servers located outside the country where you live, where data protection laws may differ
        from yours. Where the law requires it, we rely on our providers’ safeguards for these transfers.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy as the game changes. When we do, we will post the new version on this page and update the effective date at the top. If a
        change is significant, we will take reasonable steps to let players know, for example in the app.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>
        Questions about this policy or your information? Email <Email /> or visit the <Link href={routes.contact}>Contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Privacy Policy" effective={site.legalEffectiveDate}>
        <p>What the game knows about you, why, and how to remove it. Written to be read.</p>
      </PageIntro>
      <DocumentBody sections={sections} before={Summary} />
    </>
  );
}
