import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

type Props = {
  children: ReactNode;
};

export function PageShell({ children }: Props) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent-cyan focus:px-3 focus:py-2 focus:text-ink-950"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main" className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
}
