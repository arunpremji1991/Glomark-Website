"use client";

import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localeHref, isRtl } from "@/lib/i18n";
import { HeroCanvas } from "@/components/hero/HeroCanvas";
import { GlomarkMark } from "@/components/GlomarkMark";

export function Hero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Pick<Dictionary, "home" | "common">;
}) {
  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-ink">
      <HeroCanvas mirrored={isRtl(locale)} />
      {/* Wash to keep hero text readable over the scene at any device. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,20,0.35) 0%, rgba(10,10,20,0.15) 40%, rgba(10,10,20,0.85) 100%)",
        }}
      />

      <div className="container-x relative z-10 pt-28 pb-24">
        <div className="rise mb-7 flex items-center gap-2.5">
          <GlomarkMark className="h-4 w-auto text-lime" title="" />
          <p className="eyebrow">{dict.home.heroEyebrow}</p>
        </div>

        <h1 className="max-w-4xl font-display text-[13vw] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.5rem] balance">
          <span
            className="rise block text-cream"
            style={{ animationDelay: "0.08s" }}
          >
            {dict.home.heroTitleLead}
          </span>
          <span
            className="rise block text-lime"
            style={{ animationDelay: "0.2s" }}
          >
            {dict.home.heroTitleAccent}.
          </span>
        </h1>

        <p
          className="rise mt-7 max-w-xl text-lg leading-relaxed text-cream/75 pretty"
          style={{ animationDelay: "0.34s" }}
        >
          {dict.home.heroSub}
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "0.46s" }}
        >
          <Link
            href={localeHref(locale, "/contact")}
            className="inline-flex items-center rounded-full bg-lime px-7 py-3.5 text-[0.95rem] font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {dict.home.heroCtaPrimary}
          </Link>
          <Link
            href={localeHref(locale, "/services")}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[0.95rem] font-medium text-cream/90 transition-colors hover:border-lime/50 hover:text-lime"
          >
            {dict.home.heroCtaSecondary}
          </Link>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-8 z-10 hidden justify-center sm:flex"
      >
        <div className="flex flex-col items-center gap-2 text-cream/55">
          <span className="text-[0.68rem] uppercase tracking-eyebrow">
            {dict.common.scroll}
          </span>
          <span className="h-8 w-px animate-pulse bg-gradient-to-b from-lime/70 to-transparent" />
        </div>
      </div>
    </section>
  );
}
