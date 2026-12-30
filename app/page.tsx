import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import EnquirySection from "@/components/EnquirySection";
import ProjectList from "@/components/ProjectList";
import { Capabilities, MetricsBand, VisionMission } from "@/components/PremiumSections";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { meta } from "@/lib/seo";

export const metadata = meta("Weshanu Holdings | Chemicals, lithium and energy projects", "South African holding company developing chlor-alkali, lithium, sulphuric acid and energy projects in Southern Africa.", "/");

export default function Home() {
  return (<>
    <Hero
      eyebrow="Southern African industrial development"
      title="Building Southern Africa’s chemicals, minerals and energy platform"
      description="Weshanu Holdings develops and acquires strategic industrial assets across South Africa, Zimbabwe and Namibia."
      actions={[{ label: "Discuss investment", href: "#enquire", primary: true }, { label: "View projects", href: "/projects" }]}
    />
    <MetricsBand />
    <section id="projects" className="wrap section-tight">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">Projects in development</h2>
        </div>
        <Link href="/projects" className="link-arrow">View all projects <ArrowRight className="size-4" /></Link>
      </div>
      <ProjectList />
    </section>
    <Capabilities />
    <VisionMission />
    <Extras k="home" />
    <EnquirySection />
  </>);
}
