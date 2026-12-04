import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Note legali" };

export default function LegalNoticePage() {
  const o = site.owner;
  return (
    <LegalPage title="Note legali">
      <h2>Gestore del sito</h2>
      <p>
        {o.name}
        <br />
        {o.address}
        {o.vat && (
          <>
            <br />
            {o.vat}
          </>
        )}
        <br />
        Email: <a href={`mailto:${o.email}`}>{o.email}</a>
      </p>

      <h2>Hosting</h2>
      <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.</p>

      <h2>Crediti</h2>
      <ul>
        <li>Mappa: MapLibre GL JS (licenza BSD-3-Clause).</li>
        <li>Tile cartografiche: OpenFreeMap, © OpenMapTiles.</li>
        <li>
          Dati cartografici: © contributori di OpenStreetMap, licenza ODbL.
        </li>
        <li>
          Font: Baloo 2 e Nunito (SIL Open Font License), serviti direttamente
          dal Sito.
        </li>
      </ul>
    </LegalPage>
  );
}
