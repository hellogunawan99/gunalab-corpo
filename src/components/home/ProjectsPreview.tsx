import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { cn } from '../../utils/cn';

export function ProjectsPreview() {
  const featured = projects.slice(0, 3);

  return (
    <Section
      eyebrow="Portofolio"
      title="Tiga proyek yang sering dibicarakan klien"
      description="Cuplikan kecil dari 120+ proyek yang telah kami selesaikan. Detail lengkap ada di halaman portofolio."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <Link
            key={project.slug}
            to={`/proyek/${project.slug}`}
            className="group block focus:outline-none"
          >
            <Card interactive className="flex h-full flex-col overflow-hidden p-0">
              <div
                className={cn(
                  'relative aspect-[4/3] overflow-hidden bg-gradient-to-br',
                  project.accent,
                )}
                aria-hidden
              >
                <ProjectPattern cover={project.cover} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />
                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <span className="chip border-white/20 bg-ink-900/60 text-mute-50">
                    {project.industry}
                  </span>
                </div>
                <ArrowUpRight className="absolute right-5 top-5 size-5 text-mute-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-mono uppercase tracking-widest text-mute-500">
                  {project.client}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-mute-50">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-mute-400 leading-relaxed">
                  {project.summary}
                </p>
                <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/5 pt-4">
                  {project.results.map((r) => (
                    <div key={r.metric}>
                      <dt className="text-[10px] font-mono uppercase tracking-widest text-mute-500">
                        {r.metric}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-mute-50">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/proyek"
          className="inline-flex items-center gap-2 text-sm font-medium text-mute-200 hover:text-mute-50"
        >
          Jelajahi semua proyek
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </Section>
  );
}

function ProjectPattern({ cover }: { cover: string }) {
  // Pola SVG sederhana sebagai placeholder galeri (tidak ada gambar eksternal)
  // Variasi visual berdasarkan slug cover
  const variants: Record<string, JSX.Element> = {
    'loka-cover': (
      <svg className="absolute inset-0 size-full opacity-60 mix-blend-screen" viewBox="0 0 400 300" aria-hidden>
        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={i}
            cx={50 + (i * 23) % 350}
            cy={60 + (i * 37) % 200}
            r={3 + (i % 4)}
            fill="#22D3EE"
            opacity={0.3 + (i % 3) * 0.2}
          />
        ))}
        <path d="M 0 220 L 100 180 L 200 210 L 300 160 L 400 190 L 400 300 L 0 300 Z" fill="rgba(34,211,238,0.18)" />
      </svg>
    ),
    'artha-cover': (
      <svg className="absolute inset-0 size-full opacity-70" viewBox="0 0 400 300" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => (
          <rect
            key={i}
            x={20 + (i * 17) % 380}
            y={250 - (i * 11) % 200}
            width="6"
            height={(i * 13) % 100 + 20}
            fill="#A3E635"
            opacity={0.4}
          />
        ))}
      </svg>
    ),
    'padi-cover': (
      <svg className="absolute inset-0 size-full opacity-70" viewBox="0 0 400 300" aria-hidden>
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M ${i * 55} 300 Q ${i * 55 + 30} ${100 + (i % 3) * 30} ${i * 55 + 60} 300`}
            stroke="#A3E635"
            strokeWidth="1.5"
            fill="none"
            opacity={0.5}
          />
        ))}
      </svg>
    ),
  };
  return variants[cover] ?? (
    <svg className="absolute inset-0 size-full opacity-40" viewBox="0 0 400 300" aria-hidden>
      <circle cx="200" cy="150" r="120" fill="url(#g)" />
      <defs>
        <radialGradient id="g">
          <stop offset="0" stopColor="#22D3EE" stopOpacity="0.6" />
          <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
