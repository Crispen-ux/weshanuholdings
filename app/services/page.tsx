import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
import Link from "next/link";
const services = [
 ["Industrial project development","Developing greenfield chemical, mineral processing and energy projects, from concept towards operation."],
 ["Strategic acquisitions","Acquiring established businesses that strengthen an integrated industrial portfolio."],
 ["Partnerships","Working with technology providers, engineering firms, investors, suppliers and offtakers."],
 ["Mineral beneficiation","Advancing local processing of raw materials, starting with lithium."],
 ["Energy infrastructure","Involvement in transmission for captive solar power to industry."],
];
export const metadata = meta("Industrial development services", "Project development, acquisitions, beneficiation and partnerships in Southern Africa.", "/services");
export default function Services() {
  return (<><Hero
      eyebrow="What we do"
      title="Developing and acquiring industrial assets"
      description="From greenfield chemical, mineral processing and energy projects to strategic acquisitions and partnerships across Southern Africa."
      actions={[{ label: "Discuss a partnership", href: "/contact", primary: true }, { label: "View our projects", href: "/projects" }]}
    /><div className="wrap py-12">
    <p className="mb-8 max-w-2xl">What we do and how to work with us. Plant products will be available only once the relevant facilities are operating.</p>
    {services.map(([t, d]) => <section key={t} className="grid gap-2 border-t-2 border-ink/10 py-6 md:grid-cols-[1fr_2fr]"><h2 className="text-xl font-semibold">{t}</h2><p>{d}</p></section>)}
    <Link href="/contact" className="btn mt-6">Discuss a partnership</Link>
  </div><Extras k="services" /></>);
}
