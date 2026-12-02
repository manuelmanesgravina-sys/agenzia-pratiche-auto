# Sito vetrina – Agenzia pratiche auto (preview)

Apri **index.html** con un doppio clic. Non serve installare niente: le librerie (GSAP e Lenis, per comparse e scorrimento fluido) sono già nella cartella `vendor/` e le foto in `img/foto/`.
Serve internet solo per i font (Fraunces per i titoli, Nunito Sans per il testo; senza, usa quelli di sistema) e per la mappa.

## Da personalizzare dopo l'incontro

Tutti i segnaposto sono tra parentesi quadre `[ ... ]` in **index.html**. Cerca `[` oppure `SEGNAPOSTO`.

| Cosa | Dove |
|---|---|
| Nome agenzia, città | `index.html` (titolo, header, hero, footer) |
| Telefono | `index.html`: tutti i link `tel:+390000000000` e il testo `[000 000 0000]` |
| WhatsApp | `index.html`: `https://wa.me/390000000000` (39 + numero, senza spazi né +) |
| Email | `index.html`: `mailto:info@example.com` e `[info@agenzia.it]` |
| Indirizzo | `index.html` (contatti e footer) e `js/main.js` (riga con `'Alba CN'` per la mappa) |
| Orari | `index.html`, tabella "Orari" |
| Numeri dell'hero (pratiche/anno, anni) | `index.html`, `hero__badges` |
| P.IVA | `index.html`, footer |
| Logo | `img/logo.svg` e `img/favicon.svg` sono un ridisegno provvisorio del logo dello studio: sostituirli con il file vettoriale originale |
| Foto | `img/foto/` (WebP). Se ne cambi una, aggiorna anche **CREDITI.md** |
| Recensioni | `index.html`, sezione "Recensioni": **sono esempi, vanno sostituite con recensioni vere prima della pubblicazione** |
| Colori | `css/style.css`, in alto (`--green`, `--cream`, `--accent`, `--accent-btn`) |

## Prima di mettere online

- **Modulo contatti**: ora valida i campi e mostra la conferma, ma **non invia niente**. Va collegato a un servizio (es. Formspree o simili) in `js/main.js`, nel punto segnato `shortcut:`.
- **Motori di ricerca**: la demo ha `<meta name="robots" content="noindex, nofollow">` in `index.html`. Va tolto quando il sito vero va online.
- **Privacy**: serve una pagina privacy policy, da collegare nel footer e accanto alla casella del consenso.
- **Foto**: sono foto Unsplash gratuite anche per uso commerciale (fonti in CREDITI.md). Mostrano marche famose: per un'agenzia va bene come "auto che seguiamo", ma non bisogna far intendere collaborazioni ufficiali con le case.

## Animazioni

Solo comparsa leggera delle sezioni durante lo scroll e piccoli effetti al passaggio del mouse. Con **"Riduci animazioni"** attivo nel sistema sono spente.
