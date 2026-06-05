import { ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { BackgroundGrid } from '../ui/BackgroundGrid';

export function CtaBanner() {
  return (
    <section className="container-page">
      <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-8 sm:p-12 lg:p-16">
        <BackgroundGrid className="opacity-40" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-cyan/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent-violet/20 blur-3xl"
        />

        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow">Mulai dari sini</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tighter sm:text-4xl lg:text-5xl">
              Punya ide besar? <span className="gradient-text">Mari kita rancang</span> eksekusinya.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-mute-400 leading-relaxed">
              Konsultasi awal gratis selama 45 menit. Tidak ada presentasi deck—hanya percakapan teknis untuk memahami apa yang Anda butuhkan.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button to="/kontak" variant="primary" className="w-full sm:w-auto">
              Jadwalkan konsultasi
              <ArrowUpRight className="size-4" aria-hidden />
            </Button>
            <a
              href={`mailto:${'hello@gunalab.id'}`}
              className="text-sm text-mute-400 hover:text-mute-50"
            >
              atau tulis langsung ke hello@gunalab.id
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
