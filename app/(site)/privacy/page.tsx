import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Informativa privacy" };

export default function PrivacyPage() {
  const o = site.owner;
  return (
    <LegalPage title="Informativa privacy">
      <p>
        Questa informativa è resa ai sensi degli artt. 13 e 14 del Regolamento
        (UE) 2016/679 (&quot;GDPR&quot;) e del D.Lgs. 196/2003 (&quot;Codice
        privacy&quot;) a chi visita il sito PupoMap Gallipoli (il
        &quot;Sito&quot;) e alle persone i cui dati compaiono nelle schede dei
        pupi.
      </p>

      <h2>1. Titolare del trattamento</h2>
      <p>
        {o.name}, {o.address}
        {o.vat ? ` — ${o.vat}` : ""}. Email:{" "}
        <a href={`mailto:${o.email}`}>{o.email}</a>.
      </p>

      <h2>2. Quali dati trattiamo</h2>
      <h3>a) Dati di navigazione</h3>
      <p>
        I sistemi che ospitano il Sito registrano automaticamente alcuni dati
        tecnici necessari alla comunicazione via Internet: indirizzo IP, data e
        ora della richiesta, pagina richiesta, browser e sistema operativo. Non
        li usiamo per identificarti né per profilarti; servono a far funzionare
        il Sito, a garantirne la sicurezza (ad esempio contro attacchi
        informatici) e a risolvere malfunzionamenti.
      </p>
      <h3>b) Dati delle schede dei pupi</h3>
      <p>
        Ogni scheda può contenere il nome dell&apos;autore o del gruppo che ha
        costruito il pupo, l&apos;indirizzo pubblico in cui il pupo è esposto e
        una fotografia. Le foto vengono private dei metadati (ad es. posizione
        GPS e modello del telefono) al momento del caricamento. Questi dati sono
        pubblicati con il consenso degli autori, che possono chiederne in ogni
        momento la modifica o la rimozione.
      </p>
      <h3>c) Dati degli amministratori</h3>
      <p>
        Per chi gestisce i contenuti trattiamo nome, email, password (salvata
        solo in forma cifrata con algoritmo di hashing), indirizzo IP e browser
        associati alla sessione di accesso.
      </p>
      <h3>d) Dati che ci invii</h3>
      <p>
        Se ci scrivi via email trattiamo i dati che ci comunichi per
        risponderti.
      </p>
      <h3>e) Posizione del dispositivo</h3>
      <p>
        Se premi il pulsante &quot;trova la mia posizione&quot; sulla mappa, il
        browser ti chiede il permesso di usare la posizione. La posizione è
        usata <strong>solo nel tuo browser</strong> per mostrarti dove sei: non
        viene inviata né salvata sui nostri server.
      </p>

      <h2>3. Finalità e basi giuridiche</h2>
      <table>
        <thead>
          <tr>
            <th>Finalità</th>
            <th>Base giuridica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Funzionamento e sicurezza del Sito (dati di navigazione, cookie
              tecnici)
            </td>
            <td>Legittimo interesse del Titolare (art. 6.1.f GDPR)</td>
          </tr>
          <tr>
            <td>
              Pubblicazione delle schede dei pupi con nome dell&apos;autore e
              foto
            </td>
            <td>
              Consenso dell&apos;interessato (art. 6.1.a GDPR), revocabile in
              ogni momento
            </td>
          </tr>
          <tr>
            <td>Gestione degli account amministratore</td>
            <td>
              Esecuzione di un accordo con l&apos;interessato (art. 6.1.b GDPR)
            </td>
          </tr>
          <tr>
            <td>Risposta alle richieste inviate via email</td>
            <td>Misure richieste dall&apos;interessato (art. 6.1.b GDPR)</td>
          </tr>
          <tr>
            <td>Adempimento di obblighi di legge e difesa in giudizio</td>
            <td>Art. 6.1.c e 6.1.f GDPR</td>
          </tr>
        </tbody>
      </table>
      <p>
        Non effettuiamo profilazione, non usiamo strumenti di statistica di
        terze parti e non prendiamo decisioni basate unicamente su trattamenti
        automatizzati.
      </p>

      <h2>4. A chi comunichiamo i dati</h2>
      <p>
        I dati sono trattati da persone autorizzate dal Titolare e dai seguenti
        fornitori, nominati ove necessario responsabili del trattamento (art. 28
        GDPR):
      </p>
      <ul>
        <li>
          <strong>Vercel Inc.</strong> (USA) — hosting del Sito e consegna dei
          contenuti.
        </li>
        <li>
          <strong>Neon Inc.</strong> (USA) — database in cui sono salvati i
          contenuti e gli account; i dati sono ospitati in un data center
          nell&apos;Unione europea.
        </li>
        <li>
          <strong>OpenFreeMap</strong> — fornisce le immagini della mappa.
          Quando la mappa viene caricata il tuo browser contatta i suoi server,
          che ricevono il tuo indirizzo IP come avviene per qualsiasi risorsa
          web. OpenFreeMap non usa cookie.
        </li>
      </ul>
      <p>
        I link esterni (ad esempio &quot;Come arrivare&quot; su OpenStreetMap)
        ti portano su siti di terzi solo se li clicchi; per quei siti valgono le
        rispettive informative.
      </p>

      <h2>5. Trasferimenti fuori dall&apos;Unione europea</h2>
      <p>
        Alcuni fornitori hanno sede negli Stati Uniti. I trasferimenti avvengono
        sulla base della decisione di adeguatezza della Commissione europea
        relativa all&apos;EU-U.S. Data Privacy Framework, per le società
        certificate, oppure delle Clausole contrattuali standard approvate dalla
        Commissione (art. 46 GDPR).
      </p>

      <h2>6. Per quanto tempo conserviamo i dati</h2>
      <ul>
        <li>
          Dati di navigazione: per il tempo previsto dai fornitori di hosting
          per la sicurezza, di norma non oltre 30 giorni, salvo necessità di
          accertamento di illeciti.
        </li>
        <li>
          Sessione di accesso degli amministratori: 7 giorni dall&apos;ultimo
          utilizzo o fino al logout.
        </li>
        <li>
          Schede dei pupi: finché il progetto è attivo, come archivio storico
          delle edizioni, o fino alla revoca del consenso.
        </li>
        <li>
          Account amministratore: finché la persona collabora alla gestione del
          Sito.
        </li>
        <li>Email: per il tempo necessario a gestire la richiesta.</li>
      </ul>

      <h2>7. I tuoi diritti</h2>
      <p>
        Puoi chiedere in ogni momento l&apos;accesso ai tuoi dati, la rettifica,
        la cancellazione, la limitazione del trattamento, la portabilità, e puoi
        opporti ai trattamenti basati sul legittimo interesse (artt. 15–21
        GDPR). Puoi revocare il consenso senza che questo pregiudichi la liceità
        dei trattamenti precedenti. Scrivi a{" "}
        <a href={`mailto:${o.email}`}>{o.email}</a>: risponderemo entro un mese.
      </p>
      <p>
        Hai anche il diritto di proporre reclamo al Garante per la protezione
        dei dati personali (
        <a
          href="https://www.garanteprivacy.it"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.garanteprivacy.it
        </a>
        ).
      </p>

      <h2>8. Minori</h2>
      <p>
        Il Sito è consultabile da tutti ma non raccoglie consapevolmente dati di
        minori di 14 anni. Le foto non devono ritrarre minori riconoscibili
        senza il consenso di chi esercita la responsabilità genitoriale.
      </p>

      <h2>9. Cookie</h2>
      <p>
        Usiamo solo cookie e strumenti tecnici. Tutti i dettagli sono nella{" "}
        <Link href="/cookie">cookie policy</Link>.
      </p>

      <h2>10. Modifiche</h2>
      <p>
        Potremmo aggiornare questa informativa; la data in alto indica
        l&apos;ultima versione. In caso di modifiche importanti (ad esempio
        l&apos;introduzione del voto con registrazione) lo segnaleremo
        chiaramente sul Sito.
      </p>
    </LegalPage>
  );
}
