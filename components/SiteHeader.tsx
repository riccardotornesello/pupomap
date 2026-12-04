import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="bg-flame text-white border-b-4 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label="PupoMap, torna alla home"
        >
          <span
            aria-hidden
            className="grid place-items-center size-12 rounded-full bg-sun border-[3px] border-ink text-2xl shadow-[3px_3px_0_var(--ink)] group-hover:rotate-12 transition-transform"
          >
            🎆
          </span>
          <span className="heading text-2xl sm:text-3xl drop-shadow-[2px_2px_0_var(--ink)]">
            PupoMap <span className="text-sun">Gallipoli</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-base font-bold">
          <Link
            href="/#mappa"
            className="px-3 py-2 rounded-xl hover:bg-white/15"
          >
            Mappa
          </Link>
          <Link
            href="/#elenco"
            className="px-3 py-2 rounded-xl hover:bg-white/15"
          >
            Tutti i pupi
          </Link>
        </nav>
      </div>
    </header>
  );
}
