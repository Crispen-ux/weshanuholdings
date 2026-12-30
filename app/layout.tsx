import { SITE } from "@/lib/seo";
import "./globals.css";
import { Sora, Source_Sans_3 } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const d = Sora({ subsets: ["latin"], variable: "--f-display" });
const b = Source_Sans_3({ subsets: ["latin"], variable: "--f-body" });
export const metadata = { metadataBase: new URL(SITE), title: "Weshanu Holdings", description: "Industrial and energy holding company in Southern Africa." };
const org = { "@context": "https://schema.org", "@type": "Organization", name: "Weshanu Holdings (Pty) Ltd", url: SITE, logo: `${SITE}/logo.svg`, email: "brian@weshanuholdings.co.za", telephone: "+27782124416" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${d.variable} ${b.variable}`}>
      <body className="bg-white font-sans text-base text-ink antialiased">
        <SiteHeader />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
