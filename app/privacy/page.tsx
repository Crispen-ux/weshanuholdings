import { LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { meta } from "@/lib/seo";

export const metadata = meta("Privacy", "How Weshanu Holdings uses the details you send through this website.", "/privacy");

export default function Privacy() {
  return (<>
    <Hero
      eyebrow="Legal"
      title="Privacy"
      description="How Weshanu Holdings uses the details you send through our enquiry and article sign-up forms."
      compact
    />
    <section className="wrap section-tight grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
      <Card className="bg-mist/60 p-7">
        <div className="icon-tile"><ShieldCheck className="size-5" /></div>
        <h2 className="mt-4 text-xl font-semibold text-ink">Your information, used only to respond</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">We do not sell or share the details you submit through this website.</p>
      </Card>
      <Card>
        <CardContent className="space-y-5 p-7">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink"><LockKeyhole className="size-5 text-teal" /> What we collect</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">We collect the details you enter in our enquiry and article sign-up forms only to respond to your enquiry or send the updates you asked for.</p>
          </div>
          <div className="divider" />
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink"><Mail className="size-5 text-teal" /> Your choices</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">To see, correct or delete your information, email <a className="font-medium text-ink underline underline-offset-4 hover:text-teal" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a>.</p>
          </div>
        </CardContent>
      </Card>
    </section>
    <Extras k="privacy" />
  </>);
}
