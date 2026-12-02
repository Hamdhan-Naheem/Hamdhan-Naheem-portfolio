import { projects, type Project } from '../content/projects';

function ProjectCard({ name, category, summary, technologies, links = [] }: Project) {
return (
    <li className="flex min-w-0 flex-col rounded-xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h3 className="text-xl font-semibold">{name}</h3>
        <span className="rounded-full border border-(--color-border)/30 bg-(--color-chip) px-3 py-1 text-xs font-medium text-(--color-muted)">
                  {category.toLowerCase() === 'professional' ? (
                    <svg
                      data-project-lock
                      role="img"
                      aria-label="Professional project"
                      className="size-4 shrink-0 text-(--color-muted)"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </svg>
                  ) : (
                    <span data-project-lock hidden />
                  )}
</span>
      </div>
      <p className="mt-3 mb-5 text-sm text-(--color-muted) sm:text-base">{summary}</p>
      <ul role="list" className="mt-auto flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <li key={technology} className="rounded-full bg-(--color-chip) px-3 py-1 text-xs text-(--color-muted)">
            {technology}
          </li>
        ))}
      </ul>
      {links.length > 0 && (
        <ul role="list" className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${name} (opens in a new tab)`}
                className="rounded-sm text-sm font-medium hover:underline"
              >
{label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function SelectedProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <h2 id="projects-title" className="text-2xl font-bold tracking-tight md:text-3xl">
        Selected Projects
      </h2>
      <ul role="list" className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
{projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </ul>
    </section>
  );
}
