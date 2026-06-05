import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { BackgroundGrid } from '../ui/BackgroundGrid';
import { company } from '../../data/company';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      <BackgroundGrid />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-accent-cyan/20 via-accent-violet/20 to-accent-lime/10 blur-3xl"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/5 px-3 py-1">
            <Sparkles className="size-3.5" aria-hidden />
            Open for Q3 {new Date().getFullYear() + 1} partnerships
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl lg:text-7xl">
            Membangun <span className="gradient-text">teknologi mutakhir</span>
            <br className="hidden sm:block" /> yang benar-benar <em className="not-italic text-accent-lime">berdampak</em>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-mute-400 sm:text-lg">
            {company.tagline} Kami bekerja sebagai partner teknis jangka panjang—mulai dari platform engineering, kecerdasan buatan, hingga keamanan siber.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/kontak" variant="primary">
              Diskusi Proyek
              <ArrowUpRight className="size-4" aria-hidden />
            </Button>
            <Button to="/proyek" variant="secondary">
              Lihat Portofolio
            </Button>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
            {company.stats.map((stat) => (
              <div key={stat.label} className="bg-ink-900 p-5 sm:p-7 text-left">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-mute-500">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-display text-2xl font-semibold text-mute-50 sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-20 flex items-center justify-center">
          <Link
            to="/tentang"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-mute-500 hover:text-mute-200"
          >
            Gulir untuk mengenal kami
            <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
