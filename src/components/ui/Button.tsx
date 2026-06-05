import { Link } from 'react-router-dom';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type AsButton = CommonProps & { to?: never } & ComponentProps<'button'>;
type AsLink = CommonProps & { to: string; href?: never } & Omit<ComponentProps<typeof Link>, 'to'>;

export function Button(props: AsButton | AsLink) {
  const variant = props.variant ?? 'primary';
  const className = cn(variantClass[variant], props.className);

  if ('to' in props && props.to) {
    const { to, children, variant: _v, className: _c, ...rest } = props;
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  const { children, variant: _v, className: _c, ...rest } = props as AsButton;
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}
