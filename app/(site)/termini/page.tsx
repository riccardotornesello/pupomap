import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Termini e condizioni" };

export default function TermsPage() {
  const o = site.owner;
  return (
    <LegalPage title="Termini e condizioni d'uso">
      <h2>1. Chi siamo e cosa offriamo</h2>
      <p>
        PupoMap Gallipoli (il &quot;Sito&quot;) è gestito da {o.name} (il
        &quot;Gestore&quot;) e offre gratuitamente una mappa informativa dei
        Pupi di Capodanno realizzati a Gallipoli. Usando il Sito accetti questi
        termini. Se non li accetti, ti chiediamo di non usarlo.
      </p>

      <h2>2. Uso del Sito</h2>
      <ul>
        <li>Il Sito è gratuito e consultabile senza registrazione.</li>
        <li>
          Non è consentito usarlo per attività illecite, tentare di accedere ad
          aree riservate senza autorizzazione, sovraccaricarlo o estrarne i
          contenuti in modo automatizzato e massivo.
        </li>
        <li>
          L&apos;area di amministrazione è riservata alle persone autorizzate
          dal Gestore, che sono responsabili della custodia delle proprie
          credenziali.
        </li>
      </ul>

      <h2>3. Contenuti e proprietà intellettuale</h2>
      <p>
        I pupi sono opere dei rispettivi autori. Le fotografie e i testi
        pubblicati appartengono ai loro autori o al Gestore e sono pubblicati
        con il loro permesso. Puoi condividere i link alle pagine del Sito; per
        riutilizzare foto o testi chiedi prima il permesso scrivendo a{" "}
        <a href={`mailto:${o.email}`}>{o.email}</a>.
      </p>
      <p>
        I dati cartografici sono © contributori di OpenStreetMap, disponibili
        con licenza ODbL; le tile sono fornite da OpenFreeMap / OpenMapTiles.
      </p>

      <h2>4. Accuratezza delle informazioni</h2>
      <p>
        Facciamo del nostro meglio per mantenere le informazioni corrette, ma
        posizioni, orari e descrizioni sono indicativi e possono cambiare (ad
        esempio per maltempo o decisioni delle autorità). Il Sito non è un
        canale ufficiale del Comune di Gallipoli né degli organizzatori.
      </p>
      <p>
        <strong>Sicurezza:</strong> durante i falò di mezzanotte segui sempre le
        indicazioni delle autorità e degli organizzatori e mantieni la distanza
        di sicurezza dal fuoco.
      </p>

      <h2>5. Segnalazioni e rimozione di contenuti</h2>
      <p>
        Se ritieni che un contenuto sia errato, violi i tuoi diritti o ti
        riguardi e vuoi che venga rimosso, scrivi a{" "}
        <a href={`mailto:${o.email}`}>{o.email}</a>. Esamineremo la richiesta
        tempestivamente.
      </p>

      <h2>6. Responsabilità</h2>
      <p>
        Il Sito è fornito &quot;così com&apos;è&quot;. Nei limiti consentiti
        dalla legge, il Gestore non risponde di danni derivanti da interruzioni
        del servizio, da errori nelle informazioni o dall&apos;uso di siti
        esterni collegati. Restano salvi i diritti inderogabili riconosciuti ai
        consumatori dal D.Lgs. 206/2005 (Codice del consumo).
      </p>

      <h2>7. Funzioni future</h2>
      <p>
        Potremmo introdurre funzioni come il voto del pupo preferito, che
        richiederanno la registrazione. In quel caso aggiorneremo questi termini
        con un regolamento specifico e l&apos;informativa privacy, e chiederemo
        di accettarli al momento della registrazione.
      </p>

      <h2>8. Privacy e cookie</h2>
      <p>
        Il trattamento dei dati personali è descritto nell&apos;
        <Link href="/privacy">informativa privacy</Link> e nella{" "}
        <Link href="/cookie">cookie policy</Link>.
      </p>

      <h2>9. Modifiche, legge applicabile e foro</h2>
      <p>
        Possiamo modificare questi termini; la versione in vigore è sempre
        quella pubblicata qui. I termini sono regolati dalla legge italiana. Per
        i consumatori è competente il foro del luogo di residenza o domicilio
        del consumatore; negli altri casi il foro di Lecce.
      </p>
    </LegalPage>
  );
}
