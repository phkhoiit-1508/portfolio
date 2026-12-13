import Image from "next/image";
import { Download, GraduationCap, Quote } from "lucide-react";
import type { CSSProperties } from "react";
import { Clock } from "./clock";
import { CountUp } from "./client";
import { RESUME_URL, currentlyFocus, stats } from "./data";
import { GlobeCanvas } from "./globe";
import { SpotlightCard } from "./spotlight";
import { SectionTitle, card, icons } from "./ui";

const STAT_ORBITS = [
  { durA: "9.5s", delayA: "-1.8s", dirA: "normal", durB: "14s", delayB: "-5.2s", dirB: "reverse" },
  { durA: "13s", delayA: "-4.6s", dirA: "reverse", durB: "10.5s", delayB: "-2.1s", dirB: "normal" },
  { durA: "11s", delayA: "-7.4s", dirA: "normal", durB: "15.5s", delayB: "-6.3s", dirB: "reverse" },
  { durA: "14.5s", delayA: "-3.1s", dirA: "reverse", durB: "11.5s", delayB: "-8.9s", dirB: "normal" },
] as const;

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <SectionTitle>About Me</SectionTitle>
      <div className="max-w-6xl mx-auto px-6">
        {/* Row 1: 3 Equal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Bio Card */}
          <SpotlightCard
            data-reveal
            data-reveal-dir="left"
            className={`${card} p-7 md:p-8 flex flex-col`}
            spotlightColor="rgba(212, 84, 126, 0.14)"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="size-16 shrink-0 grid place-items-center rounded-full border-2 border-primary text-primary text-2xl font-bold shadow-[0_0_24px_-4px_rgba(212,84,126,0.5)]">
                  HK
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold gradient-text leading-tight">Hung Khoi Pham</h3>
                  <p className="text-xs text-muted-foreground mt-1">Software Developer</p>
                </div>
              </div>
              <p className="text-[15px] leading-[1.75] text-muted-foreground">
                Second-year Information Technology student at HCMUS and Front-End Developer with a 1st-prize accessibility project. Hands-on with REST API integration, performance optimization and CI/CD deployment. Seeking a Front-End Developer internship to build accessible, high-quality web interfaces.
              </p>
            </div>
          </SpotlightCard>

          {/* 3D Globe Card */}
          <SpotlightCard
            data-reveal
            className={`${card} p-6 pb-0 min-h-[360px] flex flex-col justify-between overflow-hidden`}
            spotlightColor="rgba(212, 84, 126, 0.14)"
          >
            <div className="relative z-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-3)]">
                Flexible with timezones
              </p>
              <p className="mt-2 text-base font-bold text-foreground">
                Based in Ho Chi Minh City,{" "}
                <span className="text-muted-foreground font-medium">open to remote</span>
              </p>
            </div>
            <div className="relative z-10 -mb-16 mt-2 flex justify-center">
              <GlobeCanvas />
            </div>
          </SpotlightCard>

          {/* Education Card */}
          <SpotlightCard
            data-reveal
            data-reveal-dir="right"
            className="rounded-2xl border border-blue-500/25 bg-[linear-gradient(135deg,rgba(59,130,246,0.1),var(--card)_55%)] p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-blue-500/45"
            spotlightColor="rgba(59, 130, 246, 0.18)"
          >
            {/* Enlarged background university crest */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 z-0 size-52 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.13)_0%,rgba(255,255,255,0.03)_42%,transparent_68%)] grid place-items-center"
            >
              <Image
                src="/logos/hcmus.png"
                alt=""
                width={200}
                height={200}
                className="size-44 object-contain opacity-85 dark:opacity-90 dark:brightness-[1.85] dark:contrast-110 dark:drop-shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between gap-24">
              <div className="flex items-center gap-3">
                <span className="size-9 grid place-items-center rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400">
                  <GraduationCap className="size-4" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-600/80 dark:text-blue-400/80">
                  Education
                </span>
              </div>

              <div className="rounded-xl border border-border bg-[var(--bg-secondary)]/90 backdrop-blur-md p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-bold text-foreground leading-tight">University of Science – VNUHCM</p>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-500 dark:text-emerald-400">
                    GPA 8.35
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">B.S. Information Technology</p>
                <p className="text-[10px] text-[var(--text-3)] mt-1">Sep 2025 – Expected 2029</p>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Center Overlapping Clock — desktop seam anchor */}
        <div className="hidden lg:block relative h-0 z-20 pointer-events-none">
          <div
            data-reveal
            data-reveal-dir="zoom"
            className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[38%] pointer-events-auto"
          >
            <Clock />
          </div>
        </div>

        {/* Mobile / Tablet Clock */}
        <div data-reveal data-reveal-dir="zoom" className="lg:hidden flex justify-center my-6">
          <Clock />
        </div>

        {/* Row 2: 2 Columns Flanking the Clock */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          {/* Availability CTA Card */}
          <SpotlightCard
            data-reveal
            data-reveal-dir="left"
            className="available-card rounded-2xl border border-emerald-500/30 p-7 md:p-8 lg:pr-[165px]"
            spotlightColor="rgba(34, 197, 94, 0.12)"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-500 dark:text-emerald-400">
                <span className="relative flex size-2">
                  <span className="ping-soft absolute inset-0 rounded-full bg-emerald-400" />
                  <span className="relative size-2 rounded-full bg-emerald-400" />
                </span>
                Open to internships
              </div>
              <p className="mt-4 text-2xl font-black uppercase leading-tight text-foreground">Have a vision?</p>
              <p className="text-2xl font-black uppercase leading-tight text-primary">Let&apos;s build it</p>
              <p className="mt-0.5 text-lg font-serif italic text-[var(--text-3)]">together.</p>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
              >
                <Download className="size-3.5" /> Resume
              </a>
            </div>
          </SpotlightCard>

          {/* Quote Card */}
          <SpotlightCard
            data-reveal
            data-reveal-dir="right"
            className={`${card} p-7 md:p-8 lg:pl-[165px] flex flex-col justify-center`}
            spotlightColor="rgba(212, 84, 126, 0.12)"
          >
            <div className="relative z-10">
              <Quote className="absolute -top-2 right-0 size-10 text-foreground/5" />
              <p className="text-xl md:text-2xl font-serif font-semibold italic gradient-text">
                &ldquo;Obstacles are the cost of greatness.&rdquo;
              </p>
              <div className="my-4 h-px bg-border" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-3)]">
                Robin Sharma
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* Currently / Focus Strip */}
        <SpotlightCard
          data-reveal
          className={`${card} mt-3 px-6 py-4`}
          spotlightColor="rgba(212, 84, 126, 0.1)"
        >
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)] shrink-0">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              <span>Currently</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {currentlyFocus.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs"
                >
                  <span className="font-semibold uppercase tracking-wider text-[10px]" style={{ color: item.color }}>
                    {item.label}
                  </span>
                  <span className="h-3 w-px bg-border" />
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Row 3: Impact Stats Container */}
        <SpotlightCard
          className={`${card} mt-3 p-6 md:p-10 transition-colors duration-300 hover:border-primary/35`}
          spotlightColor="rgba(212, 84, 126, 0.1)"
        >
          <div data-stats-grid className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((s, idx) => {
              const Icon = icons[s.icon];
              const orbit = STAT_ORBITS[idx % STAT_ORBITS.length];
              return (
                <SpotlightCard
                  key={s.label}
                  data-stat-card
                  spotlightColor={`${s.color}38`}
                  className="stat-card group rounded-2xl border border-border bg-[var(--bg-secondary)] py-9 px-4 text-center"
                  style={{ "--accent-c": s.color } as CSSProperties}
                >
                  <div className="relative z-10">
                    {/* Dotted orbital ring + 2 independent orbiting dots behind number */}
                    <div className="relative mx-auto size-24 grid place-items-center">
                      <div
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-dotted"
                        style={{ borderColor: `${s.color}38` }}
                      />
                      {/* Primary larger & brighter dot */}
                      <div
                        aria-hidden
                        className="orbit-spin absolute inset-0"
                        style={
                          {
                            "--orbit-dur": orbit.durA,
                            "--orbit-delay": orbit.delayA,
                            "--orbit-dir": orbit.dirA,
                          } as CSSProperties
                        }
                      >
                        <span
                          className="absolute -top-[3.5px] left-1/2 -translate-x-1/2 size-[7px] rounded-full"
                          style={{ backgroundColor: s.color, boxShadow: `0 0 10px 1px ${s.color}` }}
                        />
                      </div>
                      {/* Secondary smaller & fainter dot */}
                      <div
                        aria-hidden
                        className="orbit-spin absolute inset-0"
                        style={
                          {
                            "--orbit-dur": orbit.durB,
                            "--orbit-delay": orbit.delayB,
                            "--orbit-dir": orbit.dirB,
                          } as CSSProperties
                        }
                      >
                        <span
                          className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 size-[4px] rounded-full opacity-60"
                          style={{ backgroundColor: s.color, boxShadow: `0 0 6px ${s.color}` }}
                        />
                      </div>

                      <div
                        aria-hidden
                        className="absolute inset-3 rounded-full blur-xl opacity-25"
                        style={{ backgroundColor: s.color }}
                      />
                      <p
                        className="relative z-10 text-3xl font-bold tabular-nums"
                        style={{ color: s.color }}
                      >
                        <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                      </p>
                    </div>
                    <p className="mt-4 flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      <Icon className="size-3.5 shrink-0" style={{ color: s.color }} />
                      <span>{s.label}</span>
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
