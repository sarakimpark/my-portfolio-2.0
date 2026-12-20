import { siteConfig, socialLinks } from "@/data/portfolio";
import { HeroProfileImage } from "@/components/sections/HeroProfileImage";
import { Typewriter } from "@/components/sections/Typewriter";

const linkedIn = socialLinks.find((link) => link.icon === "linkedin");

const buttonBase =
  "flex h-12 items-center justify-center rounded-full text-[11px] font-bold uppercase tracking-[0.3em] transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-24 pt-32"
    >
      <div aria-hidden className="hero-sheen hero-sheen-top" />
      <div aria-hidden className="hero-sheen hero-sheen-bottom" />

      <div className="relative flex w-full max-w-[900px] flex-col gap-12">
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
          <HeroProfileImage />

          <div className="flex min-w-0 flex-[0_1_auto] flex-col gap-5 max-sm:w-full max-sm:items-center max-sm:text-center">
            <h1 className="hero-track-in m-0 font-display text-[clamp(32px,4vw,52px)] font-normal lowercase leading-[1.1] tracking-[0.18em]">
              {siteConfig.name}
            </h1>

            <Typewriter />

            <dl
              className="hero-fade-up mt-1.5 flex flex-wrap gap-x-10 gap-y-4 max-sm:justify-center"
              style={{ animationDelay: "0.55s" }}
            >
              {siteConfig.heroFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1.5 max-sm:items-center">
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--muted-foreground)]">
                    {fact.label}
                  </dt>
                  <dd className="m-0 inline-flex items-center gap-2.5 font-display text-lg">
                    {"indicator" in fact && fact.indicator && (
                      <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-[var(--accent)]" />
                    )}
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div
              className="hero-fade-up flex flex-col gap-3 max-sm:items-center"
              style={{ animationDelay: "0.65s" }}
            >
              <p className="m-0 text-[13px] font-semibold tracking-[0.05em] text-[var(--muted-foreground)]">
                {siteConfig.heroBio}
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2.5 self-start text-[13px] max-sm:self-center font-semibold tracking-[0.05em] transition hover:opacity-60"
              >
                <svg
                  aria-hidden
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <span className="underline decoration-[var(--border)] underline-offset-4">
                  {siteConfig.email}
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-px">
          <div className="hero-line-grow absolute inset-0 bg-[var(--foreground)] opacity-55" />
        </div>

        <div
          className="hero-fade-up grid grid-cols-1 gap-3.5 sm:grid-cols-2"
          style={{ animationDelay: "0.7s" }}
        >
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} bg-[var(--foreground)] text-[var(--background)]`}
          >
            Download Resume
          </a>
          {linkedIn && (
            <a
              href={linkedIn.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} border border-[var(--foreground)]`}
            >
              LinkedIn ↗
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
