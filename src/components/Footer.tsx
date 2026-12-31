import Link from "next/link";
import { EMAIL, navLinks, site, waLink, WHATSAPP_DISPLAY } from "@/lib/site";
import { IconChat, IconMail, IconPin } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-white">{site.name}</p>
          <p className="mt-1 text-sm text-gold-300">{site.tagline}</p>
          <div className="gold-rule mt-5" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-300">
            Meeting Room dan Event Space di {site.location}.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Halaman</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Kontak</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              {site.location}
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold-300">
                <IconChat className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 hover:text-gold-300">
                <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Seluruh hak cipta dilindungi.</p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
