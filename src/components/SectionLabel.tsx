interface SectionLabelProps {
  index: string;
  label: string;
  title?: string;
  titleId?: string;
  description?: string;
  className?: string;
}

/**
 * Technical editorial section header following the "// 01 WORK" pattern.
 */
export function SectionLabel({
  index,
  label,
  title,
  titleId,
  description,
  className = '',
}: SectionLabelProps) {
  return (
    <div className={className}>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
        <span>// </span>
        <span className="font-medium text-signal">{index}</span>
        <span> {label}</span>
      </p>
      {title && (
        <h2
          id={titleId}
          className="mt-2 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-ink"
        >
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-3 max-w-2xl font-body text-base text-ink-secondary leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

