import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
export const metadata = meta("Privacy", "How Weshanu Holdings uses the details you send through this website.", "/privacy");
export default function Privacy() {
  return (<><Hero
    eyebrow="Legal"
    title="Privacy"
    description="How Weshanu Holdings uses the details you send through our enquiry and article sign-up forms."
    compact
  /><div className="wrap prose max-w-3xl py-12"><p>We collect the details you enter in our forms only to respond to your enquiry or send the updates you asked for. To see, correct or delete your information, email brian@weshanuholdings.co.za.</p></div><Extras k="privacy" /></>);
}
