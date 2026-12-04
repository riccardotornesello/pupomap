import { Suspense } from "react";
import { connection } from "next/server";
import { PupoCard } from "@/components/PupoCard";
import { PupoMap } from "@/components/PupoMap";
import { skipBuildData } from "@/lib/build";
import { getPupi } from "@/lib/pupi";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        <p className="inline-block -rotate-2 bg-sun border-[3px] border-ink rounded-xl px-3 py-1 font-extrabold shadow-[3px_3px_0_var(--ink)]">
          31 dicembre · mezzanotte · 🔥
        </p>
        <h1 className="heading mt-4 text-5xl sm:text-6xl max-w-3xl">
          I <span className="text-flame">Pupi di Capodanno</span> di{" "}
          <span className="text-sea">Gallipoli</span>
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-muted">
          Ogni anno, nei rioni della città, nascono grandi fantocci di
          cartapesta e stracci che raccontano l&apos;anno appena trascorso. A
          mezzanotte vengono bruciati per salutare il vecchio e accogliere il
          nuovo. Qui li trovi tutti, sulla mappa.
        </p>
      </section>

      <Suspense fallback={<SectionFallback />}>
        <PupiSection />
      </Suspense>
    </>
  );
}

async function PupiSection() {
  if (skipBuildData()) await connection();
  const pupi = await getPupi();

  return (
    <>
      <section
        id="mappa"
        aria-labelledby="map-title"
        className="mx-auto max-w-6xl px-4 scroll-mt-4"
      >
        <h2 id="map-title" className="sr-only">
          Mappa dei pupi
        </h2>
        <PupoMap pupi={pupi} />
        <p className="mt-3 text-base text-muted">
          Tocca un cerchio sulla mappa per vedere il pupo.{" "}
          {pupi.length > 0 && `In tutto: ${pupi.length}.`}
        </p>
      </section>

      <section
        id="elenco"
        aria-labelledby="list-title"
        className="mx-auto max-w-6xl px-4 mt-14 scroll-mt-4"
      >
        <h2 id="list-title" className="heading text-4xl">
          Tutti i <span className="text-berry">pupi</span>
        </h2>
        {pupi.length === 0 ? (
          <p className="mt-6 card p-6 text-lg">
            I pupi di quest&apos;anno sono ancora in costruzione… torna a
            trovarci presto! 🛠️
          </p>
        ) : (
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {pupi.map((p, i) => (
              <li key={p.id} className="flex">
                <PupoCard pupo={p} index={i} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function SectionFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="h-[70vh] min-h-[420px] rounded-[1.5rem] border-[3px] border-ink bg-foam grid place-items-center">
        <p className="heading text-2xl text-deep-sea animate-pulse">
          Carico i pupi…
        </p>
      </div>
    </div>
  );
}
