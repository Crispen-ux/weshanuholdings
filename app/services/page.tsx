import Link from "next/link";
import { ArrowRight, ClipboardList, FileCheck2, Handshake, Landmark } from "lucide-react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { Capabilities } from "@/components/PremiumSections";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { meta } from "@/lib/seo";

const stages = [
  { icon: ClipboardList, title: "Concept & market", text: "Testing demand, feedstock, site options and the industrial logic of a project." },
  { icon: FileCheck2, title: "Studies & engineering", text: "Feasibility work that fixes capacity, technology, cost and approvals." },
  { icon: Landmark, title: "Finance & approvals", text: "Working with lenders, investors and regulators on a bankable structure." },
  { icon: Handshake, title: "Delivery & operation", text: "Partnering with operators, suppliers and offtakers through construction and start-up." },
];

export const metadata = meta("Industrial development services", "Project development, acquisitions, beneficiation and partnerships in Southern Africa.", "/services");

export default function Services() {
  return (<>
    <Hero
      eyebrow="What we do"
      title="Developing and acquiring industrial assets"
      description="From greenfield chemical, mineral processing and energy projects to strategic acquisitions and partnerships across Southern Africa."
      actions={[{ label: "Discuss a partnership", href: "/contact", primary: true }, { label: "View our projects", href: "/projects" }]}
    />
    <Capabilities />
    <section className="wrap section-tight">
      <p className="eyebrow">Our approach</p>
      <h2 className="mt-2 text-3xl font-semibold text-ink">From concept to operation</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, i) => {
          const Icon = s.icon;
          return (
            <Card key={s.title} className="hover-lift">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="icon-tile"><Icon className="size-5" /></div>
                  <span className="font-display text-2xl font-semibold text-ink/50" aria-hidden="true">0{i + 1}</span>
                </div>
                <CardTitle className="mt-3 text-base">{s.title}</CardTitle>
              </CardHeader>
              <CardContent><p className="text-sm leading-relaxed text-muted">{s.text}</p></CardContent>
            </Card>
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6 rounded-xl border border-line bg-mist/60 p-5">
        <p className="max-w-xl text-sm text-muted">Plant products will be available only once the relevant facilities are operating. Enquiries about future offtake, supply and partnership are welcome in the meantime.</p>
        <Button asChild><Link href="/contact">Discuss a partnership <ArrowRight /></Link></Button>
      </div>
    </section>
    <Extras k="services" />
  </>);
}
