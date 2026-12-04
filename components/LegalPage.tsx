import { site } from "@/lib/site";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <article className="card p-6 sm:p-10 legal-prose">
        <h1 className="heading text-4xl sm:text-5xl text-flame">{title}</h1>
        <p className="mt-2 text-muted">
          Ultimo aggiornamento: {site.legalUpdated}
        </p>
        {children}
      </article>
    </div>
  );
}
