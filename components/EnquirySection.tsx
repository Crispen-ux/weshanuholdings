import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import LeadForm from "@/components/LeadForm";

export default function EnquirySection({ title = "Talk to us", text = "For investors, capital providers, offtakers and technical partners.", interest }: { title?: string; text?: string; interest?: string }) {
  return (
    <section id="enquire" className="wrap section-tight">
      <Card className="overflow-hidden border-teal/20 bg-gradient-to-br from-white via-white to-mist p-6 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <div>
            <Badge variant="teal">Direct enquiry</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink">{title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{text}</p>
            <div className="mt-6 space-y-2.5 text-sm text-ink/80">
              <p className="flex items-center gap-2.5"><Mail className="size-4 text-teal" /><a className="underline underline-offset-4 hover:text-teal" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>
              <p className="flex items-center gap-2.5"><Phone className="size-4 text-teal" /><a className="underline underline-offset-4 hover:text-teal" href="tel:+27782124416">+27 78 212 4416</a></p>
            </div>
            <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted">Responses handled by our leadership team in Gauteng <ArrowUpRight className="size-3.5" /></p>
          </div>
          <CardContent className="p-0">
            <LeadForm interest={interest} />
          </CardContent>
        </div>
      </Card>
    </section>
  );
}
