import { useEffect, useRef, useState } from 'react';
import { Button, Container, StatusBadge } from '../components';
import { siteContent } from '../data/content';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { identity, navigation } = siteContent;

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        openButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleClose = () => {
    setMenuOpen(false);
    openButtonRef.current?.focus();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <Container>
        <div className="flex h-16 lg:h-[72px] items-center justify-between gap-4">
          {/* Left: Brand Name / Logo */}
          <a
            href="#top"
            className="group inline-flex items-center gap-3 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-control border border-hairline bg-surface p-1 transition-colors duration-200 group-hover:border-cobalt">
              <img
                src="/images/graphik-grid-logo.webp"
                alt="Graphik Grid logo"
                width={40}
                height={40}
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-base font-bold tracking-tight text-ink">
                {identity.name}
              </span>
              <span className="mt-0.5 hidden font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary sm:inline">
                Design // Code
              </span>
            </span>
          </a>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-signal font-mono text-xs uppercase tracking-[0.08em] text-ink-secondary transition-colors duration-150 hover:text-ink focus-visible:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Status Badge, CTA, Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <StatusBadge
              status="online"
              label={identity.availabilityShort}
              className="hidden sm:inline-flex"
            />
            <Button
              href={navigation.ctaHref}
              variant="primary"
              size="sm"
              className="hidden md:inline-flex"
            >
              {navigation.ctaLabel}
            </Button>

            {/* Mobile Hamburger Trigger */}
            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-hairline bg-surface text-ink transition-colors hover:bg-muted md:hidden"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Full-Screen Navigation Overlay */}
      {menuOpen && (
        <div
          id="mobile-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas p-4 sm:p-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-ink font-mono text-xs font-semibold text-surface"
              >
                {identity.shortMark}
              </span>
              <span className="font-heading text-base font-bold text-ink">
                {identity.name}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-hairline bg-surface text-ink transition-colors hover:bg-muted"
            >
              <svg
                width="20"
                height="20"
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

          <nav aria-label="Mobile navigation links" className="my-auto py-8">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
              // NAVIGATION
            </p>
            <ul className="flex flex-col gap-4">
              {navigation.links.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-hairline pb-3 font-heading text-3xl font-bold tracking-tight text-ink transition-colors hover:text-cobalt"
                  >
                    <span className="font-mono text-xs font-medium text-signal">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 border-t border-hairline pt-5">
            <div className="flex items-center justify-between">
              <StatusBadge status="online" label={identity.availabilityFull} />
              <span className="font-mono text-xs text-ink-secondary">
                Nairobi, KE
              </span>
            </div>
            <Button
              href={navigation.ctaHref}
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              {navigation.ctaLabel}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

