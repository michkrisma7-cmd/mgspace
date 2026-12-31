import { IconCamera } from "./Icons";

type Props = {
  label: string;
  className?: string;
  tone?: "navy" | "light";
};

/** Placeholder foto lokasi — ganti dengan <img> / next/image setelah foto asli tersedia. */
export default function PhotoPlaceholder({ label, className = "", tone = "navy" }: Props) {
  const dark = tone === "navy";
  return (
    <div
      role="img"
      aria-label={`Placeholder foto: ${label}`}
      className={`relative overflow-hidden rounded-2xl ${
        dark
          ? "bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 text-gold-200"
          : "bg-gradient-to-br from-navy-50 via-white to-gold-50 text-navy-400"
      } ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(45deg, currentColor 1px, transparent 1px), linear-gradient(-45deg, currentColor 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="absolute inset-3 rounded-xl border border-dashed border-current opacity-30" />
      <div className="relative flex h-full min-h-[inherit] flex-col items-center justify-center gap-2 p-6 text-center">
        <IconCamera className="h-8 w-8 opacity-80" />
        <p className="text-sm font-semibold">{label}</p>
        <p className="text-xs opacity-60">Foto segera hadir</p>
      </div>
    </div>
  );
}
