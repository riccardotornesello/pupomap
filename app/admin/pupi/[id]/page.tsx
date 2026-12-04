import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PupoForm } from "@/components/admin/PupoForm";
import { adminGetPupo } from "@/lib/pupi";
import { requireAdmin } from "@/lib/session";
import { deletePupo } from "../../actions";
import { DeleteButton } from "@/components/admin/DeleteButton";

export default function EditPupoPage(props: PageProps<"/admin/pupi/[id]">) {
  return (
    <Suspense
      fallback={<p className="heading text-2xl animate-pulse">Caricamento…</p>}
    >
      <EditPupo params={props.params} />
    </Suspense>
  );
}

async function EditPupo({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const pupo = /^\d+$/.test(id) ? await adminGetPupo(Number(id)) : null;
  if (!pupo) notFound();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading text-4xl">Modifica: {pupo.name}</h1>
        <form action={deletePupo}>
          <input type="hidden" name="id" value={pupo.id} />
          <DeleteButton name={pupo.name} />
        </form>
      </div>
      <PupoForm pupo={pupo} />
    </>
  );
}
