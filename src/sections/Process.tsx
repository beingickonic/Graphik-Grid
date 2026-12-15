import { Card, Container, SectionLabel } from '../components';

const STEPS = [
  { num: '01', title: 'Discover', desc: 'Understanding core brand positioning, audience requirements, and technical scope.' },
  { num: '02', title: 'Design', desc: 'Crafting rigorous typography, visual identities, design tokens, and modular layouts in Figma.' },
  { num: '03', title: 'Build', desc: 'Translating design tokens into semantic, accessible React components and clean CSS architecture.' },
  { num: '04', title: 'Launch', desc: 'Performance audits, cross-browser verification, responsive tuning, and production deployment.' },
];

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        <SectionLabel
          index="06"
          label="PROCESS"
          title="How Ideas Become Products"
          titleId="process-title"
          description="A structured four-step methodology uniting design exploration with engineering precision."
          className="mb-10"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <Card key={step.num} className="p-6">
              <span className="font-mono text-xs font-semibold text-signal">// {step.num}</span>
              <h3 className="mt-2 font-heading text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{step.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

