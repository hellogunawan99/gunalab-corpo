import { Check, Cpu, Brain, Cloud, PenTool, BarChart3, ShieldCheck, type LucideIcon } from 'lucide-react';
import { services } from '../../data/services';
import { Card } from '../ui/Card';

const iconMap: Record<string, LucideIcon> = {
  Cpu,
  Brain,
  Cloud,
  PenTool,
  BarChart3,
  ShieldCheck,
};

export function ServiceList() {
  return (
    <div className="space-y-16">
      {services.map((service) => {
        const Icon = iconMap[service.icon] ?? Cpu;
        return (
          <article
            key={service.slug}
            id={service.slug}
            className="scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <header className="lg:col-span-5">
              <span className="inline-flex size-11 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold tracking-tighter text-mute-50 sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-2 text-sm font-mono uppercase tracking-widest text-accent-cyan">
                {service.tagline}
              </p>
              <p className="mt-5 text-base text-mute-400 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-1.5">
                {service.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mute-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </header>

            <div className="space-y-5 lg:col-span-7">
              <Card className="p-6 sm:p-7">
                <h3 className="text-xs font-mono uppercase tracking-widest text-mute-500">
                  Spesifikasi Teknis
                </h3>
                <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {service.specs.map((spec) => (
                    <div key={spec.label} className="border-b border-white/5 pb-3 last:border-0 sm:border-0 sm:pb-0">
                      <dt className="text-[11px] font-mono uppercase tracking-widest text-mute-500">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm text-mute-100">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </Card>

              <Card className="p-6 sm:p-7">
                <h3 className="text-xs font-mono uppercase tracking-widest text-mute-500">
                  Manfaat Untuk Klien
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-mute-200 leading-relaxed">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-accent-lime/40 bg-accent-lime/10 text-accent-lime">
                        <Check className="size-3" aria-hidden />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </article>
        );
      })}
    </div>
  );
}
