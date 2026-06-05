import { cn } from '../../utils/cn';

type Props = {
  className?: string;
};

export function BackgroundGrid({ className }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 grid-bg opacity-70',
        className,
      )}
    />
  );
}
