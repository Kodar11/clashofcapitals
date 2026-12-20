import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent shadow-sm hover:bg-accent-hover",
  secondary: "border border-line-strong bg-surface text-ink hover:border-ink/40",
  ghost: "text-ink hover:bg-surface-2",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-5 text-[0.9375rem]",
  lg: "min-h-14 px-6 text-base",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

/** A link that looks like a button. External and mailto targets render a plain anchor. */
export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

function PlayGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path fill="currentColor" d="M4.2 2.3c-.3.3-.4.7-.4 1.2v17c0 .5.1.9.4 1.2l9.5-9.7-9.5-9.7Zm10.6 8.6 2.7-2.8-11-6.3c-.3-.2-.7-.3-1-.2l9.3 9.3Zm0 2.2L5.5 22.4c.3.1.7 0 1-.2l11-6.3-2.7-2.8Zm4.1-4.1-2.9 3 2.9 3 3.2-1.8c.9-.5.9-1.9 0-2.4L18.9 9Z" />
    </svg>
  );
}

/** The download button. Links to the official Google Play listing. */
export function PlayStoreButton({ size = "lg", className = "", tone = "accent" }: { size?: "md" | "lg"; className?: string; tone?: "accent" | "contrast" }) {
  const height = size === "lg" ? "min-h-14 px-5" : "min-h-12 px-4";
  const colours =
    tone === "contrast" ? "bg-ink text-bg hover:opacity-90" : "bg-accent text-on-accent shadow-sm hover:bg-accent-hover";


  return (
    <a
      href={site.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-2xl transition-[background-color,opacity,transform] duration-150 active:scale-[0.98] ${colours} ${height} ${className}`}
    >
      <PlayGlyph className="size-6 shrink-0" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[0.6875rem] font-medium tracking-wide uppercase opacity-85">Get it on</span>
        <span className="text-base font-semibold">Google Play</span>
      </span>
    </a>
  );
}

/** Small header CTA. */
export function HeaderCta() {
  return (
    <ButtonLink href={site.playStoreUrl} size="sm">
      Get the app
    </ButtonLink>
  );
}
