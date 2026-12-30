"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BatteryCharging, Coins, Flame, FlaskConical, Sun, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Tool = {
  title: string;
  note: string;
  icon: typeof FlaskConical;
  inputs: [string, number][];
  calc: (v: number[]) => [string, number, string][];
};

const tools: Tool[] = [
  {
    title: "Chlor-alkali outputs",
    note: "Theoretical ratios. Power is for the cells at your chosen intensity.",
    icon: FlaskConical,
    inputs: [["Chlorine, tonnes a year", 100000], ["Cell power, kWh per tonne chlorine", 2500]],
    calc: ([c, k]) => [["Caustic soda", c * 1.128, "t"], ["Hydrogen", c * 0.0284, "t"], ["Electricity", c * k / 1e6, "GWh"]],
  },
  {
    title: "Sulphur requirement",
    note: "For a sulphur-burning acid plant.",
    icon: Flame,
    inputs: [["Acid, tonnes a year", 500000], ["Sulphur recovery, %", 99.5]],
    calc: ([a, r]) => [["Sulphur needed", r > 0 ? a * 0.327 / (r / 100) : NaN, "t"]],
  },
  {
    title: "Mine acid demand",
    note: "Net consumption should come from test work on your ore.",
    icon: Zap,
    inputs: [["Ore treated, tonnes a year", 5000000], ["Net acid use, kg per tonne", 10]],
    calc: ([o, u]) => [["Acid a year", o * u / 1000, "t"], ["Acid a month", o * u / 12000, "t"]],
  },
  {
    title: "Lithium carbonate equivalent",
    note: "Compares carbonate and hydroxide monohydrate.",
    icon: BatteryCharging,
    inputs: [["Lithium carbonate, tonnes", 0], ["Lithium hydroxide monohydrate, tonnes", 10000]],
    calc: ([c, h]) => [["Total", c + h * 0.88, "t LCE"]],
  },
  {
    title: "Solar generation",
    note: "Capacity factor varies by site and technology.",
    icon: Sun,
    inputs: [["Plant size, MWp", 50], ["Capacity factor, %", 28]],
    calc: ([m, f]) => [["Energy a year", m * 8760 * f / 100 / 1000, "GWh"], ["Average output", m * f / 100, "MW"]],
  },
  {
    title: "Loan repayment cover",
    note: "Equal annual repayments. Use one currency throughout.",
    icon: Coins,
    inputs: [["Loan amount", 100000000], ["Interest rate, % a year", 10], ["Term, years", 10], ["Cash available for debt service a year", 22000000]],
    calc: ([p, i, n, cash]) => {
      const r = i / 100;
      const pay = n > 0 ? (r ? p * r / (1 - (1 + r) ** -n) : p / n) : NaN;
      return [["Annual repayment", pay, ""], ["Debt service cover", cash / pay, "times"]];
    },
  },
];

function CardTool({ t }: { t: Tool }) {
  const [vals, setVals] = useState(t.inputs.map(([, d]) => String(d)));
  const nums = vals.map(v => (v.trim() === "" || Number(v) < 0 ? NaN : Number(v)));
  const Icon = t.icon;
  return (
    <Card className="hover-lift flex flex-col">
      <CardHeader className="pb-4">
        <div className="icon-tile"><Icon className="size-5" /></div>
        <CardTitle className="mt-4 text-lg">{t.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <div className="space-y-3">
          {t.inputs.map(([label], i) => (
            <label key={label} className="block text-sm font-medium text-ink">
              {label}
              <Input
                className="mt-1.5"
                type="number"
                min="0"
                step="any"
                value={vals[i]}
                onChange={e => setVals(vals.map((v, j) => (j === i ? e.target.value : v)))}
              />
            </label>
          ))}
        </div>
        <dl className="mt-5 space-y-2.5 rounded-xl bg-mist p-4" aria-live="polite">
          {t.calc(nums).map(([name, n, unit], i, arr) => (
            <div key={name} className={`flex items-baseline justify-between gap-4 ${i === arr.length - 1 ? "border-t border-ink/10 pt-2.5 font-semibold" : ""}`}>
              <dt className="text-sm text-muted">{name}</dt>
              <dd className={`font-display ${i === arr.length - 1 ? "text-lg text-teal" : "text-base text-ink"}`}>
                {Number.isFinite(n) ? `${n.toLocaleString("en-ZA", { maximumFractionDigits: 2 })} ${unit}`.trim() : "Check inputs"}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-muted">{t.note}</p>
      </CardContent>
    </Card>
  );
}

export default function Calculators() {
  return (<>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{tools.map(t => <CardTool key={t.title} t={t} />)}</div>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-mist/60 p-5">
      <p className="text-sm text-muted">These are early estimates, not engineering or financial advice.</p>
      <Link href="/contact" className="link-arrow">Ask us about your figures <ArrowUpRight className="size-4" /></Link>
    </div>
  </>);
}
