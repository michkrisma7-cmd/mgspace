# MG Space

Website resmi **MG Space** — Meeting Room & Event Space di Ruko Amarta, Cikarang (`go-bo.space`).

## Tech Stack
- Next.js (Static Export: `output: 'export'`, `images: { unoptimized: true }`)
- TypeScript
- Tailwind CSS

## Halaman
- `/` — Beranda
- `/meeting-room` — Meeting Room (Ruko No. 10)
- `/event-space` — Event Space (Ruko No. 25)
- `/fasilitas` — Fasilitas
- `/kemitraan` — Kemitraan
- `/reservasi` — Reservasi (terhubung ke WhatsApp)
- `/kontak` — Kontak

## Pengembangan Lokal
```bash
npm install
npm run dev
```

## Build & Deploy (Cloudflare Pages)
- **Framework preset**: Next.js (Static HTML Export)
- **Build command**: `npm run build`
- **Build output directory**: `out`

## Konfigurasi Placeholder
Ganti nomor WhatsApp, teks tampilan WhatsApp, dan email placeholder di `src/lib/site.ts`.
