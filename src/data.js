export const profile = {
  name: "Oranut Suphatamat",
  nickname: "Dao",
  title: "Business Analyst / System Analyst",
  location: "Bangkok, Thailand",
  photo: "dao.png",
  greetingContainer:
    "I came to software from a biotechnology master's, through Generation Thailand's developer programme. I write the requirements and the models before the code: use cases, ERD, DFD, the API contract, and quality requirements with numbers attached. Then I build what I specified. RAG-Diary has 25 documents behind it, and every requirement traces to a test case.",
  about:
    "I work as a business analyst and system analyst alongside development. I elicit requirements, write acceptance criteria in Given/When/Then form, model the process and the data, and turn quality requirements into numbers. Each requirement goes into a traceability matrix with the screen, the endpoint and the test case it belongs to. I build with React, Node.js/Express and TypeScript, so the documents describe a system that runs. Recent work includes RAG-Diary, with 15 functional requirements, 8 quality requirements and 24 test cases across 25 documents, and HugPaw, where I designed the user data schema and the session security. I am looking for a business analyst or system analyst role.",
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
    group: "Modelling",
    items: [
      "C4 model",
      "DFD (two levels)",
      "ERD & RLS",
      "Sequence diagrams",
      "Swimlanes",
    ],
  },
  {
    group: "Specification",
    items: [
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
    name: "HugPaw: pet supply e-commerce",
    period: "Aug 2025",
    description:
      "A group project at Generation Thailand. The storefront sells customisable pet collars, feeders and water dispensers. I designed the user data schema, and I built session authentication, route guarding and role-based permissions.",
    tech: ["React", "Node.js/Express", "MongoDB", "Tailwind CSS", "shadcn/ui"],
    highlights: [
      "Sessions use JWT in httpOnly cookies and bcrypt-hashed passwords, so no token sits in localStorage",
      "Signed-out visitors are redirected from the user page and the cart instead of seeing data",
      "The API separates admin and customer roles, and every endpoint returns the same error shape",
    ],
    links: {
      demo: "https://hug-paw-ecommerce.vercel.app/",
      repo: "https://github.com/Izenberk/HugPaw-Ecommerce-Frontend",
    },
  },
  {
    name: "RAG-Diary: AI diary with semantic search",
    period: "Oct 2026",
    description:
      "Solo project, end to end. The diary finds entries by meaning and answers from them. I wrote the 25-document BA/SA set first, covering requirements, architecture, the API contract, quality requirements and the test plan, then built it on Next.js, Elysia on Node, Supabase with pgvector and Google Gemini.",
    tech: [
      "Next.js",
      "Elysia on Node",
      "TypeScript",
      "Supabase Postgres",
      "pgvector",
      "Google Gemini",
    ],
    highlights: [
      "15 functional requirements and 8 quality requirements with numbers attached, each traced to a test case with no document left outside the matrix",
      "Every call to the external AI provider passes a consent check that the user can revoke in settings. Export and delete-all cover the PDPA obligations",
      "Isolation is enforced in the database: four RLS policies bound to auth.uid(), and 13 of 13 checks pass",
      "253 quality checks and 108 browser tests block every deploy, alongside 78 automated tests (59 server, 19 frontend)",
    ],
    links: {
      repo: "https://github.com/Zynin43839/rag-diary",
      caseStudy: "https://oranut-blueprint.vercel.app/",
      app: "https://rag-diary-app.vercel.app",
    },
  },
  {
    name: "The Shared Album: guest photo album",
    period: "Nov 2026",
    description:
      "A solo project. Guests upload from their own phone under their name during one event, and the host downloads the whole album afterwards. I designed the failure cases first: no signal, a closed tab, a HEIC file that will not open. The delivery came with a 25-document BA/SA set.",
    tech: [
      "Cloudflare Workers",
      "R2",
      "Durable Objects",
      "Vanilla JS",
      "Service Worker",
      "GitHub Actions",
    ],
    highlights: [
      "40 quality checks, 30 unit and 22 browser tests sit behind one gate that blocks a deploy",
      "Every file is prepared in the browser: EXIF-safe resize, HEIC conversion, and an IndexedDB queue that survives a closed tab",
      "An offline shell precaches every module, and a 7-point uptime probe runs every 30 minutes",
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
    period: "Jun 2024 to Apr 2025",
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
    period: "Jun 2023 to Jun 2025",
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
      "Focus: full stack web development with Node.js, React and MongoDB",
      "Practical experience: agile teamwork, API design, version control with Git",
    ],
  },
  {
    degree: "MongoDB: from the relational model (SQL) to the document model",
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
