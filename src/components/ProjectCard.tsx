import type { Project } from '../data/content';
import { Button } from './Button';
import { Tag } from './Tag';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy?: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

/**
 * Editorial project card following the Technical Editorial design system:
 * - White card surface with 1px hairline border
 * - Lifts 2px with faint cobalt shadow on hover (respects prefers-reduced-motion)
 * - Top metadata row with monospace index on the left and year on the right
 * - Media container with 8px radius holding the project placeholder
 * - Space Grotesk title, body description, [TAG] chips
 * - Accessible "View Case Study ->" link
 */
export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const {
    index,
    year,
    title,
    description,
    tags,
    image,
    imageAlt,
    link,
    liveUrl,
    repoUrl,
    aspectRatio,
    caseStudy,
  } = project;

  const hasExternalCaseStudyLink =
    !caseStudy && Boolean(link && link.trim() !== '' && link.trim() !== '#');

  return (
    <article
      aria-labelledby={`project-title-${project.id}`}
      className="
        group flex flex-col rounded-card border border-hairline bg-surface p-4 sm:p-5
        shadow-card transition-all duration-200
        hover:-translate-y-0.5 hover:shadow-card-hover
        focus-within:-translate-y-0.5 focus-within:shadow-card-hover
        motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0
      "
    >
      {/* ── Top Row: Index (left) & Year (right) ─────────────────────────── */}
      <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2.5">
        <span className="font-mono text-xs font-medium tracking-[0.1em] text-signal">
          // {index}
        </span>
        <span className="font-mono text-xs tracking-[0.08em] text-ink-secondary">
          {year}
        </span>
      </div>

      {/* ── Media Area: 8px border radius container ─────────────────────── */}
      <div
        className={`relative w-full overflow-hidden rounded-card border border-hairline bg-canvas ${aspectRatio}`}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="
            h-full w-full object-cover transition-transform duration-500
            group-hover:scale-[1.02] motion-reduce:group-hover:scale-100
          "
        />
      </div>

      {/* ── Content Area ────────────────────────────────────────────────── */}
      <div className="mt-4 flex flex-1 flex-col gap-2.5">
        {/* Title in Space Grotesk */}
        <h3
          id={`project-title-${project.id}`}
          className="font-heading text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl"
        >
          {title}
        </h3>

        {/* Short description */}
        <p className="font-body text-sm leading-relaxed text-ink-secondary">
          {description}
        </p>

        {/* Tag chips */}
        <div
          role="list"
          aria-label="Disciplines and technologies"
          className="mt-2 flex flex-wrap gap-1.5"
        >
          {tags.map((tag) => (
            <span key={tag} role="listitem">
              <Tag label={tag} />
            </span>
          ))}
        </div>

        {/* Action buttons */}
        {(liveUrl || repoUrl || (caseStudy && onOpenCaseStudy)) && (
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {caseStudy && onOpenCaseStudy && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
                aria-label={`Read case study: ${title}`}
              >
                Read case study
              </Button>
            )}
            {liveUrl && (
              <Button
                href={liveUrl}
                variant="primary"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live site: ${title}`}
              >
                View Live
              </Button>
            )}
            {repoUrl && (
              <Button
                href={repoUrl}
                variant="secondary"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code: ${title}`}
              >
                Code
              </Button>
            )}
          </div>
        )}

        {/* "View Case Study ->" link only when a real non-# external link exists and no modal caseStudy */}
        {hasExternalCaseStudyLink && (
          <div className="mt-4 pt-2">
            <a
              href={link}
              aria-label={`View case study: ${title}`}
              className="
                group/link inline-flex items-center gap-1.5
                font-mono text-xs font-medium uppercase tracking-[0.08em]
                text-cobalt transition-colors duration-150
                hover:text-cobalt-hover
                focus-visible:rounded-sm focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2
                focus-visible:ring-offset-surface
              "
            >
              <span>View Case Study</span>
              <span
                aria-hidden="true"
                className="
                  inline-block translate-x-0 transition-transform duration-200
                  group-hover/link:translate-x-1 motion-reduce:group-hover/link:translate-x-0
                "
              >
                -&gt;
              </span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
