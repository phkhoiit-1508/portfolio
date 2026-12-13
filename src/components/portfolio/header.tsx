"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Command, FileText, Mail, Menu, Moon, Search, Sun, X } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL, navLinks, paletteLinks, projects } from "./data";
import { BrandLogo, GithubIcon, LinkedinIcon } from "./icons";

type ThemeMode = "dark" | "light";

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

function applyTheme(next: ThemeMode, persist = true) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", next);
  document.documentElement.classList.toggle("dark", next === "dark");
  if (persist) {
    try {
      localStorage.setItem("color-scheme", next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }
}

function getGreeting(): { text: string; isDay: boolean } {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { text: "Good Morning", isDay: true };
  if (hour >= 12 && hour < 18) return { text: "Good Afternoon", isDay: true };
  return { text: "Good Evening", isDay: false };
}

export function Header() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [showNav, setShowNav] = useState(false);
  const [greeting, setGreeting] = useState<{ text: string; isDay: boolean }>({ text: "Welcome", isDay: true });
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gTimer = setTimeout(() => {
      setGreeting(getGreeting());
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    }, 0);

    if (reduced) {
      const immediate = setTimeout(() => setShowNav(true), 0);
      return () => {
        clearTimeout(gTimer);
        clearTimeout(immediate);
      };
    }

    const morphTimer = setTimeout(() => setShowNav(true), 1350);
    return () => {
      clearTimeout(gTimer);
      clearTimeout(morphTimer);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = paletteLinks.map((l) => l.id);
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = activeId;
        let bestRatio = 0;
        for (const id of ids) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (bestRatio > 0) setActiveId(bestId);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [activeId]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "color-scheme") return;
      const next: ThemeMode = e.newValue === "light" ? "light" : "dark";
      applyTheme(next, false);
      setTheme(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const closePalette = useCallback(async () => {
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

  const openPalette = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.removeAttribute("data-closing");
    setQuery("");
    dialog.showModal();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const dialog = dialogRef.current;
        if (dialog?.open) {
          void closePalette();
        } else {
          openPalette();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closePalette, openPalette]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closePalette();
    };
    dialog.addEventListener("cancel", onCancel);

    // Fallback for browsers without <dialog closedby="any">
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
        void closePalette();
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
  }, [closePalette]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
    setTheme(next);
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPages = useMemo(
    () =>
      paletteLinks.filter(
        (l) => !normalizedQuery || l.label.toLowerCase().includes(normalizedQuery) || l.subtitle.toLowerCase().includes(normalizedQuery),
      ),
    [normalizedQuery],
  );
  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          !normalizedQuery ||
          p.name.toLowerCase().includes(normalizedQuery) ||
          p.category.toLowerCase().includes(normalizedQuery) ||
          p.tags.some((t) => t.toLowerCase().includes(normalizedQuery)),
      ),
    [normalizedQuery],
  );

  const navAlias: Record<string, string> = { experience: "about", github: "certifications" };
  const navActiveId = navLinks.some((l) => l.id === activeId) ? activeId : (navAlias[activeId] ?? "hero");

  return (
    <>
      {/* 3-layer progressive top blur veil */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-30 pointer-events-none">
        <div
          className="absolute inset-x-0 top-0 h-[70px] backdrop-blur-md backdrop-saturate-[1.3] mask-fade-b"
        />
        <div
          className="absolute inset-x-0 top-0 h-[120px] backdrop-blur-sm mask-fade-b"
        />
        <div
          className="absolute inset-x-0 top-0 h-[180px] backdrop-blur-[3px] mask-fade-b"
        />
      </div>

      {/* Desktop fixed left logo */}
      <a
        href="#hero"
        aria-label="Back to top"
        className="hidden md:flex fixed top-5 left-6 lg:left-[10%] xl:left-[18%] z-50 h-8 items-center text-foreground transition-transform duration-300 hover:scale-110"
      >
        <BrandLogo className="h-7 w-auto" />
      </a>

      {/* Desktop centered floating pill navbar with greeting-to-nav morph */}
      <nav
        aria-label="Primary navigation"
        className={`hidden md:flex items-center fixed top-4 inset-x-0 mx-auto w-fit z-40 rounded-full bg-[var(--navbar)] backdrop-blur-xl border border-border transition-all duration-500 ${
          scrolled
            ? "shadow-[0_10px_34px_-8px_rgba(0,0,0,0.55),0_4px_12px_-4px_rgba(0,0,0,0.3)]"
            : "shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4),0_2px_8px_-2px_rgba(0,0,0,0.2)]"
        }`}
      >
        {!showNav ? (
          <div className="flex items-center gap-2.5 h-[50px] px-8 text-sm font-medium text-foreground whitespace-nowrap">
            {greeting.isDay ? (
              <Sun className="size-4 text-primary" />
            ) : (
              <Moon className="size-4 text-primary" />
            )}
            <span>{greeting.text}</span>
          </div>
        ) : (
          <ul className="flex items-center gap-1 p-1.5 h-[50px]">
            {navLinks.map((l) => {
              const isActive = navActiveId === l.id;
              return (
                <li key={l.id} className="relative">
                  {isActive && (
                    <>
                      <span className="absolute inset-0 rounded-full bg-foreground/[0.08] dark:bg-white/[0.12] ring-1 ring-border dark:ring-white/[0.08]" />
                      <span className="nav-glow-beam" />
                      <span className="nav-glow-core" />
                    </>
                  )}
                  <a
                    href={l.href}
                    className={`relative z-10 block px-4 lg:px-5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </nav>

      {/* Desktop right fixed command button */}
      <button
        type="button"
        onClick={openPalette}
        aria-label="Open navigation"
        title="Command Palette (Ctrl/⌘ + K)"
        className="hidden md:grid place-items-center fixed top-5 right-6 lg:right-[10%] xl:right-[18%] z-50 size-10 rounded-xl bg-[var(--navbar)] backdrop-blur-xl border border-border text-foreground transition-transform duration-200 hover:scale-105 hover:border-primary/40 cursor-pointer"
      >
        <Command className="size-4" />
      </button>

      {/* Mobile centered glowing pill */}
      <div className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <button
          type="button"
          onClick={openPalette}
          aria-label="Open navigation"
          className="mobile-greeting-bar w-[200px] h-11 rounded-full border border-border flex items-center justify-center gap-2.5 text-foreground shadow-[0_6px_28px_-6px_rgba(0,0,0,0.55)] cursor-pointer"
        >
          {!showNav ? (
            <span className="flex items-center gap-2 text-xs font-medium">
              {greeting.isDay ? <Sun className="size-3.5 text-primary" /> : <Moon className="size-3.5 text-primary" />}
              {greeting.text}
            </span>
          ) : (
            <span className="flex items-center gap-3">
              <BrandLogo className="h-5 w-auto" />
              <Menu className="size-4 text-muted-foreground" />
            </span>
          )}
        </button>
      </div>

      {/* Native top-layer Command Palette modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="cmd-palette-title"
        className="cmd-dialog"
        data-lenis-prevent
      >
        <div className="rounded-2xl border border-border bg-card text-foreground shadow-[0_24px_80px_-16px_rgba(0,0,0,0.75)] overflow-hidden">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Search className="size-4 text-muted-foreground shrink-0" />
            <h1 id="cmd-palette-title" className="sr-only">
              Navigation Command Palette
            </h1>
            <input
              id="cmd-palette-search"
              name="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to a section or project..."
              autoFocus
              aria-label="Search sections and projects"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-[var(--text-3)] focus:outline-none"
            />
            <a
              href="#contact"
              onClick={() => void closePalette()}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-border bg-foreground/[0.04] px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors shrink-0"
            >
              Reach out
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="size-8 grid place-items-center rounded-lg border border-border bg-foreground/[0.04] text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors shrink-0 cursor-pointer"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <button
              type="button"
              onClick={() => void closePalette()}
              aria-label="Close navigation palette"
              className="size-8 grid place-items-center rounded-lg border border-border bg-foreground/[0.04] text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
            {filteredPages.length > 0 && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)] mb-2.5">Pages</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredPages.map((p) => {
                    const isCurrent = activeId === p.id;
                    return (
                      <a
                        key={p.id}
                        href={p.href}
                        onClick={() => void closePalette()}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-colors ${
                          isCurrent
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border bg-foreground/[0.02] hover:bg-foreground/[0.05] text-foreground"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold">{p.label}</p>
                          <p className={`text-xs ${isCurrent ? "text-primary/80" : "text-muted-foreground"}`}>{p.subtitle}</p>
                        </div>
                        <ArrowUpRight className="size-4 shrink-0 opacity-70" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {filteredProjects.length > 0 && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)] mb-2.5">Projects</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {filteredProjects.map((p) => (
                    <a
                      key={p.slug}
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => void closePalette()}
                      className="flex items-center justify-between rounded-xl border border-border bg-foreground/[0.02] hover:bg-foreground/[0.05] hover:border-primary/40 px-3 py-2 text-xs transition-colors"
                    >
                      <span className="font-semibold truncate">{p.name}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-3)] mb-2.5">Connect</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <GithubIcon className="size-3.5" /> GitHub <ArrowUpRight className="size-3" />
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <LinkedinIcon className="size-3.5" /> LinkedIn <ArrowUpRight className="size-3" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <Mail className="size-3.5" /> Email <ArrowUpRight className="size-3" />
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <FileText className="size-3.5" /> Resume <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
