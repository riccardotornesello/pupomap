"use server";

import { and, eq, ne } from "drizzle-orm";
import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { storeUploadedImage } from "@/lib/images";
import { PUPI_TAG } from "@/lib/pupi";
import { requireAdmin } from "@/lib/session";
import { site } from "@/lib/site";
import { slugify } from "@/lib/slug";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
} | null;

const PupoInput = z.object({
  name: z.string().trim().min(2, "Il nome è obbligatorio").max(120),
  description: z.string().trim().max(5000).default(""),
  author: z.string().trim().max(200).default(""),
  address: z.string().trim().max(300).default(""),
  year: z.coerce.number().int().min(1900).max(2200),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  published: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
  removePhoto: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
});

async function uniqueSlug(name: string, year: number, excludeId?: number) {
  const base = slugify(`${name}-${year}`);
  for (let i = 1; ; i++) {
    const candidate = i === 1 ? base : `${base}-${i}`;
    const clash = await db
      .select({ id: schema.pupo.id })
      .from(schema.pupo)
      .where(
        excludeId
          ? and(eq(schema.pupo.slug, candidate), ne(schema.pupo.id, excludeId))
          : eq(schema.pupo.slug, candidate),
      )
      .limit(1);
    if (clash.length === 0) return candidate;
  }
}

export async function savePupo(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const idRaw = formData.get("id");
  const id = idRaw ? Number(idRaw) : undefined;
  const parsed = PupoInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      error: "Controlla i campi evidenziati.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const { removePhoto, ...data } = parsed.data;

  const existing = id
    ? (
        await db
          .select()
          .from(schema.pupo)
          .where(eq(schema.pupo.id, id))
          .limit(1)
      )[0]
    : undefined;
  if (id && !existing) return { error: "Pupo non trovato." };

  let imageId = existing?.imageId ?? null;
  const photo = formData.get("photo");
  try {
    if (photo instanceof File && photo.size > 0)
      imageId = await storeUploadedImage(photo);
    else if (removePhoto) imageId = null;
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Immagine non valida." };
  }
  const oldImageId =
    existing?.imageId && existing.imageId !== imageId ? existing.imageId : null;

  const slug =
    existing && existing.name === data.name && existing.year === data.year
      ? existing.slug
      : await uniqueSlug(data.name, data.year, id);

  if (existing) {
    await db
      .update(schema.pupo)
      .set({ ...data, slug, imageId, updatedAt: new Date() })
      .where(eq(schema.pupo.id, existing.id));
  } else {
    await db.insert(schema.pupo).values({ ...data, slug, imageId });
  }
  if (oldImageId)
    await db.delete(schema.image).where(eq(schema.image.id, oldImageId));

  updateTag(PUPI_TAG);
  redirect("/admin?saved=1");
}

export async function deletePupo(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const [row] = await db
    .delete(schema.pupo)
    .where(eq(schema.pupo.id, id))
    .returning();
  if (row?.imageId)
    await db.delete(schema.image).where(eq(schema.image.id, row.imageId));
  updateTag(PUPI_TAG);
  redirect("/admin");
}

export async function togglePublished(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const value = formData.get("value") === "true";
  await db
    .update(schema.pupo)
    .set({ published: value, updatedAt: new Date() })
    .where(eq(schema.pupo.id, id));
  updateTag(PUPI_TAG);
}

export async function logout() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/admin/login");
}

/** Looks up the coordinates of an address with Nominatim (OpenStreetMap). */
export async function geocode(
  query: string,
): Promise<{ lat: number; lng: number; label: string } | { error: string }> {
  await requireAdmin();
  const q = query.trim();
  if (q.length < 3) return { error: "Scrivi un indirizzo più completo." };
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", /gallipoli/i.test(q) ? q : `${q}, Gallipoli`);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "1");
  url.searchParams.set("countrycodes", "it");
  url.searchParams.set("accept-language", "it");
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": `PupoMap/1.0 (+${site.url})` },
      cache: "no-store",
    });
    if (!res.ok)
      return { error: "Servizio di ricerca non disponibile, riprova." };
    const [hit] = (await res.json()) as {
      lat: string;
      lon: string;
      display_name: string;
    }[];
    if (!hit)
      return {
        error: "Indirizzo non trovato. Prova a spostare il segnaposto a mano.",
      };
    return {
      lat: Number(hit.lat),
      lng: Number(hit.lon),
      label: hit.display_name,
    };
  } catch {
    return { error: "Servizio di ricerca non raggiungibile." };
  }
}
