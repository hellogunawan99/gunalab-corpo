import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { insights } from '../../data/insights';
import { Card } from '../ui/Card';
import { formatDateLong } from '../../utils/formatDate';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';

const categoryLabel: Record<string, string> = {
  tren: 'Tren',
  riset: 'Riset',
  panduan: 'Panduan',
};

const categoryTone: Record<string, 'cyan' | 'lime' | 'violet'> = {
  tren: 'cyan',
  riset: 'violet',
  panduan: 'lime',
};

export function InsightGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {insights.map((insight) => (
        <Link
          key={insight.slug}
          to={`/insight/${insight.slug}`}
          className="group block focus:outline-none"
        >
          <Card interactive className="flex h-full flex-col overflow-hidden p-0">
            <div
              className={cn(
                'relative aspect-[16/9] overflow-hidden bg-gradient-to-br',
                insight.accent,
              )}
              aria-hidden
            >
              <InsightPattern cover={insight.cover} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />
              <div className="absolute left-5 top-5">
                <Badge tone={categoryTone[insight.category]}>
                  {categoryLabel[insight.category]}
                </Badge>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-xs text-mute-500">
                {formatDateLong(insight.publishedAt)} · {insight.readingMinutes} menit baca
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-mute-50">
                {insight.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-mute-400 leading-relaxed">
                {insight.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-mute-500">
                <span>{insight.author.name}</span>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mute-50"
                  aria-hidden
                />
              </div>
              <div className="mt-1 flex items-center gap-1 text-[11px] text-mute-500">
                <Clock className="size-3" aria-hidden /> {insight.readingMinutes} menit
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function InsightPattern({ cover }: { cover: string }) {
  const variants: Record<string, JSX.Element> = {
    'agentic-cover': (
      <svg className="absolute inset-0 size-full opacity-60" viewBox="0 0 400 225" aria-hidden>
        {Array.from({ length: 14 }).map((_, i) => (
          <circle
            key={i}
            cx={40 + (i * 27) % 350}
            cy={40 + (i * 19) % 160}
            r="2.5"
            fill="#22D3EE"
            opacity={0.5}
          />
        ))}
        <path d="M 60 100 L 160 60 L 260 110 L 360 70" stroke="#22D3EE" strokeWidth="1.4" fill="none" opacity="0.6" />
      </svg>
    ),
    'platform-cover': (
      <svg className="absolute inset-0 size-full opacity-50" viewBox="0 0 400 225" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <rect
            key={i}
            x={40 + i * 50}
            y={50 + (i % 2) * 40}
            width="40"
            height="40"
            rx="4"
            fill="rgba(163,230,53,0.25)"
          />
        ))}
      </svg>
    ),
    'bahasa-cover': (
      <svg className="absolute inset-0 size-full opacity-50" viewBox="0 0 400 225" aria-hidden>
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M ${20 + i * 50} 180 Q ${40 + i * 50} ${80 + (i % 3) * 30} ${60 + i * 50} 180`}
            stroke="#22D3EE"
            strokeWidth="1.2"
            fill="none"
            opacity={0.5}
          />
        ))}
      </svg>
    ),
    'security-cover': (
      <svg className="absolute inset-0 size-full opacity-50" viewBox="0 0 400 225" aria-hidden>
        <polygon
          points="200,40 280,80 280,160 200,200 120,160 120,80"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <polygon
          points="200,70 250,95 250,150 200,175 150,150 150,95"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.2"
          opacity="0.4"
        />
      </svg>
    ),
    'design-cover': (
      <svg className="absolute inset-0 size-full opacity-50" viewBox="0 0 400 225" aria-hidden>
        {Array.from({ length: 9 }).map((_, i) => (
          <circle
            key={i}
            cx={60 + (i * 35) % 320}
            cy={50 + Math.floor((i * 35) / 320) * 50}
            r="6"
            fill="rgba(139,92,246,0.4)"
          />
        ))}
      </svg>
    ),
    'finops-cover': (
      <svg className="absolute inset-0 size-full opacity-50" viewBox="0 0 400 225" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x={30 + (i * 30)}
            y={200 - (i * 12) % 120}
            width="14"
            height={(i * 12) % 120 + 20}
            fill="rgba(34,211,238,0.4)"
          />
        ))}
      </svg>
    ),
  };
  return variants[cover] ?? null;
}
