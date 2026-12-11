"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Mount once. Animates every [data-reveal="left|right|up|fade"] on scroll and
 * every [data-stagger] container's direct children. Honors prefers-reduced-motion.
 */
export function Animations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // In-page anchors: jump reliably (native smooth scroll gets cancelled by layout shifts on this long page).
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const id = decodeURIComponent(a.getAttribute("href")!.slice(1));
      const target = id ? document.getElementById(id) : document.documentElement;
      if (!target) return;
      e.preventDefault(); e.stopPropagation();
      const go = () => window.scrollTo({ top: id ? target.getBoundingClientRect().top + window.scrollY - 72 : 0, behavior: "instant" });
      go();
      // Re-correct for ~1.5s in case images/fonts shift the layout; stop as soon as the user scrolls.
      let n = 0;
      const stop = () => { clearInterval(t); window.removeEventListener("wheel", stop); window.removeEventListener("touchstart", stop); window.removeEventListener("keydown", stop); };
      const t = setInterval(() => { go(); if (++n > 15) stop(); }, 100);
      window.addEventListener("wheel", stop, { passive: true }); window.addEventListener("touchstart", stop, { passive: true }); window.addEventListener("keydown", stop);
      history.pushState(null, "", id ? "#" + id : location.pathname + location.search);
    };
    document.addEventListener("click", onAnchor, true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set("[data-reveal], [data-stagger] > *", { opacity: 1, clearProps: "transform" });
      return () => document.removeEventListener("click", onAnchor, true);
    }
    // Streamed pages can hydrate after this effect runs. Touching their inline styles before
    // React hydrates them causes a hydration mismatch, so wait until every animated node is hydrated.
    const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber"));
    let ctx: gsap.Context | undefined;
    let tries = 0;
    let timer = 0;
    const init = () => {
      const nodes = document.querySelectorAll("[data-reveal], [data-stagger], [data-parallax]");
      if (++tries < 60 && [...nodes].some((n) => !hydrated(n))) { timer = window.setTimeout(init, 50); return; }
      ctx = gsap.context(() => {
      const from = (dir: string) => ({ left: { x: -56 }, right: { x: 56 }, up: { y: 36 }, fade: {} } as Record<string, gsap.TweenVars>)[dir] ?? { y: 36 };

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, ...from(el.dataset.reveal ?? "up") }, {
          opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out", delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
        gsap.fromTo(wrap.children, { opacity: 0, y: 32 }, {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, { yPercent: -8, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      });
      ScrollTrigger.refresh();
    };
    init();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => { window.removeEventListener("load", refresh); document.removeEventListener("click", onAnchor, true); clearTimeout(timer); ctx?.revert(); };
  }, []);
  return null;
}
