/**
 * Central site configuration: brand, contact, store links, prices and navigation.
 * Everything that changes at launch lives here or in the environment (.env.example).
 */

const PLAY_STORE_PREFIX = "https://play.google.com/store/apps/details";

/** The official Google Play listing. NEXT_PUBLIC_PLAY_STORE_URL can replace it, for example to add campaign tracking. */
function resolvePlayStoreUrl(): string {
  const value = process.env.NEXT_PUBLIC_PLAY_STORE_URL?.trim();
  return value && value.startsWith(PLAY_STORE_PREFIX) ? value : `${PLAY_STORE_PREFIX}?id=com.clashofcapitals.app`;
}

/**
 * The production origin, used for canonical URLs, Open Graph, robots and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL before launch. On Vercel it falls back to the production domain.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Only the production deployment is indexed: never a preview, and never a build with no domain set. */
function resolveIndexable(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv) return vercelEnv === "production";
  return Boolean(process.env.NEXT_PUBLIC_SITE_URL);
}

export const site = {
  name: "Clash of Capitals",
  title: "Clash of Capitals — Build an empire before dinner gets cold.",
  description:
    "A property-trading board game set in Indian cities, for 2–8 friends on their phones. Roll, buy cities, trade, win auctions and finish richer than your friends. Free to play.",
  shortDescription: "The property-trading board game for friend groups, set in Indian cities. 2–8 players, on your phones.",
  supportEmail: "tanmaychavan13@gmail.com",
  url: resolveSiteUrl(),
  indexable: resolveIndexable(),
  playStoreUrl: resolvePlayStoreUrl(),
  androidPackage: "com.clashofcapitals.app",
  copyrightYear: 2026,
  /**
   * Shown at the top of Privacy, Terms and Delete Account. Must be the same day as the app's CURRENT_TERMS_VERSION
   * (src/constants/legal.ts) and public.current_terms_version() on its server: 2026-12-20.
   */
  legalEffectiveDate: "20 December 2026",
} as const;

export function mailto(subject?: string, body?: string): string {
  const params = [subject ? `subject=${encodeURIComponent(subject)}` : null, body ? `body=${encodeURIComponent(body)}` : null].filter(Boolean);
  return `mailto:${site.supportEmail}${params.length ? `?${params.join("&")}` : ""}`;
}

/** Where players manage (and cancel) a subscription. Add the App Store's page when the iPhone version launches. */
export const subscriptionLinks = {
  googlePlay: "https://play.google.com/store/account/subscriptions",
} as const;

/** Clash of Capitals Pro. One Pro, three ways to pay. Yearly is shown first. */
export const proPlans = [
  { id: "yearly", name: "Yearly", inr: "₹499", usd: "$14.99", per: "/ year", note: "7-day free trial", badge: "Best value · Save 58%" },
  { id: "monthly", name: "Monthly", inr: "₹99", usd: "$2.99", per: "/ month", note: "Cancel any time", badge: null },
  { id: "lifetime", name: "Lifetime", inr: "₹1,499", usd: "$39.99", per: "once", note: "One-time payment", badge: null },
] as const;

export const routes = {
  home: "/",
  howItWorks: "/#how-it-works",
  howToPlay: "/how-to-play",
  modes: "/#modes",
  pricing: "/#pricing",
  faq: "/#faq",
  download: "/#download",
  about: "/about",
  privacy: "/privacy",
  terms: "/terms",
  deleteAccount: "/delete-account",
  communityGuidelines: "/community-guidelines",
  contact: "/contact",
} as const;

export const headerNav = [
  { label: "How to play", href: routes.howToPlay },
  { label: "Modes", href: routes.modes },
  { label: "Pricing", href: routes.pricing },
  { label: "FAQ", href: routes.faq },
] as const;

export const footerNav = [
  { label: "How to play", href: routes.howToPlay },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
  { label: "Community Guidelines", href: routes.communityGuidelines },
  { label: "Privacy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
  { label: "Delete Account", href: routes.deleteAccount },
] as const;

/** Pages listed in the sitemap. */
export const sitemapPaths = ["/", "/how-to-play", "/about", "/contact", "/community-guidelines", "/privacy", "/terms", "/delete-account"] as const;
