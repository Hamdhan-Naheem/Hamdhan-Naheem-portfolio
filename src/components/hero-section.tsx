import { DownloadCvLink } from "./download-cv-link";
import Image from "next/image";
import portrait from '../../public/images/hamdhan-naheem.png';

export function HeroSection() {
  return (
    <section
      aria-labelledby="portfolio-title"
      className="grid gap-8 md:grid-cols-[minmax(0,1fr)_240px] md:items-center md:py-8"
    >
      <div className="space-y-3">
        <p className="text-sm font-semibold tracking-wide text-(--color-muted)">
          Senior Software Engineer
        </p>
        <h1
          id="portfolio-title"
          className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
        >
        Hamdhan Naheem
        </h1>
        <p className="text-lg text-(--color-accent)">
        Full-Stack Web &amp; Mobile Development · AI Integration
        </p>
        <p className="max-w-xl text-base text-(--color-muted)">
          I build web apps with React and mobile apps with React Native. My work spans
          system architecture, backend APIs, cloud deployment, and AI integrations for
          legal review and educational video generation.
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
      </div>
      {/* <Image
        src={portrait}
        alt="Portrait of Hamdhan Naheem"
        width={240}
        height={240}
        loading="eager"
        className="hidden h-auto w-full max-w-[240px] justify-self-center rounded-2xl md:block"
      /> */}
    </section>
  );
}
