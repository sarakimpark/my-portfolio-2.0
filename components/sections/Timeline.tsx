"use client";

import { siteConfig, storyIntro, storyTimeline } from "@/data/portfolio";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

/** Story-style, single-column timeline (oldest first). Content lives in data/portfolio.ts. */
export function Timeline() {
  return (
    <section className="px-6 pb-28 pt-36" aria-labelledby="timeline-heading">
      <div className="mx-auto max-w-[712px]">
        <AnimatedSection>
          <h1
            id="timeline-heading"
            className="m-0 font-display text-[44px] font-normal leading-[1.1] tracking-[0.06em] text-[var(--foreground)]"
          >
            experiences
          </h1>
          <p className="mt-3.5 font-display text-lg font-light italic leading-snug text-[var(--muted-foreground)] sm:text-xl">
            {storyIntro}
          </p>
        </AnimatedSection>

        <ol className="relative mt-14 list-none p-0">
          {/* Vertical line */}
          <span
            aria-hidden
            className="absolute bottom-3 left-[5px] top-3 w-px bg-[var(--border)]"
          />

          {storyTimeline.map((entry) => (
            <li key={entry.id} className="relative pb-11 pl-11">
              {/* Dot: filled for the current entry, outlined otherwise */}
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-[var(--foreground)] ${
                  entry.current ? "bg-[var(--foreground)]" : "bg-[var(--background)]"
                }`}
              />
              <AnimatedSection duration={0.6}>
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.3em] text-[var(--muted-foreground)]">
                    {entry.category}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--muted-foreground)]">
                    {entry.period}
                  </span>
                </div>
                <h2 className="mt-3.5 font-display text-2xl font-normal leading-tight text-[var(--foreground)]">
                  {entry.title}
                </h2>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">
                  {entry.context}
                </p>
                <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.7] text-[var(--foreground)]/85">
                  {entry.story}
                </p>
              </AnimatedSection>
            </li>
          ))}
        </ol>

        <div className="pl-11">
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full border border-[var(--foreground)] px-7 text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--foreground)] transition hover:opacity-70"
          >
            Full resume ↗
          </a>
        </div>
      </div>
    </section>
  );
}
