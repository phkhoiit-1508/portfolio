import type { CSSProperties } from "react";
import { skillList } from "./data";
import { SkillIcon } from "./icons";
import { SectionTitle } from "./ui";

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <SectionTitle>Skills</SectionTitle>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skillList.map((s) => (
            <div
              key={s.name}
              data-skill-card
              className="skill-item group flex flex-col items-center justify-center gap-3 py-6 px-3 rounded-2xl bg-card border border-border cursor-default"
              style={{ "--skill-color": s.color } as CSSProperties}
            >
              {/* Top-center ambient brand-colored radial glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 size-20 rounded-full opacity-20 group-hover:opacity-45 blur-xl transition-opacity duration-300"
                style={{ backgroundColor: s.color }}
              />
              <span
                className="relative z-10 transition-transform duration-300 group-hover:scale-110"
                style={{ color: s.color }}
              >
                <SkillIcon name={s.name} className="size-7" />
              </span>
              <span className="relative z-10 text-xs font-semibold text-muted-foreground group-hover:text-foreground tracking-wide text-center transition-colors">
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
