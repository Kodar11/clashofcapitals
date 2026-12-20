"use client";

import { useEffect } from "react";

/**
 * One tiny observer for the whole site, instead of an animation library:
 *  - [data-reveal] fades up once when it scrolls into view;
 *  - [data-count] counts up from 0 to its own number when it scrolls into view.
 * The server renders the final state, so without JS (or with reduced motion) nothing is hidden.
 */
export function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
      return;
    }

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target) || reduce) return;
      const start = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("is-in");
          if (el.dataset.count !== undefined) countUp(el);
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        observer.observe(el);
      });
    };

    const mutations = new MutationObserver(scan);
    const start = () => {
      scan();
      // Client-side navigation swaps the page content: pick up the new elements.
      mutations.observe(document.body, { childList: true, subtree: true });
    };
    // Start when the browser is idle: React hydrates the page content after this component, and a class added before
    // that is reported as a hydration mismatch. (Safari has no requestIdleCallback.)
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(start, { timeout: 1000 }) : window.setTimeout(start, 200);
    return () => {
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
