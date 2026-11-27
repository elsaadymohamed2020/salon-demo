import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-btn font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:bg-raised disabled:text-subtle disabled:opacity-100 disabled:hover:opacity-100',
  {
    variants: {
      variant: {
        default: 'bg-accent-em text-on-em hover:opacity-85',
        outline: 'border border-line-strong bg-transparent text-ink hover:border-ink',
        ghost: 'text-muted hover:text-ink',
      },
      size: {
        sm: 'h-9 px-4 text-small',
        md: 'h-12 px-8 text-body',
        icon: 'h-9 w-9 text-[15px]',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
