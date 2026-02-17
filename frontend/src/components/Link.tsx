import NextLink, { LinkProps } from 'next/link';
import { PropsWithChildren } from 'react';

type LinkVariant = 'primary' | 'secondary';

type AppLinkProps = PropsWithChildren<
  LinkProps & {
    variant?: LinkVariant;
    className?: string;
  }
>;

const variantClasses: Record<LinkVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90',
  secondary:
    'border border-border bg-background text-foreground hover:bg-surface-muted',
};

export function Link({
  variant = 'primary',
  className = '',
  children,
  ...props
}: AppLinkProps) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-md px-4 py-3 text-center text-sm font-medium transition';

  return (
    <NextLink
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </NextLink>
  );
}
