// Single source of truth for portfolio content.
// Keep this in sync with the PDFs in /public.

export const profile = {
  name: "Jay Bhuptani",
  title: "Full Stack Engineer",
  email: "jaybhuptani1054@gmail.com",
  location: "Abu Dhabi, UAE",
  availability: "Open to remote (US/EU overlap) & relocating to Ahmedabad",
  resume: "/Jay_Resume.pdf",
  roles: [
    "Full Stack Engineer",
    "API & SDK Integrations",
    "Test Automation · Playwright",
    "React & Node.js Developer",
  ],
  socials: {
    github: "https://github.com/jaybhuptani10",
    linkedin: "https://www.linkedin.com/in/jay-bhuptani-566343194/",
    x: "https://x.com/BhuptaniJay",
    instagram: "https://www.instagram.com/jaybhuptani_10",
  },
};

export const stats = [
  { value: "50+", label: "Clients on my docs portal" },
  { value: "3", label: "IEEE / conference papers" },
  { value: "#1", label: "of 700+ teams" },
  { value: "200K+", label: "Geo-points rendered" },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  school: "Unitedworld Institute of Technology, Karnavati University",
  years: "2022 – 2026",
  cgpa: "8.76 / 10",
};

export const skillGroups = [
  {
    key: "languages",
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C", "Bash", "SQL"],
  },
  {
    key: "frontend",
    title: "Frontend",
    items: ["React.js", "Next.js", "Redux", "React Native", "Tailwind CSS", "OpenLayers"],
  },
  {
    key: "backend",
    title: "Backend",
    items: ["Node.js", "Express.js", "Fastify", "REST APIs", "Socket.io", "OAuth", "API Keys"],
  },
  {
    key: "testing",
    title: "Testing & CI",
    items: ["Selenium", "Playwright", "GitHub Actions", "Jenkins", "Agile / SDLC"],
  },
  {
    key: "databases",
    title: "Databases & Cloud",
    items: ["PostgreSQL", "MongoDB", "MySQL", "AWS", "Firebase", "Linux", "Git", "Vercel"],
  },
  {
    key: "integration",
    title: "Customer Engineering",
    items: [
      "SDK Integration",
      "Escalation Management",
      "Root Cause Analysis",
      "Technical Documentation",
      "Postman",
      "IP Whitelisting",
    ],
  },
];

export const experiences = [
  {
    role: "Technical Support Engineer",
    focus: "API & SDK Integrations",
    company: "Eurusys Information Technology Consultancy",
    location: "UAE",
    duration: "Mar 2026 – Present",
    current: true,
    highlights: [
      "Resolve API and SDK integration issues for enterprise clients on web and mobile, tracing authentication flows, request/response errors and configuration problems to root cause.",
      "Lead client escalations through to production go-live, coordinating engineering, product and client stakeholders on environments, API configuration, IP whitelisting and deployments.",
      "Built an internal documentation portal (Next.js, TypeScript, Fastify, PostgreSQL, MDX) hosting docs for 5+ products, used by 50+ clients, with admin-managed sign-in and live draft preview.",
      "Architected a multi-step approval workflow for doc changes with escalation to senior approvers, change requests, email notifications and an audit trail.",
      "Prevented double publishing with database locks on concurrent approvals, and hardened sign-in with per-user rate limits and scrubbing of sensitive codes from server logs.",
      "Deliver technical walkthroughs to clients on how integrations work and what the network setup involves, backed by onboarding docs for APIs and SDKs.",
    ],
    tags: ["REST", "SDKs", "Next.js", "TypeScript", "Fastify", "PostgreSQL"],
  },
  {
    role: "Full Stack Intern",
    company: "Adiance Technologies",
    duration: "Dec 2025 – Feb 2026",
    highlights: [
      "Engineered a test suite for camera hardware APIs, reaching 99% stability for real-time video streaming modules.",
      "Overhauled backend API response cycles, raising deployment velocity by 30%.",
      "Built a responsive landing platform that brought in 10+ organic business leads per day.",
    ],
    tags: ["React", "Node.js", "API testing"],
  },
  {
    role: "Research Intern",
    focus: "Full Stack / WebGIS",
    company: "ISRO – Space Applications Centre (SAC)",
    location: "Ahmedabad",
    duration: "Jun 2025 – Aug 2025",
    highlights: [
      "Built a WebGIS platform with React and OpenLayers that visualises 7+ satellite datasets and 200,000+ geospatial points.",
      "Cut GIS load times by 60% by optimising data processing pipelines, supporting 50+ climate scientists.",
    ],
    tags: ["React", "OpenLayers", "GIS"],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Data Vidwan",
    duration: "Apr – Jun 2025 · Aug – Nov 2025",
    highlights: [
      "Deployed two enterprise MERN applications; performance improvements raised user engagement by 35%.",
      "Maintained AWS infrastructure with automated deployment scripts at 99.9% uptime.",
    ],
    tags: ["MERN", "AWS", "Deploy scripts"],
  },
];

export const earlierExperience = [
  {
    role: "Data Science Intern",
    company: "Upskill Campus",
    duration: "Apr 2024 – Jun 2024",
    summary: "Built pandas / scikit-learn pipelines and ML models to forecast smart-city traffic flow.",
  },
  {
    role: "Front-End Developer (Contract)",
    company: "Divine Connection",
    duration: "Feb 2024 – Apr 2024",
    summary: "Built responsive, animated interfaces with React and Framer Motion.",
  },
];

export const achievements = [
  {
    title: "Winner, GTU Code Unnati Innovation Marathon 3.0",
    subtitle: "1st among 700+ teams · ₹50,000 Govt. of Gujarat grant",
    icon: "trophy",
  },
  {
    title: "Winner, Karnavati University Hackathon",
    subtitle: "Top team among 120+ participants",
    icon: "trophy",
  },
  {
    title: "GeeksforGeeks Campus Mantri",
    subtitle: "Led workshops & bootcamps for 300+ students",
    icon: "users",
  },
  {
    title: "Developer Club Student Coordinator",
    subtitle: "Karnavati University",
    icon: "code",
  },
];

export const publications = [
  {
    role: "First author",
    title:
      "Smart Matchmaking via Semantic Embedding: An NLP-Based Model for Compatibility in Online Dating",
    venue: "ICCCNT 2025 · IIT Indore",
    status: "Published in IEEE Proceedings",
  },
  {
    role: "Co-author",
    title: "Privacy and security for IoMT systems",
    venue: "ASSIC 2026",
    status: "Accepted · IEEE Xplore proceedings",
  },
  {
    role: "Co-author",
    title: "Privacy and security for IoMT systems",
    venue: "GSEACT 2026",
    status: "Accepted",
  },
];
