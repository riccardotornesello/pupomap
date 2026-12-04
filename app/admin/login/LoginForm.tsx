"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({
      email: String(fd.get("email")),
      password: String(fd.get("password")),
    });
    if (error) {
      setPending(false);
      setError(
        error.status === 429
          ? "Troppi tentativi. Riprova tra un minuto."
          : "Email o password non corretti.",
      );
      return;
    }
    // Full page navigation: the client router may have cached the redirect
    // to /admin/login it received before signing in.
    window.location.replace("/admin");
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <label className="block">
        <span className="font-extrabold">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="field mt-1"
        />
      </label>
      <label className="block">
        <span className="font-extrabold">Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field mt-1"
        />
      </label>
      {error && (
        <p role="alert" className="font-bold text-flame">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-flame w-full" disabled={pending}>
        {pending ? "Accesso in corso…" : "Entra"}
      </button>
      <p className="text-sm text-muted">
        Usiamo un solo cookie tecnico per mantenere l&apos;accesso.{" "}
        <a href="/cookie" className="underline">
          Cookie policy
        </a>
      </p>
    </form>
  );
}
