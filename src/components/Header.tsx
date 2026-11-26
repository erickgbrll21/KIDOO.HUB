"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONTACT, NAV } from "@/lib/site";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4">
      <div className="relative mx-auto max-w-7xl">
        <div className="relative z-50 flex h-[60px] items-center justify-between rounded-2xl border border-white/10 bg-moss/95 pr-2 pl-5 shadow-[0_20px_50px_-25px_rgb(0_0_0/0.5)] backdrop-blur-xl">
          <Link href="/" aria-label="Kidoo Hub — início" onClick={() => setMobileOpen(false)}>
            <img src="/marca/kidoo-wordmark-branco.svg" alt="Kidoo Hub" className="h-8 w-auto sm:h-9" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Kidoo Hub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10"
            >
              <InstagramIcon />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((aberto) => !aberto)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-white transition-transform ${mobileOpen ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-4 bg-white transition-transform ${mobileOpen ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="relative z-50 mt-2 rounded-2xl border border-white/10 bg-moss-deep p-3 text-white shadow-2xl lg:hidden">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 items-center rounded-xl px-3 py-3.5 font-display text-lg font-semibold"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
