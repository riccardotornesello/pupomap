import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { skipBuildData } from "@/lib/build";
import { getPupi, getPupoBySlug } from "@/lib/pupi";
import { imageUrl } from "@/lib/types";

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  // Cache Components requires at least one param: when there are no pupi
  // (or no database at build time) we use a placeholder that returns 404.
  if (skipBuildData()) return [{ slug: PLACEHOLDER }];
  const pupi = await getPupi();
  return pupi.length
    ? pupi.map((p) => ({ slug: p.slug }))
    : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata(
  props: PageProps<"/pupi/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  if (skipBuildData() || slug === PLACEHOLDER) return {};
  const pupo = await getPupoBySlug(slug);
  if (!pupo) return { title: "Pupo non trovato" };
  const description =
    pupo.description.slice(0, 160) || `Il pupo ${pupo.name} di ${pupo.author}`;
  return {
    title: pupo.name,
    description,
    alternates: { canonical: `/pupi/${pupo.slug}` },
    openGraph: {
      title: pupo.name,
      description,
      images: pupo.imageId ? [{ url: imageUrl(pupo.imageId) }] : undefined,
    },
  };
}

export default function PupoPage(props: PageProps<"/pupi/[slug]">) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/#mappa" className="btn btn-white">
        ← Torna alla mappa
      </Link>
      <Suspense
        fallback={
          <p className="mt-10 heading text-2xl animate-pulse">
            Carico il pupo…
          </p>
        }
      >
        <PupoDetails params={props.params} />
      </Suspense>
    </div>
  );
}

async function PupoDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  if (skipBuildData()) await connection();
  const pupo = await getPupoBySlug(slug);
  if (!pupo) notFound();

  const osm = `https://www.openstreetmap.org/?mlat=${pupo.lat}&mlon=${pupo.lng}#map=18/${pupo.lat}/${pupo.lng}`;

  return (
    <article className="mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr] items-start">
      <div className="card overflow-hidden -rotate-1 bg-sun">
        {pupo.imageId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl(pupo.imageId)}
            alt={`Foto del pupo ${pupo.name}`}
            width={pupo.imageWidth ?? undefined}
            height={pupo.imageHeight ?? undefined}
            className="w-full h-auto"
          />
        ) : (
          <div
            className="aspect-square grid place-items-center text-8xl"
            aria-hidden
          >
            🔥
          </div>
        )}
      </div>
      <div>
        <p className="inline-block bg-sea text-white border-[3px] border-ink rounded-xl px-3 py-1 font-extrabold rotate-1">
          Capodanno {pupo.year}
        </p>
        <h1 className="heading mt-3 text-5xl text-flame">{pupo.name}</h1>
        <dl className="mt-5 card p-5 space-y-3 text-lg">
          {pupo.author && (
            <div>
              <dt className="font-extrabold text-deep-sea">Autore</dt>
              <dd>{pupo.author}</dd>
            </div>
          )}
          {pupo.address && (
            <div>
              <dt className="font-extrabold text-deep-sea">Dove si trova</dt>
              <dd>{pupo.address}</dd>
            </div>
          )}
        </dl>
        {pupo.description && (
          <div className="mt-6 text-lg leading-relaxed whitespace-pre-line">
            {pupo.description}
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className="btn btn-flame"
            href={`https://www.openstreetmap.org/directions?to=${pupo.lat}%2C${pupo.lng}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Come arrivare
          </a>
          <a
            className="btn btn-white"
            href={osm}
            target="_blank"
            rel="noopener noreferrer"
          >
            Apri su OpenStreetMap
          </a>
        </div>
      </div>
    </article>
  );
}
