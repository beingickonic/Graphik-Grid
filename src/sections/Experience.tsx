import { Card, Container, SectionLabel } from '../components';
import { experience } from '../data/content';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        <SectionLabel
          index="06"
          label="EXPERIENCE"
          title="Experience & Education"
          titleId="experience-title"
          description="Background spanning freelance creative production, IT support, and formal computing education."
          className="mb-10"
        />

        <ol className="relative space-y-6 border-l border-hairline pl-6 sm:pl-8">
          {experience.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full bg-cobalt ring-4 ring-canvas sm:-left-[37px]"
              />
              <Card className="p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="font-heading text-lg font-bold text-ink sm:text-xl">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-signal shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-ink-secondary">
                  {item.organisation}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
