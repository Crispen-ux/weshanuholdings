import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import { meta } from "@/lib/seo";
export const metadata = meta("About Weshanu Holdings", "A Southern African industrial and energy holding company: vision, mission and strategy.", "/about");
export default function About() {
  return (<><Hero
    eyebrow="About Weshanu Holdings"
    title="An integrated Southern African industrial group"
    description="We develop and acquire assets in chemicals, mineral beneficiation and clean energy, building local processing capacity that links industry across the region."
    actions={[{ label: "Explore our projects", href: "/projects", primary: true }, { label: "Talk to us", href: "/contact" }]}
  /><div className="wrap prose max-w-3xl py-12">
    <p>Weshanu Holdings (Pty) Ltd is a diversified industrial and energy holding company focused on developing and acquiring strategic assets in chemicals, mining beneficiation and renewable energy across Southern Africa.</p>
    <h2>Vision</h2><p>To be a leading Southern African industrial group delivering sustainable chemical, energy and mineral processing solutions that drive regional industrialisation.</p>
    <h2>Mission</h2><p>To develop and operate world-class industrial facilities through strategic acquisitions, greenfield developments and partnerships, creating value for shareholders while contributing to the economic development of the communities in which we operate.</p>
    <h2>Strategic focus</h2>
    <ul><li>An integrated industrial platform across chemicals, minerals and energy</li><li>A regional footprint in South Africa, Zimbabwe and Namibia</li><li>Local processing of raw materials</li><li>Clean energy and responsible industrial practices</li></ul>
    <h2>Leadership</h2><p>Brian Masakure, Chief Executive Officer</p>
  </div><Extras k="about" /></>);
}
