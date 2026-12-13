"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function MotionProvider() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const section = document.querySelector(hash);
      if (!(section instanceof HTMLElement)) return;
      event.preventDefault();
      lenis.scrollTo(section, { offset: -72, immediate: reduced });
    };

    document.addEventListener("click", onAnchorClick);

    const ctx = gsap.context(() => {
      if (reduced) {
        // Content must stay visible without reveal tweens.
        return;
      }
      // 1. Directional & reversible scroll-triggered reveals
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      for (const el of items) {
        const dir = el.dataset.revealDir;
        const delay = Number(el.dataset.revealDelay ?? "0");
        const fromX = dir === "left" ? -56 : dir === "right" ? 56 : 0;
        const fromY = dir === "left" || dir === "right" || dir === "zoom" ? 0 : dir === "down" ? -34 : 34;
        const fromScale = dir === "zoom" ? 0.86 : 0.97;
        gsap.fromTo(
          el,
          { opacity: 0, x: fromX, y: fromY, scale: fromScale },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.72,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }

      // 2. Section title rose underline bar reveal (reversible)
      const bars = gsap.utils.toArray<HTMLElement>("[data-reveal-bar]");
      for (const bar of bars) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            delay: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }

      // 3. Stats cards bottom-up staggered reveal (reversible per card)
      const statCards = gsap.utils.toArray<HTMLElement>("[data-stat-card]");
      statCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 32, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: (idx % 4) * 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      // 4. Skills cards bottom-up reveal per card/row (reversible)
      const skillCards = gsap.utils.toArray<HTMLElement>("[data-skill-card]");
      skillCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 36, scale: 0.93 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            delay: (idx % 6) * 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    });

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      document.removeEventListener("click", onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return null;
}
