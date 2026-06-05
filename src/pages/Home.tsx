import { useMeta } from '../hooks/useMeta';
import { Hero } from '../components/home/Hero';
import { ServicesPreview } from '../components/home/ServicesPreview';
import { ProjectsPreview } from '../components/home/ProjectsPreview';
import { Testimonials } from '../components/home/Testimonials';
import { CtaBanner } from '../components/home/CtaBanner';

export function HomePage() {
  useMeta({
    title: 'Inovasi Teknologi Mutakhir',
    description:
      'Gunalab merancang dan membangun platform AI, cloud, serta produk digital kelas dunia bersama klien enterprise di Asia Tenggara.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <ServicesPreview />
      <ProjectsPreview />
      <Testimonials />
      <div className="pb-4">
        <CtaBanner />
      </div>
    </>
  );
}
