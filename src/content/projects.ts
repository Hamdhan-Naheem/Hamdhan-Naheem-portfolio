type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  category: 'Professional' | 'Personal';
  summary: string;
  technologies: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    name: 'Legal AI Application',
    category: 'Professional',
    summary: 'A legal document assistant that answers questions using uploaded documents and lets users revisit past conversations.',
    technologies: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'OpenAI API', 'Chroma', 'RAG', 'REST APIs'],
  },
  {
    name: 'Client Portal & Management System',
    category: 'Professional',
    summary: 'A portal for managing contractors, clients, allowances, and devices, with access based on whether the user is an administrator, contractor, or client.',
    technologies: [
      'React', 'TypeScript', 'Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Prisma',
      'JWT', 'Docker', 'AWS EC2', 'Nginx',
    ],
  },
  {
    name: 'Salon Booking & Reservation',
    category: 'Professional',
    summary: 'Customers can check staff availability, book, reschedule, or cancel appointments. A dashboard lets salon staff manage branches, workers, and treatments, and booking checks prevent overlapping reservations.',
    technologies: [
      'Next.js', 'TypeScript', 'Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Prisma',
      'SST', 'AWS Lambda', 'AWS Cognito', 'Amazon RDS',
    ],
  },
  {
    name: 'Essential Finder',
    category: 'Professional',
    summary: 'An internal company project built during Sri Lanka’s fuel crisis. People could select a station on Google Maps and share or check community reports for Petrol 92, Petrol 95, Diesel, and Super Diesel.',
    technologies: ['React Native', 'TypeScript', 'Google Maps', 'GraphQL', 'DynamoDB', 'AWS Cognito'],
  },
  {
    name: 'Make My Marriage',
    category: 'Personal',
    summary: 'A wedding planning app where users create a wedding workspace, organize events, track tasks, and manage budgets and expenses. It includes email verification and database-backed sign-in sessions.',
    technologies: [
      'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Node.js', 'Express',
      'PostgreSQL', 'Prisma', 'Zod', 'Resend',
    ],
    links: [
      { label: 'Visit Website', href: 'https://make-my-marriage-web.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Hamdhan-Naheem/make-my-marriage' },
    ],
  },
  {
    name: 'AI Video Studio',
    category: 'Personal',
    summary: 'A web studio for creating narrated educational videos from a topic or notes, with illustrated scenes, timed captions, and portrait or landscape exports. The web interface is hosted on Vercel, and video generation requires the local worker to be online.',
    technologies: [
      'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Supabase',
      'Gemini API', 'Remotion', 'FFmpeg',
    ],
    links: [
      { label: 'View Web Interface', href: 'https://hamdhan-ai-video-studio.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Hamdhan-Naheem/Ai-video-generator/' },
    ],
  },
];
