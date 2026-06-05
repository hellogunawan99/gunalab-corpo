import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  interactive?: boolean;
};

export function Card({ className, children, interactive = false, ...rest }: Props) {
  return (
    <div
      className={cn(
        'panel shadow-card transition-all duration-300',
        interactive &&
          'hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-glow',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
