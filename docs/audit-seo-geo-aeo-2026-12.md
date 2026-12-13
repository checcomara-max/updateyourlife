# Audit SEO · GEO · AEO — updateyourlife.it

Data: 13 dicembre 2026. Contesto: apertura dello studio in Via Marcona 24, 20129 Milano (Porta Vittoria / Dateo).

**Come è stato fatto.** Analisi di tutte le pagine del repository, che coincide con il sito pubblicato (il controllo automatico "Live check" del 7/12 è verde), `scripts/audit.mjs`, lettura dei dati strutturati JSON-LD, `robots.txt`, `llms.txt` e `sitemap.xml`, e ricerche web su query locali e di marca.
**Limiti.** Da qui il dominio non è raggiungibile in diretta e la quota giornaliera di PageSpeed Insights era esaurita. Non ci sono dati di volume né di posizionamento, perché Ahrefs e Similarweb non sono collegati e Search Console non è accessibile. Difficoltà e opportunità delle keyword sono quindi **stime qualitative**.

---

## 1. Sintesi

Le basi tecniche sono già **solide**: pagine statiche, un solo H1, canonical, JSON-LD su ogni pagina, FAQ coerenti, sitemap automatica, IndexNow e un audit in CI con 0 errori. Su questo si costruisce.

Il punto debole è la **presenza locale fuori dal sito**. Per "psicologo vicino a me", Google Maps, Apple Maps e le risposte locali di ChatGPT, Copilot e Gemini, conta prima di tutto la scheda Google Business Profile e la coerenza dell'indirizzo sulle altre piattaforme. Il sito conta dopo.

Le 3 priorità con più impatto per l'apertura:

1. **Google Business Profile**: passare alla sede di Via Marcona 24 nel modo giusto (nome, categoria, verifica video, foto). Poi Bing Places e Apple Business Connect.
2. **Un'unica "entità studio" nei dati strutturati**, con indirizzo, coordinate, link alla scheda Google e profili collegati (`sameAs`), più una pagina Porta Vittoria con contenuto davvero locale: come arrivare, foto reali, prezzo, FAQ di zona.
3. **Contenuti pronti per essere citati dalle AI** (GEO/AEO): un riquadro "In breve" con la risposta subito, H2 a domanda, fonti citate e un `llms.txt` completo.

Giudizio complessivo: **buona base tecnica, presenza locale e di entità ancora da costruire**. È il lavoro giusto da fare prima e subito dopo l'apertura.

---

## 2. Cosa funziona già (da non toccare)

- HTML pre-renderizzato, `lang="it"`, font locali precaricati, immagini WebP con `width`/`height`, foto hero con `fetchpriority="high"`.
- Grafo JSON-LD ricco: `Person` con iscrizione all'Albo n. 27664 verificabile (verbale OPL), `hasCredential`, `knowsAbout`, `MedicalBusiness`, `Service`, `Place`, `FAQPage`, `BreadcrumbList`, `Article` con autore.
- `robots.txt` separa la ricerca AI (OAI-SearchBot, PerplexityBot e Claude-SearchBot sono ammessi) dall'addestramento (GPTBot, ClaudeBot e Google-Extended sono bloccati). Le aree riservate sono escluse.
- `llms.txt` presente, IndexNow per Bing attivo, sitemap generata in automatico, live check settimanale.
- Contenuto profondo: 14 articoli tra 1.300 e 2.600 parole, FAQ ampie, pagine tema e pagine estero con contenuto locale vero.
- Nessun errore nell'audit (`node scripts/audit.mjs`: 0 errori, 11 warning).

---

## 3. SEO locale: apertura dello studio in Via Marcona 24

### 3.1 Fuori dal sito (impatto massimo, da fare **prima** dell'apertura)

| # | Intervento | Perché | Chi |
|---|---|---|---|
| L1 | **Google Business Profile: correggere il nome.** Dal link alle recensioni la scheda risulta chiamarsi "Francesco Maragliulo - Psicologo, Life coach e Counselor Online". Le linee guida Google vietano le parole chiave nel nome. Il passaggio da scheda online a scheda con indirizzo fa scattare una nuova verifica, e in quel momento un nome "farcito" espone a sospensione. Nome consigliato: quello reale, come comparirà sulla targhetta (es. "Dott. Francesco Maragliulo"). | Rischio di sospensione proprio durante l'apertura. | Francesco |
| L2 | **Aggiungere l'indirizzo Via Marcona 24, 20129 Milano**, controllare il pin sulla mappa, categoria principale **Psicologo** (secondarie solo se pertinenti, es. Life coach). Attributo "solo su appuntamento" se disponibile. Si può tenere anche l'area servita. | Senza indirizzo verificato non si compare nel pacchetto mappe per "psicologo Porta Vittoria / Dateo / vicino a me". | Francesco |
| L3 | **Prepararsi alla verifica video**: Google chiede quasi sempre un video continuo con via e numero civico, ingresso, targhetta o citofono col nome, e l'accesso allo studio. **Mettere la targhetta prima di avviare la verifica.** | Senza prova visibile la verifica fallisce e il ritardo può essere di settimane. | Francesco |
| L4 | **Foto reali**: esterno con ingresso, sala d'attesa e stanza dei colloqui (senza persone riconoscibili), ritratto. Servizi con prezzo "da 75 €" e "Call conoscitiva gratuita 20 min". Sito: link con UTM (`?utm_source=gbp&utm_medium=organic`) alla pagina Porta Vittoria. Post "Apre lo studio in Via Marcona 24". | Foto e completezza della scheda aumentano clic e richieste di indicazioni. | Francesco (io posso preparare i testi) |
| L5 | **Recensioni**: dopo l'apertura chiedere la recensione alle persone che l'hanno già offerta spontaneamente, senza incentivi e rispettando la deontologia (nessuna sollecitazione a chi è in un percorso delicato). Rispondere sempre senza rivelare che la persona è un cliente. | Le recensioni sono il fattore più forte del posizionamento in mappa. | Francesco |
| L6 | **Bing Places for Business**: importare la scheda da Google. | **ChatGPT Search e Copilot usano dati Bing** per le risposte locali. È il canale GEO locale più trascurato. | Francesco |
| L7 | **Apple Business Connect**: creare la scheda con lo stesso indirizzo. | Apple Maps, Siri, Spotlight e i suggerimenti su iPhone, molto usati a Milano. | Francesco |
| L8 | **Coerenza dei dati di contatto (NAP)**: stesso nome, indirizzo e telefono, scritti allo stesso modo, su Albo OPL (domicilio professionale), MioDottore, GuidaPsicologi, Psicologi Italia, iDoctors, PagineBianche/PagineGialle, LinkedIn e bio Instagram. | Le AI e Google incrociano le fonti: indirizzi discordanti abbassano la fiducia nell'entità. | Francesco |
| L9 | **Directory con profilo completo** (MioDottore, GuidaPsicologi) che linkano al sito. | Dominano la SERP di "psicologo Milano" (vedi §7): conviene esserci dentro, oltre a competere con loro. | Francesco |

### 3.2 Sul sito

| # | Pagina | Problema | Gravità | Intervento |
|---|---|---|---|---|
| L10 | `index.html`, `psicologo-online-milano`, `psicologo-porta-vittoria-milano` (JSON-LD) | Il `MedicalBusiness` (`/#service`) **non ha indirizzo né coordinate**. Il `Place` dello studio ha l'indirizzo ma **niente `geo`**, `sameAs: []` vuoto e `hasMap` è una ricerca generica su Maps invece della scheda reale. | Alta | Un'unica entità locale (es. `#studio-marcona`, tipo `MedicalBusiness`) con `address`, `geo` (coordinate del pin della scheda Google), `hasMap` = URL della scheda Google, `sameAs` = scheda Google + Bing + Apple + directory, `priceRange` ("da 75 €"), `areaServed` Milano + Italia, `telephone`, `image` (foto dello studio), collegata a `Person` e `/#service`. Niente `openingHours`, come da regola. |
| L11 | `psicologo-porta-vittoria-milano` | Pagina locale sottile (~880 parole) e generica: nessuna indicazione su come arrivare, nessuna foto dello studio, nessun prezzo in pagina, nessuna FAQ di zona. | Alta | Aggiungere: **"Come arrivare"** con fermate da verificare (M4 Dateo, Passante Dateo / Porta Vittoria, tram 27 su Corso XXII Marzo); zone vicine (Porta Vittoria, Dateo, Cinque Giornate, Corso XXII Marzo, Indipendenza); 2-3 foto WebP reali con alt descrittivo; tariffa "da 75 €"; accessibilità (piano, ascensore); FAQ "Quanto dista da M4 Dateo?", "C'è parcheggio?", "Posso alternare studio e online?". |
| L12 | `psicologo-porta-vittoria-milano` | Il `Person` è ridichiarato con meno proprietà (credenziale senza `recognizedBy`). | Bassa | Usare solo il riferimento `{"@id": ".../#person"}`. |
| L13 | Home e chi-sono | La foto hero dice "nel suo studio" ma non è lo studio di Via Marcona. | Bassa | Dopo l'apertura usare una foto reale dello studio, con `ImageObject` e `contentLocation` sull'entità studio. |
| L14 | Strategia | Niente pagine-fotocopia per quartiere ("psicologo Città Studi", "Porta Romana"…): sono doorway pages e possono penalizzare. | — | Restare su hub Milano + pagina Porta Vittoria/Dateo. Altri quartieri si citano nel testo di "Come arrivare". |
| L15 | `CLAUDE.md` | Cita ancora lo studio di Via Monti Sabini 26, ma il sito lo ha tolto (la pagina Ripamonti reindirizza). | Media (coerenza) | Confermare: c'è solo Via Marcona? Se sì, aggiornare `CLAUDE.md`. |

---

## 4. GEO / AEO (farsi citare da ChatGPT, Perplexity, Gemini, AI Overviews, Copilot)

| # | Problema | Gravità | Intervento |
|---|---|---|---|
| G1 | **Entità di marca debole**: in una ricerca di prova (motore non italiano) "Francesco Maragliulo psicologo" non restituiva né il sito né profili. Le AI rispondono bene solo su entità che trovano confermate da più fonti. | Alta | `sameAs` identico su tutte le pagine (scheda Google, LinkedIn, Instagram, MioDottore, profilo ICF se presente, pagina docente SIBIG se esiste). Stesso nome e stessa descrizione di una riga ovunque ("Psicologo a Milano e online, Albo Lombardia n. 27664"). Poi menzioni esterne: interviste, podcast, articoli ospite, eventi SIBIG. |
| G2 | **`llms.txt` incompleto**: elenca 4 articoli su 14 e nessuna pagina tema (ansia, autostima, coppia, cambiamenti, stress e burnout, azienda di famiglia, coaching crescita personale), né direttamente la pagina Porta Vittoria. | Media (rapido) | Rigenerarlo completo, meglio in automatico dalla sitemap, con un blocco "Fatti chiave": sede, Albo, tariffa, call gratuita, modalità, cosa *non* fa. |
| G3 | **Correzione (13/12):** i 13 articoli hanno **già** in cima un blocco "risposta" con H2 a domanda e risposta di 45-53 parole, cioè il formato ideale per le AI. La prima analisi cercava la parola "In breve" e non l'aveva visto. Resta da fare solo nelle 9 pagine tema, dove 1 H2 su 7 è a domanda. | Media | Pagine tema: H2 riformulati come domande reali, con la risposta nella prima frase. Da concordare, perché cambia testi esistenti. |
| G4 | **Fonti poco visibili negli articoli** (da 1 a 5 riferimenti), niente `citation` nello schema. Gli argomenti di salute sono YMYL: le AI preferiscono testi con fonti autorevoli. La ricerca sulla GEO (Aggarwal et al., *GEO: Generative Engine Optimization*, 2023, arXiv:2311.09735) mostra che citazioni e dati verificabili aumentano la visibilità nelle risposte generative. | Media | Sezione "Fonti" con link (OMS, ISS, APA, PubMed, Ordine Psicologi) in ogni articolo, `citation` nell'`Article`, `about` con il tema. Mai numeri inventati. |
| G5 | **`robots.txt` e addestramento**: GPTBot, ClaudeBot e Google-Extended sono bloccati. La ricerca AI funziona lo stesso, ma i modelli "di base" non imparano chi sei, e quando rispondono senza cercare sul web non ti conoscono. | Decisione | Scelta di Francesco: per costruire un marchio personale conviene **aprire l'addestramento alle pagine pubbliche** (tenendo chiuse `/noi/` e `/uno-di-uno/`). Bloccare Google-Extended **non** incide su AI Overviews. |
| G6 | **FAQ**: dal 2023 Google mostra le FAQ come risultato arricchito quasi solo per siti istituzionali e sanitari. Lo schema `FAQPage` resta utile per Bing e per le AI. La pagina `/faq/` ha ~5.000 parole visibili in un solo blocco. | Bassa | Tenerla. Controllare che ogni risposta stia sotto le 60 parole e cominci con "Sì/No/Dipende + motivo". |
| G7 | **Monitoraggio AI assente**. | Media | Ogni mese, un set fisso di 15-20 domande su ChatGPT, Perplexity, Gemini, Copilot e AI Overviews ("psicologo Porta Vittoria", "psicologo a Milano zona Dateo", "psicologo online che parla italiano a Parigi", "psicologo per manager Milano"…): segnare se Francesco compare e quale fonte viene citata. Da aggiungere al report mensile della roadmap. |

---

## 5. SEO tecnico e on-page

| Controllo | Stato | Dettagli |
|---|---|---|
| HTTPS, canonical, H1 unico, `lang` | ✅ | Audit 0 errori su 66 pagine. |
| Rendering | ✅ | HTML statico, nessun rendering lato client. |
| Sitemap | ✅ | 34 URL, `lastmod` dal commit, sincronizzazione automatica. |
| Robots / noindex | ✅ | Pagine città secondarie, `/grazie/`, `/taccuino/` e aree riservate in noindex, come voluto. |
| Dati strutturati | ⚠️ | Validi, ma con le lacune locali di L10/L12. `Place.sameAs` vuoto da togliere o riempire. |
| Title | ⚠️ | 6 title tra 61 e 63 caratteri (approfondimenti/index, psicologo-online-funziona, sindrome-impostore, solitudine-italiani-estero, coaching-online-crescita-personale, stress-lavoro-burnout-online). Accorciare a ≤ 60. |
| `dateModified` | ⚠️ | Quasi tutte le pagine hanno la stessa data (3/12/2026). Gli aggiornamenti in blocco tolgono valore al segnale di freschezza: aggiornare la data solo quando cambia il contenuto. |
| Termini sensibili | ✅ | I warning su "psicoterap"/"terapia" sono usi informativi (differenza psicologo/psicoterapeuta), coerenti con le regole. |
| Prestazioni (CWV) | ❓ | Non misurate (quota PSI esaurita). Dai file: CSS 33 KB, JS 18 KB, 2 font precaricati (~70 KB), immagini < 150 KB. Atteso buono. Da verificare su PageSpeed e in Search Console → Core Web Vitals. |
| Redirect www / non-www | ❓ | Da qui non verificabile. Controllare che `updateyourlife.it` vada con 301 su `www`. |
| Doppio hosting (GitHub Pages + Vercel) | ⚠️ | I redirect in `vercel.json` valgono solo su Vercel. Il dominio è servito da GitHub Pages (CNAME), dove la pagina Ripamonti usa un meta refresh: va bene, ma i redirect futuri vanno fatti come pagine HTML, non in `vercel.json`. |

---

## 6. Opportunità di keyword (stime qualitative, da validare con Search Console)

| Keyword | Difficoltà | Opportunità | Intento | Contenuto consigliato |
|---|---|---|---|---|
| psicologo Porta Vittoria / psicologo Dateo | Bassa | **Alta** | Transazionale locale | Pagina Porta Vittoria arricchita + scheda Google |
| psicologo vicino a me (da Milano 4) | Media | **Alta** | Transazionale locale | Scheda Google, recensioni, foto |
| psicologo Milano Corso XXII Marzo / Cinque Giornate | Bassa | Alta | Locale | Sezione "Come arrivare" (non pagine separate) |
| psicologo Milano prezzi / quanto costa uno psicologo a Milano | Media | **Alta** | Commerciale | Pagina costi (roadmap 9): "da 75 €", detraibilità, under 30 |
| psicologo Milano primo colloquio gratuito | Media | Alta | Commerciale | Sezione nella pagina Milano: call gratuita di 20 min (dicitura onesta: non è un colloquio clinico) |
| psicologo ansia Milano | Media | Alta | Transazionale | Rafforzare `/ansia-online/` con il blocco studio a Milano |
| psicologo per manager Milano | Bassa-media | Alta | Transazionale | Già presente: aggiungere riferimento allo studio |
| psicologo burnout Milano | Media | Media | Transazionale | `/stress-lavoro-burnout-online/` + link a Porta Vittoria |
| psicologo online quanto costa | Media | Alta | Commerciale | Pagina costi |
| psicologo detraibile 730 | Media | Media | Informativo | Già nella guida `#detrazione`: farne un articolo a sé |
| differenza psicologo e psicoterapeuta | Media | Media | Informativo | Articolo (in linea con la trasparenza sul ruolo) |
| come capire se ho bisogno di uno psicologo | Media | Media | Informativo | Articolo con "In breve" + checklist |
| psicologo italiano a Parigi / Berlino / Madrid | Bassa | Alta | Transazionale | Già presente: tenere fonti e numeri locali aggiornati |
| psicologo online italiano all'estero | Bassa-media | Alta | Transazionale | Già presente (hub) |
| dipendenza affettiva psicologo Milano | Media | Media | Transazionale | Articolo esistente + CTA studio |
| sindrome dell'impostore lavoro | Media | Media | Informativo | Esistente: aggiungere "In breve" |
| overthinking come smettere | Media | Media | Informativo | Esistente: aggiungere "In breve" |
| quanto dura un percorso dallo psicologo | Bassa | Media | Informativo | Articolo (senza promettere numeri di sedute) |
| psicologo in inglese/italiano a Milano per expat | Bassa | Da valutare | Transazionale | Solo se Francesco lavora anche in inglese |
| bonus psicologo 2026 Milano | Alta | Da valutare | Informativo | Solo se Francesco aderisce al bonus |

---

## 7. Concorrenti (osservazione qualitativa)

| Dimensione | updateyourlife.it | Unobravo / Serenis (piattaforme) | MioDottore / iDoctors (directory) | Vincitore |
|---|---|---|---|---|
| Query "psicologo Milano" generiche | Debole | Molto forte | Molto forte | Loro |
| Query di micro-zona (Dateo, Porta Vittoria) | Pagina dedicata già presente | Assenti o generiche | Pagine per quartiere vicine (Porta Venezia, Monforte), non Dateo | **Spazio libero per te** |
| Profondità dei contenuti | Alta (articoli 1.300-2.600 parole) | Alta, blog enorme | Bassa | Pari |
| Segnali E-E-A-T personali | Forti (Albo verificabile, 18 anni da manager) | Diluiti su migliaia di professionisti | Recensioni verificate | **Tu**, sul piano personale |
| Recensioni / mappa | 4,8 su Google, scheda ancora "online" | n/d | Recensioni in piattaforma | Directory, finché la scheda non ha l'indirizzo |

Conclusione: non si batte Unobravo su "psicologo Milano" nel breve. Si vince sulla **micro-zona (Porta Vittoria/Dateo) nel pacchetto mappe**, sulle query **tema + Milano** e sulle **risposte AI** che premiano un professionista reale, verificabile e citato.

---

## 8. Piano d'azione

### Prima dell'apertura (questa settimana)

| Azione | Impatto | Impegno | Dipende da |
|---|---|---|---|
| Scheda Google: nome corretto, indirizzo, categoria, targhetta, verifica video (L1-L3) | Alto | 1-2 h + attesa verifica | Francesco |
| Bing Places (importa da Google) + Apple Business Connect (L6-L7) | Alto (GEO locale) | 1 h | Francesco |
| Entità studio nel JSON-LD: geo, hasMap, sameAs, priceRange (L10, L12) | Alto | 1 h | URL scheda Google + coordinate del pin |
| Pagina Porta Vittoria: "Come arrivare", prezzo, FAQ locali (L11) | Alto | 2 h | Conferma fermate, piano/ascensore |
| `llms.txt` completo con fatti chiave (G2) | Medio | 30 min | — |
| Accorciare i 6 title lunghi | Basso | 15 min | — |

### Dopo l'apertura (gennaio-marzo)

| Azione | Impatto | Impegno |
|---|---|---|
| Foto reali dello studio su scheda Google e sito (L4, L13) | Alto | mezza giornata |
| Raccolta recensioni etica e continua (L5) | Alto | continuo |
| NAP coerente su Albo e directory (L8-L9) | Alto | 2-3 h |
| H2 a domanda sulle 9 pagine tema (G3; gli articoli sono già a posto) | Medio (AEO) | mezza giornata |
| Fonti e `citation` negli articoli (G4) | Medio | 1 giorno |
| Pagina costi (roadmap 9) | Alto | mezza giornata |
| 2 articoli al mese su domande reali (tabella §6) | Medio-alto | continuo |
| Monitoraggio mensile delle risposte AI (G7) + export Search Console | Medio | 1 h/mese |
| Decisione su GPTBot/ClaudeBot (G5) | Medio | 5 min |

---

## 9. Cosa serve da Francesco

1. URL della scheda Google Business Profile (il link "condividi" della scheda) e nome esatto attuale.
2. Conferma: dal 2027 c'è **solo** Via Marcona 24, oppure anche Via Monti Sabini 26?
3. Data di apertura effettiva, piano e ascensore, accessibilità, se c'è citofono o targhetta col nome.
4. Le 2-3 fermate più comode (da verificare su ATM) e 3-4 foto dello studio.
5. Link ai profili esistenti (MioDottore, GuidaPsicologi, ICF, SIBIG…) per `sameAs`.
6. Decisione su GPTBot/ClaudeBot (G5) e sul bonus psicologo (§6).

---

## 10. Stato (aggiornato il 13/12/2026)

Fatto:
- L10 (in parte): scheda Google in `hasMap`/`sameAs` dello studio e del `MedicalBusiness`, che ora ha anche l'indirizzo, `priceRange`, `areaServed` Milano + Italia e la foto dello studio. MioDottore aggiunto a `sameAs` del `Person`. Mancano ancora le coordinate `geo`, da copiare dal pin su Google Maps.
- L11: pagina Porta Vittoria con foto reale, sezione "Come si arriva in Via Marcona 24?" (tram 9 e 27, M4/Passante Dateo, piano -1 senza ascensore), tariffa e 3 FAQ nuove.
- L12: tolto il `Person` duplicato dalla pagina Porta Vittoria.
- L15: Via Monti Sabini tolta da `CLAUDE.md`.
- G2: `llms.txt` completo, con blocco "Fatti chiave".
- 6 title accorciati a ≤ 60 caratteri.

Da fare: L1-L9 (scheda Google, Bing Places, Apple, directory), Doctolib in `sameAs` quando è attivo, G3 ("In breve" e H2 a domanda: proposta con anteprima), G4, G5, G7.

Aggiornamento 13/12 (sera): coordinate `geo` 45.463861, 9.210937; SIBiG e GuidaPsicologi in `sameAs`; intervista Radio DeeJay in `subjectOf`; "Leggi le recensioni" punta alla scheda Google (il vecchio link a una ricerca mostrava annunci di altri psicologi) e il punteggio è 4,9; FAQ "Sei psicoterapeuta?" tolta da Porta Vittoria; `robots.txt` aperto ai crawler AI di ricerca e addestramento (G5), con `/noi/` e `/uno-di-uno/` chiuse; date "Aggiornato il" degli articoli allineate a `dateModified`.
