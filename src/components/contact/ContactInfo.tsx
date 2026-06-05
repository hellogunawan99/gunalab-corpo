import { Mail, Phone, MapPin, Clock, Linkedin, Github, Twitter, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { company } from '../../data/company';
import { Card } from '../ui/Card';

const socialIcons: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  X: Twitter,
  Instagram: Instagram,
  YouTube: Youtube,
};

export function ContactInfo() {
  return (
    <Card className="flex h-full flex-col p-6 sm:p-8">
      <h3 className="font-display text-xl font-semibold text-mute-50">
        Informasi kantor
      </h3>
      <p className="mt-2 text-sm text-mute-400">
        HQ di Bali dengan kantor representasi di Singapura dan Tokyo. Silakan pilih kanal yang paling nyaman.
      </p>

      <dl className="mt-7 space-y-5">
        <Item icon={MapPin} label="Alamat">
          {company.address}
        </Item>
        <Item icon={Phone} label="Telepon">
          <a
            href={`tel:${company.phone.replace(/\s+/g, '')}`}
            className="hover:text-mute-50"
          >
            {company.phone}
          </a>
        </Item>
        <Item icon={Mail} label="Email">
          <a href={`mailto:${company.email}`} className="hover:text-mute-50">
            {company.email}
          </a>
        </Item>
        <Item icon={Clock} label="Jam operasional">
          {company.hours}
        </Item>
      </dl>

      <div className="mt-8 border-t border-white/5 pt-6">
        <p className="text-xs font-mono uppercase tracking-widest text-mute-500">
          Ikuti kami
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {company.social.map((s) => {
            const Icon = socialIcons[s.name] ?? ArrowUpRight;
            return (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-mute-200 transition-colors hover:border-white/30 hover:text-mute-50"
              >
                <Icon className="size-3.5" aria-hidden />
                {s.name}
              </a>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

function Item({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-cyan">
        <Icon className="size-4" aria-hidden />
      </span>
      <div>
        <dt className="text-[11px] font-mono uppercase tracking-widest text-mute-500">
          {label}
        </dt>
        <dd className="mt-0.5 text-sm text-mute-200 leading-relaxed">{children}</dd>
      </div>
    </div>
  );
}
