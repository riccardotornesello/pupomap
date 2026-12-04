import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn btn-sun"
      >
        Vai al contenuto
      </a>
      <SiteHeader />
      <main id="contenuto" className="flex-1 confetti">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
