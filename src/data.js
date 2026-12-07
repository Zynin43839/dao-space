export const profile = {
  name: "Oranut Suphatamat",
  nickname: "Dao",
  location: "Bangkok, Thailand",
  photo: "dao.png",
  greetingContainer:
    "Research into documents that hold up. Documents into systems that run. RAG-Diary has 25 documents behind it, and every requirement traces to a test case.",
  about:
    "I am a research assistant and writer with a master's in biotechnology. Since 2023 I have worked on theses, journal articles and research reports for students, researchers and clinicians, along with the statistics, translation and formatting those documents need. From 2024 to 2025 I also coordinated a small team producing learning and technical documents.\n\n" +
    "The skills come from that work. Checking sources and reading a paper properly came from literature reviews; shaping an argument from journal articles; running and reporting statistics from thesis data analysis; citations and layout from university and journal templates; and keeping unpublished work private from handling other people's documents. Coordination added the delivery side. I planned a document from outline to sign-off, kept one version-controlled source of truth, and acted as the link between the writers and the people who approve the work. That is the same path a business analyst and system analyst work on, from what someone needs to a document a team can build, test and sign off from.\n\n" +
    "I also trained as a developer at Generation Thailand's software developer bootcamp, the depa Digital Intelligence Bootcamp on Google Cloud, Big Data and GenAI, and the Super AI mini-hackathons, so I can read the system a specification describes and build the tools a document project needs. I am looking for a business analyst or system analyst role.",
  contacts: {
    email: "oranut43939@gmail.com",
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
      "Statistics (SPSS, Python)",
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
      "This storefront sells customisable pet collars, feeders and water dispensers. I built it with a team at Generation Thailand, where I designed the user data schema and built session authentication, route guarding and role-based permissions.",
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
    role: "Research Assistant & Writer (Freelance)",
    org: "Remote",
    period: "Jun 2023 – Present",
    bullets: [
      "Worked on theses, journal articles and research reports for students, researchers and clinicians.",
      "Checked sources, shaped the argument, ran and reported statistics, and managed citations in EndNote.",
      "Formatted final files to university and journal templates, including the CMU thesis and JCCT.",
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
    extras: ["Score: 570 / 990", "Assessed: intermediate English proficiency"],
  },
];
