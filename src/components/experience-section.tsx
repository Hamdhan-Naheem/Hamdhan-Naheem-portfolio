import {
  experience,
  type ProjectContribution,
} from "../content/experience";

function ContributionList({ project }: { project: ProjectContribution }) {
  return (
    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-(--color-muted) sm:text-base">
      {project.contributions.map((contribution) => (
        <li key={contribution}>{contribution}</li>
      ))}
    </ul>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24"
    >
      <h2
        id="experience-title"
        className="text-2xl font-bold tracking-tight md:text-3xl"
      >
        Experience
      </h2>

      <ol className="mt-6 divide-y divide-white/10">
        {experience.map(({ company, title, period, projects }) => (
          <li
            key={company}
            className="grid gap-2 py-6 first:pt-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8"
          >
            <p className="text-sm font-medium text-(--color-muted) md:pt-1">
              {period}
            </p>
            <div>
              <h3 className="text-xl font-semibold">{company}</h3>
              <p className="text-sm text-(--color-accent)">{title}</p>
              <div className="mt-5 space-y-5">
                {projects.map((project) => (
                  <div key={project.name}>
                    <h4 className="font-semibold text-(--color-heading)">
                      {project.name}
                    </h4>
                    <ContributionList project={project} />
                  </div>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
