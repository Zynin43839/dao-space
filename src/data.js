export const profile = {
  name: "Oranut Suphantamat (Dao)",
  nickname: "Dao",
  role: "Business Analyst / System Analyst",
  location: "Bangkok, Thailand",
  photo: "dao.png",
  greetingContainer:
    "I help teams move from an unclear need to requirements they can build and test against. The projects below show that work in practice, from RAG-Diary's 25-document analysis set to a relational data design reverse-engineered from a live MongoDB store.",
  about:
    "Freelance Research and Statistical Consultant and Project Coordinator since 2023, not a formal Business Analyst or System Analyst by title. Paid work covers client requirements, proposals with workplans and budgets, intake and screening forms, university and government coordination, statistical analysis in SPSS and PSPP, citation audits against original sources, and formatting to university and journal templates. My business and systems analysis work is shown in the portfolio projects on this page: a 25-document RAG-Diary analysis set (19 delivered functional requirements, 24 API endpoints and 29 test cases) and a 14-table MySQL design reverse-engineered from the live HugPaw MongoDB model. I work in Thai and English with draw.io, Postman, Figma, Git, Excel, SPSS and PSPP.",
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
  { group: "Programming languages", items: ["JavaScript", "TypeScript", "SQL (MySQL 8)", "HTML & CSS"] },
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
      "A personal diary that finds an entry by what it means rather than by exact keywords, and answers questions from the entries themselves. The user controls whether diary text may be sent to an external AI provider, and the public demo uses sample entries only. Analysis and design came first: a 25-document set covering requirements, process flows, architecture, the API contract, quality requirements and the test plan. The system was then built solo on Next.js, Elysia, Supabase PostgreSQL with pgvector and Google Gemini, with AI assistance under my direction; I chose the stack and key decisions, then reviewed and edited every output.",
    tech: [
      "Next.js",
      "Elysia",
      "TypeScript",
      "Supabase Postgres",
      "pgvector",
      "Google Gemini",
    ],
    highlights: [
      "19 delivered functional requirements out of 20 identifiers, plus 8 measurable non-functional requirements; admin-read features were deferred to v2.0 because they need consent and audit design",
      "24 API endpoints documented in a contract, traced in a 27-row matrix to requirements, design decisions and tests, with 16 change requests recorded",
      "Three swimlane Business Process Flows across the web app, API, database and external AI provider, six UI wireframes and a working web prototype for browser testing",
      "Privacy by design: httpOnly cookie sessions through a same-origin proxy, eleven PostgreSQL row-level security policies bound to auth.uid(), an explicit consent gate before outbound AI calls, and export plus delete-all for PDPA rights",
      "Semantic search threshold tuned from 0.7 to 0.6 after testing, and local deterministic mood rendering from mood values and a seed so private text is not sent out to paint images",
      "29 test cases and an eight-scenario UAT plan; UAT was only partially tested on Android and is not complete, while 113 unit/contract tests and 138 browser tests are recorded",
      "Production readiness work directed and verified: nine database migrations applied after an out-of-sync schema, a missing rate-limit function added, and the token-refresh flow fixed so an expired session recovers from 401 to 200",
    ],
    links: {
      repo: "https://github.com/Zynin43839/rag-diary",
      caseStudy: "https://oranut-blueprint.vercel.app/",
      app: "https://rag-diary-app.vercel.app",
    },
    caseFile: [
      ["Problem", "Notes scattered across apps; exact-word search fails when the words are forgotten, and private diary text should not be sent to an AI provider without explicit consent."],
      ["My role", "Solo product owner and analyst: requirements, process flows, API contract, privacy architecture, test plan and the build, with AI assistance under my direction. I reviewed and edited every output."],
      ["Evidence", "25 registered documents, 20 functional requirement IDs with 19 delivered, 8 non-functional requirements, 24 endpoints, a 27-row traceability matrix, 29 test cases, 113 unit/contract tests and 138 browser tests recorded, and a verified 401-to-200 token-refresh recovery."],
      ["Limits", "UAT was only partially tested on Android and is not complete; the public demo sends only sample text to the AI provider. The code and documents are not claimed as entirely hand-written by me."],
    ],
  },
  {
    name: "Shared Album: link-based event photo album",
    period: "Nov–Dec 2026",
    description:
      "A link-based photo album for one event, designed to support up to 650 guests on Cloudflare Workers. Guests join with one link and an event code, with no account and nothing to install, then shoot or pick photos on their phone. The browser resizes each file, strips EXIF and GPS location data, converts HEIC to JPEG where needed and queues the upload on the device until it succeeds. Hosts get a searchable album, framed photos, a four-photo strip and an A5 thank-you card. I produced the 25-document BA/SA set and the working app solo, with AI assistance under my direction. Real use was 8 friends sharing 25 photos and 1 video in November 2026, not a 650-guest event.",
    tech: ["Cloudflare Workers", "R2", "Durable Objects", "Google Drive API", "JavaScript"],
    highlights: [
      "18 functional and 12 non-functional requirements, 11 user stories, 9 use cases and 25 test cases, with swimlane flows for guest joining, browser preparation, upload queuing, host review and archiving",
      "Architecture selected for free-tier limits: Workers, key-addressed R2 storage and Durable Objects, sized against a modelled 650-guest design target rather than a claimed headcount",
      "Browser-side HEIC-to-JPEG conversion, EXIF/GPS stripping, thumbnails and video posters, plus an IndexedDB queue that resumes after a closed tab and create-only storage keys with retry",
      "Host tools include paged album search by guest name, a frame picker, single framed-photo downloads, a four-photo strip and A5 thank-you cards",
      "Seven UAT scenarios run on real Android and iOS devices; an iPhone thank-you card text shift was found and fixed, and a 49-check automated gate passed on 21 Dec 2026",
      "10 architecture decision records and 11 change requests keep scope and quality decisions traceable",
      "Google Drive archive measured in a real push of 507 objects in 14.8 minutes",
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
      ["Problem", "Guests at one event need to share photos from their phones on unreliable venue networks, without installing an app or creating an account, and without leaking GPS location in photo metadata."],
      ["My role", "Solo product owner: requirements, process flows, data model, API contract, test plan, real-device UAT and the build, with AI assistance under my direction."],
      ["Evidence", "25 registered documents, 18 functional and 12 non-functional requirements, 25 test cases, 7 UAT scenarios on real Android and iOS devices, a 49-check gate passed on 21 Dec 2026, and a measured Drive archive push of 507 objects in 14.8 minutes."],
      ["Limits", "650 guests is a modelled design target, not a load-tested event; real use was 8 friends sharing 25 photos and 1 video in November 2026. No signed UAT sheets are stored. Guest delete, moderation and ZIP download screens were not implemented."],
    ],
  },
  {
    name: "Thai Election Result OCR",
    period: "Mar 2026",
    description:
      "A solo Super AI mini-hackathon pipeline that turns a photographed Thai election result sheet into a structured CSV. Page images go to a vision model for {party, votes} extraction; the pipeline around the model handles Thai-to-Arabic digit conversion, party-name normalisation, fuzzy matching to the official template, noise flagging and a scoring harness against hand-verified labels. The main extraction script uses OpenAI gpt-4o-mini; the re-run script that produced the final file can use Gemini 3.8 Flash when a Gemini key is configured and otherwise falls back to gpt-4o-mini.",
    tech: ["Python", "Vision model", "Pandas"],
    highlights: [
      "197 of 197 rows exact (100%) across five hand-verified documents, reading 436,469 votes with zero total error and MAE 0.0 in the final evaluation",
      "Row-order bug found and fixed: matching votes by row number scored 1 of 18 rows (5.6%) on one document and 6 of 197 overall, because model output order can shift; matching by normalised party name fixed that document to 18 of 18",
      "After also re-reading failing documents with a stricter prompt, the final file reached 197 of 197 exact rows on the labelled set",
      "Party names are fuzzy-matched to a master list at score 80 or above, with unmatched rows written to a needs-review list instead of being dropped",
      "Implausible vote counts are flagged and kept for human review rather than overwritten: values over 100,000 or with four or more repeated digits are marked suspicious, while round numbers are deliberately not flagged",
      "Extraction retries up to five times with a cooldown on rate limits and resumes from completed documents instead of starting again",
    ],
    links: {
      repo: "https://github.com/Zynin43839/SuperAI_MiniHackatron2",
    },
    caseFile: [
      ["Problem", "Photographed result sheets are folded and blurry; one shifted row assigns every later vote to the wrong party, so position-based matching is unsafe."],
      ["My role", "Solo pipeline owner: extraction prompts, resume/retry logic, name and digit normalisation, fuzzy party matching, noise flagging, template merge by party name, re-read of failing documents and the evaluation harness."],
      ["Evidence", "Final file scores 197/197 exact rows (100%) on five hand-verified documents, 436,469 of 436,469 votes with 0.00% total error. The row-order baseline scored 6/197 overall and 1/18 (5.6%) on the shifted document before the party-name fix."],
      ["Limits", "The 100% claim covers only 197 labelled rows in 5 of 298 documents; accuracy on the unlabelled remainder is unmeasured. The vision model can hallucinate numbers on blurry scans, a document-level total check is not implemented, and the images and labels are public hackathon data, not my original work. No placement or prize is claimed."],
    ],
  },
  {
    name: "HugPaw: pet supply e-commerce",
    period: "Aug 2025",
    description:
      "A storefront for customisable pet collars, feeders and water dispensers, built with a team at Generation Thailand. My part was the storefront pages, session authentication with JWT in HTTP-only cookies, bcrypt-hashed passwords, ProtectedRoute and AdminRoute components with route protection on /user and /cart/checkout, backend requireAuth and requireAdmin middleware, the user data schema and navigation flow, and coordinating the group with instructors, mentors and other teams. After the camp I wrote my own BRD and SRS from the shipped code as an individual analysis, covering 7 business requirements, 25 functional requirements, 8 quality requirements, an 8-state order lifecycle and a traceability matrix. That after-camp pack was not used by the team during the camp.",
    tech: ["React", "Node.js/Express", "MongoDB", "MySQL 8 design", "Tailwind CSS"],
    highlights: [
      "Reverse-engineered the shipped three-collection MongoDB model into an as-built ERD, then designed a normalised 14-table MySQL schema separating addresses, cart items, attributes, favourites, order items, payments, shipments and integration events for relational integrity",
      "Ten business SQL queries on MySQL 8 (customers, products, carts, revenue growth, payments and inventory), four integrity checks returning zero violations, and six EXPLAIN plans including an unindexed phone-search negative control",
      "Price-snapshot proof inside a transaction: changing the catalogue price from 2,490 to 9,999 baht left the order line at 2,490 before rollback, so historical order value does not rewrite itself",
      "OpenAPI contract and integration design with the Order API as sole writer of order status, idempotency keys, HMAC-SHA256 webhook verification, deduplication, retry and reconciliation, plus a failure matrix; selected Stripe sandbox flows were tested (idempotency passed; webhook and out-of-order events not tested)",
      "Code audit documented six defects with impact and fixes, including password-reset routes calling unimported modules (500 errors) and admin, cart and favourite routes that were not mounted or were commented out",
      "Delivered as-built and target ERDs, data-model mappings, SQL run logs and a forward-engineered model that generates DDL, TypeScript types and an ERD from one YAML source",
      "Session security implemented during the bootcamp: JWT in httpOnly cookies, bcrypt hashing in a model hook, SHA-256 password-reset tokens with a 15-minute expiry, and server-side role checks mirrored by client route guards",
    ],
    links: {
      demo: "https://hug-paw-ecommerce.vercel.app/",
      repo: "https://github.com/Izenberk/HugPaw-Ecommerce-Frontend",
    },
    caseFile: [
      ["Problem", "A storefront needs accounts, roles and a cart without leaking one user's data to another, and the shipped MongoDB model embeds order data that makes cross-order business questions hard to answer."],
      ["My role", "Bootcamp part: storefront pages, JWT session authentication, ProtectedRoute/AdminRoute components, route protection on /user and /cart/checkout, backend role middleware, user schema and navigation, plus group coordination. After-camp part: my own BRD/SRS, ERD, MySQL schema, SQL evidence, API contract, integration design and defect audit."],
      ["Evidence", "Deployed team demo and shared repository; after-camp SQL run on MySQL 8 with 10 business queries, 4 integrity checks at zero violations, 6 EXPLAIN plans and the rolled-back price-snapshot proof."],
      ["Limits", "A group project: catalogue, customisation, cart and most admin pages were mainly teammates' work, and the /cart page guard and final /admin subtree wiring are not mine. The after-camp pack was not used by the team, runs on synthetic seed data, and the payment integration is a design with partial sandbox tests, not a built integration. The team produced no written requirements documents."],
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

