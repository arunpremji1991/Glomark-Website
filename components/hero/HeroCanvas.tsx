"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    // Refuse software rendering (no usable graphics card): drawing the scene
    // on the processor makes the whole page sluggish.
    return !!canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
  } catch {
    return false;
  }
}

/** Lightweight, best-effort "should we run the heavy WebGL hero" check.
 *  Mobile / low-power / reduced-motion / no-WebGL devices get the static
 *  fallback instead — this is a capability gate, not a UA sniff. */
function shouldRunWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.deviceMemory && nav.deviceMemory < 4) return false;
  if (nav.connection?.saveData) return false;
  if (
    nav.connection?.effectiveType &&
    /2g/.test(nav.connection.effectiveType)
  )
    return false;

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isNarrow = window.innerWidth < 768;
  if (isCoarsePointer && isNarrow) return false;

  // Last, because creating a WebGL context is slow: phones and the other
  // cases above never need to try.
  return supportsWebGL();
}

/** Static, brand-true substitute for phones/low-power devices and
 *  prefers-reduced-motion: a soft indigo-to-ink field with the lime arcs
 *  rendered as gentle CSS gradients — no motion required. */
function StaticHeroFallback({ mirrored = false }: { mirrored?: boolean }) {
  const x = mirrored ? 22 : 78;
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{
        background:
          `radial-gradient(60% 50% at ${x}% 20%, rgba(184,212,68,0.16), transparent 60%),` +
          "radial-gradient(70% 60% at 15% 85%, rgba(91,87,196,0.28), transparent 60%)," +
          "linear-gradient(180deg, #0a0a14 0%, #101024 60%, #0a0a14 100%)",
      }}
    />
  );
}

export function HeroCanvas({ mirrored = false }: { mirrored?: boolean }) {
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");

  useEffect(() => {
    // Wait for the page to finish loading and go quiet before starting the 3D
    // scene, so it never competes with the text and images.
    let idle: number | undefined;
    let timer: number | undefined;
    const start = () => setMode(shouldRunWebGL() ? "webgl" : "static");
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(start, { timeout: 3000 });
      } else {
        timer = globalThis.setTimeout(start, 1200) as unknown as number;
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <StaticHeroFallback mirrored={mirrored} />
      {mode === "webgl" ? (
        <div className="absolute inset-0 opacity-0 animate-[fade-up_1.2s_ease_forwards]">
          <HeroScene mirrored={mirrored} />
        </div>
      ) : null}
    </div>
  );
}
