"use client";

import { useEffect, useRef, useState } from "react";

const HCMC_PARTS = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Ho_Chi_Minh",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  weekday: "short",
  day: "numeric",
  hour12: false,
});

function getHcmcTime(date: Date) {
  const parts = HCMC_PARTS.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  const second = Number(get("second"));
  const weekday = get("weekday").toUpperCase();
  const day = get("day");
  return { hour, minute, second, weekday, day };
}

function getLunarPhaseOffset(date: Date): number {
  const synodicMonth = 29.53058867;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const diffDays = (date.getTime() - knownNewMoon) / 86400000;
  const cycle = ((diffDays % synodicMonth) + synodicMonth) % synodicMonth;
  const phase = cycle / synodicMonth; // 0 = new, 0.5 = full
  return Math.cos(phase * Math.PI * 2) * 8.5;
}

export function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Tick only while visible; the display:none duplicate never intersects.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    const tick = () => {
      setNow(new Date());
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const hcmc = now ? getHcmcTime(now) : null;
  const ms = now ? now.getMilliseconds() : 0;
  const s = hcmc ? hcmc.second + ms / 1000 : 0;
  const m = hcmc ? hcmc.minute + s / 60 : 10;
  const h = hcmc ? (hcmc.hour % 12) + m / 60 : 10;
  const moonShift = now ? getLunarPhaseOffset(now) : 4;

  return (
    <div ref={rootRef} className="relative rounded-full p-2.5 bg-[var(--background)] shadow-[0_0_50px_-14px_rgba(212,84,126,0.32)]">
      <div className="relative aspect-square w-[250px] sm:w-[270px] rounded-full p-[6px] bg-[conic-gradient(from_200deg,#3d3d3d,#a3a3a3,#242424,#c7c7c7,#3d3d3d)] shadow-[0_18px_48px_-12px_rgba(0,0,0,0.85)]">
        <div className="relative size-full rounded-full p-[3px] bg-[conic-gradient(from_40deg,#1a1a1a,#555,#111,#666,#1a1a1a)]">
          <div className="relative size-full rounded-full bg-[radial-gradient(circle_at_50%_38%,#171717,#050505_78%)] border border-black">
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full">
              {Array.from({ length: 12 }, (_, i) =>
                i === 0 ? (
                  <g key={i} fill="#f4f4f5">
                    <rect x="95.5" y="12" width="3" height="14" rx="1" />
                    <rect x="101.5" y="12" width="3" height="14" rx="1" />
                  </g>
                ) : i % 3 === 0 ? (
                  <g key={i} transform={`rotate(${i * 30} 100 100)`}>
                    <rect x="98" y="12" width="4" height="14" rx="1.2" fill="#f4f4f5" />
                  </g>
                ) : (
                  <g key={i} transform={`rotate(${i * 30} 100 100)`}>
                    <path d="M100 13 L103.6 23 L96.4 23 Z" fill="#e4e4e7" />
                    <rect x="99" y="23" width="2" height="5" fill="#e4e4e7" />
                  </g>
                ),
              )}
              {Array.from({ length: 60 }, (_, i) =>
                i % 5 ? (
                  <line
                    key={i}
                    x1="100"
                    y1="7"
                    x2="100"
                    y2="10"
                    stroke="#52525b"
                    strokeWidth=".65"
                    transform={`rotate(${i * 6} 100 100)`}
                  />
                ) : null,
              )}

              {/* moon phase sub-dial */}
              <text x="61" y="79" fontSize="3.8" fill="#a1a1aa" textAnchor="middle" letterSpacing=".6">
                MOON
              </text>
              <circle cx="61" cy="98" r="14.5" fill="#09090b" stroke="#2e2e32" strokeWidth=".9" />
              <clipPath id="moon-subdial-clip">
                <circle cx="61" cy="98" r="10.5" />
              </clipPath>
              <g clipPath="url(#moon-subdial-clip)">
                <circle cx="61" cy="98" r="8.5" fill="#e4e4e7" />
                <circle cx={61 + moonShift} cy="96.5" r="8.5" fill="#09090b" />
              </g>

              {/* day & date window (HCMC time) */}
              <text x="138" y="83" fontSize="3.8" fill="#a1a1aa" textAnchor="middle" letterSpacing=".6">
                {hcmc?.weekday ?? ""}
              </text>
              <rect x="129.5" y="87.5" width="17" height="13" rx="2" fill="#09090b" stroke="#3f3f46" strokeWidth=".9" />
              <text x="138" y="96.5" fontSize="7.2" fill="#f4f4f5" textAnchor="middle" fontWeight="700">
                {hcmc?.day ?? ""}
              </text>

              {/* Fixed Ho Chi Minh City GMT+7 */}
              <text x="100" y="139" fontSize="4.1" fill="#a1a1aa" textAnchor="middle" letterSpacing="1" fontWeight="600">
                HO CHI MINH
              </text>
              <text x="100" y="146" fontSize="3.3" fill="#71717a" textAnchor="middle" letterSpacing=".8">
                GMT+7
              </text>

              {/* hands */}
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="54"
                stroke="#fafafa"
                strokeWidth="3.4"
                strokeLinecap="round"
                transform={`rotate(${h * 30} 100 100)`}
              />
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="29"
                stroke="#fafafa"
                strokeWidth="2.3"
                strokeLinecap="round"
                transform={`rotate(${m * 6} 100 100)`}
              />
              <line
                x1="100"
                y1="113"
                x2="100"
                y2="21"
                stroke="#d4547e"
                strokeWidth=".9"
                strokeLinecap="round"
                transform={`rotate(${s * 6} 100 100)`}
              />
              <circle cx="100" cy="100" r="3.6" fill="#fafafa" />
              <circle cx="100" cy="100" r="1.4" fill="#d4547e" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
