"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, FolderGit2, Star, Users } from "lucide-react";
import { GITHUB, GITHUB_USERNAME } from "./data";
import { GithubIcon } from "./icons";
import { SpotlightCard } from "./spotlight";
import { SectionTitle, card } from "./ui";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubSummary {
  totalContributions: number | null;
  contributions: ContributionDay[];
  publicRepos: number | null;
  stars: number | null;
  followers: number | null;
}

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-foreground/[0.06]",
  1: "bg-[#d4547e]/30",
  2: "bg-[#d4547e]/55",
  3: "bg-[#d4547e]/80",
  4: "bg-[#d4547e]",
};

export function GitHubActivityCard({ data }: { data: GitHubSummary }) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  const weeks = useMemo(() => {
    const days = data.contributions.slice(-364);
    if (days.length === 0) return [];
    // Pad so row 0 is Sunday, matching GitHub's calendar.
    const pad = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const cells: Array<ContributionDay | null> = [...Array<null>(pad).fill(null), ...days];
    const cols: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < cells.length; i += 7) {
      cols.push(cells.slice(i, i + 7));
    }
    return cols;
  }, [data.contributions]);

  const statItems = [
    { label: "Repositories", value: data.publicRepos, color: "#d4547e", Icon: FolderGit2 },
    { label: "GitHub Stars", value: data.stars, color: "#f59e0b", Icon: Star },
    { label: "Followers", value: data.followers, color: "#3b82f6", Icon: Users },
  ];

  return (
    <section id="github" className="py-20 md:py-28">
      <SectionTitle sub={`Live GitHub activity for @${GITHUB_USERNAME}`}>Code &amp; Contributions</SectionTitle>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: 52-week Contribution Heatmap */}
        <SpotlightCard
          data-reveal
          data-reveal-dir="left"
          className={`${card} lg:col-span-9 p-6 md:p-7 flex flex-col justify-between`}
          spotlightColor="rgba(212, 84, 126, 0.14)"
        >
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-5">
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              <GithubIcon className="size-4 text-primary" />
              <span>@{GITHUB_USERNAME}</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" />
            </a>
            <p className="text-xs font-medium text-muted-foreground">
              {hovered ? (
                <span>
                  <strong className="text-foreground">{hovered.count}</strong> contributions on {hovered.date}
                </span>
              ) : (
                <span>
                  <strong className="text-foreground">{data.totalContributions?.toLocaleString() ?? "—"}</strong> contributions in the last year
                </span>
              )}
            </p>
          </div>

          {/* Heatmap grid */}
          <div className="relative z-10 overflow-x-auto pb-2">
            {weeks.length > 0 ? (
              <div className="inline-flex gap-[2.5px] min-w-max">
                {weeks.map((week, wi) => (
                  <div key={wi} className="grid grid-rows-7 gap-[2.5px]">
                    {week.map((day, di) =>
                      day === null ? (
                        <span key={`pad-${di}`} aria-hidden className="size-[9.5px] sm:size-[10px] xl:size-[11px]" />
                      ) : (
                      <button
                        key={day.date}
                        type="button"
                        title={`${day.count} contributions on ${day.date}`}
                        aria-label={`${day.count} contributions on ${day.date}`}
                        onMouseEnter={() => setHovered(day)}
                        onFocus={() => setHovered(day)}
                        onMouseLeave={() => setHovered(null)}
                        className={`size-[9.5px] sm:size-[10px] xl:size-[11px] rounded-[2.5px] transition-transform duration-150 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-primary ${LEVEL_COLORS[day.level]}`}
                      />
                      ),
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-28 grid place-items-center rounded-xl border border-dashed border-border text-xs text-muted-foreground">
                Contribution graph temporarily unavailable — visit @{GITHUB_USERNAME} on GitHub.
              </div>
            )}
          </div>

          <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] text-[var(--text-3)]">
            <span>
              {hovered
                ? `${hovered.count} contributions on ${hovered.date}`
                : "Contribution activity on GitHub"}
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span key={lvl} className={`size-[10px] rounded-[2px] ${LEVEL_COLORS[lvl]}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </SpotlightCard>

        {/* Right: 3 Stacked GitHub Stat Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          {statItems.map(({ label, value, color, Icon }, idx) => (
            <SpotlightCard
              key={label}
              data-reveal
              data-reveal-dir="right"
              data-reveal-delay={String(idx * 0.06)}
              spotlightColor={`${color}26`}
              className={`${card} p-5 flex items-center justify-between overflow-hidden`}
              style={{ "--accent-c": color } as CSSProperties}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 size-24 rounded-full blur-2xl opacity-25"
                style={{ backgroundColor: color }}
              />
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{value ?? "—"}</p>
              </div>
              <span
                className="relative z-10 size-10 grid place-items-center rounded-xl"
                style={{ backgroundColor: `${color}1f`, color }}
              >
                <Icon className="size-4" />
              </span>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
