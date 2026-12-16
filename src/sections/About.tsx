import { Card, Container, SectionLabel, Tag } from '../components';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        <SectionLabel
          index="04"
          label="ABOUT"
          title="Design & Engineering in Tandem"
          titleId="about-title"
          description="A multidisciplinary designer and builder focusing on the convergence of typography, systems design, and modern web code."
          className="mb-10"
        />

        <Card className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-card border border-hairline bg-canvas">
                <img
                  src="/images/portrait.webp"
                  alt="Muriithi Derrick portrait"
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-8 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-signal font-medium">
                // MURIITHI DERRICK
              </span>
              <h3 className="font-heading text-2xl font-bold text-ink">
                Designing with code, coding with design intention.
              </h3>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                By maintaining fluency in both visual design tools and production frontend code, I eliminate the handoff gap between static mockups and living software.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Tag label="NAIROBI, KENYA" />
                <Tag label="5+ YEARS" />
                <Tag label="50+ PROJECTS" />
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}

