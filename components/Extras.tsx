import Link from "next/link";
import content from "@/lib/seo-content.json";

export default function Extras({ k, schema = true }: { k: string; schema?: boolean }) {
  const c = content[k as keyof typeof content] ?? content.home;
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (<>
    <section className="wrap mt-16 max-w-3xl">
      <h2 className="text-2xl font-semibold">{c.heading}</h2><p className="mt-3">{c.text}</p>
      <h2 className="mt-10 mb-3 text-2xl font-semibold">Frequently asked questions</h2>
      {c.faqs.map(([q, a]) => <details key={q} className="border-t border-ink/10 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}
    </section>
    <aside className="wrap mt-14"><div className="rounded-lg bg-ink p-8 text-white md:flex md:items-center md:justify-between md:gap-8">
      <p className="font-display text-2xl">Interested in investing, supplying or partnering?</p>
      <Link href="/contact" className="mt-4 inline-block shrink-0 rounded-md bg-white px-6 py-3 font-semibold text-ink md:mt-0">Talk to our team</Link>
    </div></aside>
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
  </>);
}
