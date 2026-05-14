import { type ButtonHTMLAttributes, forwardRef } from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';

type Variant = 'primary' | 'dark' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-brand-amber text-brand-ink hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand-midnight focus-visible:ring-offset-2',
  dark:    'bg-brand-midnight text-brand-paper hover:bg-brand-midnight/90 focus-visible:ring-2 focus-visible:ring-brand-midnight focus-visible:ring-offset-2',
  ghost:   'border border-brand-ink/20 text-brand-ink hover:bg-brand-ink hover:text-brand-paper focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', href, external, className, children, ...props }, ref) => {
    const classes = clsx(
      'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 cursor-pointer select-none',
      variantClasses[variant],
      sizeClasses[size],
      className,
    );

    if (href) {
      const linkProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
      return (
        <Link href={href} className={classes} {...linkProps}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
export default Button;
