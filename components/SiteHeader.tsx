"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "Tools", href: "/tools" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="" className="size-10" />
          <span className="font-display leading-tight">
            <b className="block text-lg tracking-tight text-ink">Weshanu</b>
            <span className="block text-xs font-semibold tracking-[.16em] text-copper uppercase">Holdings</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className="nav-link" data-active={isActive(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild size="sm">
            <Link href="/contact">Talk to us <ArrowUpRight /></Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="flex items-center gap-3 font-display text-lg font-semibold">
                <img src="/logo.svg" alt="" className="size-9" /> Weshanu Holdings
              </SheetTitle>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile navigation">
                {nav.map(item => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className={`rounded-lg px-3 py-3 text-base font-semibold transition-colors ${isActive(item.href) ? "bg-mist text-teal" : "text-ink hover:bg-mist"}`}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <SheetClose asChild>
                <Button asChild className="mt-6 w-full">
                  <Link href="/contact">Talk to us <ArrowUpRight /></Link>
                </Button>
              </SheetClose>
              <p className="mt-8 text-xs text-ink/60">brian@weshanuholdings.co.za<br />+27 78 212 4416</p>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
