import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-7xl" aria-hidden>
        🔥
      </p>
      <h1 className="heading mt-4 text-4xl">
        Questo pupo è già andato in fumo!
      </h1>
      <p className="mt-3 text-lg text-muted">
        La pagina che cerchi non esiste o è stata rimossa.
      </p>
      <Link href="/" className="btn btn-sun mt-6">
        Torna alla mappa
      </Link>
    </div>
  );
}
