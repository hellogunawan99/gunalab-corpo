import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useMeta } from '../hooks/useMeta';
import { projects } from '../data/projects';
import { Card } from '../components/ui/Card';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { ProjectCard } from '../components/projects/ProjectCard';
import { cn } from '../utils/cn';
import { NotFoundPage } from './NotFound';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useMeta({
    title: project ? `${project.client} — Studi Kasus` : 'Proyek Tidak Ditemukan',
    description:
      project?.summary ??
      'Proyek yang Anda cari tidak ditemukan. Kembali ke portofolio untuk eksplorasi lainnya.',
    path: project ? `/proyek/${project.slug}` : '/proyek',
  });

  if (!project) return <NotFoundPage />;

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-16">
        <BackgroundGrid />
        <div className="container-page">
          <Link
            to="/proyek"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-mute-500 hover:text-mute-200"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Kembali ke portofolio
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-mute-500">
                {project.industry} · {project.category}
              </p>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tighter text-mute-50 sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 text-base text-mute-400 sm:text-lg leading-relaxed">
                {project.summary}
              </p>
              <p className="mt-2 text-sm text-mute-500">
                Klien: <span className="text-mute-200">{project.client}</span>
              </p>
            </div>

            <Card className="p-6 sm:p-7 lg:col-span-5">
              <h2 className="text-xs font-mono uppercase tracking-widest text-mute-500">
                Hasil terukur
              </h2>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {project.results.map((r) => (
                  <div key={r.metric}>
                    <dt className="text-[11px] font-mono uppercase tracking-widest text-mute-500">
                      {r.metric}
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-mute-50">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </div>
      </section>

      <section className="container-page">
        <div
          className={cn(
            'relative aspect-[16/8] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br',
            project.accent,
          )}
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.18),transparent_60%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900/70 to-transparent" />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <article className="space-y-5 lg:col-span-8">
              <h2 className="font-display text-2xl font-semibold tracking-tighter text-mute-50">
                Tentang proyek ini
              </h2>
              {project.body.map((para, i) => (
                <p key={i} className="text-base text-mute-300 leading-relaxed">
                  {para}
                </p>
              ))}

              {project.testimonial && (
                <blockquote className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                  <p className="font-display text-lg font-medium leading-relaxed text-mute-100 sm:text-xl">
                    “{project.testimonial.quote}”
                  </p>
                  <footer className="mt-5 flex items-center gap-3 text-sm text-mute-400">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-accent-cyan/20 text-accent-cyan">
                      <CheckCircle2 className="size-4" aria-hidden />
                    </span>
                    <div>
                      <p className="font-medium text-mute-100">{project.testimonial.author}</p>
                      <p className="text-xs text-mute-500">{project.testimonial.role}</p>
                    </div>
                  </footer>
                </blockquote>
              )}
            </article>

            <aside className="lg:col-span-4">
              <Card className="p-6 sm:p-7">
                <h3 className="text-xs font-mono uppercase tracking-widest text-mute-500">
                  Highlight
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-mute-200">
                  {project.results.map((r) => (
                    <li key={r.metric} className="flex items-start gap-3">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-accent-cyan" />
                      <span>
                        <span className="text-mute-50 font-medium">{r.value}</span> — {r.metric.toLowerCase()}.
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/kontak"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent-cyan hover:underline"
                >
                  Diskusi proyek serupa
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold tracking-tighter text-mute-50">
            Proyek terkait
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
