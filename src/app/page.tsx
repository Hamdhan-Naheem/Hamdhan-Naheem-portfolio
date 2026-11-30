import { AboutSection } from '../components/about-section';
import { ContactSection } from '../components/contact-section';
import { ExperienceSection } from '../components/experience-section';
import { HeroSection } from '../components/hero-section';
import { SelectedProjectsSection } from '../components/selected-projects-section';
import { SiteNavigation } from '../components/site-navigation';
import { TechnicalSkillsSection } from '../components/technical-skills-section';

export default function HomePage() {
  return (
    <>
      <SiteNavigation />

      <main className="mx-auto max-w-[1120px] space-y-12 px-5 pt-10 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:px-8 md:space-y-20 md:py-16">
        <HeroSection />

        <SelectedProjectsSection />

        <ExperienceSection />

        <TechnicalSkillsSection />

        <AboutSection />

        <ContactSection />
      </main>
    </>
  );
}
