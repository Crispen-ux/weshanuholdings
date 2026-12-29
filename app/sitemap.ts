import { SITE } from "@/lib/seo";
import { projects } from "@/lib/projects";
import { all } from "@/lib/posts";
export default function sitemap() {
  const paths = ["", "/about", "/services", "/projects", "/resources", "/tools", "/contact", "/privacy",
    ...projects.map(p => `/projects/${p.slug}`), ...all.filter(p => p.ready).map(p => `/resources/${p.slug}`)];
  return paths.map(p => ({ url: SITE + p }));
}
