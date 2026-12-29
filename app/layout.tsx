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
        <footer className="mt-24 bg-mist py-10 text-base">
          <div className="wrap space-y-2">
            <p>Weshanu Holdings (Pty) Ltd, registration K2025248716</p>
            <p>4376 Blue Valley Golf &amp; Country Estate, 41 Castlebay Crescent, Kosmosdal, 0157, South Africa</p>
            <p><a href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a>, <a href="tel:+27782124416">+27 78 212 4416</a></p>
            <p className="text-sm">This website is for information only. It is not an offer to sell securities or a guarantee of returns or financing. <Link className="underline" href="/privacy">Privacy</Link></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
