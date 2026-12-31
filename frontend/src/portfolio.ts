export const profile = {
  name: "Akshay Ghavale",
  location: "Frankfurt, Germany",
  email: "akshayghavale1998@gmail.com",
  github: "https://github.com/akg1998",
  linkedin: "https://www.linkedin.com/in/akshay-ghavale",
  languages: "English — professional working proficiency · German — B1",
};

export const caseStudies = [
  {
    title: "Production LLM integration",
    category: "Applied AI",
    challenge: "Help internal teams select suitable venues and prepare activity content across languages.",
    contribution: "Integrated Gemini on Vertex AI into a production Java/Spring Boot bot, adapting a team-built ranking prototype. Combined model-driven ranking with rules, structured generation, prompt testing and human review.",
    outcome: "Venue recommendations and LLM-generated titles and descriptions in four languages, with feedback from country teams and human approval.",
    technologies: ["Java", "Spring Boot", "Gemini", "Vertex AI", "Structured outputs", "Prompt engineering"],
  },
  {
    title: "Cloud Run migration",
    category: "Backend & cloud",
    challenge: "Modernize a production application's runtime and release process.",
    contribution: "Independently migrated the Meet5 Bot from App Engine to Cloud Run. Containerized the Spring Boot application and automated container builds and deployments, with rollout validation and a rollback plan.",
    outcome: "A container-based deployment workflow with revision rollback and repeatable releases.",
    technologies: ["Google Cloud", "Cloud Run", "Docker", "Artifact Registry", "GitHub Actions", "CI/CD"],
  },
  {
    title: "Product workflow automation",
    category: "Backend engineering",
    challenge: "Reduce repetitive work for internal community management teams.",
    contribution: "Delivered REST APIs and scheduling, invitation and activity workflows. Used asynchronous processing, duplicate-prevention logic and user feedback to improve product operations.",
    outcome: "Reusable scheduled and self-service workflows for internal teams.",
    technologies: ["Java", "Spring Boot", "REST APIs", "Cloud Tasks", "Cloud Scheduler", "MySQL"],
  },
  {
    title: "AI-assisted engineering workflows",
    category: "Developer productivity",
    challenge: "Make engineering plans, documentation and reviews more consistent.",
    contribution: "Built reusable documentation workflows with Claude Code, Git and Notion through the Model Context Protocol (MCP). Incorporated risk assessment, test planning and rollback planning.",
    outcome: "Repeatable engineering workflows with human ownership of planning, verification and delivery.",
    technologies: ["Claude Code", "MCP", "Git", "Notion", "Jira"],
  },
];

export const experiences = [
  {
    company: "Meet5 GmbH",
    role: "Software Engineer",
    period: "Jun 2025 – Present",
    location: "Frankfurt, Germany",
    points: [
      "Independently migrated the production Meet5 Bot from App Engine to Cloud Run, including containerization, CI/CD and deployment validation.",
      "Integrated Gemini on Vertex AI for venue ranking and multilingual generation with structured outputs, prompt testing and human review.",
      "Delivered Java/Spring Boot REST APIs, scheduled workflows and asynchronous processing for internal product operations.",
      "Contributed to secure cloud delivery, database reliability, migration planning, production troubleshooting and root-cause analysis.",
      "Collaborated with non-technical product users, QA and engineering colleagues to define, demonstrate and improve features.",
    ],
  },
  {
    company: "Meet5 GmbH",
    role: "Working Student – Backend Developer",
    period: "Apr 2024 – May 2025",
    location: "Frankfurt, Germany",
    points: [
      "Contributed to Java/Spring Boot APIs, activity scheduling, invitations, database-backed features, access control, testing and bug fixes.",
    ],
  },
  {
    company: "FlowLogiX",
    role: "Working Student – Backend Development",
    period: "Jan 2023 – Jul 2023",
    points: ["Contributed to backend application development."],
  },
  {
    company: "EduBrite Systems Inc.",
    role: "Full Stack Developer",
    period: "Jan 2021 – Sep 2022",
    points: [
      "Developed learning management system modules using Java, Spring, Hibernate/JPA, JSP and SQL; supported testing and code reviews.",
    ],
  },
];

export const skills = [
  { title: "Backend & data", items: ["Java 17", "Spring Boot", "REST APIs", "OpenAPI", "Hibernate/JPA", "MySQL", "SQL", "Flyway", "Kotlin (working knowledge)"] },
  { title: "Cloud & delivery", items: ["Google Cloud Platform", "Cloud Run", "App Engine", "Cloud SQL", "Cloud Tasks", "Cloud Scheduler", "Docker", "Artifact Registry", "GitHub Actions", "CI/CD", "Terraform (working knowledge)"] },
  { title: "Applied AI", items: ["Gemini", "Vertex AI", "LLM API integration", "Prompt engineering", "Structured outputs", "Human-in-the-loop review", "Manual evaluation", "Dry runs"] },
  { title: "Quality & reliability", items: ["JUnit", "Testcontainers", "Integration testing", "Cloud Logging", "IAM", "Secret Manager", "Root-cause analysis", "Rollback planning"] },
  { title: "AI-assisted engineering", items: ["Claude Code", "Model Context Protocol (MCP)", "Reusable assistant skills", "Git", "Jira", "Notion"] },
  { title: "Academic & personal projects", items: ["Python", "Django", "Flask", "React", "TypeScript", "SPARQL", "CNN", "LSTM"] },
];

export const projects = [
  {
    title: "CampusFlow",
    description: "University-course comparison platform integrating semantic data sources, with a Python/Django backend and React frontend.",
    technologies: ["Python", "Django", "React", "MySQL", "SPARQL"],
    url: "https://github.com/akg1998/CampusFlow",
  },
  {
    title: "Intelligent Surveillance System",
    description: "Academic video activity-recognition project using spatial and temporal deep learning with alerting.",
    technologies: ["Python", "Flask", "CNN", "LSTM"],
    url: "https://github.com/akg1998/Intelligent-Surveiilance-System",
  },
];

export const education = [
  { degree: "M.Sc. Web Engineering", university: "Chemnitz University of Technology (TU Chemnitz), Germany", period: "2022 – May 2025", grade: "Grade: 2.0" },
  { degree: "Bachelor’s in Computer Science", university: "Savitribai Phule Pune University, India", period: "2016 – 2020", grade: "Grade: 1.8" },
];

export const resumes = [
  {
    title: "Applied AI & Backend",
    description: "LLM integration, production AI features, evaluation, product collaboration and cloud services.",
    href: "/cv/Akshay_Ghavale_Applied_AI_Engineer.pdf",
  },
  {
    title: "Backend & Cloud",
    description: "Java/Spring Boot, cloud migration, CI/CD, reliability, security and asynchronous workflows.",
    href: "/cv/Akshay_Ghavale_Software_Cloud_Engineer.pdf",
  },
];
