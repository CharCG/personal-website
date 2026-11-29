import type { HTMLAttributes, ReactNode } from 'react';

type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  icon?: ReactNode;
};

export function Chip({ children, className = '', icon, ...props }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary px-4 py-2 text-xs text-foreground ${className}`}
      {...props}
    >
      {icon}
      <span className="truncate">{children}</span>
    </span>
  );
}
