import Calculators from "@/components/Calculators";
import Extras from "@/components/Extras";
import { meta } from "@/lib/seo";
export const metadata = meta("Industrial calculators", "Free calculators for chlor-alkali outputs, sulphur and acid demand, lithium carbonate equivalent, solar generation and loan cover.", "/tools");
export default function Tools() {
  return (<><div className="wrap py-12"><h1 className="mb-8 text-4xl font-semibold">Industrial calculators</h1><Calculators /></div><Extras k="tools" /></>);
}
