import {
  mobile,
  backend,
  creator,
  web,
  typescript,
  reactjs,
  git,
  docker,
  java,
  springboot,
  python,
  csharp,
  php,
  postgresql,
  aws,
  cicd,
  aistudyhubIcon,
  zillcodeIcon,
  zillhostIcon,
  fptIcon,
  researchIcon,
  awsIcon,
  aistudyhub,
  zillcode,
  zillhost,
  brandtracker,
} from "../assets";
import koraWarBattle from "../assets/kora-war-battle.jpg";

export const profile = {
  name: "Truong Dan Huy",
  shortName: "Huy",
  role: "Full-Stack Engineering",
  phone: "0326 181205",
  phoneHref: "tel:+84326181205",
  email: "contact@huyplay.vn",
  github: "https://github.com/huyplay",
  githubLabel: "github.com/huyplay",
  linkedin: "https://www.linkedin.com/in/huyplay",
  linkedinLabel: "linkedin.com/in/huyplay",
  location: "Thu Duc, Ho Chi Minh",
  education: "FPT University · GPA 3.3/4",
  graduationYear: 2027,
  interests: ["Listen to audiobooks", "Technology"],
};

export const navLinks = [
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Engineering",
    icon: web,
  },
  {
    title: "AWS Cloud & CI/CD",
    icon: backend,
  },
  {
    title: "Applied AI & RAG",
    icon: creator,
  },
  {
    title: "OCR & Document AI",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "AWS Cloud",
    icon: aws,
  },
  {
    name: "CI / CD",
    icon: cicd,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Spring Boot",
    icon: springboot,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "C# / .NET",
    icon: csharp,
  },
  {
    name: "PHP",
    icon: php,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Workforce Bootcamp Intern — Project Lead",
    company_name: "AWS Vietnam · First Cloud AI Journey · BrandTracker",
    icon: awsIcon,
    iconBg: "#232F3E",
    date: "September 14, 2026 - December 14, 2026",
    points: [
      "Led a three-person team building BrandTracker, an AI social listening and brand reputation CRM platform (github.com/AwsStartup/brand-tracker).",
      "Architected a 74-resource Multi-AZ AWS Cloud infrastructure in ap-southeast-1 with CloudFormation (CloudFront, AWS WAF, ALB, VPC, ECS Fargate, RDS SQL Server Multi-AZ, EFS, S3 SSE-KMS, Amazon Bedrock, CloudWatch, SNS, SES, Budgets).",
      "Built automated CI/CD pipelines using GitHub Actions OIDC, Docker, and Amazon ECR with immutable @sha256 rollouts, EF Core database migrations, and automated rollback.",
      "Engineered .NET 10, TypeScript/React, and 5-tier local ONNX/E5 + Bedrock AI pipelines alongside a live 15-service AWS Control Hub (/admin/cloud).",
    ],
  },
  {
    title: "Research Team Leader & Corresponding Author",
    company_name: "Buildability & Mutation Strength in Java Unit Test Generation · FPT University",
    icon: researchIcon,
    iconBg: "#1d1836",
    date: "July 2026 - October 2026",
    points: [
      'Led a 6-author research team and served as Corresponding Author on "Buildability and Mutation Strength in Java Unit Test Generation: GPT-4o-mini vs EvoSuite".',
      "Compared zero-shot GPT-4o-mini against EvoSuite (E0/E1) on 300 Java classes across 30 open-source Maven and Gradle repositories under JDK 8.",
      "Separated process-gate buildability (20.33% GPT vs 52.67% E0; 222 confirmed E1 gates) from PIT mutation strength (58.44% vs 59.16% on the 49-class common-gate cohort; 12.75% vs 34.28% across 279 determinate pairs).",
      "Applied Wilcoxon signed-rank, exact McNemar, Holm correction, and 20,000-draw repository-cluster bootstrap analyses with reproducible artifact manifests.",
    ],
  },
  {
    title: "Java Developer — Project Leader",
    company_name: "AI Study Hub (Team Project)",
    icon: aistudyhubIcon,
    iconBg: "#1d1836",
    date: "May 2026 - Present",
    points: [
      "Developed a full-stack AI platform using React, Spring Boot, and PostgreSQL.",
      "Built RAG-based AI Q&A with document processing, embeddings, semantic search, and citations.",
      "Integrated Gemini and OpenAI for AI chat, quiz generation, flashcards, and moderation.",
      "Implemented RBAC, AI quota management, reputation, community, and admin features.",
    ],
  },
  {
    title: "PHP Developer",
    company_name: "ZillHost.Com (Personal Project)",
    icon: zillhostIcon,
    iconBg: "#151a30",
    date: "January 2025 - Present",
    points: [
      "Built a hosting sales platform based on WHMCS.",
      "Designed custom landing pages and optimized UI/UX for WHMCS.",
      "Handled Ubuntu server setup, cPanel hosting configuration, and service deployment.",
      "Managed the system end-to-end and optimized service performance.",
    ],
  },
  {
    title: "Software Engineering Student",
    company_name: "FPT University · GPA: 3.3/4",
    icon: fptIcon,
    iconBg: "#E6DEDD",
    date: "2023 - Present",
    points: [
      "Final-year Software Engineering student, with expected graduation in 2027.",
      "Specialized in OCR and document processing (image/PDF extraction) alongside RAG and LLM APIs.",
      "Participated in the 2025 F-Talent Code Competition organized by FPT University across all campuses nationwide.",
    ],
  },
  {
    title: "PHP Developer",
    company_name: "ZillCode.Com (Personal Project)",
    icon: zillcodeIcon,
    iconBg: "#1d1836",
    date: "July 2022 - Present",
    points: [
      "Developed from scratch using pure PHP across 4 years of continuous building.",
      "Built an e-commerce-style platform for selling source code and digital services.",
      "Engineered the PHP backend, MySQL database, and Bootstrap frontend.",
      "Gained hands-on experience operating, maintaining, and optimizing production websites.",
    ],
  },
];

const credentials = [
  {
    year: "Jul - Oct 2026",
    title: "Buildability and Mutation Strength in Java Unit Test Generation: GPT-4o-mini vs EvoSuite",
    issuer: "FPT University · Leader & Corresponding Author",
    category: "Research Paper",
    description:
      "Empirical comparison of zero-shot GPT-4o-mini vs EvoSuite across 300 Java classes (30 repositories), distinguishing process-gate buildability from PIT mutation strength.",
    link: "https://github.com/se-research-lab/java-test-generation-reproducibility",
    linkLabel: "Artifact Repo",
  },
  {
    year: "2026",
    title: "Java Servlet Development",
    issuer: "EDUCBA",
    category: "Certification",
    description:
      "Server-side Java web architecture, servlet lifecycle, session management, and enterprise backend fundamentals.",
  },
  {
    year: "2025",
    title: "Core Java",
    issuer: "LearnQuest",
    category: "Certification",
    description:
      "Object-oriented software design, collections, generics, exception handling, and core Java SE best practices.",
  },
  {
    year: "2025",
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    category: "Certification",
    description:
      "Strategic understanding of AI workflows, machine learning systems, and applying Generative AI to real-world products.",
  },
  {
    year: "2025",
    title: "F-Talent Code Competitions",
    issuer: "FPT University",
    category: "Activity",
    description:
      "Participated in the F-Talent Code program, a competitive programming contest organized nationwide across all FPT University campuses.",
  },
  {
    year: "2024",
    title: "VSTEP LEVEL 3",
    issuer: "English Certificate",
    category: "Certification",
    description:
      "Vietnamese Standardized Test of English Proficiency (Level 3) supporting technical reading, documentation, and teamwork.",
  },
];

const featuredProjects = [
  {
    id: "brandtracker",
    name: "BrandTracker",
    role: "Project Lead · AWS First Cloud AI Journey",
    description:
      "An AI-powered social listening and CRM platform for tracking brand mentions and reputation.",
    highlights: [
      "Led a three-person team building the .NET 10 backend, React/TypeScript frontend, and AI features powered by Amazon Bedrock.",
      "Designed a 74-resource Multi-AZ AWS stack with CloudFormation, ECS Fargate, and RDS. Automated deployments and rollbacks with GitHub Actions OIDC.",
    ],
    tags: [
      {
        name: "aws-cloud",
        color: "orange-text-gradient",
      },
      {
        name: "ci-cd",
        color: "green-text-gradient",
      },
      {
        name: "dotnet-10",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "pink-text-gradient",
      },
    ],
    image: brandtracker,
    imageClass: "bg-white object-contain p-2",
    source_code_link: "https://github.com/AwsStartup/brand-tracker",
  },
  {
    id: "ai-study-hub",
    name: "AI Study Hub",
    role: "Project Lead · Java Developer",
    description:
      "A full-stack learning platform that helps students ask questions about their study materials and generate practice exercises.",
    highlights: [
      "Built a retrieval-augmented generation pipeline that processes documents, searches embeddings, and cites sources in answers.",
      "Integrated Gemini and OpenAI for chat, quizzes, and flashcards. Implemented role-based access, usage quotas, and moderation.",
    ],
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "spring-boot",
        color: "green-text-gradient",
      },
      {
        name: "postgresql",
        color: "pink-text-gradient",
      },
      {
        name: "rag-ai",
        color: "orange-text-gradient",
      },
    ],
    image: aistudyhub,
    source_code_link: "https://github.com/SWP-TEAM-4/AI-Study-Hub",
  },
];

const projects = [
  {
    id: "zillcode",
    name: "ZillCode.Com",
    description:
      "E-commerce-style platform for selling source code and digital services, developed from scratch in pure PHP over 4 years of continuous building. Built with a PHP backend, MySQL database, and Bootstrap frontend with hands-on production optimization.",
    tags: [
      {
        name: "php",
        color: "blue-text-gradient",
      },
      {
        name: "mysql",
        color: "green-text-gradient",
      },
      {
        name: "bootstrap",
        color: "pink-text-gradient",
      },
    ],
    image: zillcode,
    source_code_link: "https://github.com/huyplay",
  },
  {
    id: "zillhost",
    name: "ZillHost.Com",
    description:
      "Hosting sales and service management platform built on WHMCS with custom-designed landing pages and UI/UX optimization. Covers Ubuntu server setup, cPanel hosting configuration, automated service deployment, and ongoing performance tuning.",
    tags: [
      {
        name: "php",
        color: "blue-text-gradient",
      },
      {
        name: "whmcs",
        color: "green-text-gradient",
      },
      {
        name: "ubuntu-cpanel",
        color: "pink-text-gradient",
      },
    ],
    image: zillhost,
    source_code_link: "https://github.com/huyplay",
  },
  {
    id: "kora-war",
    name: "Kora War",
    description:
      "A personal 3D mobile strategy card game built with Godot and TypeScript, with server-authoritative 1v1 multiplayer and a deterministic 20 Hz simulation.",
    tags: [
      { name: "godot", color: "blue-text-gradient" },
      { name: "typescript", color: "pink-text-gradient" },
    ],
    image: koraWarBattle,
    source_code_link: "https://github.com/huyplay/Kora-War",
  },
];

export { services, technologies, experiences, credentials, featuredProjects, projects };
