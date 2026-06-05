import { Link } from 'react-router-dom';
import {
  Cpu,
  Brain,
  Cloud,
  PenTool,
  BarChart3,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { services } from '../../data/services';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { cn } from '../../utils/cn';

const iconMap: Record<string, typeof Cpu> = {
  Cpu,
  Brain,
  Cloud,
  PenTool,
  BarChart3,
  ShieldCheck,
};

export function ServicesPreview() {
  return (
    <Section
      eyebrow="Layanan"
      title="Enam pilar kapabilitas teknis"
      description="Setiap layanan berdiri sendiri, namun paling kuat bila digabungkan. Kami merangkainya sesuai kebutuhan organisasi Anda."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = iconMap[service.icon] ?? Cpu;
          return (
            <Link
              key={service.slug}
              to={`/layanan#${service.slug}`}
              className="group block focus:outline-none"
            >
              <Card interactive className="h-full p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-cyan">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight
                    className={cn(
                      'size-5 text-mute-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mute-50',
                    )}
                    aria-hidden
                  />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-mute-50">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-mute-400 leading-relaxed">
                  {service.tagline}
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {service.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mute-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/layanan"
          className="inline-flex items-center gap-2 text-sm font-medium text-mute-200 hover:text-mute-50"
        >
          Lihat semua layanan dan spesifikasi teknis
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    </Section>
  );
}
