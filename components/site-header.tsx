"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HeaderCta } from "@/components/button";
import { headerNav, routes, site } from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled || open ? "border-line bg-bg/85" : "border-transparent bg-bg/0"
      }`}
    >
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href={routes.home} onClick={close} className="flex items-center gap-2.5" aria-label={`${site.name}, home`}>
          <Image src="/favicon.png" alt="" width={32} height={32} className="size-8 rounded-[9px]" />
          <span className="font-display text-[1.0625rem] font-bold tracking-tight text-ink">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {headerNav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3.5 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
          <span className="ml-2">
            <HeaderCta />
          </span>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Primary" hidden={!open} className="border-t border-line md:hidden">
        <ul className="wrap flex flex-col py-2">
          {headerNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={close} className="flex min-h-12 items-center text-lg font-semibold text-ink">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={routes.contact} onClick={close} className="flex min-h-12 items-center text-lg font-semibold text-ink">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
