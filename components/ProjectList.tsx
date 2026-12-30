import Link from "next/link";
import { ArrowUpRight, BatteryCharging, Building2, Droplets, FlaskConical, Sun } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { projects } from "@/lib/projects";

const icons: Record<string, typeof FlaskConical> = {
  "chlor-alkali": FlaskConical,
  "lithium-refinery": BatteryCharging,
  "sulphuric-acid": Droplets,
  "namibia-solar-transmission": Sun,
  "galvanochem-acquisition": Building2,
};

export default function ProjectList() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map(p => {
        const Icon = icons[p.slug] ?? Building2;
        return (
          <Card key={p.slug} className="accent-rule hover-lift group flex flex-col overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="icon-tile"><Icon className="size-5" /></div>
                <Badge variant={p.status.includes("progress") ? "copper" : "teal"}>{p.status}</Badge>
              </div>
              <p className="mt-5 font-display text-3xl font-semibold text-teal">{p.stat}</p>
              <CardTitle className="mt-1 text-xl">
                <Link href={`/projects/${p.slug}`} className="before:absolute before:inset-0">{p.title}</Link>
              </CardTitle>
              <CardDescription>{p.place}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-4">
              <p className="text-sm leading-relaxed text-muted">{p.summary}</p>
            </CardContent>
            <CardFooter className="border-t border-line/70 pt-4">
              <span className="link-arrow">Explore project <ArrowUpRight className="size-4" /></span>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
