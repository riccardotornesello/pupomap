"use client";

export function DeleteButton({ name }: { name: string }) {
  return (
    <button
      className="btn btn-white text-flame"
      onClick={(e) => {
        if (!confirm(`Eliminare definitivamente "${name}"?`))
          e.preventDefault();
      }}
    >
      🗑️ Elimina
    </button>
  );
}
