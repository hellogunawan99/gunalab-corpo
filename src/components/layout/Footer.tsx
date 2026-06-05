import { Link } from 'react-router-dom';
import { Linkedin, Github, Twitter, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { company } from '../../data/company';

const socialIcons: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  X: Twitter,
  Instagram: Instagram,
  YouTube: Youtube,
};

const linkGroups = [
  {
    title: 'Perusahaan',
    links: [
      { to: '/tentang', label: 'Tentang Kami' },
      { to: '/proyek', label: 'Portofolio' },
      { to: '/insight', label: 'Insight' },
      { to: '/kontak', label: 'Kontak' },
    ],
  },
  {
    title: 'Layanan',
    links: [
      { to: '/layanan#platform-engineering', label: 'Platform Engineering' },
      { to: '/layanan#ai-ml', label: 'AI & ML' },
      { to: '/layanan#cloud-devops', label: 'Cloud & DevOps' },
      { to: '/layanan#cybersecurity', label: 'Cybersecurity' },
    ],
  },
  {
    title: 'Sumber Daya',
    links: [
      { to: '/insight', label: 'Blog & Riset' },
      { to: '/kontak', label: 'Konsultasi' },
      { to: '/sitemap.xml', label: 'Sitemap', external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-ink-950">
      <div className="container-page py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet text-ink-950">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M4 7l8-3 8 3-8 3-8-3z" />
                  <path d="M4 12l8 3 8-3" />
                  <path d="M4 17l8 3 8-3" />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold tracking-tighter text-mute-50">
                Gunalab
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm text-mute-400 leading-relaxed">
              {company.tagline} Berdiri sejak {company.foundedYear}, melayani klien di {company.stats[2].value.toLowerCase()} dari berbagai industri.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {company.social.map((s) => {
                const Icon = socialIcons[s.name] ?? ArrowUpRight;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.name}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 text-mute-400 transition-colors hover:border-white/30 hover:text-mute-50"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-mute-500">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.to + link.label}>
                      {link.external ? (
                        <a
                          href={link.to}
                          className="text-sm text-mute-200 transition-colors hover:text-mute-50"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="text-sm text-mute-200 transition-colors hover:text-mute-50"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-mute-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gunalab. Hak cipta dilindungi.</p>
          <p>
            Dibuat dengan disiplin tinggi di Bali, Indonesia.{' '}
            <span className="text-mute-400">v0.1.0</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
