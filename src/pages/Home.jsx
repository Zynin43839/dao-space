import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  FolderOpen,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Header from "../components/Header";
import Section from "../components/Section";
import Starfield from "../components/Starfield";
import { FancyLink } from "../components/FancyLink";
import ProjectChooser from "../components/ProjectChooser";
import { CONTENT, LangContext, STRINGS, useLang } from "../i18n";

const Hero = () => {
  const { c, s } = useLang();

  return (
    <header id="top" className="relative overflow-hidden">
      <Starfield />
      <div className="bg-space-gradient">
        <div className="container-narrow py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid gap-10 md:grid-cols-[1.25fr_0.75fr] items-center"
          >
            <div className="grid gap-6">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-accent">
                {c.profile.role}
              </p>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                {c.profile.name}
              </h1>
              <p className="max-w-2xl text-white/80">{c.profile.greetingContainer}</p>
              <p className="text-sm text-white/60">{s.chips}</p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                <FancyLink className="btn w-full sm:w-auto" href={c.profile.contacts.cv} download>
                  <Download size={16} /> {s.downloadCv}
                </FancyLink>
                <FancyLink className="btn-outline w-full sm:w-auto" href="#work">
                  <FolderOpen size={16} /> {s.caseStudies}
                </FancyLink>
                <FancyLink
                  className="btn-outline w-full sm:w-auto"
                  href={c.profile.contacts.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} /> GitHub
                </FancyLink>
                <FancyLink
                  className="btn-outline w-full sm:w-auto"
                  href={c.profile.contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={16} /> LinkedIn
                </FancyLink>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/70">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} /> {c.profile.location}
                </span>
                <a
                  className="inline-flex items-center gap-2 hover:text-white"
                  href={`mailto:${c.profile.contacts.email}`}
                >
                  <Mail size={16} /> {c.profile.contacts.email}
                </a>
                <a
                  className="inline-flex items-center gap-2 hover:text-white"
                  href={c.profile.contacts.phoneHref}
                >
                  <Phone size={16} /> {c.profile.contacts.phone}
                </a>
              </div>
            </div>

            <motion.div
              className="relative mx-auto w-40 h-40 md:w-64 md:h-64"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <div
                aria-hidden
                className="absolute -inset-4 rounded-full blur-2xl opacity-60"
                style={{
                  background:
                    "radial-gradient(60% 60% at 30% 20%, rgba(124,77,255,.45), transparent 60%), radial-gradient(70% 70% at 80% 30%, rgba(0,229,255,.25), transparent 60%)",
                }}
              />

              <img
                src={c.profile.photo || "/dao.jpg"}
                alt={c.profile.name}
                className="relative z-[1] w-full h-full object-cover rounded-full border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,.45)]"
                loading="eager"
              />
              <div className="absolute inset-0 rounded-full ring-1 ring-white/15 pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

const About = () => {
  const { c, s, lang } = useLang();
  const showThaiSummary = lang === "en" && c.profile.thaiSummary;

  return (
    <Section id="about" title={s.titles.about}>
      <div className="card grid gap-4">
        {c.profile.about.split("\n\n").map((paragraph, i) => (
          <p key={i} className="text-white/85">
            {paragraph}
          </p>
        ))}
        {showThaiSummary ? (
          <>
            <div className="h-px w-full bg-white/10" aria-hidden="true" />
            <p lang="th" className="text-white/85">
              {c.profile.thaiSummary}
            </p>
          </>
        ) : null}
      </div>
    </Section>
  );
};

const iconMap = {
  javascript: `javascript.svg`,
  nodejs: `nodejs.svg`,
  express: `express.svg`,
  react: `react.svg`,
  vite: `vite.svg`,
  tailwindcss: `tailwind-css.svg`,

  mongodb: `mongodb.svg`,
  postgresql: `postgresql.svg`,
  sql: `postgresql.svg`,

  html: `html.svg`,
  css: `css.svg`,

  git: `git.svg`,
  github: `github.svg`,
  postman: `postman.svg`,
  figma: `figma.svg`,
  canva: `canva.svg`,

  swagger: `swagger.svg`,
};

const normalize = (label) =>
  label.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, " ").trim();

function resolveIcons(label) {
  const l = normalize(label);

  if (l.includes("html") && l.includes("css")) return [iconMap.html, iconMap.css];
  if (l.includes("mongodb/mongoose")) return [iconMap.mongodb];
  if (l.includes("rest api")) return [iconMap.swagger];

  const tokens = l
    .split(/[\/,&]/)
    .map((t) => t.trim())
    .filter(Boolean);

  const picks = [];
  for (const t of tokens.length ? tokens : [l]) {
    if (iconMap[t]) picks.push(iconMap[t]);
  }
  if (!picks.length && iconMap[l.replace(/\s+/g, "")]) {
    picks.push(iconMap[l.replace(/\s+/g, "")]);
  }
  return picks;
}

function TechBadge({ label }) {
  const icons = resolveIcons(label);
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-sm">
      {icons.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          title={label}
          loading="lazy"
          draggable="false"
          className="w-5 h-5 object-contain"
        />
      ))}
      {label}
    </span>
  );
}

const Skills = () => {
  const { c, s } = useLang();

  return (
    <Section id="skills" title={s.titles.skills}>
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {c.skills.map((group, i) => (
          <div key={i} className="card">
            <h3 className="font-semibold mb-3">{group.group}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, j) => (
                <TechBadge key={j} label={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Systems = () => {
  const { c, s } = useLang();
  const [chooser, setChooser] = useState(null);

  return (
    <>
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {c.projects.map((p, i) => (
          <motion.article
            key={i}
            className="card"
            whileHover={{
              y: -6,
              scale: 1.01,
              boxShadow: "0 0 0 1px rgba(255,255,255,.08), 0 0 42px rgba(124,77,255,.35)",
            }}
            whileTap={{ scale: 0.995 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 mb-3">
              <h3 className="text-lg md:text-xl font-semibold">{p.name}</h3>
              <span className="text-xs text-white/60">{p.period}</span>
            </div>
            <p className="text-white/80">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t, k) => (
                <span key={k} className="px-2 py-1 rounded-md bg-white/10 text-xs">
                  {t}
                </span>
              ))}
            </div>
            <ul className="list-disc pl-5 mt-4 text-white/85 space-y-2">
              {p.highlights.map((h, k) => (
                <li key={k}>{h}</li>
              ))}
            </ul>

            {p.caseFile ? (
              <details className="case-file mt-4">
                <summary>{s.caseFile}</summary>
                <dl>
                  {p.caseFile.map(([label, text], k) => (
                    <div key={k}>
                      <dt>{label}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-3">
              {p.links.caseStudy && (
                <button type="button" className="btn-outline" onClick={() => setChooser(p)}>
                  {s.caseStudy}
                </button>
              )}
              {p.links.demo && (
                <FancyLink className="btn" href={p.links.demo} target="_blank" rel="noreferrer">
                  {s.demo}
                </FancyLink>
              )}
              {p.links.repo && (
                <FancyLink
                  className="btn-outline"
                  href={p.links.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.repo}
                </FancyLink>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectChooser
        open={Boolean(chooser)}
        onClose={() => setChooser(null)}
        name={chooser?.chooser?.name ?? chooser?.name?.split(": ")[0] ?? ""}
        projectPage={chooser?.links.caseStudy ?? ""}
        appUrl={chooser?.links.app}
        readBlurb={chooser?.chooser?.read}
        appBlurb={chooser?.chooser?.app}
        appLabel={chooser?.chooser?.appLabel}
      />
    </>
  );
};

const ResearchWriting = () => {
  const { c, s } = useLang();

  return (
    <div className="work-list">
      {c.writing.map((w, i) => (
        <div key={i} className="work-row">
          <span className="work-kind">{w.kind}</span>
          <div>
            <h4>{w.title}</h4>
            <p>{w.detail}</p>
          </div>
        </div>
      ))}
      <p className="work-note">{s.workNote}</p>
    </div>
  );
};

const Work = () => {
  const { s } = useLang();

  return (
    <Section id="work" title={s.titles.work}>
      <div id="projects" className="work-group">
        <h3 className="work-heading">{s.titles.systems}</h3>
        <Systems />
      </div>
      <div id="writing" className="work-group">
        <h3 className="work-heading">{s.titles.research}</h3>
        <ResearchWriting />
      </div>
    </Section>
  );
};

const AIInWork = () => {
  const { c, s } = useLang();

  return (
    <Section id="ai" title={s.titles.ai}>
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {c.aiWork.map((a, i) => (
          <div key={i} className="card">
            <span className="text-xs uppercase tracking-wider text-accent">{a.kind}</span>
            <h3 className="font-semibold mt-1">{a.title}</h3>
            <p className="text-white/80 mt-2">{a.detail}</p>
            <p className="text-xs text-white/50 mt-3">{a.evidence}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Experience = () => {
  const { c, s } = useLang();

  return (
    <Section id="experience" title={s.titles.experience}>
      <div className="grid gap-5 md:gap-6">
        {c.experience.map((e, i) => (
          <div key={i} className="card">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                {e.role} • <span className="opacity-80">{e.org}</span>
              </h3>
              <span className="text-xs text-white/60">{e.period}</span>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-white/85">
              {e.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

const TechTrack = () => {
  const { c, s } = useLang();

  return (
    <Section id="tech" title={s.titles.tech}>
      <div className="grid gap-4">
        {c.techTrack.map((t, i) => (
          <div key={i} className="card">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold">{t.name}</h3>
              <span className="text-xs text-white/60">{t.org}</span>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-1 text-white/85">
              {t.items.map((x, j) => (
                <li key={j}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

const Education = () => {
  const { c, s } = useLang();

  return (
    <Section id="education" title={s.titles.education}>
      {c.education.map((ed, i) => (
        <div key={i} className="card">
          <h3 className="font-semibold">{ed.degree}</h3>
          <div className="text-white/80">{ed.school}</div>
          <ul className="list-disc pl-5 mt-3 space-y-1 text-white/85">
            {ed.extras?.map((x, j) => (
              <li key={j}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
};

const Certification = () => {
  const { c, s } = useLang();

  return (
    <Section id="certification" title={s.titles.certification}>
      {c.certification.map((cer, i) => (
        <div key={i} className="card">
          <h3 className="font-semibold">{cer.degree}</h3>
          <div className="text-white/80">{cer.school}</div>
          {cer.extras?.length ? (
            <ul className="list-disc pl-5 mt-3 space-y-1 text-white/85">
              {cer.extras.map((x, j) => (
                <li key={j}>{x}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </Section>
  );
};

const Contact = () => {
  const { c, s } = useLang();

  return (
    <Section id="contact" title={s.titles.contact}>
      <div className="card">
        <p className="text-white/80 mb-4">{s.contactCopy}</p>
        <div className="flex flex-wrap gap-3">
          <FancyLink className="btn" href={`mailto:${c.profile.contacts.email}`}>
            <Mail size={16} /> {c.profile.contacts.email}
          </FancyLink>
          <FancyLink className="btn-outline" href={c.profile.contacts.phoneHref}>
            <Phone size={16} /> {c.profile.contacts.phone}
          </FancyLink>
          <FancyLink className="btn-outline" href={c.profile.contacts.cv} download>
            <Download size={16} /> {s.cvPdf}
          </FancyLink>
          <FancyLink
            className="btn-outline"
            href={c.profile.contacts.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> GitHub
          </FancyLink>
          <FancyLink
            className="btn-outline"
            href={c.profile.contacts.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </FancyLink>
        </div>
      </div>
    </Section>
  );
};

export default function Home({ lang = "en" }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  if (!mounted) return null;

  const c = CONTENT[lang] ?? CONTENT.en;
  const s = STRINGS[lang] ?? STRINGS.en;

  return (
    <LangContext.Provider value={{ lang, c, s }}>
      <div className="min-h-screen relative z-10">
        <Header />
        <Hero />
        <About />
        <TechTrack />
        <Work />
        <AIInWork />
        <Experience />
        <Skills />
        <Education />
        <Certification />
        <Contact />
        <footer className="container-narrow py-10 text-sm text-white/60">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {c.profile.name}
            </span>
            <span className="flex items-center gap-4">
              <a href="/terminal" className="hover:text-white">
                {s.terminal}
              </a>
              <span>{s.built}</span>
            </span>
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  );
}
