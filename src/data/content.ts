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
  summary: string;
  engineering: string[];
  status: string;
  visual: { label: string; steps: string[] };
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
    title: "Software Developer",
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
      "Built and maintained backend services with Java and Spring Boot, alongside interfaces in React.js, Next.js, and TypeScript. Contributed to third-party integrations, scheduling workflows, operational controls, and production issue resolution.",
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
      "Developed and maintained REST APIs, service logic, data access, authorization, notification integrations, and background processing. Investigated production issues and shipped focused reliability fixes.",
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
      "Implemented API and business-logic changes across database-backed applications and integrations, supporting customer service and internal operations.",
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
      "Contributed backend integration support for Android applications and provided technical guidance and mentorship during delivery.",
    stack: ["Flutter", "Android", "Backend integration"],
  },
];

export const projects: Project[] = [
  {
    name: "Privoraa",
    subtitle: "Personal project · AI workspace",
    summary: "A React workspace paired with a Java 21 and Spring Boot API for model-backed chat, streaming responses, and document-grounded retrieval.",
    engineering: ["JWT authentication and persisted conversations", "Provider abstraction for local and hosted models", "SSE streaming with retrieval and rate limiting"],
    status: "Active development · public demo status unverified",
    visual: { label: "APPLICATION FLOW", steps: ["React workspace", "Spring Boot API", "Model providers"] },
    stack: ["Java 21", "Spring Boot", "React", "JWT", "MySQL", "Redis"],
    links: [{ label: "Source code", href: "https://github.com/Shivansh23-code/Privoraa" }],
  },
  {
    name: "ShopVerse",
    subtitle: "Personal project · e-commerce application",
    summary: "A Java 21 and Spring Boot API for a storefront, with a separate React client currently backed by an in-browser mock API.",
    engineering: ["JWT authentication and role-based access", "Catalog, cart, order, coupon, and review workflows", "Flyway migrations and unit/integration test coverage"],
    status: "Backend implemented · frontend integration pending",
    visual: { label: "CURRENT PROJECT STATE", steps: ["React storefront + mocks", "Spring Boot API", "Integration pending"] },
    stack: ["Java 21", "Spring Boot", "React", "JWT", "MySQL", "Flyway"],
    links: [{ label: "Source code", href: "https://github.com/Shivansh23-code/ShopVerse" }],
  },
  {
    name: "Smart Inventory",
    subtitle: "Personal project · inventory management API",
    summary: "A modular Spring Boot service for product, category, and inventory operations, with secured REST endpoints and API documentation.",
    engineering: ["JWT-protected API access", "Separate product, category, and inventory concerns", "Inventory validation for stock operations"],
    status: "Backend project · no live demo",
    visual: { label: "SERVICE AREAS", steps: ["Catalog", "Inventory", "Secured API"] },
    stack: ["Java", "Spring Boot", "Spring Security", "JPA", "MySQL"],
    links: [{ label: "Source code", href: "https://github.com/Shivansh23-code/SIA-Smart-Inventory---Backend" }],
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
