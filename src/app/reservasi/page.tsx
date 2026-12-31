import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";
import { PageHero } from "@/components/Sections";
import { IconChat } from "@/components/Icons";
import { site, spaces, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reservasi",
  description: `Reservasi Meeting Room atau Event Space ${site.name} di ${site.location} melalui WhatsApp.`,
};

export default function ReservasiPage() {
  return (
    <>
      <PageHero eyebrow="Reservasi" title="Reservasi ruang Anda">
        Isi form singkat di bawah ini, lalu kirimkan langsung ke tim kami melalui WhatsApp.
      </PageHero>

      <section className="bg-navy-50/60 py-16 sm:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-sm sm:p-10 lg:col-span-2">
            <h2 className="text-2xl font-semibold text-navy-900">Form Reservasi</h2>
            <div className="gold-rule mb-8 mt-4" />
            <ReservationForm />
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-navy-950 p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Reservasi Cepat</p>
              <p className="mt-3 text-sm text-navy-200">Langsung chat tim kami untuk ruang pilihan Anda.</p>
              <div className="mt-5 flex flex-col gap-3">
                {spaces.map((s) => (
                  <a
                    key={s.slug}
                    href={waLink(`Halo MG Space, saya ingin reservasi ${s.name} (${s.unit}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm transition hover:border-gold-400/60"
                  >
                    <span>
                      <span className="block font-semibold">{s.name}</span>
                      <span className="block text-xs text-navy-300">{s.unit}</span>
                    </span>
                    <IconChat className="h-5 w-5 text-gold-300" />
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-navy-100 bg-white p-6 text-sm text-navy-600 sm:p-8">
              <p className="font-semibold text-navy-900">Catatan</p>
              <p className="mt-2">
                Ketersediaan jadwal dan harga akan dikonfirmasi langsung oleh tim {site.name} melalui WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
