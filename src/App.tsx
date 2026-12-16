import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { WhatsAppButton } from './components';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Navbar } from './sections/Navbar';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';
import { VisualGallery } from './sections/VisualGallery';
import { Works } from './sections/Works';

export function App() {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-cobalt focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-on-cobalt"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 pb-20 sm:pb-12">
        <Hero />
        <Works onCaseStudyOpenChange={setIsCaseStudyOpen} />
        <VisualGallery />
        <Services />
        <About />
        <Skills />
        <Experience />
        <Process />
        <Contact />
      </main>

      <WhatsAppButton hidden={isCaseStudyOpen} />
      <Analytics />
    </div>
  );
}

export default App;
