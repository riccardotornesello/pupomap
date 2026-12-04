"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Map as MlMap, Marker } from "maplibre-gl";
import { loadMaplibre, MAP_STYLE } from "@/lib/map";
import { site } from "@/lib/site";
import { imageUrl, type PupoPublic } from "@/lib/types";

export function PupoMap({ pupi }: { pupi: PupoPublic[] }) {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const markers = useRef(new Map<number, Marker>());
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const selected = pupi.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;
    let map: MlMap | undefined;
    const markerMap = markers.current;

    loadMaplibre().then((maplibregl) => {
      if (cancelled || !container.current) return;
      const m = new maplibregl.Map({
        container: container.current,
        style: MAP_STYLE,
        center: [site.center.lng, site.center.lat],
        zoom: 14,
        attributionControl: false,
        cooperativeGestures: false,
      });
      map = m;
      mapRef.current = m;
      // MapLibre measures its container only once: keep the canvas in sync
      // when the layout changes size (fonts, grid, CSS loading late).
      resizeObserver = new ResizeObserver(() => m.resize());
      resizeObserver.observe(container.current);
      m.addControl(
        new maplibregl.AttributionControl({ compact: false }),
        "bottom-right",
      );
      m.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        "top-right",
      );
      m.addControl(
        new maplibregl.GeolocateControl({
          positionOptions: { enableHighAccuracy: true },
        }),
        "top-right",
      );

      for (const p of pupi) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "pupo-marker";
        el.setAttribute("aria-label", `Pupo: ${p.name}`);
        if (p.imageId)
          el.style.backgroundImage = `url(${imageUrl(p.imageId, "thumb")})`;
        else el.textContent = "🔥";
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          setSelectedId(p.id);
        });
        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([p.lng, p.lat])
          .addTo(m);
        markerMap.set(p.id, marker);
      }

      if (pupi.length > 1) {
        const bounds = new maplibregl.LngLatBounds();
        pupi.forEach((p) => bounds.extend([p.lng, p.lat]));
        m.fitBounds(bounds, { padding: 80, maxZoom: 16, duration: 0 });
      } else if (pupi.length === 1) {
        m.setCenter([pupi[0].lng, pupi[0].lat]);
      }
      m.on("click", () => setSelectedId(null));
      m.once("load", () => setReady(true));
    });

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      markerMap.clear();
      map?.remove();
      mapRef.current = null;
    };
  }, [pupi]);

  // Highlight the selected marker and center the map on it.
  useEffect(() => {
    markers.current.forEach((m, id) => {
      m.getElement().dataset.active = String(id === selectedId);
    });
    if (selected && mapRef.current) {
      mapRef.current.easeTo({
        center: [selected.lng, selected.lat],
        duration: 600,
      });
    }
  }, [selectedId, selected]);

  // Lets the list below the map open a pupo on the map.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<number>).detail;
      setSelectedId(id);
      document.getElementById("mappa")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("pupo:select", onSelect);
    return () => window.removeEventListener("pupo:select", onSelect);
  }, []);

  return (
    <div className="relative h-[70vh] min-h-[420px] w-full overflow-hidden rounded-[1.5rem] border-[3px] border-ink shadow-[6px_6px_0_var(--ink)] bg-foam">
      {/* h-full instead of absolute: MapLibre sets position:relative on the container */}
      <div ref={container} className="h-full w-full" />
      {!ready && (
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <p className="heading text-2xl text-deep-sea animate-pulse">
            Carico la mappa…
          </p>
        </div>
      )}
      {selected && (
        <article
          className="absolute z-10 left-3 right-3 bottom-10 sm:left-4 sm:right-auto sm:top-4 sm:bottom-auto sm:w-96 card overflow-hidden max-h-[calc(100%-4rem)] overflow-y-auto"
          aria-live="polite"
        >
          {selected.imageId && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl(selected.imageId)}
              alt={`Foto del pupo ${selected.name}`}
              className="w-full h-48 object-cover border-b-[3px] border-ink"
            />
          )}
          <div className="p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="heading text-2xl text-flame">{selected.name}</h3>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="shrink-0 size-10 rounded-full border-[3px] border-ink bg-sun font-black"
                aria-label="Chiudi scheda"
              >
                ✕
              </button>
            </div>
            <dl className="mt-2 space-y-1 text-base">
              {selected.author && (
                <div>
                  <dt className="inline font-extrabold">Autore: </dt>
                  <dd className="inline">{selected.author}</dd>
                </div>
              )}
              {selected.address && (
                <div>
                  <dt className="inline font-extrabold">Dove: </dt>
                  <dd className="inline">{selected.address}</dd>
                </div>
              )}
            </dl>
            {selected.description && (
              <p className="mt-2 text-muted line-clamp-4">
                {selected.description}
              </p>
            )}
            <div className="mt-4">
              <Link
                href={`/pupi/${selected.slug}`}
                prefetch
                className="btn btn-flame"
              >
                Scopri di più
              </Link>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
