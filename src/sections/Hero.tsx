import { useState } from 'react';
import { Button, Card, Container, StatusBadge, Tag } from '../components';
import { siteContent } from '../data/content';

export function Hero() {
  const { hero, identity } = siteContent;
  const { mockup } = hero;

  const [websiteError, setWebsiteError] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip py-8 sm:py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 md:grid-cols-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography, CTAs, Stats */}
          <div className="md:col-span-6 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary">
                {hero.kicker}
              </span>
              <StatusBadge
                status="available"
                label={identity.availabilityFull}
              />
            </div>

            <h1
              id="hero-heading"
              className="font-heading text-[2.625rem] font-bold leading-[1.03] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.5rem]"
            >
              <span className="block text-ink">{hero.headlinePrimary}</span>
              <span className="mt-1 block text-cobalt">
                {hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-ink-secondary sm:text-lg">
              {hero.subheading}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={hero.primaryCta.href} variant="primary" size="md">
                {hero.primaryCta.label}
              </Button>
              <Button
                href={hero.secondaryCta.href}
                variant="secondary"
                size="md"
              >
                {hero.secondaryCta.label}
              </Button>
              <Button
                href="/Derrick-Muriithi-CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                Download CV
              </Button>
            </div>

            {/* Three Key Stats */}
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-hairline pt-5 sm:mt-10 sm:max-w-lg sm:gap-8 sm:pt-6">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    <span className="text-signal">{stat.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Layered Browser + Poster + Logo Composition */}
          <div className="md:col-span-6 lg:col-span-5">
            <div className="relative mx-auto max-w-xl px-0 pb-0 pt-0 sm:px-10 sm:pb-16 sm:pt-4 lg:px-12 lg:pb-20 xl:px-14 xl:pb-24">
              {/* Main Browser Mockup */}
              <Card
                radius="panel"
                interactive={false}
                className="relative z-10 overflow-hidden"
              >
                {/* Browser Top Chrome */}
                <div className="flex items-center justify-between gap-3 border-b border-hairline bg-muted px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                    <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                  </div>
                  <div className="truncate rounded-control border border-hairline bg-surface px-3 py-1 font-mono text-[11px] text-ink-secondary">
                    https://{mockup.browserUrl}
                  </div>
                  <Tag label={mockup.website.tag} className="hidden sm:inline-flex" />
                </div>

                {/* Browser Viewport Frame with Padding */}
                <div className="bg-canvas p-3 sm:p-4">
                  <div className="relative flex aspect-[4/3] w-full items-start justify-center overflow-hidden rounded-card border border-hairline bg-canvas">
                    {websiteError ? (
                      <div
                        role="img"
                        aria-label={mockup.website.alt}
                        className="flex h-full w-full flex-col items-center justify-center bg-muted p-4 text-center"
                      >
                        <span className="font-mono text-xs uppercase tracking-wider text-ink-secondary">
                          // {mockup.website.caption}
                        </span>
                        <span className="mt-1 font-heading text-sm font-semibold text-ink">
                          Platform Preview
                        </span>
                      </div>
                    ) : (
                      <img
                        src={mockup.website.src}
                        alt={mockup.website.alt}
                        width={1254}
                        height={1254}
                        fetchPriority="high"
                        decoding="async"
                        onError={() => setWebsiteError(true)}
                        className="h-full w-full object-contain object-top"
                      />
                    )}
                  </div>
                </div>
              </Card>

              {/* Dedicated Mobile Identity Cards (< 640px) */}
              <div className="mt-3 grid grid-cols-2 gap-3 sm:hidden">
                <Card
                  as="aside"
                  aria-label={mockup.poster.caption}
                  className="p-2"
                >
                  {posterError ? (
                    <div
                      role="img"
                      aria-label={mockup.poster.alt}
                      className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[6px] border border-hairline bg-muted p-2 text-center"
                    >
                      <span className="font-mono text-[10px] uppercase text-ink-secondary">
                        {mockup.poster.caption}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={mockup.poster.src}
                      alt={mockup.poster.alt}
                      width={520}
                      height={680}
                      onError={() => setPosterError(true)}
                      className="block aspect-[4/3] w-full rounded-[6px] border border-hairline object-cover"
                    />
                  )}
                  <div className="mt-2 flex items-center justify-between gap-1 px-0.5">
                    <span className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-ink">
                      {mockup.poster.caption}
                    </span>
                    <span className="font-mono text-[10px] text-signal">01</span>
                  </div>
                </Card>

                <Card
                  as="aside"
                  aria-label={mockup.logo.caption}
                  className="p-2"
                >
                  {logoError ? (
                    <div
                      role="img"
                      aria-label={mockup.logo.alt}
                      className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[6px] border border-hairline bg-muted p-2 text-center"
                    >
                      <span className="font-mono text-[10px] uppercase text-ink-secondary">
                        {mockup.logo.caption}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={mockup.logo.src}
                      alt={mockup.logo.alt}
                      width={1536}
                      height={1024}
                      onError={() => setLogoError(true)}
                      className="block aspect-[4/3] w-full rounded-[6px] border border-hairline object-cover"
                    />
                  )}
                  <div className="mt-2 flex items-center justify-between gap-1 px-0.5">
                    <span className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-ink">
                      {mockup.logo.caption}
                    </span>
                    <Tag label={mockup.logo.tag} className="hidden min-[420px]:inline-flex px-1.5 py-0.5 text-[9px]" />
                  </div>
                </Card>
              </div>

              {/* Desktop/Tablet Overlapping Poster Card (outer bottom-left edge, slightly rotated) */}
              <Card
                as="aside"
                aria-label={mockup.poster.caption}
                className="hidden sm:block absolute bottom-0 left-0 z-20 w-[104px] -rotate-3 p-2 transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none motion-reduce:hover:-rotate-3 lg:w-[112px] xl:w-[136px]"
              >
                {posterError ? (
                  <div
                    role="img"
                    aria-label={mockup.poster.alt}
                    className="flex aspect-[520/680] w-full flex-col items-center justify-center rounded-[6px] border border-hairline bg-muted p-2 text-center"
                  >
                    <span className="font-mono text-[10px] uppercase text-ink-secondary">
                      {mockup.poster.caption}
                    </span>
                  </div>
                ) : (
                  <img
                    src={mockup.poster.src}
                    alt={mockup.poster.alt}
                    width={520}
                    height={680}
                    decoding="async"
                    onError={() => setPosterError(true)}
                    className="block aspect-[520/680] w-full rounded-[6px] border border-hairline object-cover"
                  />
                )}
                <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5 sm:mt-2">
                  <span className="truncate font-mono text-[9px] font-medium uppercase tracking-wider text-ink sm:text-[10px]">
                    {mockup.poster.caption}
                  </span>
                  <span className="font-mono text-[9px] text-signal sm:text-[10px]">01</span>
                </div>
              </Card>

              {/* Desktop/Tablet Overlapping Logo Card (outer bottom-right edge) */}
              <Card
                as="aside"
                aria-label={mockup.logo.caption}
                className="hidden sm:block absolute bottom-3 right-0 z-30 w-[112px] rotate-3 p-2 transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none motion-reduce:hover:rotate-3 lg:bottom-4 lg:w-[120px] xl:bottom-6 xl:w-[144px]"
              >
                {logoError ? (
                  <div
                    role="img"
                    aria-label={mockup.logo.alt}
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[6px] border border-hairline bg-muted p-2 text-center"
                  >
                    <span className="font-mono text-[10px] uppercase text-ink-secondary">
                      {mockup.logo.caption}
                    </span>
                  </div>
                ) : (
                  <img
                    src={mockup.logo.src}
                    alt={mockup.logo.alt}
                    width={1536}
                    height={1024}
                    decoding="async"
                    onError={() => setLogoError(true)}
                    className="block aspect-[4/3] w-full rounded-[6px] border border-hairline object-cover"
                  />
                )}
                <div className="mt-2 flex items-center justify-between gap-1 px-0.5">
                  <span className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-ink">
                    {mockup.logo.caption}
                  </span>
                  <Tag label={mockup.logo.tag} className="px-1.5 py-0.5 text-[9px] xl:text-[10px]" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

