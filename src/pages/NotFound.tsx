import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useMeta } from '../hooks/useMeta';
import { Button } from '../components/ui/Button';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';

export function NotFoundPage() {
  useMeta({
    title: 'Halaman Tidak Ditemukan (404)',
    description: 'Halaman yang Anda cari tidak ada atau telah dipindahkan.',
    path: '/404',
  });

  return (
    <section className="relative isolate overflow-hidden">
      <BackgroundGrid />
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tightest sm:text-5xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 max-w-md text-sm text-mute-400">
          Tautan yang Anda ikuti mungkin sudah tidak berlaku. Mari kembali ke beranda.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Button to="/" variant="primary">
            <ArrowLeft className="size-4" aria-hidden />
            Kembali ke beranda
          </Button>
          <Link
            to="/kontak"
            className="text-sm text-mute-200 hover:text-mute-50"
          >
            Atau hubungi tim
          </Link>
        </div>
      </div>
    </section>
  );
}
