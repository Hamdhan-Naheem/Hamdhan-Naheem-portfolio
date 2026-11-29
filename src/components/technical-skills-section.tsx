import { skillGroups } from '../content/skills';

export function TechnicalSkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
      <h2 id="skills-title" className="text-2xl font-bold tracking-tight md:text-3xl">
        Technical Skills
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, skills }) => (
          <div key={title} className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-sm font-semibold tracking-wide uppercase">{title}</h3>
            <ul role="list" className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="max-w-full rounded-full border border-(--color-border)/30 bg-(--color-chip) px-3 py-1 text-xs font-medium text-(--color-muted) [overflow-wrap:anywhere]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
