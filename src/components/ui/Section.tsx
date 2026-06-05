import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Props = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  children,
  className,
  innerClassName,
}: Props) {
  return (
    <section id={id} className={cn('section', className)}>
      <div className="container-page">
        {(eyebrow || title || description) && (
          <header
            className={cn(
              'mb-12 sm:mb-16 max-w-3xl',
              align === 'center' && 'mx-auto text-center',
            )}
          >
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-mute-50">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base sm:text-lg text-mute-400 leading-relaxed">
                {description}
              </p>
            )}
          </header>
        )}
        <div className={innerClassName}>{children}</div>
      </div>
    </section>
  );
}
