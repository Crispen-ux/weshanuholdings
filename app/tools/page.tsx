import Calculators from "@/components/Calculators";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { meta } from "@/lib/seo";

export const metadata = meta("Industrial calculators", "Free calculators for chlor-alkali outputs, sulphur and acid demand, lithium carbonate equivalent, solar generation and loan cover.", "/tools");

export default function Tools() {
  return (<>
    <Hero
      eyebrow="Planning tools"
      title="Industrial calculators"
      description="Early estimates for chlor-alkali outputs, sulphur and acid demand, lithium carbonate equivalent, solar generation and loan repayment cover."
      actions={[{ label: "Ask us about your figures", href: "/contact", primary: true }, { label: "Read our industry guides", href: "/resources" }]}
    />
    <section className="wrap section-tight">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Interactive models</p>
        <h2 className="mt-2 text-3xl font-semibold text-ink">Explore the numbers</h2>
        <p className="mt-3 text-base leading-relaxed text-muted">Adjust any input to see how the main ratios and estimates move. Useful for early-stage conversations before commissioning engineering work.</p>
      </div>
      <Calculators />
    </section>
    <section className="wrap pb-4">
      <Card className="bg-mist/60 p-6 text-sm text-muted">
        Need a proper model for your feedstock, site or financing structure? <a className="font-semibold text-ink underline underline-offset-4 hover:text-teal" href="/contact">Speak to our team</a>.
      </Card>
    </section>
    <Extras k="tools" />
  </>);
}
