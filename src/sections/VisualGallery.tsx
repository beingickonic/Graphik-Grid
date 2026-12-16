import { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '../components';
import { gallery } from '../data/content';
import type { GalleryItem } from '../data/content';

export function VisualGallery() {
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const triggerButtonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const activeItem: GalleryItem | null =
    activeItemIndex !== null ? gallery[activeItemIndex] : null;

  // Handle open lightbox & focus management
  const handleOpen = (index: number) => {
    setActiveItemIndex(index);
  };

  const handleClose = useCallback(() => {
    const currentId = activeItem?.id;
    setActiveItemIndex(null);
    if (currentId) {
      // Return focus to the triggering grid button
      setTimeout(() => {
        triggerButtonRefs.current.get(currentId)?.focus();
      }, 10);
    }
  }, [activeItem]);

  const handlePrev = useCallback(() => {
    setActiveItemIndex((prev) => (prev !== null ? (prev === 0 ? gallery.length - 1 : prev - 1) : null));
  }, []);

  const handleNext = useCallback(() => {
    setActiveItemIndex((prev) => (prev !== null ? (prev === gallery.length - 1 ? 0 : prev + 1) : null));
  }, []);

  // Keyboard navigation inside lightbox (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (activeItemIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the modal close button
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItemIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        {/* ── Section Header ─────────────────────────────────────────── */}
        <header className="mb-10 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
            // 02 VISUAL GALLERY
          </p>
          <h2
            id="gallery-heading"
            className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            POSTERS, LOGOS &amp; BRAND BOARDS
          </h2>
          <p className="mt-3 max-w-2xl font-body text-base text-ink-secondary leading-relaxed">
            A curated archive of graphic design experiments, identity marks, posters, and brand artifacts.
          </p>
          <div className="mt-4 h-[1px] w-16 bg-cobalt" aria-hidden="true" />
        </header>

        {/* ── Masonry Grid ───────────────────────────────────────────── */}
        {/*
          Responsive layout:
          - Mobile (<480px): 1 column
          - Small screens (480px–767px): 2 columns
          - Tablet (768px–1023px): 2 columns
          - Desktop (1024px+): 4 columns
          - Gap: 0.75rem (12px) on mobile, 1rem (16px) on tablet/desktop
        */}
        <div
          role="region"
          aria-label="Graphic design gallery"
          className="columns-1 min-[480px]:columns-2 md:columns-2 lg:columns-4 gap-3 sm:gap-4 lg:gap-4 [&>*]:mb-3 sm:[&>*]:mb-4 lg:[&>*]:mb-4 [&>*]:break-inside-avoid"
        >
          {gallery.map((item, index) => (
            <div key={item.id} className="inline-block w-full">
              <button
                type="button"
                ref={(el) => {
                  if (el) triggerButtonRefs.current.set(item.id, el);
                  else triggerButtonRefs.current.delete(item.id);
                }}
                onClick={() => handleOpen(index)}
                aria-label={`View ${item.category}: ${item.title}, ${item.year}`}
                className="
                  group relative block w-full overflow-hidden rounded-card border border-hairline bg-surface
                  text-left shadow-card transition-all duration-200
                  hover:-translate-y-0.5 hover:shadow-card-hover
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas
                  motion-reduce:transition-none motion-reduce:hover:translate-y-0
                "
              >
                {/* Image Container */}
                <div className={`relative w-full overflow-hidden bg-canvas ${item.aspectRatio}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="
                      h-full w-full object-cover transition-transform duration-300 ease-out
                      group-hover:scale-[1.04]
                      motion-reduce:transition-none motion-reduce:group-hover:scale-100
                    "
                  />
                </div>

                {/* Hover Monospace Overlay Label (Legible on light and dark) */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0 flex items-end p-3
                    bg-gradient-to-t from-ink/80 via-ink/20 to-transparent
                    opacity-0 transition-opacity duration-200
                    group-hover:opacity-100 group-focus-visible:opacity-100
                    motion-reduce:transition-none
                  "
                >
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-hairline bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink backdrop-blur-sm shadow-sm">
                    <span>// {item.category.toUpperCase()}</span>
                    <span className="text-signal">{item.year}</span>
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </Container>

      {/* ── Accessible Modal Lightbox ────────────────────────────────── */}
      {activeItem !== null && activeItemIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Visual preview: ${activeItem.title}`}
          onClick={(e) => {
            // Close when clicking directly on the backdrop outside the modal card
            if (e.target === e.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4 sm:p-6"
        >
          <div className="relative flex max-h-[92vh] max-w-4xl w-full flex-col overflow-hidden rounded-panel border border-hairline bg-surface shadow-2xl">
            {/* Top Bar: Title, Year, Category tag, and Close Button */}
            <div className="flex items-center justify-between border-b border-hairline bg-canvas/80 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold uppercase text-signal">
                  // {activeItem.category.toUpperCase()}
                </span>
                <span className="font-mono text-xs text-ink-secondary">
                  {activeItem.year}
                </span>
                <span className="hidden font-heading text-sm font-bold text-ink sm:inline">
                  — {activeItem.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden font-mono text-[11px] text-ink-secondary lg:inline">
                  ESC to close • ← / → to navigate
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close preview dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-hairline bg-surface text-ink transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
            </div>

            {/* Lightbox Media Container */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-canvas p-4 sm:p-6">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                loading="lazy"
                decoding="async"
                className="max-h-[68vh] w-auto max-w-full rounded-card border border-hairline object-contain shadow-card"
              />

              {/* Prev Button */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="View previous image"
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-control border border-hairline bg-surface/90 text-ink shadow-card transition-all hover:bg-surface hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M13 16L7 10L13 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="View next image"
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-control border border-hairline bg-surface/90 text-ink shadow-card transition-all hover:bg-surface hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 4L13 10L7 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Bottom Bar: Title, Description, and Counter */}
            <div className="flex items-center justify-between border-t border-hairline bg-surface px-4 py-3 sm:px-6">
              <div>
                <h3 className="font-heading text-base font-bold text-ink">
                  {activeItem.title}
                </h3>
                <p className="font-mono text-xs text-ink-secondary">
                  Graphic design &amp; visual artifact specimen • {activeItem.year}
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-signal">
                {(activeItemIndex + 1).toString().padStart(2, '0')} /{' '}
                {gallery.length.toString().padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
