import { useMeta } from '../hooks/useMeta';
import { Section } from '../components/ui/Section';
import { BackgroundGrid } from '../components/ui/BackgroundGrid';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactInfo } from '../components/contact/ContactInfo';
import { OfficeMap } from '../components/contact/OfficeMap';

export function ContactPage() {
  useMeta({
    title: 'Kontak',
    description:
      'Hubungi tim Gunalab untuk konsultasi, proyek baru, atau keperluan pers. Kami menanggapi dalam 1–2 hari kerja.',
    path: '/kontak',
  });

  return (
    <>
      <section className="relative isolate overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-16">
        <BackgroundGrid />
        <div className="container-page">
          <p className="eyebrow">Kontak</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-5xl lg:text-6xl">
            Mari kita <span className="gradient-text">bicarakan</span> apa yang sedang Anda bangun.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-mute-400 sm:text-lg leading-relaxed">
            Kirim pesan melalui formulir, atau hubungi kami langsung lewat kanal di bawah. Untuk kemitraan strategis, mohon jelaskan secara singkat latar belakang Anda.
          </p>
        </div>
      </section>

      <Section
        eyebrow="Formulir & Informasi"
        title="Kanal yang paling nyaman untuk Anda"
        description="Semua kanal dijaga oleh tim yang sama—tidak ada bot, tidak ada layer sales."
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Lokasi"
        title="Kantor pusat kami di Bali"
        description="Kami terbuka untuk pertemuan onsite dengan janji terlebih dahulu."
      >
        <OfficeMap />
      </Section>
    </>
  );
}
