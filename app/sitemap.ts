import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { skipBuildData } from "@/lib/build";
import { getPupi } from "@/lib/pupi";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    "",
    "/privacy",
    "/cookie",
    "/termini",
    "/note-legali",
  ].map((p) => ({
    url: `${site.url}${p}`,
  }));
  if (skipBuildData()) await connection();
  const pupi = await getPupi();
  return [
    ...staticPages,
    ...pupi.map((p) => ({ url: `${site.url}/pupi/${p.slug}` })),
  ];
}
