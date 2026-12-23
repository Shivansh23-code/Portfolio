export interface Profile {
  name: string;
  role: string;
  location: string;
  available: boolean;
  summary: string;
}

export interface Contact {
  email: string;
  github: string;
  linkedin: string;
}

export interface Job {
  company: string;
  title: string;
  location: string;
  period: string;
  current?: boolean;
  stack: string[];
  highlights: string[];
}

export interface Project {
  name: string;
  subtitle: string;
  blurb: string;
  stack: string[];
  links: { label: string; href: string }[];
}

export const profile: Profile = {
  name: "Shivansh Tiwari",
  role: "Software Engineer — Backend & Distributed Systems",
  location: "Jabalpur, Madhya Pradesh, India",
  available: true,
  summary:
    "I build and maintain production applications across backend services and frontend workflows, with a focus on Java, Spring Boot, integrations, and reliable delivery.",
};

export const contact: Contact = {
  email: "shivanshtiwari887@gmail.com",
  github: "https://github.com/Shivansh23-code",
  linkedin: "https://linkedin.com/in/shivansh-tiwari-53485327bs",
};

export const experience: Job[] = [
  {
    company: "MBG Card India Pvt. Ltd.",
    title: "Java Developer",
    location: "Jabalpur, Madhya Pradesh",
    period: "Apr 2026 — Present",
    current: true,
    stack: ["Java", "Spring Boot", "React.js", "Next.js", "TypeScript"],
    highlights: [
      "Contribute to production backend services and frontend workflows as part of a collaborative engineering team.",
      "Work across REST APIs, service-layer implementation, data access, authorization, integrations, and production issue resolution.",
      "Contribute to social publishing capabilities and customer-facing interfaces using Java, Spring Boot, React.js, Next.js, and TypeScript.",
      "Support a range of customer support and internal business operations through maintainable application changes.",
    ],
  },
  {
    company: "Zidio Development",
    title: "Full-Stack Developer Intern",
    location: "Remote",
    period: "Jul 2025 — Oct 2025",
    stack: ["Java", "Spring Boot", "React"],
    highlights: [
      "Contributed to a full-stack job portal, including REST API design, database integration, and frontend–backend connectivity in an Agile team.",
    ],
  },
  {
    company: "Techplement",
    title: "Frontend Developer Intern",
    location: "Remote",
    period: "May 2025 — Jun 2025",
    stack: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Built responsive interfaces for a course-selling web application, focusing on clear user flows and usability.",
    ],
  },
];

export const caseStudies = [
  {
    id: "publishing",
    number: "01",
    title: "Social Publishing Contributions",
    context: "Professional contribution · MBG Card India",
    intro:
      "Contributed as part of the engineering team to production social publishing capabilities, including third-party integrations, scheduling, and customer-facing workflows.",
    contribution:
      "Backend contributions used Java and Spring Boot. Frontend contributions used React.js, Next.js, and TypeScript. Work included integrations, publishing and scheduling capabilities, operational controls, production issue investigation, and reliability improvements. Product and service ownership remain with MBG Card India and its engineering team.",
    stack: ["Java", "Spring Boot", "React.js", "Next.js", "TypeScript"],
    technologyGroups: [
      { label: "Backend", items: ["Java", "Spring Boot"] },
      { label: "Frontend", items: ["React.js", "Next.js", "TypeScript"] },
    ],
  },
  {
    id: "crm",
    number: "02",
    title: "CRM Engineering Contributions",
    context: "Professional contribution · MBG Card India",
    intro:
      "Contributed to a production CRM through backend engineering, integrations, and production support as part of the company engineering team.",
    contribution:
      "Responsibilities included REST API development and maintenance, service-layer changes, data access, authorization, notification integrations, background processing, and production debugging. Internal workflows and implementation details are intentionally omitted.",
    stack: ["Java", "Spring Boot", "REST APIs", "Backend integrations"],
  },
  {
    id: "business-modules",
    number: "03",
    title: "Business Application Contributions",
    context: "Professional contribution · MBG Card India",
    intro:
      "Contributed to customer support and internal business applications, working within existing product teams and application boundaries.",
    contribution:
      "Work included API changes, business-rule implementation, database-backed operations, and integrations. Specific internal module names and detailed business rules are omitted.",
    stack: ["Java", "Spring Boot", "React", "MySQL"],
  },
  {
    id: "android",
    number: "04",
    title: "Android Application Engineering",
    context: "Professional contribution · MBG Card India",
    intro:
      "Contributed to customer-facing Android applications as part of a collaborative delivery effort.",
    contribution:
      "Contributions included backend integration, technical guidance, and mentoring another developer. Application ownership and delivery were shared with the wider team.",
    stack: ["Flutter", "Android", "Backend integration"],
  },
];

export const projects: Project[] = [
  {
    name: "Smart Inventory",
    subtitle: "Personal project · inventory & product management API",
    blurb:
      "A modular Spring Boot backend for product, category, and inventory management, with JWT-secured REST APIs and Swagger documentation.",
    stack: ["Java", "Spring Boot", "Spring Security", "JPA", "MySQL"],
    links: [{ label: "Source code", href: "https://github.com/Shivansh23-code/SIA-Smart-Inventory---Backend" }],
  },
  {
    name: "System Configurator",
    subtitle: "Personal project · component-based system model service",
    blurb:
      "A Spring Boot service exposing REST CRUD operations for modular system components, backed by MySQL and documented with Swagger.",
    stack: ["Java", "Spring Boot", "REST", "MySQL", "Swagger"],
    links: [{ label: "Source code", href: "https://github.com/Shivansh23-code/system-model-service" }],
  },
];

export const stack = [
  { layer: "Backend engineering", items: ["Java 17", "Java 21", "Spring Boot", "Spring Security", "REST API design", "JWT", "JPA", "Hibernate", "Microservices", "Modular monoliths", "WebSockets", "STOMP"] },
  { layer: "Frontend engineering", items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { layer: "Data & messaging", items: ["MySQL", "PostgreSQL", "Redis", "Apache Kafka", "Flyway"] },
  { layer: "Infrastructure & tools", items: ["Docker", "Docker Compose", "Git", "GitHub", "Maven", "Gradle", "CI/CD", "Swagger", "OpenAPI", "Postman", "JUnit"] },
  { layer: "Engineering concepts", items: ["Object-oriented design", "Data structures & algorithms", "Event-driven architecture", "Authentication & authorization", "Database transactions", "Concurrency fundamentals", "Distributed systems fundamentals", "Production troubleshooting"] },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  school: "Gyan Ganga College of Technology, Jabalpur · RGPV",
  year: "2025",
  gpa: "8.3 / 10",
};

export const achievements = [
  { title: "Smart India Hackathon 2023", detail: "College-level finalist; among the top 15 teams at the college." },
  { title: "State-level cricket", detail: "Participated at U-17 and U-19 levels." },
];
