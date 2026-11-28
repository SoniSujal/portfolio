// Single source of truth for every piece of text on the site.
// The page, the JSON-LD block and /llms.txt are all generated from this file.

export const SITE_URL = "https://sujalsoni-portfolio.netlify.app";

export const profile = {
  name: "Sujal Soni",
  role: "Backend Developer",
  roles: ["Backend Developer", "Java & Spring Boot Engineer", "Algorithm & Performance Fixer", "Production Problem Solver"],
  location: "Ahmedabad, India",
  email: "sujalsoni1768@gmail.com",
  phone: "+91 87802 90182",
  phoneHref: "tel:+918780290182",
  photo: "/images/sujal-soni.jpg",
  resume: "/Sujal_Soni_Resume.pdf",
  openTo: "Open to backend roles",
  headline:
    "I build fast, reliable backend systems with Java, Spring Boot, MySQL and AWS, and I fix production issues from root cause to deploy.",
  summary:
    "Backend developer with 1.5+ years of experience on a production event-management SaaS platform built on Java 21, Spring Boot 3, Hibernate 6, MySQL and AWS. I built a custom meeting-matching engine that replaced OptaPlanner, and I handle production incidents end to end. I am looking for a backend role on a product team that cares about performance and reliability.",
  socials: {
    github: "https://github.com/SoniSujal",
    linkedin: "https://www.linkedin.com/in/sujal-soni-240661240/",
    leetcode: "https://leetcode.com/u/Sujal_Soni/",
  },
};

export const stats = [
  { value: 1.5, decimals: 1, suffix: "+", label: "Years building production backend" },
  { value: 250000, suffix: "", label: "Buyer–seller pairings evaluated in one scheduling run", compact: true },
  { value: 100, suffix: "+", label: "Production errors triaged and root-caused through daily monitoring" },
  { value: 4, suffix: "", label: "Platforms monitored daily: backend, web and two mobile apps" },
];

export const focusAreas = [
  {
    icon: "server",
    title: "Backend APIs",
    text: "REST APIs with Spring Boot 3, Spring Data JPA and Hibernate 6 on MySQL, running on AWS.",
  },
  {
    icon: "bolt",
    title: "Algorithms & performance",
    text: "Turning slow solvers and heavy SQL into fast, predictable code that scales to real event sizes.",
  },
  {
    icon: "shield",
    title: "Production support",
    text: "Sentry and CloudWatch triage, root-cause analysis and safe data fixes, from bug report to PROD.",
  },
];

export const experience = [
  {
    title: "Junior Software Developer",
    company: "Brilworks",
    client: "Client: Accelevents (event-management SaaS: web, mobile apps, white-label)",
    period: "Sep 2025 – Present",
    location: "Ahmedabad, India",
    points: [
      "Designed and own the platform's meeting-scheduling engine, which matches buyers with sellers at business events and books their meetings automatically across days, time slots and rooms.",
      "Replaced a slow third-party scheduling library with a custom algorithm, removing a 5–7 second wait on every run, lowering server load and avoiding a costly infrastructure upgrade.",
      "Built the engine to stay reliable at scale: no double-booked meetings, safe handling when several admins run it at once, and automatic clean-up when attendees cancel or change their tickets.",
      "Monitor production errors daily across the backend, mobile apps and cloud services; assess customer impact and urgency, fix issues directly where possible, and escalate the rest to the owning team with clear evidence and a recommended fix.",
      "Lead root-cause analysis for complex production issues, including silent failures that affected thousands of customer events, and turn findings into clear, prioritised fix plans.",
      "Provided overnight support during a client's live event, delivering two urgent changes from report to production in about 3 hours while keeping every release safe and verified.",
    ],
    tags: ["Java 21", "Spring Boot 3", "Hibernate 6", "MySQL", "AWS Lambda", "Sentry"],
  },
  {
    title: "Software Developer Intern",
    company: "Brilworks",
    client: "",
    period: "Mar 2025 – Sep 2025",
    location: "Ahmedabad, India",
    points: [
      "Started with Core Java, MySQL and Git training, then moved onto the live Accelevents codebase within the internship.",
      "Picked up production debugging and the Jira workflow by pairing with senior developers, and shipped reviewed bug fixes and small features to PROD.",
    ],
    tags: ["Core Java", "MySQL", "Git", "Jira"],
  },
];

export const caseStudy = {
  eyebrow: "Featured work",
  title: "Hosted Buyer meeting-matching engine",
  intro:
    "Event hosts needed thousands of one-to-one buyer–seller meetings scheduled automatically, without clashes, across days, time slots and rooms.",
  problem:
    "The OptaPlanner solver took 5–7 seconds per run on 500 × 500 buyer–seller combinations, used heavy CPU and was close to forcing a larger EC2 instance. New business rules were hard to express in it.",
  steps: [
    { title: "Score", text: "Score every buyer–seller pair by mutual preference." },
    { title: "Sort", text: "Sort pairs so the best matches are placed first." },
    { title: "Find slot", text: "Binary search finds a free, overlapping time slot." },
    { title: "Check", text: "Hash-map lookups block double-bookings instantly." },
  ],
  results: [
    "Removed the 5–7 second solver run",
    "Lower CPU load, no EC2 upgrade needed",
    "Zero double-bookings",
    "Admin overrides, per-page limits, draft re-runs and virtual meetings",
  ],
};

export const highlights = [
  {
    title: "504s gone on analytics API",
    text: "Swapped a wide UNION DISTINCT ORDER BY for per-source ID lookups plus in-memory de-duplication. Verified on 40,000-user events.",
    tag: "SQL performance",
  },
  {
    title: "Live-event weekend support",
    text: "Night shifts during a client's live event. Two high-impact fixes shipped to PROD in about 3 hours each, plus 7 more issues closed.",
    tag: "Incident response",
  },
  {
    title: "Add-on confirmation emails",
    text: "New template type with auto-create, resend and bulk backfill for existing events. The end customer called it a key improvement.",
    tag: "Feature delivery",
  },
  {
    title: "100+ root causes found",
    text: "Sentry and CloudWatch triage across Java, MySQL and AWS Lambda, including Hibernate 6 soft-delete filters and broken SQL in an email Lambda.",
    tag: "RCA",
  },
];

export const projects = [
  {
    title: "AgriMatch – Crop Trading Platform",
    featured: true,
    description:
      "A platform that connects farmers and buyers directly, with secure role-based access and a full order flow.",
    points: [
      "JWT role-based login, user profiles and crop listings with image upload.",
      "Secure order flow from listing to purchase.",
      "Category-based recommendations and fuzzy search that tolerates typos in crop names.",
    ],
    stack: ["Spring Boot", "React", "MySQL", "JWT"],
    link: "https://github.com/SoniSujal",
  },
  {
    title: "Expense Tracker",
    description: "Web app to record and track personal expenses, with user login and full CRUD.",
    points: ["Express.js API with authentication.", "MongoDB storage and a React UI."],
    stack: ["React", "Express.js", "MongoDB"],
    link: "https://github.com/SoniSujal/Expense-Tracker",
  },
  {
    title: "Travel Management",
    description: "Responsive travel blog website focused on clean layout and interactive frontend design.",
    points: ["Built with HTML5, CSS and JavaScript.", "Mobile-friendly layouts."],
    stack: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/SoniSujal/Travell-Management",
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Java (8, 21)", "SQL"] },
  { title: "Frameworks", items: ["Spring Boot 3", "Spring Data JPA", "Hibernate 6", "REST APIs", "JUnit"] },
  { title: "Databases", items: ["MySQL", "DynamoDB"] },
  { title: "Cloud (working knowledge)", items: ["AWS EC2", "S3", "Lambda", "CloudWatch", "X-Ray"] },
  { title: "Tools", items: ["Maven", "Gradle", "Git", "GitHub", "Sentry", "Postman", "Jira", "Linear", "Claude Code", "Windsurf"] },
  { title: "Concepts", items: ["Data Structures & Algorithms", "Query Optimization", "Root Cause Analysis", "Agile / Scrum"] },
];

export const learning = "Currently learning AWS architecture fundamentals (IAM and EC2 done, VPC in progress).";

export const marquee = [
  "Java 21", "Spring Boot 3", "Hibernate 6", "Spring Data JPA", "MySQL", "DynamoDB", "AWS Lambda",
  "EC2", "S3", "CloudWatch", "X-Ray", "Sentry", "REST APIs", "JUnit", "Maven", "Git", "Algorithms",
];

export const certifications = [
  { title: "Data Structures", issuer: "University of California San Diego", platform: "Coursera", file: "/certificates/data-structures.pdf" },
  { title: "Algorithmic Thinking (Part 1)", issuer: "Rice University", platform: "Coursera", file: "/certificates/algorithmic-thinking-part-1.pdf" },
  { title: "Algorithmic Thinking (Part 2)", issuer: "Rice University", platform: "Coursera", file: "/certificates/algorithmic-thinking-part-2.pdf" },
  { title: "The Structured Query Language (SQL)", issuer: "University of Colorado Boulder", platform: "Coursera", file: "/certificates/sql.pdf" },
  { title: "Building Generative AI-Powered Applications with Python", issuer: "IBM", platform: "Coursera", file: "/certificates/generative-ai-python.pdf" },
  { title: "HTML, CSS and JavaScript for Web Developers", issuer: "Johns Hopkins University", platform: "Coursera", file: "/certificates/html-css-javascript.pdf" },
];

export const education = [
  {
    degree: "B.E. Computer Engineering",
    school: "LJ Institute of Engineering and Technology, LJ University",
    period: "Oct 2021 – May 2025",
    score: "CGPA 7.40 / 10",
  },
  {
    degree: "Higher Secondary (Science)",
    school: "Shree Gayatri High School",
    period: "2021",
    score: "80.66%",
  },
  {
    degree: "Secondary (10th)",
    school: "Shree Sadguru High School",
    period: "2019",
    score: "83.66%",
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
