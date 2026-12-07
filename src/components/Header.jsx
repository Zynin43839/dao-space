import { useState } from "react";
import { Download, Rocket, Menu, X } from "lucide-react";
import { FancyLink } from "./FancyLink";
import { useLang } from "../i18n";

export default function Header() {
  const { c, s } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    ["#about", s.nav.about],
    ["#work", s.nav.work],
    ["#ai", s.nav.ai],
    ["#experience", s.nav.experience],
    ["#tech", s.nav.tech],
    ["#contact", s.nav.contact],
  ];

  return (
    <nav className="sticky top-0 z-20 backdrop-blur bg-[rgba(7,11,26,0.65)] border-b border-white/10">
      <div className="container-narrow h-14 flex items-center justify-between">
        <a
          href="#top"
          className="font-semibold tracking-tight flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <Rocket size={18} className="opacity-80" />
          {c.profile.name}
        </a>

        <div className="hidden lg:flex gap-6 text-sm">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:underline">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={s.langHref}
            className="text-sm text-white/70 hover:text-white"
            hrefLang={s.langHref === "/th" ? "th" : "en"}
          >
            {s.langSwitch}
          </a>
          <FancyLink
            className="btn"
            href={c.profile.contacts.cv}
            download
            aria-label={s.downloadCv}
          >
            <Download size={16} /> CV
          </FancyLink>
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
            {links.map(([href, label]) => (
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
          <a
            href={s.langHref}
            className="py-3 text-sm text-white/70"
            onClick={() => setOpen(false)}
          >
            {s.langSwitch}
          </a>
          <FancyLink
            className="btn-outline mt-2 w-full"
            href={c.profile.contacts.cv}
            download
            onClick={() => setOpen(false)}
          >
            <Download size={16} /> {s.downloadCv}
          </FancyLink>
        </div>
      ) : null}
    </nav>
  );
}
