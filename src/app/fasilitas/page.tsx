import type { Metadata } from "next";
import Link from "next/link";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import { CtaBand, FacilityList, PageHero } from "@/components/Sections";
import { site, spaces } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fasilitas",
  description: `Fasilitas Meeting Room (Ruko No. 10) dan Event Space (Ruko No. 25) MG Space di ${site.location}.`,
};

export default function FasilitasPage() {
  return (
    <>
      <PageHero eyebrow="Fasilitas" title="Fasilitas di setiap ruang">
        Ringkasan fasilitas yang tersedia di Meeting Room dan Event Space {site.name}.
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x space-y-10">
          {spaces.map((s, i) => (
            <article
              key={s.slug}
              className="grid gap-8 overflow-hidden rounded-3xl border border-navy-100 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:items-center"
            >
              <PhotoPlaceholder
                label={`${s.name} — ${s.unit}`}
                className={`min-h-[240px] ${i % 2 ? "lg:order-2" : ""}`}
              />
              <div>
                <p className="eyebrow">{s.unit}</p>
                <h2 className="mt-2 text-3xl font-semibold text-navy-900">{s.name}</h2>
                <div className="gold-rule mt-5" />
                <div className="mt-6">
                  <FacilityList items={s.facilities} />
                </div>
                <Link href={`/${s.slug}/`} className="btn-navy mt-6">
                  Detail {s.name}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy-50/60 py-14">
        <div className="container-x">
          <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white">
            <table className="w-full min-w-[480px] text-left text-sm">
              <caption className="sr-only">Perbandingan fasilitas</caption>
              <thead className="bg-navy-900 text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Fasilitas</th>
                  <th className="px-5 py-4 font-semibold">Meeting Room (No. 10)</th>
                  <th className="px-5 py-4 font-semibold">Event Space (No. 25)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100 text-navy-700">
                {[
                  ["AC", "5 unit", "—"],
                  ["Listrik", "Tersedia", "Tersedia"],
                  ["Air", "Tersedia", "Akses air tersedia"],
                  ["WiFi", "Tersedia", "—"],
                  ["Jumlah lantai", "—", "Dua lantai"],
                  ["Kondisi ruangan", "—", "Kosong"],
                ].map(([f, a, b]) => (
                  <tr key={f}>
                    <td className="px-5 py-3.5 font-medium text-navy-900">{f}</td>
                    <td className="px-5 py-3.5">{a}</td>
                    <td className="px-5 py-3.5">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-navy-500">
            Tanda &ldquo;—&rdquo; berarti informasi belum dicantumkan. Hubungi kami untuk detail lebih lanjut.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
