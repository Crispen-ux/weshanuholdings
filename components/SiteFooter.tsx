import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const explore = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-navy pb-8 pt-16 text-white/80">
      <div className="wrap grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr]">
        <div className="space-y-5">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.svg" alt="" className="size-11" />
            <span className="font-display leading-tight">
              <b className="block text-xl text-white">Weshanu</b>
              <span className="block text-xs font-semibold tracking-[.16em] text-copper-light uppercase">Holdings</span>
            </span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            Developing and acquiring strategic industrial assets in chemicals, mineral beneficiation and clean energy across Southern Africa.
          </p>
          <p className="text-xs text-white/50">Weshanu Holdings (Pty) Ltd · Registration K2025248716</p>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[.14em] text-[#5ec2c4]">Explore</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {explore.map(item => (
              <li key={item.href}>
                <Link className="inline-flex items-center gap-1.5 text-white/75 hover:text-white" href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[.14em] text-[#5ec2c4]">Contact</h2>
          <address className="mt-5 space-y-3.5 text-sm not-italic text-white/75">
            <p className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-[#5ec2c4]" />4376 Blue Valley Golf &amp; Country Estate, 41 Castlebay Crescent, Kosmosdal, 0157, South Africa</p>
            <p className="flex gap-3"><Mail className="size-4 shrink-0 text-[#5ec2c4]" /><a className="underline decoration-white/30 underline-offset-4 hover:text-white" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>
            <p className="flex gap-3"><Phone className="size-4 shrink-0 text-[#5ec2c4]" /><a className="underline decoration-white/30 underline-offset-4 hover:text-white" href="tel:+27782124416">+27 78 212 4416</a></p>
          </address>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#5ec2c4]">
            Start a conversation <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="wrap mt-12 space-y-3 border-t border-white/10 pt-6 text-xs text-white/55">
        <p>This website is for information only. It is not an offer to sell securities or a guarantee of returns or financing. <Link className="underline decoration-white/30 underline-offset-4 hover:text-white" href="/privacy">Privacy</Link></p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <p>© {new Date().getFullYear()} Weshanu Holdings (Pty) Ltd. All rights reserved.</p>
          <p>Powered by <a className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-[#5ec2c4]" href="https://cretekgroup.co.za" target="_blank" rel="noopener noreferrer">Cretek Group</a></p>
        </div>
      </div>
    </footer>
  );
}
