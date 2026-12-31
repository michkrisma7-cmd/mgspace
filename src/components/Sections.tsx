import Link from "next/link";
import type { ReactNode } from "react";
import { waLink } from "@/lib/site";
import { facilityIcon } from "./Icons";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-navy-500/20 blur-3xl" />
      <div className="container-x relative py-16 sm:py-20 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        <div className="gold-rule mt-6" />
        {children && <div className="mt-6 max-w-2xl text-base leading-relaxed text-navy-200 sm:text-lg">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">{title}</h2>
      <div className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} />
      {children && <div className="mt-5 leading-relaxed text-navy-600">{children}</div>}
    </div>
  );
}

export function FacilityList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((f) => {
        const Icon = facilityIcon(f);
        return (
          <li
            key={f}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
              dark ? "border-white/10 bg-white/5 text-white" : "border-navy-100 bg-navy-50/50 text-navy-800"
            }`}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold-500/15 text-gold-600">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium">{f}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function CtaBand({
  title = "Siap menggunakan MG Space?",
  text = "Hubungi kami melalui WhatsApp untuk menanyakan ketersediaan jadwal dan informasi lebih lanjut.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-navy-200">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/reservasi/" className="btn-gold">
              Buat Reservasi
            </Link>
            <a href={waLink("Halo MG Space, saya ingin bertanya.")} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
