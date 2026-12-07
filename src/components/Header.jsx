import { useState } from "react";
import { Rocket, Menu, X } from "lucide-react";
import { FancyRouterLink } from "./FancyLink";

const LINKS = [
  ["#about", "About"],
  ["#writing", "Work"],
  ["#projects", "Projects"],
  ["#ai", "AI"],
  ["#experience", "Experience"],
  ["#tech", "Tech"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-20 backdrop-blur bg-[rgba(7,11,26,0.65)] border-b border-white/10">
      <div className="container-narrow h-14 flex items-center justify-between">
        <a
          href="#top"
          className="font-semibold tracking-tight flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <Rocket size={18} className="opacity-80" />
          Oranut Suphatamat
        </a>

        <div className="hidden lg:flex gap-6 text-sm">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="hover:underline">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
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
          <FancyRouterLink
            to="/terminal"
            className="btn-outline mt-4 w-full"
            onClick={() => setOpen(false)}
          >
            Warp into Terminal
          </FancyRouterLink>
        </div>
      ) : null}
    </nav>
  );
}
