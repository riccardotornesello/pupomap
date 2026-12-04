/**
 * Creates an admin (or resets the password of an existing one).
 * Usage: pnpm admin:create <email> <password> "<Name>"
 */
import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../lib/db/schema";

const [email, password, name = "Amministratore"] = process.argv.slice(2);
if (!email || !password) {
  console.error('Usage: pnpm admin:create <email> <password> "<Name>"');
  process.exit(1);
}
if (password.length < 10) {
  console.error("The password must be at least 10 characters long.");
  process.exit(1);
}

const client = postgres(process.env.DATABASE_URL!, { max: 1, prepare: false });
const db = drizzle(client, { schema });
const hash = await hashPassword(password);
const normalized = email.toLowerCase();

const [existing] = await db
  .select()
  .from(schema.user)
  .where(eq(schema.user.email, normalized));
if (existing) {
  await db
    .update(schema.user)
    .set({ role: "admin", name })
    .where(eq(schema.user.id, existing.id));
  const updated = await db
    .update(schema.account)
    .set({ password: hash, updatedAt: new Date() })
    .where(
      and(
        eq(schema.account.userId, existing.id),
        eq(schema.account.providerId, "credential"),
      ),
    )
    .returning();
  if (updated.length === 0) {
    await db.insert(schema.account).values({
      id: randomUUID(),
      accountId: existing.id,
      providerId: "credential",
      userId: existing.id,
      password: hash,
    });
  }
  console.log(`✔ Admin updated: ${normalized}`);
} else {
  const id = randomUUID();
  await db.insert(schema.user).values({
    id,
    name,
    email: normalized,
    emailVerified: true,
    role: "admin",
  });
  await db.insert(schema.account).values({
    id: randomUUID(),
    accountId: id,
    providerId: "credential",
    userId: id,
    password: hash,
  });
  console.log(`✔ Admin created: ${normalized}`);
}
await client.end();
