import { Check, X } from "lucide-react";

/** Classic against Capital, from the app's rules. Shown on the homepage and on How to play. */
const COMPARE: readonly { label: string; classic: string | boolean; capital: string | boolean }[] = [
  { label: "Roll, buy, build, trade", classic: true, capital: true },
  { label: "Auctions for unsold cities", classic: true, capital: true },
  { label: "Auction a city you own", classic: false, capital: true },
  { label: "Property prices", classic: "Fixed", capital: "Change every financial year" },
  { label: "Bank loans", classic: "One simple loan. 10% interest each time you pass Start", capital: "Several types. A good credit score makes them cheaper" },
  { label: "Crises and insurance", classic: false, capital: true },
  { label: "Secret objectives", classic: false, capital: "Optional" },
  { label: "Best for", classic: "First games, quick nights", capital: "Groups who want more strategy" },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Check role="img" aria-label="Yes" className="mx-auto size-5 text-accent-text" strokeWidth={2.5} />;
  if (value === false) return <X role="img" aria-label="No" className="mx-auto size-5 text-muted/60" />;
  return <span>{value}</span>;
}

export function ModeTable() {
  return (
    <div data-reveal className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line bg-surface">
      <table className="w-full table-fixed text-left text-[0.9375rem]">
        <caption className="sr-only">Classic Mode compared with Capital Mode</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="w-[34%] p-3 font-medium text-muted sm:w-[38%] sm:p-5">
              <span className="sr-only">Feature</span>
            </th>
            <th scope="col" className="p-3 text-center sm:p-5">
              <span className="block font-display text-xl font-bold text-ink">Classic</span>
              <span className="block text-sm font-normal text-muted">The familiar game</span>
            </th>
            <th scope="col" className="bg-accent-soft p-3 text-center sm:p-5">
              <span className="block font-display text-xl font-bold text-accent-text">Capital</span>
              <span className="block text-sm font-normal text-muted">A living economy</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((row) => (
            <tr key={row.label} className="border-b border-line last:border-b-0">
              <th scope="row" className="p-3 font-medium text-ink sm:p-5">
                {row.label}
              </th>
              <td className="p-3 text-center text-muted sm:p-5">
                <Cell value={row.classic} />
              </td>
              <td className="bg-accent-soft/60 p-3 text-center text-ink sm:p-5">
                <Cell value={row.capital} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
