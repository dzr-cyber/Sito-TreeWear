# 🌱 TreeWear — E-Commerce di Abbigliamento Sostenibile & Streetwear Etico

Progetto sviluppato dall'agenzia **EcoDev Studio** (Classe 5ª Informatica) per il Capitolato Tecnico *Sviluppo E-Commerce di Nicchia*.

## Stack Tecnologico
- **HTML5 Semantico**
- **CSS3 Modulare** (`style.css`, `cart.css`, `modal.css`) con CSS Grid, Flexbox, Custom Properties e animazioni fluid.
- **JavaScript Vanilla (ES6+)** senza framework esterni, suddiviso in moduli:
  - `products-data.js`: catalogo dinamico di 54 capi sostenibili
  - `catalog.js`: rendering griglia, filtri combinati (sezione, genere, taglia, ricerca) e ordinamento
  - `modal.js`: scheda dettaglio prodotto stile Amazon con galleria scrollabile e scelta taglie
  - `auth.js`: registrazione e login utenti con storico ordini su `localStorage`
  - `cart.js`: carrello persistente (`localStorage`), calcolo spedizione gratuita >50€ e gestione codici sconto
  - `checkout.js`: validazione dati spedizione/carta di credito e toggle Modalità Test

## Funzionalità Principali & Codici Promo
- **Sconto Primo Acquisto (`BENVENUTO10`):** Suggerito automaticamente al primo ordine, applica il **10% di sconto**.
- **Completa il look:** nella scheda prodotto un capo abbinato con **−15%** sulla coppia, applicato automaticamente nel carrello.
- **Modalità Test Checkout:** Toggle rapido nel checkout per disattivare l'obbligo di carta di credito durante i test.
- **Sostituzione Logo:** Il logo del brand si trova in `img/logo.png`. Per sostituirlo con un'immagine personalizzata è sufficiente rimpiazzare quel file mantenendo il nome `logo.png` (oppure aggiornare l'attributo `src` di `#brandLogoImg` in `index.html`).

## Avvio in Locale
1. Clonare il repository: `git clone <url-repository>`
2. Aprire `index.html` con un browser moderno oppure tramite estensione **Live Server** di VS Code.

## Struttura cartelle
`css/` (style, cart, modal, extras) · `js/` (products-data, auth, cart, modal, catalog, checkout, extras) · `docs/` (verbali) · `img/` (`logo.png`, prodotti, `modelli/`)

## Novità
- **Preferiti** (cuoricino, per utente loggato, `localStorage`), **recensioni 1-5 stelle** nella scheda prodotto, **slider budget 20–150 €** e filtro **solo disponibili**, **"Trova la tua taglia"** (altezza + peso) nella guida taglie.
- **Tutorial guidato**: pulsante "▶ Tutorial" nell'header (`js/extras.js`).
- Foto modelli in `img/modelli/m1…m8.jpg`: per cambiarle basta sostituire il file o il path in `js/products-data.js`.

## Git workflow (GitHub Flow)
Un ramo per ogni feature (`feat/...`, `fix/...`), nessun push su `main`, Pull Request con almeno 1 approvazione. Prima della PR: `git fetch origin && git rebase origin/main` per una storia lineare, poi `git push --force-with-lease`.

## Autori (EcoDev Studio)
- **Samuele Santini** — JavaScript
- **Emiliano Bolognani** — README, `index.html` e CSS
- **Mattia Maldotti** — tutto il resto

## Test e tema
- Test automatici del carrello: `node tests/run-node.js` oppure apri `tests/cart.test.html` nel browser.
- Modalità scura: pulsante 🌙/☀️ nell header (salvata in `localStorage`, di default segue il sistema).
- "Spesso acquistati insieme": suggerimenti nel carrello in base alle categorie dei capi scelti.

## Immagini
- `img/modelli/m1…m8.jpg`: foto modello originali (Gemini). `img/prodotti/pN-1..3.jpg`: tagli e colorazioni derivati da quelle foto (full, busto, dettaglio). Per usare foto nuove basta sostituire il file mantenendo il nome.
- Le foto reali non fanno più parte del sito.

- **Zoom foto** nella scheda prodotto: clic per ingrandire, muovi il mouse (o il dito) per esplorare il tessuto.

## Profilo, recensioni e catalogo (ultimi aggiornamenti)
- **Taglia salvata:** in registrazione (o dal profilo, o da «Trova la tua taglia → Usa come mia taglia») si sceglie la taglia abituale e la sezione preferita (Tutto / Uomo / Donna). La taglia viene preselezionata nelle card, nella scheda prodotto, nel bundle e nei suggerimenti del carrello; senza account resta salvata nel browser.
- **Recensioni verificate:** il numero mostrato nella card coincide con quello della scheda prodotto, con recensioni di esempio coerenti col voto medio; gli utenti loggati possono aggiungere la propria.
- **54 capi** uomo e donna, tutti con foto del modello (`img/modelli/`; colorazioni derivate in `img/prodotti/`).
- **Budget** da 5 € a 150 € (slider a due maniglie).
- **Test:** `node tests/run-node.js` (carrello, sconti, bundle, taglia salvata, integrità del catalogo).
