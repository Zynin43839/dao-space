import { useState } from "react";
import { Rocket, Menu, X } from "lucide-react";
import { FancyLink, FancyRouterLink } from "./FancyLink";

const LINKS = [
  ["#about", "About"],
  ["#skills", "Skills"],
  ["#projects", "Projects"],
  ["#writing", "Writing"],
  ["#experience", "Experience"],
  ["#tech", "Tech"],
  ["#education", "Education"],
  ["#contact", "Contact"],
];

const CV_MAILTO = "mailto:oranut43939@gmail.com?subject=Request%20for%20CV";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  const toggleCompact = () => {
    const next = !document.documentElement.classList.contains("recruiter");
    document.documentElement.classList.toggle("recruiter", next);
    setCompact(next);
  };

  return (
    <nav className="sticky top-0 z-20 backdrop-blur bg-[rgba(7,11,26,0.65)] border-b border-white/10">
      <div className="container-narrow h-14 flex items-center justify-between">
        <a
          href="#top"
          className="font-semibold tracking-tight flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <Rocket size={18} className="opacity-80" />
          Dao • Spacefolio
        </a>

        <div className="hidden lg:flex gap-6 text-sm">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="hover:underline">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            className="btn-outline text-sm"
            aria-pressed={compact}
            onClick={toggleCompact}
          >
            {compact ? "Full view" : "Recruiter view"}
          </button>
          <FancyLink href={CV_MAILTO} className="btn-outline text-sm">
            Request my CV
          </FancyLink>
          <FancyRouterLink to="/terminal" className="btn">
            Warp into Terminal
          </FancyRouterLink>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="lg:hidden container-narrow pb-4">
          <div className="flex flex-col text-sm">
            {LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="py-3 border-b border-white/10"
              >
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="btn-outline mt-4 w-full"
            aria-pressed={compact}
            onClick={() => {
              toggleCompact();
              setOpen(false);
            }}
          >
            {compact ? "Full view" : "Recruiter view"}
          </button>
          <FancyLink href={CV_MAILTO} className="btn mt-2 w-full" onClick={() => setOpen(false)}>
            Request my CV
          </FancyLink>
          <FancyRouterLink
            to="/terminal"
            className="btn-outline mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            Warp into Terminal
          </FancyRouterLink>
        </div>
      ) : null}
    </nav>
  );
}
