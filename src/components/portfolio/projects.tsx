"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, CheckCircle2, Eye, LayoutGrid, Lock, X } from "lucide-react";
import { GITHUB, projects } from "./data";
import { GithubIcon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

type Project = (typeof projects)[number];

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (typeof window === "undefined" || !window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  const initialDisplay = getComputedStyle(probe).display;
  void initialDisplay;
  probe.style.display = "none";
  supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return typeof window !== "undefined" && Boolean(window.CSS?.supports?.("overlay", "auto")) && canTransitionDisplay();
}

function ProjectMockupShowcase({ p }: { p: Project }) {
  return (
    <div
      className="mx-3 mb-3 md:mx-4 md:mb-4 rounded-xl overflow-hidden relative h-[220px] md:h-[275px] flex items-center justify-center"
      style={{
        background: `linear-gradient(145deg, ${p.accent}, color-mix(in srgb, ${p.accent} 45%, #050505))`,
      }}
    >
      {/* Dot-grid texture */}
      <div
        aria-hidden
        className="dot-grid absolute inset-0 opacity-25"
      />

      {p.mockupKind === "enablecode" ? (
        <div className="relative z-10 flex items-center justify-center w-full px-4">
          <div className="relative w-[56%] max-w-[330px] -mr-10 sm:-mr-14 -rotate-[4deg] transition-transform duration-500 ease-out group-hover:-translate-x-4 group-hover:-rotate-[6deg] drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)]">
            <Image
              src="/mockups/enablecode/homepage.png"
              alt="Enable Code HomePage mockup"
              width={800}
              height={520}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="relative z-20 w-[60%] max-w-[350px] rotate-[3deg] transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:-translate-y-1.5 group-hover:rotate-[5deg] drop-shadow-[0_24px_40px_rgba(0,0,0,0.75)]">
            <Image
              src="/mockups/enablecode/codespace.png"
              alt="Enable Code CodeSpace mockup"
              width={800}
              height={520}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      ) : (
        <div className="relative z-10 flex items-center justify-center w-full px-3">
          <div className="relative w-[42%] max-w-[260px] -mr-12 sm:-mr-16 -rotate-[7deg] translate-y-1 transition-transform duration-500 ease-out group-hover:-translate-x-5 group-hover:-rotate-[10deg] drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]">
            <Image
              src="/mockups/studyflow/planner.png"
              alt="StudyFlow AI Planner mockup"
              width={800}
              height={500}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="relative z-20 w-[50%] max-w-[310px] transition-transform duration-500 ease-out group-hover:-translate-y-2 drop-shadow-[0_24px_42px_rgba(0,0,0,0.8)]">
            <Image
              src="/mockups/studyflow/homepage.png"
              alt="StudyFlow AI Homepage mockup"
              width={800}
              height={500}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="relative w-[42%] max-w-[260px] -ml-12 sm:-ml-16 rotate-[7deg] translate-y-1 transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:rotate-[10deg] drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]">
            <Image
              src="/mockups/studyflow/study.png"
              alt="StudyFlow AI Study mockup"
              width={800}
              height={500}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: (p: Project) => void }) {
  const circleId = useId();
  const badgeRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ curX: 0, curY: 0, targetX: 0, targetY: 0, active: false, raf: 0 });

  useEffect(() => {
    const state = posRef.current;
    return () => {
      if (state.raf) cancelAnimationFrame(state.raf);
    };
  }, []);

  const startLerp = () => {
    const state = posRef.current;
    if (state.raf) return;
    const step = () => {
      const badge = badgeRef.current;
      if (!badge || !state.active) {
        state.raf = 0;
        return;
      }
      state.curX += (state.targetX - state.curX) * 0.16;
      state.curY += (state.targetY - state.curY) * 0.16;
      badge.style.transform = `translate3d(${state.curX - 44}px, ${state.curY - 44}px, 0)`;
      if (Math.abs(state.targetX - state.curX) > 0.25 || Math.abs(state.targetY - state.curY) > 0.25) {
        state.raf = requestAnimationFrame(step);
      } else {
        state.raf = 0;
      }
    };
    state.raf = requestAnimationFrame(step);
  };

  const onPointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const state = posRef.current;
    state.curX = x;
    state.curY = y;
    state.targetX = x;
    state.targetY = y;
    state.active = true;
    if (badgeRef.current) {
      badgeRef.current.style.transform = `translate3d(${x - 44}px, ${y - 44}px, 0)`;
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    posRef.current.targetX = e.clientX - rect.left;
    posRef.current.targetY = e.clientY - rect.top;
    posRef.current.active = true;
    startLerp();
  };

  const onPointerLeave = () => {
    posRef.current.active = false;
    if (posRef.current.raf) {
      cancelAnimationFrame(posRef.current.raf);
      posRef.current.raf = 0;
    }
  };

  return (
    <article
      onClick={() => onOpen(p)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(p);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Inspect ${p.name} case study`}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="group relative flex w-[85vw] max-w-[700px] shrink-0 flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-[color:var(--pc)] hover:shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      style={{ "--pc": p.color } as CSSProperties}
    >
      {/* Cursor-following rotating "OPEN TO EXPLORE" badge */}
      <div
        ref={badgeRef}
        aria-hidden
        className="hidden md:grid place-items-center pointer-events-none absolute top-0 left-0 z-30 size-[88px] rounded-full bg-black/75 backdrop-blur-md border border-white/15 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-[opacity,scale] duration-200 will-change-transform"
      >
        <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full">
          <defs>
            <path id={circleId} d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
          </defs>
          <text fill="#f4f4f5" fontSize="8.5" fontWeight="700" letterSpacing="2.2">
            <textPath href={`#${circleId}`}>OPEN TO EXPLORE • OPEN TO EXPLORE • </textPath>
          </text>
        </svg>
        <Eye className="size-4 text-white" />
      </div>

      {/* Metadata Top Row */}
      <div className="flex items-center gap-2.5 px-5 pt-5 pb-2">
        <span
          className="text-[11px] font-black font-mono tabular-nums px-2 py-0.5 rounded-md shrink-0"
          style={{ background: `${p.color}20`, color: p.color }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1 border-t border-dashed border-border" />
        <span className="text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest shrink-0">
          {p.category}
        </span>
        <span className="flex-1 border-t border-dashed border-border" />
        <span className="text-[10px] font-mono text-[var(--text-3)] shrink-0">{p.quarter}</span>
      </div>

      {/* Header */}
      <div className="px-5 pt-2 pb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="size-10 shrink-0 grid place-items-center rounded-xl border border-border bg-white/95 p-1 shadow-sm overflow-hidden">
              <Image
                src={p.logo}
                alt={`${p.name} logo`}
                width={40}
                height={40}
                unoptimized
                className="size-full object-contain rounded-lg"
              />
            </span>
            <h3 className="text-2xl font-bold tracking-[-0.02em] text-foreground truncate">{p.name}</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">{p.desc}</p>
        </div>
        <a
          href={p.href}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Open ${p.name} live demo`}
          className="relative z-40 size-9 shrink-0 grid place-items-center rounded-full border border-border text-muted-foreground opacity-50 group-hover:opacity-100 hover:border-[color:var(--pc)] hover:text-[color:var(--pc)] transition-all duration-300"
        >
          <ArrowUpRight className="size-4" />
        </a>
      </div>

      {/* Real MacBook Mockup Showcase */}
      <ProjectMockupShowcase p={p} />

      {/* Role Tags */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-5 mt-auto">
        <div className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-foreground/[0.03] px-3 py-1 text-[11px] font-medium text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="text-[11px] font-medium text-[var(--text-3)] group-hover:text-foreground transition-colors">
          Click for case study →
        </span>
      </div>
    </article>
  );
}

export function Projects() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeShot, setActiveShot] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 1, // enables DOM-order sorting so later triggers account for the pin spacer
          scrub: 0.9,
          start: "top top",
          end: () => `+=${getDistance()}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const closeModal = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }

    dialog.close();
  }, []);

  const openModal = useCallback((project: Project) => {
    setSelected(project);
    setActiveShot(0);
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.removeAttribute("data-closing");
    dialog.showModal();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeModal();
    };
    dialog.addEventListener("cancel", onCancel);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        void closeModal();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closeModal]);

  const currentShot = selected?.gallery[activeShot] ?? selected?.gallery[0];

  return (
    <>
      <section
        id="projects"
        ref={outerRef}
        className="relative overflow-hidden py-20 md:py-0 md:min-h-screen md:flex md:flex-col md:justify-center"
      >
        <div className="px-6 md:ps-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] mb-10 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-foreground">Featured Projects</h2>
          <div className="mt-4 h-[3px] w-12 rounded-full bg-primary" />
        </div>

        <div className="overflow-x-auto md:overflow-visible">
          <div
            ref={trackRef}
            className="flex w-max gap-6 md:gap-8 px-6 md:ps-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pe-24 will-change-transform"
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} onOpen={openModal} />
            ))}

            {/* End Card: View All Projects */}
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="group relative flex w-[85vw] max-w-[420px] shrink-0 flex-col items-center justify-center text-center rounded-2xl border border-border bg-card p-8 overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_50px_-15px_rgba(212,84,126,0.35)]"
            >
              <div
                aria-hidden
                className="line-grid absolute inset-0 opacity-20"
              />
              <span className="relative z-10 size-14 grid place-items-center rounded-2xl border border-primary/30 bg-primary/15 text-primary mb-5 transition-transform duration-300 group-hover:scale-110">
                <LayoutGrid className="size-6" />
              </span>
              <h3 className="relative z-10 text-2xl font-bold text-foreground">View All Projects</h3>
              <p className="relative z-10 mt-2 text-sm text-muted-foreground">See the full collection on GitHub</p>
              <span className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-5 py-2.5 text-xs font-semibold text-foreground group-hover:border-primary/50 group-hover:text-primary transition-colors">
                Explore <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Native top-layer Case Study Modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="case-study-title"
        className="case-study-dialog"
        data-lenis-prevent
      >
        {selected && (
          <div className="rounded-2xl border border-border bg-card text-foreground shadow-[0_28px_90px_-16px_rgba(0,0,0,0.85)] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="size-10 shrink-0 grid place-items-center rounded-xl border border-border bg-white/95 p-1 shadow-sm overflow-hidden">
                  <Image
                    src={selected.logo}
                    alt={`${selected.name} logo`}
                    width={40}
                    height={40}
                    unoptimized
                    className="size-full object-contain rounded-lg"
                  />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 id="case-study-title" className="text-lg sm:text-xl font-bold truncate">
                      {selected.name}
                    </h1>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ background: `${selected.color}22`, color: selected.color }}
                    >
                      {selected.quarter}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{selected.tags.join(" · ")}</p>
                </div>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => void closeModal()}
                aria-label="Close case study"
                className="size-9 grid place-items-center rounded-xl border border-border bg-foreground/[0.04] text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* Interactive Screenshot Viewer */}
              {currentShot && (
                <div
                  className="rounded-xl border border-border overflow-hidden p-4 sm:p-6"
                  style={{
                    background: `linear-gradient(145deg, ${selected.accent}, color-mix(in srgb, ${selected.accent} 40%, #050505))`,
                  }}
                >
                  {/* All shots are mounted so switching tabs is instant; only opacity changes. */}
                  <div className="relative mx-auto grid max-w-xl">
                    {selected.gallery.map((shot, idx) => (
                      <Image
                        key={shot.src}
                        src={shot.src}
                        alt={`${selected.name} — ${shot.label}`}
                        width={960}
                        height={600}
                        loading="eager"
                        aria-hidden={idx !== activeShot}
                        className={`col-start-1 row-start-1 w-full h-auto max-h-[280px] object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.75)] transition-opacity duration-200 ${
                          idx === activeShot ? "opacity-100" : "opacity-0 pointer-events-none"
                        }`}
                      />
                    ))}
                  </div>
                  {selected.gallery.length > 1 && (
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {selected.gallery.map((shot, idx) => (
                        <button
                          key={shot.label}
                          type="button"
                          onClick={() => setActiveShot(idx)}
                          className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                            idx === activeShot
                              ? "bg-white text-black shadow-sm"
                              : "bg-black/45 text-white/80 hover:bg-black/70 border border-white/15"
                          }`}
                        >
                          {shot.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Problem & Contributions */}
              <div className="grid gap-5 md:grid-cols-5">
                <div className="md:col-span-2 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)]">Problem</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{selected.problem}</p>
                </div>
                <div className="md:col-span-3 space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)]">
                    Key Contributions &amp; Impact
                  </p>
                  <ul className="space-y-2">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90 leading-relaxed">
                        <CheckCircle2 className="size-4 shrink-0 mt-0.5" style={{ color: selected.color }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)] mb-2.5">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-foreground/[0.03] px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border px-5 py-4 bg-[var(--bg-secondary)]">
              {selected.githubUrl ? (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <GithubIcon className="size-3.5" />
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-[var(--text-3)]">
                  <Lock className="size-3.5" />
                  <span>Private Repository</span>
                </span>
              )}
              <a
                href={selected.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition-all"
                style={{ backgroundColor: selected.color }}
              >
                <span>Live Demo</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
