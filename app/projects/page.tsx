import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
import ProjectList from "@/components/ProjectList";
export const metadata = meta("Chemical, lithium and energy projects", "Weshanu projects in South Africa, Zimbabwe and Namibia.", "/projects");
export default function Projects() {
  return (<><Hero
    eyebrow="Our portfolio"
    title="Industrial projects across Southern Africa"
    description="Chlor-alkali in Coega, lithium refining and sulphuric acid in Zimbabwe, solar transmission in Namibia, and a chemicals acquisition."
    actions={[{ label: "Enquire about a project", href: "/contact", primary: true }, { label: "Read our industry guides", href: "/resources" }]}
  /><div className="wrap py-12"><ProjectList /></div><Extras k="projects" /></>);
}
