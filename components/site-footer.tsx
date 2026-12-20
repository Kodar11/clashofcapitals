import Image from "next/image";
import Link from "next/link";
import { footerNav, mailto, routes, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="max-w-sm">
          <Link href={routes.home} className="inline-flex items-center gap-2.5">
            <Image src="/favicon.png" alt="" width={36} height={36} className="size-9 rounded-[10px]" />
            <span className="font-display text-xl font-bold tracking-tight text-ink">{site.name}</span>
          </Link>
          <p className="mt-4 text-[0.9375rem] text-muted">{site.shortDescription}</p>
          <p className="mt-4 text-[0.9375rem] text-muted">
            Support:{" "}
            <a href={mailto(`${site.name} support`)} className="font-medium break-all text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              {site.supportEmail}
            </a>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
            {footerNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p>Play money only. No real-money betting, no prizes.</p>
        </div>
      </div>
    </footer>
  );
}
