"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site, waLink } from "@/lib/site";
import { IconClose, IconMenu } from "./Icons";

function normalize(p: string) {
  return p.endsWith("/") ? p : `${p}/`;
}

export default function Header() {
  const pathname = normalize(usePathname() || "/");
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — Beranda`}>
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-gold-400/60 font-serif text-lg font-bold text-gold-300">
            MG
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-semibold text-white">{site.name}</span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-gold-300/80">
              {site.location}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navLinks.map((l) => {
            const active = pathname === normalize(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  active ? "text-gold-300" : "text-navy-100 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold ml-3 !px-5 !py-2.5">
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg text-white lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy-950 lg:hidden" aria-label="Navigasi seluler">
          <div className="container-x flex flex-col py-3">
            {navLinks.map((l) => {
              const active = pathname === normalize(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`border-b border-white/5 py-3 text-base ${
                    active ? "text-gold-300" : "text-navy-100"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-gold mt-4">
              Hubungi via WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
