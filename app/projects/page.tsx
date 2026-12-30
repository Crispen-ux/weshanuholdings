import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import { MetricsBand } from "@/components/PremiumSections";
import { meta } from "@/lib/seo";

export const metadata = meta("Chemical, lithium and energy projects", "Weshanu projects in South Africa, Zimbabwe and Namibia.", "/projects");

export default function Projects() {
  return (<>
    <Hero
      eyebrow="Our portfolio"
      title="Industrial projects across Southern Africa"
      description="Chlor-alkali in Coega, lithium refining and sulphuric acid in Zimbabwe, solar transmission in Namibia, and a chemicals acquisition."
      actions={[{ label: "Enquire about a project", href: "/contact", primary: true }, { label: "Read our industry guides", href: "/resources" }]}
    />
    <MetricsBand />
    <section className="wrap section-tight">
      <p className="eyebrow">In development</p>
      <h2 className="mb-8 mt-2 text-3xl font-semibold text-ink">Five strategic initiatives</h2>
      <ProjectList />
    </section>
    <Extras k="projects" />
  </>);
}
