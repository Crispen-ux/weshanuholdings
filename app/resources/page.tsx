import Extras from "@/components/Extras";
import { meta } from "@/lib/seo";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import { all } from "@/lib/posts";
export const metadata = meta("Industry resources", "Guides to chlor-alkali, lithium, sulphuric acid, industrial energy and project investment.", "/resources");
export default function Resources() {
  return (<><div className="wrap py-12">
    <h1 className="text-4xl font-semibold">Resources</h1>
    <div className="my-8 max-w-xl"><p className="mb-3">Get new articles by email.</p><LeadForm compact /></div>
    {[...new Set(all.map(p => p.category))].map(c => (
      <section key={c} className="mt-10">
        <h2 className="mb-3 text-2xl font-semibold text-teal">{c}</h2>
        <ul>{all.filter(p => p.category === c).map(p => (
          <li key={p.slug} className="border-t border-ink/10 py-4">
            <h3 className="text-lg font-semibold">{p.ready ? <Link className="underline" href={`/resources/${p.slug}`}>{p.title}</Link> : p.title}</h3>
            <p>{p.summary}{!p.ready && " Coming soon."}</p>
          </li>))}
        </ul>
      </section>))}
  </div><Extras k="resources" /></>);
}
