"use client";

import { useEffect, useState, type FormEvent } from "react";
import { spaces, waLink } from "@/lib/site";
import { IconChat } from "./Icons";

export default function ReservationForm() {
  const [ruang, setRuang] = useState<string>(spaces[0].slug);
  const [nama, setNama] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [catatan, setCatatan] = useState("");

  // Prefill ruang dari query ?ruang=... (aman untuk static export)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ruang");
    if (q && spaces.some((s) => s.slug === q)) setRuang(q);
  }, []);

  const selected = spaces.find((s) => s.slug === ruang)!;

  function buildMessage() {
    const lines = [
      "Halo MG Space, saya ingin melakukan reservasi.",
      "",
      `Nama: ${nama || "-"}`,
      `Ruang: ${selected.name} (${selected.unit})`,
      `Tanggal: ${tanggal || "-"}`,
      `Keperluan: ${keperluan || "-"}`,
    ];
    if (catatan.trim()) lines.push(`Catatan: ${catatan.trim()}`);
    return lines.join("\n");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-navy-900">Pilih ruang</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {spaces.map((s) => {
            const active = s.slug === ruang;
            return (
              <label
                key={s.slug}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  active ? "border-gold-500 bg-gold-50 ring-2 ring-gold-300/50" : "border-navy-200 hover:border-navy-300"
                }`}
              >
                <input
                  type="radio"
                  name="ruang"
                  value={s.slug}
                  checked={active}
                  onChange={() => setRuang(s.slug)}
                  className="sr-only"
                />
                <span className="block text-sm font-semibold text-navy-900">{s.name}</span>
                <span className="block text-xs text-navy-500">{s.unit}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy-900">Nama lengkap</span>
          <input className="field" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Anda" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy-900">Tanggal rencana</span>
          <input type="date" className="field" value={tanggal} onChange={(e) => setTanggal(e.target.value)} required />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy-900">Keperluan</span>
        <input
          className="field"
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          placeholder="Contoh: rapat tim, pelatihan, acara komunitas"
          required
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy-900">
          Catatan <span className="font-normal text-navy-400">(opsional)</span>
        </span>
        <textarea
          className="field min-h-[110px] resize-y"
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Informasi tambahan yang ingin disampaikan"
        />
      </label>

      <button type="submit" className="btn-gold w-full sm:w-auto">
        <IconChat className="h-5 w-5" /> Kirim Reservasi via WhatsApp
      </button>
      <p className="text-xs text-navy-500">
        Tombol di atas akan membuka WhatsApp dengan pesan berisi data reservasi Anda. Reservasi dianggap
        berhasil setelah dikonfirmasi oleh tim MG Space.
      </p>
    </form>
  );
}
