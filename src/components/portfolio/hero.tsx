"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ArrowRight, Download, Trophy } from "lucide-react";
import { GITHUB, LINKEDIN, RESUME_URL, marqueeA, marqueeB } from "./data";
import { GithubIcon, LinkedinIcon } from "./icons";

const HERO_CURVES = Array.from({ length: 18 }, (_, i) => {
  const offset = (i - 8.5) * 44;
  return {
    id: i,
    d: `M ${-160 + offset} -80 C ${240 + offset} 240, ${440 + offset} 520, ${920 + offset} 980`,
    pulse: i === 4 || i === 8 || i === 12 || i === 15,
    dur: `${6.5 + (i % 4) * 1.4}s`,
    delay: `${(i % 5) * 1.1}s`,
  };
});

const TWINKLE_STARS = [
  { left: "12%", top: "18%", size: 3, dur: "3.8s", delay: "0s" },
  { left: "82%", top: "15%", size: 2.5, dur: "4.6s", delay: "0.7s" },
  { left: "7%", top: "44%", size: 2.5, dur: "5.2s", delay: "1.2s" },
  { left: "90%", top: "39%", size: 3, dur: "4.1s", delay: "0.4s" },
  { left: "24%", top: "70%", size: 2.5, dur: "4.9s", delay: "1.6s" },
  { left: "78%", top: "67%", size: 3, dur: "3.6s", delay: "0.9s" },
  { left: "48%", top: "14%", size: 2, dur: "5.4s", delay: "1.8s" },
  { left: "63%", top: "29%", size: 2, dur: "4.3s", delay: "0.3s" },
];

function MarqueeStrip({ items, className, rtl }: { items: string[]; className: string; rtl?: boolean }) {
  const row = Array.from({ length: 6 }, () => items).flat();
  return (
    <div className={`absolute left-[-20%] w-[140%] py-3.5 md:py-5 overflow-hidden ${className}`}>
      <div className={`marquee-track ${rtl ? "rtl" : ""}`} aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={i} className="flex items-center gap-6 pe-6 text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.06em] whitespace-nowrap">
                {t}
                <span className="text-[10px] opacity-60">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const NAME_TEXT = "Khoi Pham";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll(".hero-char");
      gsap.fromTo(
        chars,
        { opacity: 0, y: 42, rotateX: -75 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.75,
          stagger: 0.035,
          ease: "back.out(1.4)",
          clearProps: "transform",
        },
      );

      const portrait = el.querySelector(".hero-portrait");
      if (portrait) {
        gsap.fromTo(
          portrait,
          { opacity: 0, scale: 0.92, y: 24 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.85,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
      }

      const ctas = el.querySelector(".hero-ctas");
      if (ctas) {
        gsap.fromTo(
          ctas,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.35,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-28">
      {/* Curved diagonal SVG wave beams masked in center vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_18%,transparent_66%)]"
      >
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full">
          <defs>
            <linearGradient id="beam-streak" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="40%" stopColor="#a855f7" stopOpacity="0.7" />
              <stop offset="75%" stopColor="#d4547e" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f5b8cc" stopOpacity="0" />
            </linearGradient>
          </defs>
          {HERO_CURVES.map((c) => (
            <g key={c.id}>
              <path
                d={c.d}
                fill="none"
                stroke="var(--beams-line-color)"
                strokeOpacity={0.07}
                strokeWidth={1}
              />
              {c.pulse && (
                <path
                  d={c.d}
                  fill="none"
                  stroke="url(#beam-streak)"
                  strokeWidth={1.6}
                  className="hero-beam-pulse"
                  style={{ "--beam-dur": c.dur, "--beam-delay": c.delay } as CSSProperties}
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Twinkling rose-tinted bokeh particles */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {TWINKLE_STARS.map((star, idx) => (
          <span
            key={idx}
            className="twinkle-dot absolute rounded-full bg-primary/60 shadow-[0_0_8px_rgba(212,84,126,0.5)]"
            style={
              {
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                "--twinkle-dur": star.dur,
                "--twinkle-delay": star.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 -translate-y-6 md:-translate-y-10 flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-12">
        {/* Left: Name, Intro & Quick CTAs */}
        <div className="w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-left">
          <span className="uppercase tracking-[0.26em] text-xs sm:text-sm md:text-base text-muted-foreground font-semibold mb-4">
            Hi, I&apos;m
          </span>
          <span className="mb-7 h-px w-12 bg-gradient-to-r from-transparent via-primary to-transparent md:from-primary md:via-primary/60 md:to-transparent" />
          <h1
            aria-label={NAME_TEXT}
            className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-black tracking-[-0.02em] leading-none mb-7 [perspective:600px]"
          >
            <span className="inline-block whitespace-nowrap">
              {NAME_TEXT.split("").map((ch, idx, arr) =>
                ch === " " ? (
                  <span key={idx} className="inline-block w-[0.24em]" aria-hidden="true">
                    &nbsp;
                  </span>
                ) : (
                  <span
                    key={idx}
                    className="hero-char hero-name-gradient inline-block"
                    style={{
                      backgroundSize: `${arr.length * 100}% 100%`,
                      backgroundPosition: `${(idx / (arr.length - 1)) * 100}% 50%`,
                    }}
                    aria-hidden="true"
                  >
                    {ch}
                  </span>
                ),
              )}
            </span>
          </h1>
          <p className="text-base md:text-lg font-medium text-muted-foreground max-w-xl">
            2nd Information Technology Student @ HCMUS | Aspiring Full-Stack Developer · Front-End Developer
          </p>

          {/* Quick-Action CTA Bar */}
          <div className="hero-ctas mt-8 w-full flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-primary px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(212,84,126,0.65)] hover:brightness-110 transition-all duration-300"
            >
              <span>View Projects</span>
              <ArrowRight className="size-3.5 sm:size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-border bg-card/80 backdrop-blur-md px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
            >
              <Download className="size-3.5 sm:size-4" />
              <span>Resume</span>
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="size-9 sm:size-10 grid place-items-center rounded-full border border-border bg-card/80 backdrop-blur-md text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="size-9 sm:size-10 grid place-items-center rounded-full border border-border bg-card/80 backdrop-blur-md text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
            >
              <LinkedinIcon className="size-4" />
            </a>
          </div>
        </div>

        {/* Right: Personal Portrait with Achievement Badge */}
        <div className="hero-portrait relative shrink-0">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle,rgba(212,84,126,0.28)_0%,transparent_70%)] blur-2xl"
          />
          <div className="relative size-56 sm:size-64 md:size-72 lg:size-80 rounded-[2rem] p-[2px] bg-gradient-to-br from-primary/60 via-border to-primary/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)]">
            <div className="relative size-full rounded-[calc(2rem-2px)] overflow-hidden bg-card">
              <Image
                src="/avatar.jpg"
                alt="Pham Hung Khoi portrait"
                fill
                priority
                sizes="(max-width: 768px) 256px, 320px"
                className="object-cover object-[50%_78%]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              />
            </div>
          </div>

          <a
            href="#certifications"
            className="absolute -bottom-3 -left-2 sm:-left-5 z-20 inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-[var(--navbar)] backdrop-blur-xl px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-[0_10px_30px_-8px_rgba(0,0,0,0.65)] hover:border-amber-400/60 transition-colors"
          >
            <Trophy className="size-3.5 text-amber-400 shrink-0" />
            <span>1st Prize · DevCamp &apos;26</span>
          </a>
        </div>
      </div>

      {/* Crossed diagonal marquee strips */}
      <MarqueeStrip
        items={marqueeA}
        className="z-10 top-[76%] md:top-[84%] rotate-[3.5deg] bg-gradient-to-r from-[#b80f45] via-[#d4547e] to-[#b80f45] text-white/90 shadow-[0_12px_40px_-10px_rgba(212,84,126,0.45)]"
      />
      <MarqueeStrip
        items={marqueeB}
        rtl
        className="z-20 top-[78%] md:top-[86%] -rotate-[3.5deg] bg-card border-y border-border text-muted-foreground shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]"
      />
    </section>
  );
}
