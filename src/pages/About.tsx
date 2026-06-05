import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMeta } from '../hooks/useMeta';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { Timeline } from '../components/about/Timeline';
import { Values } from '../components/about/Values';
import { TeamGrid } from '../components/about/TeamGrid';
import { Button } from '../components/ui/Button';
import { company } from '../data/company';

export function AboutPage() {
  useMeta({
    title: 'Tentang Kami',
    description:
      'Cerita Gunalab—sejak 2018 merancang produk digital kelas dunia dari Indonesia, dengan tim lintas disiplin dan etos engineering yang kuat.',
    path: '/tentang',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-24">
        <BackgroundGrid />
        <div className="container-page">
          <p className="eyebrow">Tentang Kami</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-5xl lg:text-6xl">
            Kami membangun <span className="gradient-text">teknologi</span> sebagai
            <br className="hidden sm:block" /> instrumen dampak.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-mute-400 sm:text-lg leading-relaxed">
            {company.tagline}
          </p>
        </div>
      </section>

      <Section
        eyebrow="Visi & Misi"
        title="Apa yang kami kejar dan bagaimana kami mengejarnya"
        description="Visi memberi arah; misi menentukan langkah. Keduanya selalu ditinjau ulang setiap tahun."
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card className="p-7 sm:p-8">
            <p className="eyebrow">Visi</p>
            <p className="mt-3 font-display text-xl font-semibold text-mute-50 sm:text-2xl leading-snug">
              {company.vision}
            </p>
          </Card>
          <Card className="p-7 sm:p-8">
            <p className="eyebrow">Misi</p>
            <ul className="mt-3 space-y-3 text-sm text-mute-200 leading-relaxed">
              {company.mission.map((m) => (
                <li key={m} className="flex items-start gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-cyan" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="Sejarah"
        title="Dari Denpasar, untuk skala global"
        description="Delapan tahun bukan waktu yang panjang—tapi cukup untuk membentuk karakter sebuah perusahaan."
      >
        <Timeline />
      </Section>

      <Section
        eyebrow="Nilai Inti"
        title="Lima prinsip yang tidak pernah kami kompromikan"
        description="Nilai ini bukan poster di dinding. Ia menentukan siapa kami rekrut, proyek apa kami ambil, dan bagaimana kami berkomunikasi."
      >
        <Values />
      </Section>

      <Section
        eyebrow="Tim"
        title="Orang-orang di balik Gunalab"
        description="Tim inti yang bertanggung jawab atas kualitas dan konsistensi seluruh pekerjaan kami."
      >
        <TeamGrid />
      </Section>

      <Section
        eyebrow="Mari Terhubung"
        title="Tertarik menjadi bagian dari perjalanan kami?"
        description="Kami selalu membuka pintu untuk kolaborasi, fellowship, dan diskusi ide-ide besar."
      >
        <div className="flex flex-col items-start gap-3 sm:flex-row">
          <Button to="/kontak" variant="primary">
            Mulai percakapan
            <ArrowUpRight className="size-4" aria-hidden />
          </Button>
          <Link
            to="/proyek"
            className="inline-flex items-center gap-2 text-sm text-mute-200 hover:text-mute-50"
          >
            Atau lihat karya kami
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Section>
    </>
  );
}
