import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { achievements } from "./data";
import { TiltSpotlightCard } from "./spotlight";
import { SectionTitle, card, icons } from "./ui";

export function Achievements() {
  const hasOddTail = achievements.length % 2 === 1;

  return (
    <section id="certifications" className="py-20 md:py-28 overflow-x-clip">
      <SectionTitle>Certifications</SectionTitle>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon];
          const isOddLast = hasOddTail && i === achievements.length - 1;
          const isFeatured = i === 0;
          const dir = i % 2 === 0 ? "left" : "right";

          const content = (
            <TiltSpotlightCard
              spotlightColor={`${a.color}24`}
              className={`achievement-card group h-full ${card} p-7`}
              style={{ "--accent-c": a.color } as CSSProperties}
            >
              <div className="relative z-10 flex gap-5">
                <span
                  className="size-11 shrink-0 grid place-items-center rounded-xl"
                  style={{
                    background: `${a.color}1f`,
                    color: a.color,
                    boxShadow: `0 0 24px -6px ${a.color}80`,
                  }}
                >
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`font-bold leading-snug text-foreground ${isFeatured ? "achievement-shimmer-title" : ""}`}>
                      {a.title}
                    </h3>
                    {a.href && (
                      <ArrowUpRight
                        className="size-4 shrink-0 mt-0.5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        style={{ color: a.color }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-xs font-medium mt-1" style={{ color: a.color }}>
                    {a.org}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground mt-3">{a.desc}</p>
                </div>
              </div>
            </TiltSpotlightCard>
          );

          const colClass = isOddLast ? "md:col-span-2 md:w-1/2 md:mx-auto" : "";

          return a.href ? (
            <a
              key={a.title}
              href={a.href}
              target="_blank"
              rel="noreferrer"
              data-reveal
              data-reveal-dir={dir}
              className={`block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${colClass}`}
            >
              {content}
            </a>
          ) : (
            <div key={a.title} data-reveal data-reveal-dir={dir} className={colClass}>
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
