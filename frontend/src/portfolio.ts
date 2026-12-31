export const profile = {
  name: "Akshay Ghavale",
  location: "Frankfurt, Germany",
  email: "akshayghavale1998@gmail.com",
  github: "https://github.com/akg1998",
  linkedin: "https://www.linkedin.com/in/akshay-ghavale",
  languages: "English — professional working proficiency · German — studied through B1 level",
};

export const experiences = [
  {
    company: "Meet5 GmbH",
    role: "Software Engineer",
    period: "Jun 2025 – Present",
    location: "Frankfurt, Germany",
    points: [
      "Independently migrated a production Spring Boot service from App Engine to Cloud Run and replaced manual deployments with automated GitHub Actions releases.",
      "Integrated Gemini on Vertex AI for model-assisted ranking and delivered multilingual content with rule-based checks, human review and feedback from internal teams.",
      "Delivered self-service operations tools, REST APIs and asynchronous workflows; collaborated with internal stakeholders in four countries.",
      "Contributed to MySQL reliability, database migrations, email platform integration, managed secrets and production troubleshooting.",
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
    points: ["Contributed to Python backend applications and REST APIs using Flask and Django."],
  },
  {
    company: "Mannara Technologies (EduBrite project)",
    role: "Full Stack Developer",
    period: "Jan 2021 – Sep 2022",
    points: [
      "Developed learning management system modules using Java, Spring, JSP and SQL; supported testing and code reviews.",
    ],
  },
  {
    company: "Cognizant",
    role: "Program Analyst Trainee",
    period: "Dec 2019 – Dec 2020",
    points: ["Supported client issue resolution and software bug fixes."],
  },
];

export const skills = [
  { title: "Backend & data", items: ["Java 17", "Spring Boot", "REST APIs", "OpenAPI", "MySQL", "SQL", "Flyway", "Kotlin (working knowledge)"] },
  { title: "Cloud & delivery", items: ["Google Cloud Platform", "Cloud Run", "App Engine", "Cloud SQL", "Cloud Tasks", "Cloud Scheduler", "Docker", "Artifact Registry", "GitHub Actions", "CI/CD", "Terraform (working knowledge)"] },
  { title: "Applied AI", items: ["Gemini", "Vertex AI", "LLM API integration", "Prompt engineering", "Human-in-the-loop review", "Manual evaluation", "Dry runs"] },
  { title: "Quality & reliability", items: ["Code review", "QA collaboration", "Cloud Logging", "IAM", "Secret Manager", "Root-cause analysis", "Rollback planning"] },
  { title: "AI-assisted engineering", items: ["Claude Code", "Model Context Protocol (MCP)", "Reusable assistant skills", "Git", "Jira", "Notion"] },
  { title: "Academic & personal projects", items: ["Python", "Django", "Flask", "React", "spaCy", "RDF", "SPARQL", "Blazegraph", "Google Gemma", "OpenRouter"] },
];

export const projects = [
  {
    title: "Master’s thesis: Chatbot Interaction Patterns in Dark Patterns",
    description: "Built an LLM-powered Java chatbot prototype with Google Gemma via OpenRouter to study deceptive conversational design. Evaluated user autonomy, perceived manipulation and usability with nine participants using UEQ and qualitative feedback. Submitted May 2025 at TU Chemnitz.",
    technologies: ["Java", "Google Gemma", "OpenRouter", "LLM integration", "User experience evaluation"],
    url: null,
  },
  {
    title: "CampusFlow",
    description: "I worked on Automate Pro, a university module comparison workflow. It filters courses by academic credits and workload, compares module content with spaCy and automates RDF ingestion into Blazegraph. Built with a five-member team.",
    technologies: ["Python", "spaCy", "Django", "RDF", "SPARQL", "Blazegraph"],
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
  { degree: "M.Sc. Web Engineering", university: "Chemnitz University of Technology (TU Chemnitz), Germany", period: "2022 – May 2025", grade: "Grade: 2.02" },
  { degree: "Bachelor’s in Computer Science", university: "Savitribai Phule Pune University, India", period: "2016 – 2020", grade: "Grade: 1.52" },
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
