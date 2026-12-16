import { Card, Container, SectionLabel, Tag } from '../components';
import { skills } from '../data/content';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        <SectionLabel
          index="05"
          label="SKILLS"
          title="Tools & Technologies"
          titleId="skills-title"
          description="Core languages, frameworks, and creative tools used across design and development."
          className="mb-10"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group) => (
            <Card key={group.id} className="p-6 sm:p-8">
              <span className="font-mono text-xs font-medium text-signal">
                // {group.index}
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-ink">
                {group.title}
              </h3>
              <div
                role="list"
                aria-label={`${group.title} skills`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {group.items.map((item) => (
                  <span key={item} role="listitem">
                    <Tag label={item} />
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
