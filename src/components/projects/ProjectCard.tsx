import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/types';
import { Card } from '../ui/Card';
import { cn } from '../../utils/cn';

type Props = {
  project: Project;
};

export function ProjectCard({ project }: Props) {
  return (
    <Link to={`/proyek/${project.slug}`} className="group block focus:outline-none">
      <Card interactive className="flex h-full flex-col overflow-hidden p-0">
        <div
          className={cn(
            'relative aspect-[5/3] overflow-hidden bg-gradient-to-br',
            project.accent,
          )}
          aria-hidden
        >
          <ProjectPattern cover={project.cover} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />
          <div className="absolute left-5 top-5 flex flex-wrap gap-2">
            <span className="chip border-white/20 bg-ink-900/60 text-mute-50 capitalize">
              {project.category}
            </span>
          </div>
          <ArrowUpRight
            className="absolute right-5 top-5 size-5 text-mute-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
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
                <dd className="mt-1 text-sm font-semibold text-mute-50">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>
    </Link>
  );
}

function ProjectPattern({ cover }: { cover: string }) {
  const variants: Record<string, JSX.Element> = {
    'loka-cover': (
      <svg className="absolute inset-0 size-full opacity-60 mix-blend-screen" viewBox="0 0 400 240" aria-hidden>
        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={i}
            cx={50 + (i * 23) % 350}
            cy={50 + (i * 37) % 180}
            r={3 + (i % 4)}
            fill="#22D3EE"
            opacity={0.3 + (i % 3) * 0.2}
          />
        ))}
        <path d="M 0 200 L 100 160 L 200 190 L 300 140 L 400 170 L 400 240 L 0 240 Z" fill="rgba(34,211,238,0.18)" />
      </svg>
    ),
    'artha-cover': (
      <svg className="absolute inset-0 size-full opacity-70" viewBox="0 0 400 240" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => (
          <rect
            key={i}
            x={20 + (i * 17) % 380}
            y={200 - (i * 11) % 160}
            width="6"
            height={(i * 13) % 90 + 20}
            fill="#A3E635"
            opacity={0.4}
          />
        ))}
      </svg>
    ),
    'padi-cover': (
      <svg className="absolute inset-0 size-full opacity-70" viewBox="0 0 400 240" aria-hidden>
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M ${i * 55} 240 Q ${i * 55 + 30} ${80 + (i % 3) * 30} ${i * 55 + 60} 240`}
            stroke="#A3E635"
            strokeWidth="1.5"
            fill="none"
            opacity={0.5}
          />
        ))}
      </svg>
    ),
    'senada-cover': (
      <svg className="absolute inset-0 size-full opacity-60" viewBox="0 0 400 240" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 70} 0)`}>
            <rect x="20" y="40" width="40" height="60" rx="6" fill="rgba(139,92,246,0.25)" />
            <rect x="20" y="110" width="40" height="50" rx="6" fill="rgba(34,211,238,0.25)" />
          </g>
        ))}
      </svg>
    ),
    'medika-cover': (
      <svg className="absolute inset-0 size-full opacity-60" viewBox="0 0 400 240" aria-hidden>
        <path d="M 0 200 L 80 160 L 160 180 L 240 130 L 320 150 L 400 120 L 400 240 L 0 240 Z" fill="rgba(34,211,238,0.18)" />
        <path d="M 0 220 L 80 190 L 160 210 L 240 170 L 320 190 L 400 160 L 400 240 L 0 240 Z" fill="rgba(244,63,94,0.12)" />
      </svg>
    ),
    'belajar-cover': (
      <svg className="absolute inset-0 size-full opacity-60" viewBox="0 0 400 240" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <circle
            key={i}
            cx={30 + (i * 33) % 380}
            cy={40 + (i * 27) % 180}
            r={6 + (i % 3) * 4}
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1.4"
            opacity={0.4}
          />
        ))}
      </svg>
    ),
  };
  return variants[cover] ?? (
    <svg className="absolute inset-0 size-full opacity-40" viewBox="0 0 400 240" aria-hidden>
      <circle cx="200" cy="120" r="120" fill="url(#g)" />
      <defs>
        <radialGradient id="g">
          <stop offset="0" stopColor="#22D3EE" stopOpacity="0.6" />
          <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
