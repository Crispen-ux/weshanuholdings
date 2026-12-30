import Link from "next/link";
import { ArrowUpRight, Compass, Factory, Handshake, Leaf, Pickaxe, Sun, Target, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const metrics = [
  { value: "250 ktpa", label: "Chlor-alkali plant", sub: "Coega IDZ, South Africa" },
  { value: "250 ktpa", label: "Lithium refinery", sub: "Zimbabwe" },
  { value: "500 ktpa", label: "Sulphuric acid plant", sub: "Zimbabwe" },
  { value: "3", label: "Countries", sub: "South Africa · Zimbabwe · Namibia" },
];

const capabilities = [
  { icon: Factory, title: "Industrial project development", text: "Greenfield chemical, mineral processing and energy facilities from concept towards operation." },
  { icon: Handshake, title: "Strategic acquisitions", text: "Acquiring established businesses that strengthen an integrated industrial portfolio." },
  { icon: Compass, title: "Partnerships", text: "Working with technology providers, engineering firms, investors, suppliers and offtakers." },
  { icon: Pickaxe, title: "Mineral beneficiation", text: "Advancing local processing of raw materials, starting with lithium." },
  { icon: Sun, title: "Energy infrastructure", text: "Transmission for captive solar power to industrial operations." },
];

export function MetricsBand() {
  return (
    <section className="bg-navy py-12 text-white">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(m => (
          <div key={m.label} className="border-l-2 border-teal/60 pl-5">
            <p className="font-display text-3xl font-semibold tracking-tight text-white">{m.value}</p>
            <p className="mt-1 text-sm font-semibold text-[#5ec2c4]">{m.label}</p>
            <p className="mt-0.5 text-xs text-white/55">{m.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section className="wrap section-tight">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Capabilities</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">How we build the platform</h2>
        </div>
        <Link href="/services" className="link-arrow">All services <ArrowUpRight className="size-4" /></Link>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => {
          const Icon = c.icon;
          return (
            <Card key={c.title} className={`hover-lift ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <CardHeader className="pb-3">
                <div className={`icon-tile ${i % 2 ? "icon-tile-copper" : ""}`}><Icon className="size-5" /></div>
                <CardTitle className="mt-3 text-lg">{c.title}</CardTitle>
              </CardHeader>
              <CardContent><CardDescription>{c.text}</CardDescription></CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export function VisionMission() {
  return (
    <section className="wrap section-tight">
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="accent-rule hover-lift p-7">
          <div className="icon-tile"><Target className="size-5" /></div>
          <h2 className="mt-5 text-2xl font-semibold text-ink">Vision</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">To be a leading Southern African industrial group delivering sustainable chemical, energy and mineral processing solutions that drive regional industrialisation.</p>
        </Card>
        <Card className="accent-rule hover-lift p-7">
          <div className="icon-tile icon-tile-copper"><Zap className="size-5" /></div>
          <h2 className="mt-5 text-2xl font-semibold text-ink">Mission</h2>
          <p className="mt-3 text-base leading-relaxed text-muted">To develop and operate world-class industrial facilities through acquisitions, greenfield developments and partnerships, creating value for shareholders and host communities.</p>
        </Card>
      </div>
      <p className="mt-6 flex items-center gap-2 text-sm text-muted"><Leaf className="size-4 text-teal" /> Local processing, clean energy and responsible industrial practice sit at the centre of our strategy.</p>
    </section>
  );
}
