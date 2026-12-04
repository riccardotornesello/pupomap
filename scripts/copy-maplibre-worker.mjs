// MapLibre 6 loads its web worker from a separate file that the Next bundler
// does not emit as an asset. We publish it in /public so the browser can
// fetch it from /maplibre-gl-worker.mjs (see lib/map.ts).
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const pkgDir = dirname(require.resolve("maplibre-gl/package.json"));
mkdirSync("public", { recursive: true });
copyFileSync(
  join(pkgDir, "dist/maplibre-gl-worker.mjs"),
  "public/maplibre-gl-worker.mjs",
);
