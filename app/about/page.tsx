import { Building2, Globe2, Leaf, ShieldCheck, UserRound } from "lucide-react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VisionMission } from "@/components/PremiumSections";
import { meta } from "@/lib/seo";

const focus = [
  { icon: Building2, title: "Integrated industrial platform", text: "Connecting chemicals, minerals and energy under one long-term strategy." },
  { icon: Globe2, title: "Regional footprint", text: "Projects and partnerships in South Africa, Zimbabwe and Namibia." },
  { icon: Leaf, title: "Local processing", text: "Processing raw materials in the region to capture greater value." },
  { icon: ShieldCheck, title: "Clean energy & responsible practice", text: "Captive solar transmission and responsible industrial operations." },
];

export const metadata = meta("About Weshanu Holdings", "A Southern African industrial and energy holding company: vision, mission and strategy.", "/about");

export default function About() {
  return (<>
    <Hero
      eyebrow="About Weshanu Holdings"
      title="An integrated Southern African industrial group"
      description="We develop and acquire assets in chemicals, mineral beneficiation and clean energy, building local processing capacity that links industry across the region."
      actions={[{ label: "Explore our projects", href: "/projects", primary: true }, { label: "Talk to us", href: "/contact" }]}
    />
    <section className="wrap section-tight">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight text-ink">A holding company built around regional industry</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">Weshanu Holdings (Pty) Ltd is a diversified industrial and energy holding company focused on developing and acquiring strategic assets in chemicals, mining beneficiation and renewable energy across Southern Africa.</p>
          <p className="mt-4 text-base leading-relaxed text-muted">Our projects are in development and our acquisition activity is in progress. Plant products will be available only once the relevant facilities are operating.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {focus.map(f => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="hover-lift">
                <CardHeader className="pb-3">
                  <div className="icon-tile"><Icon className="size-5" /></div>
                  <CardTitle className="mt-3 text-base">{f.title}</CardTitle>
                </CardHeader>
                <CardContent><p className="text-sm leading-relaxed text-muted">{f.text}</p></CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
    <VisionMission />
    <section className="wrap pb-4">
      <Card className="flex flex-col gap-4 bg-mist/60 p-7 sm:flex-row sm:items-center">
        <div className="icon-tile icon-tile-ink"><UserRound className="size-5" /></div>
        <div>
          <p className="eyebrow">Leadership</p>
          <p className="mt-1 font-display text-xl font-semibold text-ink">Brian Masakure</p>
          <p className="text-sm text-muted">Chief Executive Officer</p>
        </div>
      </Card>
    </section>
    <Extras k="about" />
  </>);
}
