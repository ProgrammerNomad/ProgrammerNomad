"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { PRIMARY_NAV } from "@/lib/navigation";
import { HEADER_COORDINATES } from "@/lib/seo/site-config";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Peak.module.css";

export function SiteHeader({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-canvas/85 backdrop-blur-xl transition-all">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-lime focus:px-4 focus:py-3 focus:text-canvas"
      >
        Skip to content
      </a>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lime/30 to-transparent" />
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          aria-label="Nomad Programmer home"
          className="group -my-1 flex items-center gap-3 rounded-sm py-1 font-mono uppercase tracking-[0.25em] text-paper transition hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className={cn(styles.peak, "size-7 shrink-0 sm:size-9")}
          >
            <circle cx="24" cy="24" r="23" fill="#fff1d2" />
            <circle
              className={styles.sun}
              cx="33"
              cy="17"
              r="6"
              fill="#ef592c"
            />
            <path
              fill="#063237"
              d="M3 33 14 23 19 13 22 12 24 6 29 16 34 21 38 28 45 33A23 23 0 0 1 3 33"
            />
            <path fill="#fff1d2" d="m24 12-1 7-7 9 7-5 2-6 5 5Z" />
            <path
              className={styles.road}
              fill="#fff1d2"
              d="M24 28c8 2-10 4-3 7s9 5 3 10h-8c15-8-4-7 1-12s10-3 7-5"
            />
          </svg>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold">Nomad Programmer</span>
            <span className="hidden text-[10px] tracking-widest text-paper/45 group-hover:text-lime sm:block">
              {HEADER_COORDINATES}
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-2 xl:gap-4 lg:flex"
          aria-label="Primary"
        >
          {PRIMARY_NAV.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "nav-link-animated font-mono text-xs uppercase tracking-wide xl:tracking-widest transition-colors py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime",
                  isActive
                    ? "text-lime font-bold text-glow-lime"
                    : "text-paper/75 hover:text-paper",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          {children}
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md p-2 text-paper lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-paper/10 bg-elevated lg:hidden"
          aria-label="Mobile navigation"
        >
          <Container className="flex flex-col gap-1 py-4">
            {PRIMARY_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={
                  pathname === link.href || pathname.startsWith(`${link.href}/`)
                    ? "page"
                    : undefined
                }
                className="rounded-md px-2 py-3 font-mono text-sm uppercase tracking-widest text-paper hover:bg-canvas hover:text-lime"
              >
                {link.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
