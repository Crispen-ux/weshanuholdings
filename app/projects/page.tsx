import Extras from "@/components/Extras";
import { meta } from "@/lib/seo";
import ProjectList from "@/components/ProjectList";
export const metadata = meta("Chemical, lithium and energy projects", "Weshanu projects in South Africa, Zimbabwe and Namibia.", "/projects");
export default function Projects() {
  return (<><div className="wrap py-12"><h1 className="mb-8 text-4xl font-semibold">Projects</h1><ProjectList /></div><Extras k="projects" /></>);
}
