import Link from "next/link";
import { projects } from "@/lib/projects";
export default function ProjectList() {
  return <>{projects.map(p => (
    <article key={p.slug} className="grid gap-2 border-t-2 border-ink/10 py-7 md:grid-cols-[14rem_1fr_1.3fr] md:gap-8">
      <p className="font-display text-4xl text-teal">{p.stat}</p>
      <div><h3 className="text-xl font-semibold"><Link className="underline" href={`/projects/${p.slug}`}>{p.title}</Link></h3><p className="text-copper">{p.place}</p></div>
      <p>{p.summary} {p.status}.</p>
    </article>))}</>;
}
