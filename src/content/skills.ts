type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: [
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Vue.js',
      'React Native',
      'Redux',
      'Tailwind CSS',
      'shadcn/ui',
      'Material UI',
      'HTML',
      'CSS',
    ],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'GraphQL', 'JWT', 'Prisma ORM'],
  },
  {
    title: 'AI & LLM Integration',
    skills: ['OpenAI API', 'RAG', 'Chroma', 'Vector Embeddings', 'Semantic Search', 'MCP', 'Codex', 'Google Stitch'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL', 'DynamoDB'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS EC2', 'Lambda', 'Cognito', 'RDS', 'API Gateway', 'Docker', 'Nginx', 'GitHub Actions', 'CI/CD'],
  },
  {
    title: 'Architecture & Testing',
    skills: ['System Design', 'Database Design', 'API Design', 'Jest', 'Vitest'],
  },
];
