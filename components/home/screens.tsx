import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { Phone } from "@/components/phone";
import { GROUP_COLOR, type Group } from "./board-data";

/**
 * A feature screenshot in a phone frame. Drop the real app screenshot at /public/screens/<file>
 * (portrait, about 1080 × 2340) and it is used automatically on the next build, served as
 * AVIF/WebP and lazy-loaded. Until then, a drawn illustration of the screen stands in.
 */
export function Screenshot({ file, alt, children }: { file: string; alt: string; children: ReactNode }) {
  const real = existsSync(join(process.cwd(), "public", "screens", file));
  return (
    <figure className="mx-auto w-[min(17rem,74vw)] sm:w-[18rem]">
      <Phone>
        {real ? (
          <Image src={`/screens/${file}`} alt={alt} fill sizes="(min-width: 640px) 18rem, 74vw" loading="lazy" className="object-cover object-top" />
        ) : (
          <div role="img" aria-label={`Illustration: ${alt}`} className="size-full">
            {children}
          </div>
        )}
      </Phone>
      {real ? null : <figcaption className="mt-3 text-center text-xs text-muted">Illustration</figcaption>}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Drawn stand-ins for each screen                                             */
/* -------------------------------------------------------------------------- */

function Screen({ title, children, tone = "light" }: { title: string; children: ReactNode; tone?: "light" | "felt" }) {
  const felt = tone === "felt";
  return (
    <div aria-hidden className={`flex size-full flex-col px-3.5 pt-10 pb-4 ${felt ? "bg-felt text-white" : "bg-soft text-ink"}`}>
      <p className={`text-[0.7rem] font-semibold tracking-wide uppercase ${felt ? "text-white/70" : "text-muted"}`}>{title}</p>
      <div className="mt-3 flex flex-1 flex-col gap-2.5">{children}</div>
    </div>
  );
}

function Deed({ name, group, price }: { name: string; group: Group; price: string }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white text-[#0b1411] shadow-sm ring-1 ring-black/5">
      <div className="px-3 py-2 text-center text-[0.7rem] font-bold tracking-wide text-white uppercase" style={{ background: GROUP_COLOR[group] }}>
        {name}
      </div>
      <div className="px-3 py-2 text-center text-[0.75rem] text-[#56625d]">{price}</div>
    </div>
  );
}

const card = "rounded-xl bg-surface p-3 shadow-sm ring-1 ring-line";

export function AuctionScreen() {
  return (
    <Screen title="Auction" tone="felt">
      <Deed name="Delhi" group="pink" price="Listed at ₹6,000" />
      <div className="rounded-xl bg-black/20 p-3">
        <p className="text-[0.7rem] text-white/70">Top bid</p>
        <p className="font-display text-3xl font-extrabold tracking-tight text-gold">₹5,400</p>
        <p className="text-[0.75rem] text-white/85">Kabir</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
          <div className="countdown h-full w-full rounded-full bg-gold" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5 text-[0.75rem]">
        {[
          ["Kabir", "₹5,400"],
          ["You", "₹5,300"],
          ["Riya", "₹5,000"],
        ].map(([who, bid]) => (
          <div key={who} className="flex justify-between rounded-lg bg-white/8 px-3 py-1.5">
            <span>{who}</span>
            <span className="font-semibold">{bid}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto grid grid-cols-3 gap-1.5 text-center text-[0.8rem] font-bold">
        <span className="rounded-full bg-gold py-2.5 text-[#0b1411]">+100</span>
        <span className="rounded-full bg-gold py-2.5 text-[#0b1411]">+500</span>
        <span className="rounded-full bg-white/15 py-2.5">Pass</span>
      </div>
    </Screen>
  );
}

export function TradeScreen() {
  return (
    <Screen title="Rent due">
      <div className={card}>
        <p className="text-[0.75rem] text-muted">You landed on Riya’s</p>
        <p className="font-display text-xl font-extrabold tracking-tight">Mumbai</p>
        <p className="mt-1 text-[0.8rem]">
          Rent <span className="font-bold">₹1,200</span>
        </p>
      </div>
      <div className="rounded-xl bg-accent-soft p-3 text-[0.8rem] font-semibold text-accent-text">“I don’t have the money. Take my property.”</div>
      <p className="text-[0.7rem] font-semibold tracking-wide text-muted uppercase">You offer</p>
      <div className="grid grid-cols-2 gap-2">
        <Deed name="Jaipur" group="green" price="₹3,000" />
        <Deed name="Indore" group="green" price="₹1,500" />
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2 text-center text-[0.8rem] font-bold">
        <span className="rounded-full bg-surface py-2.5 ring-1 ring-line">Counter</span>
        <span className="rounded-full bg-accent py-2.5 text-on-accent">Send offer</span>
      </div>
    </Screen>
  );
}

export function CapitalScreen() {
  // One year's change from the printed prices, in the app's own steps: ±10% or ±20%, rounded to ₹100.
  const rows: [string, Group, string, boolean][] = [
    ["Mumbai", "blue", "₹9,400", true],
    ["Delhi", "pink", "₹5,400", false],
    ["Bangalore", "purple", "₹4,800", true],
    ["Jaipur", "green", "₹2,700", false],
  ];
  return (
    <Screen title="New financial year">
      <div className={card}>
        <p className="text-[0.7rem] font-semibold text-muted">Market prices</p>
        <ul className="mt-2 flex flex-col gap-1.5 text-[0.8rem]">
          {rows.map(([name, group, price, up]) => (
            <li key={name} className="flex items-center gap-2">
              <span className="h-3 w-1.5 rounded-full" style={{ background: GROUP_COLOR[group] }} />
              <span className="flex-1">{name}</span>
              <span className="font-semibold tabular-nums">{price}</span>
              <span className={`w-4 text-center font-bold ${up ? "text-accent-text" : "text-rival"}`}>{up ? "▲" : "▼"}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={card}>
        <p className="text-[0.7rem] font-semibold text-muted">Bank loan</p>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="font-display text-lg font-extrabold">Credit score</span>
          <span className="text-[0.8rem] font-bold text-accent-text">Good</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-surface-2">
          <div className="h-full w-[72%] rounded-full bg-accent" />
        </div>
      </div>
      <div className="flex gap-2 text-[0.7rem] font-semibold">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-accent-text">Insured</span>
        <span className="rounded-full bg-surface-2 px-2.5 py-1 text-muted">Secret objective</span>
      </div>
    </Screen>
  );
}

export function HouseRulesScreen() {
  // "Family favourites" in the app: exactly these three rules on.
  const rules: [string, boolean][] = [
    ["Club jackpot", true],
    ["Double on Start", true],
    ["No rent from Jail", true],
    ["Doubles roll again", false],
    ["Pay and go", false],
    ["Build evenly", false],
    ["No auctions", false],
    ["First lap, no buying", false],
  ];
  return (
    <Screen title="House rules">
      <div className="grid grid-cols-2 gap-1.5">
        {["As printed", "Family favourites", "Fast & lucky", "Old school"].map((label) => (
          <span
            key={label}
            className={`rounded-full py-1.5 text-center text-[0.65rem] font-semibold ${label === "Family favourites" ? "bg-accent text-on-accent" : "bg-surface ring-1 ring-line"}`}
          >
            {label}
          </span>
        ))}
      </div>
      <ul className="flex flex-col divide-y divide-line rounded-xl bg-surface shadow-sm ring-1 ring-line">
        {rules.map(([name, on]) => (
          <li key={name} className="flex items-center gap-3 px-3 py-2">
            <span className="flex-1 text-[0.75rem] font-semibold">{name}</span>
            <span className={`flex h-5 w-9 items-center rounded-full p-0.5 ${on ? "justify-end bg-accent" : "bg-line-strong"}`}>
              <span className="size-4 rounded-full bg-white shadow-sm" />
            </span>
          </li>
        ))}
      </ul>
    </Screen>
  );
}

export function OverDaysScreen() {
  return (
    <Screen title="Play over days">
      <div className={card}>
        <p className="text-[0.7rem] font-semibold text-muted">Time for each turn</p>
        <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-surface-2 p-1 text-center text-[0.72rem] font-semibold">
          {["12 h", "24 h", "48 h"].map((label) => (
            <span key={label} className={`rounded-full py-1.5 ${label === "24 h" ? "bg-accent text-on-accent" : "text-muted"}`}>
              {label}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-1 text-[0.7rem] font-semibold tracking-wide text-muted uppercase">My games</p>
      <div className="rounded-xl bg-accent-soft p-3 ring-1 ring-accent">
        <p className="text-[0.8rem] font-semibold">Game 482913</p>
        <p className="text-[0.72rem] font-medium text-accent-text">Your turn · 23 h left</p>
      </div>
      <div className={`${card} flex items-center justify-between gap-2`}>
        <div>
          <p className="text-[0.8rem] font-semibold">Game 305771</p>
          <p className="text-[0.72rem] text-muted">Riya’s turn · 9 h left</p>
        </div>
        <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[0.7rem] font-semibold">Remind</span>
      </div>
      <span className="mt-auto rounded-full bg-accent py-2.5 text-center text-[0.8rem] font-bold text-on-accent">Take your turn</span>
    </Screen>
  );
}
