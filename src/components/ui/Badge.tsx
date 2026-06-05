import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Props = {
  children: ReactNode;
  tone?: 'default' | 'cyan' | 'lime' | 'violet';
  className?: string;
};

const toneClass: Record<NonNullable<Props['tone']>, string> = {
  default: 'border-white/10 bg-white/[0.04] text-mute-200',
  cyan: 'border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan',
  lime: 'border-accent-lime/30 bg-accent-lime/10 text-accent-lime',
  violet: 'border-accent-violet/30 bg-accent-violet/10 text-accent-violet',
};

export function Badge({ children, tone = 'default', className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider',
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
