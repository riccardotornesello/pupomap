/**
 * Base map: OpenFreeMap (https://openfreemap.org): free, no API key,
 * commercial use allowed. Data © OpenStreetMap (ODbL), tiles © OpenMapTiles.
 * Library: MapLibre GL JS (BSD-3). Attribution is shown bottom right, as the
 * licenses require.
 */
export const MAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";

/**
 * Imports MapLibre in the browser only and points it to the web worker,
 * copied into /public by scripts/copy-maplibre-worker.mjs.
 */
export async function loadMaplibre() {
  const maplibregl = await import("maplibre-gl");
  const url = `/maplibre-gl-worker.mjs?v=${maplibregl.getVersion()}`;
  if (maplibregl.getWorkerUrl() !== url) maplibregl.setWorkerUrl(url);
  return maplibregl;
}
