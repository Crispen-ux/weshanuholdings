import Extras from "@/components/Extras";
import { meta } from "@/lib/seo";
import Link from "next/link";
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
  return (<><div className="wrap py-12">
    <p className="font-display text-5xl text-teal">{p.stat}</p>
    <h1 className="mt-2 text-4xl font-semibold">{p.title}</h1>
    <p className="mt-2 text-copper">{p.place}. {p.status}.</p>
    <div className="prose max-w-2xl">{p.detail.map(d => <p key={d}>{d}</p>)}
      <h2>Who we would like to hear from</h2><ul>{p.seek.map(s => <li key={s}>{s}</li>)}</ul>
      <p><Link className="underline" href={`/resources/${p.read}`}>Read the related article</Link></p>
    </div>
    <section className="mt-12 max-w-3xl"><h2 className="mb-4 text-2xl font-semibold">Enquire about this project</h2><LeadForm interest={p.interest} /></section>
  </div><Extras k={p.slug} /></>);
}
