"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/portfolio";

export function HeroProfileImage() {
  const [imgError, setImgError] = useState(false);
  const { prefix, highlight, emoji } = siteConfig.heroNote;

  return (
    <div className="relative flex-none">
      {/* Thin ring around the photo */}
      <div
        className="hero-ring-in h-[200px] w-[200px] rounded-full border p-2 sm:h-[236px] sm:w-[236px] sm:p-[9px]"
        style={{ borderColor: "var(--ring)" }}
      >
        <div className="hero-photo-in relative h-full w-full overflow-hidden rounded-full">
          {!imgError ? (
            <Image
              src={siteConfig.profileImage}
              alt="Sara Park"
              fill
              sizes="236px"
              className="object-cover object-[center_28%]"
              priority
              onError={() => setImgError(true)}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center bg-[var(--muted)] font-display text-3xl text-[var(--muted-foreground)]"
              aria-hidden
            >
              SP
            </div>
          )}
        </div>
      </div>

      {/* Instagram-style note bubble with "thinking" dots */}
      <div
        className="hero-pop absolute -left-2.5 -top-5 whitespace-nowrap rounded-[18px] px-4 py-2.5 text-[11px] text-[var(--muted-foreground)]"
        style={{ background: "var(--note)", boxShadow: "var(--note-shadow)" }}
      >
        {prefix} <span className="text-[var(--accent)]">{highlight}</span> {emoji}
        <span
          aria-hidden
          className="absolute -bottom-[9px] left-[34px] h-3 w-3 rounded-full"
          style={{ background: "var(--note)", boxShadow: "var(--note-shadow)" }}
        />
        <span
          aria-hidden
          className="absolute -bottom-[19px] left-[30px] h-1.5 w-1.5 rounded-full"
          style={{ background: "var(--note)", boxShadow: "var(--note-shadow)" }}
        />
      </div>
    </div>
  );
}
