import type { ReactNode } from "react";

/** A simple, brand-neutral phone frame. Content fills the screen area. */
export function Phone({ children, className = "", label, aspect = "aspect-[9/19]" }: { children: ReactNode; className?: string; label?: string; aspect?: string }) {
  return (
    <div
      className={`relative mx-auto ${aspect} w-full rounded-[2.6rem] bg-[#0d1110] p-[0.6rem] shadow-lg ring-1 ring-black/10 dark:ring-white/10 ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div className="relative size-full overflow-hidden rounded-[2.05rem] bg-bg">
        <span aria-hidden className="absolute top-2 left-1/2 z-30 h-[1.15rem] w-[4.5rem] -translate-x-1/2 rounded-full bg-[#0d1110]" />
        {children}
      </div>
    </div>
  );
}
