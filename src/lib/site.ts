/**
 * Konfigurasi pusat MG Space.
 * Ganti nilai bertanda PLACEHOLDER dengan data asli sebelum go-live.
 */

export const site = {
  name: "MG Space",
  tagline: "Meeting Room & Event Space",
  location: "Ruko Amarta, Cikarang",
  domain: "go-bo.space",
  url: "https://go-bo.space",
  description:
    "MG Space menyediakan Meeting Room dan Event Space di Ruko Amarta, Cikarang. Reservasi mudah melalui WhatsApp.",
};

// PLACEHOLDER — ganti dengan nomor WhatsApp asli (format internasional tanpa "+" / spasi, contoh: 6281234567890)
export const WHATSAPP_NUMBER = "6280000000000";
// PLACEHOLDER — teks yang ditampilkan untuk nomor WhatsApp
export const WHATSAPP_DISPLAY = "+62 800-0000-0000";
// PLACEHOLDER — ganti dengan email asli
export const EMAIL = "info@go-bo.space";

export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/meeting-room/", label: "Meeting Room" },
  { href: "/event-space/", label: "Event Space" },
  { href: "/fasilitas/", label: "Fasilitas" },
  { href: "/kemitraan/", label: "Kemitraan" },
  { href: "/reservasi/", label: "Reservasi" },
  { href: "/kontak/", label: "Kontak" },
];

export type Space = {
  slug: "meeting-room" | "event-space";
  name: string;
  unit: string;
  summary: string;
  highlights: string[];
  facilities: string[];
};

/** Data produk — HANYA berisi informasi yang sudah dikonfirmasi. */
export const spaces: Space[] = [
  {
    slug: "meeting-room",
    name: "Meeting Room",
    unit: "Ruko No. 10",
    summary:
      "Ruang pertemuan di Ruko No. 10, Ruko Amarta, Cikarang, dilengkapi pendingin udara dan koneksi internet.",
    highlights: ["Ruko No. 10", "5 unit AC", "WiFi"],
    facilities: ["5 unit AC", "Listrik", "Air", "WiFi"],
  },
  {
    slug: "event-space",
    name: "Event Space",
    unit: "Ruko No. 25",
    summary:
      "Ruang acara dua lantai di Ruko No. 25, Ruko Amarta, Cikarang, dalam kondisi kosong sehingga bebas ditata sesuai kebutuhan acara Anda.",
    highlights: ["Ruko No. 25", "Dua lantai", "Ruangan kosong"],
    facilities: ["Dua lantai", "Kondisi ruangan kosong", "Listrik", "Akses air"],
  },
];
