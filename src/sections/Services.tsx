import { Card, Container, SectionLabel, Tag } from '../components';

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        <SectionLabel
          index="03"
          label="SERVICES"
          title="Disciplines & Capabilities"
          titleId="services-title"
          description="Bridging graphic identity and web engineering into an uninterrupted, cohesive workflow."
          className="mb-10"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 sm:p-8">
            <span className="font-mono text-xs text-signal font-medium">// 01</span>
            <h3 className="mt-2 font-heading text-xl font-bold text-ink">Visual &amp; Brand Design</h3>
            <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
              Logo &amp; brand systems, typography, editorial layouts, and marketing collateral.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag label="BRAND IDENTITY" />
              <Tag label="TYPOGRAPHY" />
              <Tag label="EDITORIAL" />
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <span className="font-mono text-xs text-signal font-medium">// 02</span>
            <h3 className="mt-2 font-heading text-xl font-bold text-ink">Web &amp; Frontend Engineering</h3>
            <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
              Full bespoke website development, design system implementation, and responsive UI.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag label="REACT" />
              <Tag label="TYPESCRIPT" />
              <Tag label="TAILWIND" />
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}

