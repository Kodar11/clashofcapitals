import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** The 1200 × 630 share card: what WhatsApp, X and others show when the link is shared. */
export const alt = "Clash of Capitals: Build an empire before dinner gets cold. A property-trading board game for 2–8 players.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The heading font (Bricolage Grotesque, SIL Open Font License), bundled so the image renders at build time. */
const font = (weight: 600 | 800) => readFileSync(join(process.cwd(), "assets", "fonts", `BricolageGrotesque-${weight}-latin.woff`));

const GROUPS = ["#3b6fb0", "#3f9a5b", "#d4618a", "#7d5cc4"];
const PIPS: Record<number, number[]> = { 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8] };

function Die({ value, rotate }: { value: number; rotate: number }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        width: 96,
        height: 96,
        padding: 14,
        borderRadius: 22,
        background: "#ffffff",
        transform: `rotate(${rotate}deg)`,
        boxShadow: "0 6px 0 rgba(0,0,0,0.18)",
      }}
    >
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ display: "flex", width: 22.6, height: 22.6, padding: 3 }}>
          <div style={{ display: "flex", width: "100%", height: "100%", borderRadius: 999, background: PIPS[value]!.includes(i) ? "#0b1411" : "transparent" }} />
        </div>
      ))}
    </div>
  );
}

function Board() {
  const n = 9;
  const cell = 44;
  const cells: { x: number; y: number; color: string | null }[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const edge = i === 0 || j === 0 || i === n - 1 || j === n - 1;
      if (!edge) continue;
      const corner = (i === 0 || i === n - 1) && (j === 0 || j === n - 1);
      cells.push({ x: j * cell, y: i * cell, color: corner || (i + j) % 3 === 0 ? null : GROUPS[(i * 7 + j * 3) % 4]! });
    }
  }
  const side = n * cell;
  return (
    <div style={{ display: "flex", position: "relative", width: side + 16, height: side + 16, padding: 8, borderRadius: 24, background: "#e6d6a8", transform: "rotate(-6deg)", boxShadow: "0 40px 80px -30px rgba(11,20,17,0.45)" }}>
      <div style={{ display: "flex", position: "relative", width: side, height: side, borderRadius: 16, background: "#0b5a3f", overflow: "hidden" }}>
        {cells.map((c, k) => (
          <div key={k} style={{ display: "flex", position: "absolute", left: c.x + 1, top: c.y + 1, width: cell - 2, height: cell - 2, background: "#fbf6e9", borderRadius: 3 }}>
            {c.color ? <div style={{ display: "flex", width: "100%", height: 12, background: c.color }} /> : null}
          </div>
        ))}
        <div style={{ display: "flex", position: "absolute", left: cell, top: cell, width: side - 2 * cell, height: side - 2 * cell, alignItems: "center", justifyContent: "center", gap: 22 }}>
          <Die value={4} rotate={-12} />
          <Die value={5} rotate={10} />
        </div>
        <div style={{ display: "flex", position: "absolute", left: cell * 6 + 9, top: cell * 8 + 9, width: 26, height: 26, borderRadius: 999, background: "#f2b705", border: "4px solid #fff" }} />
        <div style={{ display: "flex", position: "absolute", left: 9, top: cell * 3 + 9, width: 26, height: 26, borderRadius: 999, background: "#ef5b63", border: "4px solid #fff" }} />
      </div>
    </div>
  );
}

export default function OpengraphImage() {
  const icon = readFileSync(join(process.cwd(), "public", "favicon.png"));
  const heavy = font(800);
  const bold = font(600);
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;
  const fonts = [
    { name: "Bricolage", data: heavy, weight: 800 as const, style: "normal" as const },
    { name: "Bricolage", data: bold, weight: 600 as const, style: "normal" as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "radial-gradient(70% 90% at 85% 30%, #d5f0e3 0%, #ffffff 70%)",
          fontFamily: "Bricolage",
          color: "#0b1411",
          padding: "64px 0 64px 72px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconSrc} width={64} height={64} style={{ borderRadius: 16 }} alt="" />
            <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>Clash of Capitals</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 0.98, letterSpacing: -3.5 }}>Build an empire</div>
            <div style={{ display: "flex", fontSize: 58, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2.2, color: "#087a52" }}>before dinner gets cold.</div>
            <div style={{ display: "flex", marginTop: 26, fontSize: 30, fontWeight: 600, color: "#56625d", lineHeight: 1.3 }}>
              The property-trading board game set in Indian cities. 2–8 players, on your phones.
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {["Free to play", "Play with friends", "No sign-up"].map((label) => (
              <div key={label} style={{ display: "flex", padding: "10px 20px", borderRadius: 999, background: "#087a52", color: "#fff", fontSize: 24, fontWeight: 600 }}>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", marginRight: -60 }}>
          <Board />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
