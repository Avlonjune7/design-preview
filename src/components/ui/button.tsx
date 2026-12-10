import * as React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { cn } from '@/lib/utils';

const variants = {
  default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
  outline: 'border border-input bg-card text-foreground hover:bg-accent',
  ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
};

const sizes = {
  default: 'h-8 px-3',
  sm: 'h-7 px-2.5',
  icon: 'h-8 w-8',
};

interface ButtonStyleProps {
  variant?: keyof typeof variants | null;
  size?: keyof typeof sizes | null;
}

function buttonVariants({
  variant = 'default',
  size = 'default',
  class: extraClass,
  className,
}: ButtonStyleProps & ({ class?: ClassValue; className?: never } | { class?: never; className?: ClassValue }) = {}) {
  return clsx(
    'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
    variant && variants[variant],
    size && sizes[size],
    extraClass,
    className
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleProps {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export { Button, buttonVariants };
