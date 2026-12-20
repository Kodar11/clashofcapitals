# Clash of Capitals — website

The official website for **Clash of Capitals**, a multiplayer property-trading board game.
Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide. No animation library: motion is CSS plus one tiny observer (`components/scroll-effects.tsx`).

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Marketing homepage |
| `/how-to-play` | The 5 rules to know, a glossary, Classic vs Capital, and every rule in one line |
| `/about` | About the game |
| `/community-guidelines` | The app's Community Guidelines, word for word |
| `/privacy` | Privacy policy (linked from the Play listing and the app) |
| `/terms` | Terms & conditions |
| `/delete-account` | Account deletion instructions and email request route |
| `/contact` | Support |
| `/robots.txt`, `/sitemap.xml` | Generated from `app/robots.ts` and `app/sitemap.ts` |
| `/opengraph-image` | 1200×630 share card, generated at build from `app/opengraph-image.tsx` |
| `/app-ads.txt` | AdMob authorised sellers (`public/app-ads.txt`, served as text/plain) |
| `/join/<code>` | Invite link page (`public/join.html`, rewritten in `next.config.ts`) |
| `/.well-known/assetlinks.json`, `/.well-known/apple-app-site-association` | App Links / Universal Links (served as application/json) |

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```

## Configuration

Everything that changes at launch is in [`lib/site.ts`](lib/site.ts) or the environment
(see [`.env.example`](.env.example)).

| Setting | Where | Notes |
| --- | --- | --- |
| Production domain | `NEXT_PUBLIC_SITE_URL` | Canonical URLs, Open Graph, robots, sitemap. On Vercel it falls back to the project's production domain. |
| Google Play listing | `NEXT_PUBLIC_PLAY_STORE_URL` | Optional. The listing for `com.clashofcapitals.app` is the default, set in `lib/site.ts`. A replacement must start with `https://play.google.com/store/apps/details`. `public/join.html` has its own copy of the link. |
| Support email, brand name | `lib/site.ts` | Used by every page. |
| Legal effective date | `lib/site.ts` → `legalEffectiveDate` | Update whenever a policy changes. Must be the same day as the app's `CURRENT_TERMS_VERSION` (`src/constants/legal.ts`) and its server migration. Now 20 December 2026. |

Search engines are told not to index the site unless it is a Vercel **production** deployment
or `NEXT_PUBLIC_SITE_URL` is set, so previews stay out of search results.

## Placeholders to fill before launch

| What | Where |
| --- | --- |
| Play signing + upload key SHA-256 | `public/.well-known/assetlinks.json` |
| Apple Team ID | `public/.well-known/apple-app-site-association` |
| App screenshots | `public/screens/` (see the README there) |

## Structure

```
app/                 Routes, metadata, robots, sitemap, global styles (design tokens)
components/          Shared UI: header, footer, buttons, page layouts, motion helpers
components/home/     Homepage visuals: the playable hero board and the feature screens
lib/site.ts          Brand, contact, URLs and navigation
lib/rules.ts         The rules, glossary and amounts on /how-to-play
public/              Brand assets, app-ads.txt, join.html, .well-known/, screens/
assets/fonts/        Heading font used to render the share image
```

Design tokens (colours, radii, shadows, motion, widths) are CSS variables at the top of
`app/globals.css`, mapped to Tailwind names in the `@theme` block below them.

## Keeping the site truthful

The rules, prices and board on the homepage, and every statement in the privacy policy and on the
delete-account page, were written from the mobile app's source. When the app changes its data
practices, account flow, game modes or voice chat, update the matching page here.

- **Rules and amounts:** `lib/rules.ts`, `components/mode-table.tsx`, `app/page.tsx` ← the app's `src/engine/`.
- **Community Guidelines:** `app/community-guidelines/page.tsx` ← `guidelines` in the app's `src/i18n/locales/en/app.ts`. Keep the text identical.
- **Pricing and ads:** `proPlans` in `lib/site.ts`, `app/page.tsx`, Terms and Privacy ← `src/features/pro/proConfig.ts` and `src/features/ads/adPolicy.ts`.
- **Retention periods:** Privacy and Delete Account ← the clean-up jobs in the app's `supabase/migrations/`.
- **Never move** `/privacy`, `/terms`, `/delete-account` or `/contact`: the app opens them.

Release order when the terms change: publish this website, run the app's `npm run deploy:db` (it asks every
player to accept the new terms), then release the app.

The site describes Google Play only. When the iPhone version launches, add the App Store to `subscriptionLinks`,
the homepage, Terms, Privacy (Apple, tracking prompt) and Delete Account.
