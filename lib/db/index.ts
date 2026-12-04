import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  pg?: ReturnType<typeof postgres>;
};

function createClient() {
  const url =
    process.env.DATABASE_URL ??
    "postgres://pupomap:pupomap@localhost:5432/pupomap";
  return postgres(url, {
    // Required with transaction-mode poolers (Neon "pooled").
    prepare: false,
    max: process.env.VERCEL ? 1 : 10,
  });
}

// postgres() opens no connection until the first query, so importing this
// module is safe during the build as well.
const client = globalForDb.pg ?? createClient();
if (process.env.NODE_ENV !== "production") globalForDb.pg = client;

export const db = drizzle(client, { schema });
export { schema };
