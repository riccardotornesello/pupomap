import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "./auth";

/** Current session (or null). Reads cookies: call it inside <Suspense>. */
export async function getSession() {
  // Wait for a real incoming request. With Cache Components, Next may also
  // render partially prerendered routes in a restricted context where Better
  // Auth fails internally and returns null, which would wrongly redirect a
  // signed-in admin to the login page.
  await connection();
  return auth.api.getSession({ headers: await headers() });
}

/** Ensures the user is an admin, otherwise redirects to the login page. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session || session.user.role !== "admin") redirect("/admin/login");
  return session;
}
