"use client";

export function ShowOnMapButton({ id, name }: { id: number; name: string }) {
  return (
    <button
      type="button"
      className="btn btn-white"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("pupo:select", { detail: id }))
      }
      aria-label={`Mostra ${name} sulla mappa`}
    >
      📍 Sulla mappa
    </button>
  );
}
