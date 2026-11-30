export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <h2 id="about-title" className="text-2xl font-bold tracking-tight md:text-3xl">
        About
      </h2>

      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-10">
        <p className="max-w-xl text-(--color-muted)">
          I’ve built tools for contract review, client operations, and appointment booking.
          I work across React interfaces, backend APIs, and cloud deployment. I also build
          personal projects to explore tools like AI video generation.
        </p>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-sm font-semibold tracking-wide uppercase">Education</h3>
          <p className="mt-3 font-semibold text-(--color-heading)">
            BSc (Hons) Software Engineering
          </p>
          <p className="mt-1 text-sm text-(--color-muted)">Cardiff Metropolitan University</p>
          <p className="mt-1 text-sm text-(--color-muted)">
            <time dateTime="2019">2019</time> – <time dateTime="2023">2023</time>
          </p>
        </div>
      </div>
    </section>
  );
}
