export const profile = {
  name: "Oranut Suphantamat (Dao)",
  nickname: "Dao",
  role: "Business Analyst / System Analyst",
  location: "Bangkok, Thailand",
  photo: "dao.png",
  greetingContainer:
    "A requirement earns its keep when a team can build from it and test against it. That is what the work below is for. It shows a 25-document analysis set for RAG-Diary and a 14-table relational design reverse-engineered from a live MongoDB model.",
  thaiSummary:
    "งานที่รับคือการช่วยตัดสินว่าเอกสารหรือระบบที่ถืออยู่ยังขาดอะไร ตั้งแต่ปี 2566 ทำงานมากกว่า 10 โปรเจกต์ ทั้งตรวจแหล่งอ้างอิงเทียบกับต้นฉบับ วิเคราะห์สถิติด้วย SPSS และ PSPP และจัดรูปแบบตามแม่แบบของมหาวิทยาลัยหรือวารสาร ผลงานที่อ้างอิงได้คือชุดเอกสารวิเคราะห์ 25 ฉบับของ RAG-Diary และแบบจำลองข้อมูล 14 ตารางของ HugPaw ที่แปลงจาก MongoDB งานที่ถนัดคือ BRD/SRS, Use Case, Traceability Matrix, ERD, SQL, API Contract และ UAT",
  about:
    "Business and systems analysis starts by turning an unclear need into traceable requirements, a sound data model and a buildable interface before development begins. Every specification is structured so teams can verify scope, edge cases and acceptance criteria from outline through to stakeholder sign-off.\\n\\n" +
    "Recent solo and group work shows this approach in practice. RAG-Diary comprises 25 analysis documents covering 19 delivered functional and 8 non-functional requirements, 24 API endpoints and 29 test cases with full traceability; it was built with AI assistance under my direction, and I reviewed and edited every output. Shared Album covers 18 functional and 12 non-functional requirements alongside user stories, use cases and 7 UAT scenarios, designed to support up to 650 guests on Cloudflare Workers and used by 8 friends in November 2026. HugPaw, a 2025 Generation Thailand group project, covered storefront pages, session authentication, route guarding and role-based permissions; its shipped MongoDB model was later reverse-engineered into an as-built ERD and a normalised 14-table MySQL schema with price snapshots and ten business queries, with six EXPLAIN plans showing index use.\\n\\n" +
    "This analytical habit grew out of more than ten paid client projects since 2023, covering source verification, statistical analysis in SPSS and PSPP, and formatting to university and journal templates. Checking what the evidence can support before submission translates directly into catching requirement gaps before code is written.\\n\\n" +
    "Work is delivered in Thai and English with version control, recorded stakeholder approval and readiness to travel to client sites. The core toolset stays focused on draw.io for process and data diagrams, Postman for API contracts, Figma for wireframes, Git for version control, and Excel alongside SPSS and PSPP for quantitative analysis.",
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
      "A diary that finds an entry by what it means rather than by exact keywords, and answers questions from the entries themselves. The analysis and design set came first, 25 documents covering requirements, architecture, the API contract, quality requirements and the test plan. The system was then built solo on Next.js, Elysia on Node, Supabase with pgvector and Google Gemini.",
    tech: [
      "Next.js",
      "Elysia on Node",
      "TypeScript",
      "Supabase Postgres",
      "pgvector",
      "Google Gemini",
    ],
    highlights: [
      "19 functional requirements and 8 quality requirements with numbers attached, each traced to a test case with no document left outside the matrix",
      "Every call to the external AI provider passes a consent check that the user can revoke in settings. Export and delete-all cover the PDPA obligations",
      "Isolation is enforced in the database by eleven RLS policies bound to auth.uid(), and 13 of 13 checks pass",
      "259 quality checks and 138 browser tests block every deploy, alongside 113 automated tests (89 server, 24 frontend)",
    ],
    links: {
      repo: "https://github.com/Zynin43839/rag-diary",
      caseStudy: "https://oranut-blueprint.vercel.app/",
      app: "https://rag-diary-app.vercel.app",
    },
    caseFile: [
      ["Problem", "Notes scattered across apps; exact-word search fails when the words are forgotten."],
      ["My role", "Requirements, models, API contract, test plan and the build, solo."],
      ["Evidence", "25 documents, 19 delivered FRs, 24 endpoints, 29 test cases, 259 gate checks."],
      ["Limits", "UAT has not run with outside testers; the public demo sends only sample text to the AI provider."],
    ],
  },
  {
    name: "Shared Album: link-based event photo album",
    period: "Nov–Dec 2026",
    description:
      "A link-based photo album designed to support up to 650 guests on Cloudflare Workers. Guests join with one link and an event code, with no account, and shoot or pick photos on their phone; files are resized, stripped of location data and queued on the device until the upload succeeds. Hosts get a searchable album, framed photos, a four-shot strip and an A5 thank-you card. I produced a 25-document BA/SA set and the working app solo; real use was 8 friends sharing 25 photos and 1 video in November 2026, not a 650-guest event.",
    tech: ["Cloudflare Workers", "R2", "Durable Objects", "Google Drive API", "JavaScript"],
    highlights: [
      "18 functional and 12 non-functional requirements, 11 user stories, 9 use cases, 25 test cases and 7 UAT scenarios run on real Android and iOS devices, with a 49-check local gate passing on 21 Dec 2026",
      "Guests join with one link and an event code; browser-side resizing, EXIF removal, HEIC to JPEG conversion and an IndexedDB queue that resumes after a closed tab",
      "Single framed photo, four-photo strip and A5 thank-you card downloads; no ZIP or whole-album download",
      "The Google Drive archive has run and archived files into Google Drive",
    ],
    links: {
      demo: "https://portfolio.keepsakestudio.workers.dev/?e=demo-2027",
      caseStudy: "https://shared-album-case.vercel.app/en/",
      repo: "https://github.com/Zynin43839/shared-album",
    },
    chooser: {
      name: "Shared Album",
      read: "The case study explains what the album does, how it is built on Cloudflare Workers and where its limits are.",
    },
    caseFile: [
      ["Problem", "Guests at one event need to share photos from their phones without installing an app or creating an account."],
      ["My role", "Requirements, data model, API contract, test plan, UAT scenarios and the build, solo."],
      ["Evidence", "25 registered documents, 18 functional and 12 non-functional requirements, 25 test cases, 7 UAT scenarios and a 49-check gate."],
      ["Limits", "Designed to support up to 650 guests, not tested at that scale; real use was 8 friends in November 2026. No guest delete or moderation, no ZIP download."],
    ],
  },
  {
    name: "Thai Election Result OCR",
    period: "Mar 2026",
    description:
      "A Super AI mini-hackathon project that turns a photographed Thai election result sheet into a structured CSV, with the extraction scored against labels checked by hand.",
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
      "A storefront for customisable pet collars, feeders and water dispensers, built with a team at Generation Thailand. My part was the storefront pages, session authentication with JWT in HTTP-only cookies and bcrypt-hashed passwords, route guarding and role-based permissions across user pages and the cart, and the user data schema and navigation flow. After the camp I wrote a BRD and SRS from the shipped code as an individual analysis, covering 7 business requirements, 25 functional requirements, 8 quality requirements, an 8-state order lifecycle and a traceability matrix.",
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
      ["My role", "Storefront pages, session authentication, route guarding and role permissions, and the user data schema and navigation flow."],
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
      "Bangkok open-data analysis: housing, tax and electricity data, 2019–2025",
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
      "Scanned theses, journal papers and official letters are read with OCR, then checked by eye at two different resolutions, with a diff over the lines that disagree and a crop of every number and date.",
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
      "Faculty: Technology",
      "Thesis: Biochemical methane potential of sugarcane leaves and the specific methanogenic activity of unacclimatised and acclimatised anaerobic mixed cultures in cow dung and rumen fluid",
    ],
  },
  {
    degree: "Bachelor of Science (B.Sc.) in Biotechnology",
    school: "Khon Kaen University, Thailand",
    extras: [
      "GPA: 2.94",
      "Graduated: June 2020",
      "Faculty: Technology",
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

