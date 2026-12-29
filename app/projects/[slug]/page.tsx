import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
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
  return (<><Hero
    eyebrow={`${p.place} · ${p.status}`}
    title={p.title}
    description={p.summary}
    meta={p.stat}
    actions={[{ label: "Enquire about this project", href: "#enquire", primary: true }, { label: "Read the related article", href: `/resources/${p.read}` }]}
  /><div className="wrap py-12">
    <div className="prose max-w-2xl">{p.detail.map(d => <p key={d}>{d}</p>)}
      <h2>Who we would like to hear from</h2><ul>{p.seek.map(s => <li key={s}>{s}</li>)}</ul>
    </div>
    <section className="mt-12 max-w-3xl"><h2 className="mb-4 text-2xl font-semibold">Enquire about this project</h2><LeadForm interest={p.interest} /></section>
  </div><Extras k={p.slug} /></>);
}
