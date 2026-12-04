import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Cookie policy" };

export default function CookiePage() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        Questa pagina spiega quali cookie e strumenti simili usa PupoMap
        Gallipoli, nel rispetto dell&apos;art. 122 del Codice privacy e delle
        Linee guida del Garante sui cookie del 10 giugno 2021.
      </p>

      <h2>In breve</h2>
      <p>
        <strong>Usiamo solo strumenti tecnici</strong>, necessari a far
        funzionare il Sito. Non usiamo cookie di profilazione, di marketing o di
        statistica, né pulsanti social o altri servizi che ti tracciano. Per
        questo non ti chiediamo alcun consenso: per gli strumenti tecnici la
        legge prevede solo che tu ne sia informato.
      </p>

      <h2>Cosa salviamo nel tuo browser</h2>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>A cosa serve</th>
            <th>Durata</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>better-auth.session_token</code> (in produzione con prefisso{" "}
              <code>__Secure-</code>)
            </td>
            <td>Cookie tecnico di prima parte</td>
            <td>
              Mantiene l&apos;accesso al pannello di amministrazione. Viene
              creato <strong>solo</strong> quando un amministratore effettua il
              login.
            </td>
            <td>7 giorni o fino al logout</td>
          </tr>
          <tr>
            <td>Cache della mappa</td>
            <td>Cache del browser (tecnica)</td>
            <td>
              Conserva temporaneamente le immagini della mappa per caricarla più
              velocemente.
            </td>
            <td>Gestita dal browser</td>
          </tr>
        </tbody>
      </table>

      <h2>Mappa</h2>
      <p>
        Le immagini della mappa sono fornite da OpenFreeMap con dati ©
        OpenStreetMap. Il servizio non installa cookie; il tuo browser gli
        comunica l&apos;indirizzo IP per scaricare le immagini, come spiegato
        nell&apos;<Link href="/privacy">informativa privacy</Link>.
      </p>

      <h2>Come gestire i cookie</h2>
      <p>
        Puoi cancellare o bloccare i cookie dalle impostazioni del tuo browser
        (Chrome, Firefox, Safari, Edge…). Bloccando i cookie tecnici il sito
        pubblico continua a funzionare, ma non sarà possibile accedere al
        pannello di amministrazione.
      </p>

      <h2>Cambiamenti futuri</h2>
      <p>
        Se in futuro introdurremo strumenti non tecnici (ad esempio statistiche
        non anonime) ti chiederemo prima il consenso con un apposito banner, e
        potrai rifiutare con la stessa facilità con cui accetti.
      </p>
    </LegalPage>
  );
}
