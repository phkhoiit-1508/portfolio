import { Mail } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, navLinks } from "./data";
import { BrandLogo, GithubIcon, LinkedinIcon } from "./icons";

export function Footer() {
  const social = [
    { label: "GitHub", href: GITHUB, Icon: GithubIcon, external: true },
    { label: "LinkedIn", href: LINKEDIN, Icon: LinkedinIcon, external: true },
    { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail, external: false },
  ];

  return (
    <footer className="relative">
      {/* Top hairline divider with centered rose gradient highlight */}
      <div
        aria-hidden
        className="h-px w-full bg-gradient-to-r from-border via-primary/50 to-border"
      />

      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <a href="#hero" aria-label="Back to top" className="inline-flex items-center text-foreground hover:text-primary transition-colors">
            <BrandLogo className="h-7 w-auto" />
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-[260px]">
            Front-End Developer building accessible, high-quality web interfaces.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">Links</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">Social</p>
          <div className="mt-4 flex gap-3">
            {social.map(({ label, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={label}
                className="size-10 grid place-items-center rounded-xl border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_20px_-6px_rgba(212,84,126,0.45)] transition-all duration-300"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-xs text-[var(--text-3)]">
        © 2026 Pham Hung Khoi. All rights reserved.
      </div>
    </footer>
  );
}
