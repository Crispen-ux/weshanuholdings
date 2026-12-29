import fs from "node:fs";
import path from "node:path";
import posts from "./posts.json";
const file = (slug: string) => path.join(process.cwd(), "content", `${slug}.md`);
export const all = posts.map(p => ({ ...p, ready: fs.existsSync(file(p.slug)) }));
export const body = (slug: string) => fs.readFileSync(file(slug), "utf8");
