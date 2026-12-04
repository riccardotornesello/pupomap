import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-deep-sea text-white border-t-4 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-2">
        <div>
          <p className="heading text-2xl">PupoMap Gallipoli</p>
          <p className="mt-2 text-white/85 max-w-md">
            Un progetto per raccontare i Pupi di Capodanno di Gallipoli, le
            opere di cartapesta e stoffa che salutano l&apos;anno vecchio
            bruciando a mezzanotte.
          </p>
        </div>
        <nav aria-label="Informazioni legali" className="sm:justify-self-end">
          <ul className="space-y-2 font-bold">
            <li>
              <Link
                className="underline-offset-4 hover:underline"
                href="/privacy"
              >
                Informativa privacy
              </Link>
            </li>
            <li>
              <Link
                className="underline-offset-4 hover:underline"
                href="/cookie"
              >
                Cookie policy
              </Link>
            </li>
            <li>
              <Link
                className="underline-offset-4 hover:underline"
                href="/termini"
              >
                Termini e condizioni
              </Link>
            </li>
            <li>
              <Link
                className="underline-offset-4 hover:underline"
                href="/note-legali"
              >
                Note legali
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-white/75">
          Titolare: {site.owner.name}
          {site.owner.vat ? ` · ${site.owner.vat}` : ""} · Contatti:{" "}
          <a className="underline" href={`mailto:${site.owner.email}`}>
            {site.owner.email}
          </a>
          {" · "}Mappa: dati © contributori OpenStreetMap
        </p>
      </div>
    </footer>
  );
}
