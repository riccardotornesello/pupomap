import Link from "next/link";
import { Suspense } from "react";
import { adminListPupi } from "@/lib/pupi";
import { requireAdmin } from "@/lib/session";
import { imageUrl } from "@/lib/types";
import { logout, togglePublished } from "./actions";

export default function AdminPage(props: PageProps<"/admin">) {
  return (
    <Suspense
      fallback={<p className="heading text-2xl animate-pulse">Caricamento…</p>}
    >
      <AdminDashboard searchParams={props.searchParams} />
    </Suspense>
  );
}

async function AdminDashboard({
  searchParams,
}: {
  searchParams: PageProps<"/admin">["searchParams"];
}) {
  const session = await requireAdmin();
  const [pupi, sp] = await Promise.all([adminListPupi(), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="heading text-4xl">I tuoi pupi</h1>
          <p className="text-muted">
            Ciao {session.user.name}! Qui gestisci i pupi sulla mappa.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/pupi/nuovo" className="btn btn-flame">
            + Nuovo pupo
          </Link>
          <form action={logout}>
            <button className="btn btn-white">Esci</button>
          </form>
        </div>
      </div>

      {sp.saved && (
        <p role="status" className="mt-6 card p-4 bg-sun font-bold">
          ✅ Modifiche salvate e pubblicate.
        </p>
      )}

      {pupi.length === 0 ? (
        <p className="mt-8 card p-6">
          Non ci sono ancora pupi. Inizia aggiungendone uno!
        </p>
      ) : (
        <ul className="mt-8 grid gap-4">
          {pupi.map((p) => (
            <li
              key={p.id}
              className="card p-4 flex flex-wrap items-center gap-4"
            >
              <div className="size-20 shrink-0 rounded-2xl border-[3px] border-ink bg-sun overflow-hidden grid place-items-center text-3xl">
                {p.imageId ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl(p.imageId, "thumb")}
                    alt=""
                    className="size-full object-cover"
                  />
                ) : (
                  "🔥"
                )}
              </div>
              <div className="flex-1 min-w-48">
                <p className="heading text-2xl">{p.name}</p>
                <p className="text-muted text-base">
                  {p.year} · {p.author || "autore non indicato"} ·{" "}
                  {p.address || "indirizzo non indicato"}
                </p>
                <p className="mt-1 text-sm font-bold">
                  {p.published ? (
                    <span className="text-sea">● Pubblicato</span>
                  ) : (
                    <span className="text-muted">○ Bozza (non visibile)</span>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <form action={togglePublished}>
                  <input type="hidden" name="id" value={p.id} />
                  <input
                    type="hidden"
                    name="value"
                    value={String(!p.published)}
                  />
                  <button className="btn btn-white">
                    {p.published ? "Nascondi" : "Pubblica"}
                  </button>
                </form>
                <Link href={`/admin/pupi/${p.id}`} className="btn btn-sun">
                  Modifica
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
