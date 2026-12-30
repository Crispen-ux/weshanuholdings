import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import EnquirySection from "@/components/EnquirySection";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { meta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { marked } from "marked";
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
  const related = all.filter(p => p.ready && p.category === post.category && p.slug !== post.slug).slice(0, 3);
  return (<>
    <Hero
      eyebrow={post.category}
      title={post.title}
      description={`${post.summary} An industry guide from Weshanu Holdings.`}
      actions={[{ label: "All resources", href: "/resources" }]}
      compact
    />
    <section className="wrap section-tight grid gap-10 lg:grid-cols-[1fr_3.2fr] lg:items-start">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="teal">{post.category}</Badge>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted"><Clock3 className="size-3.5" /> {post.minutes} min read</span>
        </div>
        <div className="divider" />
        <p className="eyebrow">In this guide</p>
        <p className="text-sm leading-relaxed text-muted">Plain-language context on {post.title.toLowerCase()}, written by Weshanu Holdings for industrial partners in Southern Africa.</p>
        <Link href="/resources" className="link-arrow">Browse all guides <ArrowRight className="size-4" /></Link>
      </div>
      <article className="prose max-w-3xl" dangerouslySetInnerHTML={{ __html: marked.parse(body(slug)) as string }} />
    </section>
    {related.length > 0 && (
      <section className="wrap pb-4">
        <p className="eyebrow">Keep reading</p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">More in {post.category}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {related.map(r => (
            <Card key={r.slug} className="hover-lift p-6">
              <Badge variant="outline">{r.category}</Badge>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
                <Link href={`/resources/${r.slug}`} className="hover:text-teal">{r.title}</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.summary}</p>
            </Card>
          ))}
        </div>
      </section>
    )}
    <EnquirySection title="Talk to us about this" text="Have a question about this industry or how it relates to our projects? Send us a note." />
    <Extras k={post.category} schema={false} />
  </>);
}
