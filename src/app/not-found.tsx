import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-navy-950 py-28 text-center text-white">
      <div className="container-x">
        <p className="font-serif text-6xl text-gold-300">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Halaman tidak ditemukan</h1>
        <Link href="/" className="btn-gold mt-8">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}
