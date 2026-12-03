"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experiences" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

function linkClass(active: boolean, block = false) {
  return `${block ? "block py-1 " : ""}text-[11px] font-semibold uppercase tracking-[0.35em] transition ${
    active
      ? "text-[var(--foreground)]"
      : "text-[var(--foreground)]/75 hover:text-[var(--foreground)]"
  }`;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={`hero-fade-up fixed left-0 right-0 top-0 z-50 transition-colors ${
        isHome && !open ? "bg-transparent" : "bg-[var(--background)]/80 backdrop-blur-md"
      }`}
      style={{ animationDelay: "0.1s", animationDuration: "0.6s" }}
    >
      <div className="flex items-center justify-between px-6 py-5 sm:px-14 sm:py-7">
        <Link
          href="/"
          aria-label="SKP, home"
          className="font-display text-2xl tracking-[0.3em] text-[var(--foreground)] transition hover:opacity-60"
        >
          SKP
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden sm:mr-4 sm:block" aria-label="Main">
            <ul className="flex gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass(pathname === link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center sm:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span className="text-[var(--foreground)]">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="px-6 pb-6 sm:hidden" aria-label="Main">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={linkClass(pathname === link.href, true)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
