# FitTracker PRO

App web (PWA) per allenamento, alimentazione e progressi fisici, in italiano e inglese.
Si installa sul telefono come una vera app e funziona anche offline.

👉 **Apri l'app:** https://snafma.github.io/fittracker-pro/

Versione attuale: **build-SESSION132-BOOT**

## Funzionalità

### Allenamento
- **Giro completo (S132)**: controllate con schermate tutte le pagine (Home, Allenati, allenamento in corso/serie/recupero/fine, Dieta, Progressi, Configurazione, Profilo, Coach, Invita, Spesa, Classifica, Altro, registrazione e domande). Corretti: Progressi › Allenamenti vuoto (il messaggio «Nessun dato» veniva nascosto insieme al resto), pulsante «Analisi» a fine allenamento (testo che andava a capo; ora apre Progressi › Allenamenti), benvenuto con figura anatomica al posto dell'omino.
- **Pulizia (S131)**: tolte con un analizzatore JS (acorn) 37 funzioni `window.*` mai chiamate o sovrascritte senza essere riusate (vecchio `getTourSteps`, `renderShare`, `buildWeeklyPlan`, condivisioni vecchie, `logWeight`/`logSleep` vecchi, ecc.); circa 42 KB in meno. I vecchi test sul testo del tour vecchio ora controllano il tour attuale.
- **Sfide e medaglie (S130)**: `__challenges(mese)` riscritta: sempre gli allenamenti del mese (3,6 × sessioni, ~85% del piano) + 4 sfide scelte ogni mese in modo diverso (seme = mese) tra passi, acqua, pesate, volume (+5% sul mese prima), cardio/attività, «Cosa vuoi fare?», misure, calorie, pasti segnati. `__chAward` salva le medaglie come `{d, t, ic}` (le vecchie solo data restano leggibili) e chiama `__celebrate` → `#celeb` a schermo intero con coriandoli e medaglia, chiuso solo dall'utente (più medaglie in fila). Nelle sfide c'è lo storico di tutte le medaglie con la data. **Correzione**: `medals`, `setLog` e `remDismiss` ora vengono salvati online (prima si perdevano e la medaglia poteva essere rifesteggiata).
- **Allenati ordinato e pagina ferma sotto i fogli (S129)**: un solo blocco `__postRender` divide Allenati in sezioni (`.wk-sec`: Oggi, Le tue schede, Cardio e attività, La tua settimana) e trasforma ogni sezione tranne Oggi in una lista compatta (`.wk-list` con righe `.wk-row`, senza l'elenco esercizi; la nota del cardio extra è piccola, il riquadro vuoto delle attività è nascosto). Con un foglio o una finestra aperta (`.sh-ov`, `#qwSheet`, documenti, tour, Altro, QR, modifica obiettivi) il body diventa fisso (`sheet-open`) e alla chiusura torna alla stessa posizione: su iPhone scorre solo il foglio. Figure dei muscoli più piccole (78×152, in allenamento 96×180).
- **Allenamento in stile Nike (S128)**: in `.wo` (hook `__postRender`) intestazione su due righe (pulsanti tondi in alto, nome grande sotto), `#woSeg` avanzamento a segmenti al posto della barra `.bw`, `#woFig` con `muscleSvg` dell'esercizio corrente prima di partire (fase `ready`, non in riscaldamento/defaticamento); in quel caso la figura in «Come si fa» (`.ht-mus`) non viene ripetuta.
- **Figure anatomiche (S127)**: nuovo file `body_svg.js` (come `food_db.js`, caricato a parte): figure uomo/donna fronte/retro con i muscoli separati, dati MIT di react-native-body-highlighter (licenza nel file). Si rigenera con `node _dev/gen_body_svg.js <cartella pacchetto npm> ../body_svg.js <bbox.json> <articolazioni.json>`. `__bodyFig({sx, side, hl:{muscolo:colore}, lv, crop})` disegna la figura; `lv` 0–5 = grasso corporeo (più larga, muscoli meno separati, pancia). Usata in: domande iniziali (`.ob-bt`, due gruppi da 6: come sei oggi / come vuoi diventare, `__obPick`), card di oggi in Home (`__heroArt(id)` con i muscoli della scheda), `muscleSvg(cat, side, mus)` (fronte e retro, principali e secondari dal testo `mus`), mappa dei muscoli in Allenati, zona del dolore (punti sulle articolazioni da `BODY_SVG[sx].front.j`). Tolte le vecchie figure stilizzate.
- **Privacy, termini e consensi (S126)**: documenti in `DOCS` (informativa privacy, termini d'uso, avvertenza sulla salute; IT/EN) con versione `LEGAL_V` (oggi `2026-12-01`). Registrazione: tre spunte obbligatorie (16 anni, termini + informativa + avvertenza, consenso esplicito sui dati di salute art. 9.2.a) prima di «Crea account»; `doReg` blocca senza spunte o con età < 16; il consenso va in `ft_legal_pending` e poi in `ST.p.legal` (versione, data, voci) come prova. Chi è già registrato o ha una versione vecchia vede `#lgGate` (non chiudibile: accetta o esce). Coach e funzioni AI: consenso a parte chiesto al primo invio (avvolto `fetch` solo per l'indirizzo AI), revocabile dal lettore (`ST.p.legal.ai`). Lettore `#lgView` a schermo intero con intestazione e schede fisse e solo il testo che scorre (`.lg-bd`, `overscroll-behavior:contain`); da Profilo › Privacy «Privacy, termini e consensi». L'export JSON include i consensi. Tolto il vecchio riquadro disclaimer e «Rivedi banner privacy». **Per cambiare i documenti: modifica i testi e aggiorna `LEGAL_V`, così tutti li riaccettano.**
- **Cosa vuoi fare? (S125)**: card `#qwCard` in Allenati sotto la scheda di oggi, foglio `#qwSheet` (stato `ST.qw`: zona, durata, casa/palestra, intensità). `__qwBuild` sceglie gli esercizi da `EX` per categoria (prima i multiarticolari; a casa solo `home !== false`), quanti ne entrano nel tempo con `__qwCount` (~1,5 min a serie + 5 min riscaldamento). Salvato in `ST.p.quickWo` con id `cw_quick` e avviato con `startWo`: `buildWorkout` lo trova come una scheda personale, quindi registro, volume, kcal, record e sfide sono contati come sempre. Cardio → sessione `CARDIO`. Tolto il promemoria dell'acqua dalla Home (resta la casella acqua).
- **Barra e pagine (S124)**: un `__preRender` riporta in cima prima di disegnare una vista nuova (su iPhone lo scroll dopo il disegno su una pagina più corta spostava la barra fissa); `.content` alta almeno lo schermo; bottoni della barra ad altezza fissa.
- **QR, grafici, pasti (S124)**: tocco su `#shQr` → `#qrFull` a schermo intero, altro tocco lo chiude. Filtro grafici «Tutto» (`setChartFlt(99999)`): i dati sono pochi (un punto al giorno), quindi si mostrano dall'inizio senza problemi, come le altre app («Tutto/All»). In Home il pasto fatto o saltato non mostra più i cibi.
- **Obiettivi coerenti e «e adesso?» (S124)**: nelle domande «Tonificare» oltre l'8% del peso (min 5 kg) viene bloccato con il pulsante «Passa a Perdere grasso»; si salva `p.goalKind`. A obiettivo raggiunto la Home mostra `#goalNext`: «Mantenere il peso» (`p.keepGoal`: mantenimento finché resti entro ±1,5 kg), «Mettere muscolo» o «Nuovo obiettivo» (`__obEdit(goal)`).
- **Calorie sul ritmo (S123)**: in `calcMacros` il vecchio −500/+300 fisso diventa `__goalDelta(peso, p)`: ritmo necessario per arrivare a `p.g` entro `p.targetD` (1 kg/sett ≈ 1100 kcal/giorno), limitato in definizione tra 0,25 kg/sett e lo 0,7% del peso (max 1 kg; deficit 275–850 kcal) e in massa allo 0,25% del peso a settimana (surplus 150–400 kcal). Obiettivo raggiunto → mantenimento (delta 0). BMR Mifflin-St Jeor e moltiplicatori di attività invariati; restano il minimo 22 kcal/kg e l'adattamento settimanale. `calcMacros` restituisce anche `goalDelta`, `goalRate`, `keep`; la spiegazione in Dieta usa `__goalExplain`.
- **Rivedi i tuoi obiettivi (S123)**: in Configurazione › Programma la card «I tuoi obiettivi» apre le domande della registrazione in modifica (`__obEdit`, finestra `#obEditWrap`); «Salva gli obiettivi» (`__obSaveEdit`) aggiorna solo i campi del programma e il profilo, senza toccare schede, storico o impostazioni (se cambi tra definizione e massa riparte da oggi).
- **Tocchi istantanei e cibi in vista (S122)**: `save()` ora ridisegna subito e poi salva online (`saveU`); ridisegna di nuovo solo se sono arrivati dati da un altro dispositivo (`__mergeRemote`). Prima il ridisegno aspettava la rete, e Fatto/Salto/Annulla sembravano non funzionare. `__mealItems(id)` restituisce i cibi del pasto (piatto scelto o pasto personalizzato): in Home sostituiscono "vedi dettaglio cibi", nella Dieta compaiono sotto il nome del piatto.
- **Progressi semplici (S121)**: pillole ridotte a 4 (Corpo · Allenamenti · Record · Calendario). Corpo: il peso di oggi grande (`#bodyHero`, al posto dei 4 riquadri), variazione dall'inizio e kg al traguardo, poi grafico, foto, composizione e una riga «Misure» (`#bodyMeas` → pagina misure con "‹ Torna a Corpo"); tolti il volume e il link alle vecchie Statistiche Pro. Allenamenti: riepilogo, volume, statistiche, diario e riga «Confronta periodi» (vista compare con "‹ Torna ad Allenamenti").
- **Come si fa (S120)**: nell'allenamento le sei righe espandibili (cos'è, esecuzione, tips, errori, muscolo, respirazione) e il link video diventano una sola sezione «📖 Come si fa» (`toggleWorkoutSec('howto')`) con figura dei muscoli, passi, consigli ✓ ed errori ✕ nella stessa lista, respirazione e video.
- **Superserie (S119)**: nell'editor delle schede personali (`__cwRowExtra`) "🔗 Superserie con il prossimo esercizio" imposta `ss` sull'esercizio (coppie di 2). `buildWorkout` per le schede `cw_` trasforma la coppia in un gruppo del motore circuiti (`circ` con `ss: true`, 10 s per cambiare, recupero = recupero dell'esercizio); intestazione "SUPERSERIE · SERIE n/N".
- **Promemoria intelligenti (S119)**: `__reminder()` sceglie un solo promemoria per volta (allenamento di oggi dopo le 16, peso da 5+ giorni, nessun pasto dopo le 14, meno di 4 bicchieri dopo le 15, foto progressi da 28+ giorni); riga sotto l'intestazione della Home con azione e ✕ "non oggi" (`ST.remDismiss`).
- **Sfide del mese (S118)**: `__challenges(mese)` crea le sfide dal piano (allenamenti = 4 × sessioni, passi = 20 × obiettivo giornaliero, 20 giorni con 8 bicchieri, 8 pesate, 15 giorni nelle calorie ±10% se la dieta è attiva). Riga in Home sotto la griglia OGGI (`#homeCh`), dettaglio in finestrella; medaglie in `ST.medals["AAAA-MM:id"]` con avviso una volta sola.
- **Immagini da condividere (S118)**: 1080×1920 disegnate su canvas: fine allenamento (`__woShare`, se il canvas manca resta il testo) e prima/dopo dalle foto progressi (`__ppShare`). Condivisione di iPhone con file, altrimenti download.
- **Ritocchi (S117)**: card obiettivo in Home solo con i dati (tolte figure e foto, che restano in Progressi); in Altro AI Coach e Lista della spesa compaiono solo con l'alimentazione attiva (con la dieta spenta il Coach è nella barra in basso).
- **Pulizia (S116)**: le sessioni dalla 102 in poi non avvolgono più `render` una dentro l'altra (13 involucri). C'è un solo aggancio, installato nel blocco S102: le funzioni da eseguire prima del disegno vanno in `window.__preRender`, quelle dopo in `window.__postRender` (eseguite in ordine, ognuna protetta da try/catch). **Per le nuove sessioni usare questi due elenchi invece di avvolgere `render`.** Tolte anche frasi del coach non più usate.
- **Obiettivo in Home (S115)**: la card «Progresso obiettivo» diventa «Il tuo obiettivo» (`__goalCard`): kg mancanti, % fatta, partenza → oggi → obiettivo, stima della data al ritmo delle ultime 3 settimane (o data obiettivo), prima e ultima foto progressi affiancate oppure le figure oggi/obiettivo (livelli salvati dalla registrazione in `ST.p.figNow/figGoal`, altrimenti stimati da BMI). Tocco → Progressi › Corpo.
- **Correzione chat coach (S114)**: le pillole del Coach sostituiscono solo la riga delle linguette (prima, nella Chat, sparivano anche messaggi e campo di testo); con la barra in basso l'altezza della chat si riduce perché il campo resti visibile.
- **Riordino (S113)**: Allenati con la scheda di oggi in cima e le altre subito sotto (mappa dei muscoli in fondo, tolta la riga del titolo doppio); Profilo a pillole Account · Privacy · Novità · Elimina account (`ST.pfView`); in Home l'intestazione saluta ("Buongiorno, Nome") invece di ripetere peso e chili mancanti; in Progressi › Allenamenti senza dati resta solo "Nessun dato".
- **Tour nuovo (S113)**: `getTourSteps` riscritto in 7 passi sulla nuova struttura (Benvenuto, Home, Allenati, Dieta, Progressi, Altro, il piano si adatta).
- **Tabella delle serie (S112)**: negli esercizi di forza i pallini delle serie diventano una tabella (`__setTable`): serie fatte con peso × ripetizioni e ✓, quella di adesso evidenziata, le successive con il peso consigliato. I valori di ogni serie si salvano in `ST.setLog[data][esercizio]` (ultimi 14 giorni).
- **Progressi senza doppioni (S111)**: le pillole Corpo, Allenamenti e Calendario usano la stessa pagina (`ST.tab='body'`, `ST.bodyView` = body / wo / cal) mostrando solo le schede giuste; Allenamenti aggiunge in cima `renderStatsOverview()`. I vecchi `ST.statsView` overview/calendar portano lì. Confronta e Record restano nelle statistiche.
- **Configurazione e Coach a sezioni (S111)**: in Configurazione pillole Programma · Allenamento · Coach e suoni · Alimentazione · Notifiche · Integrazioni · App (`ST.setView`, `__setGo`), una sezione alla volta; spariscono "Naviga rapidamente" e le intestazioni di sezione. La ricerca apre da sola la sezione giusta. In AI Coach le linguette diventano pillole.
- **Schermata Altro (S110)**: con la barra in basso, "Altro" (e `toggleDrawer`) apre `#ftMore` a tutto schermo invece del menu laterale: profilo in alto, "Cerca una funzione", gruppi Allenamento e salute (Coach, Lista della spesa, Classifica) e App (Configurazione, Profilo, Invita un amico, Rivedi il tour), Esci, versione. Si chiude con ✕, scegliendo una voce o toccando un'altra voce della barra.
- **Correzioni (S109)**: titoli delle pagine senza a capo a metà parola; schede in Allenamento con la durata sempre indicata (prima "undefined min" se mancava).
- **Dieta stile app di alimentazione (S108)**: il "Bilancio del giorno" diventa un anello (`__dietSummary`: kcal rimaste al centro, mangiate e obiettivo ai lati, barre di proteine/carboidrati/grassi da `ST.nutri[d]` e `calcMacrosForToday`). "Menu della giornata" → "PASTI DI OGGI": ogni pasto è compatto con una riga riassuntiva (piatto scelto e kcal), aperto solo quello dell'ora (`__mlOpen`, `__mlToggle`), il pasto fatto si chiude da solo. Ordine: riepilogo, pasti, aggiungi cibo, sgarro, settimana, come calcoliamo. "I tuoi soliti": i primi 3 + "Mostra altri".
- **Ritocchi (S108)**: con la barra in basso la barra in alto non ripete il titolo e non mostra il ☰; titoli lunghi che si adattano allo schermo; in Allenamento niente titolo doppio; mappa muscoli con una sola freccia.
- **Barra in basso (S107)**: `#ftTab` fuori da `#app`, ridisegnata a ogni render: Home · Allenati · Dieta (Coach se la dieta è spenta) · Progressi · Altro (apre il menu laterale). Nascosta durante l'allenamento, nella registrazione e con la tastiera aperta; i messaggi a comparsa in basso vengono alzati sopra la barra.
- **Progressi unico (S106)**: Progressi (`body`), Misure (`measures`) e Statistiche PRO (`stats`) sono una sola voce di menu. Intestazione "PROGRESSI" con pillole Corpo · Misure · Allenamenti · Confronta · Record · Calendario (`__pgGo`); spariscono dal menu Statistiche PRO e Misure e le linguette interne delle statistiche. I vecchi collegamenti (`ST.tab='stats'`, `'measures'`) continuano a funzionare.
- **Intestazioni (S106)**: tutte le pagine hanno il titolo grande e pulito (niente riquadro colorato né icona).
- **Home senza doppioni (S105)**: tolti "Inserimento rapido" e "Oggi in numeri" (resta solo il pulsante Sport outdoor). Un'unica griglia **OGGI** (`__homeGrid`, id `home-kpi`): peso, kcal mangiate (o settimana se la dieta è spenta), kcal bruciate (→ Statistiche), acqua (+ diretto), passi, sonno. Il tocco apre una finestrella (`__qe`) con un solo campo grande che usa `quickLogW/P/S` e `logWater`. Ordine: intestazione, coach, card di oggi, griglia, sport, obiettivo, composizione.
- **Stile unico (S105)**: pulsanti principali a pillola con testo pieno, card piatte (senza ombre e sfumature), finestre con angoli più morbidi.
- **Foto progressi (S104)**: card in Progressi; foto ridotte a 900 px (jpeg) e salvate solo sul telefono in IndexedDB (`ft_photos`, una per utente), mai su Firebase. Confronto prima/dopo con data, peso del giorno e differenza; si scelgono due foto toccando le miniature; si eliminano con 🗑.
- **Dolori sulla figura (S104)**: nella finestra "Segnala infortunio" una figura con i punti toccabili (spalle, gomiti, polsi, schiena, ginocchia, caviglie) e cosa viene tolto dal piano.
- **Fine allenamento (S104)**: settimana a pallini (fatti / previsti) e "Condividi l'allenamento" (condivisione di iPhone o testo copiato).
- **Giornata no (S103)**: tasto in Home sotto la card di oggi (`ST.lightDay`): una serie in meno sugli esercizi di forza, carichi suggeriti −15%; le serie registrate quel giorno sono marcate `dl` e non contano per la progressione (come lo scarico).
- **Mappa dei muscoli (S103)**: in Allenamento, figura davanti/dietro con i gruppi allenati negli ultimi 7 giorni (arancio = in recupero, ieri/oggi; lime = allenato e pronto; grigio = da allenare), da `ST.wHistory` e `EX[id].cat`.
- **Adattamento visibile (S103)**: il riepilogo della domenica aggiunge «Ho cambiato il piano: ±kcal e ±cardio. Motivo: …» (da `analyze`), oppure «Il piano resta uguale».
- **Suggerimenti per sezione (S103)**: chi si registra con le nuove domande non vede più il tour lungo (`tourCompleted`), ma un suggerimento chiudibile la prima volta che apre Allenamento, Dieta, Progressi, Misure, Statistiche e Coach (`ST.p.tipsOn`, `ST.p.tipsSeen`). Il tour resta in Profilo › Rivedi tour.
- **Nuova registrazione (S102)**: una domanda per schermata (benvenuto → obiettivo → dati → figure "oggi / obiettivo" con peso obiettivo proposto → allenamento → alimentazione → traguardo con curva del peso → piano). L'account si crea alla fine: il modulo di registrazione arriva già compilato con peso, altezza, età e sesso, e dopo l'accesso il programma si crea da solo (`__obFinish`, stessi campi della vecchia configurazione). Risposte salvate sul telefono (`ft_ob_v1`); un telefono già usato apre direttamente il login (`ft_known_v1`). Un account senza programma vede le stesse domande. `window.__obOff = true` ripristina i vecchi moduli (usato dai test).
- **Home stile Nike (S102)**: card grande dell'allenamento di oggi in alto (tocco = INIZIA), riquadri 2×2 più leggibili sotto le card di oggi.
- **Serie (S102)**: se i valori sono quelli dell'ultima volta, l'app lo dice: basta confermare.
- **Coach più vivo (S101)**: frasi varie mai ripetute di fila, tono più energico (motivazione) o più calmo (respirazione); parla quasi sempre: durante la serie (~8 s), nel recupero (esercizi mancanti, % fatta, peso suggerito), nel cardio (minuti fatti/mancanti, ultimo minuto, 10 secondi, oltre il tempo). Le pause di lettura (`|`) non compaiono nel testo. Tocco sull'avatar: silenzio in allenamento.
- **Coach in Home (S101)**: con la modalità coach attiva resta visibile in Home; toccandolo dice com'è la giornata (allenato/riposo/da fare, kcal bruciate).
- **Kcal bruciate in Home (S101)**: il riquadro STREAK diventa 🔥 KCAL bruciate oggi = allenamenti + sport outdoor + passi (passi × 0,00055 × peso); il tocco apre Statistiche (`__burnToday`).
- **Scarico ovunque (S100)**: in settimana di scarico le serie restano quelle dello scarico anche dopo il riempimento della durata (prima tornavano a 4-5) e le schede personalizzate usano serie/ripetizioni/recupero dello scarico; il carico scritto nella scheda viene proposto −30%. Ogni esercizio mostra "🛌 Settimana di scarico: …".
- **Kcal del cardio (S100)**: i minuti reali di ogni cardio (timer) vengono registrati (`ST.woCardio`) e contano con il MET dell'attività (bici LISS 6,8, HIIT 8,5, corda 11…); il resto della sessione con il MET dei pesi. Se termini un cardio sotto l'85% del tempo previsto: "Stai terminando prima… non mollare!" (Annulla = continui). A fine allenamento: minuti di cardio rispetto al previsto ed esercizi saltati.
- **Salta esercizio (S97)**: "⏭ Salta questo esercizio" sotto INIZIA SERIE (non per riscaldamento, defaticamento, bonus e circuiti). Prima un avviso ("non saltare: piuttosto meno ripetizioni o meno peso"); se confermato si passa al successivo, non entra nel volume né nelle calorie e il riepilogo conta solo gli esercizi fatti (`ST.exSkip`). La volta dopo un avviso giallo ricorda che era stato saltato; pesi e ripetizioni restano quelli inseriti l'ultima volta. L'avviso sparisce quando lo completi.
- **Schede da foto/PDF (S95)**: OCR in modalità blocco uniforme (righe di tabella intere) con foto in scala di grigi e contrasto; il lettore locale capisce tabelle senza "x" (`Panca 4 10`), nomi e numeri su righe diverse, colonne lette separatamente, nomi senza numeri (non più persi). Se l'AI trova meno esercizi del lettore locale, i mancanti vengono reinseriti al loro posto e segnati "da controllare".
- **Schede in tabella (S99)**: i PDF vengono ricostruiti riga per riga rispettando le distanze (`__pdfRows`), così le colonne restano separate. `__tableNorm` riconosce le intestazioni di colonna (esercizio, serie, ripetizioni, recupero, carico, note, gruppo muscolare; IT/EN, anche abbreviate tipo RIP/REC) e trasforma ogni riga in "nome serie×rip rec N kg (note)"; più gruppi di colonne sulla stessa riga = schede affiancate (con i titoli della riga sopra). Colonna del gruppo muscolare ignorata; con celle non allineate decide il contenuto (4x8, 2', 60kg). `__cleanSheet` (anche per foto a spazi singoli) toglie intestazioni e righe di solo muscolo, il muscolo in testa alla riga e legge il recupero scritto come 30'' / 1'30'' / 2'. Gergo da palestra collegato alla libreria (Dip, Spinte seduto, Sopra la testa, Curl martello, Punta piede seduto, Affondi gamba dietro…). Test su un PDF reale da Google Sheets (`_dev/fixtures/scheda-abc-pdf.json`): 22 esercizi su 22.
- **Schede affiancate (S97–S98)**: `__splitCols` separa le tabelle affiancate lette riga per riga (intestazioni tipo "SCHEDA A    SCHEDA B" oppure righe con due esercizi) prima di interpretarle; righe "A"/"B" da sole sono titoli di scheda. L'AI testuale riceve istruzioni su più schede, annotazioni a mano lette male (ignorate se senza senso, note leggibili tenute) e lingua dell'app. Le foto piccole vengono ingrandite (lato lungo almeno 1600 px) prima dell'OCR. Nessuna AI esterna sulle immagini: la scrittura a mano non letta la aggiunge l'utente. In revisione: riepilogo (esercizi trovati, scheda X di Y, "da controllare ›") con le istruzioni per correggere, duplicare e togliere. La copia di un esercizio si porta dietro tutto, anche il riconoscimento.
- **Selezione file su iPhone (S96)**: i campi file per importare (foto/PDF e fotocamera) sono fissi in `document.body`, fuori da `#app`. Prima erano dentro la pagina: tornando dal selettore l'app veniva ridisegnata e la scelta andava persa senza alcun caricamento.
- **Duplica esercizio** nelle schede: copia subito sotto, con scelta della variante (stesso gruppo muscolare) o nome personalizzato modificabile.
- **Aggiunta dalla libreria**: ricerca (anche nomi inglesi e muscoli), filtri per gruppo, un tocco aggiunge con serie/ripetizioni/recupero del proprio obiettivo e messaggio di conferma; avviso se già presente; risultato vuoto spiegato. Nome scheda e nome esercizio mancanti: campo rosso + focus; serie/recupero fuori range corretti automaticamente.
- Tasto 🎙️ nell'intestazione dell'allenamento (pronto, serie, recupero): accende o spegne il coach vocale senza uscire.
- **Focus di allenamento** con nomi nella lingua dell'app (Tutto il corpo / Full body, Parte alta / Upper body, Parte bassa / Lower body, Glutei e addome / Glutes & core, Ipertrofia massima / Max hypertrophy, Forza pura / Pure strength). Per ognuno una scheda spiega a chi serve, le schede a rotazione per il numero di allenamenti scelto e serie × ripetizioni × recupero di esercizi base e complementari, calcolati con le stesse regole dell'allenamento sull'obiettivo scelto (si aggiorna se cambi definizione/massa).
- Parte alta e Parte bassa: da 3 allenamenti a settimana la rotazione è a tre sedute, una delle quali Tutto il corpo, per mantenere la parte non prioritaria.
- **Da 1 a 6 sessioni a settimana**, con focus a scelta: tutto il corpo, parte alta, gambe, glutei, ipertrofia o forza.
- **La scheda del giorno è quella che manca**: tra le schede previste nella settimana sceglie quella dei muscoli allenati da più tempo, e non ripete la stessa due volte di fila.
- **Durata da 15 a 90 minuti**. Sotto i 40 minuti passa al **circuito a giri**: gli esercizi del gruppo (2-4) si fanno a rotazione, una serie ciascuno, 15 secondi per cambiare e recupero solo a fine giro, ripetendo il giro 2-4 volte. Recupero di fine giro e numero di giri si adattano alla durata. Sotto i 30 usa riscaldamento express e scende fino a 2 serie, con almeno 3 esercizi. Non sfora mai di più di 3 minuti fino a 30 minuti di sessione, né di più di 5 oltre.
- **Recuperi calcolati per ogni esercizio**: tipo di esercizio, muscolo, ripetizioni, obiettivo e durata scelta, con un tetto massimo (niente pause infinite).
- **Fasi definizione, massa e mantenimento**, cardio di fine sessione in aggiunta alla durata, palestra o casa.
- **Taratura**: a fine esercizio "OK" è già selezionato (si va avanti subito). "Troppo dura" o "Facile" regolano carichi, tempi e cardio, per arrivarci piano piano.
- **Settimana di scarico dinamica**: arriva dopo 4 settimane di fila di allenamento, parte col primo allenamento e dura 7 giorni. Se in quella settimana non ti alleni, salta (e l'app te lo dice).
- **Solo cardio**: sessione guidata stimata su cardio preferito, intensità, obiettivo e taratura. Si può fare al posto dei pesi o in aggiunta.
- **Più allenamenti nello stesso giorno**: la seconda sessione tiene conto di quanto hai già fatto.
- **Come fare**: ogni esercizio ha i passaggi in italiano e inglese, più un link a un video su YouTube.
- **Timer guidato** con suoni (4 temi), pausa, ripresa automatica se l'app viene chiusa, salvataggio parziale. "Esci" riporta subito al menu (il salvataggio parziale continua in background).
- **Scheda nuova ogni ~8 settimane**, con split alternato. Ogni esercizio si può sostituire.
- **Schede personalizzate**, quante vuoi, con nomi univoci. Per ogni esercizio: serie, ripetizioni, recupero, kg e note, "in uso" o "escluso". Si possono aggiungere ed eliminare esercizi ed eliminare intere schede.
- **Importa da foto o PDF** (su iPhone lo stesso tasto permette anche di scattare la foto o scegliere un file): legge una o più schede e le separa (Giorno 1, Scheda A, Lunedì, Push…), con esercizi, serie, ripetizioni, kg, recuperi e note. Il nome della scheda lo sceglie l'utente e deve essere unico (quello letto è solo un suggerimento).
  - PDF con testo: lettura diretta. Foto e PDF scansionati: OCR nel telefono (Tesseract, italiano + inglese).
  - L'AI corregge gli errori di lettura e interpreta la scheda; senza connessione all'AI c'è un lettore locale.
  - Ogni esercizio viene riconosciuto nella libreria (con passaggi e consigli) oppure resta personalizzato. Prima di salvare puoi correggere tutto.
  - In allenamento si usano solo gli esercizi "in uso"; i kg della scheda diventano il carico di partenza e le note compaiono nell'esercizio.
- **Circuiti solo quando servono** (sessioni brevi): con serie normali l'allenamento procede come sempre. Anche nel circuito ogni esercizio ha i suoi kg e le sue ripetizioni.
- **Modalità Coach (voce)**:
  - spiega ogni esercizio e come funziona il circuito, dà l'obiettivo della serie (carico e ripetizioni), un richiamo tecnico e di respirazione, conta le ripetizioni e scandisce timer e intervalli;
  - nei recuperi consiglia se salire o restare sul carico, a fine esercizio confronta con l'ultima volta, a metà allenamento controlla il ritmo;
  - alla fine fa i complimenti e riepiloga minuti, volume (confrontato con l'ultima volta della stessa scheda), calorie, record e rispetto dei tempi; dà il consiglio di recupero per la fase (definizione/massa), annuncia la prossima sessione e saluta;
  - avatar a scelta (uomo, donna, robot, orso), con voce maschile (molto grave se il telefono ha solo una voce femminile), femminile, e acuta e vivace per robot e orso; usa sempre la versione ottimizzata della voce, se c'è;
  - usa le voci del telefono (meglio le versioni "migliorate", es. Luca e Alice). Se ne manca una, adatta tono e ritmo così le quattro voci restano distinguibili. Nelle impostazioni mostra quale voce sta usando e l'elenco delle voci che il telefono rende disponibili all'app (su iPhone, nelle app web installate, iOS di solito dà solo la voce predefinita: in quel caso gli avatar si distinguono per tono e ritmo).

### Alimentazione
- Piano adattivo con intolleranze e tipo di dieta. Inserimento rapido in 2 tocchi e oltre 1100 alimenti (`food_db.js`), tutti con nome inglese e senza doppioni (gli id rimossi restano validi tramite `FOOD_ALIAS`); aggiunti prodotti proteici (budino, yogurt, latte, mousse, gelato, preparato per pancake), cereali già cotti, konjac, dolcificanti, bevande sportive.
- **Giorni di allenamento** anche nella configurazione iniziale (stessi chip, salvati nel profilo creato). Se non sono ancora stati scelti, in Alimentazione un avviso (una volta) mostra quelli usati e porta a impostarli. Scelti in Configurazione › Programma (chip L-M-M-G-V-S-D, sincronizzati con le sessioni/settimana; senza scelta vale lo schema standard). Calendario, piano settimanale e dieta li usano.
- **Ciclo dei carboidrati**: nei giorni di allenamento più carboidrati (+35 g definizione, +50 g massa), a riposo meno (max −45/−35 g); la media settimanale resta il target dell'obiettivo e la differenza viene solo dai carboidrati (proteine e grassi uguali).
- Proteine e grassi calcolati sul peso di riferimento (massimo quello a BMI 27): con molto grasso corporeo non vengono gonfiati. In definizione senza pesi proteine 1,6 g/kg (1,4 donne).
- Riepilogo per pasto e sezione "Sgarro". Si può disattivare del tutto.

### Home compatta
- **Domenica**: al posto del messaggio del coach, "La tua settimana": allenamenti fatti/previsti, peso e variazione sulla settimana prima, proteine medie sul target (se l'alimentazione è attiva) e un consiglio (allenamenti mancanti → proteine basse → peso nella direzione sbagliata o troppo veloce → conferma).
- **Giorni reali diversi da quelli impostati**: se nelle ultime 3 settimane (almeno 4 allenamenti) almeno metà delle sedute cade fuori dai giorni impostati, una card propone i giorni più frequenti ("Aggiorna" / "No, grazie": non ripropone la stessa scelta).
- **Settimana di scarico**: il banner spiega i numeri applicati davvero (carichi −30%; definizione 2×12-15 con 60 s, altrimenti 3×8-10 con 90 s) e perché.
- Peso, streak, acqua (o kcal se l'alimentazione è attiva) e allenamenti degli ultimi 7 giorni in **una sola riga** di 4 riquadri; composizione corporea in una riga sottile (grassa/magra, barra, lettura del trend). Il dettaglio resta in Corpo.
- **Sport outdoor** è un solo pulsante: porta in Allenamento con l'inserimento già aperto. L'inserimento propone gli **sport recenti** (un tocco), la ricerca ignora gli accenti e capisce anche i nomi inglesi, i minuti si scelgono con i tasti rapidi 15/30/45/60/90 (o scrivendoli) e per lo stesso sport ripropone i minuti dell'ultima volta.

### Statistiche PRO — calcolatore 1RM
- **Esercizio facoltativo** (prima i tuoi, poi gli altri): confronto immediato col record (nuovo record +X kg oppure % del record) e tasto "Salva nello storico" (`ST.rmLog`, ultime 20 per esercizio). Le stime salvate contano come record in `getBest1RM` e compaiono in "I tuoi 1RM record".
- Peso, ripetizioni e **serie**: si scrive senza che la tastiera si chiuda (si aggiorna solo il risultato). Con più serie la fatica si accumula: ogni serie in più vale +0,5 ripetizioni a cedimento (massimo +3), poi formula di Epley. Accetta anche la virgola.

### Obiettivo di peso alla data
- Il ritmo viene calcolato sui giorni reali tra le pesate (non sul loro numero) e confrontato con quello necessario e con il **ritmo massimo sano** (dimagrimento ~1% del peso a settimana, 0,5-1,2 kg; massa 0,5 kg).
- **Fattibile ma lento**: avviso "obiettivo ancora raggiungibile" con cosa fare (in definizione: una sessione solo cardio in più, passi, dieta nel weekend), senza proporre di cambiare data.
- **Impossibile** (servirebbe più del ritmo sano): avviso chiaro con data realistica proposta, da accettare o cambiando configurazione.

### Coach coerente
- Un solo messaggio del giorno: se l'obiettivo di peso è in ritardo o impossibile, il coach parla di quello (unendo i complimenti per la costanza negli allenamenti), con il tasto per una sessione solo cardio. La stessa card (stile Progressi) compare in Home, AI Coach › Consigli e Progressi, con bordo verde se sei in linea, arancione se serve attenzione (fattibile ma in ritardo), rosso se l'obiettivo non è raggiungibile.
- Coach vocale, consigli e messaggi chiamano l'utente per nome.

### Grafica
Stile moderno e arrotondato "Apple" sul tema scuro: card con gradiente e ombra morbida, campi e menu a tendina arrotondati con freccia, menu laterale con icone in riquadri e voce attiva evidenziata, fogli dal basso con maniglia, segmenti a pillola, pulsanti con effetto alla pressione, schermate di allenamento e timer rifinite. Nessuna sfocatura sulla barra in alto (su iPhone la rende sfocata). Il tema chiaro non cambia.
- Ogni menu ha un'intestazione colorata con icona, titolo e sottotitolo (stile "Condividi app"); le navigazioni rapide sono a riquadri colorati.
- Avvio e login nello stesso stile: icona dell'app, sfondo sfumato, testi normali (non tutto maiuscolo); "accesso in corso" usa la stessa schermata dell'avvio. Il numero di versione resta piccolo in fondo all'avvio (solo il numero: le novità sono nelle note di rilascio).

### Accesso sempre ricordato
- La sessione di Firebase viene salvata subito sul telefono (prima localStorage, poi IndexedDB) e letta all'avvio prima di mostrare qualsiasi schermata.
- Se eri già dentro, all'apertura vedi "Bentornato" finché la sessione e i dati non sono pronti: mai più il login per qualche secondo. Se iOS segnala prima "nessun utente", l'app aspetta qualche secondo prima di decidere. Il login compare solo se sei uscito davvero (o dopo 15 secondi senza risposta, con un messaggio chiaro).

### Profilo e account
- Scorciatoie alle sezioni: Nome ed email · Dati fisici · Sicurezza (cambio password, logout) · Privacy · Novità · Elimina account.
- **Novità a tutto schermo**: alla prima apertura di una nuova versione le novità compaiono una volta a tutto schermo; chiuse con "Ho capito" non tornano più (memorizzato sul telefono e sull'account).
- **Novità e versioni**: mostra la versione attuale con le sue novità; le versioni precedenti si caricano solo se le chiedi ("Mostra versioni precedenti").
- Nome e cognome; email con stato "verificata", invio dell'email di verifica (link di Firebase) e cambio email con conferma sulla nuova casella; reset della password via email dal profilo e dal login.

### Condividi l'app
- Tasto unico "Condividi" (menu del telefono), WhatsApp, Telegram, Messaggi, Email, link da copiare, anteprima del messaggio personalizzato con il nome, QR da far inquadrare e istruzioni di installazione.

### Tour e campi obbligatori
- Tour di benvenuto: intestazione e pulsanti fissi, solo il testo scorre; i passi lunghi sono divisi in punti dentro riquadri con bordo.
- Registrazione, configurazione iniziale e Programma: se mancano campi obbligatori compare il messaggio con l'elenco, i campi diventano rossi (il rosso sparisce appena compilati) e il cursore va sul primo. I messaggi non cancellano più quanto già scritto.

### Navigazione
- **Finestre (S97)**: in ogni finestra il tasto ✕ resta fisso in alto (nelle sotto-finestre torna indietro) e la riga dei pulsanti finali (Annulla/Salva…) resta fissa in basso: non serve più scorrere per trovarli.
- **Cerca una funzione (S97)**: 🔍 in cima al menu ☰ apre una ricerca a tutto schermo con i più cercati; ~50 funzioni con parole chiave IT/EN. Il tocco porta alla sezione giusta e la evidenzia; se non trova nulla propone parole più semplici o il coach AI.

### Configurazione
Divisa in famiglie con navigazione rapida: Programma e obiettivi (con orari) · Allenamento (focus, preferenze, le mie schede) · Coach e suoni · Alimentazione (si può spegnere: il resto resta visibile) · Notifiche · Integrazioni e importazioni (Salute, bilance, calendario, CSV, condivisione community) · App (tema, lingua, tour).

### Progressi
- Peso, sonno, passi, composizione corporea (massa grassa e massa magra).
- Grafici toccabili, storico dettagliato, record personali, avviso di stallo.
- Consigli del coach AI (Cloudflare Workers AI).

### Dati
- Account con login (Firebase Auth) e dati sincronizzati nel cloud (Firestore) tra più dispositivi.
- Copia locale e coda di salvataggio: i dati inseriti non si perdono anche se iOS chiude l'app.

## File del repository

| File | A cosa serve |
|---|---|
| `index.html` | L'app pubblicata (minificata). È il file servito da GitHub Pages. |
| `food_db.js` | Database alimenti. |
| `sw.js` | Service worker: apertura istantanea, offline, notifiche. |
| `manifest.json`, `apple-touch-icon.png` | Installazione come app sul telefono. |
| `_dev/Index-SORGENTE.html` | Sorgente leggibile dell'app: si modifica questo, non `index.html`. |
| `_dev/build.js` | Genera `index.html` minificato dal sorgente. |
| `_dev/test.sh` e `_dev/*.js` | Controllo sintassi e test funzionali (jsdom). |

La cartella `_dev` non viene pubblicata da GitHub Pages.

## Sviluppo

```bash
cd _dev
npm install        # una volta sola
npm run build      # sorgente → ../index.html
npm test           # sintassi + test su sorgente e su index.html
```

Dopo ogni aggiornamento, sul telefono chiudi l'app dal multitasking e riaprila.
