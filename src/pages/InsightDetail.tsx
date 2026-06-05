import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { useMeta } from '../hooks/useMeta';
import { insights } from '../data/insights';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { formatDateLong } from '../utils/formatDate';
import { cn } from '../utils/cn';
import { NotFoundPage } from './NotFound';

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

export function InsightDetailPage() {
  const { slug = '' } = useParams();
  const article = insights.find((i) => i.slug === slug);

  useMeta({
    title: article?.title ?? 'Artikel Tidak Ditemukan',
    description: article?.excerpt ?? 'Artikel tidak ditemukan.',
    path: article ? `/insight/${article.slug}` : '/insight',
  });

  if (!article) return <NotFoundPage />;

  const related = insights.filter((i) => i.slug !== article.slug).slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-16 pb-10 sm:pt-20">
        <BackgroundGrid />
        <div className="container-page max-w-3xl">
          <Link
            to="/insight"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-mute-500 hover:text-mute-200"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Kembali ke daftar insight
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge tone={categoryTone[article.category]}>
              {categoryLabel[article.category]}
            </Badge>
            <span className="text-xs text-mute-500">·</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-mute-500">
              <Calendar className="size-3" aria-hidden />
              {formatDateLong(article.publishedAt)}
            </span>
            <span className="text-xs text-mute-500">·</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-mute-500">
              <Clock className="size-3" aria-hidden />
              {article.readingMinutes} menit baca
            </span>
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tighter text-mute-50 sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-mute-400 leading-relaxed">{article.excerpt}</p>
          <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5 text-sm text-mute-300">
            <div className="flex size-10 items-center justify-center rounded-full bg-accent-cyan/15 font-mono text-xs font-semibold text-accent-cyan">
              {article.author.name
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div>
              <p className="font-medium text-mute-100">{article.author.name}</p>
              <p className="text-xs text-mute-500">{article.author.role}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page max-w-3xl">
        <div
          className={cn(
            'relative aspect-[16/8] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br',
            article.accent,
          )}
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.18),transparent_60%)]" />
        </div>
      </section>

      <article className="container-page max-w-3xl pb-12 pt-10">
        <div className="space-y-5 text-base text-mute-300 leading-relaxed">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p className="border-l-2 border-accent-cyan/50 pl-4 italic text-mute-400">
            Artikel ini adalah cuplikan. Untuk versi lengkap, tim Gunalab dapat menyusun presentasi internal khusus untuk organisasi Anda.
          </p>
        </div>
      </article>

      <section className="section pt-0">
        <div className="container-page max-w-3xl">
          <Card className="flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-mute-500">
                Tertarik dengan topik ini?
              </p>
              <p className="mt-1 text-sm text-mute-300">
                Kami bisa membantu organisasi Anda mengeksplorasi penerapannya secara mendalam.
              </p>
            </div>
            <Link to="/kontak" className="btn-primary">
              Hubungi tim
            </Link>
          </Card>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold tracking-tighter text-mute-50">
            Baca juga
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {related.map((i) => (
              <Link
                key={i.slug}
                to={`/insight/${i.slug}`}
                className="group block focus:outline-none"
              >
                <Card interactive className="flex h-full flex-col p-6">
                  <Badge tone={categoryTone[i.category]}>{categoryLabel[i.category]}</Badge>
                  <h3 className="mt-3 font-display text-base font-semibold text-mute-50">
                    {i.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-mute-400">{i.excerpt}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
