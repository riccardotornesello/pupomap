import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Amministrazione",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/admin" className="heading text-2xl">
            🎆 PupoMap <span className="text-sun">Admin</span>
          </Link>
          <Link
            href="/"
            className="font-bold underline-offset-4 hover:underline"
          >
            Vai al sito →
          </Link>
        </div>
      </header>
      <main className="flex-1 bg-foam">
        <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
      </main>
    </>
  );
}
