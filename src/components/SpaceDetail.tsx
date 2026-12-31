import Link from "next/link";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import { CtaBand, FacilityList, PageHero, SectionHeading } from "@/components/Sections";
import { site, type Space, waLink } from "@/lib/site";

/** Template halaman detail ruang — dipakai oleh /meeting-room dan /event-space. */
export default function SpaceDetail({ space, gallery }: { space: Space; gallery: string[] }) {
  return (
    <>
      <PageHero eyebrow={`${space.unit} · ${site.location}`} title={space.name}>
        {space.summary}
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            <PhotoPlaceholder label={gallery[0]} className="min-h-[260px] sm:col-span-2 sm:min-h-[340px]" />
            {gallery.slice(1).map((g) => (
              <PhotoPlaceholder key={g} label={g} tone="light" className="min-h-[180px]" />
            ))}
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8 lg:sticky lg:top-28">
              <p className="eyebrow">Informasi Ruang</p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900">{space.name}</h2>
              <dl className="mt-5 space-y-3 border-y border-navy-100 py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Unit</dt>
                  <dd className="font-medium text-navy-900">{space.unit}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Lokasi</dt>
                  <dd className="text-right font-medium text-navy-900">{site.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-navy-500">Harga</dt>
                  <dd className="text-right font-medium text-navy-900">Hubungi kami</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-col gap-3">
                <Link href={`/reservasi/?ruang=${space.slug}`} className="btn-navy">
                  Reservasi {space.name}
                </Link>
                <a
                  href={waLink(`Halo MG Space, saya ingin bertanya tentang ${space.name} (${space.unit}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-navy-200 text-navy-900 hover:border-gold-500 hover:text-gold-700"
                >
                  Tanya via WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading eyebrow="Fasilitas" title={`Yang tersedia di ${space.unit}`}>
            Berikut fasilitas yang tersedia pada {space.name}. Untuk informasi lain seperti jadwal dan harga,
            silakan hubungi tim kami.
          </SectionHeading>
          <FacilityList items={space.facilities} />
        </div>
      </section>

      <CtaBand title={`Tertarik dengan ${space.name}?`} />
    </>
  );
}
