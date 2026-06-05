import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

const navItems = [
  { to: '/tentang', label: 'Tentang' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/proyek', label: 'Proyek' },
  { to: '/insight', label: 'Insight' },
  { to: '/kontak', label: 'Kontak' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-ink-900/70 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="group inline-flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-lg font-semibold tracking-tighter text-mute-50">
            Gunalab
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'px-3 py-2 text-sm font-medium text-mute-400 transition-colors hover:text-mute-50',
                  isActive && 'text-mute-50',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button to="/kontak" variant="primary" className="pl-4">
            Diskusi Proyek
            <ArrowUpRight className="size-4" aria-hidden />
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-mute-200 hover:text-mute-50"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          'lg:hidden overflow-hidden border-t border-white/10 bg-ink-900/95 backdrop-blur-md transition-[max-height,opacity] duration-300',
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="container-page flex flex-col gap-1 py-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-3 text-base font-medium text-mute-200 transition-colors hover:bg-white/[0.04] hover:text-mute-50',
                  isActive && 'bg-white/[0.04] text-mute-50',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-4">
            <Button to="/kontak" variant="primary" className="w-full">
              Diskusi Proyek
              <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Logo() {
  return (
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
  );
}
