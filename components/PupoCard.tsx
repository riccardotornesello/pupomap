import Link from "next/link";
import { imageUrl, type PupoPublic } from "@/lib/types";
import { ShowOnMapButton } from "./ShowOnMapButton";

const tilts = ["-rotate-1", "rotate-1", "-rotate-[0.5deg]", "rotate-[0.75deg]"];
const bgs = ["bg-sun", "bg-berry", "bg-sea", "bg-flame"];

export function PupoCard({ pupo, index }: { pupo: PupoPublic; index: number }) {
  return (
    <article
      className={`card overflow-hidden flex flex-col ${tilts[index % tilts.length]} hover:rotate-0 transition-transform`}
    >
      <div
        className={`aspect-[4/3] border-b-[3px] border-ink ${bgs[index % bgs.length]} grid place-items-center`}
      >
        {pupo.imageId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl(pupo.imageId)}
            alt={`Foto del pupo ${pupo.name}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-6xl" aria-hidden>
            🔥
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="heading text-2xl">
          <Link href={`/pupi/${pupo.slug}`} className="hover:text-flame">
            {pupo.name}
          </Link>
        </h3>
        {pupo.author && (
          <p>
            <span className="font-extrabold">Autore:</span> {pupo.author}
          </p>
        )}
        {pupo.address && (
          <p>
            <span className="font-extrabold">Dove:</span> {pupo.address}
          </p>
        )}
        <div className="mt-auto pt-3 flex flex-wrap gap-2">
          <Link href={`/pupi/${pupo.slug}`} className="btn btn-sun">
            Leggi la storia
          </Link>
          <ShowOnMapButton id={pupo.id} name={pupo.name} />
        </div>
      </div>
    </article>
  );
}
