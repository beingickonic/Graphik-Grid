import { useEffect, useRef } from 'react';
import type { Project } from '../data/content';
import { Button } from './Button';
import { Tag } from './Tag';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    document.body.classList.add('overflow-hidden');
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;
  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 z-[60] flex items-stretch justify-center
        bg-ink/80 backdrop-blur-sm
        transition-opacity duration-200 motion-reduce:transition-none
        sm:items-center sm:p-6
      "
    >
      <div
        ref={panelRef}
        className="
          flex h-full w-full min-w-0 flex-col overflow-hidden
          bg-canvas border-hairline shadow-2xl
          transition-transform duration-200 motion-reduce:transition-none
          sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-panel sm:border
        "
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-hairline bg-surface px-4 py-3 sm:px-6">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-signal">
            // {project.index} CASE STUDY
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-hairline bg-surface text-ink transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-7">
          {/* 1. Title & Year */}
          <header className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="case-study-modal-title"
                className="font-heading text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl break-words"
              >
                {project.title}
              </h2>
              <span className="font-mono text-xs tracking-[0.08em] text-ink-secondary shrink-0">
                {project.year}
              </span>
            </div>

            {/* 2. Tags */}
            <div
              role="list"
              aria-label="Project tags"
              className="flex flex-wrap gap-1.5"
            >
              {project.tags.map((tag) => (
                <span key={tag} role="listitem">
                  <Tag label={tag} />
                </span>
              ))}
            </div>
          </header>

          {/* 3. Overview */}
          <section aria-labelledby="cs-overview" className="border-t border-hairline pt-5">
            <h3
              id="cs-overview"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
            >
              // Overview
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink sm:text-base">
              {caseStudy.overview}
            </p>
          </section>

          {/* 4. The problem */}
          <section aria-labelledby="cs-problem" className="border-t border-hairline pt-5">
            <h3
              id="cs-problem"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
            >
              // The problem
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-secondary sm:text-base">
              {caseStudy.problem}
            </p>
          </section>

          {/* 5. My role */}
          <section aria-labelledby="cs-role" className="border-t border-hairline pt-5">
            <h3
              id="cs-role"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
            >
              // My role
            </h3>
            <ul className="mt-2.5 space-y-1.5 font-body text-sm text-ink">
              {caseStudy.role.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Key features */}
          <section aria-labelledby="cs-features" className="border-t border-hairline pt-5">
            <h3
              id="cs-features"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
            >
              // Key features
            </h3>
            <ul className="mt-2.5 space-y-2 font-body text-sm leading-relaxed text-ink">
              {caseStudy.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Tech stack */}
          <section aria-labelledby="cs-stack" className="border-t border-hairline pt-5">
            <h3
              id="cs-stack"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
            >
              // Tech stack
            </h3>
            {caseStudy.techBreakdown && caseStudy.techBreakdown.length > 0 ? (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {caseStudy.techBreakdown.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-card border border-hairline bg-surface p-4"
                  >
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-signal">
                      // {group.category}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {group.items.map((item) => (
                        <li key={item.name} className="text-sm leading-snug">
                          <span className="font-mono text-xs font-semibold text-ink">
                            {item.name}
                          </span>
                          <span className="block font-body text-xs text-ink-secondary mt-0.5">
                            {item.purpose}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div
                role="list"
                aria-label="Technology stack"
                className="mt-3 flex flex-wrap gap-2"
              >
                {caseStudy.stack.map((tech) => (
                  <span key={tech} role="listitem">
                    <Tag label={tech} />
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* 8. Screenshots (only rendered when non-empty) */}
          {caseStudy.screenshots.length > 0 && (
            <section aria-labelledby="cs-screenshots" className="border-t border-hairline pt-5">
              <h3
                id="cs-screenshots"
                className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
              >
                // Screenshots
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {caseStudy.screenshots.map((shot) => (
                  <div
                    key={shot.src}
                    className="aspect-[16/10] w-full overflow-hidden rounded-card border border-hairline bg-surface"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Optional Live / Code Links Footer */}
        {hasLinks && (
          <div className="flex flex-wrap items-center gap-3 border-t border-hairline bg-surface px-4 py-3 sm:px-6">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                variant="primary"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live site: ${project.title}`}
              >
                View Live
              </Button>
            )}
            {project.repoUrl && (
              <Button
                href={project.repoUrl}
                variant="secondary"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code: ${project.title}`}
              >
                Code
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
