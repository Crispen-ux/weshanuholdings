import Extras from "@/components/Extras";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
export const metadata = meta("Contact Weshanu Holdings", "Enquire about investment, offtake, supply or partnership.", "/contact");
export default function Contact() {
  return (<><div className="wrap grid gap-10 py-12 md:grid-cols-[1fr_1.5fr]">
    <div className="space-y-3"><h1 className="text-4xl font-semibold">Contact us</h1>
      <p><a className="underline" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>
      <p><a className="underline" href="tel:+27782124416">+27 78 212 4416</a></p>
      <address className="not-italic">4376 Blue Valley Golf &amp; Country Estate<br />41 Castlebay Crescent<br />Kosmosdal, 0157<br />Gauteng, South Africa</address>
    </div>
    <LeadForm />
  </div><Extras k="contact" /></>);
}
