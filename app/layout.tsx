import { SITE } from "@/lib/seo";
import "./globals.css";
import Link from "next/link";
import { Sora, Source_Sans_3 } from "next/font/google";
const d = Sora({ subsets: ["latin"], variable: "--f-display" });
const b = Source_Sans_3({ subsets: ["latin"], variable: "--f-body" });
export const metadata = { metadataBase: new URL(SITE), title: "Weshanu Holdings", description: "Industrial and energy holding company in Southern Africa." };
const org = { "@context": "https://schema.org", "@type": "Organization", name: "Weshanu Holdings (Pty) Ltd", url: SITE, logo: `${SITE}/logo.svg`, email: "brian@weshanuholdings.co.za", telephone: "+27782124416" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${d.variable} ${b.variable}`}>
      <body className="bg-white font-sans text-lg text-ink antialiased">
        <header className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.svg" alt="" className="size-11" />
            <span className="font-display leading-tight"><b className="block text-xl">Weshanu</b><span className="text-sm text-copper">Holdings</span></span>
          </Link>
          <nav className="flex flex-wrap gap-5 font-semibold">
            {["About","Services","Projects","Resources","Tools","Contact"].map(n => <Link key={n} href={`/${n.toLowerCase()}`}>{n}</Link>)}
          </nav>
        </header>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <main>{children}</main>
        <footer className="mt-20 border-t-2 border-ink/10 bg-mist py-12 text-base">
          <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="space-y-3">
              <Link href="/" className="flex items-center gap-3">
                <img src="/logo.svg" alt="" className="size-10" />
                <span className="font-display leading-tight"><b className="block text-lg">Weshanu</b><span className="text-sm text-copper">Holdings</span></span>
              </Link>
              <p className="max-w-sm text-ink/80">Industrial and energy holding company developing strategic assets across Southern Africa.</p>
              <p className="text-sm text-ink/70">Weshanu Holdings (Pty) Ltd · Registration K2025248716</p>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-teal">Explore</h2>
              <ul className="mt-4 space-y-2">
                {["About", "Services", "Projects", "Resources", "Tools", "Contact"].map(n => (
                  <li key={n}><Link className="hover:underline" href={`/${n.toLowerCase()}`}>{n}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-teal">Contact</h2>
              <address className="mt-4 space-y-2 not-italic text-ink/80">
                <p>4376 Blue Valley Golf &amp; Country Estate<br />41 Castlebay Crescent<br />Kosmosdal, 0157, South Africa</p>
                <p><a className="underline" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>
                <p><a className="underline" href="tel:+27782124416">+27 78 212 4416</a></p>
              </address>
            </div>
          </div>
          <div className="wrap mt-10 space-y-2 border-t border-ink/10 pt-6 text-sm text-ink/80">
            <p>This website is for information only. It is not an offer to sell securities or a guarantee of returns or financing. <Link className="underline" href="/privacy">Privacy</Link></p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <p>© {new Date().getFullYear()} Weshanu Holdings (Pty) Ltd. All rights reserved.</p>
              <p>Powered by <a className="underline hover:text-teal" href="https://cretekgroup.co.za" target="_blank" rel="noopener noreferrer">Cretek Group</a></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
