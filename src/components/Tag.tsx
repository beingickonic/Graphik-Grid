interface TagProps {
  label: string;
  bracketed?: boolean;
  className?: string;
}

/**
 * Monospace chip rendered as [LABEL] on muted background with hairline border.
 */
export function Tag({ label, bracketed = true, className = '' }: TagProps) {
  const formatted = bracketed ? `[${label.toUpperCase()}]` : label;

  return (
    <span
      className={`inline-flex items-center rounded-control bg-muted border border-hairline px-2.5 py-1 font-mono text-[12px] leading-none text-ink tracking-wide ${className}`}
    >
      {formatted}
    </span>
  );
}

