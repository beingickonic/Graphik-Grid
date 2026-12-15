import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  interactive?: boolean;
  radius?: 'card' | 'panel';
  as?: 'div' | 'article' | 'section' | 'aside';
  className?: string;
}

/**
 * Editorial white surface card with 1px hairline border and subtle lift on hover.
 */
export function Card({
  children,
  interactive = true,
  radius = 'card',
  as: Component = 'div',
  className = '',
  ...rest
}: CardProps) {
  const radiusClass = radius === 'panel' ? 'rounded-panel' : 'rounded-card';
  const interactionClasses = interactive
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover'
    : '';

  return (
    <Component
      className={`bg-surface border border-hairline shadow-card ${radiusClass} ${interactionClasses} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

