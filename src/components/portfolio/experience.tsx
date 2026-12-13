"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera } from "lucide-react";
import { experience } from "./data";
import { SectionTitle, icons } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const progress = progressRef.current;
    const orb = orbRef.current;
    if (!container || !progress || !orb) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.45,
          },
        },
      );

      gsap.fromTo(
        orb,
        { top: "0%" },
        {
          top: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.45,
          },
        },
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="py-20 md:py-28">
      <SectionTitle>Experience</SectionTitle>
      <div ref={containerRef} className="relative max-w-4xl mx-auto px-6">
        {/* Background vertical spine */}
        <div className="absolute top-0 bottom-0 left-[35px] md:left-1/2 w-px -translate-x-1/2 bg-border" />
        {/* Scroll-driven rose progress spine */}
        <div
          ref={progressRef}
          aria-hidden
          className="absolute top-0 bottom-0 left-[35px] md:left-1/2 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-primary via-primary to-primary/20 will-change-transform"
        />
        {/* Glowing orb at leading edge */}
        <div
          ref={orbRef}
          aria-hidden
          className="absolute left-[35px] md:left-1/2 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full bg-primary shadow-[0_0_16px_6px_rgba(212,84,126,0.7)] pointer-events-none z-10"
        />

        <ol className="space-y-16 md:space-y-24">
          {experience.map((e, i) => {
            const Icon = icons[e.icon];
            const left = i % 2 === 0;
            return (
              <li key={e.title} className="relative md:grid md:grid-cols-2 md:gap-16">
                <span
                  className="absolute left-[11px] md:left-1/2 -translate-x-1/2 top-0 z-10 size-7 grid place-items-center rounded-full text-white"
                  style={{
                    backgroundColor: e.color,
                    boxShadow: `0 0 0 4px var(--background), 0 0 22px 4px ${e.color}55`,
                  }}
                >
                  <Icon className="size-3.5" />
                </span>
                <div
                  data-reveal
                  data-reveal-dir={left ? "left" : "right"}
                  tabIndex={e.hoverImage ? 0 : undefined}
                  className={`group relative pl-12 md:pl-0 ${
                    left ? "md:text-right md:pr-4" : "md:col-start-2 md:pl-4"
                  } ${e.hoverImage ? "cursor-default focus:outline-none" : ""}`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: e.color }}>
                    {e.date}
                  </p>
                  <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-foreground mt-2">
                    {e.title}
                  </h3>
                  <p className="text-sm font-semibold mt-1" style={{ color: e.color }}>
                    {e.company}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground mt-4">{e.desc}</p>
                  <p className="text-xs text-[var(--text-3)] mt-4">{e.tags.join(" · ")}</p>

                  {e.hoverImage && (
                    <>
                      <div
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                        style={{
                          borderColor: `${e.color}4d`,
                          backgroundColor: `${e.color}1a`,
                          color: e.color,
                        }}
                      >
                        <Camera className="size-3" />
                        <span>Hover to view photo</span>
                      </div>

                      {/* Floating Certificate / Team Photo Preview */}
                      <div
                        className={`pointer-events-none hidden md:block absolute top-1/2 -translate-y-1/2 z-30 w-72 rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-2 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 ${
                          left ? "left-[calc(100%+2.5rem)]" : "right-[calc(100%+2.5rem)]"
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/40">
                          <Image
                            src={e.hoverImage.src}
                            alt={e.hoverImage.alt}
                            width={360}
                            height={270}
                            className="size-full object-cover"
                          />
                        </div>
                        <p className="mt-2 px-1 text-center text-[11px] font-medium text-muted-foreground">
                          {e.hoverImage.caption}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
