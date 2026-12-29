import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
export const metadata = meta("Contact Weshanu Holdings", "Enquire about investment, offtake, supply or partnership.", "/contact");
export default function Contact() {
  return (<><Hero
    eyebrow="Get in touch"
    title="Contact us"
    description="For investors, capital providers, offtakers, suppliers and technical partners interested in our chemicals, minerals and energy projects."
  /><div className="wrap grid gap-10 py-12 md:grid-cols-[1fr_1.5fr]">
    <div className="space-y-3"><h2 className="text-2xl font-semibold">Our details</h2>
      <p><a className="underline" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>
      <p><a className="underline" href="tel:+27782124416">+27 78 212 4416</a></p>
      <address className="not-italic">4376 Blue Valley Golf &amp; Country Estate<br />41 Castlebay Crescent<br />Kosmosdal, 0157<br />Gauteng, South Africa</address>
    </div>
    <LeadForm />
  </div><Extras k="contact" /></>);
}
