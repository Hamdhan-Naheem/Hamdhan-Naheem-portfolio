export type ProjectContribution = {
  name: string;
  contributions: string[];
};

type Role = {
  company: string;
  title: string;
  period: string;
  projects: ProjectContribution[];
};

export const experience: Role[] = [
  {
    company: "Teams Squared",
    title: "Senior Software Engineer",
    period: "Nov 2024 – Present",
    projects: [
      {
        name: "Legal AI Application",
        contributions: [
          "Built reusable Next.js and TypeScript components for uploading legal documents, asking questions in AI chat, and revisiting past conversations.",
          "Connected the frontend to FastAPI services that use retrieval-augmented generation (RAG) to answer questions using uploaded documents.",
          "Handled asynchronous requests with loading and error states for document processing and AI responses.",
        ],
      },
      {
        name: "Client Portal & Management System",
        contributions: [
          "Built React and TypeScript dashboard workflows for managing contractors, clients, allowances, and devices.",
          "Used React DevTools to identify slow screens and expensive renders. Added pagination and reduced unnecessary re-rendering.",
          "Designed PostgreSQL data models with Prisma and built REST APIs with Node.js and Express. Used JWT authentication and role-based access to give administrators full access and limit contractor and client access by role.",
          "Provisioned AWS EC2, containerized the frontend and backend with Docker, and configured Nginx to route traffic to the application.",
        ],
      },
    ],
  },
  {
    company: "Simple Solutions",
    title: "Software Engineer",
    period: "Jun 2021 – Oct 2024",
    projects: [
      {
        name: "Salon Booking & Reservation",
        contributions: [
          "Built the customer booking flow and a Next.js and TypeScript dashboard for managing salons, branches, staff, and treatments.",
          "Built REST APIs for appointment search and calculated staff availability from existing bookings. Supported appointment cancellations and rescheduling.",
          "Used PostgreSQL constraints, transactions, and overlap checks to prevent conflicting reservations when customers booked concurrently.",
          "Implemented AWS Cognito sign-in and role-based access. Used SST and AWS Lambda with PostgreSQL on Amazon RDS, and added Vitest unit tests.",
        ],
      },
      {
        name: "Essential Finder",
        contributions: [
          "Built a React Native and TypeScript interface that let people select fuel stations on Google Maps during Sri Lanka’s fuel crisis.",
          "Developed the community reporting workflow for sharing and checking availability of Petrol 92, Petrol 95, Diesel, and Super Diesel at individual stations.",
          "Worked on the serverless AWS backend, using GraphQL to exchange availability data, DynamoDB to store reports, and Cognito for authorization.",
        ],
      }
    ],
  },
];

export const essentialFinder: ProjectContribution = {
  name: "Essential Finder",
  contributions: [
    "Built a React Native and TypeScript interface that let people select fuel stations on Google Maps during Sri Lanka’s fuel crisis.",
    "Developed the community reporting workflow for sharing and checking availability of Petrol 92, Petrol 95, Diesel, and Super Diesel at individual stations.",
    "Worked on the serverless AWS backend, using GraphQL to exchange availability data, DynamoDB to store reports, and Cognito for authorization.",
  ],
};
