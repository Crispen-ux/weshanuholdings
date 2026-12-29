import Extras from "@/components/Extras";
import { meta } from "@/lib/seo";
import LeadForm from "@/components/LeadForm";
import ProjectList from "@/components/ProjectList";
export const metadata = meta("Weshanu Holdings | Chemicals, lithium and energy projects", "South African holding company developing chlor-alkali, lithium, sulphuric acid and energy projects in Southern Africa.", "/");
export default function Home() {
  return (<>
    <section className="wrap py-16 md:py-24">
      <h1 className="max-w-4xl text-4xl font-semibold md:text-6xl">Building Southern Africa’s chemicals, minerals and energy platform</h1>
      <p className="mt-6 max-w-2xl text-xl">Weshanu Holdings develops and acquires strategic industrial assets across South Africa, Zimbabwe and Namibia.</p>
      <div className="mt-8 flex flex-wrap items-center gap-5"><a href="#enquire" className="btn">Discuss investment</a><a href="/projects" className="font-semibold underline">View projects</a></div>
    </section>
    <section id="projects" className="wrap">
      <h2 className="mb-6 text-3xl font-semibold">Projects</h2>
      <ProjectList />
    </section>
    <section className="wrap mt-16 grid gap-10 md:grid-cols-2">
      <div><h2 className="text-2xl font-semibold">Vision</h2><p className="mt-3">To be a leading Southern African industrial group delivering sustainable chemical, energy and mineral processing solutions that drive regional industrialisation.</p></div>
      <div><h2 className="text-2xl font-semibold">Mission</h2><p className="mt-3">To develop and operate world-class industrial facilities through acquisitions, greenfield developments and partnerships, creating value for shareholders and host communities.</p></div>
    </section>
    <Extras k="home" />
    <section id="enquire" className="wrap mt-20 grid gap-8 md:grid-cols-[1fr_1.5fr]">
      <div><h2 className="text-3xl font-semibold">Talk to us</h2><p className="mt-3">For investors, capital providers, offtakers and technical partners.</p></div>
      <LeadForm />
    </section>
  </>);
}
