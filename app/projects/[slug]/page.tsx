import { ArrowRight, Check } from "lucide-react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import EnquirySection from "@/components/EnquirySection";
import { Card, CardContent } from "@/components/ui/card";
import { meta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  return p ? meta(`${p.title}, ${p.place}`, p.summary, `/projects/${slug}`) : {};
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  return (<>
    <Hero
      eyebrow={`${p.place} · ${p.status}`}
      title={p.title}
      description={p.summary}
      meta={p.stat}
      actions={[{ label: "Enquire about this project", href: "#enquire", primary: true }, { label: "Read the related article", href: `/resources/${p.read}` }]}
    />
    <section className="wrap section-tight grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
      <div className="prose max-w-2xl">
        <p className="eyebrow">Project overview</p>
        {p.detail.map(d => <p key={d}>{d}</p>)}
      </div>
      <Card className="bg-mist/60 p-6">
        <p className="eyebrow">Who we would like to hear from</p>
        <ul className="mt-4 space-y-3">
          {p.seek.map(s => (
            <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-ink/85">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal"><Check className="size-3.5 stroke-[3]" /></span>
              {s}
            </li>
          ))}
        </ul>
        <CardContent className="mt-5 border-t border-ink/10 p-0 pt-4">
          <p className="text-xs leading-relaxed text-muted">Weshanu Holdings is developing this initiative as part of an integrated industrial platform in Southern Africa. Any transaction is subject to due diligence and signed agreements.</p>
        </CardContent>
      </Card>
    </section>
    <EnquirySection title={`Enquire about ${p.title.toLowerCase()}`} text="Tell us how your organisation could take part in this project." interest={p.interest} />
    <Extras k={p.slug} />
  </>);
}
