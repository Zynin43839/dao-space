export const profile = {
  name: "Oranut Suphatamat",
  nickname: "Dao",
  title: "Business Analyst / System Analyst",
  location: "Bangkok, Thailand",
  photo: "dao.png",
  greetingContainer:
    "I came to software from a biotechnology master's, through Generation Thailand's developer programme. I write the requirements and the models first — use cases, ERD, DFD, API contract, measurable NFRs — and then build the system they describe. RAG-Diary carries a 25-document BA/SA set in which every requirement traces to a test case.",
  about:
    "I work as a business analyst and system analyst alongside development: eliciting requirements, writing Given/When/Then acceptance criteria, modelling process and data, specifying quality requirements as numbers, and keeping a traceability matrix that ties every requirement to a screen, an endpoint and a test case. I build with React, Node.js/Express and TypeScript, which is why the documents describe a system that runs rather than one that merely reads well. Recent work: RAG-Diary (15 functional requirements, 8 quality requirements, 24 test cases across 25 documents) and HugPaw, where I designed the user data schema and the session security. I am looking for a business analyst or system analyst role where analysis and delivery are one job.",
  contacts: {
    email: "oranut43939@gmail.com",
    github: "https://github.com/Zynin43839",
    linkedin: "https://www.linkedin.com/in/oranut-suphantamat-02225635b/",
  },
};

export const skills = [
  {
    group: "Analysis",
    items: [
      "Requirements elicitation",
      "Use cases & user stories",
      "Given/When/Then criteria",
      "Business rules",
      "Traceability matrix",
      "Risk register",
    ],
  },
  {
    group: "Modelling & specification",
    items: [
      "C4 model",
      "DFD (two levels)",
      "ERD & RLS",
      "Sequence diagrams",
      "Swimlanes",
      "API contract",
      "Architecture decision records",
      "Functional & non-functional specification",
    ],
  },
  {
    group: "Quality & delivery",
    items: [
      "Test planning",
      "UAT scenarios",
      "Change request log",
      "Acceptance criteria",
      "Release roadmap",
    ],
  },
  { group: "Languages", items: ["JavaScript", "TypeScript", "SQL (basic)", "HTML & CSS"] },
  {
    group: "Frameworks & runtime",
    items: ["React", "Node.js", "Express", "Next.js", "Elysia on Node", "Vite", "Tailwind CSS"],
  },
  { group: "Databases", items: ["PostgreSQL", "Supabase (RLS, pgvector)", "MongoDB (Mongoose)"] },
  { group: "Tools", items: ["Git & GitHub", "Postman", "Figma", "draw.io"] },
];

export const projects = [
  {
    name: "HugPaw — pet supply e-commerce",
    period: "Aug 2025",
    description:
      "Group project at Generation Thailand. A storefront for customisable pet collars, feeders and water dispensers. I designed the user data schema and built session authentication, route guarding and role-based permissions.",
    tech: ["React", "Node.js/Express", "MongoDB", "Tailwind CSS", "shadcn/ui"],
    highlights: [
      "JWT in httpOnly cookies, with bcrypt-hashed passwords — no token in localStorage",
      "Guards on the user page and the cart, so a signed-out visitor is redirected rather than shown data",
      "Admin and customer roles enforced on the API, with one error shape across every endpoint",
    ],
    links: {
      demo: "https://hug-paw-ecommerce.vercel.app/",
      repo: "https://github.com/Izenberk/HugPaw-Ecommerce-Frontend",
    },
  },
  {
    name: "RAG-Diary — AI diary with semantic search",
    period: "Oct 2026",
    description:
      "Solo, end to end. A privacy-first diary that finds entries by meaning and answers from them. Delivered as a 25-document BA/SA set first — requirements, architecture, API contract, NFRs, test plan — then built on Next.js, Elysia on Node, Supabase with pgvector and Google Gemini.",
    tech: [
      "Next.js",
      "Elysia on Node",
      "TypeScript",
      "Supabase Postgres",
      "pgvector",
      "Google Gemini",
    ],
    highlights: [
      "15 functional requirements and 8 measurable quality requirements, each traced to a test case with no orphan document",
      "Consent gate in front of every external AI call, revocable in settings, plus export and delete-all for PDPA",
      "Isolation enforced in the database: four RLS policies bound to auth.uid(), 13 of 13 checks green",
      "253 quality checks and 108 browser tests block every deploy, alongside 78 automated tests (59 server, 19 frontend)",
    ],
    links: {
      repo: "https://github.com/Zynin43839/rag-diary",
      caseStudy: "https://oranut-blueprint.vercel.app/",
      app: "https://rag-diary-app.vercel.app",
    },
  },
  {
    name: "The Shared Album — guest photo album",
    period: "Nov 2026",
    description:
      "Solo. Guests upload from their own phone under their name, for one event, and the host downloads the album afterwards. The failure cases were designed first — no signal, a closed tab, a HEIC file that will not open — and the delivery came with a 25-document BA/SA set.",
    tech: [
      "Cloudflare Workers",
      "R2",
      "Durable Objects",
      "Vanilla JS",
      "Service Worker",
      "GitHub Actions",
    ],
    highlights: [
      "40 quality checks, 30 unit and 22 browser tests behind one gate that blocks a deploy",
      "Every file is prepared in the browser: EXIF-safe resize, HEIC conversion, and an IndexedDB queue that survives a closed tab",
      "Offline shell with every module precached, plus a 7-point uptime probe every 30 minutes",
    ],
    links: {
      repo: "https://github.com/Zynin43839/shared-album",
      caseStudy: "https://oranut-keepsake.vercel.app/",
      app: "https://shared-album-demo.rj-wedding.workers.dev/?e=demo-2027",
    },
    chooser: {
      name: "The Shared Album",
      read: "Origin, the four-step walkthrough, five screenshots from the running app, the measured security table and seven limits.",
      app: "Open the public demo album. It is a separate deployment with its own bucket and the code is on the project page.",
      appLabel: "the demo album",
    },
  },
];

export const experience = [
  {
    role: "Project Coordinator (Freelance)",
    org: "Bangkok",
    period: "Jun 2024 – Apr 2025",
    bullets: [
      "Coordinated cross-functional teams on learning and technical documents.",
      "Designed and reviewed training worksheets and internal reports.",
      "Kept one version-controlled source of truth for every document.",
      "Was the link between the delivery team and its stakeholders.",
    ],
  },
  {
    role: "Research Assistant & Writer (Fastwork)",
    org: "Remote",
    period: "Jun 2023 – Jun 2025",
    bullets: [
      "Researched and drafted academic articles in science and social science.",
      "Edited and formatted documents to a citation standard for publication.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science (M.Sc.) in Biotechnology",
    school: "Khon Kaen University, Thailand",
    extras: [
      "GPA: 3.11",
      "Graduated: July 2022",
      "Faculty: Biotechnology",
      "Thesis: Biochemical methane potential of sugarcane leaves and the specific methanogenic activity of unacclimatised and acclimatised anaerobic mixed cultures in cow dung and rumen fluid",
    ],
  },
  {
    degree: "Bachelor of Science (B.Sc.) in Biotechnology",
    school: "Khon Kaen University, Thailand",
    extras: [
      "GPA: 2.94",
      "Graduated: June 2020",
      "Faculty: Biotechnology",
      "Project: Comparison of the ELISA technique and a selective medium for detecting bacterial fruit blotch caused by Acidovorax citrulli",
    ],
  },
];

export const certification = [
  {
    degree: "Junior Software Developer Bootcamp",
    school: "Generation Thailand",
    extras: [
      "Completed: Sep 2025",
      "Focus: full-stack web development with Node.js, React and MongoDB",
      "Practical experience: agile teamwork, API design, version control with Git",
    ],
  },
  {
    degree: "MongoDB — from the relational model (SQL) to the document model",
    school: "MongoDB University",
    extras: [
      "Completed: 2025",
      "Focus: moving from relational schemas to MongoDB's flexible schema design",
      "Hands-on: data modelling and query optimisation",
    ],
  },
  {
    degree: "TOEIC (Listening & Reading)",
    school: "ETS",
    extras: ["Score: 570 / 990", "Assessed: intermediate English proficiency"],
  },
];
