import { DownloadCvLink } from './download-cv-link';

export function HeroSection() {
  return (
    <section aria-labelledby="portfolio-title" className="space-y-3 md:py-8">
      <p className="text-sm font-semibold tracking-wide text-(--color-muted)">
        Senior Software Engineer
      </p>
      <h1 id="portfolio-title" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        Hamdhan Naheem
      </h1>
      <p className="text-lg text-(--color-accent)">Full-Stack Development &amp; AI Integration</p>
      <p className="max-w-xl text-base text-(--color-muted)">
        I build web applications across frontend, backend, and cloud deployment. My work
        includes AI integrations for legal review and a video studio that turns notes into
        narrated educational videos.
      </p>
      <div className="flex flex-wrap items-start gap-3 pt-3">
        <a
          href="#projects"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-(--color-accent) px-5 py-2.5 text-sm font-semibold text-(--color-on-accent) hover:brightness-110"
        >
          View Projects
        </a>
        <DownloadCvLink />
      </div>
    </section>
  );
}
