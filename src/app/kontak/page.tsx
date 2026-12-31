import type { Metadata } from "next";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import { PageHero } from "@/components/Sections";
import { IconChat, IconMail, IconPin } from "@/components/Icons";
import { EMAIL, site, waLink, WHATSAPP_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak",
  description: `Hubungi ${site.name} — ${site.location}.`,
};

export default function KontakPage() {
  const items = [
    {
      icon: IconChat,
      label: "WhatsApp",
      value: WHATSAPP_DISPLAY,
      href: waLink("Halo MG Space, saya ingin bertanya."),
      external: true,
    },
    { icon: IconMail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
    { icon: IconPin, label: "Lokasi", value: site.location, href: undefined, external: false },
  ];

  return (
    <>
      <PageHero eyebrow="Kontak" title="Hubungi kami">
        Ada pertanyaan seputar Meeting Room atau Event Space? Tim {site.name} siap membantu.
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            {items.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{label}</span>
                    <span className="mt-1 block text-lg font-semibold text-navy-900">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card flex items-center gap-5"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="card flex items-center gap-5">
                  {content}
                </div>
              );
            })}
            <a href={waLink("Halo MG Space, saya ingin bertanya.")} target="_blank" rel="noopener noreferrer" className="btn-gold mt-2 w-full sm:w-auto">
              <IconChat className="h-5 w-5" /> Chat WhatsApp Sekarang
            </a>
          </div>

          <PhotoPlaceholder label={`Peta Lokasi — ${site.location}`} tone="light" className="min-h-[320px] lg:min-h-full" />
        </div>
      </section>
    </>
  );
}
