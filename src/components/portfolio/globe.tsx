"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe, { type Globe } from "cobe";

export function GlobeCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerDelta = useRef(0);
  const phiRef = useRef(2.85);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const isDarkTheme = () => document.documentElement.classList.contains("dark");
    let lastDark = isDarkTheme();
    let width = Math.max(240, wrap.offsetWidth);
    let globe: Globe | null = null;
    let raf = 0;

    const buildGlobe = () => {
      globe?.destroy();
      const dark = lastDark;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: width * dpr,
          height: width * dpr,
          phi: phiRef.current,
          theta: 0.18,
          dark: dark ? 1 : 0,
          diffuse: 1.25,
          mapSamples: 14000,
          mapBrightness: dark ? 6 : 3.2,
          baseColor: dark ? [0.16, 0.16, 0.19] : [0.88, 0.88, 0.91],
          markerColor: [0.831, 0.329, 0.494],
          glowColor: dark ? [0.42, 0.16, 0.26] : [0.94, 0.82, 0.87],
          markers: [
            { location: [10.8231, 106.6297], size: 0.085, color: [0.831, 0.329, 0.494] },
            { location: [1.3521, 103.8198], size: 0.04, color: [0.88, 0.48, 0.61] },
            { location: [35.6762, 139.6503], size: 0.04, color: [0.88, 0.48, 0.61] },
            { location: [51.5072, -0.1276], size: 0.035, color: [0.88, 0.48, 0.61] },
            { location: [37.7749, -122.4194], size: 0.035, color: [0.88, 0.48, 0.61] },
          ],
        });
        setWebglReady(true);
      } catch {
        globe = null;
        setWebglReady(false);
      }
    };

    buildGlobe();

    const tick = () => {
      if (globe) {
        if (pointerInteracting.current === null) {
          phiRef.current += 0.004;
        }
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        globe.update({
          phi: phiRef.current + pointerDelta.current,
          width: width * dpr,
          height: width * dpr,
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width;
      if (next && Math.abs(next - width) > 2) {
        width = Math.max(240, next);
      }
    });
    ro.observe(wrap);

    // Lenis toggles other <html> classes while scrolling; rebuild only when the theme changes.
    const mo = new MutationObserver(() => {
      const dark = isDarkTheme();
      if (dark === lastDark) return;
      lastDark = dark;
      buildGlobe();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      globe?.destroy();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-[280px] sm:w-[310px] select-none cursor-grab active:cursor-grabbing"
      onPointerDown={(e) => {
        pointerInteracting.current = e.clientX;
      }}
      onPointerUp={() => {
        pointerInteracting.current = null;
        phiRef.current += pointerDelta.current;
        pointerDelta.current = 0;
      }}
      onPointerLeave={() => {
        if (pointerInteracting.current !== null) {
          pointerInteracting.current = null;
          phiRef.current += pointerDelta.current;
          pointerDelta.current = 0;
        }
      }}
      onPointerMove={(e) => {
        if (pointerInteracting.current !== null) {
          pointerDelta.current = (e.clientX - pointerInteracting.current) * 0.006;
        }
      }}
    >
      {/* Subtle dotted radial orb fallback if WebGL is unavailable */}
      <div
        aria-hidden
        className={`globe-fallback absolute inset-4 rounded-full shadow-[inset_-24px_-24px_60px_rgba(0,0,0,0.65),0_0_70px_-18px_rgba(212,84,126,0.35)] transition-opacity duration-500 ${
          webglReady ? "opacity-30" : "opacity-100"
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D globe highlighting Ho Chi Minh City"
        className="relative z-10 size-full"
      />
    </div>
  );
}
