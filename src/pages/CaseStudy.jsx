import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Database, ShieldCheck, StickyNote } from "lucide-react";
import { FancyLink, FancyRouterLink } from "../components/FancyLink";

/**
 * A summary, not a second copy of the case study.
 *
 * The long version — origin, walkthrough, measured numbers, the three-minute film and
 * the limits — lives on the project page in the BA/SA portfolio. Keeping two full
 * versions of the same story meant the numbers here drifted from the ones there
 * (this page still listed "22 automated tests" and an API on Bun after both had
 * changed). One page holds the detail; this one holds the judgement and links out.
 */
const PROJECT_PAGE = "https://oranut-blueprint.vercel.app/project/rag-diary";
const LIVE_APP = "https://rag-diary-app.vercel.app";

const numbers = [
  { value: "250", label: "checks green before a deploy" },
  { value: "108", label: "browser tests on production" },
  { value: "13/13", label: "RLS checks, two accounts" },
];

const points = [
  {
    icon: Database,
    title: "Isolation lives in the database",
    body: "Row level security on every table, bound to auth.uid(), so an application bug cannot return another account's row. Verified with two live accounts: 404 on every path.",
  },
  {
    icon: ShieldCheck,
    title: "Text leaves only with consent",
    body: "Embedding, chat, summaries and AI images all sit behind one consent gate, and the entries are painted from mood values on the server instead of being sent out.",
  },
  {
    icon: StickyNote,
    title: "The limits are written down",
    body: "The CSP is still report-only, there is no APM, nothing was measured on a physical phone, and the free AI tier makes some questions slow. All four are stated, not buried.",
  },
];

export default function CaseStudy() {
  return (
    <div className="min-h-screen bg-[#070b1a] text-white">
      <div className="sticky top-0 z-20 backdrop-blur bg-[rgba(7,11,26,0.75)] border-b border-white/10">
        <div className="container-narrow h-14 flex items-center justify-between gap-4">
          <FancyRouterLink to="/" className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <ArrowLeft size={16} /> Dao • Spacefolio
          </FancyRouterLink>
          <div className="flex gap-2">
            <FancyLink className="btn-outline text-sm" href={PROJECT_PAGE} target="_blank" rel="noreferrer">
              Project page
            </FancyLink>
            <FancyLink className="btn text-sm" href={LIVE_APP} target="_blank" rel="noreferrer">
              Live app
            </FancyLink>
          </div>
        </div>
      </div>

      <header className="container-narrow pt-16 pb-10">
        <p className="text-xs tracking-[0.22em] uppercase text-white/50">
          Case study · AI product, solo build
        </p>
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold leading-tight">
          RAG-Diary: a diary you can search by meaning
        </h1>
        <p className="mt-4 max-w-3xl text-white/80">
          A working diary that embeds every entry into a vector, answers questions from the
          retrieved entries only, and paints each day from the mood the writer chose. I built
          the schema, the API, the interface and the deployment, and I am the only author.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          {["Next.js 16", "TypeScript", "Elysia on Node", "Supabase Postgres", "pgvector", "Google Gemini"].map((t) => (
            <span key={t} className="px-2.5 py-1 rounded-md bg-white/10">{t}</span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <FancyLink className="btn" href={PROJECT_PAGE} target="_blank" rel="noreferrer">
            Read the full project page <ArrowUpRight size={16} />
          </FancyLink>
          <FancyLink className="btn-outline" href={LIVE_APP} target="_blank" rel="noreferrer">
            Open the live app
          </FancyLink>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="card !p-4">
            <dt className="text-xs uppercase tracking-wider text-white/50">Role</dt>
            <dd className="mt-1 text-sm">Business analyst, system analyst and developer</dd>
          </div>
          <div className="card !p-4">
            <dt className="text-xs uppercase tracking-wider text-white/50">Timeline</dt>
            <dd className="mt-1 text-sm">October to November 2026</dd>
          </div>
          <div className="card !p-4">
            <dt className="text-xs uppercase tracking-wider text-white/50">Scope</dt>
            <dd className="mt-1 text-sm">Requirements, schema, API, UI, tests, deployment</dd>
          </div>
        </dl>
      </header>

      <div className="container-narrow grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4">
        {numbers.map((n) => (
          <div key={n.label} className="card !p-5">
            <p className="text-2xl md:text-3xl font-bold text-accent">{n.value}</p>
            <p className="mt-1 text-xs text-white/60">{n.label}</p>
          </div>
        ))}
      </div>

      <section className="container-narrow py-14 border-t border-white/10">
        <p className="text-xs tracking-[0.2em] uppercase text-white/50">What I would show a reviewer</p>
        <h2 className="mt-2 mb-6 text-2xl md:text-3xl font-bold">Three things, each with a number behind it</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {points.map(({ icon: Icon, title, body }) => (
            <motion.div
              key={title}
              className="card"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
            >
              <Icon size={20} className="text-accent" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-white/70">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-narrow py-14 border-t border-white/10">
        <div className="card !p-6 md:flex md:items-center md:justify-between md:gap-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">The full case study has moved</h2>
            <p className="mt-2 text-sm text-white/70">
              Origin, a four-step walkthrough with real screenshots, a three-minute film, the
              security table, the architecture and the limits sit on the project page, next to the
              25 analysis documents. One page holds the detail so this one can stay short.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
            <FancyLink className="btn" href={PROJECT_PAGE} target="_blank" rel="noreferrer">
              Project page <ArrowUpRight size={16} />
            </FancyLink>
            <FancyRouterLink to="/#projects" className="btn-outline">
              <ArrowLeft size={16} /> All projects
            </FancyRouterLink>
          </div>
        </div>
      </section>

      <footer className="container-narrow py-10 text-xs text-white/40 border-t border-white/10">
        Written against the deployed system, November 2026. The numbers above come from the
        project page and are updated there.
      </footer>
    </div>
  );
}
