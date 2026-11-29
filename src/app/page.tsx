import { HeroSection } from '../components/hero-section';
import { SiteNavigation } from '../components/site-navigation';

export default function HomePage() {
  return (
    <>
      <SiteNavigation />

      <main className="mx-auto max-w-[1120px] space-y-12 px-5 pt-10 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:px-8 md:space-y-20 md:py-16">
        <HeroSection />

        <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
          <h2 id="projects-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            Selected Projects
          </h2>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24">
          <h2 id="experience-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            Experience
          </h2>
        </section>

        <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
          <h2 id="skills-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            Technical Skills
          </h2>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-white/10 pt-8 md:pt-12">
          <h2 id="contact-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            Get in touch
          </h2>
        </section>
      </main>
    </>
  );
}
