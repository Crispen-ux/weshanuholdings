import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import LeadForm from "@/components/LeadForm";
import ResourcesBrowser from "@/components/ResourcesBrowser";
import { Card, CardContent } from "@/components/ui/card";
import { meta } from "@/lib/seo";
import { all } from "@/lib/posts";

export const metadata = meta("Industry resources", "Guides to chlor-alkali, lithium, sulphuric acid, industrial energy and project investment.", "/resources");

export default function Resources() {
  return (<>
    <Hero
      eyebrow="Industry resources"
      title="Guides to the industries we build"
      description="Plain-language articles on chlor-alkali, lithium, sulphuric acid, industrial energy and project investment across Southern Africa."
      actions={[{ label: "Get new articles", href: "#signup", primary: true }, { label: "Explore our projects", href: "/projects" }]}
    />
    <section id="signup" className="wrap section-tight">
      <Card className="overflow-hidden border-teal/20 bg-gradient-to-br from-white via-white to-mist p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Stay informed</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">Get new industry guides by email</h2>
            <p className="mt-2 text-sm text-muted">Practical notes on Southern African chemicals, minerals and energy. No noise.</p>
          </div>
          <CardContent className="p-0"><LeadForm compact /></CardContent>
        </div>
      </Card>
    </section>
    <section className="wrap pb-4">
      <ResourcesBrowser posts={all} />
    </section>
    <Extras k="resources" />
  </>);
}
