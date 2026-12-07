import { useEffect, useRef } from "react";
import { ArrowUpRight, BookOpen, PlayCircle, X } from "lucide-react";
import { useLang } from "../i18n";

/**
 * The choice behind "Case Study".
 *
 * A card cannot hold two destinations, and the two are genuinely different: one is the
 * reading, the other is the product. The reading comes first on purpose: a visitor who
 * opens the app alone learns nothing about why it exists, how it is built or what it
 * cannot do, and the demo credentials live on that page.
 */
export default function ProjectChooser({
  open,
  onClose,
  name,
  projectPage,
  appUrl,
  readBlurb,
  appBlurb,
  appLabel,
}) {
  const { s } = useLang();
  const t = s.chooser;
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="project-chooser"
      aria-labelledby="chooser-title"
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="card !p-0 overflow-hidden">
        <div className="flex items-start justify-between gap-4 p-6 pb-0">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-white/50">{name}</p>
            <h2 id="chooser-title" className="mt-1 text-xl md:text-2xl font-bold">
              {t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <p className="px-6 pt-2 text-sm text-white/70">
          {appUrl ? t.introBoth : t.introOne}
        </p>

        <div className="grid gap-3 p-6 sm:grid-cols-2">
          <a
            href={projectPage || undefined}
            target="_blank"
            rel="noreferrer"
            className="group rounded-xl border border-accent/50 bg-white/5 p-4 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              {t.recommended}
            </span>
            <span className="mt-3 flex items-center gap-2 font-semibold">
              <BookOpen size={18} className="text-accent" aria-hidden="true" />
              {t.read}
            </span>
            <span className="mt-2 block text-sm text-white/70">
              {readBlurb || t.readBlurb}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
              {t.openPage} <ArrowUpRight size={16} />
            </span>
          </a>

          {appUrl && (
            <a
              href={appUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-white/15 bg-white/5 p-4 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/70">
                {t.straight}
              </span>
              <span className="mt-3 flex items-center gap-2 font-semibold">
                <PlayCircle size={18} className="text-accent" aria-hidden="true" />
                {t.openApp}
              </span>
              <span className="mt-2 block text-sm text-white/70">
                {appBlurb || t.appBlurb}
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white/80">
                {t.open} {appLabel || "rag-diary-app"} <ArrowUpRight size={16} />
              </span>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
