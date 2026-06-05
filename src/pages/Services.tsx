import { ArrowUpRight } from 'lucide-react';
import { useMeta } from '../hooks/useMeta';
import { Section } from '../components/ui/Section';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { ServiceList } from '../components/services/ServiceList';
import { Button } from '../components/ui/Button';

export function ServicesPage() {
  useMeta({
    title: 'Layanan',
    description:
      'Enam pilar layanan teknologi Gunalab: Platform Engineering, AI/ML, Cloud & DevOps, Product Design, Data Analytics, dan Cybersecurity.',
    path: '/layanan',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-24">
        <BackgroundGrid />
        <div className="container-page">
          <p className="eyebrow">Layanan</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-5xl lg:text-6xl">
            Enam pilar <span className="gradient-text">kapabilitas teknis</span>
            <br className="hidden sm:block" /> yang bisa Anda pilih atau kombinasikan.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-mute-400 sm:text-lg leading-relaxed">
            Setiap layanan dirancang untuk memberikan nilai terukur, dengan spesifikasi yang bisa diaudit dan manfaat yang terukur dampaknya.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Daftar Layanan"
        title="Spesifikasi teknis & manfaat"
        description="Gulir untuk melihat semua layanan, atau gunakan jangkar dari menu navigasi."
      >
        <ServiceList />
      </Section>

      <Section
        eyebrow="Konsultasi"
        title="Tidak yakin layanan mana yang Anda butuhkan?"
        description="Konsultasi awal gratis—kami bantu memetakan kebutuhan ke layanan yang tepat."
      >
        <Button to="/kontak" variant="primary">
          Jadwalkan konsultasi
          <ArrowUpRight className="size-4" aria-hidden />
        </Button>
      </Section>
    </>
  );
}
