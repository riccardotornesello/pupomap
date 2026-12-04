import "server-only";
import sharp from "sharp";
import { db, schema } from "./db";

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const ALLOWED = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/heic",
  "image/heif",
]);

/**
 * Processes an uploaded image: strips EXIF metadata (GPS location, phone
 * model... which also matters for privacy), fixes the orientation, resizes
 * it and stores it as WebP together with a thumbnail.
 */
export async function storeUploadedImage(file: File): Promise<string> {
  if (!ALLOWED.has(file.type))
    throw new Error("Formato immagine non supportato.");
  if (file.size > MAX_UPLOAD_BYTES)
    throw new Error("Immagine troppo grande (max 4 MB).");

  const input = Buffer.from(await file.arrayBuffer());
  try {
    await sharp(input).metadata();
  } catch {
    throw new Error("Il file non sembra un'immagine valida.");
  }
  const base = sharp(input, { failOn: "error" }).rotate();

  const { data, info } = await base
    .clone()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toBuffer({ resolveWithObject: true });

  const thumb = await base
    .clone()
    .resize({ width: 320, height: 320, fit: "cover", position: "attention" })
    .webp({ quality: 72 })
    .toBuffer();

  const [row] = await db
    .insert(schema.image)
    .values({
      mimeType: "image/webp",
      width: info.width,
      height: info.height,
      data,
      thumb,
    })
    .returning({ id: schema.image.id });
  return row.id;
}
