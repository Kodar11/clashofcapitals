"use client";

import { Bus, Droplets, Gift, IndianRupee, Plane, Ship, TrainFront, Zap } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Phone } from "@/components/phone";
import { BOARD, BOARD_SIZE, GROUP_COLOR, SIDE, cellOf, rupees, type Edge, type Square } from "./board-data";

type Owner = "you" | "rival";
interface Holding {
  owner: Owner;
  /** 0–3 houses; 4 is a hotel. */
  houses: number;
}

const HOTEL = 4;
const START_REWARD = 1500;
const STEP_MS = 150;

/** A game already under way when the visitor arrives. */
const OPENING: Readonly<Record<number, Holding>> = {
  1: { owner: "you", houses: 1 },
  10: { owner: "rival", houses: 0 },
  14: { owner: "rival", houses: 0 },
  25: { owner: "rival", houses: 2 },
};
const RIVAL_POSITION = 21;
const OWNER_COLOR: Record<Owner, string> = { you: "var(--gold)", rival: "var(--rival)" };

const PIPS: Record<number, readonly number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

const ICONS = { train: TrainFront, plane: Plane, boat: Ship, bus: Bus, power: Zap, water: Droplets } as const;

const BAND: Record<Edge, string> = {
  bottom: "inset-x-0 top-0 h-[32%]",
  left: "inset-y-0 right-0 w-[32%] flex-col",
  top: "inset-x-0 bottom-0 h-[32%]",
  right: "inset-y-0 left-0 w-[32%] flex-col",
};

const OWNER_DOT: Record<Edge, string> = {
  bottom: "bottom-[14%] left-1/2 -translate-x-1/2",
  left: "left-[14%] top-1/2 -translate-y-1/2",
  top: "top-[14%] left-1/2 -translate-x-1/2",
  right: "right-[14%] top-1/2 -translate-y-1/2",
};

const tokenSpot = (index: number) => {
  const { row, col } = cellOf(index);
  return { left: `${(col + 0.5) * (100 / SIDE)}%`, top: `${(row + 0.5) * (100 / SIDE)}%` };
};

/** What landing on a square means, in the game's own rules. */
function resolveLanding(square: Square, holding: Holding | undefined): { text: string; holding?: Holding } {
  switch (square.kind) {
    case "city":
      if (!holding) return { text: `You bought ${square.name} for ${rupees(square.price)}.`, holding: { owner: "you", houses: 0 } };
      if (holding.owner === "rival") return { text: `${square.name} is Riya’s. You pay ${rupees(square.rent)} rent.` };
      if (holding.houses < 3) return { text: `You built a house on ${square.name}. Rent just went up.`, holding: { owner: "you", houses: holding.houses + 1 } };
      if (holding.houses === 3) return { text: `Hotel on ${square.name}. Good luck, everyone else.`, holding: { owner: "you", houses: HOTEL } };
      return { text: `Home turf: your hotel on ${square.name}.` };
    case "transport":
    case "utility":
      return { text: `${square.name}. You can own these too.` };
    case "chance":
      return { text: "Chance! Your dice total picks the card." };
    case "chest":
      return { text: "Community Chest! Your dice total picks the card." };
    case "tax":
      return { text: square.name === "Income Tax" ? "Income Tax. Ouch." : "Wealth Tax. Your hotels cost you." };
    case "corner":
      if (square.name === "Jail") return { text: "Jail. Pay the fine or sit out a turn." };
      if (square.name === "Club") return { text: "Club. You treat everyone." };
      if (square.name === "Rest House") return { text: "Rest House. Collect from everyone, then rest a turn." };
      return { text: "Right on Start." };
  }
}

function Die({ value, rollId, spin }: { value: number; rollId: number; spin: number }) {
  return (
    <span
      aria-hidden
      style={{ ["--spin" as string]: `${spin}deg` }}
      className={`grid size-10 grid-cols-3 grid-rows-3 gap-[2px] rounded-[10px] bg-white p-[7px] shadow-[0_3px_0_rgb(0_0_0/0.18),0_6px_14px_-4px_rgb(0_0_0/0.3)] ring-1 ring-black/5 ${
        rollId ? "die-rolling" : ""
      }`}
    >
      {Array.from({ length: 9 }, (_, pip) => (
        <span key={pip} className={`rounded-full ${PIPS[value]?.includes(pip) ? "bg-[#0b1411]" : ""}`} />
      ))}
    </span>
  );
}

function SquareFace({ square, edge, holding }: { square: Square; edge: Edge; holding?: Holding }) {
  if (square.kind === "corner") {
    return <span className="text-[0.4rem] leading-none font-extrabold tracking-wide text-[#0b1411]/70 uppercase">{square.name.split(" ")[0]}</span>;
  }
  if (square.kind === "city") {
    return (
      <>
        <span className={`absolute flex items-center justify-center gap-[1.5px] ${BAND[edge]}`} style={{ background: GROUP_COLOR[square.group] }}>
          {holding && holding.houses === HOTEL ? <span className="size-[46%] rounded-[1.5px] bg-[#c2410c] ring-1 ring-white" /> : null}
          {holding && holding.houses < HOTEL
            ? Array.from({ length: holding.houses }, (_, house) => <span key={house} className="size-[22%] rounded-[1px] bg-white" />)
            : null}
        </span>
        {holding ? <span className={`absolute size-[24%] rounded-full ring-1 ring-black/25 ${OWNER_DOT[edge]}`} style={{ background: OWNER_COLOR[holding.owner] }} /> : null}
      </>
    );
  }
  if (square.kind === "chance") return <span className="font-display text-[0.7rem] font-extrabold text-[#c2410c]">?</span>;
  if (square.kind === "chest") return <Gift aria-hidden className="size-[55%] text-[#a1700a]" />;
  if (square.kind === "tax") return <IndianRupee aria-hidden className="size-[50%] text-[#0b1411]/55" />;
  const Icon = ICONS[square.icon];
  return <Icon aria-hidden className="size-[52%] text-[#0b1411]/55" />;
}

/**
 * The hero phone: a playable illustration of one turn on the real Indian board.
 * Roll, watch the token walk, and see what the square does. It is not a screenshot of the app.
 */
export function HeroBoard() {
  const [position, setPosition] = useState(0);
  const [dice, setDice] = useState<[number, number]>([4, 3]);
  const [rollId, setRollId] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [landed, setLanded] = useState<number | null>(null);
  const [holdings, setHoldings] = useState(OPENING);
  const [message, setMessage] = useState("Your turn. Tap Roll.");

  const live = useRef({ position: 0, holdings: OPENING, busy: false, timers: [] as number[] });

  const roll = useCallback((first: number, second: number) => {
    const state = live.current;
    if (state.busy) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    state.busy = true;
    setRolling(true);
    setLanded(null);
    setDice([first, second]);
    setRollId((id) => id + 1);

    const steps = first + second;
    const from = state.position;
    const target = (from + steps) % BOARD_SIZE;
    const later = (run: () => void, ms: number) => state.timers.push(window.setTimeout(run, ms));

    const land = () => {
      const outcome = resolveLanding(BOARD[target]!, state.holdings[target]);
      if (outcome.holding) {
        state.holdings = { ...state.holdings, [target]: outcome.holding };
        setHoldings(state.holdings);
      }
      const passedStart = from + steps >= BOARD_SIZE && target !== 0;
      setMessage(`${passedStart ? `Passed Start, +${rupees(START_REWARD)}. ` : ""}${outcome.text}`);
      setLanded(target);
      setRolling(false);
      state.busy = false;
    };

    const moveTo = (index: number) => {
      state.position = index;
      setPosition(index);
    };

    if (reduce) {
      moveTo(target);
      land();
      return;
    }
    for (let step = 1; step <= steps; step += 1) later(() => moveTo((from + step) % BOARD_SIZE), 560 + step * STEP_MS);
    later(land, 560 + steps * STEP_MS + 200);
  }, []);

  // One opening roll so the board is alive on arrival (skipped for reduced motion).
  useEffect(() => {
    const state = live.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const opening = reduce ? 0 : window.setTimeout(() => roll(4, 4), 1100);
    return () => {
      window.clearTimeout(opening);
      state.timers.forEach((timer) => window.clearTimeout(timer));
      state.timers = [];
      state.busy = false;
    };
  }, [roll]);

  const rollRandom = () => roll(1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6));

  return (
    <figure className="mx-auto w-[min(19rem,82vw)] sm:w-[20rem]">
      <Phone aspect="aspect-[9/16.5]">
        <div className="flex size-full flex-col bg-felt px-2.5 pt-9 pb-3 text-white">
          {/* Players */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-gold ring-2 ring-white/80" />
              <span className="text-[0.7rem] font-semibold">You</span>
            </div>
            <span className="rounded-full bg-white/12 px-2 py-0.5 text-[0.625rem] font-semibold tracking-wide uppercase">Your turn</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[0.7rem] font-semibold">Riya</span>
              <span className="size-3 rounded-full bg-rival ring-2 ring-white/80" />
            </div>
          </div>

          {/* Board */}
          <div className="relative mt-3 aspect-square w-full rounded-[0.6rem] bg-board-edge p-[1.5%] shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)]">
            <div className="relative grid size-full grid-cols-10 grid-rows-10 gap-px overflow-hidden rounded-[0.4rem] bg-[#d9cfae]">
              {BOARD.map((square, index) => {
                const { row, col, edge } = cellOf(index);
                return (
                  <div
                    key={index}
                    className={`relative flex items-center justify-center ${square.kind === "corner" ? "bg-[#efe6cc]" : "bg-board"} ${landed === index ? "landed z-10" : ""}`}
                    style={{ gridRow: row + 1, gridColumn: col + 1 }}
                  >
                    <SquareFace square={square} edge={edge} holding={holdings[index]} />
                  </div>
                );
              })}

              <div className="relative col-[2/10] row-[2/10] flex flex-col items-center justify-center gap-3 bg-felt">
                <span aria-hidden className="pointer-events-none absolute inset-[6%] rounded-md border border-gold/40" />
                <p className="font-display text-[1.05rem] leading-none font-extrabold tracking-tight text-gold">Clash of Capitals</p>
                <div className="flex gap-2.5">
                  <Die key={`a${rollId}`} value={dice[0]} rollId={rollId} spin={220} />
                  <Die key={`b${rollId}`} value={dice[1]} rollId={rollId} spin={-260} />
                </div>
              </div>

              <span
                aria-hidden
                className="absolute z-20 size-[5%] -translate-x-[80%] -translate-y-[20%] rounded-full border-2 border-white bg-rival shadow-[0_2px_3px_rgb(0_0_0/0.35)]"
                style={tokenSpot(RIVAL_POSITION)}
              />
              <span
                aria-hidden
                className="token absolute z-30 size-[6%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-gold shadow-[0_2px_4px_rgb(0_0_0/0.4)]"
                style={tokenSpot(position)}
              />
            </div>
          </div>

          <div aria-hidden className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[0.6875rem] font-semibold">
            {["Trade", "Build", "My cities"].map((label) => (
              <span key={label} className="rounded-lg bg-white/10 py-1.5">
                {label}
              </span>
            ))}
          </div>

          {/* Turn log + roll */}
          <div className="mt-auto flex flex-col gap-2.5">
            <p aria-live="polite" className="min-h-[2.6rem] rounded-xl bg-black/20 px-3 py-2 text-[0.75rem] leading-snug font-medium text-white/95">
              {message}
            </p>
            <button
              type="button"
              onClick={rollRandom}
              disabled={rolling}
              className="min-h-12 w-full rounded-full bg-gold text-[0.95rem] font-bold text-[#0b1411] shadow-[0_3px_0_#b8890a] transition-[transform,opacity] active:translate-y-[2px] active:shadow-[0_1px_0_#b8890a] disabled:opacity-70"
            >
              {rolling ? "Rolling…" : "Roll the dice"}
            </button>
          </div>
        </div>
      </Phone>
      <figcaption className="mt-4 text-center text-xs text-muted">Try it: a playable illustration of the board. You’re gold.</figcaption>
    </figure>
  );
}
