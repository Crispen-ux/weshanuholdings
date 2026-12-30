import Link from "next/link";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import content from "@/lib/seo-content.json";

export default function Extras({ k, schema = true }: { k: string; schema?: boolean }) {
  const c = content[k as keyof typeof content] ?? content.home;
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (<>
    <section className="wrap section-tight grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <div>
        <p className="eyebrow">In context</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink">{c.heading}</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">{c.text}</p>
      </div>
      <div>
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink"><MessageSquareText className="size-5 text-teal" />Frequently asked questions</h3>
        <FaqAccordion items={c.faqs} />
      </div>
    </section>
    <aside className="wrap pb-4">
      <div className="relative overflow-hidden rounded-2xl bg-navy px-8 py-10 text-white shadow-lift md:flex md:items-center md:justify-between md:gap-8 md:px-12">
        <div className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-teal/25 blur-3xl" aria-hidden="true" />
        <div className="relative z-10">
          <p className="eyebrow-light">Work with us</p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">Interested in investing, supplying or partnering?</p>
        </div>
        <Link href="/contact" className="relative z-10 mt-6 inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-[#e8f1f2] md:mt-0">
          Talk to our team <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </aside>
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
  </>);
}
