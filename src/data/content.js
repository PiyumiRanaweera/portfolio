// ============================================================
//  EDIT EVERYTHING HERE — this file is the single source of
//  truth for all text, links and numbers on the site.
// ============================================================

export const personal = {
  name: "Piyumi",
  fullName: "Piyumi Ranaweera",
  initials: "PR",
  // Put your photo in /public as profile.jpg (square image works best):
  photo: "/profile.jpg",
  role: "Full-Stack Engineer · Java / Spring Boot · React",
  location: "Colombo, Sri Lanka",
  // Contact details:
  email: "piyumiranaweera515@gmail.com",
  linkedin: "https://www.linkedin.com/in/piyumi-ranaweera-122339313/",
  github: "https://github.com/PiyumiRanaweera",
  // Put your CV pdf in /public as cv.pdf, or change this path:
  cvUrl: "/cv.pdf",
  lede:
    "I build tested, CI-protected, finance-grade systems — from an enterprise ERP platform at my internship to FinSight, an AI-powered finance tracker built solo end-to-end. Final-year IT undergraduate at SLIIT.",
};

export const stats = [
  { value: "85+", label: "REST endpoints" },
  { value: "20+", label: "PRs behind CI" },
  { value: "15+", label: "Automated tests" },
  { value: "Azure", label: "Prod deployment" },
];

export const featured = {
  badge: "★ Anchor · Solo build · Jul 2026",
  title: "FinSight",
  description:
    "AI-powered personal finance tracker with a full fintech design system. I applied the domain knowledge from building enterprise ERP Finance systems to a consumer product — tested, CI-protected, and documented.",
  highlights: [
    "Gemini AI auto-categorization + natural-language spending insights",
    "JWT auth, BCrypt, user-scoped data — IDOR protection by design",
    "Unit + Testcontainers integration tests against real PostgreSQL",
    "~25 endpoints · 21 issues · 20+ PRs gated by GitHub Actions",
  ],
  stack: ["Java 21", "Spring Boot 3.5", "React 18", "PostgreSQL", "Gemini AI", "Docker"],
  sourceUrl: "https://github.com/PiyumiRanaweera/finsight",
  // Screenshot shown next to the description.
  // Copy your best screenshot (e.g. dashboard dark mode) from the
  // finsight repo's docs/screenshots/ into /public/screenshots/
  // and keep this filename in sync. If the file is missing, the
  // site automatically falls back to a CSS mock dashboard.
  screenshot: "/screenshots/finsight-dashboard.png",
};

export const projects = [
  {
    icon: "🤖",
    title: "UniMate",
    description:
      "Campus services platform (canteen, lost & found, sports, clubs). I built the Clubs module: an AI club-recommendation chatbot, interest-matching engine, applications flow, and admin panel.",
    stack: ["MERN", "OpenAI", "Playwright"],
    url: "https://github.com/Danidu23/unimatecoding",
  },
  {
    icon: "🔐",
    title: "Smart Campus Operations Hub",
    description:
      "Campus facility booking & maintenance ticketing platform. I built the Google OAuth2 sign-in, JWT session handling, role management, and notifications module.",
    stack: ["Spring Boot", "OAuth 2.0", "JWT", "React"],
    url: "https://github.com/PiyumiRanaweera/PAF_Proj",
  },
  {
    icon: "📊",
    title: "NextSourcing Finance",
    description:
      "Garment-industry finance module handling invoicing and payment workflows — my second finance-domain build, on the MERN stack.",
    stack: ["MongoDB", "Express", "React", "Node"],
    url: "",
  },
];

export const skills = [
  { name: "Java / Spring Boot", level: 90 },
  { name: "React", level: 85 },
  { name: "PostgreSQL / SQL", level: 85 },
  { name: "Node.js / Express", level: 80 },
  { name: "Testing (JUnit · Testcontainers · Playwright)", level: 80 },
  { name: "DevOps (Docker · CI/CD · Azure)", level: 75 },
];

export const tools = [
  "TypeScript", "Python", "MongoDB", "Firebase", "Gemini AI",
  "OpenAI API", "GitHub Actions", "GitLab CI", "Swagger / OpenAPI", "Jira",
];

export const experience = [
  {
    period: "DEC 2025 — JUN 2026",
    duration: "6-month internship",
    location: "Colombo, Sri Lanka",
    title: "Software Engineer, Intern",
    company: "SoftwarePlus (Pvt) Ltd · Backend — ERP Finance & Sales",
    bullets: [
      "Built a production-grade ERP Finance & Sales system with Spring Boot 3.2 and Java 21 — 60+ REST endpoints across 18 JPA entities.",
      "Implemented double-entry accounting logic and SOX-compliant audit logging.",
      "Secured the platform with JWT authentication and 4-role RBAC.",
      "Shipped to production on Azure with Docker and GitLab CI/CD.",
    ],
  },
];
