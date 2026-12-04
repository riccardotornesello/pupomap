"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";
import type { Map as MlMap, Marker } from "maplibre-gl";
import { loadMaplibre, MAP_STYLE } from "@/lib/map";

type Pos = { lat: number; lng: number };

/** Map to pick a location: click on the map or drag the marker. */
export function LocationPicker({
  value,
  onChange,
}: {
  value: Pos;
  onChange: (p: Pos) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const onChangeRef = useRef(onChange);
  const initial = useRef(value);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    let map: MlMap | undefined;
    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;
    loadMaplibre().then((maplibregl) => {
      if (cancelled || !container.current) return;
      const start = initial.current;
      const m = new maplibregl.Map({
        container: container.current,
        style: MAP_STYLE,
        center: [start.lng, start.lat],
        zoom: 16,
        attributionControl: false,
      });
      map = m;
      m.addControl(
        new maplibregl.AttributionControl({ compact: true }),
        "bottom-right",
      );
      m.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        "top-right",
      );
      const marker = new maplibregl.Marker({
        color: "#ef4b23",
        draggable: true,
      })
        .setLngLat([start.lng, start.lat])
        .addTo(m);
      marker.on("dragend", () => {
        const { lat, lng } = marker.getLngLat();
        onChangeRef.current({ lat, lng });
      });
      m.on("click", (e) => {
        marker.setLngLat(e.lngLat);
        onChangeRef.current({ lat: e.lngLat.lat, lng: e.lngLat.lng });
      });
      mapRef.current = m;
      // MapLibre measures its container only once: keep the canvas in sync
      // when the layout changes size (fonts, grid, CSS loading late).
      resizeObserver = new ResizeObserver(() => m.resize());
      resizeObserver.observe(container.current);
      markerRef.current = marker;
    });
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      map?.remove();
    };
  }, []);

  // Sync when the position changes from outside (e.g. address search).
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    const cur = marker.getLngLat();
    if (
      Math.abs(cur.lat - value.lat) > 1e-7 ||
      Math.abs(cur.lng - value.lng) > 1e-7
    ) {
      marker.setLngLat([value.lng, value.lat]);
      mapRef.current?.easeTo({ center: [value.lng, value.lat], zoom: 17 });
    }
  }, [value]);

  return (
    <div
      ref={container}
      className="h-80 w-full rounded-2xl border-[3px] border-ink overflow-hidden bg-foam"
    />
  );
}
