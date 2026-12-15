export type BadgeStatus = 'available' | 'in-progress' | 'online';

interface StatusBadgeProps {
  status?: BadgeStatus;
  label?: string;
  className?: string;
}

const DEFAULT_LABELS: Record<BadgeStatus, string> = {
  available: 'Available for projects',
  'in-progress': 'In progress',
  online: 'Available',
};

const DOT_CLASSES: Record<BadgeStatus, string> = {
  available: 'bg-cobalt',
  'in-progress': 'bg-signal',
  online: 'bg-[#16A34A]',
};

/**
 * Full-pill status indicator with a 6px dot and monospace label.
 */
export function StatusBadge({
  status = 'available',
  label,
  className = '',
}: StatusBadgeProps) {
  const displayLabel = label ?? DEFAULT_LABELS[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-surface border border-hairline px-3 py-1 font-mono text-[11px] sm:text-xs text-ink tracking-wide whitespace-nowrap ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full shrink-0 ${DOT_CLASSES[status]}`}
      />
      <span>{displayLabel}</span>
    </span>
  );
}

