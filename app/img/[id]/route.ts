import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Le immagini hanno id immutabili (ogni nuovo caricamento crea un nuovo id),
// quindi possono essere messe in cache dal CDN e dal browser per sempre.
export async function GET(request: Request, ctx: RouteContext<"/img/[id]">) {
  const { id } = await ctx.params;
  if (!UUID.test(id)) return new Response("Not found", { status: 404 });

  const thumb = new URL(request.url).searchParams.get("v") === "thumb";
  const rows = await db
    .select({
      mimeType: schema.image.mimeType,
      data: thumb ? schema.image.thumb : schema.image.data,
    })
    .from(schema.image)
    .where(eq(schema.image.id, id))
    .limit(1);

  const img = rows[0];
  if (!img) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(img.data), {
    headers: {
      "Content-Type": img.mimeType,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
