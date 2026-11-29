const contactLinks = [
  {
    label: 'Email me',
    detail: 'naheemhamdhan77@gmail.com',
    href: 'mailto:naheemhamdhan77@gmail.com',
  },
  {
    label: 'LinkedIn',
    detail: 'in/hamdhan-naheem',
    href: 'https://www.linkedin.com/in/hamdhan-naheem/',
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-white/10 pt-8 md:pt-12"
    >
      <h2 id="contact-title" className="text-2xl font-bold tracking-tight md:text-3xl">
        Get in touch
      </h2>
      <p className="mt-2 text-(--color-muted)">
        I’m open to software engineering opportunities. Reach me by email or on LinkedIn.
      </p>
      <ul role="list" className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-2">
        {contactLinks.map(({ label, detail, href }) => (
          <li key={href} className="min-w-0">
            <a
              href={href}
              className="block rounded-xl border border-white/10 bg-white/5 p-5 hover:border-(--color-accent)"
            >
              <span className="block font-semibold text-(--color-accent)">{label}</span>
              <span className="mt-1 block text-sm text-(--color-muted) [overflow-wrap:anywhere]">
                {detail}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
