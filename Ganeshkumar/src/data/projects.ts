import type { Project } from "../types/project";

// Only verified information is included. Fields left undefined (problem,
// solution, techStack items) are genuinely not yet provided — the Work page
// renders a restrained placeholder for those rather than inventing content.
export const projects: Project[] = [
  {
    id: "insurance-ai-agent",
    slug: "insurance-ai-agent",
    title: "InsuranceAI Agent",
    links: { live: "https://insurance-ai-assistant-nu.vercel.app/" },
    summary:
      "An AI-powered insurance application that connects natural-language questions with structured policy data.",
    description:
      "An AI-powered insurance application that connects natural-language questions with structured policy data.",
    category: "AI / RAG / Agents",
    techStack: [
      "Java / Spring Boot",
      "React",
      "RAG",
      "Agent / Tool Calling",
      "Database",
      "Docker",
      "CI/CD",
    ],
    status: "in-progress",
    featured: true,
    problem:
      "How can users ask natural-language questions about insurance data without manually searching through records?",
    solution:
      "An application combining a React frontend, Spring Boot backend and AI capabilities to retrieve relevant insurance information and invoke application tools.",
    architecture: {
      layers: [
        { id: "client", nodes: ["React"] },
        { id: "api", nodes: ["Spring Boot API"] },
        { id: "agent", nodes: ["AI Agent"] },
        { id: "capabilities", nodes: ["RAG / Retrieval", "Tools", "Policy Search"] },
        { id: "data", nodes: ["Insurance Data"] },
      ],
      summary:
        "Requests flow from the React frontend to a Spring Boot API, which invokes an AI agent. The agent coordinates retrieval-augmented generation, tool calling, and policy search before reading from the insurance data store.",
    },
  },
  {
    id: "jansamarth",
    slug: "jansamarth",
    title: "Jansamarth",
    subtitle: "Loan Management Application",
    summary: "A loan management application built around enterprise workflow and service integration.",
    description: "A loan management application built around enterprise workflow and service integration.",
    category: "Loan Management",
    techStack: [],
    status: "in-progress",
    featured: true,
    architecture: {
      layers: [
        { id: "user", nodes: ["User"] },
        { id: "ui", nodes: ["React / UI"] },
        { id: "backend", nodes: ["Backend APIs"] },
        { id: "processing", nodes: ["Loan Processing"] },
        { id: "external", nodes: ["External Services"] },
      ],
      summary:
        "A user interacts with a React interface, which calls backend APIs handling loan processing before reaching external services.",
    },
  },
  {
    id: "insurancehub",
    slug: "insurancehub",
    title: "InsuranceHub",
    subtitle: "Insurance Platform / Microservices",
    summary: "An insurance application built with Spring Boot and a microservices-oriented architecture.",
    description: "An insurance application built with Spring Boot and a microservices-oriented architecture.",
    category: "Insurance Platform",
    techStack: ["Java", "Spring Boot", "REST APIs", "Microservices", "Database", "Docker", "CI/CD"],
    status: "in-progress",
    featured: true,
    architecture: {
      layers: [
        { id: "client", nodes: ["Client"] },
        { id: "gateway", nodes: ["API / Gateway"] },
        { id: "services", nodes: ["Policy Service", "Renewal Service", "Claims Service"] },
        { id: "data", nodes: ["Data Layer"] },
      ],
      summary:
        "Client requests pass through an API gateway to independent policy, renewal, and claims services, which share a common data layer.",
    },
  },

  // Additional projects can be added here following the same structure
    {
    id: "pa-ai-agent",
    slug: "pa-ai-agent",
    title: "PA AI Agent",
    subtitle: "Personal Assistant for Job Search and Interview Prep",
    links: { live: "https://pa.gkbuilds.in/login" },
    summary:
      "A personal AI assistant that finds relevant jobs, organizes interview schedules, and sends Telegram reminders.",
    description:
      "A private web app that searches company career pages based on saved preferences, tracks job applications, and manages interviews and reminders. The AI assistant answers questions about upcoming interviews and saved jobs, and drafts calendar reminders for review.",
    category: "AI / Productivity / Agents",
    techStack: [
      "Java 17 / Spring Boot",
      "React / TypeScript",
      "PostgreSQL / Flyway",
      "OpenAI Responses API",
      "MCP",
      "Telegram Bot API",
      "Docker Compose",
    ],
    status: "in-progress",
    featured: true,
    problem:
      "Job searches, interview dates, and preparation reminders are easy to lose track of when spread across career sites, chats, and calendars.",
    solution:
      "A single dashboard brings job matches and interviews together, with scheduled Telegram reminders and an AI assistant that drafts calendar entries for confirmation.",
    architecture: {
      layers: [
        { id: "client", nodes: ["React Dashboard"] },
        { id: "api", nodes: ["Spring Boot API"] },
        { id: "features", nodes: ["Job Search", "Calendar", "AI Assistant"] },
        { id: "integrations", nodes: ["OpenAI Responses API", "Read-only MCP", "Telegram Bot API"] },
        { id: "data", nodes: ["PostgreSQL"] },
      ],
      summary:
        "React calls Spring Boot to manage jobs and calendar events stored in PostgreSQL. OpenAI supports web search and natural-language requests, read-only MCP tools expose upcoming events and saved jobs, and the backend scheduler sends Telegram reminders independently of the AI.",
    },
  },
  {
  id: "shg-management-system",
  slug: "shg-management-system",
  title: "SHG Management System",
  subtitle: "Self-Help Group Management & Bank Loan Monitoring",
  links: { live: "https://gkbuilds.in/work" },
  summary:
    "A centralized financial management platform for managing Self-Help Groups, bank loans, repayments, approvals, and overdue installments.",
  description:
    "A bilingual web application that streamlines SHG registration, member management, bank loan monitoring, and repayment processing. The platform provides dynamic role-based access control, multi-stage payment approvals, financial reporting, and audit trails.",
  category: "FinTech / Financial Management / Full Stack",
  techStack: [
    "Java 17 / Spring Boot",
    "Angular 21 / TypeScript",
    "Spring Security",
    "Spring Data JPA / Hibernate",
    "PostgreSQL / Flyway",
    "Docker Compose / Nginx",
    "GitHub Actions",
  ],
  status: "in-progress",
  featured: true,
  problem:
    "Managing SHG members, bank loans, repayment schedules, and financial records manually creates difficulties in tracking overdue payments, verifying transactions, and maintaining transparency.",
  solution:
    "A centralized platform with role-based dashboards, automated repayment tracking, multi-stage verification and approval workflows, financial reporting, and bilingual support in Tamil and English.",
  architecture: {
    layers: [
      {
        id: "client",
        nodes: ["Angular Dashboard", "Tamil / English i18n"],
      },
      {
        id: "api",
        nodes: ["Spring Boot REST APIs", "Spring Security"],
      },
      {
        id: "features",
        nodes: [
          "SHG Management",
          "Loan Management",
          "Repayment Tracking",
          "Approval Workflows",
        ],
      },
      {
        id: "services",
        nodes: [
          "Dynamic RBAC",
          "Notifications",
          "Financial Reporting",
          "Audit Logging",
        ],
      },
      {
        id: "data",
        nodes: ["PostgreSQL", "Flyway"],
      },
    ],
    summary:
      "The system follows a modular monolithic architecture, with Angular consuming Spring Boot REST APIs secured through dynamic RBAC and group-level data isolation. PostgreSQL maintains financial records, while database transactions, idempotency controls, and multi-stage approval workflows are designed to ensure financial data integrity and traceability.",
  },
},
];
