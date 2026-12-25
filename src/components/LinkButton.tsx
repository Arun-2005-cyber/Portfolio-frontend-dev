import type { ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Props = Omit<LinkProps, 'className' | 'children'> & {
  variant?: 'primary' | 'ghost';
  className?: string;
  children: ReactNode;
};

/** A router link that looks and behaves like a Bootstrap button. */
export default function LinkButton({ variant = 'primary', className = '', children, ...rest }: Props) {
  const base = variant === 'primary' ? 'btn btn-primary' : 'btn btn-light btn-ghost';
  return (
    <Link className={`${base} ${className}`.trim()} {...rest}>
      {children}
    </Link>
  );
}
