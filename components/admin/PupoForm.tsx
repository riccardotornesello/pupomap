"use client";

import { useActionState, useState, useTransition } from "react";
import { geocode, savePupo, type FormState } from "@/app/admin/actions";
import { site } from "@/lib/site";
import { imageUrl } from "@/lib/types";
import { LocationPicker } from "./LocationPicker";

type PupoRow = {
  id: number;
  name: string;
  description: string;
  author: string;
  address: string;
  year: number;
  lat: number;
  lng: number;
  imageId: string | null;
  published: boolean;
};

/** Resizes the photo in the browser (max 2000px, JPEG) to stay within upload limits. */
async function resizeImage(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file, {
      imageOrientation: "from-image",
    });
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas
      .getContext("2d")!
      .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) =>
      canvas.toBlob(r, "image/jpeg", 0.88),
    );
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", {
      type: "image/jpeg",
    });
  } catch {
    return file;
  }
}

export function PupoForm({ pupo }: { pupo?: PupoRow }) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    savePupo,
    null,
  );
  const [pos, setPos] = useState({
    lat: pupo?.lat ?? site.center.lat,
    lng: pupo?.lng ?? site.center.lng,
  });
  const [address, setAddress] = useState(pupo?.address ?? "");
  const [preview, setPreview] = useState<string | null>(
    pupo?.imageId ? imageUrl(pupo.imageId) : null,
  );
  const [geoMsg, setGeoMsg] = useState<string | null>(null);
  const [searching, startSearch] = useTransition();
  const fe = state?.fieldErrors ?? {};

  async function submit(fd: FormData) {
    const photo = fd.get("photo");
    if (photo instanceof File && photo.size > 0)
      fd.set("photo", await resizeImage(photo));
    formAction(fd);
  }

  function searchAddress() {
    startSearch(async () => {
      setGeoMsg(null);
      const r = await geocode(address);
      if ("error" in r) setGeoMsg(r.error);
      else {
        setPos({ lat: r.lat, lng: r.lng });
        setGeoMsg(
          `Trovato: ${r.label}. Controlla e sposta il segnaposto se serve.`,
        );
      }
    });
  }

  return (
    <form action={submit} className="mt-6 grid gap-8 lg:grid-cols-2">
      {pupo && <input type="hidden" name="id" value={pupo.id} />}
      <input type="hidden" name="lat" value={pos.lat} />
      <input type="hidden" name="lng" value={pos.lng} />

      <div className="card p-6 space-y-5">
        <Field htmlFor="name" label="Nome del pupo *" error={fe.name}>
          <input
            id="name"
            name="name"
            required
            defaultValue={pupo?.name}
            className="field"
            maxLength={120}
          />
        </Field>
        <Field
          htmlFor="author"
          label="Autore (persona, famiglia o gruppo)"
          error={fe.author}
        >
          <input
            id="author"
            name="author"
            defaultValue={pupo?.author}
            className="field"
            maxLength={200}
          />
          <small className="text-muted">
            Pubblica il nome solo con il consenso dell&apos;autore.
          </small>
        </Field>
        <Field htmlFor="year" label="Anno (Capodanno) *" error={fe.year}>
          <input
            id="year"
            name="year"
            type="number"
            required
            defaultValue={pupo?.year ?? new Date().getFullYear()}
            className="field"
            min={1900}
            max={2200}
          />
        </Field>
        <Field htmlFor="description" label="Descrizione" error={fe.description}>
          <textarea
            id="description"
            name="description"
            rows={7}
            defaultValue={pupo?.description}
            className="field"
            maxLength={5000}
          />
        </Field>
        <Field htmlFor="photo" label="Foto">
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt="Anteprima"
              className="mb-3 max-h-64 rounded-xl border-[3px] border-ink"
            />
          )}
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="field"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setPreview(
                f
                  ? URL.createObjectURL(f)
                  : pupo?.imageId
                    ? imageUrl(pupo.imageId)
                    : null,
              );
            }}
          />
          <small className="text-muted">
            JPEG, PNG o WebP. La foto viene ridimensionata e i dati di posizione
            (EXIF) vengono rimossi. Evita di ritrarre persone riconoscibili
            senza il loro consenso.
          </small>
          {pupo?.imageId && (
            <label className="mt-2 flex items-center gap-2">
              <input type="checkbox" name="removePhoto" className="size-5" />{" "}
              Rimuovi la foto attuale
            </label>
          )}
        </Field>
        <label className="flex items-center gap-3 font-extrabold">
          <input
            type="checkbox"
            name="published"
            defaultChecked={pupo?.published ?? true}
            className="size-6"
          />
          Pubblicato (visibile sul sito)
        </label>
      </div>

      <div className="card p-6 space-y-5">
        <Field htmlFor="address" label="Indirizzo" error={fe.address}>
          <div className="flex gap-2">
            <input
              id="address"
              name="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="field"
              maxLength={300}
              placeholder="es. Via Antonietta De Pace 10"
            />
            <button
              type="button"
              onClick={searchAddress}
              disabled={searching}
              className="btn btn-sea shrink-0"
            >
              {searching ? "…" : "Cerca"}
            </button>
          </div>
          {geoMsg && <small className="block mt-1">{geoMsg}</small>}
        </Field>
        <div>
          <p className="font-extrabold">Posizione sulla mappa *</p>
          <p className="text-sm text-muted mb-2">
            Clicca sulla mappa o trascina il segnaposto rosso.
          </p>
          <LocationPicker value={pos} onChange={setPos} />
          <p className="mt-2 text-sm text-muted">
            {pos.lat.toFixed(6)}, {pos.lng.toFixed(6)}
          </p>
          {(fe.lat || fe.lng) && (
            <p className="text-flame font-bold">Posizione non valida.</p>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-flame" disabled={pending}>
          {pending ? "Salvataggio…" : "Salva pupo"}
        </button>
        <a href="/admin" className="btn btn-white">
          Annulla
        </a>
        {state?.error && (
          <p role="alert" className="font-bold text-flame">
            {state.error}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  htmlFor,
  label,
  error,
  children,
}: {
  htmlFor: string;
  label: string;
  error?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="block">
      <label htmlFor={htmlFor} className="font-extrabold block mb-1">
        {label}
      </label>
      {children}
      {error?.length ? (
        <p className="text-flame font-bold mt-1">{error[0]}</p>
      ) : null}
    </div>
  );
}
