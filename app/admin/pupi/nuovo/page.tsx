import { Suspense } from "react";
import { PupoForm } from "@/components/admin/PupoForm";
import { requireAdmin } from "@/lib/session";

export default function NewPupoPage() {
  return (
    <Suspense
      fallback={<p className="heading text-2xl animate-pulse">Caricamento…</p>}
    >
      <NewPupo />
    </Suspense>
  );
}

async function NewPupo() {
  await requireAdmin();
  return (
    <>
      <h1 className="heading text-4xl">Nuovo pupo</h1>
      <PupoForm />
    </>
  );
}
