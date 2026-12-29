import Calculators from "@/components/Calculators";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
export const metadata = meta("Industrial calculators", "Free calculators for chlor-alkali outputs, sulphur and acid demand, lithium carbonate equivalent, solar generation and loan cover.", "/tools");
export default function Tools() {
  return (<><Hero
    eyebrow="Planning tools"
    title="Industrial calculators"
    description="Early estimates for chlor-alkali outputs, sulphur and acid demand, lithium carbonate equivalent, solar generation and loan repayment cover."
    actions={[{ label: "Ask us about your figures", href: "/contact", primary: true }, { label: "Read our industry guides", href: "/resources" }]}
  /><div className="wrap py-12"><Calculators /></div><Extras k="tools" /></>);
}
