import { Email, Fora } from "./pagina";

const novaAba = "si apre in una nuova scheda";

// Tradução de pt.tsx. Mudou lá? Mudar aqui também.
export function Politica() {
  return (
    <>
      <p className="privacidade-resumo">
        Questa informativa spiega quali dati tratta questo sito e perché, ai
        sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR). In sintesi: il
        sito non ha registrazione, modulo di contatto né pubblicità, e non usa
        cookie. Conta le visite senza creare un tuo profilo e salva nel browser
        il tema che hai scelto e il fatto che hai già letto l’avviso sui cookie.
      </p>

      <h2>1. Chi è il titolare</h2>
      <p>
        Dannia Lima (Amisterdania de O. Lima), sviluppatrice web junior. Questo
        è un sito personale. Contatto: <Email />
      </p>

      <h2>2. Conteggio delle visite</h2>
      <p>
        Uso Vercel Web Analytics per sapere quante visite riceve il sito e quali
        pagine sono le più aperte.
      </p>
      <ul>
        <li>
          <strong>Dati trattati:</strong> pagina aperta, data e ora, sito da cui
          arrivi, posizione approssimativa (paese, regione e città), tipo di
          dispositivo, sistema e browser.
        </li>
        <li>
          <strong>Come funziona:</strong> al posto dei cookie, Vercel riconosce
          la visita con un codice creato a partire dall’accesso e lo elimina
          dopo 24 ore. Nel mio pannello vedo solo i totali.
        </li>
        <li>
          <strong>Base giuridica:</strong> legittimo interesse a capire come
          viene usato il sito per migliorarlo (art. 6.1.f del GDPR).
        </li>
      </ul>

      <h2>3. Ricerca nel catalogo</h2>
      <p>
        La ricerca avviene nel tuo browser. Quello che scrivi compare
        nell’indirizzo della pagina, così ritrovi la stessa lista quando apri
        una scheda e torni indietro. Se la pagina viene ricaricata con
        quell’indirizzo, questo arriva al server, come qualsiasi altro. Prima di
        contare la visita, il sito toglie la ricerca dall’indirizzo. In ogni
        caso, evita di scrivere lì dati personali.
      </p>

      <h2>4. Hosting e destinatari dei dati</h2>
      <p>
        Il sito è ospitato da Vercel Inc. (USA), che si occupa anche del
        conteggio delle visite. Come qualsiasi servizio di hosting, può
        registrare dati tecnici di accesso, come l’indirizzo IP. Per i dati di
        chi visita questo sito, Vercel agisce come responsabile del trattamento.
      </p>
      <p>
        Poiché Vercel ha sede negli Stati Uniti, i dati possono essere
        trasferiti fuori dallo Spazio economico europeo. Vercel dichiara di
        aderire all’EU-U.S. Data Privacy Framework e di usare clausole
        contrattuali tipo quando la legge lo richiede. Maggiori informazioni:{" "}
        <Fora aviso={novaAba} href="https://vercel.com/legal/privacy-notice">
          informativa sulla privacy di Vercel
        </Fora>
        .
      </p>
      <p>
        Non vendo i tuoi dati. Il sito contiene link agli strumenti, a GitHub e
        ad altri miei siti: una volta aperti, valgono le loro informative.
      </p>

      <h2>5. Se mi scrivi</h2>
      <p>
        Uso la tua e-mail e il tuo messaggio solo per risponderti, sulla base
        del legittimo interesse a rispondere a chi mi scrive (art. 6.1.f del
        GDPR). Conservo la conversazione solo per il tempo necessario, o la
        cancello prima, se me lo chiedi. Il mio indirizzo è di Gmail, quindi il
        messaggio passa anche da Google.
      </p>

      <h2>6. Cookie e archiviazione locale</h2>
      <p>
        Il sito non imposta cookie, non usa strumenti pubblicitari e non carica
        font da servizi esterni. Salva nel tuo browser (LocalStorage) solo due
        informazioni:
      </p>
      <ul>
        <li>il tema: chiaro, scuro o quello del sistema;</li>
        <li>il fatto che hai già letto l’avviso sui cookie.</li>
      </ul>
      <p>
        Sono dati tecnici, restano sul tuo dispositivo e non richiedono il
        consenso. Puoi cancellarli dalle impostazioni del browser.
      </p>

      <h2>7. I tuoi diritti</h2>
      <p>
        Puoi chiedere in qualsiasi momento l’accesso, la rettifica, la
        cancellazione, la limitazione, l’opposizione al trattamento e la
        portabilità dei dati (artt. 15-22 del GDPR), scrivendo a <Email />.
        Rispondo entro un mese. Nelle statistiche delle visite non posso sapere
        quali dati appartengono a ciascuna persona.
      </p>
      <p>
        Se ritieni che il trattamento violi la legge, puoi presentare reclamo al
        Garante per la protezione dei dati personali:{" "}
        <Fora aviso={novaAba} href="https://www.garanteprivacy.it">
          www.garanteprivacy.it
        </Fora>
        .
      </p>

      <h2>8. Modifiche</h2>
      <p>
        Aggiorno questa informativa quando qualcosa cambia nel sito, per esempio
        se aggiungo un modulo o link di affiliazione. La data in alto indica
        l’ultimo aggiornamento.
      </p>
    </>
  );
}
