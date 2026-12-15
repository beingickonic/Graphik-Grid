import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Enforces the 1440px max content width and responsive outer margins
 * (1rem on mobile, 3rem on desktop).
 */
export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-content px-4 md:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

