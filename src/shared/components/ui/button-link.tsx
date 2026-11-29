import Link from 'next/link';
import type { ComponentProps } from 'react';

const variantClassNames = {
  primary: 'bg-primary text-primary-foreground hover:opacity-85 focus-visible:outline-foreground',
  secondary:
    'border border-border bg-surface text-foreground hover:border-foreground/30 hover:bg-secondary focus-visible:outline-foreground',
  inverted: 'bg-surface text-foreground hover:opacity-85 focus-visible:outline-primary-foreground',
} as const;

const sizeClassNames = {
  sm: 'min-h-12 gap-2 px-4 text-sm',
  md: 'min-h-14 gap-2 px-6 text-base',
  lg: 'min-h-16 gap-4 px-8 text-base',
} as const;

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: keyof typeof variantClassNames;
  size?: keyof typeof sizeClassNames;
  className?: string;
};

export function ButtonLink({ variant = 'primary', size = 'md', className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={[
        'group inline-flex items-center justify-center rounded-2xl font-medium transition-[background-color,border-color,opacity,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:active:scale-[0.98]',
        variantClassNames[variant],
        sizeClassNames[size],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}
