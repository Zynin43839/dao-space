export const profile = {
  name: "Oranut Suphantamat (Dao)",
  nickname: "Dao",
  role: "Business Analyst / System Analyst",
  location: "Bangkok, Thailand",
  photo: "dao.png",
  greetingContainer:
    "I turn business requirements into systems a team can build, test and sign off. Two recent examples: a 25-document analysis set for RAG-Diary, and a 14-table SQL design reverse engineered from a live MongoDB model.",
  thaiSummary:
    "ตำแหน่ง Business Analyst / System Analyst มีพื้นฐานงานให้คำปรึกษาด้านงานวิจัยและเอกสาร ตรวจแหล่งอ้างอิง วิเคราะห์สถิติด้วย SPSS และ PSPP และจัดรูปแบบงานตามแม่แบบ ผลงานเด่นคือชุดเอกสาร 25 ฉบับของ RAG-Diary และแบบจำลอง relational 14 ตารางของ HugPaw ถนัด BRD/SRS, Use Case, Traceability Matrix, ERD, SQL, API Contract และ UAT",
  about:
    "Business Analyst / System Analyst with a consulting background in academic research support since 2023. For more than 10 client projects I reviewed and checked sources, located and verified evidence, ran statistical analysis in SPSS and PSPP, and formatted deliverables to university and journal templates. The work is advisory. I tell the client what the document still needs, what the evidence can support, and what has to change before submission. I am applying for Business Analyst and System Analyst roles because that advisory habit is the part of the work I want to do full time. Reading the need, finding what is missing, and turning it into requirements, a data model and an interface is the job I am after.\n\n" +
    "Core skills: requirements elicitation, BRD/SRS, functional and non-functional requirements, use cases, user stories with acceptance criteria, business rules, traceability matrix, process and data modelling (ERD), API contracts (OpenAPI, Postman), integration design (REST, webhook, idempotency), SQL (MySQL 8), UAT planning and change request management.\n\n" +
    "Delivered a 25-document BA/SA set for RAG-Diary covering 18 functional and 8 non-functional requirements, 22 API endpoints and 27 test cases, with every requirement traced to a test case. Reverse engineered a live MongoDB model into an as-built ERD and designed a 14-table MySQL schema with price snapshots; wrote 10 business queries and verified index use with EXPLAIN; logged 6 defects from code review.\n\n" +
    "Coordinated a small documentation team from outline to sign-off, maintaining version control and stakeholder approval. Works in Thai and English and available for client sites. Tools: draw.io, Postman, Figma, Git, Jira (basic), Excel, SPSS, Python, JavaScript/TypeScript, and AI/LLM work (RAG, agents).",
  contacts: {
    email: "oranut43839@gmail.com",
    phone: "090-296-3274",
    phoneHref: "tel:+66902963274",
    cv: "/cv/Oranut_Suphantamat_CV.pdf",
    github: "https://github.com/Zynin43839",
    linkedin: "https://www.linkedin.com/in/oranut-suphantamat-02225635b/",
  },
};

export const skills = [
  {
    group: "Research & writing",
    items: [
      "Source verification",
      "Literature review",
      "Academic writing",
      "Editing & proofreading",
      "Statistics (SPSS, PSPP, Python)",
      "Citation management (EndNote)",
      "Thai–English translation",
      "Template formatting",
    ],
  },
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
      "API contract (OpenAPI)",
      "Integration design (webhook, idempotency)",
      "Architecture decision records",
      "Functional & non-functional specification",
      "Forward engineering (model to DDL)",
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
      "Automated checks (Playwright, Vitest)",
    ],
  },
  { group: "Languages", items: ["JavaScript", "TypeScript", "SQL (MySQL 8)", "HTML & CSS"] },
  {
    group: "Frameworks & runtime",
    items: ["React", "Node.js", "Express", "Next.js", "Elysia on Node", "Vite", "Tailwind CSS"],
  },
  { group: "Databases", items: ["PostgreSQL", "Supabase (RLS, pgvector)", "MongoDB (Mongoose)"] },
  { group: "Tools", items: ["Git & GitHub", "Postman", "Figma", "draw.io"] },
];

export const projects = [
  {
    name: "RAG-Diary: AI diary with semantic search",
    period: "Oct 2026",
    description:
      "This diary finds entries by meaning and answers from them. I wrote the 25-document analysis and design set first, covering requirements, architecture, the API contract, quality requirements and the test plan, then built it solo on Next.js, Elysia on Node, Supabase with pgvector and Google Gemini.",
    tech: [
      "Next.js",
      "Elysia on Node",
      "TypeScript",
      "Supabase Postgres",
      "pgvector",
      "Google Gemini",
    ],
    highlights: [
      "18 functional requirements and 8 quality requirements with numbers attached, each traced to a test case with no document left outside the matrix",
      "Every call to the external AI provider passes a consent check that the user can revoke in settings. Export and delete-all cover the PDPA obligations",
      "Isolation is enforced in the database by four RLS policies bound to auth.uid(), and 13 of 13 checks pass",
      "259 quality checks and 138 browser tests block every deploy, alongside 97 automated tests (78 server, 19 frontend)",
    ],
    links: {
      repo: "https://github.com/Zynin43839/rag-diary",
      caseStudy: "https://oranut-blueprint.vercel.app/",
      app: "https://rag-diary-app.vercel.app",
    },
    caseFile: [
      ["Problem", "Notes scattered across apps; exact-word search fails when the words are forgotten."],
      ["My role", "Requirements, models, API contract, test plan and the build, solo."],
      ["Evidence", "25 documents, 18 delivered FRs, 22 endpoints, 27 test cases, 259 gate checks."],
      ["Limits", "UAT has not run with outside testers; the public demo sends only sample text to the AI provider."],
    ],
  },
  {
    name: "Thai Election Result OCR",
    period: "Mar 2026",
    description:
      "This Super AI mini-hackathon project turns photographed Thai election result sheets into a structured CSV and scores the extraction against labels checked by hand.",
    tech: ["Python", "Vision model", "Pandas"],
    highlights: [
      "197 of 197 rows exact (100%) across five hand-verified documents",
      "Matched votes to template rows by party name, not row order; the first version scored 5.6% on one document",
      "Noise flags for implausible counts instead of silently overwriting them",
    ],
    links: {
      repo: "https://github.com/Zynin43839/SuperAI_MiniHackatron2",
    },
    caseFile: [
      ["Problem", "Photographed result sheets are folded and blurry; one shifted row assigns every vote to the wrong party."],
      ["My role", "Pipeline, cleaning, evaluation and the bug fix, solo."],
      ["Evidence", "197/197 exact on five documents; the row-order bug is documented with its 5.6% before and 100% after."],
      ["Limits", "Five documents is a small sample; a full election would need a larger labelled set."],
    ],
  },
  {
    name: "HugPaw: pet supply e-commerce",
    period: "Aug 2025",
    description:
      "This storefront sells customisable pet collars, feeders and water dispensers. With a team at Generation Thailand I wrote the BRD/SRS for the account and order flows (7 business requirements, 25 functional requirements, 8 quality requirements, an 8-state order lifecycle and a traceability matrix), designed the user data schema, and built session authentication, route guarding and role-based permissions.",
    tech: ["React", "Node.js/Express", "MongoDB", "MySQL 8 design", "Tailwind CSS"],
    highlights: [
      "Reverse engineered the Mongoose models into an as-built ERD and a 14-table relational schema with snapshot pricing and generated totals",
      "Ten business queries on MySQL 8 with six EXPLAIN plans showing which index each query uses",
      "Logged six defects from a code review, including two password-reset endpoints that call modules nobody imported",
      "Sessions use JWT in httpOnly cookies and bcrypt-hashed passwords, so no token sits in localStorage",
    ],
    links: {
      demo: "https://hug-paw-ecommerce.vercel.app/",
      repo: "https://github.com/Izenberk/HugPaw-Ecommerce-Frontend",
    },
    caseFile: [
      ["Problem", "A storefront needs accounts, roles and a cart without leaking one user's data to another."],
      ["My role", "User data schema, session authentication, route guards and role permissions."],
      ["Evidence", "Deployed demo and a shared repository with the group."],
      ["Limits", "A group project, so the parts I did not build are not mine to describe."],
    ],
  },
];

export const techTrack = [
  {
    name: "Super AI, three mini-hackathons",
    org: "Mar 2026",
    items: [
      "Bangkok open-data analysis: housing, tax and electricity data, 2562–2568",
      "Election-result OCR: 197/197 rows exact (100%) across five hand-checked documents",
      "Store knowledge-base QA: customer questions answered from product, policy and store documents",
    ],
  },
  {
    name: "depa × OpenIQ, Digital Intelligence Bootcamp",
    org: "Jan 2026",
    items: ["Google Cloud, Big Data and GenAI"],
  },
  {
    name: "Generation Thailand, Junior Software Developer Bootcamp (JSD10)",
    org: "Jul–Sep 2025",
    items: [
      "HTML, CSS, JavaScript, React, Node and MongoDB",
      "Group project HugPaw e-commerce, deployed",
    ],
  },
  {
    name: "MongoDB University",
    org: "2025",
    items: ["From the relational model to the document model"],
  },
];

export const writing = [
  {
    title: "Medical thesis statistics",
    kind: "Statistics & methods",
    detail:
      "Designed the analysis plan, cleaned the data, ran the tests and wrote the methods and results for a medical resident's thesis on internal jugular vein collapsibility and hypotension.",
  },
  {
    title: "Journal article, JCCT template",
    kind: "Journal formatting",
    detail:
      "Structured a MobileNetV2 research article to the JCCT template, managed the EndNote library and checked every citation against the source.",
  },
  {
    title: "LCA report",
    kind: "Long-form editing",
    detail:
      "Edited and formatted a cradle-to-gate LCA report across chapters, keeping units, references and tables consistent.",
  },
  {
    title: "Thesis layout & citations",
    kind: "Template & references",
    detail:
      "Laid out a full thesis to the CMU template, with headings, tables, footnotes and the reference list.",
  },
];

export const aiWork = [
  {
    kind: "Reading",
    title: "OCR for scanned sources",
    detail:
      "Scanned theses, journal papers and official letters are read with OCR, then checked by eye with two passes at different resolutions, a diff of the disagreeing lines, and a crop for every number and date.",
    evidence:
      "OpenThai OCR on teacher-promotion letters; a vision model on election sheets, 197/197 rows exact.",
  },
  {
    kind: "Retrieval",
    title: "Finding evidence by meaning",
    detail:
      "Embeddings and a vector index turn a question into the passages that answer it, and every answer keeps the file and page it came from. In RAG-Diary the same idea works on a personal archive, with consent checked before any text leaves the server.",
    evidence:
      "pgvector with HNSW; a consent gate on five outbound routes; export and delete-all.",
  },
  {
    kind: "Quality",
    title: "Checking the writing",
    detail:
      "AI can flag a problem, but a person decides what to change. Citation libraries are checked against the source, headings and tables against the template, and prose against a text gate for undefined abbreviations, repeated sentences and punctuation habits.",
    evidence:
      "EndNote checks, template conformance, and the same prose gates used on this site.",
  },
  {
    kind: "Build",
    title: "Building the tool the work needs",
    detail:
      "When the work needs software, I build it. I have built a diary that searches by meaning and paints from mood without sending text out, an OCR workbench for official documents, and a pipeline that turns election sheets into a CSV.",
    evidence:
      "RAG-Diary (Next.js, Elysia, Supabase, Gemini); an OCR workbench; election OCR.",
  },
];

export const experience = [
  {
    role: "Research and Statistical Consultant (Freelance)",
    org: "Remote",
    period: "Jun 2023 – Present",
    bullets: [
      "Located sources, verified citations against the original, and advised on document structure and argument.",
      "Ran statistical analysis in SPSS and PSPP, including t-test, ANOVA, regression and reliability, and reported the results.",
      "Formatted final files to university and journal templates and managed citations in EndNote.",
      "Handled unpublished client work under confidentiality.",
    ],
  },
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
    degree: "Digital Intelligence Bootcamp: Google Cloud, Big Data & GenAI",
    school: "depa × OpenIQ Education",
    extras: [
      "Completed: January 2026",
      "Focus: Google Cloud, big data and generative AI",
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
    extras: ["Score: 570 / 990", "Working toward 785 (CEFR B2)", "Technical documents written in English"],
  },
];
