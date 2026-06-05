import { useMeta } from '../hooks/useMeta';
import { Section } from '../components/ui/Section';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { ProjectGrid } from '../components/projects/ProjectGrid';

export function ProjectsPage() {
  useMeta({
    title: 'Proyek & Portofolio',
    description:
      'Studi kasus proyek Gunalab lintas industri: logistik, fintech, agrikultur, sektor publik, kesehatan, dan edutech.',
    path: '/proyek',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-16">
        <BackgroundGrid />
        <div className="container-page">
          <p className="eyebrow">Portofolio</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-5xl lg:text-6xl">
            Proyek yang kami banggakan, <span className="gradient-text">bukan hanya yang kami selesaikan</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-mute-400 sm:text-lg leading-relaxed">
            Setiap kartu adalah klien nyata, hasil terukur, dan keputusan teknis yang bisa kami pertanggungjawabkan.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Studi Kasus"
        title="Filter berdasarkan kategori"
        description="Eksplorasi 120+ proyek kami lewat contoh yang paling representatif."
      >
        <ProjectGrid />
      </Section>
    </>
  );
}
