import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type CommonProps = {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  children: ReactNode;
  className?: string;
  showArrowOnHover?: boolean;
};

type AnchorButtonProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<'primary' | 'secondary', string> = {
  primary:
    'bg-cobalt text-on-cobalt border border-cobalt hover:bg-cobalt-hover hover:border-cobalt-hover shadow-card hover:shadow-card-hover',
  secondary:
    'bg-surface text-ink border border-hairline hover:bg-muted shadow-card',
};

const SIZE_CLASSES: Record<'sm' | 'md', string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-3 text-xs sm:text-[13px]',
};

/**
 * Reusable Technical Editorial button or link CTA.
 * Primary buttons reveal a monospace "->" indicator on hover and focus.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    showArrowOnHover,
  } = props;

  const hasArrow = showArrowOnHover ?? variant === 'primary';
  const classes = [
    'group inline-flex items-center justify-center rounded-control font-mono uppercase tracking-[0.06em] font-medium whitespace-nowrap transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {hasArrow && (
        <span
          aria-hidden="true"
          className="inline-block max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-[1.5rem] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[1.5rem] group-focus-visible:opacity-100"
        >
          -&gt;
        </span>
      )}
    </>
  );

  if (typeof props.href === 'string') {
    const {
      variant: _v,
      size: _s,
      children: _c,
      className: _cl,
      showArrowOnHover: _a,
      href,
      ...anchorProps
    } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    children: _c,
    className: _cl,
    showArrowOnHover: _a,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

