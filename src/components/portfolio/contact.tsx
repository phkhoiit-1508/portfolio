"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN } from "./data";
import { GithubIcon, LinkedinIcon } from "./icons";
import { SectionTitle } from "./ui";

const PARTICLES = [
  { left: "14%", top: "24%", size: 5, dur: "6.5s", delay: "0s" },
  { left: "84%", top: "20%", size: 4, dur: "7.2s", delay: "1.1s" },
  { left: "22%", top: "74%", size: 4, dur: "5.8s", delay: "0.6s" },
  { left: "78%", top: "76%", size: 5, dur: "6.8s", delay: "1.5s" },
  { left: "50%", top: "14%", size: 3.5, dur: "7.5s", delay: "0.9s" },
];

export function Contact() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnouncementRef = useRef("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const report = (ok: boolean) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCopyState(ok ? "copied" : "failed");

    let message = ok ? "Copied" : "Copy failed";
    if (message === lastAnnouncementRef.current) {
      message += "\u00A0";
    }
    lastAnnouncementRef.current = message;
    setStatusMessage(message);

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      setStatusMessage("");
    }, 3000);
  };

  const legacyCopy = (text: string): boolean => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText =
      "position:fixed;inset-block-start:0;opacity:0;-webkit-user-select:text;user-select:text";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  };

  const handleCopy = async () => {
    const target = document.getElementById("contact-email-target");
    const text = target?.innerText.trim() || EMAIL;
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Clipboard timeout")), 150)),
      ]);
      report(true);
    } catch {
      report(legacyCopy(text));
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <SectionTitle sub="Let's turn your next idea into something real">Ready to Connect?</SectionTitle>
      <div className="max-w-6xl mx-auto px-6">
        <div
          data-reveal
          className="contact-cta-card relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-16 md:py-24 text-center transition-[border-color,box-shadow] duration-500 hover:border-primary/30 hover:shadow-[0_0_80px_-20px_rgba(212,84,126,0.28)]"
        >
          {/* Diagonal rose corner washes */}
          <div
            aria-hidden
            className="contact-wash pointer-events-none absolute inset-0"
          />

          {/* Floating pink bokeh particles */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="float-particle absolute rounded-full bg-primary/45 blur-[1px]"
                style={
                  {
                    left: p.left,
                    top: p.top,
                    width: p.size,
                    height: p.size,
                    "--float-dur": p.dur,
                    "--float-delay": p.delay,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tight leading-[1.1] text-foreground">
              From idea to{" "}
              <span className="gradient-text drop-shadow-[0_0_24px_rgba(212,84,126,0.55)]">impact</span>
            </h3>
            <p className="mt-4 text-sm md:text-lg font-bold uppercase tracking-wide text-muted-foreground">
              Let&apos;s build something real.
            </p>

            {/* Primary CTA + 1-Click Copy Email */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-border bg-card px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-500 hover:border-primary/45 hover:text-primary hover:shadow-[0_0_60px_-12px_rgba(212,84,126,0.4)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,84,126,0.16),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="relative z-10">Get in Touch</span>
                <ArrowRight className="relative z-10 size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <span className="relative inline-flex items-center">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  data-copied={copyState === "copied" ? "" : undefined}
                  data-failed={copyState === "failed" ? "" : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-[var(--bg-secondary)] px-5 py-3 text-sm font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-pointer"
                >
                  {copyState === "copied" ? (
                    <Check className="size-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                  <span id="contact-email-target">{EMAIL}</span>
                </button>
                <span
                  role="status"
                  className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold shadow-lg transition-opacity duration-200 ${
                    statusMessage ? "opacity-100" : "opacity-0"
                  } ${copyState === "failed" ? "text-rose-400" : "text-emerald-400"}`}
                >
                  {statusMessage}
                </span>
              </span>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.02] px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                <LinkedinIcon className="size-3.5" /> LinkedIn
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.02] px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                <GithubIcon className="size-3.5" /> GitHub
              </a>
            </div>

            <p className="mt-7 text-sm text-[var(--text-3)]">Open to Front-End &amp; Full-Stack internships</p>
            <p className="mt-2 mx-auto max-w-sm text-sm text-[var(--text-3)]">
              I build accessible, high-quality web interfaces with React, Next.js, and TypeScript.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
