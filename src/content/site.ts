/**
 * Content taken from Muhammad Danish Khan's resume (including embedded PDF links).
 * Leave unknown URLs empty. The UI renders those as TODO.
 * Do not add roles, metrics, employers, or testimonials that are not on the resume.
 */

export const site = {
  name: "Muhammad Danish Khan",
  monogram: "DK",
  role: "Full-Stack Developer",
  location: "Karachi, Pakistan",
  timezone: "PKT (UTC+5)",
  email: "abcdanishiqbal2@gmail.com",
  phoneDisplay: "+92 315 2969647",
  phoneTel: "+923152969647",
  resumePath: "/muhammad-danish-khan-resume.pdf",
  github: "https://github.com/i-danishkhan",
  linkedin: "https://www.linkedin.com/in/muhammad-danish-khan0/",
} as const;

export const description =
  "Muhammad Danish Khan is a full-stack developer in Karachi. He builds web applications with React, Node.js, FastAPI, PostgreSQL, and MongoDB.";

export const nav = [
  { href: "#about", id: "about", label: "About" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "SQL"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Vercel", "Render", "Git", "GitHub"],
  },
  {
    title: "AI / ML",
    items: ["RAG", "Google Gemini"],
  },
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C", "C++"],
  },
  {
    title: "Tools & practices",
    items: ["VS Code", "Agile"],
  },
] as const;

export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  architecture: string;
  /** Empty string renders as "Measurable outcome: TODO". */
  outcome: string;
  highlights: readonly string[];
  stack: readonly string[];
  /** Empty string renders as TODO. */
  liveUrl: string;
  /** Empty string renders as TODO. */
  repoUrl: string;
};

export const projects: readonly Project[] = [
  {
    slug: "helpghar",
    name: "HelpGhar",
    summary: "AI-powered home services marketplace",
    problem:
      "Customers need a marketplace that connects them with verified workers for home services.",
    architecture:
      "React and TypeScript interface on Vercel, backend hosted on Render, and a RAG chatbot that answers questions in real time.",
    outcome: "",
    highlights: [
      "Built a full-stack home services marketplace connecting customers with verified workers using React.js, TypeScript, and Tailwind CSS.",
      "Implemented a RAG-based chatbot to answer user queries in real time.",
      "Deployed the frontend on Vercel and the backend on Render.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "RAG", "Vercel", "Render"],
    liveUrl: "https://help-ghar-beta.vercel.app/",
    repoUrl: "",
  },
  {
    slug: "danimate",
    name: "DaniMate",
    summary: "AI-powered study assistant",
    problem:
      "Students need a place to turn course material into summaries, notes, flashcards, quizzes, and answers drawn from their own PDFs.",
    architecture:
      "React client with a Node.js, Express, and MongoDB API. JWT separates Student and Admin access. Google Gemini generates study material, and Cloudinary stores uploaded PDFs for text extraction.",
    outcome: "",
    highlights: [
      "Built a full-stack learning platform using React.js, Node.js, Express.js, and MongoDB.",
      "Implemented JWT authentication with role-based access for Students and Admin.",
      "Integrated Google Gemini to generate summaries, detailed notes, flashcards, quizzes, and PDF-based chatbot responses.",
      "Developed PDF upload and management with Cloudinary and automated text extraction for AI processing.",
      "Designed an admin dashboard for user analytics, feedback management, and platform monitoring, backed by a REST API.",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Google Gemini",
      "Cloudinary",
    ],
    liveUrl: "https://dani-mate.vercel.app/",
    repoUrl: "",
  },
  {
    slug: "servicehub",
    name: "ServiceHub",
    summary: "Role-based, real-time service marketplace",
    problem:
      "Seekers and providers need separate roles, live chat, location-based discovery, and a booking flow that keeps the data consistent.",
    architecture:
      "React client with Node.js, Express, and PostgreSQL. Admin, Seeker, and Provider roles. WebSocket chat. H3 geospatial indexing for location-based discovery.",
    outcome: "",
    highlights: [
      "Built a full-stack service marketplace using React.js, Node.js, Express.js, and PostgreSQL.",
      "Implemented role-based authentication for Admin, Seeker, and Provider.",
      "Developed real-time chat using WebSockets.",
      "Integrated H3 geospatial indexing for location-based service discovery.",
      "Designed the backend around a secure booking flow and data integrity.",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "WebSockets",
      "H3",
    ],
    liveUrl: "https://frontend-pro-battle26-stage3.vercel.app/login",
    repoUrl: "",
  },
];

export type TimelineItem = {
  period: string;
  kind: "Education" | "Hackathon";
  title: string;
  org: string;
  location: string;
  points: readonly string[];
};

export const timeline: readonly TimelineItem[] = [
  {
    period: "Aug 2024 – Present",
    kind: "Education",
    title: "B.E. Software Engineering",
    org: "NED University of Engineering & Technology",
    location: "Karachi, Pakistan",
    points: ["CGPA 3.88."],
  },
  {
    period: "2026",
    kind: "Hackathon",
    title: "Full Stack Developer",
    org: "IBA Hackathon 2026",
    location: "Karachi",
    points: [
      "Built a service marketplace connecting seekers and providers.",
      "Implemented a multi-role authentication system.",
      "Developed real-time chat using WebSockets.",
      "Integrated H3-based location filtering.",
    ],
  },
  {
    period: "2025",
    kind: "Hackathon",
    title: "Full Stack Developer",
    org: "CodeSphere Hackathon 2025",
    location: "Karachi",
    points: [
      "Collaborated on an agriculture-focused solution under time constraints.",
      "Contributed to frontend, backend, and system design.",
      "Delivered a working prototype and presented the architecture.",
    ],
  },
  {
    period: "Aug 2022 – Jul 2024",
    kind: "Education",
    title: "Intermediate in Pre-Engineering",
    org: "Bahria College Karsaz",
    location: "Karachi, Pakistan",
    points: ["A1 grade."],
  },
  {
    period: "Aug 2020 – Jul 2022",
    kind: "Education",
    title: "Matriculation in Computer Science",
    org: "Chiniot Islamia Public School",
    location: "Karachi, Pakistan",
    points: [
      "A1 grade.",
      "Silver and gold medals for ranking among the top achievers of the school.",
    ],
  },
];

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
