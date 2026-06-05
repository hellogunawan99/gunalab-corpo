import { useMeta } from '../hooks/useMeta';
import { Section } from '../components/ui/Section';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { InsightGrid } from '../components/insights/InsightGrid';

export function InsightsPage() {
  useMeta({
    title: 'Insight & Blog',
    description:
      'Artikel, riset internal, dan panduan dari tim Gunalab: tren teknologi, engineering, AI, keamanan, dan product design.',
    path: '/insight',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-16">
        <BackgroundGrid />
        <div className="container-page">
          <p className="eyebrow">Insight</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-5xl lg:text-6xl">
            Catatan teknis dari <span className="gradient-text">tim yang mengerjakannya</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-mute-400 sm:text-lg leading-relaxed">
            Tren, riset internal, dan panduan praktis—ditulis oleh engineer, desainer, dan peneliti Gunalab.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Tulisan Terbaru"
        title="Eksplorasi ide, framework, dan eksperimen"
      >
        <InsightGrid />
      </Section>
    </>
  );
}
