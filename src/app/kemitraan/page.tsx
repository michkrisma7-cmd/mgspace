import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHeading } from "@/components/Sections";
import { IconCalendar, IconChat, IconHandshake } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kemitraan",
  description: `Peluang kerja sama dengan ${site.name} di ${site.location}.`,
};

const audiences = [
  { title: "Perusahaan", text: "Kebutuhan ruang pertemuan untuk tim dan klien." },
  { title: "Penyelenggara Acara", text: "Ruang acara yang dapat ditata sesuai konsep." },
  { title: "Komunitas & Lembaga", text: "Tempat berkumpul untuk kegiatan bersama." },
];

export default function KemitraanPage() {
  return (
    <>
      <PageHero eyebrow="Kemitraan" title="Tumbuh bersama MG Space">
        Kami terbuka untuk menjalin kerja sama dengan berbagai pihak yang membutuhkan ruang pertemuan maupun
        ruang acara di {site.location}.
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Untuk Siapa" title="Terbuka untuk berbagai mitra" center>
            Bentuk dan ketentuan kerja sama akan dibicarakan langsung sesuai kebutuhan masing-masing pihak.
          </SectionHeading>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map((a) => (
              <div key={a.title} className="card text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold-500/15 text-gold-600">
                  <IconHandshake className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-navy-900">{a.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Langkah Kerja Sama</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Mulai diskusi dengan kami</h2>
            <div className="gold-rule mt-5" />
          </div>
          <ol className="space-y-4">
            {[
              { icon: IconChat, t: "Hubungi kami", d: "Sampaikan rencana kerja sama melalui WhatsApp atau email." },
              { icon: IconCalendar, t: "Diskusi kebutuhan", d: "Kami bahas kebutuhan ruang dan jadwal bersama Anda." },
              { icon: IconHandshake, t: "Kesepakatan", d: "Ketentuan kerja sama disepakati bersama." },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon className="h-6 w-6 shrink-0 text-gold-300" />
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm text-navy-200">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Ajukan kemitraan"
        text="Hubungi tim MG Space untuk mendiskusikan peluang kerja sama."
      />
    </>
  );
}
