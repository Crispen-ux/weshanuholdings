import fs from "node:fs";
import path from "node:path";
import posts from "./posts.json";
const file = (slug: string) => path.join(process.cwd(), "content", `${slug}.md`);
export const all = posts.map(p => {
  const ready = fs.existsSync(file(p.slug));
  const words = ready ? fs.readFileSync(file(p.slug), "utf8").split(/\s+/).length : 0;
  return { ...p, ready, minutes: Math.max(3, Math.round(words / 200)) };
});
export const body = (slug: string) => fs.readFileSync(file(slug), "utf8");
