# CiaoCorea – Impara il Coreano

## Dove è online

Il portale è pubblicato su **GitHub Pages** all'indirizzo
**<https://ciaocorea.fabiovalentino.it>**: è questa la copia da usare e da
linkare. Ogni push su `main` la ricompila e la ripubblica da sola, con il
workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

Portale web per imparare il coreano da autodidatta, pensato per chi parla
italiano. Si lavora su lettura e scrittura: jamo, sillabe, 받침, lessico,
comprensione. Il percorso è a tappe, con esercizi corretti nel browser e la
possibilità di saltare una lezione già conosciuta superando un test.

L'app è **completamente statica**: nessun server, nessun account remoto. Gira su
GitHub Pages e salva tutto nel browser dello studente (un database SQLite
compilato in WebAssembly, tenuto in IndexedDB). Il computer che apre il sito
tiene i propri dati: niente registrazione, niente email, niente password — né da
creare, né da ricordare, né da recuperare.

Oltre al percorso ci sono le altre stanze: il **dizionario** di tutte le parole
del curricolo, il **repertorio** che raccoglie le spiegazioni delle lezioni come
un indice cercabile («dove era -지만?»), la **coda di ripasso** (SRS) che dopo
due passaggi chiede di scrivere la parola, il **quaderno** dove si scrivono
frasi proprie confrontandole con un modello, la **banca degli errori** con gli
esercizi sbagliati da rifare, la pagina dei **progressi**, con le statistiche
complessive e il nome con cui essere chiamati, il **trainer dei numeri** che
allena le due serie e i contatori, la **palestra** che fa coniugare radici
irregolari e scegliere particelle senza un numero di volte, il **dettato** che
fa ascoltare una frase già incontrata e riscriverla, il **tutor della
tastiera** che insegna a digitare l'hangul sul proprio computer, la pagina
delle **radici hanja** che mostra perché una parola nuova non è poi così nuova,
e infine **Coniuga**, dove si cerca un verbo e si vede la sua tabella con la
regola che la spiega. In cima
alla home c'è il **piano
di oggi**: le poche cose da fare, in ordine, sopra all'obiettivo della settimana
che si sceglie lo studente.

Il portale è **multi-profilo sullo stesso browser, senza login**: al primo
avvio nasce da solo un profilo con un nome generato (stile Reddit,
`VeloceTigre42`) e si entra subito dentro; alla visite successive il sito
riprende l'ultimo profilo usato. La pagina dei profili (`/profili`) elenca chi
studia su questo dispositivo, permette di passare da uno all'altro con un clic e
di aggiungerne di nuovi. Nome e nome utente sono la stessa cosa: quello che leggi
in home è anche quello con la chiocciola nell'elenco dei profili. Finché il nome è
quello generato, accanto ad esso in alto resta il promemoria *cambia qui il tuo
username*: cliccando il nome si apre il proprio profilo (`/profilo`), dove un
unico campo permette di sceglierne uno proprio. Non c'è invito da
chiedere e non c'è nulla da confermare: il profilo esiste dal suo primo respiro,
e resta finché non cancelli i dati del sito. Chi aveva già un profilo della vecchia versione (quella
con email e password) se lo ritrova intatto, con il nome ricavato dall'indirizzo:
progressi, ripassi e tentativi non si perdono nel passaggio.

## Cosa si incontra

| Pagina | Cosa c'è |
| --- | --- |
| `/` Percorso | il piano di oggi (lezione, ripassi, quaderno, dialogo), la parola del giorno, corsi, avanzamento |
| `/corso/:slug` | unità e lezioni con lo stato di ciascuna, e la prova per saltare il corso |
| `/corso/:slug/salta` | la prova che chiude un corso intero, per chi lo conosce già |
| `/corso/:slug/lezione/:lessonId` | teoria, brani di lettura, lessico, esercizi, test di salto |
| `/dialoghi` e `/dialoghi/:slug` | conversazione scritta a copione |
| `/letture` | la sala di lettura: tutti i brani del percorso, filtrabili per livello e cercabili, con glossario e traduzione dove la lezione è già chiusa |
| `/alfabeto` | le lettere dell'hangul: consonanti e vocali con nome e suono, il compositore di sillabe, la tabella delle sillabe e i sette suoni finali |
| `/scrittura` | il quaderno della mano: si ripassa una lettera o una parola con il dito o il mouse, e l'app dice quanta parte della forma è coperta e quanto è finito fuori |
| `/numeri` | il trainer dei numeri: le due serie, i contatori, che ore sono, i prezzi in won e i numeri di telefono, con le risposte sbagliate che sono gli errori veri (삼 권 invece di 세 권) |
| `/palestra` | la palestra senza fine: due drill che non hanno un corso dietro — coniugare una voce del dizionario a una desinenza, e scegliere la faccia giusta della particella. Le forme le fa il motore, non un elenco, così si ripetono all'infinito senza mai vedere una forma inventata |
| `/tastiera` | il tutor della tastiera coreana (두벌식): si premono i tasti del proprio computer e l'app li traduce in jamo come un IME, con la tastiera a schermo che illumina il tasto dopo e cinque file di parole, dalla sillaba aperta ai finali doppi |
| `/pronuncia` | il laboratorio della pronuncia: si scrive una parola e si vede la lettura ricostruita, le sillabe scomposte e le regole che l'hanno cambiata |
| `/dizionario` | ricerca nelle parole del curricolo, con filtri per corso |
| `/coniuga` | si scrive un verbo o un aggettivo e si vede la tabella delle forme, con la classe della radice che le spiega |
| `/hanja` | le famiglie di caratteri cinesi dietro le parole coreane: ogni radice con le parole che ne sono nate, le trappole in cui la stessa sillaba viene da caratteri diversi, e dieci domande per rimettersi alla prova |
| `/analisi` | un testo incollato, parola per parola: quali parole il corso conosce già, quali restano da scoprire e come si legge ognuna |
| `/repertorio` | le spiegazioni delle lezioni in indice: si cerca una forma e si torna alla lezione |
| `/quaderno` | le consegne di scrittura: si scrive la frase, poi si confronta con il modello |
| `/sfida` | dodici domande miste dalle lezioni già chiuse: un ripasso che non cambia il percorso e manda gli errori in banca |
| `/dettato` | otto frasi dalle lezioni già chiuse: si ascoltano e si riscrivono in coreano, senza voto e senza banca degli errori |
| `/traguardo` e `/traguardo/:level` | la prova di livello: venti domande dalle lezioni chiuse di quel livello, 75 per passare, con il punteggio migliore conservato |
| `/ripassi` | carte in scadenza, giudizio `ho saputo / quasi / non ricordo`; sotto, le parole fragili da riprovare subito |
| `/errori` | gli esercizi che hai sbagliato, uno alla volta: azzeccarli li toglie dalla banca |
| `/progressi` | totali, per corso, parole SRS, obiettivo della settimana, ritmo dei giorni |
| `/profilo` | il proprio profilo: l'unico nome dello studente, con la sezione per cambiarlo |
| `/profili` | i profili di questo browser: si sceglie chi sta studiando con un clic, o se ne aggiunge uno nuovo |
| `/about` | chi ha fatto il portale (`Fabio Valentino`), perché esiste e dove restano i dati |

Nel testo coreano ogni parola si può toccare: la scheda dice come si legge e che
cosa vuol dire, e con «lettera per lettera» mostra da quali jamo è fatto il
blocco (한 = ㅎ 히읗 + ㅏ 아 + ㄴ 니은). I nomi delle lettere sono quelli
ufficiali sudcoreani (기역, 디귿, 시옷), raccolti in `packages/engine/src/jamo.ts`
e verificati dai test: nessuna scheda può mostrare una lettera e pronunciarne
un'altra.

L'audio è la voce coreana del dispositivo, non una voce qualsiasi: se il
browser non ne ha una, il pulsante non legge l'hangul con la voce italiana (che
insegnerebbe suoni inesistenti) — resta muto e spiega come installare una voce
`ko-KR`. La scelta della voce e il messaggio stanno in
`apps/web/src/pronounce.ts`, provati da `pronounce.test.ts`.

## Come è fatto

Monorepo npm workspaces, nessun servizio esterno e nessuna dipendenza da AI.

| Percorso | Contenuto |
| --- | --- |
| `apps/web` | React 18 + Vite, router (`HashRouter`), pagine, tema |
| `packages/store` | il «server» dentro il browser: SQLite via `sql.js`, repo, rotte, sessioni |
| `packages/shared` | Tipi condivisi fra store e UI |
| `packages/curriculum` | Schema zod e contenuti dei corsi (JSON) |
| `packages/engine` | Correzione esercizi, sblocco lezioni, ripasso SRS, piano, romanizzazione, lettere dell'hangul e coniugazione dei verbi |

Scelte che vale la pena ricordare:

- **Le soluzioni non arrivano all'interfaccia prima del tempo.** Le rotte
  interne restituiscono esercizi senza `answer`, e consegnano la traduzione dei
  brani solo quando la lezione è superata o saltata: la correzione è un passaggio
  separato, quindi il testo si affronta da soli. (Chi apre i DevTools ha in mano
  il proprio database: il patto è didattico, non crittografico.)
- **Database SQLite nel browser** (`sql.js`, il motore compilato in WebAssembly)
  serializzato in IndexedDB, con salvataggio ritardato di 400 ms e immediato
  quando la pagina si nasconde. Nessun dato esce dal dispositivo: il backup è
  scaricare i byte, la migrazione è copiarli su un altro browser.
- **Un solo codice per due mondi.** `packages/store` riproduce la superficie di
  Fastify che le rotte usavano (`request`, `reply`, `setCookie`, `preHandler`) e
  le rotte sono le stesse di prima: la logica non è stata riscritta per il
  browser, è stata spostata.
- **Sessioni in `localStorage`.** Il token di sessione vive lì
  (`ciaocorea.sessions.v1`), non in un cookie; è quello che rende possibile
  passare da un profilo all'altro con un clic e senza un server che ricordi
  chi sei. Se il token è scaduto o `localStorage` è stato svuotato, il profilo
  si riapre lo stesso (`/api/auth/reactivate`): i progressi nel database sono
  tutta l'autorità che serve, non c'è una password da mostrare.
- **Niente password, per scelta.** In un database locale una password non
  protegge nulla: chi ha il browser ha già i dati. Il portale quindi non la
  chiede: il primo avvio genera un nome stile Reddit (`VeloceTigre42`, aggettivo
  + animale + numero, in italiano) e da lì si studia.
- **Il piano della giornata lo calcola `packages/engine/src/plan.ts`** dentro il
  browser: prima la lezione che apre il percorso, poi le parole in scadenza, poi
  il quaderno, e la conversazione prende il posto che resta quando la giornata è
  leggera. La settimana parte di lunedì e un giorno di studio conta anche solo per
  i ripassi.
- **Contenuti in JSON tipizzato**, validati da `npm run content:check`: un
  errore di scrittura (risposta non fra le opzioni, id duplicato) blocca la
  build del contenuto, non lo studente.
- **La romanizzazione non è libera.** Ogni `rr` deve essere una delle forme che
  le regole di lettura producono per quella parola (`romanizationMatches`):
  «sububi» per 수도비 non passa, perché nessuna pronuncia lo giustifica. Le
  parole del dizionario verificato (`data/reference/romanization.json`) sono
  confrontate con quello, che resta più autorevole del motore.

### Il controllo delle particelle

`npm run content:lint` cerca in tutto il coreano che l'app mostra le cinque
particelle che cambiano forma: 이/가, 은/는, 을/를, 과/와, 으로/로. La regola è
quella dell'ortografia coreana, e ha due punti che si sbagliano facilmente:

- Dopo una consonante finale che si sente la particella è quella delle
  consonanti: 사람이, 책을, 가방이. La ㅇ finale di 강 è una nasale (ng) e conta
  come consonante, non come vocale.
- Dopo una sillaba che non chiude su nulla la particella è quella delle vocali:
  학교가, 학교를, 학교와.
- 으로 dopo consonante, 로 dopo vocale, e dopo la ㄹ finale sempre 로: 말로,
  서울로. La 을 dopo la ㄹ invece resta 을 nella grafia — 팔을 — anche se si
  pronuncia [를]: è l'esempio dell'ortografia coreana, e non è un errore.

Il controllo giudica solo le parole che la lookup del vocabolario riconosce:
«읽는» è una desinenza di verbo, non una particella, e marchiarla sarebbe
peggio che tacere. Le forme sbagliate messe apposta in un esercizio a scelta
sono elencate in cima allo script, con il motivo.

### Le famiglie di hanja

`packages/curriculum/data/reference/hanja.json` raccoglie le radici cinesi che
il corso `hanja` insegna e le parole che ne sono nate. Non è un elenco di
curiosità: è un dato che la macchina può controllare, e `validateHanja` verifica
le tre cose in cui è facile sbagliare.

- **Ogni sillaba corrisponde al suo carattere.** In 유학 留學 la prima sillaba è
  留 e la seconda 學: se i caratteri scivolano di un posto, la validazione si
  ferma.
- **Un carattere si legge sempre allo stesso modo.** Se 學 è 학 in 학교, deve
  esserlo anche in 대학. È la regola che ha fatto uscire 자전거 dalla famiglia di
  차 (車): lì il carattere si legge 거, e un'eccezione silenziosa avrebbe
  insegnato una radice falsa — meglio farne un esercizio che spieghi l'eccezione.
- **Le famiglie dicono quello che dice la lezione.** Ogni parola della famiglia
  deve stare nel corso `hanja` con la stessa romanizzazione del dizionario e lo
  stesso significato, altrimenti la pagina `/hanja` e la lezione darebbero due
  verità diverse.

I test di `packages/curriculum/src/hanja.test.ts` ripetono i controlli sul
contenuto vero, e quelli di `packages/engine/src/hanja.test.ts` fissano il gioco:
le quattro opzioni sono sempre diverse, la risposta giusta c'è, e la stessa
domanda con lo stesso seme dà sempre lo stesso ordine.

### Le due serie dei numeri

Il coreano conta con due serie, e la serie non è una preferenza: la decide la
parola che segue.

- **Sino-coreana** — 일, 이, 삼… — per i soldi (만 원), i minuti (사십 분), le
  cifre lunghe e i contatori moderni: 층, 호, 월, 일, 년, 인분.
- **Nativa** — 하나, 둘, 셋… — per le ore (일곱 시), l'età (스무 살) e per le
  cose che si contano con le dita: 개, 명, 마리, 권, 장, 대, 잔, 병, 시간.

I contatori vivono in `packages/engine/src/numbers.ts`. 장 e 권 sono nativi —
표 두 장, 책 세 권 — come insegna il corso dei contatori: prima leggevano il
sino e la scheda di «3권» diceva 삼권 contro la lezione. Lo stesso vale per 대,
마리 e gli altri contatori aggiunti. `번` resta sino perché nei testi è quasi
sempre il numero di una linea o di un'uscita (4번 출구); per «volta» il coreano
usa il nativo (두 번), e la scheda lo dice.

Diecimila si legge 만 e non 일만, mentre cento milioni tiene l'일 (일억); il
trainer dei numeri (`/numeri`) usa queste stesse funzioni, così pagina e schede
non possono raccontare cose diverse.

### Collega le coppie

`match_pairs` è l'esercizio in cui si uniscono due colonne — il contatore e la
cosa che conta, la parola e il suo senso. A differenza della scelta multipla non
dà appigli: sbagliare un collegamento ne sposta due. Le coppie nel JSON sono
quelle vere e nell'ordine della risposta; la colonna mobile la mescola l'app con
un seme preso dall'id, così la stessa schermata non si rimescola sotto le dita
e la soluzione non va scritta a mano.

### La palestra senza fine

La lezione spiega una volta, la palestra ripete quante volte serve. Due drill
senza corso dietro: **radici e desinenze** (una voce del dizionario, una
desinenza, la forma da scrivere) e **particelle** (una funzione, due facce, e
decide l'ultima lettera della parola). Nel JSON non c'è nessuna forma scritta a
mano: le domande escono da `conjugate` e `particleFace`, le stesse funzioni che
correggono, e le radici sono scelte per coprire tutte le classi irregolari (ㄷ,
ㄹ, ㅂ, ㅅ, ㅎ, 르, ㅡ). Sono i due punti dove l'italiano non ha appigli — la
radice che cambia, e la particella che sembra a caso — e lì solo la ripetizione
con una radice diversa ogni volta lascia il segno.

### La tastiera coreana (두벌식)

Chi impara a scrivere prima o poi deve anche digitare. Il tutor di `/tastiera`
non chiede di installare nulla: si premono i tasti del proprio computer e
`apps/web/src/dubeolsik.ts` li traduce in jamo come farebbe un IME, con la
mappatura **두벌식 (due posti)** verificata: riga in alto ㅂ ㅈ ㄷ ㄱ ㅅ, casa
ㅁ ㄴ ㅇ ㄹ ㅎ, in basso ㅋ ㅌ ㅊ ㅍ, e lo Shift che dà i cinque raddoppiati
ㅃ ㅉ ㄸ ㄲ ㅆ più ㅒ ㅖ. Le vocali composite si digitano come due vocali di fila
(ㅘ = ㅗ+ㅏ, ㅞ = ㅜ+ㅔ), i finali doppi come due consonanti di fila (il ㄺ di
읽기), la ㅐ e la ㅔ hanno il tasto loro, e numeri e punteggiatura non cambiano:
lo stesso movimento che si ritrova su un computer di Seul o sulla tastiera
coreana del telefono.

Le cinque file (sillabe aperte, con ricevitivo, raddoppiati, vocali composite,
finali doppi) sono parole verificate: `dubeolsik.test.ts` controlla che ogni
parola si digiti davvero con i tasti previsti (한국 = `gksrnr`, 감사합니다 =
`rkatkgkqslek`), che ogni consonante, vocale e finale dell'hangul abbia il suo
tasto, e che una file non contenga parole che c'entrano niente con la sua regola
— `규칙` sta fuori dai composite perché la ㅓ e la ㅣ non sono mai vicine, e
`없다` sta fuori dai raddoppiati perché la ㅄ si digit con due tasti normali.

## Sviluppo

Serve Node 22.5 o successivo. **Nessun file `.env`, nessun servizio da avviare.**

```bash
NODE_ENV=development npm install  # senza, NODE_ENV=production omette le devDeps
npm run dev                       # Vite su http://localhost:5173/
```

Comandi utili:

```bash
npm test              # unit + integrazione dello store, in memoria
npm run typecheck     # tutti i pacchetti, client compreso
npm run content:check # validazione dei corsi
npm run content:lint  # particelle coreane scritte male, in tutto il testo mostrato
npm run build         # sito statico in apps/web/dist
npm run preview       # anteprima del build, su http://localhost:4173/
```

I test di `packages/store` aprono il database in memoria: girano senza browser e
senza IndexedDB, e coprono l'apertura del sito (primo profilo generato,
riprese, rinomina, riapertura di sessioni scadute), il multi-profilo, lo
sblocco lezioni, i ripassi, il quaderno, i dialoghi, gli errori e il giro
completo di salvataggio/riapertura.

### Cosa c'è nel browser

- `IndexedDB` contiene i byte del database (database `ciaocorea`, archivio
  `database`, chiave `sqlite`), riscritti in modo ritardato mentre si studia
  (400 ms) e subito quando la scheda si nasconde.
- `localStorage` contiene le sessioni (`ciaocorea.sessions.v1`): un token per
  profilo più quello attivo. È per questo che il cambio profilo è istantaneo.
- Svuotare i dati del sito cancella profili e progressi. Non c'è copia altrove:
  è il prezzo (e il vantaggio) di un'app senza server.

## Sincronizzare i dispositivi

Il database vive nel browser, quindi un profilo non segue lo studente da solo.
Ci sono due strade, e nessuna passa da un server:

- **Il file** (`/sincronizza`): un JSON con il profilo aperto o con tutti quelli
  del browser. Contiene tutto — lezioni, tentativi, ripassi, quaderno, errori.
- **Il codice veloce**: lezioni, ripassi e giorni di studio compressi in una
  riga (`CC1z…`) e in un QR statico. Tentativi, quaderno ed errori restano a
  casa: per quelli c'è il file.

L'importazione fonde, non sovrascrive. Una lezione promossa non torna indietro,
il punteggio più alto vince, i tentativi non si sommano (sarebbero contati due
volte) e i contatori giornalieri prendono il massimo. Chi vuole il profilo
identico al file sceglie «sostituisci». Prima di ogni importazione i byte di
prima finiscono in uno snapshot in IndexedDB, e «torna com'era prima» li rimette
al loro posto.

La banca degli errori ha una tabella di segnaposto (`sync_tombstones`): un
errore corretto dopo la data del backup non rientra in banca all'importazione.
Lo stesso orologio serve al nome del profilo (`users.updated_at`).

Limite del QR: un QR statico tiene circa 1.800 caratteri di codice compresso.
Oltre, la pagina lo dice: resta il codice da copiare, oppure il file.

## Deploy

Il sito è pubblicato da GitHub Pages con
`.github/workflows/deploy-pages.yml`: ogni push su `main` installa le
dipendenze, esegue `typecheck` e test, compila `apps/web/dist` e lo pubblica.

- URL: <https://ciaocorea.fabiovalentino.it/> (custom domain delle Pages);
  <https://blastbeng.github.io/CiaoCorea/> risponde con un redirect lì.
- Sorgente Pages: **GitHub Actions** (non il branch `gh-pages`).
- La base di Vite è `./` e il router è `HashRouter`: gli asset si risolvono
  rispetto al documento, quindi la stessa build vive sia sulla radice del
  dominio sia sotto `/CiaoCorea/`, e nessun rewrite lato server è necessario.
  Con una base assoluta una delle due copie resta senza CSS, cioè pagina vuota.
- Nessun analytics, nessun cookie, nessuna chiamata di rete dopo il caricamento
  degli asset: l'unica cosa che si salva è nel browser.

## Rotte interne

Non c'è più un'API di rete: `packages/store` espone le stesse rotte di prima a
un mini-router che le chiama in processo. Restano utili come mappa di cosa fa lo
store dentro la scheda. Richiedono la sessione tutte tranne `bootstrap`,
`profiles`, `reactivate`, `session` e `accounts`.

| Metodo | Rotta | Uso |
| --- | --- | --- |
| POST | `/api/auth/bootstrap` | apre il sito: riprende il profilo attivo o ne genera uno nuovo |
| POST | `/api/auth/profiles` | un profilo in più su questo browser, e diventa quello aperto |
| POST | `/api/auth/reactivate` | riapre un profilo la cui sessione è scaduta |
| GET | `/api/auth/session` | utente corrente o `null` |
| GET | `/api/auth/accounts` | i profili presenti in questo browser, per la schermata di scelta |
| GET | `/api/courses` | corsi, progressi, riepilogo, ripassi dovuti, piano di oggi (`plan`) |
| GET | `/api/vocabulary` | dizionario: `q` (coreano/romanizzazione/italiano), `course`, `limit`, `offset` |
| GET | `/api/grammar` | repertorio: `q`, `course`, `limit`, `offset` sulle spiegazioni del curricolo |
| GET | `/api/hanja` | radici delle parole: le famiglie di caratteri cinesi, le trappole sulla stessa sillaba e il totale delle parole |
| GET | `/api/profile` | progressi, totali, giorni attivi (con i ripassi), SRS, dialoghi, `weeklyGoal` |
| POST | `/api/profile/goal` | obiettivo settimanale: da 1 a 7 giorni di studio |
| POST | `/api/auth/username` | l'unico nome del profilo (nome e `@nome` insieme): unico su questo browser, 400 se non valido, 409 se è già di un altro profilo |
| GET | `/api/courses/:slug` | dettaglio corso con stati delle lezioni |
| GET | `/api/courses/:slug/lessons/:id` | teoria, brani, esercizi pubblici, test di salto |
| POST | `/api/courses/:slug/lessons/:id/attempts` | consegna (`mode: lesson \| skip`) |
| GET | `/api/courses/:slug/skip-test` | prova per saltare il corso (domande fisse, una per lezione) |
| POST | `/api/courses/:slug/skip` | consegna la prova del corso: superata chiude tutte le lezioni |
| GET | `/api/progress/due` | solo i due numeri dei badge della barra in alto: `dueCards` e `mistakes` |
| GET | `/api/review` | carte in scadenza: direzione `read`/`write`, senza la risposta delle carte da scrivere |
| POST | `/api/review/:cardId` | chiude la carta: `{ grade }` per leggere, `{ response }` per scrivere, con l'esito della correzione |
| GET | `/api/review/fragile` | parole sbagliate due volte o più, dalla più fragile, con `total` |
| POST | `/api/review/fragile/:cardId` | «riprova oggi»: riporta la carta in coda senza toccare il calendario |
| GET | `/api/dialogues` | elenco dei dialoghi con lo stato di avanzamento |
| GET | `/api/dialogues/:slug` | copione pubblico, senza le battute non ancora recitate |
| POST | `/api/dialogues/:slug/answer` | risposta alla battuta corrente |
| POST | `/api/dialogues/:slug/restart` | riparte da capo, azzerando il progresso del dialogo |
| GET | `/api/writing` | consegne del quaderno, con lo stato di sblocco e l'ultima prova: senza modello |
| POST | `/api/writing/:promptId` | confronta il testo con il modello: `verdict`, parole mancanti, modello e nota |
| GET | `/api/readings` | tutti i brani con corso, lezione e stato; la traduzione è vuota finché la lezione non è chiusa |
| GET | `/api/mistakes` | banca degli errori: esercizi sbagliati (senza soluzione), lezione di origine, `wrongCount` |
| POST | `/api/mistakes/:exerciseId` | rifà un esercizio della banca: correzione, `wrongCount` (`null` = uscito), conteggi |
| GET | `/api/challenge` | la sfida del giorno: dodici esercizi presi solo dalle lezioni già chiuse, scelti in modo stabile per utente e data |
| GET | `/api/dictation` | otto frasi da dettare, prese dai `listen_type` delle lezioni chiuse: la frase, la sua lunghezza in sillabe, corso e lezione di origine |
| POST | `/api/challenge` | corregge la sfida, aggiorna le statistiche del giorno e manda gli errori in banca; non tocca il percorso |
| GET | `/api/exams` | i cinque traguardi: lezioni chiuse, esercizi disponibili, se la prova è aperta e il risultato migliore |
| GET | `/api/exams/:level` | il foglio della prova: venti esercizi del livello, senza soluzione; la stessa prova finché non la si sostiene |
| POST | `/api/exams/:level` | corregge la prova, registra il punteggio migliore e manda gli errori in banca |
| GET | `/api/sync/export` | il profilo aperto (`scope=profile`) o tutti i profili (`scope=all`) in un file JSON |
| GET | `/api/sync/code` | il codice veloce: lezioni, ripassi e giorni di studio, compressi in una riga |
| POST | `/api/sync/preview` | cosa cambierebbe un file: esegue davvero il merge e torna indietro |
| POST | `/api/sync/import` | applica un file (`strategy: merge \| replace`) e apre il profilo se è uno solo |

## Come è organizzato il percorso

Ogni corso è una lista di unità, ogni unità una lista di lezioni. Una lezione
contiene punti di teoria, lessico ed esercizi di sette tipi:

- `jamo_choice` – riconoscere la lettera o la sillaba giusta;
- `block_build` – comporre una sillaba dai jamo;
- `type_hangul` – scrivere in coreano (tastiera su schermo inclusa);
- `reading_mcq` – leggere una parola e sceglierne il significato;
- `type_meaning` – tradurre in italiano;
- `order_words` – rimettere in ordine una frase, toccando le tessere;
- `fill_blank` – completare un buco in una frase, a scelta fra le opzioni o
  scrivendo la parola.

Gli ultimi due fanno *produrre* frasi, non solo riconoscere: sono quelli che
costano di più e sono anche gli unici due ammessi nel test di salto, dove
riconoscere una parola non basta.

Si supera con l'80% di risposte corrette. Il test di salto usa un sottoinsieme
fisso di cinque esercizi: chi lo passa marca la lezione come *saltata* e apre la
successiva, chi non lo passa torna agli esercizi completi. C'è anche il salto del
**corso** intero: dodici domande pescate una per lezione, sempre le stesse, e se
si superano tutte le lezioni del corso risultano chiuse. Ogni parola incontrata
entra nel ripasso a intervalli (SRS): le carte tornano dopo 1, 3, poi sempre più
tardi, e il giudizio dato decide di quanto. Dopo due ripassi andati bene la
parola smette di farsi solo leggere e chiede di essere scritta: lo studente vede
l'italiano, compone il coreano con la tastiera di jamo e la correzione usa la
stessa `compact` + unificazione dei jamo, quindi NFD e NFC valgono uguale.
Scriverla bene vale un "facile"; sbagliarla azzera i ripassi e la parola torna
da leggere, che è il passo giusto da cui ricominciare. Jamo sciolti e frasi
restano sempre da leggere: una frase non si scrive a memoria.

Il primo corso, `hangul`, copre l'alfabeto in otto lezioni: vocali e consonanti
di base, consonanti aspirate e tese, vocali composte, 받침, regole di lettura e
lettura di insegne e menu.

Il secondo, `grammatica`, porta dalle lettere alle prime frasi: copula
이에요/예요, particelle 은/는 e 이/가, presente cortese -아요/-어요, poi 을/를, 에
ed 에서. Il terzo, `lessico`, mette le parole dentro frasi usabili: famiglia,
presentazioni (nome, età, provenienza), cibo e bevande, numeri sino-coreani e
prezzi in won. Il quarto, `messaggi`, è il corso della scrittura di ogni giorno:
saluti in chat, i due registri (해요체 e 반말), una conversazione completa da
leggere, appuntamenti con 오늘/내일/몇 시 e una lezione finale che rimette tutto
insieme. È lì che si impara quando dare del tu e quando no. Il corso `lessico` si
è aperto con una unità nuova, *Muoversi in città*: mezzo con 로/으로 (버스로,
지하철로), tragitto con 에서 …까지, fermate e linee (정거장, 호선) e il pagamento
con 교통카드.

Il quinto, `a2`, alza il livello: passato in -았어요/-었어요, futuro in -(으)ㄹ
거예요, forma di rispetto 높임말 (-(으)시-, 께서, 드시다/계시다) e frasi legate con
-고, -지만 e -아서/어서. Il sesto, `capacita`, continua l'A2 con le forme che
dicono cosa si sa fare e cosa si è vissuto: -(으)ㄹ 수 있다/없다 (con la differenza
fra capacità, permesso e abilità imparata), -아/어 보다, -(으)ㄴ 적이 있다/없다,
-(으)ㄹ 때, la nominalizzazione con -(으)ㄴ/는 것 e le supposizioni con 것 같다.
Il corso `radici` è il corso delle radici che cambiano: ㄷ irregolare
(듣다 → 들어요), ㄹ (살다 → 사세요), ㅂ (춥다 → 추워요), ㅅ e ㅎ (낫다, 파랗다),
르 (모르다 → 몰라요), il registro formale -ㅂ니다/-습니다 e una lezione finale di
lettura su un avviso del centro culturale. Ogni lezione insegna la regola con le
forme vere, non con paradigmi astratti, e la chiude con esercizi di scrittura e
di romanizzazione.

Il corso `situazioni` (A2) raccoglie le frasi che servono sul momento, quando
la grammatica deve uscire subito: -고 있다 per ciò che si sta facendo,
-(으)면 안 되다 per il divieto, -ㄹ까요?/-ㅂ시다/-ㄹ래요? per proporre,
-(으)ㄹ게요 per offrirsi, -아/어 두다 per ciò che si lascia pronto,
-(으)ㄹ 뻔하다 per «c'è mancato poco» e -군요 per ciò che si scopre. Sette
lezioni, ciascuna con un brano breve e il lessico della situazione; il dialogo
«La sera prima di partire» le mette in fila in una scena sola, e tre consegne
del quaderno le fanno scrivere.

Il corso `pratica` (A2) è quello delle giornate storte: in farmacia per un
raffreddore, dal medico e al telefono per un'emergenza (112 e 119, con il
lessico che serve per farsi capire), e in casa quando qualcosa si guasta.
Insegna a dire cosa fa male e da quando, a chiedere un medicinale e le
istruzioni (식후에 드세요), a spiegare un guasto e a chiedere che venga qualcuno:
-아/어요 per la richiesta cortese, -고 per mettere in fila i sintomi, -(으)니까
per dare la ragione, -아/어야 하다 per l'obbligo e -겠- per la supposizione.
Ogni lezione ha un brano, il lessico della situazione e sette esercizi; tre
consegne del quaderno fanno raccontare la scena con parole proprie.

Il corso `b1` è fatto solo di testi da leggere:
l'annuncio di una stanza, il menu con le note in fondo, l'orario di un centro
culturale, il messaggio di servizio in ufficio, una recensione con la risposta
del locale, una notizia breve. Ogni lezione porta il brano in coreano con il
glossario delle parole difficili, e sotto gli esercizi di comprensione; la
traduzione italiana del brano arriva solo quando la lezione risulta chiusa.

Il corso `semi` è il corso dei contatori: 개 per le cose, 명 e 분 per le
persone, 마리 per gli animali, 권·장·대 per libri, fogli e veicoli, 잔·병·그릇·인분
per la tavola, 시·분 per l'ora, 살·층·호 per età, piani e stanze, 번·번째·씩 per le
volte, gli ordinali e «a testa». Insegna la cosa che i numeri da soli non dicono:
davanti al contatore il numero cambia forma (한 개, 두 명, 스무 살) e a volte
cambia sistema (세 시 ma 이십 분; 두 잔 ma 이 인분). Chiude con due letture vere,
uno scontrino e una prenotazione.

Il corso `discorsi` è il corso che insegna a non fermarsi alla prima frase:
condizione con -(으)면, concessione con -아/어도, causa con -기 때문에, immediatezza
con -자마자, contemporaneità con -는 동안, scopo con -(으)러 가다, domande
indirette con -(으)ㄴ/는지, stati con -아/어 있다 e favore con -아/어 주다. Ogni
lezione ha un brano, il lessico e dodici esercizi; il corso porta anche tre
dialoghi (un ritardo da spiegare, il mercato, un favore in classe) e tre consegne
del quaderno.

La prima lezione di ogni corso è sempre aperta, così chi ha già basi può entrare
da lì; le successive seguono l'ordine del corso.

Il corso `b2` porta in terreno avanzato ciò che prima restava fuori:
discorso indiretto (affermazioni, domande, ordini, inviti e richieste), -더라 e
-던 per ciò che si è visto di persona, passivo e causativo, la lettura di avvisi
e notizie, la concessione con -기는 하지만/-는데도/-더라도, le sfumature di
-잖아요/-거든요/-더라고요, il crescendo di -ㄹ수록 e lo scopo di -도록, e
l'ipotesi mancata di -았/었더라면. Ogni lezione ha una spiegazione in italiano,
esempi verificati, otto o nove esercizi e, dove serve, un brano da leggere.

Il corso `legami` (B1) è il passo che segue a `discorsi`: là si impara a unire
due frasi, qui a metterle in prospettiva. -는데 / -(으)ㄴ데 per lo sfondo e il
contrasto, -더니 e -았/었더니 per ciò che si è visto e ciò che si è fatto,
-(으)려고 하다 e -(으)려고 per l'intenzione e lo scopo (con -(으)러 quando il
verbo principale è un movimento), -게 되다 per il cambiamento che arriva dalle
circostanze, -아/어 놓다 e -아/어 두다 per ciò che si lascia pronto, -았/었던 per
il passato che non c'è più. Sei lezioni, ciascuna con un brano e sette o otto
esercizi, e tre consegne del quaderno.

Il corso `insidie` (B1) è quello che corregge l'italiano dentro il coreano: sei
lezioni, ciascuna su un'abitudine della nostra lingua. Il soggetto che diciamo a
ogni frase e che il coreano lascia cadere (e come si chiama qualcuno: nome + 씨,
선생님, perché «당신» non è il «tu» italiano); il tema 은/는 contro il soggetto
이/가, con i clitici «lo» e «ne» che in coreano non hanno una particella; le
particelle che nel parlato cadono e nello scritto restano; i tre «perché»
(-아/어서, -(으)니까, -기 때문에, con le radici che cambiano: 추우니까, 들으니까,
사니까); un passato che copre passato prossimo, remoto e imperfetto (-았/었어요,
-고 있었어요, -아/어 본 적 있어요, 방금); e il «che» quotativo (-ㄴ/는다고,
-다고, -(이)라고, -(으)ㄹ 거라고 생각해요). Ogni lezione ha un brano con la
traduzione che si apre a lezione chiusa e sette esercizi, e il dialogo «A casa di
Jieun» mette le correzioni in scena: tre consegne del quaderno le fanno scrivere.

Il corso `hanja` (B1) insegna a leggere le parole per pezzi. Tredici caratteri
cinesi che tornano di continuo — 학 學 «studiare», 생 生 «nascere», 국 國
«paese», 인 人 «persona», 수 水 «acqua», 일 日 «giorno», 시 時 «tempo», 전 電
«elettricità», 화 話 «parola», 차 車 «veicolo», 문 門 «porta», 장 場 «luogo»,
실 室 «stanza» — e per ognuno la famiglia di parole che ne è nata: 학교, 학생,
대학, 유학, 학원 sono tutte lo stesso pezzo di significato. Non si insegna a
scrivere i caratteri: si insegna a cercare la radice prima di cercare la parola.
Il rovescio della medaglia ha una sezione sua, perché è lì che si sbaglia: la
stessa sillaba può venire da caratteri diversi (수영 «nuoto» è 水, 수학
«matematica» è 數; 시간 «tempo» è 時, 시장 «mercato» è 市; 일기 «diario» è 日,
일월 «gennaio» è 一), e l'unico modo per non confonderli è guardare la parola
intera. Ogni lezione ha il lessico della famiglia, sette o otto esercizi e, dove
serve, un brano con la traduzione che si apre a lezione chiusa; la pagina
`/hanja` raccoglie tutte le famiglie in un indice cercabile e le rimette alla
prova con dieci domande.

Il corso `sokdam` (B1) raccoglie tredici proverbi e li legge come li legge un
coreano: prima l'immagine letterale, poi il senso, poi il momento in cui si
citano. Le parole che volano (발 없는 말이 천 리 간다, 낮말은 새가 듣고 밤말은
쥐가 듣는다, 호랑이도 제 말 하면 온다), i piccoli passi che diventano grandi
(티끌 모아 태산, 시작이 반이다, 고생 끝에 낙이 온다), gli errori e le
riparazioni tardive (원숭이도 나무에서 떨어질 때가 있다, 소 잃고 외양간
고친다, 등잔 밑이 어둡다) e le cose facili, impossibili o doppiamente
convenienti (누워서 떡 먹기, 하늘의 별 따기, 우물 안 개구리, 꿩 먹고 알
먹는다). Quattro lezioni, ciascuna con un brano, sette o otto esercizi e un
dettato; tre consegne del quaderno fanno usare i proverbi in una frase propria.
Le forme sono quelle attestate nei dizionari: 원숭이도 나무에서 떨어질 때가
있다 (non «떨어진다») e 꿩 먹고 알 먹는다, con la variante corrente 꿩 먹고 알
먹고.

In tutto: diciassette corsi, 118 lezioni, 1366 voci di lessico, 61 brani di
lettura, 24 dialoghi e 42 consegne di scrittura. Il dizionario consultabile
arriva a 1539 voci perché comprende anche le parole dei gloss, che sono quelle
che si incontrano leggendo.

La pagina **Coniuga** (`/coniuga`) è il ponte fra il dizionario e le lezioni:
si scrive la voce intera (먹다, 살다, 모르다) e si vedono le nove forme che il
percorso insegna — presente, passato, causa, collegamento, contrasto, formale,
futuro e i due modificanti — con la romanizzazione e l'ascolto. Accanto c'è la
classe della radice (regolare, ㄷ, ㄹ, ㅅ, ㅂ, ㅎ, 르, ㅡ, 하다) con la regola che
spiega perché le forme sono proprio quelle. Le forme vengono da un motore
(`packages/engine/src/conjugate.ts`) fissato da test che riportano i paradigmi
verificati voce per voce: dove una classe non permette di dare una forma con
sicurezza, la pagina scrive «—» invece di inventarla.

## Il piano della settimana

Sopra ai corsi, la home mostra il piano di oggi: tre cose al massimo, ordinate
per urgenza. Prima la lezione che apre il percorso, poi le parole in scadenza,
poi il quaderno; la conversazione prende il posto che resta quando la giornata è
leggera, cioè quando c'è al massimo un altro compito. Sotto, una riga dice come
sta andando la settimana.

- Il **quaderno** compare quando c'è almeno una consegna aperta e non ancora
  scritta, e sparisce appena si scrive un testo: una consegna al giorno basta, e
  non ha senso chiedere due volte la stessa cosa nella stessa giornata. La
  consegna si apre quando la lezione che insegna quelle parole è passata o
  saltata, quindi anche un corso saltato la fa entrare nel piano.
- L'**obiettivo** sono i giorni di studio da chiudere fra lunedì e domenica. Lo
  sceglie lo studente nella pagina dei progressi, da 1 a 7; l'app non lo
  impone e non lo cambia da sé.
- Un giorno conta quando si fa almeno un esercizio, un ripasso **o** un testo nel
  quaderno: chi passa la giornata solo sulle parole in scadenza, o solo a
  scrivere, ha studiato, e lo streak non si rompe.
- Date in UTC, settimana da lunedì, `daysLeft` comprende oggi.
- Quando non c'è niente in scadenza il piano non inventa compiti: resta sulla
  riga della settimana, che è la cosa vera da sapere.

## La sala di lettura

I brani non vivono solo dentro la loro lezione. `/letture` li raccoglie tutti —
trentaquattro, dai primi testi in hangul alle letture B2 — nell'ordine del
percorso, con il livello e la lezione di provenienza accanto.

- Si filtra per livello e si cerca nel coreano, nel titolo, nel glossario e
  nella traduzione: `교통` trova i brani che parlano di trasporti anche se la
  parola non è nel titolo.
- Ogni parola resta cliccabile come nella lezione, e il brano intero si può
  ascoltare con la voce coreana.
- La traduzione segue la regola della lezione, non quella della pagina: arriva
  dal server solo per i brani di lezioni superate o saltate. Anche la vista del
  corso (`/api/courses/:slug`) applica la stessa regola, così la traduzione non
  esce da nessuna rotta laterale.
- Il glossario è chiuso in un `<details>`: chi legge vuole il testo, non due
  elenchi sotto ogni brano.

## Conversazione

I dialoghi non sono generati a runtime: sono copioni scritti a mano in
`packages/curriculum/data/dialogues.json`, con le battute dell'interlocutore e
quelle dello studente. Si risponde scegliendo fra le opzioni o scrivendo in
Hangul con la tastiera su schermo: la stessa `gradeExercise` degli esercizi
accetta le varianti previste.

- Il coreano delle battute ancora da recitare non arriva alla pagina: si vede
  la consegna in italiano, e la battuta compare solo dopo la risposta.
- Con il corso `messaggi` sono arrivati due dialoghi nuovi: una chat per
  organizzare lo studio (`chat-serale`) e un invito a cena in 반말
  (`invito-cena`), entrambi legati alle lezioni di quel corso.
- Con il corso `situazioni` è arrivato `prima-di-partire`: la sera prima di un
  viaggio, dove -고 있다, -아/어 두다, -(으)면 안 되다, -(으)ㄹ게요 e -군요 servono
  tutti nella stessa scena.
- Alcuni dialoghi sono legati al percorso (`after: {courseSlug, lessonId}`): si
  aprono quando quella lezione è superata o saltata. Finché è chiusa, l'elenco
  mostra "in chiusura" con il link alla lezione da fare, la pagina del dialogo
  mostra la strada invece della prima battuta, e `/answer` risponde `409`.
- Dopo due errori sulla stessa battuta la forma viene rivelata e si prosegue con
  quella: nessuno resta bloccato in un dialogo.
- A dialogo finito le frasi entrano nella coda dei ripassi; `Ricomincia` azzera
  il progresso di quel dialogo, non le carte già raccolte.
- Il conteggio "al primo colpo" distingue una battuta saputa da una appena
  copiata: è il numero che compare a fine dialogo.

## Quaderno

Gli esercizi chiedono di riconoscere; il quaderno chiede di produrre. Ogni
consegna è un compito breve in italiano («Scrivi "Sono uno studente."») e la
risposta è una frase in coreano che scrivi tu, con la tastiera o incollando.

Una frase libera non si corregge con una regola, e qui non c'è nessuna AI: il
patto è un altro, ed è dichiarato allo studente.

- **Il modello arriva dopo l'invio.** `GET /api/writing` non contiene `model`,
  `must` né `notes`: prima si scrive, poi si guarda. Diversamente sarebbe
  dettato.
- La risposta porta un verdetto, non un voto: `model` (la frase è quella),
  `close` (le parole ci sono, la forma no: somiglianza ≥ 0,6) e `far` (manca
  qualcosa o è un'altra frase). Con il verdetto arrivano le **parole mancanti**
  e una nota di grammatica sul punto che quella consegna insegna.
- Il confronto è mostrato affiancato — il tuo testo e il modello — perché la
  differenza è il materiale di studio.
- Le consegne sono trenta, tre per corso, in
  `packages/curriculum/data/writing.json`. Ognuna cita la lezione che insegna
  quelle parole e si apre quando quella lezione è superata o saltata.
- Il contenuto è validato da `npm run content:check`: il modello deve contenere
  Hangul, ogni parola obbligatoria deve comparire nel modello, e le varianti non
  possono ripetersi a meno di spazi e punteggiatura. Una consegna impossibile
  non arriva in produzione.
- Ogni invio si salva in `writing_entries` e conta come giornata di studio
  (`daily_stats.writing`), perché una serata passata a scrivere è studio come
  una serie di ripassi.

## Errori

Il ripasso SRS lavora sulle parole; nessuna delle altre pagine guarda a quello
che **questo** studente ha sbagliato. La banca degli errori lo fa: ogni risposta
sbagliata in una lezione entra in `exercise_mistakes`, e resta lì finché non la
si azzecca.

- Si popola da sola: `recordAttempt` aggiorna la banca dentro la stessa
  transazione che registra il tentativo, quindi una lezione promossa e la sua
  banca non possono raccontare cose diverse.
- Il conto per esercizio (`wrong_count`) distingue la distrazione dall' errore
  vero: la pagina scrive «sbagliato tre volte» e non finge che sia la prima.
- Azzeccarlo lo toglie dalla banca; sbagliarlo di nuovo alza il conto. Non c'è
  voto e non si sblocca nulla: è manutenzione, non un esame.
- Il **test di salto** non entra in banca, né quello della lezione né quello del
  corso: è una prova di posizionamento, e chi salta di proposito non deve
  ritrovarsi dodici esercizi da rifare come punizione.
- Gli esercizi si ricostruiscono dal curricolo con `findExercise(id)` — gli id
  sono unici in tutto il curricolo — e tornano al client **senza soluzione**,
  come in lezione: la correzione passa dalla stessa `gradeExercise`.
- Rifare un errore conta fra gli esercizi del giorno (`daily_stats.exercises`),
  così la banca non è tempo sottratto all'abitudine.
- La barra in alto mostra quanti esercizi aspettano, e la home lo dice con un
  link: una banca piena che nessuno vede è una banca che non serve.

## Sfida del giorno

Le lezioni chiudono un argomento alla volta; la sfida li rimescola. È un ripasso
breve, dodici domande, che non sostituisce il percorso ma lo tiene vivo nei
giorni in cui non c'è voglia di aprire una lezione nuova.

- Il serbatoio sono **solo le lezioni già superate o saltate**: la sfida non
  anticipa mai grammatica che lo studente non ha ancora incontrato.
- La scelta è deterministica per utente e giorno (`FNV-1a` sul seme
  `utente:data`): la stessa sfida resta identica se si ricarica la pagina, e
  domani ne arriva un'altra. Al massimo due esercizi per lezione, così non
  diventa il ripasso di una sola lezione.
- Non tocca `lesson_progress`: una sfida andata male non abbassa il voto di una
  lezione e non sblocca né blocca nulla. Aggiorna però le statistiche del giorno
  (`daily_stats.exercises`) e, per ogni errore, la banca degli errori — la
  stessa manutenzione della pagina Errori.
- Le domande arrivano al client con corso e lezione di origine, così dopo la
  correzione si può tornare a rileggere il punto giusto invece di fidarsi della
  memoria.
- Finché non c'è nemmeno una lezione chiusa la pagina lo dice e rimanda alla
  prima lezione, invece di mostrare una sfida vuota.

## Dettato

La sfida chiede di riconoscere; il **dettato** (`/dettato`) chiede di separare
due cose che leggendo sembrano una sola: sentire una frase e saperla scrivere.
Arriva dalle lezioni già chiuse — sono le stesse frasi degli esercizi
`listen_type` che lo studente ha già incontrato — così non anticipa nulla e non
è un indizio su una lezione aperta. Ogni lezione chiusa ha il suo dettato: le
prime lezioni dell'alfabeto dettano una parola, le altre una frase intera.

- La voce è quella del browser (`speechSynthesis`), la stessa dei pulsanti di
  pronuncia: se manca una voce coreana la pagina lo dice e offre invece la
  frase da leggere per qualche secondo e riscrivere a memoria.
- Il confronto ignora spazi e punteggiatura: sotto dettatura una virgola non è
  un errore di coreano.
- Non tocca `lesson_progress`, non aggiorna `daily_stats` e non manda niente in
  banca: è un esercizio di ortografia, non un voto. Alla fine restano elencate
  le frasi sbagliate, con il pulsante per riascoltarle e il collegamento alla
  lezione da cui vengono.
- Le frasi ripetute in lezioni diverse compaiono una volta sola; ogni lezione
  che ha un dettato contribuisce al mazzo, e il conto in cima dice da quante
  lezioni chiuse sta pescando.

## Traguardo

La sfida tiene vivo il ripasso; il **traguardo** risponde a un'altra domanda:
«a che punto sono?». È una prova di livello — Pre-A1, A1, A2, B1, B2 — che
raccoglie venti domande dalle lezioni già chiuse di quel livello e chiede 75
per essere superata. Non è un certificato e la pagina lo dice: serve a capire
cosa è solido e cosa va riletto.

- Si apre quando **metà delle lezioni del livello è chiusa** (almeno quattro) e
  ci sono abbastanza esercizi da pescare: venti domande senza ripetizioni. Prima
  la scheda mostra quante lezioni mancano, invece di nascondere la prova.
- Le domande vengono **solo da quel livello**, al massimo due per lezione, con
  la stessa scelta deterministica della sfida (seme `utente:livello:giorno`):
  ricaricare la pagina non cambia il foglio, e ogni tentativo ne genera uno
  nuovo.
- Non ci sono aiuti né spiegazioni durante la prova: si risponde, si può
  tornare indietro, si consegna. Il tempo si vede ma non è un limite.
- La correzione passa dalla stessa `gradeExercise`; gli errori finiscono nella
  banca e le statistiche del giorno contano, ma **`lesson_progress` non si
  tocca**: un traguardo andato male non chiude né riapre lezioni.
- Si conserva il **punteggio migliore** con il numero di tentativi e la data
  del primo superamento. Il risultato elenca le risposte sbagliate con la
  lezione di origine, così «dove tornare» è un link e non un consiglio.
- Un livello senza corsi nel curricolo resta fuori dalla pagina: meglio non
  mostrarlo che mostrarlo vuoto.

## Parole fragili

Il calendario SRS ha un difetto che si vede solo dopo qualche settimana: una
parola sbagliata due volte torna il giorno dopo, ma se la si sbaglia ancora il
passo successivo può essere di una settimana. La pagina dei ripassi tiene quindi
un elenco a parte, delle parole che **hanno già ceduto almeno due volte**
(`lapses >= 2`), e permette di riprenderle oggi.

- L'elenco è ordinato dalla più fragile (più errori, poi scadenza più vicina) e
  mostra il coreano con il significato e la romanizzazione: qui non si indovina,
  si riconosce. La correzione, quando la carta torna in coda, è la solita.
- «Riprova oggi» sposta solo la scadenza a oggi (`due_at = today`): non tocca
  `ease`, `interval_days` né `lapses`. Se la parola si sa, il ripasso la rimanda
  come qualsiasi altra; se non si sa, il lapse sale e resta nell'elenco.
- Ripassarla bene non cancella gli errori passati, perché il conto dice quanto
  quella parola è costata, non se l'ultima volta è andata bene.
- Compare sotto la coda quando non c'è più niente in scadenza (o quando la coda
  è finita): è lì che lo studente ha tempo per una parola che non è ancora
  scaduta.

## Buy me a coffee

CiaoCorea è gratis, non ha pubblicità e non profila nessuno: i progressi
restano nel browser di chi studia, e nessun dato esce da lì. Dietro c'è una
persona sola, che scrive le lezioni, controlla le parole una per una e aggiusta
il codice nel tempo libero.

Se il portale ti ha risparmiato qualche serata di materiale in inglese e vuoi
che continui a crescere, puoi offrirmi un caffè.

[![Sponsor su GitHub](https://img.shields.io/badge/Sponsor_su_GitHub-blastbeng-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/blastbeng)
[![Offrimi un caffè con PayPal](https://img.shields.io/badge/Offrimi_un_caff%C3%A8-PayPal-00457C?logo=paypal&logoColor=white)](https://www.paypal.com/donate/?hosted_button_id=W8JMMLVY3G62C)

Il pulsante **Sponsor** che GitHub mostra in cima a questa pagina apre le due
strade: **GitHub Sponsors**, per chi vuole un sostegno ricorrente, e **PayPal**,
per un caffè una volta sola. Non sbloccano niente: CiaoCorea resta completo e
identico per tutti. Servono a pagare il dominio, le ore di revisione delle
lezioni e, ogni tanto, un caffè vero.

Grazie a chi studia qui: è già il motivo per cui il sito esiste.
