# Audit SEO · GEO · AEO (secondo giro): updateyourlife.it

Data: 16 dicembre 2026. Segue l'audit del 13 dicembre (`audit-seo-geo-aeo-2026-12.md`) e tutte le correzioni pubblicate fino al 14/12.

**Come è stato fatto.**
- Analisi automatica delle 34 pagine in sitemap: title, description, H1/H2, parole, FAQ, JSON-LD, link interni in entrata, immagini OG.
- `scripts/audit.mjs`: 0 errori, 13 warning, tutti attesi.
- Lighthouse mobile in locale su 4 pagine.
- Ricerche web per nome, zona e dominio, per vedere come motori e AI descrivono Francesco oggi.

**Limiti.**
- PageSpeed Insights aveva la quota esaurita, quindi non ci sono dati reali degli utenti (CrUX).
- Search Console, Bing e Ahrefs non sono accessibili da qui: niente volumi né posizioni.

---

## Pagella

| Area | Voto | In una riga |
|---|---|---|
| Tecnico (indicizzazione, canonical, sitemap, robots) | 9/10 | Solido. Manca solo la favicon, e manca una pagina 404 personalizzata. |
| On-page (title, description, H1, struttura) | 8/10 | Tutto in regola. Quattro pagine si contendono "psicologo Milano". |
| Dati strutturati | 7/10 | Ricchi in home. Altrove la persona è descritta in modo incoerente o non c'è. |
| SEO locale sul sito | 8/10 | Pagina Porta Vittoria completa. Il footer non linka lo studio. |
| SEO locale fuori dal sito | 6/10 | Google verificato, Bing quasi pronto, Apple in verifica. |
| **GEO (entità e citazioni AI)** | **5/10** | **Il punto debole: le AI confondono lo studio con la sede SIBiG.** |
| AEO (risposte pronte) | 7,5/10 | Gli articoli sono ottimi. Le pagine tema non dicono quanto costa. |
| Contenuti | 8/10 | Profondi e ben fatti. Mancano 2-3 temi ad alta domanda. |
| Prestazioni (laboratorio) | 9/10 | Lighthouse 95-99, CLS 0, TBT 0. Accessibilità 96-100, SEO 100. |

---

## Priorità alta

### A1. Le AI pensano che Via Marcona 24 non sia il tuo studio (GEO)

Una ricerca AI su "Maragliulo psicologo Milano Via Marcona" risponde così: *"Via Marcona 24 è la sede della SIBiG […] è un indirizzo didattico, non un ambulatorio di psicologia […] i risultati non confermano l'esistenza di uno studio suo lì"*. Cita anche un altro psicologo con una sede in via Marcona (MINDCENTER).

**Perché succede.** La pagina docente SIBiG è la fonte più autorevole che collega il tuo nome a quell'indirizzo, e la presenta come scuola. Il sito dice "studio in Via Marcona 24", ma non spiega il rapporto con la scuola. Il modello vede due fonti in apparente contrasto e sceglie quella esterna.

**Cosa fare.**
- **Sul sito (pagina Porta Vittoria, `llms.txt`, Place nel JSON-LD):** una frase esplicita che sciolga il dubbio. Va scritta da Francesco, perché il rapporto con chi gli cede lo studio è un fatto che conosce solo lui. Esempio, se è vero: *"Lo studio per i colloqui individuali è al piano -1 di Via Marcona 24, lo stesso stabile in cui ha sede la scuola SIBiG dove insegno."* Così le due fonti si confermano a vicenda invece di contraddirsi.
- **Sulla pagina docente SIBiG:** chiedere di aggiungere una riga del tipo "Riceve per colloqui psicologici individuali in Via Marcona 24, su appuntamento", con il link a updateyourlife.it. È la correzione con più effetto sulle AI.
- **Ovunque compaia l'indirizzo** (Google, Bing, Apple, MioDottore): stesso indirizzo, stessa dicitura, piano -1.

### A2. Il nome "Francesco Maragliulo" non è ancora un'entità forte (GEO)

- Una ricerca per nome e cognome non restituisce il sito, ma omonimi e nomi simili. Il dominio cercato da solo viene confuso con un altro sito, yourlifeupdated.net.
- La copia indicizzata della home ha ancora il **title vecchio** ("Psicologo online in videochiamata — Dott. Francesco Maragliulo"): quell'indice non ha ancora ripassato il sito.

**Cosa fare.** Sono quasi tutte azioni fuori dal sito.
- Link a `https://www.updateyourlife.it/` dal profilo LinkedIn (sezione "Sito web" e prima riga dell'"Informazioni"), dalla bio Instagram, dalla pagina SIBiG, dal campo "sito web" di MioDottore e GuidaPsicologi.
- Lo stesso nome ovunque: "Francesco Maragliulo, psicologo". Niente varianti con parole chiave.
- Almeno 2-3 citazioni nuove nei prossimi mesi: un articolo ospite, un'intervista o un podcast, un evento SIBiG con biografia e link. Le AI imparano un'entità da più fonti indipendenti che dicono la stessa cosa.
- Sul sito: unificare la descrizione della persona nei dati strutturati (vedi A4).

### A3. Manca la favicon

Non c'è `favicon.ico` né `<link rel="icon">` né `apple-touch-icon`. Google mostra la favicon accanto al nome del sito nei risultati da mobile; ChatGPT, Perplexity e Copilot la mostrano accanto alle citazioni. Oggi compare un'icona generica, che fa sembrare il sito meno curato.

**Cosa fare:** favicon 48×48 e multipli, più apple-touch-icon 180×180, su tutte le pagine. Va scelto un simbolo: le iniziali "FM" o un elemento del logo. È una scelta grafica, quindi serve un'anteprima da approvare.

### A4. La persona è descritta in tre modi diversi nei dati strutturati

- **Home e /chi-sono/:** `Person` completo, con Albo, `sameAs` e intervista.
- **13 articoli e /approfondimenti/:** `Person` ridotto, con `url` sulla home invece che su /chi-sono/, `jobTitle` "Psicologo, Coach, Counselor", nessun `sameAs` e nessuna iscrizione all'Albo.
- **19 pagine** (tema, Milano, estero, FAQ): nessun `Person`, solo un riferimento `@id` a un nodo che sta su un'altra pagina e che Google non unisce.

**Cosa fare:** un nodo `Person` compatto e identico su tutte le pagine, con nome, url /chi-sono/, immagine, `jobTitle` Psicologo, iscrizione all'Albo n. 27664 e `sameAs` principali. È il segnale E-E-A-T più diretto per autore e pagine.

### A5. Le pagine tema non dicono quanto costa (AEO)

"Quanto costa?" è la domanda che le persone fanno di più, anche alle AI. Il prezzo "da 75 €" c'è in home, nella guida online, nella pagina Milano, in Porta Vittoria e nella pagina manager. **Non c'è** in ansia, autostima, relazioni, momenti di cambiamento, stress e coaching personale.

**Cosa fare:** una FAQ breve "Quanto costa un colloquio?" in quelle 6 pagine, visibile e nel JSON-LD, con il link a /psicologo-online/#detrazione.

---

## Priorità media

| # | Dove | Problema | Intervento |
|---|---|---|---|
| M1 | Footer di tutte le pagine | "Via Marcona 24" è testo semplice, senza CAP e senza link. Manca il link alle FAQ. "Come funziona" ripete lo stesso link di "Guida al colloquio online". | Linkare "Via Marcona 24, 20129 Milano" alla pagina Porta Vittoria e aggiungere "Domande frequenti" in "Il sito", al posto del doppione. |
| M2 | /faq/ | H1 generico ("Domande frequenti"). Nessun `dateModified`. Immagine OG della home. Solo 2 link interni in entrata, per la pagina con più risposte del sito (100). | H1 "Domande frequenti sui colloqui con lo psicologo", data, OG dedicata, link dal footer (M1) e dalle FAQ delle pagine tema. |
| M3 | JSON-LD `MedicalBusiness` (home) | Il nome è "Francesco Maragliulo — Psicologo online e a Milano", mentre su Google, Bing e Apple è "Francesco Maragliulo". Le AI incrociano i nomi. | `name` "Francesco Maragliulo" e `alternateName` "Update Your Life", come nelle schede. |
| M4 | Home, /psicologo-online-milano/, /chi-sono/, Porta Vittoria | Quattro pagine con "psicologo Milano" nel title: rischio che Google alterni la pagina mostrata e che nessuna si consolidi. | Ruoli netti: home = marca + "psicologo online"; hub Milano = "psicologo Milano"; Porta Vittoria = "psicologo Dateo / Porta Vittoria"; chi-sono = nome e cognome. Il title di /chi-sono/ diventa "Francesco Maragliulo, psicologo: formazione e approccio". Fra 2-3 mesi Search Console dirà se unire l'hub Milano e Porta Vittoria (con un solo studio, l'hub è sottile). |
| M5 | Porta Vittoria | L'immagine OG è quella della pagina Milano. | OG dedicata con la foto dello studio (`scripts/build-og.py`). |
| M6 | Articolo Marsha Linehan | Ha le FAQ visibili ma non lo `FAQPage`, OG = home.jpg, 2 soli link in entrata. | Allinearlo agli altri articoli. |
| M7 | Articoli poco linkati | dipendenza-affettiva (2 link in entrata), Linehan (2), crisi-coppia-gottman (3), solitudine-italiani-estero (3). | Link contestuali: relazioni → dipendenza affettiva e Gottman; hub estero e pagine città → solitudine; ansia → Linehan e rimuginio. |
| M8 | Home e /chi-sono/ | `dateModified` fermo al 3/12, ma le pagine sono cambiate il 13/12 (recensioni, sameAs). | Aggiornare la data quando si tocca il contenuto. |
| M9 | Home, foto principale | L'alt dice "nel suo studio", ma la foto non è lo studio di Via Marcona. | Cambiare l'alt ("Il dott. Francesco Maragliulo, psicologo") o la foto. |

---

## Priorità bassa (rifiniture)

- **Immagini responsive:** la foto dello studio (1400 px) arriva intera anche sui telefoni, circa 85 KB inutili su 9 pagine. Basta una versione da 800 px con `srcset`. Non è l'elemento LCP: l'LCP è il testo introduttivo, quindi l'impatto è sul peso, non sul punteggio.
- **Pagina 404:** non esiste `404.html`. GitHub Pages mostra la sua pagina generica, senza menu né contatti. Ne basta una semplice con il link ai temi e WhatsApp.
- **Contrasto:** i numeri decorativi `.model-num` in 8 articoli hanno contrasto 1,64:1. Vanno marcati come decorativi (`aria-hidden`) o scuriti.
- **Hosting:** il sito pubblico è servito da GitHub Pages (i record A puntano a GitHub). Le intestazioni e i redirect di `vercel.json` valgono solo per l'URL Vercel. È ok, ma niente cache lunga per immagini e font (10 minuti) e niente header di sicurezza. Non ha impatto SEO rilevante.
- **H1 della home:** "incontri online ed in presenza a Milano" diventa "colloqui online e in studio a Milano", la stessa parola che usano le persone e il resto del sito. È un testo, quindi serve il tuo ok.

---

## Contenuti mancanti (nuove pagine)

| Idea | Perché | Nota |
|---|---|---|
| **Quanto costa uno psicologo, online e a Milano** | Query molto cercata e domanda tipica alle AI. Ora che la tariffa c'è, è il punto 9 della roadmap. | Tariffa, cosa include, detrazione, differenza con le piattaforme, nessun pacchetto. |
| **Attacchi di panico: cosa sono e cosa fare** | Volume molto alto. Oggi il sito ne parla solo di passaggio nella pagina ansia. | Articolo con link a /ansia-online/. Niente promesse cliniche; 112 per l'emergenza. |
| **Spese per lo psicologo nel 730: come detrarle** | Picco di ricerche da marzo a giugno. | Da pubblicare entro febbraio, partendo dalla sezione #detrazione. |
| Psicologo, psicoterapeuta, psichiatra: le differenze | Volume alto e ottima per la fiducia. | **Da decidere tu:** la regola del sito vuole "non sono psicoterapeuta" solo nelle FAQ. Un articolo informativo è un caso diverso. |
| ~~Bonus psicologo~~ | Molto cercato, ma riguarda le sedute di psicoterapia. | Da evitare: porterebbe persone che non puoi seguire con il bonus. |

---

## Fuori dal sito: checklist di Francesco

1. **Apple Business:** attendere la verifica del dominio (record TXT già inserito su Register.it), poi aggiungere la sede.
2. **Bing Places:** descrizione da 455 caratteri, email, risincronizzazione con Google.
3. **Google Business Profile:** stessa descrizione, giorni e orari reali (oggi solo il mercoledì), sito → pagina Porta Vittoria, servizi con prezzo.
4. ~~**SIBiG:** chiedere la riga "riceve in Via Marcona 24" e il link al sito (A1).~~ Fatto il 16/12.
5. **LinkedIn, Instagram, MioDottore, GuidaPsicologi:** link al sito e indirizzo identico (A2).
6. **Doctolib:** quando è attivo, mandare l'URL per il `sameAs`.
7. **Recensioni:** continuare a chiederle con naturalezza, senza incentivi.
8. **Gennaio:** numero di partita IVA nel footer (obbligatorio). L'indirizzo di casa non va mai pubblicato.

---

## Cosa funziona (da non toccare)

- 34 pagine indicizzabili, nessun errore di audit, nessun title o description duplicato, un H1 per pagina.
- Aree riservate (`/noi/`, `/uno-di-uno/`) chiuse a tutti i crawler.
- Articoli con risposta in apertura, fonti citate e FAQ coerenti: il formato migliore per essere citati dalle AI.
- Pagina Porta Vittoria completa: foto reale, come arrivare, accessibilità, prezzo, FAQ di zona.
- `robots.txt` aperto alla ricerca e all'addestramento AI sulle pagine pubbliche.
- `llms.txt` aggiornato, IndexNow attivo, live check automatico.
- Prestazioni: Lighthouse mobile 95-99, CLS 0, nessun JavaScript bloccante.

---

## Stato (16 dicembre 2026, sera)

Fatto e pubblicato:
- **A1**: frase "piano -1 di Via Marcona 24, lo stesso stabile della scuola SIBiG dove insegno" nella pagina Porta Vittoria (testo e FAQ), nel `Place` (home, Milano, Porta Vittoria) e in `llms.txt`. **Pagina docente SIBiG aggiornata (verificata il 16/12):** bio che apre con "riceve in Via Marcona 24 […] lo studio è al piano -1 dello stesso stabile in cui ha sede la SIBiG", link seguibili a https://www.updateyourlife.it/ e alla pagina Porta Vittoria.
- **A3**: favicon con le iniziali FM (`favicon.ico`, `icon-192.png`, `apple-touch-icon.png`) su tutte le pagine pubbliche.
- **A4**: nodo `Person` compatto e identico su 32 pagine, anche nel generatore delle pagine città.
- **A5**: FAQ "Quanto costa?" (da 75 €; under 30 e coaching con tariffa diversa comunicata nella call; link alla detrazione dove si applica) su ansia, autostima, relazioni, momenti, stress e coaching personale.
- **M1**: footer con "Via Marcona 24, 20129 Milano" linkato alla pagina Porta Vittoria e "Domande frequenti" al posto del doppione "Come funziona".
- **M2**: /faq/ con H1 "Domande frequenti sui colloqui con lo psicologo", data di aggiornamento e OG dedicata.
- **M3**: `MedicalBusiness` con nome "Francesco Maragliulo" (alternateName "Update Your Life").
- **M4** (in parte): title di /chi-sono/ "Francesco Maragliulo, psicologo: formazione e approccio".
- **M5, M6**: OG dedicate per Porta Vittoria, FAQ e articolo Linehan; `FAQPage` sull'articolo Linehan.
- **M7**: link a dipendenza affettiva (da relazioni) e Linehan (da momenti di cambiamento).
- **M8, M9**: date aggiornate su home, /chi-sono/ e pagine modificate; alt della foto senza "nel suo studio".
- **Bassa priorità**: foto dello studio da 800 px con `srcset` (9 pagine), `404.html`, numeri decorativi degli articoli con `aria-hidden`.

Non fatto, in attesa di decisione: H1 della home, nuove pagine (costi, attacchi di panico, 730, differenze psicologo/psicoterapeuta).
