import Link from "next/link";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import { CtaBand, SectionHeading } from "@/components/Sections";
import { facilityIcon, IconArrow, IconPin } from "@/components/Icons";
import { site, spaces, waLink } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-navy-500/20 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/5 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-200">
              <IconPin className="h-4 w-4" /> {site.location}
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
              Ruang untuk <span className="text-gold-300">bertemu</span> &amp;{" "}
              <span className="text-gold-300">berkarya</span>.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-navy-200 sm:text-lg">
              {site.name} menghadirkan Meeting Room dan Event Space di {site.location} — siap mendukung
              pertemuan maupun acara Anda.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/reservasi/" className="btn-gold">
                Reservasi Sekarang <IconArrow className="h-4 w-4" />
              </Link>
              <a href={waLink("Halo MG Space, saya ingin bertanya.")} target="_blank" rel="noopener noreferrer" className="btn-outline">
                Tanya via WhatsApp
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <PhotoPlaceholder label="Meeting Room — Ruko No. 10" className="col-span-2 min-h-[220px] sm:min-h-[260px]" />
            <PhotoPlaceholder label="Event Space — Ruko No. 25" className="min-h-[160px]" />
            <PhotoPlaceholder label="Tampak Depan Ruko Amarta" className="min-h-[160px]" />
          </div>
        </div>
      </section>

      {/* Spaces */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Pilihan Ruang" title="Dua ruang, satu lokasi" center>
            Pilih ruang yang paling sesuai dengan kebutuhan Anda di {site.location}.
          </SectionHeading>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {spaces.map((s) => (
              <article key={s.slug} className="group overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-sm transition hover:shadow-xl">
                <PhotoPlaceholder label={`${s.name} — ${s.unit}`} className="min-h-[240px] rounded-none" />
                <div className="p-6 sm:p-8">
                  <p className="eyebrow">{s.unit}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-navy-900">{s.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600">{s.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.facilities.map((f) => {
                      const Icon = facilityIcon(f);
                      return (
                        <li key={f} className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1.5 text-xs font-medium text-navy-700">
                          <Icon className="h-3.5 w-3.5 text-gold-600" /> {f}
                        </li>
                      );
                    })}
                  </ul>
                  <Link href={`/${s.slug}/`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 group-hover:text-gold-600">
                    Lihat detail <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why / steps */}
      <section className="bg-navy-50/60 py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Cara Reservasi" title="Mudah, cepat, langsung terhubung">
            Proses pemesanan dilakukan langsung bersama tim kami melalui WhatsApp agar setiap kebutuhan dapat
            dikonfirmasi dengan jelas.
          </SectionHeading>
          <ol className="space-y-4">
            {[
              ["Pilih ruang", "Meeting Room (Ruko No. 10) atau Event Space (Ruko No. 25)."],
              ["Isi form reservasi", "Lengkapi data singkat pada halaman Reservasi."],
              ["Konfirmasi via WhatsApp", "Tim kami akan mengonfirmasi ketersediaan dan detail lainnya."],
            ].map(([t, d], i) => (
              <li key={t} className="card flex gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 font-serif text-lg text-gold-300">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-navy-900">{t}</p>
                  <p className="mt-1 text-sm text-navy-600">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
