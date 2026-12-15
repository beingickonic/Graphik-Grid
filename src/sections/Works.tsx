import { useMemo, useState } from 'react';
import { Container, ProjectCard } from '../components';
import { projects } from '../data/content';
import type { ProjectCategory } from '../data/content';

type FilterTabId = 'all' | ProjectCategory;

interface FilterTab {
  id: FilterTabId;
  label: string;
}

const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Graphic Design' },
  { id: 'web', label: 'Web Development' },
];

export function Works() {
  const [activeTab, setActiveTab] = useState<FilterTabId>('all');

  const filteredProjects = useMemo(() => {
    if (activeTab === 'all') return projects;
    return projects.filter((project) => project.category === activeTab);
  }, [activeTab]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        {/* ── Section Header ─────────────────────────────────────────── */}
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
            // 01 WORK
          </p>
          <h2
            id="work-heading"
            className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            SELECTED WORKS &amp; CASE STUDIES
          </h2>
          <p className="mt-3 max-w-2xl font-body text-base text-ink-secondary leading-relaxed">
            A curated selection of visual identities, editorial design, and full-stack web applications.
          </p>
          <div className="mt-4 h-[1px] w-16 bg-cobalt" aria-hidden="true" />
        </header>

        {/* ── Filter Tabs ────────────────────────────────────────────── */}
        <nav
          aria-label="Filter selected works"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count =
              tab.id === 'all'
                ? projects.length
                : projects.filter((p) => p.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'inline-flex items-center gap-2 rounded-control border px-4 py-2',
                  'font-mono text-xs uppercase tracking-[0.08em] font-medium transition-all duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
                  isActive
                    ? 'border-cobalt bg-cobalt text-white shadow-card'
                    : 'border-hairline bg-surface text-ink-secondary hover:border-cobalt/40 hover:bg-muted hover:text-ink',
                ].join(' ')}
              >
                <span>{tab.label}</span>
                <span
                  aria-hidden="true"
                  className={[
                    'rounded-full px-1.5 py-0.2 text-[10px] leading-tight',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-muted text-ink-secondary border border-hairline',
                  ].join(' ')}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ── Varied-Height Masonry-Style Grid ────────────────────────── */}
        {/*
          Layout structure:
          - Desktop (1024px+): 3 columns (or 2 columns if 2 items)
          - Tablet (768-1023px): 2 columns
          - Mobile (< 768px): 1 column
          - Break-inside-avoid prevents cards from breaking across columns.
          - Container adapts when 1 or 2 items remain so the grid stays balanced.
        */}
        <div
          role="region"
          aria-live="polite"
          aria-label="Filtered project list"
          className={[
            filteredProjects.length === 1
              ? 'max-w-md mx-auto'
              : filteredProjects.length === 2
              ? 'columns-1 md:columns-2 max-w-4xl mx-auto gap-6 [&>*]:mb-6 [&>*]:break-inside-avoid'
              : 'columns-1 md:columns-2 lg:columns-3 gap-6 [&>*]:mb-6 [&>*]:break-inside-avoid',
          ].join(' ')}
        >
          {filteredProjects.map((project) => (
            <div key={project.id} className="inline-block w-full">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
