const navigationLinks = [
  {
    label: 'Projects',
href: '#projects',
    iconPath: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  },
  {
    label: 'Experience',
href: '#experience',
    iconPath: 'M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18M10 12v2h4v-2M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
  },
  {
    label: 'Contact',
href: '#contact',
    iconPath: 'm3 7 9 6 9-6M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
  },
];

import { SmoothNavigation } from './smooth-navigation';

const mobileIconPaths: Partial<Record<string, string>> = {
  '#projects':
    'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.82l8.57 3.91a2 2 0 0 0 1.66 0l8.57-3.91a1 1 0 0 0 0-1.82z M2 12a1 1 0 0 0 .6.91l8.57 3.9a2 2 0 0 0 1.66 0l8.57-3.9A1 1 0 0 0 22 12 M2 17a1 1 0 0 0 .6.91l8.57 3.9a2 2 0 0 0 1.66 0l8.57-3.9A1 1 0 0 0 22 17',
};

export function SiteNavigation() {
return (
    <SmoothNavigation>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-(--color-background)/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-5 sm:px-8 md:h-20">
          <span className="text-lg font-semibold tracking-tight text-(--color-heading)">
            <a href="#" aria-label="Hamdhan Naheem, back to top" className="text-white!">
              Hamdhan Naheem
            </a>
          </span>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {navigationLinks.map(({ label, href }) => (
              <a
                key={href}
href={href}
                className="rounded-sm py-2 text-sm font-medium text-(--color-muted) hover:text-(--color-accent) focus-visible:text-(--color-accent)"
              >
{label}
</a>
            ))}
</nav>
      </div>
    </header>

    <nav
aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 gap-1 border-t border-white/10 bg-(--color-background) px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] md:hidden"
      >
        {navigationLinks.map(({ label, href, iconPath }) => (
          <a
            key={href}
            href={href}
aria-label={label}
            className="flex min-h-11 items-center justify-center rounded-sm text-(--color-muted) hover:text-(--color-accent) focus-visible:text-(--color-accent)"
          >
<svg
              aria-hidden="true"
              className="size-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
            <path d={mobileIconPaths[href] ?? iconPath} />
</svg>
          </a>
        ))}
    </nav>
    </SmoothNavigation>
  );
}
