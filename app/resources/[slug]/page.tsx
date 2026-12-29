import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { marked } from "marked";
import LeadForm from "@/components/LeadForm";
import { all, body } from "@/lib/posts";
export const generateStaticParams = () => all.filter(p => p.ready).map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = all.find(x => x.slug === slug);
  return p ? meta(p.title, p.summary, `/resources/${slug}`) : {};
}
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = all.find(p => p.slug === slug && p.ready);
  if (!post) notFound();
  return (<><Hero
    eyebrow={post.category}
    title={post.title}
    description={`${post.summary} An industry guide from Weshanu Holdings.`}
    actions={[{ label: "All resources", href: "/resources" }]}
    compact
  /><article className="wrap max-w-3xl py-12">
    <div className="prose" dangerouslySetInnerHTML={{ __html: marked.parse(body(slug)) as string }} />
    <h2 className="mt-12 mb-4 text-2xl">Talk to us about this</h2><LeadForm />
  </article><Extras k={post.category} schema={false} /></>);
}
