import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { and, desc, eq, getTableColumns } from "drizzle-orm";
import { db, schema } from "./db";
import type { PupoPublic } from "./types";

export const PUPI_TAG = "pupi";

const { pupo, image } = schema;

const publicColumns = {
  id: pupo.id,
  slug: pupo.slug,
  name: pupo.name,
  description: pupo.description,
  author: pupo.author,
  address: pupo.address,
  year: pupo.year,
  lat: pupo.lat,
  lng: pupo.lng,
  imageId: pupo.imageId,
  imageWidth: image.width,
  imageHeight: image.height,
};

/** All published pupi. Cached indefinitely, invalidated by the admin panel. */
export async function getPupi(): Promise<PupoPublic[]> {
  "use cache";
  cacheTag(PUPI_TAG);
  cacheLife("max");
  return db
    .select(publicColumns)
    .from(pupo)
    .leftJoin(image, eq(pupo.imageId, image.id))
    .where(eq(pupo.published, true))
    .orderBy(desc(pupo.year), pupo.name);
}

export async function getPupoBySlug(slug: string): Promise<PupoPublic | null> {
  "use cache";
  cacheTag(PUPI_TAG);
  cacheLife("max");
  const rows = await db
    .select(publicColumns)
    .from(pupo)
    .leftJoin(image, eq(pupo.imageId, image.id))
    .where(and(eq(pupo.slug, slug), eq(pupo.published, true)))
    .limit(1);
  return rows[0] ?? null;
}

/* ---- Admin panel: no cache, always fresh data -------------------------- */

export async function adminListPupi() {
  return db
    .select({ ...getTableColumns(pupo) })
    .from(pupo)
    .orderBy(desc(pupo.year), pupo.name);
}

export async function adminGetPupo(id: number) {
  const rows = await db.select().from(pupo).where(eq(pupo.id, id)).limit(1);
  return rows[0] ?? null;
}
