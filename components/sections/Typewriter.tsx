"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/data/portfolio";

const PHRASES = siteConfig.heroPhrases;
const START_DELAY_MS = 700;
const TYPE_MS = 80;
const DELETE_MS = 50;
const PAUSE_AFTER_TYPE_MS = 1800;
const PAUSE_AFTER_DELETE_MS = 400;

export function Typewriter() {
  const [started, setStarted] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // With reduced motion, CSS shows the first phrase statically instead.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeout = setTimeout(() => setStarted(true), START_DELAY_MS);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!started) return;
    const phrase = PHRASES[phraseIndex];

    if (!isDeleting) {
      if (displayText.length < phrase.length) {
        const timeout = setTimeout(() => {
          setDisplayText(phrase.slice(0, displayText.length + 1));
        }, TYPE_MS);
        return () => clearTimeout(timeout);
      }
      const timeout = setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE_MS);
      return () => clearTimeout(timeout);
    }

    if (displayText.length > 0) {
      const timeout = setTimeout(() => {
        setDisplayText(displayText.slice(0, -1));
      }, DELETE_MS);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % PHRASES.length);
    }, PAUSE_AFTER_DELETE_MS);
    return () => clearTimeout(timeout);
  }, [started, phraseIndex, displayText, isDeleting]);

  return (
    <p
      className="hero-fade-up m-0 flex min-h-[1.5em] items-center text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--foreground)]"
      style={{ animationDelay: "0.45s" }}
    >
      {/* Screen readers hear the full list once, not every keystroke */}
      <span className="sr-only">{PHRASES.join(", ")}</span>
      <span aria-hidden className="motion-reduce:hidden">{displayText}</span>
      <span aria-hidden className="hidden motion-reduce:inline">{PHRASES[0]}</span>
      <span
        aria-hidden
        className="animate-cursor-blink ml-1 inline-block h-[1.3em] w-px bg-[var(--accent)]"
      />
    </p>
  );
}
