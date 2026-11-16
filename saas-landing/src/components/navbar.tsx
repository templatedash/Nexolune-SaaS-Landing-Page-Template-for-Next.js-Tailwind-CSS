"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Close, LogoMark, Menu } from "./icons";

/** Floating pill navigation that sits on top of the dark hero. */
export function Navbar() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape or when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Fixed promo bar: product title centered with a Buy Now link. */}
      <div className="flex items-center justify-center gap-3 bg-lime px-4 py-2 text-ink">
        <p className="min-w-0 truncate text-center text-xs font-semibold sm:text-sm">
          Nexolune - SaaS Landing Page Template for Next.js &amp; Tailwind CSS
        </p>
        <a
          href="https://templatedash.com/product/nexolune-saas-landing-page-template-for-next-js-tailwind-css"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-lg bg-ink px-3 py-1 text-xs font-semibold text-cream transition hover:bg-forest sm:text-sm"
        >
          Buy Now
        </a>
      </div>

      <div className="px-4 pt-3">
        <nav className="mx-auto flex max-w-3xl items-center justify-between rounded-2xl border border-white/10 bg-ink/80 py-2 pl-4 pr-2 text-cream shadow-2xl shadow-black/20 backdrop-blur-lg">
          <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
            <LogoMark className="h-7 w-7 text-cream" />
            <span className="font-display text-lg font-bold tracking-tight">{site.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-lg px-3 py-2 text-sm text-cream/70 transition hover:bg-white/10 hover:text-cream">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#pricing" className="hidden rounded-xl bg-lime px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#d6f78a] md:inline-flex">
            Try it free
          </a>

          <button
            type="button"
            className="rounded-xl p-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div id="mobile-menu" className="mx-auto mt-2 max-w-3xl rounded-2xl border border-white/10 bg-ink p-3 text-cream shadow-2xl shadow-black/30 md:hidden">
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-cream/80 hover:bg-white/10">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#pricing" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-lime px-4 py-3 text-center font-semibold text-ink">
              Try it free
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
