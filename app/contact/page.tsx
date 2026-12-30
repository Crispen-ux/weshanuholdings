import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import LeadForm from "@/components/LeadForm";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { meta } from "@/lib/seo";

export const metadata = meta("Contact Weshanu Holdings", "Enquire about investment, offtake, supply or partnership.", "/contact");

export default function Contact() {
  return (<>
    <Hero
      eyebrow="Get in touch"
      title="Start a conversation"
      description="For investors, capital providers, offtakers, suppliers and technical partners interested in our chemicals, minerals and energy projects."
    />
    <section className="wrap section-tight grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
      <Card className="overflow-hidden">
        <CardContent className="space-y-6 p-7">
          <div>
            <Badge variant="teal">Our details</Badge>
            <h2 className="mt-4 text-2xl font-semibold leading-tight text-ink">Reach our team directly</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">We welcome enquiries about investment, offtake, supply and technical partnership.</p>
          </div>
          <div className="space-y-4 border-t border-line pt-5 text-sm">
            <p className="flex items-start gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-teal" /><a className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>
            <p className="flex items-start gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-teal" /><a className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:text-teal" href="tel:+27782124416">+27 78 212 4416</a></p>
            <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-teal" /><span className="text-muted">4376 Blue Valley Golf &amp; Country Estate<br />41 Castlebay Crescent, Kosmosdal, 0157<br />Gauteng, South Africa</span></p>
            <p className="flex items-start gap-3"><Clock3 className="mt-0.5 size-4 shrink-0 text-teal" /><span className="text-muted">Enquiries handled by our leadership team in Gauteng</span></p>
          </div>
        </CardContent>
      </Card>
      <Card className="p-6 md:p-8">
        <p className="eyebrow">Send an enquiry</p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">Tell us what you have in mind</h2>
        <p className="mb-6 mt-2 text-sm text-muted">Share your area of interest and we will get back to you.</p>
        <LeadForm />
      </Card>
    </section>
    <Extras k="contact" />
  </>);
}
