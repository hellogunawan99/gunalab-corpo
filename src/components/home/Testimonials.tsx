import { Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

export function Testimonials() {
  return (
    <Section
      eyebrow="Suara klien"
      title="Apa kata mereka setelah bekerja bersama kami"
      description="Testimoni yang tidak kami tulis sendiri—diambil dari wawancara klien pada kuartal terakhir."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.author} className="flex h-full flex-col p-6 sm:p-7">
            <Quote className="size-7 text-accent-cyan/70" aria-hidden />
            <blockquote className="mt-4 flex-1 text-base text-mute-200 leading-relaxed">
              “{t.quote}”
            </blockquote>
            <footer className="mt-6 border-t border-white/5 pt-5">
              <p className="font-display text-sm font-semibold text-mute-50">
                {t.author}
              </p>
              <p className="text-xs text-mute-400">
                {t.role} · {t.company}
              </p>
            </footer>
          </Card>
        ))}
      </div>
    </Section>
  );
}
