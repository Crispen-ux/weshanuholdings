"use client";
import { useState } from "react";
import Link from "next/link";

type Tool = { title: string; note: string; inputs: [string, number][]; calc: (v: number[]) => [string, number, string][] };
const tools: Tool[] = [
  { title: "Chlor-alkali outputs", note: "Theoretical ratios. Power is for the cells at your chosen intensity.", inputs: [["Chlorine, tonnes a year", 100000], ["Cell power, kWh per tonne chlorine", 2500]],
    calc: ([c, k]) => [["Caustic soda", c * 1.128, "t"], ["Hydrogen", c * 0.0284, "t"], ["Electricity", c * k / 1e6, "GWh"]] },
  { title: "Sulphur requirement", note: "For a sulphur-burning acid plant.", inputs: [["Acid, tonnes a year", 500000], ["Sulphur recovery, %", 99.5]],
    calc: ([a, r]) => [["Sulphur needed", r > 0 ? a * 0.327 / (r / 100) : NaN, "t"]] },
  { title: "Mine acid demand", note: "Net consumption should come from test work on your ore.", inputs: [["Ore treated, tonnes a year", 5000000], ["Net acid use, kg per tonne", 10]],
    calc: ([o, u]) => [["Acid a year", o * u / 1000, "t"], ["Acid a month", o * u / 12000, "t"]] },
  { title: "Lithium carbonate equivalent", note: "Compares carbonate and hydroxide monohydrate.", inputs: [["Lithium carbonate, tonnes", 0], ["Lithium hydroxide monohydrate, tonnes", 10000]],
    calc: ([c, h]) => [["Total", c + h * 0.88, "t LCE"]] },
  { title: "Solar generation", note: "Capacity factor varies by site and technology.", inputs: [["Plant size, MWp", 50], ["Capacity factor, %", 28]],
    calc: ([m, f]) => [["Energy a year", m * 8760 * f / 100 / 1000, "GWh"], ["Average output", m * f / 100, "MW"]] },
  { title: "Loan repayment cover", note: "Equal annual repayments. Use one currency throughout.", inputs: [["Loan amount", 100000000], ["Interest rate, % a year", 10], ["Term, years", 10], ["Cash available for debt service a year", 22000000]],
    calc: ([p, i, n, cash]) => { const r = i / 100; const pay = n > 0 ? (r ? p * r / (1 - (1 + r) ** -n) : p / n) : NaN; return [["Annual repayment", pay, ""], ["Debt service cover", cash / pay, "times"]]; } },
];

function Card({ t }: { t: Tool }) {
  const [vals, setVals] = useState(t.inputs.map(([, d]) => String(d)));
  const nums = vals.map(v => (v.trim() === "" || Number(v) < 0 ? NaN : Number(v)));
  return (
    <section className="rounded-lg border border-ink/15 p-6">
      <h2 className="text-xl font-semibold">{t.title}</h2>
      {t.inputs.map(([label], i) => (
        <label key={label} className="mt-3 block text-base">{label}
          <input className="field mt-1" type="number" min="0" step="any" value={vals[i]} onChange={e => setVals(vals.map((v, j) => (j === i ? e.target.value : v)))} />
        </label>))}
      <dl className="mt-4 rounded-md bg-mist p-4" aria-live="polite">
        {t.calc(nums).map(([name, n, unit]) => (
          <div key={name} className="flex justify-between gap-4"><dt>{name}</dt><dd className="font-semibold">{Number.isFinite(n) ? `${n.toLocaleString("en-ZA", { maximumFractionDigits: 2 })} ${unit}` : "Check inputs"}</dd></div>))}
      </dl>
      <p className="mt-3 text-sm">{t.note}</p>
    </section>
  );
}
export default function Calculators() {
  return (<>
    <div className="grid gap-6 md:grid-cols-2">{tools.map(t => <Card key={t.title} t={t} />)}</div>
    <p className="mt-6 text-base">These are early estimates, not engineering or financial advice. <Link className="underline" href="/contact">Ask us about your figures</Link>.</p>
  </>);
}
